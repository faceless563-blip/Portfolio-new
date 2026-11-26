import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  EXHIBITION_STRIP_ITEMS,
  HERO_DISCIPLINES,
  SITE_INFO,
} from '../../data/portfolio';
import { clampStripScrollDelta } from '../../utils/portfolio';

export function HeroSection() {
  const stripRef = useRef<HTMLDivElement | null>(null);
  const [failedPanels, setFailedPanels] = useState<Record<string, boolean>>({});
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
      className="relative bg-[#0E0E10] text-[#ECE7DD] pt-24 pb-14 md:pt-32 md:pb-20 overflow-x-clip"
    >
      {/* Subtle chiaroscuro studio depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(176,141,100,0.08),transparent_68%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        {/* Monumental Solid + Hollow Outlined Display Headline */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="font-sans font-bold text-[clamp(2.25rem,5.4vw,4.75rem)] leading-[0.99] tracking-[-0.03em] text-balance">
            <span className="text-[#ECE7DD]">{SITE_INFO.heroSolidLine}</span>{' '}
            <span className="text-outline-ivory font-semibold">
              {SITE_INFO.heroOutlineLine}
            </span>
          </h1>
        </motion.div>

        {/* Supporting Line & Right-Aligned Pill CTA */}
        <div className="mt-6 md:mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-xl text-sm md:text-[15px] leading-[1.7] text-[#B5AEA2]">
            {SITE_INFO.heroSubtitle}
          </p>

          <a
            href="#work"
            className="inline-flex items-center justify-center rounded-full bg-[#EAE5DC] px-6 py-2.5 text-xs font-medium tracking-[0.03em] text-[#0E0E10] whitespace-nowrap shrink-0 self-start sm:self-auto transition-colors duration-200 hover:bg-[#B08D64] hover:text-[#0E0E10] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D64]"
          >
            My Portfolio
          </a>
        </div>

        {/* Horizontal 5-Panel Exhibition Gallery Strip */}
        <div className="relative mt-8 md:mt-10">
          <button
            type="button"
            onClick={() => handleStripScroll('prev')}
            aria-label="Scroll exhibition strip left"
            className="hidden md:inline-flex absolute -left-4 top-1/2 -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-[#ECE7DD] text-[#0E0E10] shadow-md transition-colors hover:bg-[#B08D64] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D64]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => handleStripScroll('next')}
            aria-label="Scroll exhibition strip right"
            className="hidden md:inline-flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-[#ECE7DD] text-[#0E0E10] shadow-md transition-colors hover:bg-[#B08D64] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D64]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div
            ref={stripRef}
            className="flex gap-2.5 md:gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1"
          >
            {EXHIBITION_STRIP_ITEMS.map((panel) => {
              const hasFailed = Boolean(failedPanels[panel.id]);
              return (
                <a
                  key={panel.id}
                  href={panel.targetHref}
                  className="group relative snap-start shrink-0 w-[62%] sm:w-[40%] md:w-[calc(22.5%-9px)] aspect-[3/4] overflow-hidden border border-[#E8E3DA]/16 bg-[#171615] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D64]"
                >
                  {!hasFailed ? (
                    <img
                      src={panel.imageUrl}
                      alt={panel.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedPanels((prev) => ({
                          ...prev,
                          [panel.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-b from-[#23201D] to-[#11100E]" />
                  )}

                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0E0E10]/96 via-[#0E0E10]/68 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-3.5">
                    <p className="font-serif text-base leading-tight text-[#ECE7DD]">
                      {panel.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#CFC8BC]">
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
          className="mt-6 pt-5 border-t border-[#E8E3DA]/12 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#C7C0B4]"
        >
          {HERO_DISCIPLINES.map((item) => (
            <li key={item} className="inline-flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#ECE7DD]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
