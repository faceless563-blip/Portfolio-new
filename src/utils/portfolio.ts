export type ProjectTopicTone = 'academic' | 'finance' | 'exam';
export type ProjectLayoutVariant = 'lead' | 'wide-secondary' | 'staggered-portrait';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  overview: string;
  category: string;
  focus: string;
  topicTone: ProjectTopicTone;
  technologies: string[];
  coverArtUrl: string;
  coverArtAlt: string;
  screenshotUrl: string | null;
  screenshotAlt: string;
  githubUrl: string | null;
  liveUrl: string | null;
}

export interface ExhibitionPanel {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
  projectId: string | null;
  targetHref: string;
}

export interface EducationEntry {
  id: string;
  order: number;
  period: string;
  level: string;
  programme: string;
  institution: string;
  streamOrDepartment: string;
  resultOrStatus: string;
}

export interface IeltsScoreItem {
  skill: string;
  score: string;
}

export function getAvailableCategories(projects: ProjectItem[]): string[] {
  const categories = new Set<string>();
  for (const project of projects) {
    if (project.category.trim()) {
      categories.add(project.category.trim());
    }
  }
  return ['All', ...Array.from(categories)];
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  selectedCategory: string,
): ProjectItem[] {
  if (!selectedCategory || selectedCategory === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === selectedCategory);
}

export function resolveProjectVisual(project: ProjectItem): {
  imageUrl: string;
  imageAlt: string;
  isScreenshot: boolean;
  captionLabel: string;
} {
  if (project.screenshotUrl && project.screenshotUrl.trim().length > 0) {
    return {
      imageUrl: project.screenshotUrl,
      imageAlt: project.screenshotAlt,
      isScreenshot: true,
      captionLabel: 'Application Capture',
    };
  }
  return {
    imageUrl: project.coverArtUrl,
    imageAlt: project.coverArtAlt,
    isScreenshot: false,
    captionLabel: 'Cover Study · Preview Pending',
  };
}

export function clampStripScrollDelta(
  currentLeft: number,
  direction: 'prev' | 'next',
  stepPx: number,
  maxScrollLeft: number,
): number {
  if (maxScrollLeft <= 0 || !Number.isFinite(currentLeft) || !Number.isFinite(stepPx)) {
    return 0;
  }
  const signedStep = direction === 'next' ? Math.abs(stepPx) : -Math.abs(stepPx);
  const next = currentLeft + signedStep;
  if (next < 0) return 0;
  if (next > maxScrollLeft) return maxScrollLeft;
  return Math.round(next);
}

export function getProjectLayoutVariant(
  index: number,
  totalCount: number,
): ProjectLayoutVariant {
  if (totalCount <= 1 || index === 0) {
    return 'lead';
  }
  return index % 2 === 1 ? 'wide-secondary' : 'staggered-portrait';
}

export function getProjectTopicClasses(tone: ProjectTopicTone): {
  surface: string;
  glow: string;
  accentLabel: string;
} {
  switch (tone) {
    case 'academic':
      return {
        surface: 'bg-gradient-to-br from-[#192231] via-[#13171F] to-[#0E0E10]',
        glow: 'bg-[radial-gradient(circle_at_80%_20%,rgba(116,154,209,0.2),transparent_62%)]',
        accentLabel: 'text-[#9CB7DF]',
      };
    case 'finance':
      return {
        surface: 'bg-gradient-to-br from-[#16241D] via-[#131A16] to-[#0E0E10]',
        glow: 'bg-[radial-gradient(circle_at_80%_20%,rgba(128,176,144,0.2),transparent_62%)]',
        accentLabel: 'text-[#A2C7AE]',
      };
    case 'exam':
      return {
        surface: 'bg-gradient-to-br from-[#281F15] via-[#1B1611] to-[#0E0E10]',
        glow: 'bg-[radial-gradient(circle_at_80%_20%,rgba(210,164,88,0.2),transparent_62%)]',
        accentLabel: 'text-[#D6B06C]',
      };
  }
}

export function clampScrollProgress(
  scrollY: number,
  documentHeight: number,
  viewportHeight: number,
): number {
  const scrollable = documentHeight - viewportHeight;
  if (scrollable <= 0 || !Number.isFinite(scrollY)) {
    return 0;
  }
  const ratio = scrollY / scrollable;
  if (ratio < 0) return 0;
  if (ratio > 1) return 1;
  return Number(ratio.toFixed(4));
}

export function isValidExternalHref(url: string | null | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:')
  );
}

export function sortEducationEntries(
  entries: EducationEntry[],
  direction: 'chronological' | 'recent-first',
): EducationEntry[] {
  const copy = [...entries];
  copy.sort((a, b) =>
    direction === 'chronological' ? a.order - b.order : b.order - a.order,
  );
  return copy;
}

export function formatBandScore(value: number): string {
  if (!Number.isFinite(value)) return '0.0';
  return value.toFixed(1);
}
