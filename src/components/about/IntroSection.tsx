import { INTRODUCTION_DATA } from '../../data/portfolio';
import { EditorialReveal } from '../ui/EditorialReveal';

export function IntroSection() {
  return (
    <section
      id="introduction"
      aria-labelledby="intro-heading"
      className="scroll-mt-24 bg-gradient-to-b from-[#0E0E10] to-[#121215] text-[#ECE7DD] border-t border-[#E8E3DA]/10 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12 items-start">
          <div className="md:col-span-5">
            <EditorialReveal>
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-[#B08D64] tabular-nums">
                {INTRODUCTION_DATA.index}. Introduction
              </p>
              <h2
                id="intro-heading"
                className="font-serif font-normal text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.03] tracking-[-0.02em] text-[#ECE7DD] text-balance"
              >
                {INTRODUCTION_DATA.title}
              </h2>
            </EditorialReveal>
          </div>

          <div className="md:col-span-7 space-y-5">
            <EditorialReveal delay={0.08}>
              <p className="text-base md:text-lg leading-[1.6] text-[#E2DCD0] font-normal">
                {INTRODUCTION_DATA.lead}
              </p>
              <p className="mt-4 max-w-[60ch] text-[14px] md:text-[15px] leading-[1.8] text-[#B5AEA2]">
                {INTRODUCTION_DATA.body}
              </p>
              <div className="mt-7">
                <a
                  href="#about"
                  className="inline-flex items-center justify-center rounded-full border border-[#E8E3DA]/35 px-6 py-2.5 text-xs font-medium tracking-[0.03em] text-[#ECE7DD] transition-colors duration-200 hover:bg-[#EAE5DC] hover:border-[#EAE5DC] hover:text-[#0E0E10] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D64]"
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
