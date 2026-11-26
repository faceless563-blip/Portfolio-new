import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  getProjectTopicClasses,
  isValidExternalHref,
  resolveProjectVisual,
  type ProjectItem,
} from '../../utils/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const visual = resolveProjectVisual(project);
  const hasGithub = isValidExternalHref(project.githubUrl);
  const hasLive = isValidExternalHref(project.liveUrl);
  const topicTheme = getProjectTopicClasses(project.topicTone);

  return (
    <article className="group flex h-full flex-col">
      {/* Gallery Artwork Frame */}
      <button
        type="button"
        onClick={() => onInspect(project)}
        aria-label={`Inspect ${project.title} details`}
        className="relative block w-full aspect-[3/4] overflow-hidden border border-[#E8E3DA]/16 bg-[#171615] text-left transition-colors duration-300 group-hover:border-[#B08D64]/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D64]"
      >
        {!imgFailed ? (
          <img
            src={visual.imageUrl}
            alt={visual.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className={`relative flex h-full w-full flex-col justify-between p-6 ${topicTheme.surface}`}
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 ${topicTheme.glow}`}
            />
            <span className={`relative z-10 text-xs ${topicTheme.accentLabel}`}>
              Plate {project.index}
            </span>
            <p className="relative z-10 font-serif text-2xl text-[#ECE7DD]">
              {project.title}
            </p>
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0E0E10]/96 via-[#0E0E10]/70 to-transparent"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3 text-[11px] tracking-[0.04em] text-[#EAE4D9]">
          <span>{visual.captionLabel}</span>
          <span className="tabular-nums text-[#D4AD7A] font-medium">
            {project.index}
          </span>
        </div>
      </button>

      {/* Editorial Caption Below Plate */}
      <div className="pt-4 flex flex-1 flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.1em]">
            <span className={topicTheme.accentLabel}>{project.category}</span>
            <span className="text-[#8E877D]" aria-hidden="true">
              ·
            </span>
            <span className="text-[#A8A196]">{project.focus}</span>
          </div>

          <h3 className="font-serif font-normal text-[1.45rem] md:text-[1.65rem] leading-[1.12] tracking-[-0.015em] text-[#ECE7DD]">
            {project.title}
          </h3>

          <p className="text-[13.5px] leading-[1.65] text-[#B5AEA2]">
            {project.shortDescription}
          </p>
        </div>

        <div className="mt-auto pt-3 border-t border-[#E8E3DA]/12 space-y-3">
          <p className="min-h-[2.25rem] text-xs leading-relaxed text-[#9E978C]">
            {project.technologies.join(' · ')}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="text-xs font-medium text-[#ECE7DD] underline decoration-[#B08D64]/60 underline-offset-4 transition-colors hover:text-[#B08D64] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B08D64]"
            >
              View Details
            </button>

            <div className="flex items-center gap-3 text-[11px]">
              {hasGithub && project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#ECE7DD] hover:text-[#B08D64] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}

              {hasLive && project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#ECE7DD] hover:text-[#B08D64] transition-colors"
                >
                  <span>Live</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}

              {!hasGithub && !hasLive && (
                <span className="text-[#8E877D]">Links pending</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
