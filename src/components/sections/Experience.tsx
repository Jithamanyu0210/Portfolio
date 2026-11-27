import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cloud,
  ExternalLink,
  FileCheck2,
  FolderGit2,
  Sparkles,
} from 'lucide-react';
import { experienceData } from '../../data/experience';
import { SectionHeader } from '../layout/SectionHeader';
import { MotionReveal } from '../ui/MotionReveal';
import { Cloud3DVisual } from './Cloud3DVisual';
import { InternshipProjects } from './InternshipProjects';

export function Experience() {
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({
    'future-interns': true,
    'aws-academy': false,
  });
  const prefersReducedMotion = useReducedMotion();

  const togglePanel = (id: string) => {
    setOpenMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      className="border-b border-black/10 py-16 dark:border-white/10 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <MotionReveal>
          <SectionHeader
            index="04"
            label="Experience"
            title="Interactive internship timeline & cloud topology."
            description="Two verified internships: Future Interns (Prompt Engineering with three expandable project tasks) and AWS Academy (Cloud Virtual Intern with connected cloud visuals and credentials)."
          />
        </MotionReveal>

        <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[19px] before:w-px before:bg-black/15 dark:before:bg-white/15 sm:before:left-[23px]">
          {experienceData.map((item, idx) => {
            const isOpen = Boolean(openMap[item.id]);
            const isFutureInterns = item.type === 'prompt-engineering';

            return (
              <MotionReveal key={item.id} delay={idx * 0.08}>
                <div className="relative pl-12 sm:pl-16">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-6 left-2.5 flex h-5 w-5 items-center justify-center rounded-full border border-[#F0B31C] bg-[#FAFAF7] dark:bg-[#0B0B09] sm:left-3.5"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F0B31C]" />
                  </span>

                  <article className="overflow-hidden rounded-2xl border border-black/10 bg-white/95 transition-all hover:border-[#F0B31C]/70 hover:shadow-xl dark:border-white/10 dark:bg-[#161611]/92 dark:hover:border-[#F0B31C]/55">
                    <div className="p-6 sm:p-7">
                      <p className="mb-3 font-label text-[10px] font-bold tracking-[0.24em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
                        INTERNSHIP 0{idx + 1}
                      </p>
                      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                        <div className={isFutureInterns ? 'lg:col-span-12' : 'lg:col-span-7'}>
                          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 font-label text-[11px] font-bold tracking-[0.14em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
                                {isFutureInterns ? (
                                  <Sparkles className="h-3.5 w-3.5" />
                                ) : (
                                  <Cloud className="h-3.5 w-3.5" />
                                )}
                                <span>{item.organization}</span>
                                <span className="text-black/25 dark:text-white/25">
                                  &middot;
                                </span>
                                <span className="text-black/55 dark:text-[#FAFAF7]/60">
                                  {item.mode}
                                </span>
                              </div>

                              <h3 className="font-display mt-1.5 text-2xl leading-snug tracking-[0.02em] text-black uppercase dark:text-[#FAFAF7]">
                                {item.role}
                              </h3>

                              {item.credentialSummary && (
                                <p className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-[#F0B31C]/50 bg-[#FEF6DD] px-2.5 py-1 font-mono text-[11px] font-medium text-[#8A6205] dark:border-[#F0B31C]/35 dark:bg-[#F0B31C]/12 dark:text-[#F0B31C]">
                                  <Award className="h-3.5 w-3.5 shrink-0" />
                                  <span>{item.credentialSummary}</span>
                                </p>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-black/75 dark:text-[#FAFAF7]/85">
                              <span className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-[#FAFAF7] px-2.5 py-1 dark:border-white/12 dark:bg-[#0B0B09]">
                                <Calendar className="h-3.5 w-3.5 text-[#C8920A] dark:text-[#F0B31C]" />
                                <span>{item.period}</span>
                              </span>
                              <span className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-[#FAFAF7] px-2.5 py-1 dark:border-white/12 dark:bg-[#0B0B09]">
                                <Clock className="h-3.5 w-3.5" />
                                <span>{item.duration}</span>
                              </span>
                            </div>
                          </div>

                          <p className="mt-4 text-sm leading-relaxed text-black/70 dark:text-[#FAFAF7]/78">
                            {item.description}
                          </p>

                          <ul className="mt-4 space-y-1.5">
                            {item.highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex items-start gap-2.5 text-xs leading-relaxed text-black/70 dark:text-[#FAFAF7]/78 sm:text-sm"
                              >
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8920A] dark:text-[#F0B31C]" />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {item.skillsApplied.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-md border border-black/10 bg-[#FAFAF7] px-2.5 py-1 font-mono text-[11px] text-black/80 dark:border-white/12 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/85"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Dedicated Cloud 3D Visual for AWS Academy */}
                        {!isFutureInterns && (
                          <div className="lg:col-span-5">
                            <Cloud3DVisual />
                          </div>
                        )}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-black/10 pt-5 dark:border-white/10">
                        <motion.button
                          type="button"
                          onClick={() => togglePanel(item.id)}
                          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                          aria-expanded={isOpen}
                          className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-black px-4 font-label text-[11px] font-bold tracking-[0.14em] text-[#F0B31C] uppercase transition-colors hover:bg-[#1A1A1A] dark:bg-[#F0B31C] dark:text-black dark:hover:bg-[#E0A510]"
                        >
                          {isFutureInterns ? (
                            <>
                              <FolderGit2 className="h-3.5 w-3.5" />
                              <span>
                                {isOpen
                                  ? 'Collapse Projects (3)'
                                  : 'Expand Projects (3)'}
                              </span>
                            </>
                          ) : (
                            <>
                              <Briefcase className="h-3.5 w-3.5" />
                              <span>
                                {isOpen
                                  ? 'Hide Learning Details'
                                  : 'View Learning Details'}
                              </span>
                            </>
                          )}
                          <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={
                              prefersReducedMotion ? { duration: 0 } : { duration: 0.22 }
                            }
                          >
                            <ChevronDown className="h-3.5 w-3.5" />
                          </motion.span>
                        </motion.button>

                        {item.certificateUrl && (
                          <a
                            href={item.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-black/12 bg-[#FAFAF7] px-3.5 font-label text-[11px] font-bold tracking-[0.12em] text-black uppercase transition-colors hover:border-[#F0B31C] hover:bg-[#FEF6DD] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7] dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
                          >
                            <FileCheck2 className="h-3.5 w-3.5 text-[#C8920A] dark:text-[#F0B31C]" />
                            <span>View Certificate</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}

                        {item.lorUrl && (
                          <a
                            href={item.lorUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-black/12 bg-[#FAFAF7] px-3.5 font-label text-[11px] font-bold tracking-[0.12em] text-black uppercase transition-colors hover:border-[#F0B31C] hover:bg-[#FEF6DD] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7] dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
                          >
                            <Award className="h-3.5 w-3.5 text-[#C8920A] dark:text-[#F0B31C]" />
                            <span>Letter of Recommendation</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}

                        {item.secondaryCertificateUrl && (
                          <a
                            href={item.secondaryCertificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-black/12 bg-[#FAFAF7] px-3.5 font-label text-[11px] font-bold tracking-[0.12em] text-black uppercase transition-colors hover:border-[#F0B31C] hover:bg-[#FEF6DD] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7] dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
                          >
                            <FileCheck2 className="h-3.5 w-3.5 text-[#C8920A] dark:text-[#F0B31C]" />
                            <span>APSCHE 120h Cert</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}

                        {item.offerLetterUrl && (
                          <a
                            href={item.offerLetterUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-black/10 bg-white px-3.5 font-label text-[11px] font-bold tracking-[0.12em] text-black/65 uppercase transition-colors hover:border-black/35 hover:text-black dark:border-white/12 dark:bg-transparent dark:text-[#FAFAF7]/70 dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
                          >
                            <span>Offer &amp; Syllabus</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden border-t border-black/10 bg-[#F2F2EC]/70 dark:border-white/10 dark:bg-[#10100C]"
                        >
                          {item.futureTasks && (
                            <InternshipProjects tasks={item.futureTasks} />
                          )}

                          {item.awsLearningAreas && (
                            <div className="p-6 sm:p-7">
                              <p className="mb-4 font-label text-[11px] font-bold tracking-[0.2em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
                                Verified Curriculum &amp; Training Credentials
                              </p>
                              <div className="grid gap-4 lg:grid-cols-3">
                                {item.awsLearningAreas.map((area) => (
                                  <div
                                    key={area.id}
                                    className="flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#161611]"
                                  >
                                    <div>
                                      <h4 className="text-base font-bold leading-snug text-black dark:text-[#FAFAF7]">
                                        {area.title}
                                      </h4>
                                      <p className="mt-0.5 font-mono text-[11px] font-medium text-[#C8920A] dark:text-[#F0B31C]">
                                        {area.subtitle}
                                      </p>

                                      <ul className="mt-3 space-y-1.5 border-t border-black/8 pt-3 dark:border-white/10">
                                        {area.topics.map((topic) => (
                                          <li
                                            key={topic}
                                            className="flex items-start gap-2 text-xs leading-relaxed text-black/70 dark:text-[#FAFAF7]/78"
                                          >
                                            <span
                                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F0B31C]"
                                              aria-hidden="true"
                                            />
                                            <span>{topic}</span>
                                          </li>
                                        ))}
                                      </ul>

                                      {area.services && (
                                        <div className="mt-3 flex flex-wrap gap-1 pt-2">
                                          {area.services.map((svc) => (
                                            <span
                                              key={svc}
                                              className="rounded border border-black/10 bg-[#FAFAF7] px-2 py-0.5 font-mono text-[10px] text-black/80 dark:border-white/12 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/85"
                                            >
                                              {svc}
                                            </span>
                                          ))}
                                        </div>
                                      )}
                                    </div>

                                    {(area.badgePdfUrl || area.credlyUrl) && (
                                      <div className="mt-4 flex flex-wrap gap-2 border-t border-black/8 pt-3 dark:border-white/10">
                                        {area.badgePdfUrl && (
                                          <a
                                            href={area.badgePdfUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg border border-black/12 bg-[#FAFAF7] px-2.5 font-label text-[10px] font-bold tracking-wider text-black uppercase transition-colors hover:border-[#F0B31C] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7]"
                                          >
                                            <FileCheck2 className="h-3 w-3" />
                                            <span>Badge PDF</span>
                                          </a>
                                        )}
                                        {area.credlyUrl && (
                                          <a
                                            href={area.credlyUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#FEF6DD] px-2.5 font-label text-[10px] font-bold tracking-wider text-[#8A6205] uppercase transition-colors hover:bg-[#F0B31C] hover:text-black dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]"
                                          >
                                            <span>Credly</span>
                                            <ExternalLink className="h-3 w-3" />
                                          </a>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
