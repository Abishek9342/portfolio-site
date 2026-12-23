import { useState } from 'react';
import { education, experience, type Experience as Job, type WorkProject } from '../data/content';
import { projectUrl } from '../data/stories';
import { useMedia } from '../lib/useMedia';
import { ProjectDemo } from './ProjectDemo';
import { Tags } from './ProjectParts';
import { RichText } from './RichText';
import './Experience.css';

function Heading({ job }: { job: Job }) {
  return (
    <header className="job-header">
      <h3 className="job-company">{job.company}</h3>
      <p>
        <strong>{job.role}</strong>
        {job.dates}
      </p>
    </header>
  );
}

function About({ project }: { project: WorkProject }) {
  return (
    <>
      <p>
        <RichText text={project.summary} />
      </p>
      <Tags tags={project.tags} />
      <a className="job-link" href={projectUrl(project.title)}>
        How I built {project.made}
      </a>
    </>
  );
}

function BigNumber({ project }: { project: WorkProject }) {
  return (
    project.figure && (
      <p className="job-figure">
        <b>{project.figure.value}</b>
        {project.figure.label}
      </p>
    )
  );
}

/** Wide screens: the job's main project across the page with its number set large, the others around it. */
function Spread({ job }: { job: Job }) {
  return (
    <div className="job-spread">
      {job.projects.map((p) => (
        <section key={p.title} aria-label={p.title}>
          <div className="job-stage">
            <ProjectDemo title={p.title} />
          </div>
          <div className="job-text">
            <BigNumber project={p} />
            <h4>
              <span>{p.title}</span>
              {p.result}
            </h4>
            <About project={p} />
          </div>
        </section>
      ))}
    </div>
  );
}

/** Phones: one project open at a time, so eight demos do not make an endless page. */
function Folded({ job }: { job: Job }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="job-fold">
      {job.projects.map((p, i) => (
        <li key={p.title} className={i === open ? 'is-on' : undefined}>
          <h4>
            <button type="button" aria-expanded={i === open} onClick={() => setOpen(i)}>
              <span>{p.title}</span>
              {p.result}
              {i !== open && <em>See it work</em>}
            </button>
          </h4>
          {i === open && (
            <>
              <div className="job-text">
                <BigNumber project={p} />
                <About project={p} />
              </div>
              <div className="job-stage">
                <ProjectDemo title={p.title} />
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Experience() {
  const wide = useMedia('(min-width: 901px)');
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">What I've built at work</h2>
        <p className="section-lead">Press things. Each screen replays how the real one works, with made-up data, so nothing here is confidential. The code scanner is the real one: paste your own code.</p>
        {experience.map((job) => (
          <article className="job" key={job.company}>
            <Heading job={job} />
            {wide ? <Spread job={job} /> : <Folded job={job} />}
          </article>
        ))}
        <div className="job-education">
          <h3>Education</h3>
          <p>
            <strong>{education.degree}</strong>
            {education.school}, <span style={{ whiteSpace: 'nowrap' }}>{education.dates}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
