import type { Metadata } from "next";
import BlogCard from "@/components/blog/BlogCard";
import SplitText from "@/components/SplitText";
import Tag from "@/components/Tag";
import { indexPosts } from "@/lib/posts";
import "./blog.css";

export const metadata: Metadata = {
  title: "Blog - NDL Logistics",
  description: "Practical notes from NDL Logistics on packing, pickup, part load, and local goods movement.",
};

export default function BlogPage() {
  return (
    <section className="blogi">
      <div className="head blogi-head">
        <Tag label="BLOG" />
        <SplitText as="h1" className="h1" text={"LOGISTICS\nNOTES"} immediate delay={0.3} />
      </div>
      <div className="blogi-grid">
        {indexPosts.map((p, i) => (
          <BlogCard key={p.slug} post={p} delay={i < 2 ? 0.3 : 0} />
        ))}
      </div>
    </section>
  );
}
