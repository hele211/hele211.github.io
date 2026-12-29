import { useEffect } from "react";
import { Link } from "wouter";
import { Header, Footer } from "@/components/portfolio/Layout";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page not found — Le He";
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    if (window.location.pathname.replace(/\/$/, "") !== "/404")
      window.location.replace("/404");
    return () => robots.remove();
  }, []);
  return (
    <>
      <Header />
      <main id="main" className="shell not-found">
        <p className="section-label">404</p>
        <h1>
          This page isn’t here.
          <br />
          <em>But the work is.</em>
        </h1>
        <p>The page may have moved, or the link may be incorrect.</p>
        <Link href="/" className="text-link">
          Back to the portfolio
        </Link>
      </main>
      <Footer />
    </>
  );
}
