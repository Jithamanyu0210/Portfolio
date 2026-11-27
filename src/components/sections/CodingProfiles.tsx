import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Flame,
  Pause,
  Play,
  Terminal,
} from 'lucide-react';
import { codingProfilesData } from '../../data/codingProfiles';
import type { CodingProfileItem } from '../../types/portfolio';
import { SectionHeader } from '../layout/SectionHeader';
import { MotionReveal } from '../ui/MotionReveal';

const platformIcons: Record<CodingProfileItem['platform'], typeof Code2> = {
  LeetCode: Code2,
  HackerRank: Terminal,
  CodeChef: Flame,
  Codeforces: Cpu,
};

const orbitAngles = [0, 90, 180, 270];

export function CodingProfiles() {
  const [selectedId, setSelectedId] = useState<string>(codingProfilesData[0].id);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="coding-profiles"
      className="border-b border-black/10 py-16 dark:border-white/10 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <MotionReveal>
          <SectionHeader
            index="08"
            label="Coding Profiles"
            title="Orbiting competitive programming constellation."
            description="Coding platforms kept separate from social profiles. Click any orbiting node or accessible profile link below to visit."
          />
        </MotionReveal>

        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left: Orbit-inspired Profile Stage */}
          <MotionReveal className="lg:col-span-6" delay={0.05}>
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-black/10 bg-white/95 p-6 transition-shadow hover:shadow-xl dark:border-white/10 dark:bg-[#161611]/92 sm:p-8"
            >
              <div className="mb-4 flex w-full items-center justify-between">
                <span className="font-label text-[10px] font-bold tracking-[0.22em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
                  Profile Orbit
                </span>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-black/12 bg-[#FAFAF7] px-2.5 font-label text-[10px] font-bold tracking-wider text-black uppercase transition-colors hover:border-[#F0B31C] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7]"
                >
                  {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                  <span>{paused ? 'Resume' : 'Pause'}</span>
                </button>
              </div>

              <div className="relative flex h-[280px] w-[280px] items-center justify-center sm:h-[320px] sm:w-[320px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-44 w-44 rounded-full bg-[#F0B31C]/18 blur-2xl"
                />

                {/* Central Hub */}
                <div className="relative z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border-2 border-[#F0B31C] bg-black text-[#F0B31C] shadow-xl dark:bg-[#F0B31C] dark:text-black">
                  <Code2 className="h-5 w-5" />
                  <span className="mt-0.5 font-label text-[10px] font-bold tracking-wider">
                    DSA &amp; CP
                  </span>
                </div>

                {/* Decorative Inner Ring */}
                <div
                  aria-hidden="true"
                  className="absolute h-[145px] w-[145px] rounded-full border border-dashed border-[#C8920A]/45 dark:border-[#F0B31C]/40"
                />

                {/* Orbiting Profile Nodes */}
                <motion.div
                  animate={
                    prefersReducedMotion || paused ? undefined : { rotate: 360 }
                  }
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="absolute h-[230px] w-[230px] rounded-full border border-black/12 dark:border-white/15 sm:h-[260px] sm:w-[260px]"
                >
                  {codingProfilesData.map((profile, idx) => {
                    const Icon = platformIcons[profile.platform];
                    const active = profile.id === selectedId;
                    const rad = (orbitAngles[idx] * Math.PI) / 180;
                    const x = 50 + 50 * Math.cos(rad);
                    const y = 50 + 50 * Math.sin(rad);

                    return (
                      <div
                        key={profile.id}
                        style={{ left: `${x}%`, top: `${y}%` }}
                        className="absolute -translate-x-1/2 -translate-y-1/2"
                      >
                        <motion.button
                          type="button"
                          onClick={() => setSelectedId(profile.id)}
                          animate={
                            prefersReducedMotion || paused
                              ? undefined
                              : { rotate: -360 }
                          }
                          transition={{
                            duration: 30,
                            repeat: Infinity,
                            ease: 'linear',
                          }}
                          whileHover={
                            prefersReducedMotion ? undefined : { scale: 1.1 }
                          }
                          aria-label={`Select ${profile.platform}`}
                          className={`flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 font-mono text-[11px] font-semibold shadow-sm transition-colors ${
                            active
                              ? 'border-black bg-black text-[#F0B31C] dark:border-[#F0B31C] dark:bg-[#F0B31C] dark:text-black'
                              : 'border-black/12 bg-white text-black hover:border-[#F0B31C] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7]'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>{profile.platform}</span>
                        </motion.button>
                      </div>
                    );
                  })}
                </motion.div>
              </div>
            </div>
          </MotionReveal>

          {/* Right: Accessible Profile Links List */}
          <MotionReveal className="space-y-3 lg:col-span-6" delay={0.1}>
            {codingProfilesData.map((profile, idx) => {
              const Icon = platformIcons[profile.platform];
              const isSelected = profile.id === selectedId;

              return (
                <div
                  key={profile.id}
                  onMouseEnter={() => setSelectedId(profile.id)}
                  className={`flex flex-col justify-between gap-4 rounded-2xl border p-5 transition-all sm:flex-row sm:items-center ${
                    isSelected
                      ? 'border-[#F0B31C] bg-[#FEF6DD] shadow-sm dark:border-[#F0B31C] dark:bg-[#F0B31C]/12'
                      : 'border-black/10 bg-white/95 hover:border-black/30 hover:shadow-md dark:border-white/10 dark:bg-[#161611]/92 dark:hover:border-[#F0B31C]/45'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        isSelected
                          ? 'bg-black text-[#F0B31C] dark:bg-[#F0B31C] dark:text-black'
                          : 'bg-[#FEF6DD] text-black dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-label text-[10px] font-bold tracking-[0.2em] text-black/45 dark:text-[#FAFAF7]/45">
                          0{idx + 1}
                        </span>
                        <h3 className="font-display text-xl leading-none tracking-[0.025em] text-black uppercase dark:text-[#FAFAF7]">
                          {profile.platform}
                        </h3>
                        <span className="rounded bg-black/5 px-2 py-0.5 font-label text-[9px] font-bold tracking-wider text-black/70 uppercase dark:bg-white/10 dark:text-[#FAFAF7]/75">
                          {profile.focusTag}
                        </span>
                      </div>
                      <p className="mt-0.5 font-mono text-xs font-medium text-[#C8920A] dark:text-[#F0B31C]">
                        @{profile.handle}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-black/65 dark:text-[#FAFAF7]/70">
                        {profile.description}
                      </p>
                    </div>
                  </div>

                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-black px-4 font-label text-[10px] font-bold tracking-[0.14em] text-[#F0B31C] uppercase transition-colors hover:bg-[#1A1A1A] dark:bg-[#F0B31C] dark:text-black dark:hover:bg-[#E0A510]"
                  >
                    <span>Visit Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              );
            })}
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
