import { funProjects, ownProjects } from '../data/content';
import { projectUrl } from '../data/stories';
import { ArrowUpRightIcon } from './Icons';
import { ProjectDemo } from './ProjectDemo';
import { RichText } from './RichText';
import { SectionEyebrow } from './SectionEyebrow';
import './Projects.css';

// Each project is shown working; the words are only a caption for it. The full story opens over the page.
export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionEyebrow label="Try them here" />
        <h2 className="section-title">Projects</h2>
        {ownProjects.map((p) => (
          <article className={`feature feature-${p.id}`} key={p.id}>
            <div className="feature-text">
              <h3>{p.title}</h3>
              <p>
                <RichText text={p.summary} />
              </p>
              <div className="own-links">
                <a className="own-story" href={projectUrl(p.title)}>
                  How I built it
                </a>
                {p.links.map((l) => (
                  <a href={l.href} target="_blank" rel="noreferrer" key={l.href}>
                    {l.label}
                    <ArrowUpRightIcon size={11} />
                  </a>
                ))}
              </div>
            </div>
            <div className="feature-demo">
              <ProjectDemo title={p.title} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function FunProjects() {
  return (
    <section id="fun" className="section fun">
      <div className="container">
        <h2>Projects for fun</h2>
        {funProjects.map((p) => (
          <div className="fun-row" key={p.id}>
            <p>
              <strong>{p.title}.</strong> <RichText text={p.summary} />
            </p>
            <a href={projectUrl(p.title)}>How I built it</a>
          </div>
        ))}
      </div>
    </section>
  );
}
