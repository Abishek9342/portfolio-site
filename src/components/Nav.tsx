import { useEffect, useState } from 'react';
import './Nav.css';

const links = [
  { href: '#top', id: 'top', label: 'Home' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#publications', id: 'publications', label: 'Publications' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

const BLOG = 'https://ada-blog.pages.dev/';

export function Nav() {
  const [active, setActive] = useState('top');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="nav-header">
      <div className="container nav-inner">
        <a href="#top" className="nav-logo">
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
              href={link.href}
              key={link.href}
              className={active === link.id ? 'nav-link-active' : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href={BLOG} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
            Blog
          </a>
        </nav>
      </div>
    </header>
  );
}
