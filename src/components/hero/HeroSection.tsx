import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  EXHIBITION_STRIP_ITEMS,
  HERO_DISCIPLINES,
  SITE_INFO,
} from '../../data/portfolio';
import {
  clampStripScrollDelta,
  getExhibitionTileColors,
} from '../../utils/portfolio';

export function HeroSection() {
  const stripRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleStripScroll = (direction: 'prev' | 'next') => {
    const el = stripRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const step = Math.max(260, Math.round(el.clientWidth * 0.55));
    const targetLeft = clampStripScrollDelta(
      el.scrollLeft,
      direction,
      step,
      maxScroll,
    );
    el.scrollTo({
      left: targetLeft,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="hero"
      aria-label="Hero exhibition introduction"
      className="relative bg-[#0E0E10] text-[#F4EFE6] pt-24 pb-14 md:pt-32 md:pb-20 overflow-x-clip"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        {/* Monumental Solid + Hollow Outlined Display Headline */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="font-sans font-bold text-[clamp(2.25rem,5.4vw,4.75rem)] leading-[0.98] tracking-[-0.03em] text-balance">
            <span className="text-[#F4EFE6]">{SITE_INFO.heroSolidLine}</span>{' '}
            <span className="text-outline-ivory font-semibold">
              {SITE_INFO.heroOutlineLine}
            </span>
          </h1>
        </motion.div>

        {/* Supporting Line & Right-Aligned Pill CTA */}
        <div className="mt-6 md:mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-xl text-sm md:text-[15px] leading-[1.7] text-[#B4AFA6]">
            {SITE_INFO.heroSubtitle}
          </p>

          <a
            href="#work"
            className="inline-flex items-center justify-center rounded-full bg-[#F4EFE6] px-6 py-2.5 text-xs font-semibold tracking-[0.03em] text-[#0E0E10] whitespace-nowrap shrink-0 self-start sm:self-auto transition-colors duration-200 hover:bg-[#2563EB] hover:text-[#F4EFE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
          >
            My Portfolio
          </a>
        </div>

        {/* Horizontal 5-Panel Color-Blocked Typographic Exhibition Strip */}
        <div className="relative mt-8 md:mt-10">
          <button
            type="button"
            onClick={() => handleStripScroll('prev')}
            aria-label="Scroll exhibition strip left"
            className="hidden md:inline-flex absolute -left-4 top-1/2 -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-[#F4EFE6] text-[#0E0E10] shadow-md transition-colors hover:bg-[#2563EB] hover:text-[#F4EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => handleStripScroll('next')}
            aria-label="Scroll exhibition strip right"
            className="hidden md:inline-flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-[#F4EFE6] text-[#0E0E10] shadow-md transition-colors hover:bg-[#2563EB] hover:text-[#F4EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div
            ref={stripRef}
            className="flex gap-2.5 md:gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1"
          >
            {EXHIBITION_STRIP_ITEMS.map((panel) => {
              const colors = getExhibitionTileColors(panel.theme);
              const isLightTile =
                panel.theme === 'saffron' || panel.theme === 'cream-ink';

              return (
                <a
                  key={panel.id}
                  href={panel.targetHref}
                  style={{ backgroundColor: colors.bg, color: colors.text }}
                  className="group relative snap-start shrink-0 w-[62%] sm:w-[40%] md:w-[calc(22.5%-9px)] aspect-[3/4] overflow-hidden p-4 md:p-5 flex flex-col justify-between transition-transform duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  {/* Native Geometric Color Accent Block */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 top-10 h-20 w-20 rounded-full opacity-90 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: colors.accentHex }}
                  />

                  <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.1em]">
                    <span className="tabular-nums">{panel.index}</span>
                    <span style={{ color: colors.mutedText }}>Explore</span>
                  </div>

                  <div className="relative z-10 my-auto">
                    <p className="font-sans font-bold text-4xl md:text-[2.65rem] leading-none tracking-[-0.04em] tabular-nums">
                      {panel.metricOrTag}
                    </p>
                  </div>

                  <div
                    className="relative z-10 border-t pt-3"
                    style={{
                      borderColor: isLightTile
                        ? 'rgba(18,18,20,0.2)'
                        : 'rgba(244,239,230,0.25)',
                    }}
                  >
                    <p className="font-serif text-base md:text-lg leading-tight">
                      {panel.title}
                    </p>
                    <p
                      className="mt-0.5 text-[11px]"
                      style={{ color: colors.mutedText }}
                    >
                      {panel.subtitle}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Single-Line Discipline Ribbon */}
        <ul
          aria-label="Focus areas"
          className="mt-6 pt-5 border-t border-[#F4EFE6]/12 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#D3CDC2]"
        >
          {HERO_DISCIPLINES.map((item) => (
            <li key={item} className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#2563EB]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
