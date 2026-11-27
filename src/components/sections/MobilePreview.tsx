import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  Smartphone,
} from 'lucide-react';
import { projectsData } from '../../data/projects';
import type { ProjectItem } from '../../types/portfolio';

interface MobilePreviewProps {
  onSelectProject: (project: ProjectItem) => void;
}

const mobileTargetIds = [
  'creditlens',
  'farmflow',
  'placementiq',
  'food-delivery-time',
];

const screenViews: Record<
  string,
  { header: string; subtitle: string; cards: { k: string; v: string }[] }
> = {
  creditlens: {
    header: 'CreditLens Mobile',
    subtitle: 'Cashflow & EMI Planner',
    cards: [
      { k: 'AFFORDABILITY', v: 'DTI & Living Cost Check' },
      { k: 'REPAYMENT', v: 'Reducing-Balance EMI' },
      { k: 'AI ADVISOR', v: 'Gemini Financial Insights' },
    ],
  },
  farmflow: {
    header: 'FarmFlow Flutter App',
    subtitle: 'Farm-to-Market Support',
    cards: [
      { k: 'MARKET DATA', v: 'AGMARKNET Price Trends' },
      { k: 'BUYER MATCH', v: 'Crop Grade & Volume' },
      { k: 'NET RETURN', v: 'Transport & Spoilage Opt.' },
    ],
  },
  placementiq: {
    header: 'PlacementIQ Mobile',
    subtitle: 'Skill Gap & Job Readiness',
    cards: [
      { k: 'RESUME', v: 'Issue & Gap Pinpointing' },
      { k: 'JOB MATCH', v: 'Role Fit Recommendations' },
      { k: 'PROFILES', v: 'GitHub & Coding Insights' },
    ],
  },
  'food-delivery-time': {
    header: 'Delivery ETA Predictor',
    subtitle: 'Responsive ML Interface',
    cards: [
      { k: 'PIPELINE', v: 'Gradient Boosting (80.55% R²)' },
      { k: 'FACTORS', v: 'Weather, Traffic, Distance' },
      { k: 'EXPORT', v: 'Prediction History & CSV' },
    ],
  },
};

