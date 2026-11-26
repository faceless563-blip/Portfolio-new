import { SKILLS_LEARNING_DATA } from '../../data/portfolio';
import { EditorialReveal } from '../ui/EditorialReveal';
import { SectionHeader } from '../ui/SectionHeader';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 bg-gradient-to-b from-[#E0DAD0] via-[#DBD4C8] to-[#D6CFC2] text-[#141311] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-8">
            <EditorialReveal>
              <div id="skills-heading">
                <SectionHeader
                  index={SKILLS_LEARNING_DATA.index}
                  label={SKILLS_LEARNING_DATA.title}
                  title={SKILLS_LEARNING_DATA.heading}
                  scale="compact"
                />
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.08}>
              <div className="relative overflow-hidden border border-[#141311]/18 bg-gradient-to-br from-[#191816] to-[#11100E] p-7 space-y-3 text-[#E8E3DA]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_15%,rgba(176,141,100,0.16),transparent_60%)]"
                />
                <p className="relative z-10 text-[11px] uppercase font-medium tracking-[0.12em] text-[#B08D64]">
                  Structured Coursework
                </p>
                <h3 className="relative z-10 font-serif font-normal text-xl md:text-[1.45rem] leading-snug text-[#EAE5DC]">
                  {SKILLS_LEARNING_DATA.coursework.provider} —{' '}
                  {SKILLS_LEARNING_DATA.coursework.title}
                </h3>
                <p className="relative z-10 text-sm leading-[1.7] text-[#A8A196]">
                  {SKILLS_LEARNING_DATA.coursework.description}
                </p>
              </div>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-7">
            <EditorialReveal delay={0.1}>
              <ul className="border-b border-[#141311]/16">
                {SKILLS_LEARNING_DATA.areas.map((area, index) => (
                  <li
                    key={area.name}
                    className="border-t border-[#141311]/16 py-6 grid grid-cols-1 gap-2 sm:grid-cols-12 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-5 flex items-baseline gap-3">
                      <span className="text-[11px] tabular-nums text-[#8F6D48] font-medium">
                        0{index + 1}
                      </span>
                      <h3 className="text-[15px] font-medium text-[#141311]">
                        {area.name}
                      </h3>
                    </div>
                    <p className="sm:col-span-7 text-sm leading-[1.7] text-[#4E4942]">
                      {area.context}
                    </p>
                  </li>
                ))}
              </ul>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
