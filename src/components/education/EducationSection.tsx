import { useMemo, useState } from 'react';
import { EDUCATION_DATA } from '../../data/portfolio';
import { sortEducationEntries } from '../../utils/portfolio';
import { EditorialReveal } from '../ui/EditorialReveal';
import { SectionHeader } from '../ui/SectionHeader';

const EDUCATION_ACCENT_STYLES = {
  saffron: {
    barBg: '#EAB308',
    barText: '#121214',
    metricText: '#EAB308',
  },
  coral: {
    barBg: '#DC4A38',
    barText: '#F4EFE6',
    metricText: '#F87171',
  },
  cobalt: {
    barBg: '#2563EB',
    barText: '#F4EFE6',
    metricText: '#60A5FA',
  },
} as const;

export function EducationSection() {
  const [direction, setDirection] = useState<'chronological' | 'recent-first'>(
    'chronological',
  );

  const orderedEntries = useMemo(
    () => sortEducationEntries(EDUCATION_DATA, direction),
    [direction],
  );

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-24 bg-[#0E0E10] text-[#F4EFE6] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <EditorialReveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between pb-10 border-b border-[#F4EFE6]/14">
            <div id="education-heading">
              <SectionHeader
                index="04"
                label="Education"
                titleSolid="Academic"
                titleOutline="timeline."
                tone="dark"
                accentColor="saffron"
              />
            </div>

            <div
              role="group"
              aria-label="Order education timeline"
              className="flex items-center gap-1 border border-[#F4EFE6]/20 bg-[#17171A] p-1 self-start md:self-auto"
            >
              <button
                type="button"
                aria-pressed={direction === 'chronological'}
                onClick={() => setDirection('chronological')}
                className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  direction === 'chronological'
                    ? 'bg-[#EAB308] text-[#121214]'
                    : 'text-[#B4AFA6] hover:text-[#F4EFE6]'
                }`}
              >
                Chronological
              </button>
              <button
                type="button"
                aria-pressed={direction === 'recent-first'}
                onClick={() => setDirection('recent-first')}
                className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  direction === 'recent-first'
                    ? 'bg-[#EAB308] text-[#121214]'
                    : 'text-[#B4AFA6] hover:text-[#F4EFE6]'
                }`}
              >
                Most Recent
              </button>
            </div>
          </div>
        </EditorialReveal>

        {/* Unified 3-Column Bold Grid Cards */}
        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {orderedEntries.map((entry, idx) => {
            const palette = EDUCATION_ACCENT_STYLES[entry.accentColor];
            return (
              <li
                key={entry.id}
                className="flex h-full flex-col border border-[#F4EFE6]/16 bg-[#17171A]"
              >
                <EditorialReveal delay={idx * 0.06} className="flex h-full flex-col">
                  {/* Color-Blocked Top Banner */}
                  <div
                    className="flex items-center justify-between px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.1em]"
                    style={{
                      backgroundColor: palette.barBg,
                      color: palette.barText,
                    }}
                  >
                    <span className="tabular-nums">{entry.period}</span>
                    <span>{entry.level}</span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 space-y-6">
                    <div className="space-y-2">
                      <h3 className="font-sans font-bold text-xl md:text-[1.35rem] leading-snug text-[#F4EFE6]">
                        {entry.programme}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#B4AFA6]">
                        {entry.institution}
                      </p>
                    </div>

                    <div className="border-t border-[#F4EFE6]/12 pt-4 flex items-baseline justify-between gap-3">
                      <span className="text-xs text-[#9E998E]">
                        {entry.streamOrDepartment}
                      </span>
                      <span
                        className="font-sans font-bold text-base tabular-nums"
                        style={{ color: palette.metricText }}
                      >
                        {entry.resultOrStatus}
                      </span>
                    </div>
                  </div>
                </EditorialReveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
