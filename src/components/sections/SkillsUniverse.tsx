import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Pause, Play, Sparkles } from 'lucide-react';
import { skillCategories } from '../../data/skills';

interface OrbitSkillNode {
  name: string;
  category: string;
  categoryId: string;
  ring: 'inner' | 'mid' | 'outer';
  angleDeg: number;
  appliedContext: string;
}

const orbitSkillNodes: OrbitSkillNode[] = [
  // Inner Ring (Programming)
  { name: 'Java', category: 'Programming', categoryId: 'programming', ring: 'inner', angleDeg: 0, appliedContext: skillCategories[0].appliedContext },
  { name: 'Python', category: 'Programming', categoryId: 'programming', ring: 'inner', angleDeg: 90, appliedContext: skillCategories[0].appliedContext },
  { name: 'JavaScript', category: 'Programming', categoryId: 'programming', ring: 'inner', angleDeg: 180, appliedContext: skillCategories[0].appliedContext },
  { name: 'SQL', category: 'Programming', categoryId: 'programming', ring: 'inner', angleDeg: 270, appliedContext: skillCategories[0].appliedContext },
  // Mid Ring (Frontend + Backend/DB)
  { name: 'React', category: 'Frontend', categoryId: 'frontend', ring: 'mid', angleDeg: 20, appliedContext: skillCategories[1].appliedContext },
  { name: 'Node.js', category: 'Backend and Database', categoryId: 'backend-db', ring: 'mid', angleDeg: 92, appliedContext: skillCategories[2].appliedContext },
  { name: 'Express.js', category: 'Backend and Database', categoryId: 'backend-db', ring: 'mid', angleDeg: 164, appliedContext: skillCategories[2].appliedContext },
  { name: 'MongoDB', category: 'Backend and Database', categoryId: 'backend-db', ring: 'mid', angleDeg: 236, appliedContext: skillCategories[2].appliedContext },
  { name: 'CSS', category: 'Frontend', categoryId: 'frontend', ring: 'mid', angleDeg: 308, appliedContext: skillCategories[1].appliedContext },
  // Outer Ring (ML, Core CS, Tools)
  { name: 'Scikit-learn', category: 'Machine Learning and Data', categoryId: 'ml-data', ring: 'outer', angleDeg: 0, appliedContext: skillCategories[3].appliedContext },
  { name: 'Pandas', category: 'Machine Learning and Data', categoryId: 'ml-data', ring: 'outer', angleDeg: 60, appliedContext: skillCategories[3].appliedContext },
  { name: 'DSA', category: 'Core Computer Science', categoryId: 'core-cs', ring: 'outer', angleDeg: 120, appliedContext: skillCategories[4].appliedContext },
  { name: 'DBMS', category: 'Core Computer Science', categoryId: 'core-cs', ring: 'outer', angleDeg: 180, appliedContext: skillCategories[4].appliedContext },
  { name: 'Git', category: 'Tools', categoryId: 'tools', ring: 'outer', angleDeg: 240, appliedContext: skillCategories[5].appliedContext },
  { name: 'GitHub', category: 'Tools', categoryId: 'tools', ring: 'outer', angleDeg: 300, appliedContext: skillCategories[5].appliedContext },
];

