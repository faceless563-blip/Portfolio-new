interface SectionHeaderProps {
  index: string;
  label: string;
  titleSolid?: string;
  titleOutline?: string;
  tone?: 'light' | 'dark';
  scale?: 'editorial' | 'compact';
  accentColor?: 'cobalt' | 'saffron' | 'emerald' | 'coral';
}

const ACCENT_HEX: Record<NonNullable<SectionHeaderProps['accentColor']>, string> = {
  cobalt: '#2563EB',
  saffron: '#EAB308',
  emerald: '#15803D',
  coral: '#DC4A38',
};

export function SectionHeader({
  index,
  label,
  titleSolid,
  titleOutline,
  tone = 'light',
  scale = 'editorial',
  accentColor = 'cobalt',
}: SectionHeaderProps) {
  const isDark = tone === 'dark';
  const isCompact = scale === 'compact';
  const accentHex = ACCENT_HEX[accentColor];

  return (
    <div className="space-y-3">
      <div
        className={`flex items-center gap-3 text-[11px] uppercase tracking-[0.12em] font-medium ${
          isDark ? 'text-[#B4AFA6]' : 'text-[#5A5650]'
        }`}
      >
        <span className="tabular-nums font-bold" style={{ color: accentHex }}>
          {index}.
        </span>
        <span
          className="h-[2px] w-5"
          style={{ backgroundColor: accentHex }}
          aria-hidden="true"
        />
        <span>{label}</span>
      </div>

      {(titleSolid || titleOutline) && (
        <h2
          className={`font-sans font-bold tracking-[-0.03em] text-balance ${
            isCompact
              ? 'text-[clamp(1.65rem,2.6vw,2.35rem)] leading-[1.06]'
              : 'text-[clamp(2.15rem,3.8vw,3.35rem)] leading-[1.02]'
          } ${isDark ? 'text-[#F4EFE6]' : 'text-[#121214]'}`}
        >
          {titleSolid && <span>{titleSolid}</span>}{' '}
          {titleOutline && (
            <span
              className={
                isDark ? 'text-outline-ivory font-semibold' : 'text-outline-ink font-semibold'
              }
            >
              {titleOutline}
            </span>
          )}
        </h2>
      )}
    </div>
  );
}
