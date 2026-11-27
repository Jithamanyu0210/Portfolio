import { lazy, Suspense, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Compass, Layers, Target } from 'lucide-react';
import { profileData } from '../../data/profile';
import { SectionHeader } from '../layout/SectionHeader';
import { MotionReveal } from '../ui/MotionReveal';

const About3DPortrait = lazy(() =>
  import('./About3DPortrait').then((m) => ({ default: m.About3DPortrait }))
);

type EditorialTab = 'overview' | 'philosophy' | 'focus';

const tabs: { id: EditorialTab; label: string; icon: typeof Compass }[] = [
  { id: 'overview', label: 'Profile', icon: Layers },
  { id: 'philosophy', label: 'Engineering Approach', icon: Compass },
  { id: 'focus', label: 'Career Goals', icon: Target },
];

export function About() {
  const [activeTab, setActiveTab] = useState<EditorialTab>('overview');
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="border-b border-black/10 py-16 dark:border-white/10 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <MotionReveal>
          <SectionHeader
            index="01"
            label="About Me"
            title="Editorial profile & engineering mindset."
          />
        </MotionReveal>

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Clean Editorial Card + Interactive Panels */}
          <MotionReveal className="lg:col-span-7" delay={0.05}>
            <div className="rounded-2xl border border-black/10 bg-white/95 p-6 transition-shadow hover:shadow-xl dark:border-white/10 dark:bg-[#161611]/92 sm:p-8">
              <div className="mb-4 rounded-2xl border border-[#F0B31C]/70 bg-[#FEF6DD] p-4 dark:border-[#F0B31C]/40 dark:bg-[#F0B31C]/10">
                <p className="mb-1.5 font-label text-[10px] font-bold tracking-[0.22em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
                  EDITORIAL PROFILE &middot; 01
                </p>
                <blockquote className="text-lg font-medium leading-snug text-black/85 dark:text-[#FAFAF7] sm:text-xl">
                  &ldquo;Crafting dependable software systems by uniting{' '}
                  <span className="font-bold underline decoration-[#F0B31C] decoration-2 underline-offset-4">
                    clean architecture
                  </span>
                  , algorithmic thinking, and applied AI.&rdquo;
                </blockquote>
              </div>

              {/* Academic Stat Pills */}
              <div className="mt-5 flex flex-wrap gap-2.5">
                <div className="rounded-xl border border-black/10 bg-[#FAFAF7] px-4 py-2.5 dark:border-white/12 dark:bg-[#0B0B09]">
                  <p className="font-label text-[10px] font-bold tracking-[0.18em] text-black/50 uppercase dark:text-[#FAFAF7]/55">
                    Degree
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-black dark:text-[#FAFAF7]">
                    B.Tech CSE &middot; PVPSIT
                  </p>
                </div>

                <div className="rounded-xl border border-black bg-black px-4 py-2.5 text-white dark:border-[#F0B31C]/45 dark:bg-[#141410]">
                  <p className="font-label text-[10px] font-bold tracking-[0.18em] text-white/60 uppercase">
                    CGPA
                  </p>
                  <p className="iqoo-stat-num text-xl">
                    {profileData.education.cgpa}
                  </p>
                </div>

                <div className="rounded-xl border border-[#F0B31C]/65 bg-[#FEF6DD] px-4 py-2.5 dark:border-[#F0B31C]/40 dark:bg-[#F0B31C]/12">
                  <p className="font-label text-[10px] font-bold tracking-[0.18em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
                    Graduation
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-black dark:text-[#FAFAF7]">
                    Expected {profileData.education.expectedGraduation}
                  </p>
                </div>
              </div>

              {/* Interactive Editorial Panel Tabs */}
              <div className="mt-7">
                <div
                  role="tablist"
                  aria-label="About details"
                  className="flex flex-wrap gap-2 border-b border-black/10 pb-3 dark:border-white/10"
                >
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 font-label text-[11px] font-bold tracking-[0.14em] uppercase transition-colors ${
                          active
                            ? 'text-[#F0B31C] dark:text-black'
                            : 'text-black/60 hover:text-black dark:text-[#FAFAF7]/65 dark:hover:text-[#FAFAF7]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="aboutEditorialTab"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 380, damping: 30 }
                            }
                            className="absolute inset-0 z-0 rounded-lg bg-black dark:bg-[#F0B31C]"
                          />
                        )}
                        <Icon className="relative z-10 h-3.5 w-3.5" />
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 min-h-[155px]">
                  <AnimatePresence mode="wait">
                    {activeTab === 'overview' && (
                      <motion.div
                        key="overview"
                        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3 text-sm leading-relaxed text-black/70 dark:text-[#FAFAF7]/78 sm:text-base"
                      >
                        <p>{profileData.aboutIntro}</p>
                        <p className="font-label text-[11px] font-bold tracking-[0.14em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
                          {profileData.education.institution} &middot;{' '}
                          {profileData.education.degree}
                        </p>
                      </motion.div>
                    )}

                    {activeTab === 'philosophy' && (
                      <motion.div
                        key="philosophy"
                        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4 text-sm leading-relaxed text-black/70 dark:text-[#FAFAF7]/78 sm:text-base"
                      >
                        <p>{profileData.moreAboutDetails.engineeringApproach}</p>
                        <p>{profileData.moreAboutDetails.currentFocus}</p>
                      </motion.div>
                    )}

                    {activeTab === 'focus' && (
                      <motion.ul
                        key="focus"
                        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="grid gap-2.5 sm:grid-cols-2"
                      >
                        {profileData.careerFocus.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 rounded-xl border border-black/10 bg-[#FAFAF7] p-3 text-xs leading-relaxed text-black/80 dark:border-white/12 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/85 sm:text-sm"
                          >
                            <span
                              className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F0B31C]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Right: 3D Abstract Portrait-Inspired Geometric Glass Sculpture */}
          <MotionReveal className="lg:col-span-5" delay={0.12}>
            <Suspense
              fallback={
                <div className="h-[340px] w-full rounded-2xl border border-black/10 bg-[#F2F2EC] dark:border-white/10 dark:bg-[#161611]" />
              }
            >
              <About3DPortrait />
            </Suspense>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
