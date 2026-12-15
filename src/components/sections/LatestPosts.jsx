import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { POSTS } from "../../lib/blog.js";
import BlogCard from "../blog/BlogCard.jsx";
import { Button } from "../ui/Button.jsx";
import { Section, SectionHeading } from "../ui/Section.jsx";
import { RevealGroup, RevealItem } from "../ui/Reveal.jsx";

/** "Latest from the Blog" on the home page. Renders nothing until there are posts. */
export default function LatestPosts({ index = "06" }) {
  const latest = POSTS.slice(0, 3);
  if (!latest.length) return null;
  return (
    <Section space="lg" tone="deep" rule>
      <SectionHeading
        index={index}
        label="Aero Blog"
        title="Latest from the blog"
        lede="Aerodynamics explainers, UAV tech and stories from the workshop floor."
        action={
          <Button asChild variant="secondary">
            <Link to="/blog">
              All articles <ArrowRight size={15} strokeWidth={1.5} />
            </Link>
          </Button>
        }
      />
      <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {latest.map((p, i) => (
          <RevealItem key={p.slug} className={i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}>
            <BlogCard post={p} />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
