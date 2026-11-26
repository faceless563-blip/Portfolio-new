import { useState } from 'react';
import { ABOUT_DATA, SITE_INFO } from '../../data/portfolio';
import { EditorialReveal } from '../ui/EditorialReveal';
import { SectionHeader } from '../ui/SectionHeader';

export function AboutSection() {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [studioArtFailed, setStudioArtFailed] = useState(false);
  const [loungeFailed, setLoungeFailed] = useState(false);
  const hasPortrait = Boolean(ABOUT_DATA.portraitImageUrl) && !portraitFailed;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 bg-gradient-to-br from-[#DFD8CC] via-[#D7CFC2] to-[#CFC5B5] text-[#141311] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Column: Odam Lviran-Inspired Staggered 2-Column Visual Collage */}
          <div className="lg:col-span-6">
            <EditorialReveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 items-start">
                {/* Collage Column A */}
                <div className="space-y-4 md:space-y-5">
                  <figure className="overflow-hidden border border-[#141311]/16 bg-[#EAE4D9]">
                    <div className="aspect-[3/4] w-full overflow-hidden">
                      {!studioArtFailed ? (
                        <img
                          src={SITE_INFO.studioCollageArtUrl}
                          alt={SITE_INFO.studioCollageArtAlt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() => setStudioArtFailed(true)}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="h-full w-full bg-[#D3CAB9]" />
                      )}
                    </div>
                  </figure>

                  <div className="border border-[#141311]/16 bg-[#171614] p-5 text-[#ECE7DD]">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#B08D64]">
                      Current Study
                    </p>
                    <p className="mt-2 font-serif text-xl leading-snug">
                      B.A. (Honours) in English
                    </p>
                    <p className="mt-1 text-xs text-[#A8A196]">
                      Barishal Government College · National University
                    </p>
                  </div>
                </div>

                {/* Collage Column B (Staggered Offset) */}
                <div className="space-y-4 md:space-y-5 sm:mt-10">
                  <figure>
                    <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#141311]/18 bg-[#141311]">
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
                        <div className="relative flex h-full w-full flex-col justify-between p-6 bg-gradient-to-b from-[#1D1B18] via-[#141311] to-[#0E0D0C] text-[#E8E3DA]">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(176,141,100,0.14),transparent_65%)]"
                          />
                          <div className="relative z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.08em] text-[#A8A196]">
                            <span>Portrait Slot</span>
                            <span>3:4</span>
                          </div>

                          <div className="relative z-10 my-auto text-center space-y-2.5">
                            <p className="font-serif italic text-5xl text-[#EAE5DC] tracking-[-0.02em]">
                              S.S.C.
                            </p>
                            <p className="mx-auto max-w-[20ch] text-xs leading-relaxed text-[#A8A196]">
                              {ABOUT_DATA.portraitCaption}
                            </p>
                          </div>

                          <div className="relative z-10 border-t border-[#E8E3DA]/12 pt-3 text-[11px] text-[#8E877D] flex justify-between">
                            <span>{SITE_INFO.fullName}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </figure>

                  <figure className="overflow-hidden border border-[#141311]/16 bg-[#171614]">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      {!loungeFailed ? (
                        <img
                          src={SITE_INFO.heroImageUrl}
                          alt={SITE_INFO.heroImageAlt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() => setLoungeFailed(true)}
                          className="h-full w-full object-cover object-center"
                        />
                      ) : (
                        <div className="h-full w-full bg-[#1C1916]" />
                      )}
                    </div>
                  </figure>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Right Column: Editorial Two-Column Narrative */}
          <div className="lg:col-span-6 space-y-9">
            <EditorialReveal delay={0.06}>
              <div id="about-heading">
                <SectionHeader
                  index={ABOUT_DATA.index}
                  label={ABOUT_DATA.title}
                  title={ABOUT_DATA.heading}
                />
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.12}>
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8 border-t border-[#141311]/14 pt-8">
                {ABOUT_DATA.columns.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[14.5px] leading-[1.8] text-[#35322D]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.18}>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 border-t border-[#141311]/14 pt-8">
                {ABOUT_DATA.principles.map((item) => (
                  <div key={item.label} className="space-y-2">
                    <h3 className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#8F6D48]">
                      {item.label}
                    </h3>
                    <p className="text-sm leading-[1.7] text-[#4E4942]">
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
