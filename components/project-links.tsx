import type { Project } from "@/content/projects";

export function ProjectLinks({ project }: { project: Project }) {
  if (project.confidential) {
    return <p className="work-private">Confidential Client Work</p>;
  }

  if (project.links.length === 0) {
    return null;
  }

  return (
    <ul className="work-links">
      {project.links.map((link) => (
        <li key={link.href}>
          <a
            className="work-link"
            href={link.href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${link.label} for ${project.title}`}
          >
            <span className="social-rule" aria-hidden="true" />
            <span className="work-link-label">{link.label}</span>
            <span className="work-link-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
