import { useSteps } from './work/useSteps';
import type { PublishedItem } from '../data/content';

/** A package with what it printed when run: the command types itself, then the saved output appears. */
export function PackageRun({ item }: { item: PublishedItem & { run: { command: string; output: string[] } } }) {
  const { command, output } = item.run;
  const { ref, step, replay } = useSteps<HTMLElement>(command.length + output.length, 16);
  const typed = Math.min(step, command.length);
  return (
    <article className="pkg" ref={ref}>
      <header>
        <a href={item.link} target="_blank" rel="noreferrer">
          {item.title}
        </a>
        <button type="button" onClick={replay} aria-label={`Run again: ${item.title}`}>
          Run again
        </button>
      </header>
      <p>{item.detail}</p>
      <p className="sr-only">
        {command} prints: {output.join(', ')}
      </p>
      <pre aria-hidden="true">
        <code>
          <span className="pkg-prompt">$ </span>
          {command.slice(0, typed)}
          <span className="pkg-rest">{command.slice(typed)}</span>
          {output.map((line, i) => (
            <span key={line} className={step > command.length + i ? 'pkg-out is-on' : 'pkg-out'}>
              {line}
            </span>
          ))}
        </code>
      </pre>
    </article>
  );
}
