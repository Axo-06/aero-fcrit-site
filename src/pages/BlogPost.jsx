import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Clock, List } from "lucide-react";
import { categoryTone, formatDate, getPostMeta, loadPostBody, relatedPosts } from "../lib/blog.js";
import { renderMarkdown } from "../lib/markdown.js";
import { retry } from "../lib/retry.js";
import { usePageMeta } from "../lib/usePageMeta.js";
import { cn } from "../lib/utils.js";
import PageHeader from "../components/sections/PageHeader.jsx";
import BlogCard from "../components/blog/BlogCard.jsx";
import { Badge } from "../components/ui/Badge.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { Container } from "../components/ui/Container.jsx";
import { Section, SectionHeading } from "../components/ui/Section.jsx";
import { SmartImage } from "../components/ui/SmartImage.jsx";
import NotFound from "./NotFound.jsx";

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPostMeta(slug);
  const [body, setBody] = useState(null);
  const [failed, setFailed] = useState(false);
  const { hash } = useLocation();
  const navigate = useNavigate();
  const articleRef = useRef(null);

  usePageMeta({
    title: post ? post.title : "Article not found",
    description: post?.summary,
    path: `/blog/${slug}`,
    image: post?.cover || undefined,
  });

  useEffect(() => {
    if (!post) return;
    let alive = true;
    setBody(null);
    setFailed(false);
    retry(() => loadPostBody(slug))
      .then((b) => alive && (b == null ? setFailed(true) : setBody(b)))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [slug, post]);

  const rendered = useMemo(() => (body ? renderMarkdown(body) : null), [body]);
  const activeId = useActiveHeading(rendered?.toc);

  // Deep link to a heading (#section) once the article has rendered
  useEffect(() => {
    if (!rendered || !hash) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) requestAnimationFrame(() => el.scrollIntoView());
  }, [rendered, hash]);

  if (!post) return <NotFound />;

  // Route internal links inside the article through the SPA router
  const onArticleClick = (e) => {
    const a = e.target.closest("a");
    if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const href = a.getAttribute("href") || "";
    if (href.startsWith("/") && !href.startsWith("//")) {
      e.preventDefault();
      navigate(href);
    }
  };

  const related = relatedPosts(post);
  const toc = rendered?.toc || [];

  return (
    <>
      <PageHeader index="BLOG" label={post.category} title={post.title} lede={post.summary} titleClassName="text-display-lg">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Badge tone={categoryTone(post.category)}>{post.category}</Badge>
          {post.draft && <Badge dot="signal">Draft</Badge>}
          <p className="font-mono text-[0.75rem] uppercase tracking-widest text-ink">
            {post.author}
            {post.authorRole && <span className="text-inkdim"> · {post.authorRole}</span>}
          </p>
          {post.date && (
            <time dateTime={post.date} className="font-mono text-[0.75rem] uppercase tracking-widest text-inkdim">
              {formatDate(post.date)}
            </time>
          )}
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.75rem] uppercase tracking-widest text-inkdim tabular">
            <Clock size={13} strokeWidth={1.5} aria-hidden="true" /> {post.readTime} min read
          </span>
        </div>
      </PageHeader>

      {post.cover && (
        <Container className="pt-10 md:pt-14">
          <Card tone="bare" marks className="overflow-hidden">
            <SmartImage src={post.cover} alt={post.coverAlt} width={1600} height={800} priority showPath={false} sizes="(min-width: 1280px) 1216px, 100vw" />
          </Card>
        </Container>
      )}

      <Section space="md">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Table of contents */}
          {toc.length > 1 && (
            <aside className="lg:col-span-3" aria-label="Table of contents">
              {/* Mobile: collapsible */}
              <details className="group rounded-[4px] border border-hairline bg-hangardeep/60 lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-mono text-label uppercase text-ink">
                  <span className="inline-flex items-center gap-2">
                    <List size={14} strokeWidth={1.5} aria-hidden="true" /> On this page
                  </span>
                  <span aria-hidden="true" className="text-inkdim transition-transform group-open:rotate-45">+</span>
                </summary>
                <TocList toc={toc} activeId={activeId} className="border-t border-hairline px-4 py-3" />
              </details>
              {/* Desktop: sticky */}
              <div className="sticky top-28 hidden lg:block">
                <p className="label mb-4 text-ink">On this page</p>
                <TocList toc={toc} activeId={activeId} />
                <a href="#main" className="label mt-8 inline-flex items-center gap-1.5 hover:text-ink">
                  Back to top
                </a>
              </div>
            </aside>
          )}

          <div className={cn(toc.length > 1 ? "lg:col-span-8 lg:col-start-5" : "lg:col-span-8 lg:col-start-3")}>
            {failed ? (
              <Card tone="deep" className="p-8">
                <p className="text-ink">This article couldn't be loaded.</p>
                <Button variant="secondary" className="mt-5" onClick={() => window.location.reload()}>
                  Try again
                </Button>
              </Card>
            ) : !rendered ? (
              <div className="space-y-4" role="status" aria-label="Loading article">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div key={i} className="h-4 animate-pulse rounded-[2px] bg-panel" style={{ width: `${92 - ((i * 13) % 30)}%` }} />
                ))}
              </div>
            ) : (
              <article
                ref={articleRef}
                onClick={onArticleClick}
                className="article max-w-[70ch]"
                dangerouslySetInnerHTML={{ __html: rendered.html }}
              />
            )}

            {post.tags.length > 0 && (
              <ul className="mt-12 flex flex-wrap gap-2 border-t border-hairline pt-6" aria-label="Tags">
                {post.tags.map((t) => (
                  <li key={t}>
                    <Badge size="sm">#{t}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section space="md" tone="deep" rule>
          <SectionHeading
            index="→"
            label="Keep reading"
            title="Related articles"
            action={
              <Button asChild variant="secondary">
                <Link to="/blog">
                  All articles <ArrowRight size={15} strokeWidth={1.5} />
                </Link>
              </Button>
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      )}

      <section className="border-t border-hairline">
        <Container className="py-10">
          <Button asChild variant="ghost">
            <Link to="/blog">
              <ArrowLeft size={15} strokeWidth={1.5} /> Back to the blog
            </Link>
          </Button>
        </Container>
      </section>
    </>
  );
}

function TocList({ toc, activeId, className }) {
  return (
    <ol className={cn("space-y-1 border-l border-hairline", className)}>
      {toc.map((h) => {
        const active = h.id === activeId;
        return (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              aria-current={active ? "location" : undefined}
              className={cn(
                "-ml-px block border-l py-1.5 text-[0.86rem] leading-snug transition-colors duration-300",
                h.depth === 3 ? "pl-7" : "pl-4",
                active ? "border-brass text-ink" : "border-transparent text-inkdim hover:border-hairlinestrong hover:text-ink"
              )}
            >
              {h.text}
            </a>
          </li>
        );
      })}
    </ol>
  );
}

/** Tracks which heading is currently at the top of the viewport. */
function useActiveHeading(toc) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!toc?.length) return;
    const els = toc.map((t) => document.getElementById(t.id)).filter(Boolean);
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-90px 0px -65% 0px", threshold: 0 }
    );
    els.forEach((el) => obs.observe(el));
    setActive((a) => a || els[0].id);
    return () => obs.disconnect();
  }, [toc]);
  return active;
}
