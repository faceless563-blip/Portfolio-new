import { SKILLS_LEARNING_DATA } from '../../data/portfolio';
import { EditorialReveal } from '../ui/EditorialReveal';
import { SectionHeader } from '../ui/SectionHeader';

const SKILL_CARD_BORDERS = ['#2563EB', '#15803D', '#EAB308', '#DC4A38'] as const;

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 bg-[#F4EFE6] text-[#121214] py-24 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left: Heading + Cobalt Featured MOOC.fi Block */}
          <div className="lg:col-span-5 space-y-8">
            <EditorialReveal>
              <div id="skills-heading">
                <SectionHeader
                  index={SKILLS_LEARNING_DATA.index}
                  label={SKILLS_LEARNING_DATA.title}
                  titleSolid={SKILLS_LEARNING_DATA.headingSolid}
                  titleOutline={SKILLS_LEARNING_DATA.headingOutline}
                  tone="light"
                  scale="compact"
                  accentColor="emerald"
                />
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.08}>
              <div className="relative overflow-hidden bg-[#1D4ED8] p-7 space-y-3 text-[#F4EFE6]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#EAB308]"
                />
                <p className="relative z-10 text-[11px] uppercase font-semibold tracking-[0.12em] text-[#F4EFE6]/85">
                  Structured Coursework
                </p>
                <h3 className="relative z-10 font-sans font-bold text-xl md:text-[1.45rem] leading-snug text-[#F4EFE6]">
                  {SKILLS_LEARNING_DATA.coursework.provider} —{' '}
                  {SKILLS_LEARNING_DATA.coursework.title}
                </h3>
                <p className="relative z-10 text-sm leading-[1.7] text-[#F4EFE6]/90">
                  {SKILLS_LEARNING_DATA.coursework.description}
                </p>
              </div>
            </EditorialReveal>
          </div>

          {/* Right: 2x2 Bold Color-Accented Skill Grid */}
          <div className="lg:col-span-7">
            <EditorialReveal delay={0.1}>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SKILLS_LEARNING_DATA.areas.map((area, index) => {
                  const accent = SKILL_CARD_BORDERS[index % SKILL_CARD_BORDERS.length];
                  return (
                    <li
                      key={area.name}
                      className="flex flex-col justify-between border border-[#121214]/16 bg-[#EAE3D5] p-6 space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="text-xs font-bold tabular-nums"
                          style={{ color: accent }}
                        >
                          0{index + 1}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5"
                          style={{ backgroundColor: accent }}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="font-sans font-bold text-base text-[#121214]">
                          {area.name}
                        </h3>
                        <p className="text-sm leading-[1.65] text-[#4B4843]">
                          {area.context}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
