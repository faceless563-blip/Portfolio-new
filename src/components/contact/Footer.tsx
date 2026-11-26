import { ArrowUp } from 'lucide-react';
import { SITE_INFO } from '../../data/portfolio';

export function Footer() {
  return (
    <footer className="bg-[#0C0B0A] text-[#A8A196] border-t border-[#E8E3DA]/10 py-8">
      <div className="mx-auto max-w-6xl px-6 md:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <span className="font-serif italic text-lg text-[#EAE5DC]">
            {SITE_INFO.wordmark}
          </span>
          <span aria-hidden="true">·</span>
          <span>© 2026 {SITE_INFO.fullName}</span>
        </div>

        <a
          href="#hero"
          className="inline-flex items-center gap-1.5 text-[#A8A196] hover:text-[#EAE5DC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D64]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