export function MobilePreview({ onSelectProject }: MobilePreviewProps) {
  const devices = projectsData.filter((p) => mobileTargetIds.includes(p.id));
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (paused || prefersReducedMotion || devices.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % devices.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [paused, prefersReducedMotion, devices.length]);

  const activeProject = devices[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + devices.length) % devices.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % devices.length);
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="mt-12 rounded-3xl border border-black/10 bg-white/95 p-6 transition-shadow hover:shadow-xl dark:border-white/10 dark:bg-[#161611]/92 sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-6 dark:border-white/10 md:flex-row md:items-center">
        <div>
          <div className="inline-flex items-center gap-2 font-label text-[10px] font-bold tracking-[0.22em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
            <Smartphone className="h-3.5 w-3.5" />
            <span>Responsive Showcase &middot; Rotating Mobile Screens</span>
          </div>
          <h3 className="font-display mt-1.5 text-2xl tracking-[0.02em] text-black uppercase dark:text-[#FAFAF7]">
            Cross-Device Application Architecture
          </h3>
          <p className="mt-1 text-xs text-black/65 dark:text-[#FAFAF7]/70 sm:text-sm">
            Hover to pause rotation, switch devices below, or click the active
            screen to inspect full desktop &amp; mobile project details.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume rotation' : 'Pause rotation'}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-black/12 bg-[#FAFAF7] px-3 font-label text-[11px] font-bold tracking-wider text-black uppercase transition-colors hover:border-[#F0B31C] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7]"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span>{paused ? 'Resume' : 'Auto'}</span>
          </button>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous mobile screen"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-black/12 bg-[#FAFAF7] text-black transition-colors hover:border-[#F0B31C] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next mobile screen"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-black/12 bg-[#FAFAF7] text-black transition-colors hover:border-[#F0B31C] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Layered 3D Perspective Mobile Stage */}
      <div className="relative mt-8 flex h-[390px] items-center justify-center overflow-hidden [perspective:1200px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#F0B31C]/18 blur-3xl"
        />

        {devices.map((proj, index) => {
          const total = devices.length;
          let offset = index - activeIndex;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;

          const isCenter = offset === 0;
          const screenInfo = screenViews[proj.id];

          const targetX = offset * 170;
          const targetRotateY = offset * -18;
          const targetScale = isCenter ? 1 : Math.abs(offset) === 1 ? 0.84 : 0.7;
          const targetOpacity = isCenter ? 1 : Math.abs(offset) === 1 ? 0.72 : 0.3;
          const zIndex = isCenter ? 30 : Math.abs(offset) === 1 ? 20 : 10;

          return (
            <motion.button
              key={proj.id}
              type="button"
              onClick={() => {
                if (isCenter) {
                  onSelectProject(proj);
                } else {
                  setActiveIndex(index);
                }
              }}
              aria-label={
                isCenter
                  ? `Inspect ${proj.name} details`
                  : `Focus ${proj.name} preview`
              }
              animate={
                prefersReducedMotion
                  ? {
                      opacity: isCenter ? 1 : 0,
                      scale: 1,
                    }
                  : {
                      x: targetX,
                      rotateY: targetRotateY,
                      scale: targetScale,
                      opacity: targetOpacity,
                    }
              }
              transition={{ type: 'spring', stiffness: 220, damping: 26 }}
              style={{ zIndex }}
              className={`absolute flex h-[348px] w-[200px] cursor-pointer flex-col justify-between overflow-hidden rounded-[1.85rem] border-2 p-3.5 text-left shadow-xl transition-colors ${
                isCenter
                  ? 'border-[#F0B31C] bg-white shadow-[#F0B31C]/15 dark:border-[#F0B31C] dark:bg-[#0B0B09]'
                  : 'border-black/15 bg-[#FAFAF7] dark:border-white/15 dark:bg-[#141410]'
              }`}
            >
              {/* Phone Notch & Status */}
              <div>
                <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-black/15 dark:bg-white/20" />
                <div className="rounded-xl bg-black p-3 text-white dark:bg-[#F0B31C] dark:text-black">
                  <p className="font-label text-[9px] font-bold tracking-widest text-[#F0B31C] uppercase dark:text-black/75">
                    {proj.ownershipLabel === 'Team / Collaborative Project'
                      ? 'Collaborative'
                      : 'Featured App'}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-bold leading-snug">
                    {screenInfo.header}
                  </p>
                  <p className="truncate text-[10px] opacity-85">
                    {screenInfo.subtitle}
                  </p>
                </div>

                {/* Verified Mobile Feature Cards */}
                <div className="mt-3 space-y-2">
                  {screenInfo.cards.map((c) => (
                    <div
                      key={c.k}
                      className="rounded-xl border border-black/10 bg-[#FAFAF7] p-2 dark:border-white/12 dark:bg-[#161611]"
                    >
                      <p className="font-label text-[8px] font-bold tracking-[0.16em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
                        {c.k}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] font-medium text-black dark:text-[#FAFAF7]">
                        {c.v}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-black/10 pt-2.5 font-label text-[10px] font-bold tracking-wider text-black/65 uppercase dark:border-white/10 dark:text-[#FAFAF7]/75">
                <span>{isCenter ? 'Open Preview' : 'Focus'}</span>
                <Maximize2 className="h-3 w-3 text-[#C8920A] dark:text-[#F0B31C]" />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Selector Pills */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {devices.map((proj, index) => {
          const active = index === activeIndex;
          return (
            <button
              key={proj.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 font-label text-[11px] font-bold tracking-wider uppercase transition-colors ${
                active
                  ? 'border-black bg-black text-[#F0B31C] dark:border-[#F0B31C] dark:bg-[#F0B31C] dark:text-black'
                  : 'border-black/12 bg-[#FAFAF7] text-black/65 hover:border-black/35 dark:border-white/12 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/65'
              }`}
            >
              {proj.name}
            </button>
          );
        })}

        {activeProject && (
          <button
            type="button"
            onClick={() => onSelectProject(activeProject)}
            className="ml-2 cursor-pointer font-label text-[11px] font-bold tracking-wider text-black uppercase underline decoration-[#F0B31C] decoration-2 underline-offset-4 transition-opacity hover:opacity-80 dark:text-[#F0B31C]"
          >
            Inspect {activeProject.name} &rarr;
          </button>
        )}
      </div>
    </div>
  );
}
