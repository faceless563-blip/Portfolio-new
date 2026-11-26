import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampScrollProgress,
  clampStripScrollDelta,
  filterProjectsByCategory,
  formatBandScore,
  getAvailableCategories,
  getExhibitionTileColors,
  getProjectColorBlockTheme,
  isValidExternalHref,
  resolveProjectVisualState,
  sortEducationEntries,
  type EducationEntry,
  type ProjectItem,
} from './portfolio';

const sampleProjects: ProjectItem[] = [
  {
    id: 'ielts-journey',
    index: '01',
    title: 'IELTS Journey',
    shortDescription: 'Study preparation tracker.',
    overview: 'Tracks IELTS study tasks.',
    category: 'Web Development',
    focus: 'Study Tracking',
    topicTone: 'academic',
    displayCode: '7.5',
    technologies: ['HTML', 'Web Development'],
    screenshotUrl: null,
    screenshotAlt: 'Placeholder',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'finance-tracker',
    index: '02',
    title: 'Finance Tracker',
    shortDescription: 'Tracks earnings and spending.',
    overview: 'Built with Google AI Studio.',
    category: 'AI-Assisted',
    focus: 'Personal Finance',
    topicTone: 'finance',
    displayCode: 'LEDGER',
    technologies: ['Google AI Studio', 'Web Application'],
    screenshotUrl: '/src/assets/images/custom_capture.png',
    screenshotAlt: 'Finance Tracker UI screenshot',
    githubUrl: null,
    liveUrl: null,
  },
];

const sampleEducation: EducationEntry[] = [
  {
    id: 'ssc',
    order: 1,
    period: '2018–2023',
    level: 'SSC',
    programme: 'Secondary School Certificate',
    institution: 'Sarikal Secondary School',
    streamOrDepartment: 'Science',
    resultOrStatus: 'GPA 4.78',
    accentColor: 'saffron',
  },
  {
    id: 'hsc',
    order: 2,
    period: '2023–2025',
    level: 'HSC',
    programme: 'Higher Secondary Certificate',
    institution: 'Amrita Lal Dey College',
    streamOrDepartment: 'Science',
    resultOrStatus: 'GPA 3.50',
    accentColor: 'coral',
  },
];

test('getAvailableCategories prepends All and deduplicates categories', () => {
  assert.deepEqual(getAvailableCategories(sampleProjects), [
    'All',
    'Web Development',
    'AI-Assisted',
  ]);
});

test('filterProjectsByCategory returns matching items or all when All is selected', () => {
  assert.equal(filterProjectsByCategory(sampleProjects, 'All').length, 2);
  const filtered = filterProjectsByCategory(sampleProjects, 'AI-Assisted');
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].id, 'finance-tracker');
});

test('resolveProjectVisualState distinguishes typographic study vs live screenshot capture', () => {
  const pending = resolveProjectVisualState(sampleProjects[0]);
  assert.equal(pending.hasScreenshot, false);
  assert.equal(pending.captionLabel, 'Typographic Study · Capture Pending');

  const captured = resolveProjectVisualState(sampleProjects[1]);
  assert.equal(captured.hasScreenshot, true);
  assert.equal(captured.captionLabel, 'Application Capture');
});

test('getProjectColorBlockTheme and getExhibitionTileColors provide distinct high-contrast palettes', () => {
  const academic = getProjectColorBlockTheme('academic');
  const finance = getProjectColorBlockTheme('finance');
  const exam = getProjectColorBlockTheme('exam');
  const coral = getExhibitionTileColors('coral');

  assert.notEqual(academic.bg, finance.bg);
  assert.notEqual(finance.bg, exam.bg);
  assert.equal(exam.text, '#121214');
  assert.equal(coral.text, '#F4EFE6');
});

test('clampStripScrollDelta bounds horizontal gallery strip scroll position safely', () => {
  assert.equal(clampStripScrollDelta(0, 'prev', 320, 800), 0);
  assert.equal(clampStripScrollDelta(200, 'next', 320, 800), 520);
  assert.equal(clampStripScrollDelta(700, 'next', 320, 800), 800);
  assert.equal(clampStripScrollDelta(150, 'prev', 320, 800), 0);
  assert.equal(clampStripScrollDelta(100, 'next', 320, 0), 0);
});

test('clampScrollProgress bounds output between 0 and 1 and handles non-scrollable pages', () => {
  assert.equal(clampScrollProgress(0, 900, 900), 0);
  assert.equal(clampScrollProgress(-50, 2000, 900), 0);
  assert.equal(clampScrollProgress(550, 2000, 900), 0.5);
  assert.equal(clampScrollProgress(5000, 2000, 900), 1);
});

test('isValidExternalHref accepts safe protocols and rejects empty or null links', () => {
  assert.equal(isValidExternalHref('https://github.com/faceless563-blip'), true);
  assert.equal(isValidExternalHref('mailto:moni071075@gmail.com'), true);
  assert.equal(isValidExternalHref(null), false);
  assert.equal(isValidExternalHref('   '), false);
  assert.equal(isValidExternalHref('javascript:alert(1)'), false);
});

test('sortEducationEntries orders entries chronologically and reverse chronologically', () => {
  const asc = sortEducationEntries(sampleEducation, 'chronological');
  assert.deepEqual(
    asc.map((e) => e.id),
    ['ssc', 'hsc'],
  );

  const desc = sortEducationEntries(sampleEducation, 'recent-first');
  assert.deepEqual(
    desc.map((e) => e.id),
    ['hsc', 'ssc'],
  );
});

test('formatBandScore always preserves one decimal place', () => {
  assert.equal(formatBandScore(9), '9.0');
  assert.equal(formatBandScore(7.5), '7.5');
});
