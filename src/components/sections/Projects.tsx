import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { projectsData } from '../../data/projects';
import type { ProjectCategory, ProjectItem } from '../../types/portfolio';
import { SectionHeader } from '../layout/SectionHeader';
import { MotionReveal } from '../ui/MotionReveal';
import { MobilePreview } from './MobilePreview';
import { ProjectDetailsModal } from './ProjectDetailsModal';
import { ProjectShowcase } from './ProjectShowcase';

const filterCategories: ProjectCategory[] = [
  'All',
  'Full Stack',
  'AI / ML',
  'FinTech',
  'AgriTech',
  'CareerTech',
];

export function Projects() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projectsData;
    return projectsData.filter((project) =>
      project.categories.includes(selectedCategory)
    );
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      className="border-b border-black/10 py-16 dark:border-white/10 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <MotionReveal>
          <SectionHeader
            index="03"
            label="Projects"
            title="Animated web screens & alternating domain showcases."
            description="Each project features a domain-tailored representative UI composition. Filter by category, jump between projects, or inspect cross-device previews below."
          />
        </MotionReveal>

        {/* Exploration Controls & Category Filter Tabs */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {filterCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative cursor-pointer rounded-lg border px-3.5 py-2 font-label text-[11px] font-bold tracking-[0.14em] uppercase transition-colors ${
                    active
                      ? 'border-black text-[#F0B31C] dark:border-[#F0B31C] dark:text-black'
                      : 'border-black/12 bg-white text-black/65 hover:border-black/30 hover:text-black dark:border-white/12 dark:bg-[#161611] dark:text-[#FAFAF7]/65 dark:hover:border-[#F0B31C]/50 dark:hover:text-[#FAFAF7]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterActive"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 30 }
                      }
                      className="absolute inset-0 z-0 rounded-lg bg-black dark:bg-[#F0B31C]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <span className="font-label text-[11px] font-bold tracking-[0.16em] text-black/50 uppercase dark:text-[#FAFAF7]/55">
            Showing {filteredProjects.length} of {projectsData.length} projects
          </span>
        </div>

        {/* Large Alternating Project Showcases */}
        <motion.div layout={!prefersReducedMotion} className="space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout={!prefersReducedMotion}
                initial={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, y: 18 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 0, y: 10 }
                }
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <ProjectShowcase
                  project={project}
                  index={idx}
                  onViewDetails={(proj) => setSelectedProject(proj)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Rotating Mobile Screens Showcase */}
        <MotionReveal delay={0.1}>
          <MobilePreview onSelectProject={(proj) => setSelectedProject(proj)} />
        </MotionReveal>
      </div>

      {/* Project Details Modal */}
      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
