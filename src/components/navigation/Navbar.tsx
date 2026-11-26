import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { CONTACT_DATA, NAVIGATION_ITEMS, SITE_INFO } from '../../data/portfolio';
import { useScrollSpy } from '../../hooks/useScrollSpy';

const SECTION_IDS = NAVIGATION_ITEMS.map((item) => item.id);

export function Navbar() {
  const { activeId, isScrolled } = useScrollSpy(SECTION_IDS);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const overDark = !isScrolled && !mobileOpen;

  return (
    <>
      <header
        aria-hidden={mobileOpen}
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          isScrolled
            ? 'bg-[#DED7CA]/92 backdrop-blur-md border-b border-[#141311]/12 text-[#141311]'
            : 'bg-[#0E0E10]/88 backdrop-blur-sm border-b border-[#E8E3DA]/10 text-[#E8E3DA]'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-6xl items-center justify-between gap-4 px-6 md:px-10">
          {/* Zone 1 (Left): Hairline-ruled Navigation Links on Desktop, Wordmark on Mobile */}
          <div className="flex items-center">
            <a
              href="#hero"
              onClick={handleLinkClick}
              className={`md:hidden font-serif italic text-[1.65rem] tracking-[-0.02em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D64] ${
                overDark ? 'text-[#E8E3DA]' : 'text-[#141311]'
              }`}
            >
              {SITE_INFO.wordmark}
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-6"
            >
              {NAVIGATION_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`relative py-1.5 text-[12px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D64] ${
                      overDark
                        ? isActive
                          ? 'text-[#EFECE6]'
                          : 'text-[#B5AEA2] hover:text-[#EFECE6]'
                        : isActive
                          ? 'text-[#141311]'
                          : 'text-[#57524B] hover:text-[#141311]'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-0 h-[1px] transition-opacity ${
                        isActive
                          ? overDark
                            ? 'bg-[#B08D64] opacity-100'
                            : 'bg-[#141311] opacity-100'
                          : overDark
                            ? 'bg-[#E8E3DA]/20 opacity-50'
                            : 'bg-[#141311]/15 opacity-50'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Zone 2 (Center): Curved Monogram Emblem on Desktop */}
          <a
            href="#hero"
            onClick={handleLinkClick}
            aria-label={`${SITE_INFO.fullName} — back to top`}
            className={`hidden md:flex relative h-14 w-14 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D64] ${
              overDark
                ? 'border-[#E8E3DA]/24 text-[#EAE5DC] hover:border-[#B08D64]'
                : 'border-[#141311]/24 text-[#141311] hover:border-[#B08D64]'
            }`}
          >
            <svg
              viewBox="0 0 64 64"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
            >
              <defs>
                <path
                  id="navbar-emblem-arc"
                  d="M 32, 32 m -22, 0 a 22,22 0 1,1 44,0 a 22,22 0 1,1 -44,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="5.4"
                letterSpacing="2.4"
                opacity="0.72"
              >
                <textPath href="#navbar-emblem-arc" startOffset="6%">
                  SOUMYA · CHATTERJEE ·
                </textPath>
              </text>
            </svg>
            <span className="font-serif italic text-lg leading-none">S.</span>
          </a>

          {/* Zone 3 (Right): Verified Social Icons & Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden md:flex items-center gap-2">
              <a
                href={CONTACT_DATA.links[0].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D64] ${
                  overDark
                    ? 'border-[#E8E3DA]/22 text-[#EAE5DC] hover:border-[#B08D64] hover:text-[#B08D64]'
                    : 'border-[#141311]/22 text-[#141311] hover:border-[#B08D64] hover:text-[#8F6D48]'
                }`}
              >
                <Github className="h-3.5 w-3.5" />
              </a>

              <a
                href={CONTACT_DATA.links[1].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D64] ${
                  overDark
                    ? 'border-[#E8E3DA]/22 text-[#EAE5DC] hover:border-[#B08D64] hover:text-[#B08D64]'
                    : 'border-[#141311]/22 text-[#141311] hover:border-[#B08D64] hover:text-[#8F6D48]'
                }`}
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>

              <a
                href={`mailto:${CONTACT_DATA.email}`}
                aria-label="Send email"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D64] ${
                  overDark
                    ? 'border-[#E8E3DA]/22 text-[#EAE5DC] hover:border-[#B08D64] hover:text-[#B08D64]'
                    : 'border-[#141311]/22 text-[#141311] hover:border-[#B08D64] hover:text-[#8F6D48]'
                }`}
              >
                <Mail className="h-3.5 w-3.5" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className={`md:hidden inline-flex h-11 w-11 items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D64] ${
                overDark
                  ? 'text-[#E8E3DA] hover:text-[#EFECE6]'
                  : 'text-[#141311] hover:text-[#57524B]'
              }`}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Collapsible Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-gradient-to-b from-[#111113] to-[#0B0B0D] text-[#E8E3DA] flex flex-col justify-between px-6 py-5 md:hidden"
          >
            <div className="flex items-center justify-between h-11">
              <span className="font-serif italic text-[1.75rem] tracking-[-0.02em] text-[#E8E3DA]">
                {SITE_INFO.wordmark}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Dismiss mobile navigation"
                className="inline-flex h-11 w-11 items-center justify-center text-[#E8E3DA] hover:text-[#B08D64] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D64]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile links"
              className="flex flex-col border-t border-[#E8E3DA]/15"
            >
              {NAVIGATION_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="flex items-baseline justify-between py-5 border-b border-[#E8E3DA]/15 font-serif text-4xl text-[#E8E3DA] hover:text-[#B08D64] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-xs tabular-nums text-[#A8A196]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="pt-6 pb-4 flex items-center justify-between text-xs text-[#A8A196]">
              <span>{SITE_INFO.fullName}</span>
              <span>Barishal, BD</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
