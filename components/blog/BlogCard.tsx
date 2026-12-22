import Link from "next/link";
import type { Post } from "@/lib/posts";
import Reveal from "../Reveal";

/** Card on the /blog index: fixed 500px tall, image fills what the 140px text block leaves. */
export default function BlogCard({ post, delay = 0 }: { post: Post; delay?: number }) {
  return (
    <Reveal y={150} delay={delay}>
      <Link href={`/blog/${post.slug}`} className="blogi-card">
        <div className="blogi-img">
          <img src={post.img} alt="" />
        </div>
        <div className="blogi-text">
          <h3 className="p-lg blogi-title">{post.title}</h3>
          <div className="blogi-badges">
            <span className="blog-badge">{post.date}</span>
            <span className="blog-badge">{post.cat}</span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
