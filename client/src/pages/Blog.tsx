import { Link } from "wouter";
import { Header, Footer } from "@/components/portfolio/Layout";
import { posts } from "@/data/posts";
import { formatDate } from "@/lib/dates";
import { usePageMetadata } from "@/components/portfolio/usePageMetadata";

export default function Blog() {
  usePageMetadata(
    "Blog — Le He",
    "Notes on neuroimmunology, tools for the lab, and AI in science."
  );
  return (
    <>
      <Header />
      <main id="main" className="shell page-narrow page-pad">
        <p className="section-label">Blog</p>
        <h1 className="page-title">
          Notes from <em>the bench.</em>
        </h1>
        {posts.length > 0 ? (
          <ol className="post-list page-list">
            {posts.map(post => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="post-row">
                  <span className="post-date">{formatDate(post.date)}</span>
                  <span className="post-row-title">{post.title}</span>
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <p className="empty-note">The first posts are on their way.</p>
        )}
      </main>
      <Footer />
    </>
  );
}
