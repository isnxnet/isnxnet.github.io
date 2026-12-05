import { getCollection } from 'astro:content';

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((first, second) =>
    first.data.order - second.data.order || first.id.localeCompare(second.id),
  );
}

export function projectUrl(id: string) {
  return `/projects/${id}/`;
}
