import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  getProjectTopicClasses,
  isValidExternalHref,
  resolveProjectVisual,
  type ProjectItem,
} from '../../utils/portfolio';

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

  const visual = project ? resolveProjectVisual(project) : null;
  const hasGithub = isValidExternalHref(project?.githubUrl);
  const hasLive = isValidExternalHref(project?.liveUrl);
  const topicTheme = project ? getProjectTopicClasses(project.topicTone) : null;

  return (
    <AnimatePresence>
      {project && topicTheme && visual && (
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
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-[#DED7CA] text-[#141311] border border-[#141311]/18 p-6 md:p-10"
          >
            <div className="flex items-start justify-between gap-6 border-b border-[#141311]/14 pb-5">
              <div>
                <p className="text-xs text-[#57524B]">
                  <span className="tabular-nums text-[#8F6D48] font-medium">
                    {project.index}
                  </span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{project.focus}</span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-serif font-normal text-3xl md:text-4xl leading-tight text-[#141311]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${project.title} details`}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#141311]/25 text-[#141311] transition-colors hover:bg-[#141311] hover:text-[#E8E3DA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D64]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Cover Study / Screenshot Plate */}
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-12 items-start">
              <div className="sm:col-span-5">
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#141311]/18 bg-[#141311]">
                  {!imgFailed ? (
                    <img
                      src={visual.imageUrl}
                      alt={visual.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full flex-col justify-between p-5 ${topicTheme.surface}`}
                    >
                      <span className={`text-xs ${topicTheme.accentLabel}`}>
                        Plate {project.index}
                      </span>
                      <p className="font-serif text-2xl text-[#ECE7DD]">
                        {project.title}
                      </p>
                    </div>
                  )}
                </div>
                <p className="mt-2 text-[11px] text-[#57524B]">
                  {visual.isScreenshot
                    ? 'Verified application screenshot.'
                    : 'Editorial cover study shown — live UI screenshot pending.'}
                </p>
              </div>

              <div className="sm:col-span-7 space-y-6">
                <div>
                  <h4 className="text-xs font-medium uppercase tracking-[0.1em] text-[#57524B]">
                    Overview
                  </h4>
                  <p className="mt-2 text-[15px] leading-[1.75] text-[#141311]">
                    {project.overview}
                  </p>
                </div>

                <div className="border-t border-[#141311]/14 pt-5">
                  <h4 className="text-xs font-medium uppercase tracking-[0.1em] text-[#57524B]">
                    Technologies & Approach
                  </h4>
                  <p className="mt-1.5 text-sm text-[#141311]">
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="border-t border-[#141311]/14 pt-5">
                  <h4 className="text-xs font-medium uppercase tracking-[0.1em] text-[#57524B]">
                    Repository & Preview
                  </h4>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-sm">
                    {hasGithub && project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#141311] underline underline-offset-4 hover:text-[#8F6D48]"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-[#57524B]">GitHub link pending</span>
                    )}

                    {hasLive && project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#141311] underline underline-offset-4 hover:text-[#8F6D48]"
                      >
                        <span>Live Preview</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-[#57524B]">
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
