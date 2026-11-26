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
            ? 'bg-[#F4EFE6]/94 backdrop-blur-md border-b border-[#121214]/12 text-[#121214]'
            : 'bg-[#0E0E10]/92 backdrop-blur-sm border-b border-[#F4EFE6]/12 text-[#F4EFE6]'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-6xl items-center justify-between gap-4 px-6 md:px-10">
          {/* Zone 1 (Left): Hairline Navigation Links (Desktop) / Wordmark (Mobile) */}
          <div className="flex items-center">
            <a
              href="#hero"
              onClick={handleLinkClick}
              className={`md:hidden font-serif italic text-[1.65rem] tracking-[-0.02em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] ${
                overDark ? 'text-[#F4EFE6]' : 'text-[#121214]'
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
                    className={`relative py-1.5 text-[12px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] ${
                      overDark
                        ? isActive
                          ? 'text-[#F4EFE6]'
                          : 'text-[#B4AFA6] hover:text-[#F4EFE6]'
                        : isActive
                          ? 'text-[#121214]'
                          : 'text-[#5A5650] hover:text-[#121214]'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-0 h-[1.5px] transition-opacity ${
                        isActive
                          ? 'bg-[#2563EB] opacity-100'
                          : overDark
                            ? 'bg-[#F4EFE6]/20 opacity-45'
                            : 'bg-[#121214]/18 opacity-45'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Zone 2 (Center): Circular Monogram Emblem */}
          <a
            href="#hero"
            onClick={handleLinkClick}
            aria-label={`${SITE_INFO.fullName} — back to top`}
            className={`hidden md:flex relative h-14 w-14 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] ${
              overDark
                ? 'border-[#F4EFE6]/25 text-[#F4EFE6] hover:border-[#2563EB]'
                : 'border-[#121214]/25 text-[#121214] hover:border-[#2563EB]'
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

          {/* Zone 3 (Right): Verified Social Circles & Mobile Drawer Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden md:flex items-center gap-2">
              <a
                href={CONTACT_DATA.links[0].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  overDark
                    ? 'border-[#F4EFE6]/24 text-[#F4EFE6] hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-[#F4EFE6]'
                    : 'border-[#121214]/24 text-[#121214] hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-[#F4EFE6]'
                }`}
              >
                <Github className="h-3.5 w-3.5" />
              </a>

              <a
                href={CONTACT_DATA.links[1].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  overDark
                    ? 'border-[#F4EFE6]/24 text-[#F4EFE6] hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-[#F4EFE6]'
                    : 'border-[#121214]/24 text-[#121214] hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-[#F4EFE6]'
                }`}
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>

              <a
                href={`mailto:${CONTACT_DATA.email}`}
                aria-label="Send email"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  overDark
                    ? 'border-[#F4EFE6]/24 text-[#F4EFE6] hover:border-[#EAB308] hover:bg-[#EAB308] hover:text-[#121214]'
                    : 'border-[#121214]/24 text-[#121214] hover:border-[#EAB308] hover:bg-[#EAB308] hover:text-[#121214]'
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
              className={`md:hidden inline-flex h-11 w-11 items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                overDark
                  ? 'text-[#F4EFE6] hover:text-[#EAB308]'
                  : 'text-[#121214] hover:text-[#2563EB]'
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
            className="fixed inset-0 z-50 bg-[#0E0E10] text-[#F4EFE6] flex flex-col justify-between px-6 py-5 md:hidden"
          >
            <div className="flex items-center justify-between h-11">
              <span className="font-serif italic text-[1.75rem] tracking-[-0.02em] text-[#F4EFE6]">
                {SITE_INFO.wordmark}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Dismiss mobile navigation"
                className="inline-flex h-11 w-11 items-center justify-center text-[#F4EFE6] hover:text-[#EAB308] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile links"
              className="flex flex-col border-t border-[#F4EFE6]/16"
            >
              {NAVIGATION_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="flex items-baseline justify-between py-5 border-b border-[#F4EFE6]/16 font-sans font-bold text-3xl text-[#F4EFE6] hover:text-[#EAB308] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-medium tabular-nums text-[#9E998E]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="pt-6 pb-4 flex items-center justify-between text-xs text-[#9E998E]">
              <span>{SITE_INFO.fullName}</span>
              <span>Barishal, BD</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
