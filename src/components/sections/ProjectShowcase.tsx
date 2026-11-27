import { motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  Calculator,
  CheckCircle2,
  Eye,
  ExternalLink,
  Github,
  Globe,
  MapPin,
  Radar,
  ScanSearch,
  Sprout,
  Users,
} from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { SpotlightCard } from '../ui/SpotlightCard';

interface ProjectShowcaseProps {
  project: ProjectItem;
  index: number;
  onViewDetails: (project: ProjectItem) => void;
}

const urlByVariant: Record<ProjectItem['previewVariant'], string> = {
  creditlens: 'credit-lens-orcin.vercel.app',
  fooddelivery: 'food-delivery-time-seven.vercel.app',
  placementiq: 'github.com/tramsai09-tech/PlacementIQ',
  farmflow: 'github.com/Jithamanyu0210/FarmFlow',
  truthlens: 'github.com/Jithamanyu0210/truthlens-ai',
};

function DomainScreen({ project }: { project: ProjectItem }) {
  const prefersReducedMotion = useReducedMotion();

  if (project.imageUrl) {
    return (
      <img
        src={project.imageUrl}
        alt={`${project.name} screenshot`}
        loading="lazy"
        className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  switch (project.previewVariant) {
    case 'creditlens':
      return (
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-label text-[10px] font-bold tracking-[0.14em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
              <Calculator className="h-3.5 w-3.5" />
              <span>LOAN AFFORDABILITY &amp; EMI ENGINE</span>
            </span>
            <span className="rounded bg-[#FEF6DD] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#8A6205] dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]">
              Representative UI
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-black/10 bg-[#FAFAF7] p-3 dark:border-white/10 dark:bg-[#161611]">
              <p className="font-label text-[9px] font-bold tracking-wider text-black/50 uppercase dark:text-[#FAFAF7]/55">
                CASHFLOW
              </p>
              <p className="mt-1 text-xs font-semibold text-black dark:text-[#FAFAF7]">
                DTI Solvency
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                <div className="h-full w-3/4 rounded-full bg-[#F0B31C]" />
              </div>
            </div>

            <div className="rounded-xl border border-black bg-black p-3 text-white dark:border-[#F0B31C]/45 dark:bg-[#141410]">
              <p className="font-label text-[9px] font-bold tracking-wider text-[#F0B31C] uppercase">
                AMORTIZATION
              </p>
              <p className="mt-1 text-xs font-semibold text-white">
                EMI &amp; Prepay
              </p>
              <div className="mt-2 flex items-end gap-1">
                <span className="h-2.5 w-2 rounded-xs bg-[#F0B31C]" />
                <span className="h-4 w-2 rounded-xs bg-[#C8920A]" />
                <span className="h-3 w-2 rounded-xs bg-[#F0B31C]/75" />
                <span className="h-5 w-2 rounded-xs bg-[#F0B31C]" />
              </div>
            </div>

            <div className="rounded-xl border border-black/10 bg-[#FAFAF7] p-3 dark:border-white/10 dark:bg-[#161611]">
              <p className="font-label text-[9px] font-bold tracking-wider text-[#C8920A] uppercase dark:text-[#F0B31C]">
                GEMINI AI
              </p>
              <p className="mt-1 text-xs font-semibold text-black dark:text-[#FAFAF7]">
                Risk Advisor
              </p>
              <p className="mt-1.5 font-mono text-[10px] text-black/55 dark:text-[#FAFAF7]/60">
                Scenario insights
              </p>
            </div>
          </div>
        </div>
      );

    case 'fooddelivery':
      return (
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-label text-[10px] font-bold tracking-[0.14em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
              <MapPin className="h-3.5 w-3.5" />
              <span>ROUTE &amp; ETA ML PIPELINE</span>
            </span>
            <span className="rounded bg-[#FEF6DD] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#8A6205] dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]">
              45,584 Zomato Records
            </span>
          </div>

          <div className="rounded-xl border border-black/10 bg-[#FAFAF7] p-3 dark:border-white/10 dark:bg-[#161611]">
            <div className="flex items-center justify-between font-mono text-[10px] text-black/65 dark:text-[#FAFAF7]/75">
              <span>Restaurant</span>
              <span>Traffic · Weather · Distance</span>
              <span>ETA (min)</span>
            </div>
            <div className="relative mt-2 h-2 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
              <motion.div
                animate={
                  prefersReducedMotion ? undefined : { x: ['-40%', '120%'] }
                }
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-1/3 rounded-full bg-[#F0B31C]"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-black bg-black p-2.5 text-center">
              <p className="font-label text-[9px] font-bold tracking-wider text-white/60 uppercase">
                R² SCORE
              </p>
              <p className="iqoo-stat-num text-sm font-bold">80.55%</p>
            </div>
            <div className="rounded-lg border border-black/10 bg-[#FAFAF7] p-2.5 text-center dark:border-white/10 dark:bg-[#161611]">
              <p className="font-label text-[9px] font-bold tracking-wider text-black/50 uppercase dark:text-[#FAFAF7]/55">
                RMSE
              </p>
              <p className="font-mono text-xs font-bold text-black dark:text-[#FAFAF7]">
                4.14 min
              </p>
            </div>
            <div className="rounded-lg border border-black/10 bg-[#FAFAF7] p-2.5 text-center dark:border-white/10 dark:bg-[#161611]">
              <p className="font-label text-[9px] font-bold tracking-wider text-black/50 uppercase dark:text-[#FAFAF7]/55">
                MAE
              </p>
              <p className="font-mono text-xs font-bold text-black dark:text-[#FAFAF7]">
                3.30 min
              </p>
            </div>
          </div>
        </div>
      );

    case 'placementiq':
      return (
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-label text-[10px] font-bold tracking-[0.14em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
              <Radar className="h-3.5 w-3.5" />
              <span>SKILL-GAP &amp; PLACEMENT READINESS</span>
            </span>
            <span className="rounded bg-[#FEF6DD] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#8A6205] dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]">
              Turborepo Monorepo
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-black/10 bg-[#FAFAF7] p-3 dark:border-white/10 dark:bg-[#161611]">
              <p className="font-label text-[9px] font-bold tracking-wider text-black/50 uppercase dark:text-[#FAFAF7]/55">
                WEB CLIENT
              </p>
              <p className="mt-1 text-xs font-semibold text-black dark:text-[#FAFAF7]">
                Next.js 14 + TS
              </p>
              <p className="mt-1 text-[10px] text-black/60 dark:text-[#FAFAF7]/60">
                Dashboard &amp; Onboarding
              </p>
            </div>
            <div className="rounded-xl border border-black bg-black p-3 text-white dark:border-[#F0B31C]/45 dark:bg-[#141410]">
              <p className="font-label text-[9px] font-bold tracking-wider text-[#F0B31C] uppercase">
                API &amp; QUEUES
              </p>
              <p className="mt-1 text-xs font-semibold text-white">
                Prisma · Postgres · Redis
              </p>
              <p className="mt-1 text-[10px] text-white/65">
                Resume, Jobs &amp; GitHub Routes
              </p>
            </div>
          </div>
        </div>
      );

    case 'farmflow':
      return (
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-label text-[10px] font-bold tracking-[0.14em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
              <Sprout className="h-3.5 w-3.5" />
              <span>AGRI MARKET &amp; BUYER NETWORK</span>
            </span>
            <span className="rounded bg-[#FEF6DD] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#8A6205] dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]">
              Flutter + FastAPI
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-black/10 bg-[#FAFAF7] p-2.5 dark:border-white/10 dark:bg-[#161611]">
              <p className="font-label text-[9px] font-bold tracking-wider text-black/50 uppercase dark:text-[#FAFAF7]/55">
                MOBILE
              </p>
              <p className="mt-1 text-[11px] font-semibold text-black dark:text-[#FAFAF7]">
                Dart / Flutter
              </p>
            </div>
            <div className="rounded-xl border border-black bg-black p-2.5 text-white dark:border-[#F0B31C]/45 dark:bg-[#141410]">
              <p className="font-label text-[9px] font-bold tracking-wider text-[#F0B31C] uppercase">
                MARKET DATA
              </p>
              <p className="mt-1 text-[11px] font-semibold text-white">
                AGMARKNET
              </p>
            </div>
            <div className="rounded-xl border border-black/10 bg-[#FAFAF7] p-2.5 dark:border-white/10 dark:bg-[#161611]">
              <p className="font-label text-[9px] font-bold tracking-wider text-[#C8920A] uppercase dark:text-[#F0B31C]">
                ML SERVICE
              </p>
              <p className="mt-1 text-[11px] font-semibold text-black dark:text-[#FAFAF7]">
                CatBoost API
              </p>
            </div>
          </div>
        </div>
      );

    case 'truthlens':
      return (
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-label text-[10px] font-bold tracking-[0.14em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
              <ScanSearch className="h-3.5 w-3.5" />
              <span>REAL-TIME VERIFICATION PIPELINE</span>
            </span>
            <span className="rounded bg-[#FEF6DD] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#8A6205] dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]">
              Backend Active
            </span>
          </div>

          <div className="rounded-xl border border-black/10 bg-[#FAFAF7] p-3 dark:border-white/10 dark:bg-[#161611]">
            <div className="flex items-center justify-between text-[11px] font-medium text-black dark:text-[#FAFAF7]">
              <span className="inline-flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-[#C8920A] dark:text-[#F0B31C]" />
                <span>Claim Ingestion &rarr; RoBERTa &rarr; FAISS</span>
              </span>
              <span className="font-mono text-[10px] font-semibold text-[#C8920A] dark:text-[#F0B31C]">
                WebSockets
              </span>
            </div>
          </div>
        </div>
      );
  }
}

export function ProjectShowcase({
  project,
  index,
  onViewDetails,
}: ProjectShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const isReversed = index % 2 === 1;

  return (
    <SpotlightCard hoverLift={-3} className="overflow-hidden">
      <div className="grid items-stretch lg:grid-cols-12">
        {/* Animated Web Screen Preview */}
        <div
          className={`relative flex flex-col justify-center border-b border-black/10 bg-[#F2F2EC] p-5 dark:border-white/10 dark:bg-[#10100C] lg:col-span-6 lg:border-b-0 ${
            isReversed
              ? 'lg:order-2 lg:border-l'
              : 'lg:border-r'
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#F0B31C]/14 blur-3xl"
          />

          <motion.div
            initial={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, x: isReversed ? 20 : -20, y: 10 }
            }
            whileInView={
              prefersReducedMotion ? undefined : { opacity: 1, x: 0, y: 0 }
            }
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-2xl border border-black/12 bg-white shadow-md transition-transform duration-300 group-hover:scale-[1.015] dark:border-white/12 dark:bg-[#0B0B09]"
          >
            {/* Browser Bar */}
            <div className="flex items-center justify-between gap-2 border-b border-black/10 bg-[#FAFAF7] px-3.5 py-2.5 dark:border-white/10 dark:bg-[#161611]">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-black/20 dark:bg-white/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-black/20 dark:bg-white/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F0B31C]" />
              </div>
              <div className="flex min-w-0 items-center gap-1.5 rounded-md border border-black/10 bg-white px-3 py-0.5 font-mono text-[10px] text-black/60 dark:border-white/12 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/75">
                <Globe className="h-2.5 w-2.5 shrink-0 text-[#C8920A] dark:text-[#F0B31C]" />
                <span className="truncate">{urlByVariant[project.previewVariant]}</span>
              </div>
              <span className="font-label text-[10px] font-bold text-black/45 dark:text-[#FAFAF7]/45">
                0{index + 1}
              </span>
            </div>

            <DomainScreen project={project} />
          </motion.div>
        </div>

        {/* Project Editorial Info */}
        <div
          className={`flex flex-col justify-between p-6 sm:p-7 lg:col-span-6 ${
            isReversed ? 'lg:order-1' : ''
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-label text-[10px] font-bold tracking-[0.24em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
                  PROJECT 0{index + 1}
                </span>
                {project.ownershipLabel === 'Team / Collaborative Project' && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-black/10 bg-[#FAFAF7] px-2 py-0.5 font-label text-[10px] font-bold tracking-wider text-black/70 uppercase dark:border-white/12 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/80">
                    <Users className="h-3 w-3 text-[#C8920A] dark:text-[#F0B31C]" />
                    <span>Collaborative</span>
                  </span>
                )}
              </div>

              <span
                className={`rounded-md border px-2.5 py-0.5 font-label text-[10px] font-bold tracking-[0.14em] uppercase ${
                  project.status === 'Live'
                    ? 'border-[#F0B31C] bg-[#FEF6DD] text-[#8A6205] dark:border-[#F0B31C]/50 dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]'
                    : project.status === 'Backend / In Development'
                      ? 'border-black/20 bg-black/5 text-black dark:border-white/20 dark:bg-white/10 dark:text-[#FAFAF7]'
                      : 'border-black/10 bg-[#FAFAF7] text-black/65 dark:border-white/12 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/75'
                }`}
              >
                {project.status === 'Live' ? 'Live Deployed' : project.status}
              </span>
            </div>

            <h3 className="font-display mt-2.5 text-2xl leading-[1.08] tracking-[0.02em] text-black uppercase dark:text-[#FAFAF7] sm:text-3xl">
              {project.name}
            </h3>
            <p className="mt-0.5 font-label text-xs font-bold tracking-[0.14em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
              {project.tagline}
            </p>

            <p className="mt-3.5 text-sm leading-relaxed text-black/70 dark:text-[#FAFAF7]/78">
              {project.shortDescription}
            </p>

            <ul className="mt-4 space-y-1.5">
              {project.keyFeatures.slice(0, 3).map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-xs leading-relaxed text-black/65 dark:text-[#FAFAF7]/75 sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8920A] dark:text-[#F0B31C]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-black/10 pt-5 dark:border-white/10">
            <ul className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-black/10 bg-[#FAFAF7] px-2.5 py-1 font-mono text-[11px] text-black/80 dark:border-white/12 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/85"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <motion.button
                type="button"
                onClick={() => onViewDetails(project)}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[#F0B31C] bg-[#FEF6DD] px-4 font-label text-[11px] font-bold tracking-[0.14em] text-[#8A6205] uppercase transition-colors hover:bg-[#F0B31C] hover:text-black dark:border-[#F0B31C]/50 dark:bg-[#F0B31C]/15 dark:text-[#F0B31C] dark:hover:bg-[#F0B31C] dark:hover:text-black"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>View Details</span>
              </motion.button>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-black/12 bg-white px-4 font-label text-[11px] font-bold tracking-[0.14em] text-black/80 uppercase transition-colors hover:border-black hover:text-black dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/85 dark:hover:border-[#F0B31C]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-black px-4 font-label text-[11px] font-bold tracking-[0.14em] text-[#F0B31C] uppercase transition-colors hover:bg-[#1A1A1A] dark:bg-[#F0B31C] dark:text-black dark:hover:bg-[#E0A510]"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
