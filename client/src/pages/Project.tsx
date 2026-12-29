import { useEffect } from "react";
import { useRoute, Link } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Header, Footer } from "@/components/portfolio/Layout";
import { ProjectVisual } from "@/components/portfolio/ProjectVisual";
import { projects } from "@/data/projects";
import NotFound from "./NotFound";
import { usePageMetadata } from "@/components/portfolio/usePageMetadata";

export default function ProjectPage() {
  const [, params] = useRoute("/building/:slug");
  const project = projects.find(p => p.slug === params?.slug);
  usePageMetadata(
    project
      ? `${project.title} — Le He | Scientist & Builder`
      : "Page not found — Le He",
    project?.intro ?? "Explore Le He's research and scientific tools."
  );
  useEffect(() => {
    if (!project) return;
    window.scrollTo(0, 0);
  }, [project]);
  if (!project) return <NotFound />;
  const nextProject =
    projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <Header />
      <main id="main" className="project-page">
        <div className="shell">
          <Link href="/#work" className="back-link">
            <ArrowLeft size={14} aria-hidden="true" /> Building
          </Link>
          <header className="project-hero">
            <p className="section-label">{project.categoryLabel}</p>
            <h1>{project.title}</h1>
            <p className="project-intro">{project.intro}</p>
          </header>
          <figure className="project-visual">
            <div className="project-frame">
              <ProjectVisual project={project} />
            </div>
            <figcaption>{project.visualCaption}</figcaption>
          </figure>
          <div className="project-body">
            <aside className="project-facts" aria-label="Project details">
              <dl>
                <div>
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt>Context</dt>
                  <dd>{project.context}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{project.status}</dd>
                </div>
              </dl>
              <p className="project-stack">{project.tags.join(" · ")}</p>
              {project.repository && (
                <a
                  className="text-link"
                  href={project.repository}
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.repositoryLabel ?? "View repository"} ↗
                </a>
              )}
            </aside>
            <div className="project-narrative">
              <section>
                <h2>The question</h2>
                {project.problem.map(p => (
                  <p key={p}>{p}</p>
                ))}
              </section>
              <section>
                <h2>My contribution</h2>
                {project.contribution.map(p => (
                  <p key={p}>{p}</p>
                ))}
              </section>
              <section>
                <h2>The approach</h2>
                {project.implementation.map(p => (
                  <p key={p}>{p}</p>
                ))}
                {project.workflow && (
                  <ol className="project-workflow">
                    {project.workflow.map((step, index) => (
                      <li key={step.title}>
                        <span className="workflow-number">0{index + 1}</span>
                        <div>
                          <h3>{step.title}</h3>
                          <p>{step.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </section>
              <section>
                <h2>Status &amp; evidence</h2>
                {project.category === "software" ? (
                  <ul className="detail-list">
                    {project.evidence.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  project.evidence.map(p => <p key={p}>{p}</p>)
                )}
                {project.note && (
                  <div className="project-note">
                    <strong>
                      {project.noteLabel ??
                        (project.category === "software"
                          ? "Current development notes"
                          : "About this project overview")}
                    </strong>
                    <p>{project.note}</p>
                  </div>
                )}
                {project.gallery && (
                  <div className="project-gallery">
                    {project.gallery.map(image => (
                      <figure key={image.src}>
                        <a
                          href={image.src}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open image: ${image.alt}`}
                        >
                          <img
                            src={image.src}
                            alt={image.alt}
                            loading="lazy"
                          />
                        </a>
                        <figcaption>{image.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
                <p className="project-sources">
                  {project.sources.map((source, index) => (
                    <span key={source.url}>
                      <a href={source.url} target="_blank" rel="noreferrer">
                        {source.label} ↗
                      </a>
                      {index < project.sources.length - 1 && " · "}
                    </span>
                  ))}
                </p>
              </section>
            </div>
          </div>
          <Link href={`/building/${nextProject.slug}`} className="next-project">
            <span className="section-label">Next project</span>
            <span className="next-project-title">
              {nextProject.title}
              <ArrowRight size={22} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
