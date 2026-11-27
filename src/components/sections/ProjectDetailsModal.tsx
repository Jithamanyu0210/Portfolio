import {
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Server,
  Target,
  Users,
} from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { Modal } from '../ui/Modal';

interface ProjectDetailsModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailsModal({
  project,
  onClose,
}: ProjectDetailsModalProps) {
  return (
    <Modal
      open={project !== null}
      onClose={onClose}
      title={project?.name ?? ''}
      subtitle={project?.tagline}
    >
      {project && (
        <div className="space-y-5">
          {project.imageUrl && (
            <div className="overflow-hidden rounded-xl border border-black/10 dark:border-white/12">
              <img
                src={project.imageUrl}
                alt={`${project.name} screenshot`}
                className="h-52 w-full object-cover"
              />
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-[#FAFAF7] px-2.5 py-1 font-mono text-xs text-black/80 dark:border-white/12 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/85">
              <Users className="h-3.5 w-3.5 text-[#C8920A] dark:text-[#F0B31C]" />
              <span>{project.ownershipLabel}</span>
            </span>
            <span className="rounded-lg border border-[#F0B31C]/60 bg-[#FEF6DD] px-2.5 py-1 font-mono text-xs font-semibold text-[#8A6205] dark:border-[#F0B31C]/45 dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]">
              {project.status}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-black/75 dark:text-[#FAFAF7]/80">
            {project.shortDescription}
          </p>

          <p className="rounded-xl border border-black/10 bg-[#FAFAF7] px-4 py-3 text-xs leading-relaxed text-black/70 dark:border-white/12 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/75">
            <strong className="font-semibold text-black dark:text-[#FAFAF7]">
              Contribution Note:{' '}
            </strong>
            {project.contributionNote}
          </p>

          {project.evaluationMetrics && (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {project.evaluationMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-black bg-black p-3 text-white dark:border-[#F0B31C]/40 dark:bg-[#0B0B09]"
                >
                  <p className="font-label text-[9px] font-bold tracking-[0.18em] text-white/60 uppercase">
                    {metric.label}
                  </p>
                  <p className="iqoo-stat-num mt-1 text-base font-bold">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-black/10 bg-[#FAFAF7] p-4 dark:border-white/12 dark:bg-[#0B0B09]">
              <p className="font-label text-[10px] font-bold tracking-[0.2em] text-black/55 uppercase dark:text-[#FAFAF7]/60">
                Problem Statement
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-black/75 dark:text-[#FAFAF7]/80 sm:text-sm">
                {project.problemSolved}
              </p>
            </div>

            <div className="rounded-xl border border-black/10 bg-[#FAFAF7] p-4 dark:border-white/12 dark:bg-[#0B0B09]">
              <div className="flex items-center gap-1.5 font-label text-[10px] font-bold tracking-[0.2em] text-black/55 uppercase dark:text-[#FAFAF7]/60">
                <Target className="h-3.5 w-3.5 text-[#C8920A] dark:text-[#F0B31C]" />
                <span>Objective</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-black/75 dark:text-[#FAFAF7]/80 sm:text-sm">
                {project.objective}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-black/10 bg-[#FAFAF7] p-4 dark:border-white/12 dark:bg-[#0B0B09]">
            <div className="flex items-center gap-2 font-label text-[10px] font-bold tracking-[0.2em] text-black/55 uppercase dark:text-[#FAFAF7]/60">
              <Layers className="h-3.5 w-3.5 text-[#C8920A] dark:text-[#F0B31C]" />
              <span>Architecture Overview</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-black/75 dark:text-[#FAFAF7]/80">
              {project.architectureSummary}
            </p>
          </div>

          <div>
            <p className="mb-2.5 font-label text-[10px] font-bold tracking-[0.2em] text-black/55 uppercase dark:text-[#FAFAF7]/60">
              Verified Features
            </p>
            <ul className="space-y-2">
              {project.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-black/75 dark:text-[#FAFAF7]/80"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8920A] dark:text-[#F0B31C]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-2 font-label text-[10px] font-bold tracking-[0.2em] text-black/55 uppercase dark:text-[#FAFAF7]/60">
              Technology Stack
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-black/10 bg-[#FAFAF7] px-2.5 py-1 font-mono text-xs text-black/80 dark:border-white/12 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/85"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-black/10 pt-4 dark:border-white/10">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-black/12 bg-[#FAFAF7] px-4 font-label text-[11px] font-bold tracking-[0.14em] text-black uppercase transition-colors hover:border-[#F0B31C] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub Repository</span>
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-black px-4 font-label text-[11px] font-bold tracking-[0.14em] text-[#F0B31C] uppercase transition-colors hover:bg-[#1A1A1A] dark:bg-[#F0B31C] dark:text-black dark:hover:bg-[#E0A510]"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}

            {project.backendUrl && (
              <a
                href={project.backendUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-black/12 bg-white px-4 font-label text-[11px] font-bold tracking-[0.14em] text-black/80 uppercase transition-colors hover:border-[#F0B31C] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7]"
              >
                <Server className="h-3.5 w-3.5 text-[#C8920A] dark:text-[#F0B31C]" />
                <span>Render Deployment</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
