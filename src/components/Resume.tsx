import { profile } from '../data/content';
import { DownloadIcon } from './Icons';
import './Resume.css';

/** The resume itself, readable here. public/resume-page.webp is a picture of the PDF: replace both together. */
export function Resume() {
  return (
    <section id="resume" className="resume">
      <div className="container resume-grid">
        <div>
          <h2 className="section-title">The short version</h2>
          <p>Everything above on one page, ready to forward to whoever decides. Updated {profile.resumeDate}.</p>
          <div className="resume-actions">
            <a className="btn btn-primary" href={profile.resumeUrl} target="_blank" rel="noreferrer">
              Read it now
            </a>
            <a className="btn btn-secondary" href={profile.resumeUrl} download>
              <DownloadIcon size={15} />
              Download PDF
            </a>
          </div>
        </div>
        <a className="resume-page" href={profile.resumeUrl} target="_blank" rel="noreferrer" aria-label="Open the resume" tabIndex={-1}>
          <img src="/resume-page.webp" width={1100} height={1555} alt="" loading="lazy" decoding="async" />
        </a>
      </div>
    </section>
  );
}
