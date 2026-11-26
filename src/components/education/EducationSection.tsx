import { useMemo, useState } from 'react';
import { EDUCATION_DATA } from '../../data/portfolio';
import { sortEducationEntries } from '../../utils/portfolio';
import { EditorialReveal } from '../ui/EditorialReveal';
import { SectionHeader } from '../ui/SectionHeader';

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
      className="scroll-mt-24 bg-gradient-to-b from-[#151412] via-[#121110] to-[#0E0D0C] text-[#E8E3DA] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <EditorialReveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between pb-10">
            <div id="education-heading">
              <SectionHeader
                index="04"
                label="Education"
                title="Academic timeline."
                tone="dark"
                scale="compact"
              />
            </div>

            <div
              role="group"
              aria-label="Order education timeline"
              className="flex items-center gap-1 border border-[#E8E3DA]/18 bg-[#1A1816] p-1 self-start md:self-auto"
            >
              <button
                type="button"
                aria-pressed={direction === 'chronological'}
                onClick={() => setDirection('chronological')}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D64] ${
                  direction === 'chronological'
                    ? 'bg-[#E2DCD0] text-[#141311]'
                    : 'text-[#A8A196] hover:text-[#E8E3DA]'
                }`}
              >
                Chronological
              </button>
              <button
                type="button"
                aria-pressed={direction === 'recent-first'}
                onClick={() => setDirection('recent-first')}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D64] ${
                  direction === 'recent-first'
                    ? 'bg-[#E2DCD0] text-[#141311]'
                    : 'text-[#A8A196] hover:text-[#E8E3DA]'
                }`}
              >
                Most Recent
              </button>
            </div>
          </div>
        </EditorialReveal>

        <ol className="border-b border-[#E8E3DA]/14">
          {orderedEntries.map((entry, idx) => (
            <li
              key={entry.id}
              className="border-t border-[#E8E3DA]/14 py-7 md:py-8"
            >
              <EditorialReveal delay={idx * 0.05}>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-8 items-baseline">
                  <div className="md:col-span-3 flex items-baseline gap-2.5 text-[11px] uppercase tracking-[0.1em]">
                    <span className="font-medium tabular-nums text-[#B08D64]">
                      {entry.period}
                    </span>
                    <span className="text-[#8E877D]">·</span>
                    <span className="font-medium text-[#A8A196]">
                      {entry.level}
                    </span>
                  </div>

                  <div className="md:col-span-6 space-y-1">
                    <h3 className="font-serif font-normal text-xl md:text-[1.55rem] leading-snug text-[#EAE5DC]">
                      {entry.programme}
                    </h3>
                    <p className="text-sm text-[#A8A196]">
                      {entry.institution}
                    </p>
                  </div>

                  <div className="md:col-span-3 md:text-right space-y-1">
                    <p className="text-sm font-medium text-[#E8E3DA] tabular-nums">
                      {entry.resultOrStatus}
                    </p>
                    <p className="text-xs text-[#8E877D]">
                      {entry.streamOrDepartment}
                    </p>
                  </div>
                </div>
              </EditorialReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
