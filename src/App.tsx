import { useEffect, useState } from 'react';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { ProjectPage } from './components/ProjectPage';
import { ProjectPanel } from './components/ProjectPanel';
import { FunProjects, Projects } from './components/Projects';
import { Publications } from './components/Publications';
import { Skills } from './components/Skills';
import { allProjects } from './data/stories';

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

/** The whole site in one scroll. A project link opens its story over the page and puts its address in the bar. */
function Home() {
  const [project, setProject] = useState<ReturnType<typeof projectAt>>();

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
      <Projects />
      <Experience />
      <FunProjects />
      <Publications />
      <Skills />
      {project && <ProjectPanel project={project} onClose={() => window.history.back()} />}
    </>
  );
}

const path = clean(window.location.pathname);
const shared = projectAt(path); // someone opened a project's own link: the full page

function App() {
  // Links to a section (like /#skills) arrive before React has rendered the
  // section, so the browser can't jump there itself. Scroll once the page is painted.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 120);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <div className="dot-grid" aria-hidden="true" />
      <Nav start={shared ? 'projects' : 'top'} />
      <main>
        {path === '/' ? <Home /> : shared ? <ProjectPage project={shared} /> : <NotFound />}
        <Contact />
      </main>
    </>
  );
}

export default App;