export function SkillsUniverse() {
  const [selected, setSelected] = useState<OrbitSkillNode>(orbitSkillNodes[4]);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const renderRing = (
    ring: OrbitSkillNode['ring'],
    sizeClass: string,
    duration: number,
    reverse = false
  ) => {
    const nodes = orbitSkillNodes.filter((n) => n.ring === ring);

    return (
      <motion.div
        animate={
          prefersReducedMotion || paused
            ? undefined
            : { rotate: reverse ? -360 : 360 }
        }
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
        className={`absolute rounded-full border ${sizeClass} ${
          ring === 'mid'
            ? 'border-dashed border-[#C8920A]/45 dark:border-[#F0B31C]/45'
            : 'border-black/12 dark:border-white/15'
        }`}
      >
        {nodes.map((node) => {
          const rad = (node.angleDeg * Math.PI) / 180;
          const x = 50 + 50 * Math.cos(rad);
          const y = 50 + 50 * Math.sin(rad);
          const active = selected.name === node.name;

          return (
            <div
              key={node.name}
              style={{ left: `${x}%`, top: `${y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <motion.button
                type="button"
                onClick={() => setSelected(node)}
                onMouseEnter={() => setSelected(node)}
                animate={
                  prefersReducedMotion || paused
                    ? undefined
                    : { rotate: reverse ? 360 : -360 }
                }
                transition={{ duration, repeat: Infinity, ease: 'linear' }}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.12 }}
                className={`cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-[10px] font-semibold whitespace-nowrap shadow-xs transition-colors sm:text-[11px] ${
                  active
                    ? 'border-black bg-black text-[#F0B31C] dark:border-[#F0B31C] dark:bg-[#F0B31C] dark:text-black'
                    : 'border-black/12 bg-white text-black hover:border-[#F0B31C] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7]'
                }`}
              >
                {node.name}
              </motion.button>
            </div>
          );
        })}
      </motion.div>
    );
  };

  return (
    <div className="rounded-3xl border border-black/10 bg-white/95 p-6 transition-shadow hover:shadow-xl dark:border-white/10 dark:bg-[#161611]/92 sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-5 dark:border-white/10 sm:flex-row sm:items-center">
        <div>
          <p className="font-label text-[10px] font-bold tracking-[0.22em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
            3D ORBITAL TECHNOLOGY UNIVERSE
          </p>
          <p className="mt-1 text-xs text-black/65 dark:text-[#FAFAF7]/70 sm:text-sm">
            Hover or click any orbiting technology node to inspect its category and applied usage.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex h-9 w-fit cursor-pointer items-center gap-1.5 rounded-lg border border-black/12 bg-[#FAFAF7] px-3 font-label text-[11px] font-bold tracking-wider text-black uppercase transition-colors hover:border-[#F0B31C] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7]"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          <span>{paused ? 'Resume Orbit' : 'Pause Orbit'}</span>
        </button>
      </div>

      <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
        {/* 3D Tilted Orbital Stage */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative mx-auto flex h-[310px] w-[310px] items-center justify-center [perspective:1000px] sm:h-[380px] sm:w-[380px] lg:col-span-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-48 w-48 rounded-full bg-[#F0B31C]/18 blur-3xl"
          />

          <div className="relative flex h-full w-full items-center justify-center [transform:rotateX(24deg)]">
            {/* Core Hub */}
            <div className="relative z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-[#F0B31C] bg-black text-[#F0B31C] shadow-xl dark:bg-[#F0B31C] dark:text-black">
              <Sparkles className="h-4 w-4" />
              <span className="mt-0.5 font-label text-[10px] font-bold tracking-wider">
                TECH
              </span>
            </div>

            {renderRing('inner', 'h-[150px] w-[150px] sm:h-[175px] sm:w-[175px]', 24, false)}
            {renderRing('mid', 'h-[225px] w-[225px] sm:h-[270px] sm:w-[270px]', 34, true)}
            {renderRing('outer', 'h-[295px] w-[295px] sm:h-[355px] sm:w-[355px]', 46, false)}
          </div>
        </div>

        {/* Selected Node Details */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.name}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border border-[#F0B31C]/60 bg-[#FEF6DD] p-6 dark:border-[#F0B31C]/40 dark:bg-[#0B0B09]"
            >
              <span className="inline-block rounded-md border border-[#F0B31C]/50 bg-white px-2.5 py-1 font-label text-[10px] font-bold tracking-[0.18em] text-[#8A6205] uppercase dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]">
                {selected.category}
              </span>
              <h3 className="font-display mt-3 text-3xl text-black uppercase dark:text-[#FAFAF7]">
                {selected.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-black/75 dark:text-[#FAFAF7]/78">
                {selected.appliedContext}
              </p>

              <div className="mt-5 border-t border-black/10 pt-4 dark:border-white/10">
                <p className="mb-2 font-label text-[10px] font-bold tracking-[0.2em] text-black/50 uppercase dark:text-[#FAFAF7]/55">
                  Related Group Skills
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {skillCategories
                    .find((c) => c.id === selected.categoryId)
                    ?.skills.map((s) => (
                      <span
                        key={s}
                        className={`rounded-md border px-2 py-0.5 font-mono text-[11px] ${
                          s === selected.name
                            ? 'border-black bg-black font-semibold text-[#F0B31C] dark:border-[#F0B31C] dark:bg-[#F0B31C] dark:text-black'
                            : 'border-black/12 bg-white text-black/80 dark:border-white/15 dark:bg-[#161611] dark:text-[#FAFAF7]/85'
                        }`}
                      >
                        {s}
                      </span>
                    ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
