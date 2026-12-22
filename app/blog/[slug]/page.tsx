import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostBanner from "@/components/blog/PostBanner";
import PostTitle from "@/components/blog/PostTitle";
import Reveal from "@/components/Reveal";
import { postBodies } from "@/lib/post-content";
import { posts } from "@/lib/posts";
import "../blog.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} - NDL Logistics`,
    description: "Practical notes from NDL Logistics on packing, pickup, part load, and local goods movement.",
    openGraph: { images: [post.img] },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article>
      <header className="post-head">
        <div className="post-head-inner">
          <div className="post-badges">
            <Reveal x={-100} duration={0.6} delay={0.2} immediate>
              <span className="blog-badge">{post.date}</span>
            </Reveal>
            <Reveal x={-100} duration={0.6} delay={0.3} immediate>
              <span className="blog-badge">{post.cat}</span>
            </Reveal>
          </div>
          <PostTitle text={post.title} delay={0.6} />
        </div>
      </header>
      <PostBanner src={post.img} />
      <div className="post-body-wrap">
        <div className="post-body" dangerouslySetInnerHTML={{ __html: postBodies[slug] }} />
      </div>
    </article>
  );
}
