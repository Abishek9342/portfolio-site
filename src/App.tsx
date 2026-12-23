import { useEffect, useState } from 'react';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { ProjectPage } from './components/ProjectPage';
import { ProjectPanel } from './components/ProjectPanel';
import { FunProjects, Projects } from './components/Projects';
import { Publications } from './components/Publications';
import { Resume } from './components/Resume';
import { Skills } from './components/Skills';
import { Trust } from './components/Trust';
import { allProjects } from './data/stories';

const [visit] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
const cameBack = visit?.type === 'reload' || visit?.type === 'back_forward';

const clean = (path: string) => path.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
const projectAt = (path: string) => allProjects.find((p) => clean(path) === `/projects/${p.story.slug}`);

function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">This page does not exist</h1>
        <a className="btn btn-primary" href="/#projects">
          See the projects
        </a>
      </div>
    </section>
  );
}

const REST = [Projects, Experience, Trust, FunProjects, Skills, Publications, Resume];

/** The whole site in one scroll. A project link opens its story over the page and puts its address in the bar. */
function Home() {
  const [project, setProject] = useState<ReturnType<typeof projectAt>>();

  // The first screen is drawn before the rest of this long page, which then follows one section at a time, so a slow
  // phone is neither left blank nor frozen. A link to a section, a reload and the Back button all need the full height
  // at once, to land in the right place.
  const [built, setBuilt] = useState(window.location.hash !== '' || cameBack ? REST.length : 0);
  useEffect(() => {
    if (built >= REST.length) return;
    let t = 0;
    const frame = requestAnimationFrame(() => (t = window.setTimeout(() => setBuilt(built + 1))));
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(t);
    };
  }, [built]);

  useEffect(() => {
    const title = document.title;
    const show = (p: ReturnType<typeof projectAt>) => {
      setProject(p);
      document.title = p ? `${p.title} | Abishek S` : title;
    };
    const onClick = (e: MouseEvent) => {
      if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; // new tab and the like: a normal link
      const a = e.target instanceof Element && e.target.closest('a');
      const p = a && a.origin === window.location.origin ? projectAt(a.pathname) : undefined;
      if (!p) return;
      e.preventDefault();
      // One history step however many projects are read, so Back always returns to the page.
      window.history[projectAt(window.location.pathname) ? 'replaceState' : 'pushState'](null, '', `/projects/${p.story.slug}`);
      show(p);
    };
    const onPop = () => show(projectAt(window.location.pathname));
    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onPop);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', onPop);
    };
  }, []);

  return (
    <>
      <Hero />
      {REST.slice(0, built).map((Section) => (
        <Section key={REST.indexOf(Section)} />
      ))}
      {project && <ProjectPanel project={project} onClose={() => window.history.back()} />}
    </>
  );
}

const PLACE = 'place'; // how far down this tab was when it left the page
const path = clean(window.location.pathname);
const shared = projectAt(path); // someone opened a project's own link: the full page

function App() {
  // Links to a section (like /#skills) arrive before React has rendered the
  // section, so the browser can't jump there itself. Scroll once the page is painted.
  // After a reload or the Back button the browser is just as early, so the place is remembered here.
  useEffect(() => {
    const leave = () => sessionStorage.setItem(PLACE, JSON.stringify([path, window.scrollY]));
    window.addEventListener('pagehide', leave);
    const [left, y] = JSON.parse(sessionStorage.getItem(PLACE) ?? '[]') as [string?, number?];
    if (cameBack && left === path && y) {
      const t = window.setTimeout(() => window.scrollTo({ top: y, behavior: 'instant' }), 60);
      return () => {
        window.clearTimeout(t);
        window.removeEventListener('pagehide', leave);
      };
    }
    return () => window.removeEventListener('pagehide', leave);
  }, []);

  // A project opened over the home page and then reloaded is a page of its own, so Back has to load the home page again.
  useEffect(() => {
    if (path === '/') return; // Home handles its own history
    const onPop = () => clean(window.location.pathname) !== path && window.location.reload();
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if (cameBack) return;
    const id = window.location.hash.slice(1); // section ids are plain letters, so there is nothing to decode
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 120);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <Nav start={shared ? 'projects' : 'top'} />
      <main>
        {path === '/' ? <Home /> : shared ? <ProjectPage project={shared} /> : <NotFound />}
        <Contact />
      </main>
    </>
  );
}

export default App;
