import { Link } from "wouter";
import { Header, Footer, ExternalLink } from "@/components/portfolio/Layout";
import { projects } from "@/data/projects";
import { posts } from "@/data/posts";
import { profile, publications } from "@/data/profile";
import { formatDate } from "@/lib/dates";
import {
  homeDescription,
  homeTitle,
  usePageMetadata,
} from "@/components/portfolio/usePageMetadata";

const shortJournal: Record<string, string> = {
  "Frontiers in Immunology": "Front. Immunol.",
  "PLOS Pathogens": "PLOS Pathog.",
  "EMBO Reports": "EMBO Rep.",
  "PLOS Genetics": "PLOS Genet.",
};

export default function Home() {
  usePageMetadata(homeTitle, homeDescription);

  return (
    <>
      <Header />
      <main id="main" className="shell home-list">
        <div className="home-head">
          <p className="hero-kicker hero-in">Hi, I’m Le He, PhD.</p>
          <h1 className="home-title hero-in">
            Understanding biology. <em>Building what’s next.</em>
          </h1>
          <p className="home-intro hero-in">
            I’m a scientist at the Francis Crick Institute in London, studying
            how the immune system shapes our brain and behaviour — and building
            tools for science.
          </p>
        </div>

        <section id="research" className="home-row">
          <div className="home-row-label">
            <h2>Research</h2>
            <ExternalLink href={profile.crick} className="row-link">
              My Crick profile
            </ExternalLink>
          </div>
          <p className="row-text">
            Some psychiatric illness may start in the immune system. I study how
            antibodies against a brain receptor (NMDAR) bring on psychosis-like
            behaviour in mice.
          </p>
        </section>

        <section id="building" className="home-row">
          <div className="home-row-label">
            <h2>Building</h2>
            <Link href="/building" className="row-link">
              All projects
            </Link>
          </div>
          <ol className="rows">
            {projects.map(project => (
              <li key={project.slug}>
                <Link href={`/building/${project.slug}`} className="row-item">
                  <span className="row-item-title">{project.title}</span>
                  <span className="row-item-meta">
                    {project.shortStatus} ·{" "}
                    {project.category === "hardware" ? "Hardware" : "Software"}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section id="papers" className="home-row">
          <div className="home-row-label">
            <h2>Papers</h2>
            <ExternalLink href={profile.orcid} className="row-link">
              ORCID
            </ExternalLink>
          </div>
          <ol className="rows">
            {publications.map(pub => (
              <li key={pub.title}>
                <a
                  className="row-item"
                  href={pub.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="row-item-title">{pub.title}</span>
                  <span className="row-item-meta">
                    {pub.year} · {shortJournal[pub.journal] ?? pub.journal} ·{" "}
                    {pub.role}
                    {pub.status.startsWith("Preprint") &&
                      " · Preprint, not peer reviewed"}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section id="blog" className="home-row">
          <div className="home-row-label">
            <h2>Blog</h2>
            <Link href="/blog" className="row-link">
              All posts
            </Link>
          </div>
          {posts.length > 0 ? (
            <ol className="rows">
              {posts.slice(0, 5).map(post => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="row-item row-item-inline"
                  >
                    <span className="row-item-date">{formatDate(post.date)}</span>
                    <span className="row-item-title">{post.title}</span>
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className="row-text muted">Posts coming soon.</p>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
