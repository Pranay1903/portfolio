import type { ProjectCategory, ProjectItem } from '../types/portfolio';

export type ProjectFilterOption = 'All Work' | ProjectCategory;

/**
 * Derives meaningful category filter options strictly from existing projects.
 * When fewer than 2 distinct categories exist, returns an empty array so no
 * redundant or empty filter tabs are rendered.
 */
export function deriveProjectFilters(projects: ProjectItem[]): ProjectFilterOption[] {
  const uniqueCategories = Array.from(new Set(projects.map((p) => p.category)));
  if (uniqueCategories.length <= 1) {
    return [];
  }
  return ['All Work', ...uniqueCategories];
}

export function filterProjects(projects: ProjectItem[], activeFilter: ProjectFilterOption): ProjectItem[] {
  if (activeFilter === 'All Work') {
    return projects;
  }
  return projects.filter((project) => project.category === activeFilter);
}

export function getProjectIdFromLocation(projects: ProjectItem[]): string | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const params = new URLSearchParams(window.location.search);
  const queryId = params.get('project');
  if (queryId && projects.some((p) => p.id === queryId)) {
    return queryId;
  }
  const hash = window.location.hash;
  if (hash.startsWith('#project-')) {
    const hashId = hash.slice('#project-'.length);
    if (projects.some((p) => p.id === hashId)) {
      return hashId;
    }
  }
  return null;
}

export function syncProjectUrl(projectId: string | null): void {
  if (typeof window === 'undefined') {
    return;
  }
  const url = new URL(window.location.href);
  if (projectId) {
    url.searchParams.set('project', projectId);
  } else {
    url.searchParams.delete('project');
    if (url.hash.startsWith('#project-')) {
      url.hash = '';
    }
  }
  window.history.replaceState(null, '', url.toString());
}
