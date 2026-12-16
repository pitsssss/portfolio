import { Eyebrow } from "@/components/eyebrow";
import { Scene } from "@/components/scene";
import { ABOUT, PRINCIPLES } from "@/content/profile";

export function About() {
  return (
    <Scene name="about" className="mindset" id="about">
      <div className="mindset-stage" data-stage-root>
        <div className="mindset-grid">
          <div className="mindset-head">
            <Eyebrow reveal={false}>{ABOUT.eyebrow}</Eyebrow>
            <h2 className="display-title mindset-title">
              {ABOUT.headlineLines.map((line, index) => (
                <span className="mindset-line" key={line}>
                  <span>
                    {index ? " " : ""}
                    {line}
                  </span>
                </span>
              ))}
            </h2>
            <div className="mindset-copy">
              {ABOUT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mindset-list">
            <span className="mindset-rail" aria-hidden="true">
              <span className="mindset-rail-fill" />
            </span>
            <ol className="mindset-principles">
              {PRINCIPLES.map((principle) => (
                <li className="mindset-principle" key={principle.index}>
                  <span className="mindset-rule" aria-hidden="true" />
                  <span className="mindset-num" aria-hidden="true">
                    <span>{principle.index}</span>
                  </span>
                  <div>
                    <h3 className="mindset-principle-title">
                      <span>{principle.title}</span>
                    </h3>
                    <p className="mindset-principle-copy">{principle.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mindset-close">
            <span className="mindset-accent" aria-hidden="true" />
            <p className="mindset-statement">
              <span>{ABOUT.statement}</span>
            </p>
          </div>
        </div>
      </div>
    </Scene>
  );
}
