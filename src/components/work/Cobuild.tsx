import { useEffect, useMemo, useState } from 'react';
import { loadPatterns, scan, type Finding } from '../../lib/truscanner';
import { useSteps } from './useSteps';

const CALLS = [
  ['create_lead', '{ company: "Example Robotics" }'],
  ['enrich_lead_contacts', '{ roles: ["CISO", "CTO"] }'],
  ['update_lead_score', '{ score: 78 }'],
  ['set_reminder', '{ when: "Monday 10:00" }'],
];

export function LeadsView() {
  const { ref, step, replay } = useSteps<HTMLDivElement>(CALLS.length, 450);
  return (
    <div className="win leads" ref={ref}>
      <div>
        <p className="bubble me">Add Example Robotics, find who runs security, and remind me on Monday.</p>
        <ul className="calls">
          {CALLS.map(([name, args], i) => (
            <li key={name} className={step > i ? 'is-on' : undefined}>
              <code>{name}</code>
              <small>{args}</small>
            </li>
          ))}
        </ul>
      </div>
      <div className="lead">
        <p className="win-title">{step > 0 ? 'Example Robotics' : 'No lead yet'}</p>
        <dl>
          <div className={step > 1 ? 'is-on' : undefined}>
            <dt>Contacts</dt>
            <dd>Head of Security, CTO</dd>
          </div>
          <div className={step > 2 ? 'is-on' : undefined}>
            <dt>Fit score</dt>
            <dd className="lead-score">78</dd>
          </div>
          <div className={step > 3 ? 'is-on' : undefined}>
            <dt>Slack reminder</dt>
            <dd>Monday, 10:00</dd>
          </div>
        </dl>
        <button type="button" className="mini" onClick={replay}>
          Run again
        </button>
      </div>
    </div>
  );
}

// Section 6(4) of the Digital Personal Data Protection Act, 2023, in plain words. The guide is a made-up example source.
const ANSWER = 'Yes. A person can withdraw consent at any time, and it must be about as easy as giving it was. [1] Put the option where they first agreed. [2]'.split(' ');

export function LegalView() {
  const { ref, step } = useSteps<HTMLDivElement>(ANSWER.length, 40);
  const [source, setSource] = useState<string | null>(null);
  return (
    <div className="win chat" ref={ref}>
      <p className="bubble me">Can a customer take back consent under India's data protection law?</p>
      <p className="bubble legal is-on">
        {ANSWER.map((w, i) => {
          const cite = /^\[(\d)\]$/.exec(w);
          return (
            <span key={i} className={i < step ? 'on' : undefined}>
              {cite ? (
                <button type="button" className={cite[1] === source ? 'cite is-on' : 'cite'} onClick={() => setSource(cite[1])} aria-label={`Show source ${cite[1]}`}>
                  {cite[1]}
                </button>
              ) : (
                w
              )}{' '}
            </span>
          );
        })}
      </p>
      <ul className={step >= ANSWER.length ? 'sources is-on' : 'sources'}>
        <li className={source === '1' ? 'is-picked' : undefined}>
          <b>1. DPDP Act 2023, section 6(4)</b>
          <span className="tag-law">Binding law</span>
        </li>
        <li className={source === '2' ? 'is-picked' : undefined}>
          <b>2. Consent design guide (example)</b>
          <span>Guidance only</span>
        </li>
      </ul>
    </div>
  );
}

const SAMPLE = `user = {
  "email_address": form["email"],
  "phone_number": form["phone_number"],
  "date_of_birth": form["dob"],
  "credit_card_number": form["card"],
}
log.info(user)`;

export function ScannerView() {
  const [code, setCode] = useState(SAMPLE);
  const [elements, setElements] = useState<Awaited<ReturnType<typeof loadPatterns>>>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    loadPatterns().then(setElements, () => setFailed(true));
  }, []);
  const found = useMemo<Finding[]>(() => (elements ? scan(code.slice(0, 20000), elements) : []), [code, elements]);
  return (
    <div className="win scanner">
      <label>
        <span>Edit this, or paste your own code</span>
        <textarea value={code} onChange={(e) => setCode(e.target.value)} spellCheck={false} autoCapitalize="off" rows={9} />
      </label>
      <div className="found" aria-live="polite">
        <p className="win-title">{failed ? 'The patterns did not load' : elements ? `${found.length} found` : 'Loading patterns'}</p>
        <ul>
          {found.slice(0, 6).map((f) => (
            <li key={f.line + f.name}>
              <b>{f.name}</b>
              <small>
                Line {f.line}, {f.sensitivity}
              </small>
            </li>
          ))}
        </ul>
        {found.length > 6 && <small>and {found.length - 6} more</small>}
        {elements && !found.length && <small>No personal data names in this code.</small>}
      </div>
      <p className="win-note">Not a mock-up: truScanner's real patterns, running in your browser. Your code never leaves this page.</p>
    </div>
  );
}

const THREADS = ['Launch date moved to May', 'Priya owns the pricing page', 'Use the blue logo'];

export function MemoryView() {
  const { ref, step, replay } = useSteps<HTMLDivElement>(THREADS.length + 1, 550);
  const done = step > THREADS.length;
  return (
    <div className="win memory" ref={ref}>
      <div className="threads">
        {THREADS.map((t, i) => (
          <div key={t} className={step > i ? 'is-on' : undefined}>
            <small>Thread {i + 1}</small>
            <i />
            <i />
            <i />
          </div>
        ))}
      </div>
      <div className="store">
        <p className="win-title">Channel memory</p>
        <ul>
          {THREADS.map((t, i) => (
            <li key={t} className={step > i ? 'is-on' : undefined}>
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="tokens">
        <span>Tokens sent with each message</span>
        <i style={{ width: done ? '40%' : '100%' }} />
        <b>{done ? 'About 60% less' : 'Full history'}</b>
        <button type="button" className="mini" onClick={replay}>
          Run again
        </button>
      </div>
    </div>
  );
}
