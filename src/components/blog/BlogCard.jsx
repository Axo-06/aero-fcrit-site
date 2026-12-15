import { Link } from "react-router-dom";
import { ArrowUpRight, Clock } from "lucide-react";
import { categoryTone, formatDate } from "../../lib/blog.js";
import { cn } from "../../lib/utils.js";
import { Badge } from "../ui/Badge.jsx";
import { CornerMarks } from "../ui/CornerMarks.jsx";
import { SmartImage } from "../ui/SmartImage.jsx";

/** Article card: cover, category, title, summary, author · date · read time. `feature` = wide hero layout. */
export default function BlogCard({ post, feature = false, priority = false, className }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className={cn(
        "group relative flex h-full overflow-hidden rounded-[4px] border border-hairline bg-panel/60 shadow-gloss transition-[transform,border-color,box-shadow] duration-500 ease-aero hover:-translate-y-[3px] hover:border-hairlinestrong hover:shadow-lift",
        feature ? "flex-col lg:grid lg:grid-cols-12" : "flex-col",
        className
      )}
    >
      <div className={cn("relative overflow-hidden", feature && "lg:col-span-7")}>
        <SmartImage
          src={post.cover}
          alt={post.coverAlt}
          width={1600}
          height={1000}
          priority={priority}
          showPath={false}
          className={cn(feature && "lg:h-full")}
          sizes={feature ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          imgClassName="transition-transform duration-[1200ms] ease-aero group-hover:scale-[1.03]"
        />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-hangardeep/50 via-transparent to-transparent" />
        <CornerMarks hover inset={10} />
        <div className="absolute left-4 top-4">
          <Badge tone={categoryTone(post.category)} size="sm" className="bg-hangardeep/80 backdrop-blur-sm">
            {post.category}
          </Badge>
        </div>
      </div>

      <div className={cn("relative flex flex-1 flex-col p-5 md:p-6", feature && "lg:col-span-5 lg:p-9")}>
        <span className="sweep" aria-hidden="true" />
        {post.draft && <p className="label mb-3 text-signal">Draft · visible in dev only</p>}
        <div className="flex items-start justify-between gap-4">
          <h3 className={cn("uppercase", feature ? "text-display-md" : "text-display-sm")}>{post.title}</h3>
          <ArrowUpRight
            size={20}
            strokeWidth={1.25}
            aria-hidden="true"
            className="mt-1 shrink-0 text-inkdim transition-[transform,color] duration-500 ease-aero group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass"
          />
        </div>
        {post.summary && (
          <p className={cn("mt-3 text-inkdim", feature ? "text-lede" : "line-clamp-3 text-[0.95rem] leading-relaxed")}>{post.summary}</p>
        )}
        <dl className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-hairline pt-4 font-mono text-micro uppercase text-inkdim [margin-top:max(1.5rem,auto)]">
          <div className="text-ink">
            <dt className="sr-only">Author</dt>
            <dd>{post.author}</dd>
          </div>
          {post.date && (
            <div>
              <dt className="sr-only">Published</dt>
              <dd>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </dd>
            </div>
          )}
          <div className="ml-auto tabular">
            <dt className="sr-only">Read time</dt>
            <dd className="inline-flex items-center gap-1.5">
              <Clock size={12} strokeWidth={1.5} aria-hidden="true" />
              {post.readTime} min read
            </dd>
          </div>
        </dl>
      </div>
    </Link>
  );
}
