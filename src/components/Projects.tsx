import { ownProjects } from '../data/content';
import { ArrowUpRightIcon } from './Icons';
import { Details, Tags } from './ProjectParts';
import { RichText } from './RichText';
import { SectionEyebrow } from './SectionEyebrow';
import './Projects.css';

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionEyebrow num="02" label="Built on my own" />
        <h2 className="section-title">Projects</h2>

        {ownProjects.map((p) => (
          <article className="own card" key={p.title}>
            <div className="own-main">
              <span className="own-kind">{p.kind}</span>
              <h3 className="own-title">{p.title}</h3>
              <p className="own-summary">
                <RichText text={p.summary} />
              </p>
              <Tags tags={p.tags} />
              <div className="own-links">
                {p.links.map((l) => (
                  <a className={l.main ? 'main' : undefined} href={l.href} target="_blank" rel="noreferrer" key={l.href}>
                    {l.label}
                    <ArrowUpRightIcon size={11} />
                  </a>
                ))}
              </div>
              <Details title={p.title} text={p.description} />
            </div>
            <dl className="own-facts">
              {p.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.value}</dt>
                  <dd>{f.label}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
