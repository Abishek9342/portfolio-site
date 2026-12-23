import { funProjects, ownProjects } from '../data/content';
import { projectUrl } from '../data/stories';
import { ArrowUpRightIcon } from './Icons';
import { ProjectDemo } from './ProjectDemo';
import { RichText } from './RichText';
import './Projects.css';

// Each project is shown working; the words are only a caption for it. The full story opens over the page.
export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Open models that understand Tamil</h2>
        <p className="section-lead">
          More than 80 million people speak Tamil, and big speech models still struggle with it. OpenAI's Whisper large-v3 gets about 1 character in 9
          wrong when the speaker is new to it. Mine gets about 1 in 21, runs on a normal laptop, and is free for anyone to use.
        </p>
        {ownProjects.map((p) => (
          <article className={`feature feature-${p.id}`} key={p.id}>
            <div className="feature-text">
              <h3>{p.title}</h3>
              <p>
                <RichText text={p.summary} />
              </p>
              <ul className="feature-facts">
                {p.facts?.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="own-links">
                <a className="own-story" href={projectUrl(p.title)}>
                  How I built {p.made}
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
            <a href={projectUrl(p.title)}>How I built {p.made}</a>
          </div>
        ))}
      </div>
    </section>
  );
}
