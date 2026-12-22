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
