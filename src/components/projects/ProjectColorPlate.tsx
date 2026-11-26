import {
  getProjectColorBlockTheme,
  type ProjectItem,
} from '../../utils/portfolio';

interface ProjectColorPlateProps {
  project: ProjectItem;
  interactive?: boolean;
}

export function ProjectColorPlate({
  project,
  interactive = false,
}: ProjectColorPlateProps) {
  const theme = getProjectColorBlockTheme(project.topicTone);

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5 md:p-6 transition-transform duration-300 ease-out"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      {/* Topic-Tailored Architectural Color-Block Geometry (Built in Code) */}
      {project.topicTone === 'academic' && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {/* Quarter arch + saffron cadence bands */}
          <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border-[18px] border-[#F4EFE6]/90" />
          <div className="absolute right-5 top-28 flex items-end gap-1.5">
            <span className="h-8 w-2 bg-[#EAB308]" />
            <span className="h-14 w-2 bg-[#EAB308]" />
            <span className="h-10 w-2 bg-[#EAB308]" />
            <span className="h-16 w-2 bg-[#F4EFE6]/90" />
          </div>
        </div>
      )}

      {project.topicTone === 'finance' && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {/* Saffron balance sphere + cream stepped ledger columns */}
          <div className="absolute -right-8 top-8 h-32 w-32 rounded-full bg-[#EAB308]" />
          <div className="absolute right-6 bottom-16 flex items-end gap-2">
            <span className="h-10 w-4 bg-[#F4EFE6]/85" />
            <span className="h-16 w-4 bg-[#F4EFE6]/95" />
            <span className="h-12 w-4 bg-[#EAB308]" />
          </div>
          <div className="absolute left-5 right-5 top-5 bottom-5 border border-[#F4EFE6]/20" />
        </div>
      )}

      {project.topicTone === 'exam' && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {/* Cobalt sky header bar + obsidian ascending geometric steps */}
          <div className="absolute top-0 right-0 h-16 w-28 bg-[#2563EB]" />
          <div className="absolute right-5 bottom-16 flex flex-col items-end gap-1.5">
            <span className="h-4 w-10 bg-[#121214]" />
            <span className="h-4 w-16 bg-[#121214]" />
            <span className="h-4 w-24 bg-[#121214]" />
          </div>
        </div>
      )}

      {/* Top Plate Metadata */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em]">
        <span className="tabular-nums">{project.index}</span>
        <span style={{ color: theme.mutedText }}>{project.category}</span>
      </div>

      {/* Monumental Typographic Centerpiece */}
      <div
        className={`relative z-10 my-auto py-4 transition-transform duration-300 ease-out ${
          interactive ? 'group-hover:translate-x-0.5' : ''
        }`}
      >
        <p className="font-sans font-bold text-[clamp(2.5rem,4.2vw,3.65rem)] leading-[0.9] tracking-[-0.04em] tabular-nums">
          {project.displayCode}
        </p>
        <p
          className="mt-3 max-w-[16ch] font-serif italic text-xl md:text-2xl leading-tight"
          style={{ color: theme.text }}
        >
          {project.title}
        </p>
      </div>

      {/* Bottom Honest Status Row */}
      <div
        className="relative z-10 border-t pt-3 flex items-center justify-between text-[11px] font-medium tracking-[0.03em]"
        style={{
          borderColor:
            project.topicTone === 'exam'
              ? 'rgba(18,18,20,0.22)'
              : 'rgba(244,239,230,0.25)',
          color: theme.mutedText,
        }}
      >
        <span>{project.focus}</span>
        <span>Capture Pending</span>
      </div>
    </div>
  );
}
