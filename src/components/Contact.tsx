import { profile, whatsappUrl } from '../data/content';
import { GithubIcon, HuggingFaceIcon, KaggleIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from './Icons';
import { SectionEyebrow } from './SectionEyebrow';
import './Contact.css';

export function Contact() {
  const year = new Date().getFullYear();
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <SectionEyebrow num="05" label="Get in touch" />
        <div className="contact-card card">
          <h2 className="contact-title">Let's talk</h2>
          <p className="contact-sub">
            Reach out directly by email, or find me on any of these.
          </p>

          <div className="contact-social">
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <MailIcon size={18} />
              <span>Email</span>
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon size={18} />
              <span>GitHub</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon size={18} />
              <span>LinkedIn</span>
            </a>
            {profile.whatsappNumber && (
              <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <WhatsAppIcon size={18} />
                <span>WhatsApp</span>
              </a>
            )}
            <a href={profile.kaggle} target="_blank" rel="noreferrer" aria-label="Kaggle">
              <KaggleIcon size={18} />
              <span>Kaggle</span>
            </a>
            <a href={profile.huggingface} target="_blank" rel="noreferrer" aria-label="Hugging Face">
              <HuggingFaceIcon size={18} />
              <span>Hugging Face</span>
            </a>
          </div>
        </div>

        <footer className="footer">
          <span>© {year} {profile.name}</span>
        </footer>
      </div>
    </section>
  );
}
