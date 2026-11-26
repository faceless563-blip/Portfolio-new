import { IELTS_DATA } from '../../data/portfolio';
import { EditorialReveal } from '../ui/EditorialReveal';
import { SectionHeader } from '../ui/SectionHeader';

export function IeltsSection() {
  return (
    <section
      id="ielts"
      aria-labelledby="ielts-heading"
      className="scroll-mt-16 bg-gradient-to-b from-[#D6CFC2] to-[#CFC7B9] text-[#141311] border-t border-[#141311]/12 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <EditorialReveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-5" id="ielts-heading">
              <SectionHeader
                index={IELTS_DATA.index}
                label={IELTS_DATA.title}
                title={IELTS_DATA.exam}
                scale="compact"
              />
              <p className="mt-3 text-sm text-[#4E4942]">
                Verified Academic English assessment record.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-[#141311]/18 overflow-hidden">
                {/* Contrasting Dark Overall Band Header */}
                <div className="relative flex items-baseline justify-between bg-gradient-to-r from-[#171614] via-[#1C2128] to-[#141311] px-6 py-4 md:px-8 text-[#EAE5DC]">
                  <span className="text-[11px] uppercase font-medium tracking-[0.12em] text-[#A8A196]">
                    Overall Band Score
                  </span>
                  <span className="font-serif font-normal text-3xl md:text-4xl tabular-nums text-[#EAE5DC]">
                    {IELTS_DATA.overall}
                  </span>
                </div>

                {/* Dimmed Stone Component Breakdown */}
                <dl className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#141311]/12 bg-[#E6E0D5]">
                  {IELTS_DATA.breakdown.map((item) => (
                    <div
                      key={item.skill}
                      className="px-6 py-4 flex flex-col justify-between gap-1.5"
                    >
                      <dt className="text-[11px] uppercase tracking-[0.1em] text-[#57524B]">
                        {item.skill}
                      </dt>
                      <dd className="font-serif font-normal text-2xl md:text-[1.75rem] tabular-nums text-[#141311]">
                        {item.score}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
