import { useEffect, useRef } from 'react';
import type { StoryProject } from '../data/stories';
import { ProjectPage } from './ProjectPage';
import './ProjectPanel.css';

/** A project's full story, over the page. Escape, the button and a click outside all close it. */
export function ProjectPanel({ project, onClose }: { project: StoryProject; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    document.querySelectorAll('audio').forEach((a) => a.pause()); // a clip playing on the page behind
    const dialog = ref.current;
    const opener = document.activeElement;
    dialog?.showModal();
    return () => {
      dialog?.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="panel"
      aria-label={project.title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="panel-scroll" key={project.title}>
        <div className="panel-bar">
          {project.from}
          <button type="button" className="panel-close" onClick={onClose}>
            Close
          </button>
        </div>
        <ProjectPage project={project} inPanel />
      </div>
    </dialog>
  );
}
