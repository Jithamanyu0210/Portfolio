import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import type { FutureInternTask } from '../../types/portfolio';

interface InternshipProjectsProps {
  tasks: FutureInternTask[];
}

export function InternshipProjects({ tasks }: InternshipProjectsProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="p-6 sm:p-7">
      <p className="mb-4 font-label text-[11px] font-bold tracking-[0.2em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
        Completed Internship Tasks (3 Repositories)
      </p>
      <div className="grid gap-4 lg:grid-cols-3">
        {tasks.map((task) => (
          <motion.div
            key={task.id}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.2 }}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-white transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#161611]"
          >
            <div>
              {task.previewImageUrl && (
                <div className="h-36 w-full overflow-hidden border-b border-black/10 bg-[#FAFAF7] dark:border-white/10 dark:bg-[#0B0B09]">
                  <img
                    src={task.previewImageUrl}
                    alt={`${task.title} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              )}

              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-[#FEF6DD] px-2 py-0.5 font-label text-[10px] font-bold tracking-[0.16em] text-[#8A6205] uppercase dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]">
                    {task.taskNumber} &middot; {task.code}
                  </span>
                </div>

                <h4 className="mt-2.5 text-sm font-bold leading-snug text-black dark:text-[#FAFAF7]">
                  {task.title}
                </h4>
                <p className="mt-0.5 font-mono text-[11px] text-black/55 dark:text-[#FAFAF7]/60">
                  {task.businessContext}
                </p>

                <p className="mt-2.5 text-xs leading-relaxed text-black/70 dark:text-[#FAFAF7]/78">
                  {task.description}
                </p>

                <ul className="mt-3 space-y-1.5 border-t border-black/8 pt-3 dark:border-white/10">
                  {task.workCompleted.map((work) => (
                    <li
                      key={work}
                      className="flex items-start gap-2 text-[11px] leading-relaxed text-black/65 dark:text-[#FAFAF7]/70"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F0B31C]"
                        aria-hidden="true"
                      />
                      <span>{work}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-black/8 p-4 pt-3 dark:border-white/10">
              <a
                href={task.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-black/12 bg-[#FAFAF7] font-label text-[10px] font-bold tracking-[0.14em] text-black uppercase transition-colors hover:border-[#F0B31C] hover:bg-[#FEF6DD] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7] dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>View Task Repository</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
