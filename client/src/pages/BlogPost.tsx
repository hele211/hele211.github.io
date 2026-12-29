import { useEffect } from "react";
import { useRoute, Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Header, Footer } from "@/components/portfolio/Layout";
import { Markdown } from "@/lib/markdown";
import { formatDate } from "@/lib/dates";
import { getPost } from "@/data/posts";
import { usePageMetadata } from "@/components/portfolio/usePageMetadata";
import NotFound from "./NotFound";

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const post = getPost(params?.slug ?? "");
  usePageMetadata(
    post ? `${post.title} — Le He` : "Post not found — Le He",
    post?.summary || "Le He's blog."
  );
  useEffect(() => {
    if (post) window.scrollTo(0, 0);
  }, [post]);
  if (!post) return <NotFound />;

  return (
    <>
      <Header />
      <article className="shell page-narrow page-pad post">
        <Link href="/blog" className="back-link">
          <ArrowLeft size={14} aria-hidden="true" /> All posts
        </Link>
        <p className="section-label">{formatDate(post.date)}</p>
        <h1 className="page-title post-title">{post.title}</h1>
        {post.summary && <p className="page-lede">{post.summary}</p>}
        <Markdown source={post.content} />
      </article>
      <Footer />
    </>
  );
}
