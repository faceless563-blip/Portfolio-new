export type ProjectTopicTone = 'academic' | 'finance' | 'exam';
export type ExhibitionTileTheme =
  | 'cobalt'
  | 'emerald'
  | 'saffron'
  | 'coral'
  | 'cream-ink';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  overview: string;
  category: string;
  focus: string;
  topicTone: ProjectTopicTone;
  displayCode: string;
  technologies: string[];
  screenshotUrl: string | null;
  screenshotAlt: string;
  githubUrl: string | null;
  liveUrl: string | null;
}

export interface ExhibitionPanel {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  metricOrTag: string;
  theme: ExhibitionTileTheme;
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
  accentColor: 'saffron' | 'coral' | 'cobalt';
}

export interface IeltsScoreItem {
  skill: string;
  score: string;
  accent: 'cobalt' | 'emerald' | 'saffron' | 'coral';
}

export interface ColorBlockStyle {
  bg: string;
  text: string;
  mutedText: string;
  accentHex: string;
  badgeText: string;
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

export function getProjectColorBlockTheme(tone: ProjectTopicTone): ColorBlockStyle {
  switch (tone) {
    case 'academic':
      return {
        bg: '#1D4ED8',
        text: '#F4EFE6',
        mutedText: 'rgba(244, 239, 230, 0.82)',
        accentHex: '#FACC15',
        badgeText: '#93C5FD',
      };
    case 'finance':
      return {
        bg: '#14532D',
        text: '#F4EFE6',
        mutedText: 'rgba(244, 239, 230, 0.82)',
        accentHex: '#EAB308',
        badgeText: '#86EFAC',
      };
    case 'exam':
      return {
        bg: '#EAB308',
        text: '#121214',
        mutedText: 'rgba(18, 18, 20, 0.78)',
        accentHex: '#121214',
        badgeText: '#FCD34D',
      };
  }
}

export function getExhibitionTileColors(theme: ExhibitionTileTheme): ColorBlockStyle {
  switch (theme) {
    case 'cobalt':
      return getProjectColorBlockTheme('academic');
    case 'emerald':
      return getProjectColorBlockTheme('finance');
    case 'saffron':
      return getProjectColorBlockTheme('exam');
    case 'coral':
      return {
        bg: '#DC4A38',
        text: '#F4EFE6',
        mutedText: 'rgba(244, 239, 230, 0.84)',
        accentHex: '#121214',
        badgeText: '#FCA5A5',
      };
    case 'cream-ink':
      return {
        bg: '#F4EFE6',
        text: '#121214',
        mutedText: 'rgba(18, 18, 20, 0.74)',
        accentHex: '#2563EB',
        badgeText: '#93C5FD',
      };
  }
}

export function resolveProjectVisualState(project: ProjectItem): {
  hasScreenshot: boolean;
  captionLabel: string;
} {
  if (project.screenshotUrl && project.screenshotUrl.trim().length > 0) {
    return {
      hasScreenshot: true,
      captionLabel: 'Application Capture',
    };
  }
  return {
    hasScreenshot: false,
    captionLabel: 'Typographic Study · Capture Pending',
  };
}

export function clampStripScrollDelta(
  currentLeft: number,
  direction: 'prev' | 'next',
  stepPx: number,
  maxScrollLeft: number,
): number {
  if (
    maxScrollLeft <= 0 ||
    !Number.isFinite(currentLeft) ||
    !Number.isFinite(stepPx)
  ) {
    return 0;
  }
  const signedStep = direction === 'next' ? Math.abs(stepPx) : -Math.abs(stepPx);
  const next = currentLeft + signedStep;
  if (next < 0) return 0;
  if (next > maxScrollLeft) return maxScrollLeft;
  return Math.round(next);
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
