import { useState } from 'react';
import { experience, type Experience as Job, type WorkProject } from '../data/content';
import { projectUrl } from '../data/stories';
import { ProjectDemo } from './ProjectDemo';
import { Tags } from './ProjectParts';
import { RichText } from './RichText';
import { SectionEyebrow } from './SectionEyebrow';
import './Experience.css';

function ProjectItem({ project, open, onOpen }: { project: WorkProject; open: boolean; onOpen: () => void }) {
  return (
    <li className={open ? 'job-project is-open' : 'job-project'}>
      <h4>
        <button type="button" aria-expanded={open} onClick={onOpen}>
          {project.title}
        </button>
      </h4>
      {open && (
        <>
          <div className="job-text">
            <p className="job-project-summary">
              <RichText text={project.summary} />
            </p>
            <Tags tags={project.tags} />
            <a className="job-link" href={projectUrl(project.title)}>
              How I built it
            </a>
          </div>
          <div className="job-stage">
            <ProjectDemo title={project.title} />
          </div>
        </>
      )}
    </li>
  );
}

function JobBlock({ job }: { job: Job }) {
  const [open, setOpen] = useState(0);
  return (
    <article className="job">
      <header className="job-header">
        <h3 className="job-company">{job.company}</h3>
        <span className="job-role">{job.role}</span>
        <span className="job-dates">{job.dates}</span>
      </header>
      <ul className="job-projects">
        {job.projects.map((p, i) => (
          <ProjectItem project={p} open={i === open} onOpen={() => setOpen(i)} key={p.title} />
        ))}
      </ul>
    </article>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionEyebrow label="Work experience" />
        <h2 className="section-title">Experience</h2>
        <p className="job-intro">Pick a project and use it. The screens are rebuilt for this page with made-up data, so nothing here is confidential.</p>
        {experience.map((job) => (
          <JobBlock job={job} key={job.company} />
        ))}
      </div>
    </section>
  );
}
