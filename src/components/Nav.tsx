import { useEffect, useState } from 'react';
import { profile } from '../data/content';
import './Nav.css';

const links = [
  { id: 'top', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'publications', label: 'Publications' },
  { id: 'contact', label: 'Contact' },
];

// Sections without a link of their own
const PART_OF: Record<string, string> = { trust: 'experience', fun: 'experience', resume: 'contact' };

/** `start` is the section to mark until scrolling says otherwise. A project's own page has none of its own but Contact. */
export function Nav({ start }: { start: string }) {
  const [active, setActive] = useState(start);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) if (isIntersecting) setActive(PART_OF[target.id] ?? (target.id || start));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    // The home page builds most of its sections just after the first screen, so watch for them too.
    const observe = () => document.querySelectorAll('main > *:not(dialog)').forEach((el) => observer.observe(el));
    const arrivals = new MutationObserver(observe);
    arrivals.observe(document.querySelector('main')!, { childList: true });
    observe();
    return () => {
      arrivals.disconnect();
      observer.disconnect();
    };
  }, [start]);

  return (
    <header className="nav-header">
      <div className="container nav-inner">
        <a href="/#top" className="nav-logo">
          Abishek<span className="nav-logo-dot">.</span>
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className={open ? 'nav-toggle-bars nav-toggle-open' : 'nav-toggle-bars'} />
        </button>
        <nav id="site-nav" className={open ? 'nav-links nav-links-open' : 'nav-links'}>
          {links.map((link) => (
            <a
              href={`/#${link.id}`}
              key={link.id}
              className={active === link.id ? 'nav-link-active' : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a className="nav-resume" href={profile.resumeUrl} download>
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
