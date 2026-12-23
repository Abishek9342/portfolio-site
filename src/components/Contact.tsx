import { useState } from 'react';
import { profile, whatsappUrl } from '../data/content';
import { GithubIcon, HuggingFaceIcon, KaggleIcon, LinkedInIcon, WhatsAppIcon } from './Icons';
import './Contact.css';

const LINKS = [
  { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedInIcon },
  { label: 'GitHub', href: profile.github, Icon: GithubIcon },
  { label: 'WhatsApp', href: whatsappUrl, Icon: WhatsAppIcon },
  { label: 'Hugging Face', href: profile.huggingface, Icon: HuggingFaceIcon },
  { label: 'Kaggle', href: profile.kaggle, Icon: KaggleIcon },
];

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = () =>
    navigator.clipboard.writeText(profile.email).then(
      () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      },
      () => {}, // blocked by the browser: the address is there to select
    );

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-main">
            <h2 className="section-title">Hiring? Let's talk.</h2>
            <p>I like working with teams that want AI in daily use, not in a slide deck. Email is the fastest way to reach me.</p>
          </div>
          <div>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="contact-actions">
              <button type="button" className="btn btn-primary" onClick={() => void copy()}>
                <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
              </button>
              <a className="btn btn-secondary" href={profile.resumeUrl} download>
                Download resume
              </a>
            </div>
            <ul className="contact-social">
              {LINKS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer">
                    <Icon size={18} />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <footer className="footer">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </div>
    </section>
  );
}
