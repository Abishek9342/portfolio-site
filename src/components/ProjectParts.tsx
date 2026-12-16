import { RichText } from './RichText';
import './ProjectParts.css';

// Pieces shared by Experience and Projects.

export function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="proj-tags" aria-label="Built with">
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}

export function Details({ title, text }: { title: string; text: string }) {
  return (
    <details className="proj-details">
      <summary aria-label={`Details: ${title}`}>Details</summary>
      <p>
        <RichText text={text} />
      </p>
    </details>
  );
}
