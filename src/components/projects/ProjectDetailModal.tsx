import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  isValidExternalHref,
  resolveProjectVisualState,
  type ProjectItem,
} from '../../utils/portfolio';
import { ProjectColorPlate } from './ProjectColorPlate';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  const visualState = project ? resolveProjectVisualState(project) : null;
  const showScreenshot =
    Boolean(visualState?.hasScreenshot) &&
    Boolean(project?.screenshotUrl) &&
    !imgFailed;
  const hasGithub = isValidExternalHref(project?.githubUrl);
  const hasLive = isValidExternalHref(project?.liveUrl);

  return (
    <AnimatePresence>
      {project && visualState && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.05 : 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/84 p-4 md:p-8 backdrop-blur-xs"
        >
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 14, scale: 0.99 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 10, scale: 0.99 }
            }
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-[#F4EFE6] text-[#121214] border border-[#121214]/18 p-6 md:p-10"
          >
            <div className="flex items-start justify-between gap-6 border-b border-[#121214]/14 pb-5">
              <div>
                <p className="text-xs text-[#5A5650]">
                  <span className="tabular-nums text-[#2563EB] font-semibold">
                    {project.index}
                  </span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{project.focus}</span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-sans font-bold text-3xl md:text-4xl tracking-[-0.025em] leading-tight text-[#121214]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${project.title} details`}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#121214]/25 text-[#121214] transition-colors hover:bg-[#121214] hover:text-[#F4EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Color-Blocked Typographic Study / Screenshot Plate */}
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-12 items-start">
              <div className="sm:col-span-5">
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#121214]/16 bg-[#121214]">
                  {showScreenshot && project.screenshotUrl ? (
                    <img
                      src={project.screenshotUrl}
                      alt={project.screenshotAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ProjectColorPlate project={project} />
                  )}
                </div>
                <p className="mt-2 text-[11px] text-[#5A5650]">
                  {showScreenshot
                    ? 'Verified application screenshot.'
                    : 'Color-blocked typographic identity — live UI capture pending.'}
                </p>
              </div>

              <div className="sm:col-span-7 space-y-6">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5A5650]">
                    Overview
                  </h4>
                  <p className="mt-2 text-[15px] leading-[1.75] text-[#121214]">
                    {project.overview}
                  </p>
                </div>

                <div className="border-t border-[#121214]/14 pt-5">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5A5650]">
                    Technologies & Approach
                  </h4>
                  <p className="mt-1.5 text-sm text-[#121214]">
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="border-t border-[#121214]/14 pt-5">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5A5650]">
                    Repository & Preview
                  </h4>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-sm">
                    {hasGithub && project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#121214] underline underline-offset-4 hover:text-[#2563EB]"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-[#5A5650]">GitHub link pending</span>
                    )}

                    {hasLive && project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#121214] underline underline-offset-4 hover:text-[#2563EB]"
                      >
                        <span>Live Preview</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-[#5A5650]">
                        Live preview pending
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
