import { useMemo, useState } from 'react';
import { PROJECTS_DATA } from '../../data/portfolio';
import {
  filterProjectsByCategory,
  getAvailableCategories,
  type ProjectItem,
} from '../../utils/portfolio';
import { EditorialReveal } from '../ui/EditorialReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const categories = useMemo(() => getAvailableCategories(PROJECTS_DATA), []);
  const visibleProjects = useMemo(
    () => filterProjectsByCategory(PROJECTS_DATA, selectedCategory),
    [selectedCategory],
  );

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-24 bg-[#0E0E10] text-[#F4EFE6] border-t border-[#F4EFE6]/12 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <EditorialReveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between pb-10 border-b border-[#F4EFE6]/14">
            <div id="work-heading">
              <SectionHeader
                index="02"
                label="Portfolio"
                titleSolid="Selected"
                titleOutline="Projects."
                tone="dark"
                accentColor="cobalt"
              />
            </div>

            {/* Interactive Category Filter */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 border border-[#F4EFE6]/20 bg-[#17171A] p-1 self-start md:self-auto"
            >
              {categories.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                      isSelected
                        ? 'bg-[#2563EB] text-[#F4EFE6]'
                        : 'text-[#B4AFA6] hover:text-[#F4EFE6]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </EditorialReveal>

        {/* Clean 3-Column Equal-Height Color-Blocked Exhibition Grid */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-7 lg:gap-8">
          {visibleProjects.map((project, idx) => (
            <EditorialReveal key={project.id} delay={0.06 * idx}>
              <ProjectCard
                project={project}
                onInspect={(item) => setActiveProject(item)}
              />
            </EditorialReveal>
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
