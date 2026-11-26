interface SectionHeaderProps {
  index: string;
  label: string;
  title?: string;
  tone?: 'light' | 'dark';
  scale?: 'editorial' | 'compact';
}

export function SectionHeader({
  index,
  label,
  title,
  tone = 'light',
  scale = 'editorial',
}: SectionHeaderProps) {
  const isDark = tone === 'dark';
  const isCompact = scale === 'compact';

  return (
    <div className="space-y-3">
      <div
        className={`flex items-center gap-3 text-[11px] uppercase tracking-[0.12em] font-medium ${
          isDark ? 'text-[#A8A196]' : 'text-[#57524B]'
        }`}
      >
        <span className="tabular-nums text-[#B08D64]">{index}.</span>
        <span className="h-[1px] w-4 bg-[#B08D64]/55" aria-hidden="true" />
        <span>{label}</span>
      </div>
      {title && (
        <h2
          className={`font-serif font-normal tracking-[-0.02em] text-balance ${
            isCompact
              ? 'text-[clamp(1.55rem,2.3vw,2.1rem)] leading-[1.12]'
              : 'text-[clamp(2rem,3.3vw,2.9rem)] leading-[1.05]'
          } ${isDark ? 'text-[#EAE5DC]' : 'text-[#141311]'}`}
        >
          {title}
        </h2>
      )}
    </div>
  );
}
