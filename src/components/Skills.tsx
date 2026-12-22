import { useMemo, useState } from 'react';
import { skillGroups } from '../data/content';
import { projectUrl } from '../data/stories';
import { matchJob, projectsFor } from '../data/skillProof';
import { techIcons } from '../data/techIcons';
import { SectionEyebrow } from './SectionEyebrow';
import './Skills.css';

const SAMPLES = [
  {
    label: 'AI engineer',
    text: 'We need an AI engineer to build LLM agents and RAG systems for real users. You know Python, FastAPI, LangChain and tool calling, you have shipped on AWS Lambda or GCP, and you can fine-tune a model when a prompt is not enough. PostgreSQL and MCP are a plus. We run on Kubernetes.',
  },
  {
    label: 'Full-stack developer',
    text: 'Full-stack developer for our internal tools. React, TypeScript and Tailwind on the front, Python with FastAPI, SQLAlchemy and PostgreSQL behind it. You write automated tests, handle JWT login, and look after nginx on Linux. Redis is a plus.',
  },
  {
    label: 'Speech and language',
    text: 'Machine learning engineer for Indian languages. You have trained speech recognition or machine translation models in PyTorch, know Whisper and Hugging Face, and can make a model run without a GPU. Experience with JAX helps.',
  },
];

export function Skills() {
  const [post, setPost] = useState(SAMPLES[0].text);
  const [picked, setPicked] = useState<string | null>(null); // one skill tapped on the wall
  const { found, missing } = useMemo(() => matchJob(post), [post]);
  const lit = picked ? [picked] : found;
  const projects = projectsFor(lit).slice(0, 5);
  const asked = found.length + missing.length;

  function read(text: string) {
    setPost(text);
    setPicked(null);
  }

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionEyebrow label="Test me against your job" />
        <h2 className="section-title">Skills</h2>
        <p className="skills-intro">Paste a job post. The skills it asks for light up, and you get the projects where I used them.</p>

        <div className="fit">
          <div className="fit-post">
            <div className="fit-samples" role="group" aria-label="Example job posts">
              {SAMPLES.map((s) => (
                <button type="button" key={s.label} aria-pressed={post === s.text} onClick={() => read(s.text)}>
                  {s.label}
                </button>
              ))}
              <button type="button" aria-pressed={post === ''} onClick={() => read('')}>
                Paste yours
              </button>
            </div>
            <textarea
              aria-label="Job post"
              value={post}
              onChange={(e) => read(e.target.value)}
              placeholder="Paste the job post here"
              spellCheck={false}
            />
            <p className="fit-note">Read in your browser only. Nothing is sent anywhere.</p>
          </div>

          <div className="fit-proof" aria-live="polite">
            <h3>
              {picked ?? (asked ? `I cover ${found.length} of the ${asked} skills it names` : 'Waiting for a job post')}
            </h3>
            {!picked && missing.length > 0 && <p className="fit-missing">Not on my list: {missing.join(', ')}</p>}
            {picked && !projects.length && <p className="fit-missing">On my list, but no project on this page shows it.</p>}
            {!picked && !asked && <p className="fit-missing">Or tap any skill below to see where I used it.</p>}
            <ul>
              {projects.map((p) => (
                <li key={p.title}>
                  <a href={projectUrl(p.title)}>
                    <strong>{p.title}</strong>
                    <span>{p.used.join(', ')}</span>
                    <em>See it</em>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="wall">
          {skillGroups.map((group) => (
            <div className="wall-group" key={group.label}>
              <h3>{group.label}</h3>
              <div className="wall-tiles">
                {group.items.map((item, i) => {
                  const icon = techIcons[item];
                  const on = lit.includes(item);
                  return (
                    <button
                      type="button"
                      key={item}
                      className={on ? 'skill-tile is-lit' : 'skill-tile'}
                      style={{ transitionDelay: `${i * 35}ms` }}
                      aria-pressed={picked === item}
                      onClick={() => setPicked(picked === item ? null : item)}
                    >
                      {icon && (
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                          <path d={icon.path} />
                        </svg>
                      )}
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
