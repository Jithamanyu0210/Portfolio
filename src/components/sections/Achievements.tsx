import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Award,
  Code2,
  HeartHandshake,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { achievementsData } from '../../data/achievements';
import type { AchievementItem } from '../../types/portfolio';
import { SectionHeader } from '../layout/SectionHeader';
import { MotionReveal } from '../ui/MotionReveal';

const iconMap: Record<AchievementItem['iconName'], typeof Trophy> = {
  trophy: Trophy,
  award: Award,
  code: Code2,
  users: Users,
  heart: HeartHandshake,
  sparkles: Sparkles,
};

export function Achievements() {
  const [selectedId, setSelectedId] = useState<string>(achievementsData[0].id);
  const prefersReducedMotion = useReducedMotion();

  const activeItem =
    achievementsData.find((a) => a.id === selectedId) ?? achievementsData[0];
  const ActiveIcon = iconMap[activeItem.iconName];

  return (
    <section
      id="achievements"
      className="border-b border-black/10 py-16 dark:border-white/10 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <MotionReveal>
          <SectionHeader
            index="06"
            label="Achievements"
            title="3D trophy gallery & leadership honors."
            description="Select any recognition from the honor shelf to showcase it on the dimensional trophy stage."
          />
        </MotionReveal>

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left: High-Contrast iQOO Honor Pedestal Card */}
          <MotionReveal className="lg:col-span-5" delay={0.05}>
            <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-3xl border border-black bg-black p-7 text-white [perspective:1000px] dark:border-[#F0B31C]/35 dark:bg-[#141410]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/3 left-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F0B31C]/18 blur-3xl"
              />

              <div className="relative z-10 flex items-center justify-between font-label text-[10px] font-bold tracking-[0.22em] uppercase">
                <span className="text-[#F0B31C]">HONOR PEDESTAL</span>
                <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-0.5 text-white/80">
                  {activeItem.category}
                  {activeItem.year ? ` · ${activeItem.year}` : ''}
                </span>
              </div>

              {/* Animated Trophy Object */}
              <div className="relative z-10 my-8 flex justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, scale: 0.85, rotateY: -25 }
                    }
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, scale: 0.9, rotateY: 25 }
                    }
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center"
                  >
                    <motion.div
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { y: [-4, 4, -4], rotateZ: [-1.5, 1.5, -1.5] }
                      }
                      transition={{
                        duration: 4.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-[#F0B31C] bg-[#F0B31C] text-black shadow-2xl"
                    >
                      <ActiveIcon className="h-11 w-11" />
                    </motion.div>
                    <div className="mt-4 h-2 w-28 rounded-full bg-[#F0B31C]/35 blur-xs" />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="relative z-10">
                <h3 className="font-display text-2xl leading-[1.12] tracking-[0.02em] text-white uppercase">
                  {activeItem.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                  {activeItem.detail}
                </p>
                <p className="mt-3 border-t border-white/12 pt-3 text-xs leading-relaxed text-white/60">
                  {activeItem.extendedContext}
                </p>
              </div>
            </div>
          </MotionReveal>

          {/* Right: Interactive 8-Item Honor Shelf */}
          <MotionReveal className="lg:col-span-7" delay={0.1}>
            <div className="grid gap-3 sm:grid-cols-2">
              {achievementsData.map((item, idx) => {
                const Icon = iconMap[item.iconName];
                const isSelected = item.id === selectedId;
                const isWin = item.title.startsWith('Winner');

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    onMouseEnter={() => setSelectedId(item.id)}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                    aria-pressed={isSelected}
                    className={`flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-[#F0B31C] bg-[#FEF6DD] shadow-sm dark:border-[#F0B31C] dark:bg-[#F0B31C]/12'
                        : 'border-black/10 bg-white/95 hover:border-black/30 hover:shadow-md dark:border-white/10 dark:bg-[#161611]/92 dark:hover:border-[#F0B31C]/45'
                    }`}
                  >
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        isWin || isSelected
                          ? 'bg-black text-[#F0B31C] dark:bg-[#F0B31C] dark:text-black'
                          : 'bg-[#FEF6DD] text-black dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 font-label text-[10px] font-bold tracking-[0.18em] uppercase">
                        <span className="text-black/45 dark:text-[#FAFAF7]/45">
                          0{idx + 1}
                        </span>
                        <span className="text-[#C8920A] dark:text-[#F0B31C]">
                          {item.category}
                        </span>
                        {item.year && (
                          <span className="text-black/45 dark:text-[#FAFAF7]/45">
                            &middot; {item.year}
                          </span>
                        )}
                      </div>
                      <h4 className="mt-1 text-xs font-semibold leading-snug text-black dark:text-[#FAFAF7] sm:text-sm">
                        {item.title}
                      </h4>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
