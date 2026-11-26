import { IELTS_DATA } from '../../data/portfolio';
import { EditorialReveal } from '../ui/EditorialReveal';
import { SectionHeader } from '../ui/SectionHeader';

const BAND_COLORS = {
  cobalt: { bg: '#1D4ED8', text: '#F4EFE6', label: 'rgba(244,239,230,0.82)' },
  emerald: { bg: '#14532D', text: '#F4EFE6', label: 'rgba(244,239,230,0.82)' },
  saffron: { bg: '#EAB308', text: '#121214', label: 'rgba(18,18,20,0.78)' },
  coral: { bg: '#DC4A38', text: '#F4EFE6', label: 'rgba(244,239,230,0.84)' },
} as const;

export function IeltsSection() {
  return (
    <section
      id="ielts"
      aria-labelledby="ielts-heading"
      className="scroll-mt-24 bg-[#F4EFE6] text-[#121214] border-t border-[#121214]/12 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <EditorialReveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-5" id="ielts-heading">
              <SectionHeader
                index={IELTS_DATA.index}
                label={IELTS_DATA.title}
                titleSolid="IELTS"
                titleOutline="Academic."
                tone="light"
                scale="compact"
                accentColor="cobalt"
              />
              <p className="text-sm leading-relaxed text-[#4B4843]">
                Verified Academic English assessment record across all four
                core competencies.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {/* Bold Overall Obsidian Band Block */}
              <div className="flex items-center justify-between bg-[#121214] px-6 py-5 md:px-8 text-[#F4EFE6]">
                <span className="text-xs uppercase font-semibold tracking-[0.12em] text-[#B4AFA6]">
                  Overall Band Score
                </span>
                <span className="font-sans font-bold text-4xl md:text-5xl tabular-nums text-[#EAB308]">
                  {IELTS_DATA.overall}
                </span>
              </div>

              {/* 4 Color-Blocked Subscore Tiles */}
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {IELTS_DATA.breakdown.map((item) => {
                  const palette = BAND_COLORS[item.accent];
                  return (
                    <div
                      key={item.skill}
                      style={{ backgroundColor: palette.bg, color: palette.text }}
                      className="px-5 py-5 flex flex-col justify-between gap-4"
                    >
                      <dt
                        className="text-[11px] font-semibold uppercase tracking-[0.1em]"
                        style={{ color: palette.label }}
                      >
                        {item.skill}
                      </dt>
                      <dd className="font-sans font-bold text-3xl md:text-4xl tabular-nums">
                        {item.score}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
