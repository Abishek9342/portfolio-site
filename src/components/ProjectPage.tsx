import { allProjects, projectUrl, type StoryProject } from '../data/stories';
import { ArrowUpRightIcon } from './Icons';
import { Tags } from './ProjectParts';
import { ProjectDemo } from './ProjectDemo';
import { RichText } from './RichText';
import './ProjectPage.css';

/** A project's full story: its own page when the link is shared, or inside the panel over the home page. */
export function ProjectPage({ project, inPanel }: { project: StoryProject; inPanel?: boolean }) {
  const { title, summary, tags, link, own, from, story } = project;
  const next = allProjects[(allProjects.indexOf(project) + 1) % allProjects.length];
  const links = own?.links ?? (link ? [{ label: link.includes('pypi') ? 'PyPI' : 'Code', href: link }] : []);
  const Title = inPanel ? 'h2' : 'h1';
  const demo = (
    <>
      <div className={own ? `story-demo story-demo-${own.id}` : 'story-demo story-stage'}>
        <ProjectDemo title={title} />
      </div>
      {!own && !title.startsWith('truScanner') && <p className="story-note">Rebuilt for this page with made-up data, so nothing here is confidential.</p>}
    </>
  );
  return (
    <article className="story section">
      <div className="container">
        {!inPanel && (
          <p className="story-back">
            <a href="/#projects">Projects</a> / {from}
          </p>
        )}
        <header className="story-head">
          <Title className="story-title">{title}</Title>
          <p>
            <RichText text={summary} />
          </p>
          <Tags tags={tags} />
          {links.length > 0 && (
            <div className="own-links">
              {links.map((l) => (
                <a href={l.href} target="_blank" rel="noreferrer" key={l.href}>
                  {l.label}
                  <ArrowUpRightIcon size={11} />
                </a>
              ))}
            </div>
          )}
        </header>

        {!inPanel && demo}

        <dl className="story-results">
          {story.results.map((r) => (
            <div key={r.label}>
              <dt>{r.label}</dt>
              <dd>{r.value}</dd>
            </div>
          ))}
        </dl>

        <section className="flow" aria-label="How it works">
          <h2>How it works</h2>
          <ol style={{ '--n': story.flow.length } as React.CSSProperties}>
            {story.flow.map((f) => (
              <li key={f.step} className={f.check ? 'is-check' : undefined}>
                <strong>{f.step}</strong>
                <span>{f.note}</span>
                {f.check && <em>Check</em>}
              </li>
            ))}
          </ol>
        </section>

        <div className="story-body">
          <section>
            <h2>The problem</h2>
            <p>{story.problem}</p>
            {story.decision && (
              <>
                <h2>The hardest call</h2>
                <p>{story.decision}</p>
              </>
            )}
          </section>
          <section>
            <h2>What I built</h2>
            <ul>
              {story.built.map((b) => (
                <li key={b}>
                  <RichText text={b} />
                </li>
              ))}
            </ul>
          </section>
        </div>

        {inPanel && demo /* already seen on the page behind, so the story comes first */}

        <a className="story-next" href={projectUrl(next.title)}>
          <span>Next project</span>
          <strong>{next.title}</strong>
        </a>
      </div>
    </article>
  );
}
