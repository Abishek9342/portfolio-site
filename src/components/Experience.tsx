import { experience } from '../data/content';
import { ArrowUpRightIcon } from './Icons';
import { Details, Tags } from './ProjectParts';
import { RichText } from './RichText';
import { SectionEyebrow } from './SectionEyebrow';
import './Experience.css';

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionEyebrow num="01" label="Work experience" />
        <h2 className="section-title">Experience</h2>

        {experience.map((job) => (
          <article className="job" key={job.company}>
            <header className="job-header">
              <div className="job-header-inner">
                <h3 className="job-company">{job.company}</h3>
                <span className="job-role">{job.role}</span>
                <span className="job-dates">{job.dates}</span>
              </div>
            </header>
            <div className="job-projects card">
              {job.projects.map((project) => (
                <div className="job-project" key={project.title}>
                  <h4 className="job-project-title">
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noreferrer">
                        {project.title}
                        <ArrowUpRightIcon size={11} />
                      </a>
                    ) : (
                      project.title
                    )}
                  </h4>
                  <p className="job-project-summary">
                    <RichText text={project.summary} />
                  </p>
                  <Tags tags={project.tags} />
                  <Details title={project.title} text={project.description} />
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
