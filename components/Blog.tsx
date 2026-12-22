import Link from "next/link";
import { posts } from "@/lib/posts";
import Button from "./Button";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import Tag from "./Tag";

export function PostCard({ post, delay = 0 }: { post: (typeof posts)[number]; delay?: number }) {
  return (
    <Reveal y={60} delay={delay}>
      <Link href={`/blog/${post.slug}`} className="post">
        <div className="post-img">
          <img src={post.img} alt="" />
        </div>
        <h3 className="p-lg post-title">{post.title}</h3>
        <div className="badges">
          <span className="badge">{post.date}</span>
          <span className="badge">{post.cat}</span>
        </div>
      </Link>
    </Reveal>
  );
}

export default function Blog() {
  return (
    <section className="section blog" id="blog">
      <div className="container">
        <div className="blog-head">
          <div className="head">
            <Tag label="BLOG" />
            <SplitText className="h1" text={"LOGISTICS\nNOTES"} />
          </div>
          <Reveal y={60}>
            <Button label="LEARN MORE" href="/blog" />
          </Reveal>
        </div>

        <div className="blog-grid">
          {posts.slice(0, 4).map((p, i) => (
            <PostCard key={p.slug} post={p} delay={(i % 2) * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
