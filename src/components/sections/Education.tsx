import { useState, type MouseEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { profileData } from '../../data/profile';
import { SectionHeader } from '../layout/SectionHeader';
import { MotionReveal } from '../ui/MotionReveal';

export function Education() {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ rx: -ny * 10, ry: nx * 12 });
  };

  return (
    <section
      id="education"
      className="border-b border-black/10 py-16 dark:border-white/10 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <MotionReveal>
          <SectionHeader
            index="05"
            label="Education"
            title="Academic milestone path & engineering foundations."
          />
        </MotionReveal>

        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left: High-Contrast iQOO Academic Crest Stage */}
          <MotionReveal className="lg:col-span-5" delay={0.05}>
            <div
              onMouseMove={handleMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-black bg-black p-8 text-white [perspective:1000px] dark:border-[#F0B31C]/35 dark:bg-[#141410]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-48 w-48 rounded-full bg-[#F0B31C]/16 blur-3xl"
              />

              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotateX: tilt.rx,
                        rotateY: tilt.ry,
                        y: [0, -6, 0],
                      }
                }
                transition={{
                  rotateX: { type: 'spring', stiffness: 220, damping: 20 },
                  rotateY: { type: 'spring', stiffness: 220, damping: 20 },
                  y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="relative z-10 flex flex-col items-center [transform-style:preserve-3d]"
              >
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-[#F0B31C] bg-[#F0B31C] text-black shadow-2xl [transform:translateZ(26px)]">
                  <GraduationCap className="h-11 w-11" />
                </div>

                <div className="mt-6 text-center [transform:translateZ(14px)]">
                  <p className="font-label text-[10px] font-bold tracking-[0.22em] text-[#F0B31C] uppercase">
                    {profileData.education.shortName} &middot; CLASS OF{' '}
                    {profileData.education.expectedGraduation}
                  </p>
                  <h3 className="font-display mt-2 text-2xl leading-snug tracking-[0.02em] text-white uppercase">
                    {profileData.education.institution}
                  </h3>
                  <p className="mt-1.5 text-sm text-white/70">
                    {profileData.education.degree}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2.5 rounded-xl border border-[#F0B31C]/45 bg-white/5 px-4 py-2">
                    <Award className="h-4 w-4 text-[#F0B31C]" />
                    <span className="font-label text-[11px] font-bold tracking-[0.2em] text-white/75 uppercase">
                      CGPA
                    </span>
                    <span className="iqoo-stat-num text-xl font-bold">
                      {profileData.education.cgpa}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </MotionReveal>

          {/* Right: Animated Academic Milestone Path */}
          <MotionReveal className="lg:col-span-7" delay={0.1}>
            <div className="space-y-3.5">
              {profileData.education.milestones.map((milestone, idx) => (
                <motion.div
                  key={milestone.year}
                  initial={
                    prefersReducedMotion ? undefined : { opacity: 0, x: 20 }
                  }
                  whileInView={
                    prefersReducedMotion ? undefined : { opacity: 1, x: 0 }
                  }
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative flex gap-4 rounded-2xl border border-black/10 bg-white/95 p-5 transition-all hover:border-[#F0B31C]/70 hover:shadow-lg dark:border-white/10 dark:bg-[#161611]/92 sm:p-6"
                >
                  <div className="flex shrink-0 flex-col items-center">
                    <span className="rounded-lg bg-black px-3 py-1.5 font-label text-[11px] font-bold tracking-wider text-[#F0B31C] uppercase dark:bg-[#F0B31C] dark:text-black">
                      {milestone.year}
                    </span>
                    {idx < profileData.education.milestones.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="mt-2 h-full w-px bg-[#F0B31C]/50"
                      />
                    )}
                  </div>

                  <div>
                    <h4 className="text-base font-bold leading-snug text-black dark:text-[#FAFAF7] sm:text-lg">
                      {milestone.title}
                    </h4>
                    <p className="mt-0.5 font-label text-[11px] font-bold tracking-[0.14em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
                      {milestone.subtitle}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-black/70 dark:text-[#FAFAF7]/78 sm:text-sm">
                      {milestone.detail}
                    </p>
                  </div>
                </motion.div>
              ))}

              <div className="flex items-start gap-3 rounded-2xl border border-[#F0B31C]/70 bg-[#FEF6DD] p-4 dark:border-[#F0B31C]/40 dark:bg-[#F0B31C]/10">
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#C8920A] dark:text-[#F0B31C]" />
                <p className="text-xs leading-relaxed text-black/80 dark:text-[#FAFAF7]/85">
                  Core academic coursework covers{' '}
                  <span className="font-semibold text-black dark:text-[#FAFAF7]">
                    {profileData.moreAboutDetails.coursework.join(', ')}
                  </span>
                  .
                </p>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
