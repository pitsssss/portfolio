import { Eyebrow } from "@/components/eyebrow";
import { FeaturedProject } from "@/components/featured-project";
import { ProjectDisclosure } from "@/components/project-disclosure";
import { ProjectLinks } from "@/components/project-links";
import { RevealHeading } from "@/components/reveal";
import { ADDITIONAL_WORK, PROJECTS, WORK, type Project } from "@/content/projects";

function ProjectPiece({ project }: { project: Project }) {
  const hasContributions = Boolean(project.contributions?.length);

  return (
    <article className={`work-piece work-${project.layout}`} id={project.slug} data-reveal>
      <span className="work-rule" aria-hidden="true" />
      <div className="work-index" aria-hidden="true">
        {project.number.split("").map((digit, index) => (
          <span key={index}>{digit}</span>
        ))}
      </div>
      <div className="work-body">
        <p className="work-category">{project.category}</p>
        <h3 className="work-title" id={`${project.slug}-title`}><span>{project.title}</span></h3>
        <div className="work-intro">
          <p className="work-subtitle">{project.subtitle}</p>
          <p className="work-statement">{project.featuredStatement}</p>
        </div>

        <ProjectDisclosure
          id={`${project.slug}-details`}
          titleId={`${project.slug}-title`}
          lead={<ProjectLinks project={project} />}
        >
          <p className="work-description">{project.description}</p>
          {project.overview?.map((paragraph, index) => (
            <p key={`${project.id}-overview-${index}`} className="work-overview">
              {paragraph}
            </p>
          ))}
          {project.challenge ? <p className="work-challenge">{project.challenge}</p> : null}

          {hasContributions ? (
            <div className="work-contributions">
              <h4 className="work-section-label">Engineering Contributions</h4>
              <ol className="work-contribution-list">
                {project.contributions!.map((item) => (
                  <li key={item.number} className="work-contribution">
                    <span className="work-contribution-num" aria-hidden="true">
                      {item.number}
                    </span>
                    <div className="work-contribution-copy">
                      <h5 className="work-contribution-title">{item.title}</h5>
                      <p className="work-contribution-body">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          <div className="work-support">
            <dl className="work-facts">
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Context</dt>
                <dd>{project.projectType}</dd>
              </div>
            </dl>

            {project.contextNote ? <p className="work-context">{project.contextNote}</p> : null}

            <ul className="work-tech" aria-label={`${project.title} technologies`}>
              {project.technologies.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            {!hasContributions ? (
              <details className="work-more">
                <summary>Engineering highlights</summary>
                <ul>
                  {project.engineeringHighlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            ) : null}
          </div>
        </ProjectDisclosure>
      </div>
    </article>
  );
}

export function Projects() {
  const featured = PROJECTS.filter((project) => project.layout === "feature");
  const rest = PROJECTS.filter((project) => project.layout !== "feature");

  return (
    <section className="section" id="work">
      <noscript>
        <style>{`.disclosure-panel[hidden]{display:block!important;content-visibility:visible!important}.disclosure-toggle{display:none!important}`}</style>
      </noscript>
      <div className="section-head">
        <div>
          <Eyebrow>{WORK.eyebrow}</Eyebrow>
          <RevealHeading className="venture-title" text={WORK.headline} />
        </div>
        <div className="section-notes" data-reveal="copy">
          <p className="lead section-lead">{WORK.lead}</p>
          <p className="section-note">{WORK.note}</p>
        </div>
      </div>

      <div className="work-list">
        {featured.map((project) => (
          <FeaturedProject key={project.id} project={project} />
        ))}
        {rest.map((project) => (
          <ProjectPiece key={project.id} project={project} />
        ))}
      </div>

      <div className="additional-work">
        <h3 className="additional-title" data-reveal="fade">Additional work</h3>
        <ul>
          {ADDITIONAL_WORK.map((item) => (
            <li key={item.id} data-reveal="fade">
              <p className="work-category">{item.category}</p>
              <h4>{item.title}</h4>
              <p className="work-role">{item.role}</p>
              <p className="work-description">{item.description}</p>
              {"technologies" in item ? (
                <ul className="work-tech" aria-label={`${item.title} technologies`}>
                  {item.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
