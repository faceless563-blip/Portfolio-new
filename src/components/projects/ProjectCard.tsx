import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  getProjectColorBlockTheme,
  isValidExternalHref,
  resolveProjectVisualState,
  type ProjectItem,
} from '../../utils/portfolio';
import { ProjectColorPlate } from './ProjectColorPlate';

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const visualState = resolveProjectVisualState(project);
  const showScreenshot =
    visualState.hasScreenshot && Boolean(project.screenshotUrl) && !imgFailed;
  const hasGithub = isValidExternalHref(project.githubUrl);
  const hasLive = isValidExternalHref(project.liveUrl);
  const colorTheme = getProjectColorBlockTheme(project.topicTone);

  return (
    <article className="group flex h-full flex-col">
      {/* Bold Color-Blocked Typographic Plate (or Verified Screenshot) */}
      <button
        type="button"
        onClick={() => onInspect(project)}
        aria-label={`Inspect ${project.title} details`}
        className="relative block w-full aspect-[3/4] overflow-hidden border border-[#F4EFE6]/16 bg-[#17171A] text-left transition-transform duration-300 ease-out group-hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
      >
        {showScreenshot && project.screenshotUrl ? (
          <img
            src={project.screenshotUrl}
            alt={project.screenshotAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <ProjectColorPlate project={project} interactive />
        )}
      </button>

      {/* Editorial Caption Below Plate */}
      <div className="pt-4 flex flex-1 flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.1em]">
            <span
              className="font-semibold"
              style={{ color: colorTheme.badgeText }}
            >
              {project.category}
            </span>
            <span className="text-[#78746C]" aria-hidden="true">
              ·
            </span>
            <span className="text-[#B4AFA6]">{project.focus}</span>
          </div>

          <h3 className="font-serif font-normal text-[1.45rem] md:text-[1.65rem] leading-[1.12] tracking-[-0.015em] text-[#F4EFE6]">
            {project.title}
          </h3>

          <p className="text-[13.5px] leading-[1.65] text-[#B4AFA6]">
            {project.shortDescription}
          </p>
        </div>

        <div className="mt-auto pt-3 border-t border-[#F4EFE6]/14 space-y-3">
          <p className="min-h-[2.25rem] text-xs leading-relaxed text-[#9E998E]">
            {project.technologies.join(' · ')}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="text-xs font-semibold text-[#F4EFE6] underline decoration-[#2563EB] decoration-2 underline-offset-4 transition-colors hover:text-[#EAB308] hover:decoration-[#EAB308] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
            >
              View Details
            </button>

            <div className="flex items-center gap-3 text-[11px]">
              {hasGithub && project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F4EFE6] hover:text-[#EAB308] transition-colors"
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
                  className="inline-flex items-center gap-1 text-[#F4EFE6] hover:text-[#EAB308] transition-colors"
                >
                  <span>Live</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}

              {!hasGithub && !hasLive && (
                <span className="text-[#8E8980]">Links pending</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
