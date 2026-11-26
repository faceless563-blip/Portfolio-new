import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { CONTACT_DATA } from '../../data/portfolio';
import { EditorialReveal } from '../ui/EditorialReveal';
import { SectionHeader } from '../ui/SectionHeader';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 bg-gradient-to-b from-[#141311] via-[#11100E] to-[#0C0B0A] text-[#E8E3DA] py-24 md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          <div className="lg:col-span-6 space-y-6">
            <EditorialReveal>
              <div id="contact-heading">
                <SectionHeader
                  index={CONTACT_DATA.index}
                  label={CONTACT_DATA.title}
                  title={CONTACT_DATA.heading}
                  tone="dark"
                />
              </div>
              <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-[#A8A196]">
                {CONTACT_DATA.invitation}
              </p>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-6">
            <EditorialReveal delay={0.08}>
              <div className="border-b border-[#E8E3DA]/14">
                {/* Email Row */}
                <div className="border-t border-[#E8E3DA]/14 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="block text-[11px] uppercase tracking-[0.12em] text-[#A8A196]">
                      Email
                    </span>
                    <a
                      href={`mailto:${CONTACT_DATA.email}`}
                      className="text-base md:text-lg font-medium text-[#EAE5DC] hover:text-[#B08D64] transition-colors break-all"
                    >
                      {CONTACT_DATA.email}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address to clipboard"
                    className="inline-flex items-center gap-2 self-start sm:self-center border border-[#E8E3DA]/25 px-3.5 py-2 text-xs font-medium text-[#E8E3DA] transition-colors hover:border-[#B08D64] hover:text-[#B08D64] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D64]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#B08D64]" />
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

                {/* Verified Social Profiles */}
                {CONTACT_DATA.links.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group border-t border-[#E8E3DA]/14 py-6 flex items-center justify-between gap-4 transition-colors hover:border-[#B08D64]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D64]"
                  >
                    <div className="space-y-1">
                      <span className="block text-[11px] uppercase tracking-[0.12em] text-[#A8A196]">
                        {item.label}
                      </span>
                      <span className="block text-base md:text-lg font-medium text-[#EAE5DC] group-hover:text-[#B08D64] transition-colors">
                        {item.handle}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#A8A196] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B08D64]" />
                  </a>
                ))}
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
