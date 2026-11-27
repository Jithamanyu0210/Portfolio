import { useState } from 'react';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Globe,
  Orbit,
  Server,
  TableProperties,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../../data/skills';
import type { SkillCategory } from '../../types/portfolio';
import { SectionHeader } from '../layout/SectionHeader';
import { MotionReveal } from '../ui/MotionReveal';
import { SpotlightCard } from '../ui/SpotlightCard';
import { SkillsUniverse } from './SkillsUniverse';

const iconMap: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  globe: Globe,
  server: Server,
  brain: BrainCircuit,
  cpu: Cpu,
  wrench: Wrench,
};

export function Skills() {
  const [viewMode, setViewMode] = useState<'universe' | 'matrix'>('universe');

  return (
    <section
      id="skills"
      className="border-b border-black/10 py-16 dark:border-white/10 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <MotionReveal>
            <SectionHeader
              index="02"
              label="Skills"
              title="Interactive 3D technology universe."
              description="Explore my technical stack through the orbiting 3D universe or switch to the structured matrix view."
            />
          </MotionReveal>

          {/* Accessible View Switcher */}
          <div className="mb-8 flex w-fit items-center gap-1 rounded-xl border border-black/10 bg-white p-1 dark:border-white/12 dark:bg-[#161611] md:mb-10">
            <button
              type="button"
              onClick={() => setViewMode('universe')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-label text-[11px] font-bold tracking-[0.12em] uppercase transition-colors ${
                viewMode === 'universe'
                  ? 'bg-black text-[#F0B31C] dark:bg-[#F0B31C] dark:text-black'
                  : 'text-black/60 hover:text-black dark:text-[#FAFAF7]/65 dark:hover:text-[#FAFAF7]'
              }`}
            >
              <Orbit className="h-3.5 w-3.5" />
              <span>3D Universe</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('matrix')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 font-label text-[11px] font-bold tracking-[0.12em] uppercase transition-colors ${
                viewMode === 'matrix'
                  ? 'bg-black text-[#F0B31C] dark:bg-[#F0B31C] dark:text-black'
                  : 'text-black/60 hover:text-black dark:text-[#FAFAF7]/65 dark:hover:text-[#FAFAF7]'
              }`}
            >
              <TableProperties className="h-3.5 w-3.5" />
              <span>Readable Matrix</span>
            </button>
          </div>
        </div>

        {viewMode === 'universe' ? (
          <MotionReveal>
            <SkillsUniverse />
          </MotionReveal>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category, idx) => {
              const Icon = iconMap[category.iconName];
              return (
                <SpotlightCard key={category.id} hoverLift={-3} className="p-5">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF6DD] text-black dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-label text-[10px] font-bold tracking-[0.22em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
                        TRACK 0{idx + 1}
                      </p>
                      <h3 className="mt-0.5 text-base font-bold leading-snug text-black dark:text-[#FAFAF7]">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-black/65 dark:text-[#FAFAF7]/70">
                    {category.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-black/10 bg-[#FAFAF7] px-2.5 py-1 font-mono text-xs text-black/80 dark:border-white/12 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/85"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              );
            })}
          </div>
        )}

        {/* Compact Accessible Category Strip always available below Universe */}
        {viewMode === 'universe' && (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((cat, idx) => (
              <div
                key={cat.id}
                className="rounded-2xl border border-black/10 bg-white/95 px-5 py-4 transition-shadow hover:shadow-md dark:border-white/10 dark:bg-[#161611]/90"
              >
                <p className="font-label text-[10px] font-bold tracking-[0.22em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
                  0{idx + 1} &middot; {cat.title}
                </p>
                <p className="mt-1.5 text-xs text-black/70 dark:text-[#FAFAF7]/75">
                  {cat.skills.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
