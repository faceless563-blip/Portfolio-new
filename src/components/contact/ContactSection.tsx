import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { CONTACT_DATA } from '../../data/portfolio';
import { EditorialReveal } from '../ui/EditorialReveal';
import { SectionHeader } from '../ui/SectionHeader';

const LINK_ACCENTS = ['#2563EB', '#15803D'] as const;

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      try {
        const helper = document.createElement('textarea');
        helper.value = CONTACT_DATA.email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(helper);
        if (ok) {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2400);
        } else {
          setCopied(false);
        }
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 bg-[#0E0E10] text-[#F4EFE6] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10 space-y-12">
        <EditorialReveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#F4EFE6]/14 pb-10">
            <div id="contact-heading">
              <SectionHeader
                index={CONTACT_DATA.index}
                label={CONTACT_DATA.title}
                titleSolid={CONTACT_DATA.headingSolid}
                titleOutline={CONTACT_DATA.headingOutline}
                tone="dark"
                accentColor="coral"
              />
            </div>

            <p className="max-w-md text-sm md:text-[15px] leading-[1.75] text-[#B4AFA6]">
              {CONTACT_DATA.invitation}
            </p>
          </div>
        </EditorialReveal>

        {/* Bold 3-Column Color-Accented Contact Grid */}
        <EditorialReveal delay={0.08}>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {/* Email Block */}
            <div className="flex flex-col justify-between border border-[#F4EFE6]/16 bg-[#17171A] p-6 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#EAB308]">
                  Email
                </span>
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 bg-[#EAB308]"
                />
              </div>

              <a
                href={`mailto:${CONTACT_DATA.email}`}
                className="text-base md:text-lg font-bold text-[#F4EFE6] hover:text-[#EAB308] transition-colors break-all"
              >
                {CONTACT_DATA.email}
              </a>

              <div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address to clipboard"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F4EFE6]/25 px-4 py-2 text-xs font-semibold text-[#F4EFE6] transition-colors hover:bg-[#EAB308] hover:border-[#EAB308] hover:text-[#121214] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Verified External Profile Blocks */}
            {CONTACT_DATA.links.map((item, idx) => {
              const accent = LINK_ACCENTS[idx % LINK_ACCENTS.length];
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between border border-[#F4EFE6]/16 bg-[#17171A] p-6 space-y-6 transition-colors hover:border-[#F4EFE6]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[11px] font-semibold uppercase tracking-[0.12em]"
                      style={{ color: accent }}
                    >
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5"
                      style={{ backgroundColor: accent }}
                    />
                  </div>

                  <span className="text-base md:text-lg font-bold text-[#F4EFE6] group-hover:underline underline-offset-4 break-all">
                    {item.handle}
                  </span>

                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#B4AFA6] group-hover:text-[#F4EFE6]">
                    <span>Visit profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              );
            })}
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
