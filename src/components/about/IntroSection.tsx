import { INTRODUCTION_DATA } from '../../data/portfolio';
import { EditorialReveal } from '../ui/EditorialReveal';

export function IntroSection() {
  return (
    <section
      id="introduction"
      aria-labelledby="intro-heading"
      className="scroll-mt-24 bg-[#0E0E10] text-[#F4EFE6] border-t border-[#F4EFE6]/12 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12 items-start">
          <div className="md:col-span-5">
            <EditorialReveal>
              <div className="mb-3 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.12em] text-[#B4AFA6]">
                <span className="tabular-nums font-bold text-[#EAB308]">
                  {INTRODUCTION_DATA.index}.
                </span>
                <span className="h-[2px] w-5 bg-[#EAB308]" aria-hidden="true" />
                <span>Introduction</span>
              </div>
              <h2
                id="intro-heading"
                className="font-sans font-bold text-[clamp(2.15rem,3.8vw,3.35rem)] leading-[1.01] tracking-[-0.03em] text-[#F4EFE6] text-balance"
              >
                <span>{INTRODUCTION_DATA.titleSolid}</span>{' '}
                <span className="text-outline-ivory font-semibold">
                  {INTRODUCTION_DATA.titleOutline}
                </span>
              </h2>
            </EditorialReveal>
          </div>

          <div className="md:col-span-7 space-y-5">
            <EditorialReveal delay={0.08}>
              <p className="text-base md:text-lg leading-[1.6] text-[#F4EFE6] font-medium">
                {INTRODUCTION_DATA.lead}
              </p>
              <p className="mt-4 max-w-[60ch] text-[14px] md:text-[15px] leading-[1.8] text-[#B4AFA6]">
                {INTRODUCTION_DATA.body}
              </p>
              <div className="mt-7">
                <a
                  href="#about"
                  className="inline-flex items-center justify-center rounded-full border border-[#F4EFE6]/35 px-6 py-2.5 text-xs font-semibold tracking-[0.03em] text-[#F4EFE6] transition-colors duration-200 hover:bg-[#EAB308] hover:border-[#EAB308] hover:text-[#121214] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
                >
                  Learn More
                </a>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
