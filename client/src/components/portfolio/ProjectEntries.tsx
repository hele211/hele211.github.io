import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { projects } from "@/data/projects";

/** A quiet, text-only list of building projects, linking to each case study. */
export function ProjectEntries({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className="entry-list">
      {projects.map(project => (
        <li key={project.slug}>
          <Link href={`/building/${project.slug}`} className="entry">
            <span className="entry-head">
              <span className="entry-title">
                {project.title}
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
              <span className="entry-meta">
                {project.shortStatus} ·{" "}
                {project.category === "hardware" ? "Hardware" : "Software"}
              </span>
            </span>
            <span className="entry-summary">{project.summary}</span>
            {detailed && (
              <span className="entry-tags">{project.tags.join(" · ")}</span>
            )}
          </Link>
        </li>
      ))}
    </ol>
  );
}
