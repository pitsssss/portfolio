import { ProjectDisclosure } from "@/components/project-disclosure";
import { ProjectLinks } from "@/components/project-links";
import { Scene } from "@/components/scene";
import type { Project } from "@/content/projects";

export function FeaturedProject({ project }: { project: Project }) {
  const chapters = [
    { id: project.slug, label: "Identity" },
    { id: `${project.slug}-context`, label: "Context" },
    { id: `${project.slug}-contribution`, label: "Contribution" },
    { id: `${project.slug}-evidence`, label: "Evidence" },
  ];

  return (
    <Scene name="syrtak" as="article" className="feature-scene" id={project.slug}>
      <div className="feature-intro" data-stage-root>
        <div className="feature-stage">
          <div className="feature-frame">
            <header className="feature-top">
              <span className="feature-index" aria-hidden="true">
                <span>{project.number}</span>
              </span>
              <p className="work-category">{project.category}</p>
              <span className="feature-top-rule" aria-hidden="true" />
            </header>

            <h3 className="feature-title" id={`${project.slug}-title`}>
              <span className="feature-rise">
                <span className="feature-word feature-outline" aria-hidden="true">
                  {project.title}
                </span>
                <span className="feature-wipe">
                  <span className="feature-wipe-inner">
                    <span className="feature-word">{project.title}</span>
                  </span>
                </span>
                <span className="feature-scan" aria-hidden="true" />
              </span>
            </h3>

            <div className="feature-lede">
              <p className="feature-subtitle">
                <span>{project.subtitle}</span>
              </p>
              <p className="feature-statement">
                <span>{project.featuredStatement}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <ProjectDisclosure
        id={`${project.slug}-details`}
        titleId={`${project.slug}-title`}
        lead={<ProjectLinks project={project} />}
      >
        <div className="feature-body">
          <aside className="feature-rail">
            <p className="feature-rail-mark">
              <span>{project.number}</span> {project.title}
            </p>
            <nav aria-label={`${project.title} case study`}>
              <ol className="feature-chapters">
                {chapters.map((chapter, index) => (
                  <li key={chapter.id}>
                    <a href={`#${chapter.id}`}>
                      <span className="feature-chapter-num">{String(index + 1).padStart(2, "0")}</span>
                      {chapter.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <span className="feature-progress" aria-hidden="true">
              <span className="feature-progress-fill" />
            </span>
          </aside>

          <div className="feature-chapters-body">
            <section className="feature-context" id={chapters[1].id} aria-label="Context">
              <p className="feature-chapter-label">Context</p>
              <p className="feature-description">{project.description}</p>
              <div className="feature-overview">
                {project.overview?.map((paragraph, index) => (
                  <p key={`${project.id}-overview-${index}`}>{paragraph}</p>
                ))}
                {project.challenge ? <p>{project.challenge}</p> : null}
              </div>
            </section>

            {project.contributions?.length ? (
              <section className="feature-contribution" id={chapters[2].id} aria-label="Contribution">
                <h4 className="feature-chapter-label">Engineering Contributions</h4>
                <ol className="feature-ledger">
                  {project.contributions.map((item) => (
                    <li key={item.number} className="feature-ledger-item">
                      <span className="feature-ledger-rule" aria-hidden="true" />
                      <span className="feature-ledger-num" aria-hidden="true">
                        <span>{item.number}</span>
                      </span>
                      <div>
                        <h5 className="feature-ledger-title">{item.title}</h5>
                        <p className="feature-ledger-copy">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            <section className="feature-evidence" id={chapters[3].id} aria-label="Evidence">
              <p className="feature-chapter-label">Evidence</p>
              <dl className="feature-facts">
                <div>
                  <span className="feature-fact-rule" aria-hidden="true" />
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <span className="feature-fact-rule" aria-hidden="true" />
                  <dt>Context</dt>
                  <dd>{project.projectType}</dd>
                </div>
              </dl>

              <ul className="work-tech" aria-label={`${project.title} technologies`}>
                {project.technologies.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="feature-notes">
                <p className="work-case-study-note">
                  Architecture, business workflows, AI orchestration, security mechanisms, engineering
                  decisions, and quality validation.
                </p>
                {project.contextNote ? <p className="work-context">{project.contextNote}</p> : null}
              </div>
            </section>
          </div>
        </div>
      </ProjectDisclosure>
    </Scene>
  );
}
