import type { Project } from "@/data/projects";

export function ProjectVisual({ project }: { project: Project }) {
  if (project.image)
    return (
      <img
        className="project-image"
        src={project.image.src}
        alt={project.image.alt}
        loading="lazy"
      />
    );
  return (
    <div
      className="project-cover"
      role="img"
      aria-label="Conceptual illustration of cRICKnote's local notebook and AI-agent workflow, not an application screenshot"
    >
      <span className="project-cover-title">
        cRICKnote<span>.</span>
      </span>
      <span className="project-cover-subtitle">
        A lab notebook that works with your AI.
      </span>
    </div>
  );
}
