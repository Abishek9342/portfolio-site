import { allProjects } from './stories.ts';

// Every address besides the home page. vite.config.ts writes one HTML file for each, so a shared project link has its
// own title and preview.
export const routes = allProjects.map((p) => ({
  path: `/projects/${p.story.slug}`,
  title: `${p.title} | Abishek S`,
  description: p.summary.replaceAll('**', ''),
}));
