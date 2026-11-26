import { useState } from 'react';
import { ABOUT_DATA, SITE_INFO } from '../../data/portfolio';
import { EditorialReveal } from '../ui/EditorialReveal';
import { SectionHeader } from '../ui/SectionHeader';

export function AboutSection() {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const hasPortrait = Boolean(ABOUT_DATA.portraitImageUrl) && !portraitFailed;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 bg-[#F4EFE6] text-[#121214] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Column: Odam Lviran-Inspired Staggered 2-Column Color-Block Mosaic */}
          <div className="lg:col-span-6">
            <EditorialReveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 items-start">
                {/* Collage Column A */}
                <div className="space-y-4 md:space-y-5">
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#2563EB] text-[#F4EFE6] p-6 flex flex-col justify-between">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#EAB308]"
                    />
                    <span className="relative z-10 text-[11px] font-semibold uppercase tracking-[0.12em]">
                      Discipline
                    </span>
                    <div className="relative z-10 my-auto">
                      <p className="font-sans font-bold text-4xl leading-[0.95] tracking-[-0.03em]">
                        Literature{' '}
                        <br />
                        <span className="font-serif italic font-normal text-3xl text-[#F4EFE6]/90">
                          × Logic
                        </span>
                      </p>
                    </div>
                    <p className="relative z-10 border-t border-[#F4EFE6]/25 pt-3 text-xs text-[#F4EFE6]/85">
                      Reading closely · Building simply
                    </p>
                  </div>

                  <div className="bg-[#121214] p-6 text-[#F4EFE6]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#EAB308]">
                      Current Study
                    </p>
                    <p className="mt-2 font-serif text-xl leading-snug">
                      B.A. (Honours) in English
                    </p>
                    <p className="mt-1 text-xs text-[#B4AFA6]">
                      Barishal Government College · National University
                    </p>
                  </div>
                </div>

                {/* Collage Column B (Staggered Offset) */}
                <div className="space-y-4 md:space-y-5 sm:mt-10">
                  <figure>
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#121214]">
                      {hasPortrait && ABOUT_DATA.portraitImageUrl ? (
                        <img
                          src={ABOUT_DATA.portraitImageUrl}
                          alt={`Portrait of ${SITE_INFO.fullName}`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() => setPortraitFailed(true)}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="relative flex h-full w-full flex-col justify-between p-6 text-[#F4EFE6]">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-0 left-0 h-2 w-full bg-[#EAB308]"
                          />
                          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.08em] text-[#B4AFA6]">
                            <span>Portrait Slot</span>
                            <span className="tabular-nums">3:4</span>
                          </div>

                          <div className="my-auto text-center space-y-2.5">
                            <p className="font-serif italic text-5xl text-[#F4EFE6] tracking-[-0.02em]">
                              S.S.C.
                            </p>
                            <p className="mx-auto max-w-[20ch] text-xs leading-relaxed text-[#B4AFA6]">
                              {ABOUT_DATA.portraitCaption}
                            </p>
                          </div>

                          <div className="border-t border-[#F4EFE6]/16 pt-3 pb-1 text-[11px] text-[#9E998E]">
                            <span>{SITE_INFO.fullName}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </figure>

                  <div className="relative overflow-hidden bg-[#DC4A38] text-[#F4EFE6] p-6 space-y-3">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-6 -bottom-6 h-20 w-20 rounded-full bg-[#121214]"
                    />
                    <p className="relative z-10 text-[11px] font-semibold uppercase tracking-[0.12em]">
                      Location
                    </p>
                    <p className="relative z-10 font-sans font-bold text-2xl leading-tight">
                      Barishal, BD
                    </p>
                    <p className="relative z-10 text-xs text-[#F4EFE6]/85">
                      Independent study & practical builds
                    </p>
                  </div>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Column: Bold Solid+Outline Header & Two-Column Narrative */}
          <div className="lg:col-span-6 space-y-9">
            <EditorialReveal delay={0.06}>
              <div id="about-heading">
                <SectionHeader
                  index={ABOUT_DATA.index}
                  label={ABOUT_DATA.title}
                  titleSolid={ABOUT_DATA.headingSolid}
                  titleOutline={ABOUT_DATA.headingOutline}
                  tone="light"
                  accentColor="coral"
                />
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.12}>
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8 border-t border-[#121214]/14 pt-8">
                {ABOUT_DATA.columns.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[14.5px] leading-[1.8] text-[#2F2E2B]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.18}>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 border-t border-[#121214]/14 pt-8">
                {ABOUT_DATA.principles.map((item) => (
                  <div key={item.label} className="space-y-2">
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2563EB]">
                      {item.label}
                    </h3>
                    <p className="text-sm leading-[1.7] text-[#4B4843]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
