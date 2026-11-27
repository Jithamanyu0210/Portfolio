import { useMemo, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BadgeCheck,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  ShieldCheck,
} from 'lucide-react';
import { certificationsData } from '../../data/certifications';
import type { CertificationItem } from '../../types/portfolio';
import { SectionHeader } from '../layout/SectionHeader';
import { Modal } from '../ui/Modal';
import { MotionReveal } from '../ui/MotionReveal';

type CertFilter =
  | 'All'
  | 'Cloud'
  | 'Internship'
  | 'Programming'
  | 'AI & ML'
  | 'Web'
  | 'Communication';

const certFilters: CertFilter[] = [
  'All',
  'Cloud',
  'Internship',
  'Programming',
  'AI & ML',
  'Web',
  'Communication',
];

function CertificateEditorialCard({
  cert,
  indexNumber,
  wide = false,
  isSelected = false,
  onSelectSpotlight,
  onPreviewModal,
}: {
  cert: CertificationItem;
  indexNumber: number;
  wide?: boolean;
  isSelected?: boolean;
  onSelectSpotlight?: (cert: CertificationItem) => void;
  onPreviewModal: (cert: CertificationItem) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const prefersReducedMotion = useReducedMotion();

  const hasPdf = Boolean(cert.certificateImageUrl);
  const hasVerify = Boolean(cert.verificationUrl);
  const codeLabel = String(indexNumber).padStart(2, '0');

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ rx: -ny * 5, ry: nx * 6 });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="group relative h-full [perspective:950px]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-2xl border border-black/8 bg-[#F2F2EC] transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2 dark:border-white/8 dark:bg-[#10100C]"
      />

      <motion.article
        animate={
          prefersReducedMotion ? undefined : { rotateX: tilt.rx, rotateY: tilt.ry }
        }
        transition={{ type: 'spring', stiffness: 250, damping: 22 }}
        className={`relative flex h-full flex-col justify-between rounded-2xl border bg-white/95 p-5 transition-all dark:bg-[#161611]/95 sm:p-6 ${
          isSelected
            ? 'border-[#F0B31C] shadow-lg dark:border-[#F0B31C]'
            : 'border-black/10 hover:border-[#F0B31C]/70 hover:shadow-xl dark:border-white/10 dark:hover:border-[#F0B31C]/55'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 border-b border-black/8 pb-3 dark:border-white/10">
            <span className="font-label text-[10px] font-bold tracking-[0.22em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
              CREDENTIAL {codeLabel}
            </span>
            <span className="rounded-md border border-black/10 bg-[#FAFAF7] px-2 py-0.5 font-label text-[9px] font-bold tracking-wider text-black/60 uppercase dark:border-white/12 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/65">
              {cert.category}
            </span>
          </div>

          <div className={`mt-4 flex gap-3.5 ${wide ? 'items-start' : 'flex-col'}`}>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF6DD] text-black dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]">
              <BadgeCheck className="h-5 w-5" />
            </span>

            <div className="min-w-0 flex-1">
              <p className="font-label text-[10px] font-bold tracking-[0.14em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
                {cert.issuer}
              </p>
              <h3 className="mt-1 text-base font-bold leading-snug text-black dark:text-[#FAFAF7]">
                {cert.title}
              </h3>

              {(cert.note || cert.issuedDate) && (
                <p className="mt-1.5 text-xs text-black/65 dark:text-[#FAFAF7]/72">
                  {[cert.note, cert.issuedDate].filter(Boolean).join(' · ')}
                </p>
              )}

              {cert.credentialCode && (
                <p className="mt-1 font-mono text-[10px] text-black/50 dark:text-[#FAFAF7]/55">
                  ID: {cert.credentialCode}
                </p>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {cert.skillsCovered.slice(0, wide ? 5 : 3).map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-black/10 bg-[#FAFAF7] px-2 py-0.5 font-mono text-[10px] text-black/80 dark:border-white/12 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/85"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-black/8 pt-4 dark:border-white/10">
          {hasPdf ? (
            <>
              <button
                type="button"
                onClick={() => {
                  if (onSelectSpotlight) {
                    onSelectSpotlight(cert);
                  } else {
                    onPreviewModal(cert);
                  }
                }}
                className="inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-black px-3 font-label text-[10px] font-bold tracking-[0.14em] text-[#F0B31C] uppercase transition-colors hover:bg-[#1A1A1A] dark:bg-[#F0B31C] dark:text-black dark:hover:bg-[#E0A510]"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>{onSelectSpotlight ? 'Load Preview' : 'Preview PDF'}</span>
              </button>

              <button
                type="button"
                onClick={() => onPreviewModal(cert)}
                title="Open larger modal preview"
                className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-black/12 bg-[#FAFAF7] px-3 font-label text-[10px] font-bold tracking-[0.12em] text-black uppercase transition-colors hover:border-[#F0B31C] hover:bg-[#FEF6DD] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7] dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
              >
                <FileCheck2 className="h-3.5 w-3.5" />
                <span>Modal</span>
              </button>

              <a
                href={cert.certificateImageUrl}
                download={cert.downloadFileName ?? true}
                aria-label={`Download ${cert.title} PDF`}
                title="Download PDF"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-black/12 bg-[#FAFAF7] text-black transition-colors hover:border-[#F0B31C] hover:bg-[#FEF6DD] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7] dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
              >
                <Download className="h-3.5 w-3.5" />
              </a>
            </>
          ) : hasVerify ? (
            <a
              href={cert.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-black px-3 font-label text-[10px] font-bold tracking-[0.14em] text-[#F0B31C] uppercase transition-colors hover:bg-[#1A1A1A] dark:bg-[#F0B31C] dark:text-black dark:hover:bg-[#E0A510]"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>View Certificate</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : null}

          {hasPdf && hasVerify && (
            <a
              href={cert.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-lg border border-[#F0B31C]/60 bg-[#FEF6DD] px-3 font-label text-[10px] font-bold tracking-[0.14em] text-[#8A6205] uppercase transition-colors hover:bg-[#F0B31C] hover:text-black dark:border-[#F0B31C]/40 dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Verify Online</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </motion.article>
    </div>
  );
}

export function Certifications() {
  const [activeFilter, setActiveFilter] = useState<CertFilter>('All');
  const [spotlightCert, setSpotlightCert] = useState<CertificationItem>(
    certificationsData[0]
  );
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(
    null
  );
  const prefersReducedMotion = useReducedMotion();

  const filteredCerts = useMemo(() => {
    if (activeFilter === 'All') return certificationsData;
    return certificationsData.filter((c) => c.category === activeFilter);
  }, [activeFilter]);

  const featuredCerts = filteredCerts.filter((c) => c.featured);
  const courseworkCerts = filteredCerts.filter((c) => !c.featured);

  return (
    <section
      id="certifications"
      className="relative z-10 border-b border-black/10 py-16 dark:border-white/10 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <MotionReveal>
          <SectionHeader
            index="07"
            label="Certifications"
            title="Verified certificates & live document gallery."
            description="All uploaded PDF certificates and the Smart Interviews credential are integrated directly. Preview any PDF live in the stage below or open it in a modal or new tab."
          />
        </MotionReveal>

        {/* Live Interactive Certificate Preview Stage */}
        <MotionReveal delay={0.05}>
          <div className="mb-10 grid gap-6 rounded-3xl border border-black/10 bg-white/95 p-5 transition-shadow hover:shadow-xl dark:border-white/10 dark:bg-[#161611]/92 sm:p-7 lg:grid-cols-12">
            {/* Left: Quick Selector Index */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="font-label text-[10px] font-bold tracking-[0.24em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
                  LIVE DOCUMENT STAGE
                </p>
                <h3 className="mt-1.5 text-lg font-bold leading-snug text-black dark:text-[#FAFAF7]">
                  {spotlightCert.title}
                </h3>
                <p className="mt-0.5 font-label text-[11px] font-bold tracking-[0.14em] text-black/55 uppercase dark:text-[#F0B31C]">
                  {spotlightCert.issuer}
                </p>

                <div className="mt-4 max-h-[260px] space-y-1.5 overflow-y-auto pr-1">
                  {certificationsData
                    .filter((c) => Boolean(c.certificateImageUrl))
                    .map((cert, idx) => {
                      const active = spotlightCert.id === cert.id;
                      return (
                        <button
                          key={cert.id}
                          type="button"
                          onClick={() => setSpotlightCert(cert)}
                          className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                            active
                              ? 'border-[#F0B31C] bg-[#FEF6DD] font-semibold text-black dark:border-[#F0B31C] dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]'
                              : 'border-black/10 bg-[#FAFAF7] text-black/70 hover:border-black/30 dark:border-white/10 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/75'
                          }`}
                        >
                          <span className="truncate">
                            <span className="mr-2 font-mono text-[10px] opacity-70">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            {cert.title}
                          </span>
                          <span className="shrink-0 font-label text-[10px] font-bold opacity-75">
                            PDF
                          </span>
                        </button>
                      );
                    })}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-black/10 pt-4 dark:border-white/10">
                {spotlightCert.certificateImageUrl && (
                  <>
                    <a
                      href={spotlightCert.certificateImageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-black px-3.5 font-label text-[10px] font-bold tracking-[0.14em] text-[#F0B31C] uppercase transition-colors hover:bg-[#1A1A1A] dark:bg-[#F0B31C] dark:text-black dark:hover:bg-[#E0A510]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>View Original PDF</span>
                    </a>
                    <a
                      href={spotlightCert.certificateImageUrl}
                      download={spotlightCert.downloadFileName ?? true}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-black/12 bg-[#FAFAF7] px-3.5 font-label text-[10px] font-bold tracking-[0.14em] text-black uppercase transition-colors hover:border-[#F0B31C] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download</span>
                    </a>
                  </>
                )}
                {spotlightCert.verificationUrl && (
                  <a
                    href={spotlightCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#F0B31C]/60 bg-[#FEF6DD] px-3.5 font-label text-[10px] font-bold tracking-[0.14em] text-[#8A6205] uppercase dark:border-[#F0B31C]/40 dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Verify</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right: Live Embedded PDF Document Preview */}
            <div className="overflow-hidden rounded-2xl border border-black/12 bg-[#F2F2EC] dark:border-white/12 dark:bg-[#0B0B09] lg:col-span-7">
              {spotlightCert.certificateImageUrl && (
                <iframe
                  key={spotlightCert.id}
                  src={`${spotlightCert.certificateImageUrl}#toolbar=0&navpanes=0&view=FitH`}
                  title={`${spotlightCert.title} inline PDF preview`}
                  loading="lazy"
                  className="h-[340px] w-full sm:h-[390px]"
                />
              )}
            </div>
          </div>
        </MotionReveal>

        {/* Filter Bar */}
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Filter certifications"
            className="flex flex-wrap gap-2"
          >
            {certFilters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`relative cursor-pointer rounded-lg border px-3 py-1.5 font-label text-[11px] font-bold tracking-[0.14em] uppercase transition-colors ${
                    active
                      ? 'border-black text-[#F0B31C] dark:border-[#F0B31C] dark:text-black'
                      : 'border-black/12 bg-white text-black/65 hover:border-black/35 hover:text-black dark:border-white/12 dark:bg-[#161611] dark:text-[#FAFAF7]/65 dark:hover:border-[#F0B31C]/50 dark:hover:text-[#FAFAF7]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="certFilterActive"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 30 }
                      }
                      className="absolute inset-0 z-0 rounded-lg bg-black dark:bg-[#F0B31C]"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>

          <span className="font-label text-[11px] font-bold tracking-[0.16em] text-black/50 uppercase dark:text-[#FAFAF7]/55">
            {filteredCerts.length} verified credentials
          </span>
        </div>

        {/* Band 1: Featured Internship & Cloud Spotlight */}
        {featuredCerts.length > 0 && (
          <div className="mb-10">
            <p className="mb-4 font-label text-[10px] font-bold tracking-[0.24em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
              01 &middot; Cloud &amp; Internship Credentials
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {featuredCerts.map((cert, idx) => (
                  <motion.div
                    key={cert.id}
                    layout={!prefersReducedMotion}
                    initial={
                      prefersReducedMotion ? undefined : { opacity: 0, y: 12 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, scale: 0.97 }
                    }
                    transition={{ duration: 0.28, delay: idx * 0.03 }}
                  >
                    <CertificateEditorialCard
                      cert={cert}
                      indexNumber={idx + 1}
                      wide
                      isSelected={spotlightCert.id === cert.id}
                      onSelectSpotlight={(c) => setSpotlightCert(c)}
                      onPreviewModal={(c) => setPreviewCert(c)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Band 2: Coursework & Programming Credentials */}
        {courseworkCerts.length > 0 && (
          <div>
            <p className="mb-4 font-label text-[10px] font-bold tracking-[0.24em] text-[#C8920A] uppercase dark:text-[#F0B31C]">
              02 &middot; Technical &amp; Academic Certifications
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {courseworkCerts.map((cert, idx) => (
                  <motion.div
                    key={cert.id}
                    layout={!prefersReducedMotion}
                    initial={
                      prefersReducedMotion ? undefined : { opacity: 0, y: 12 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, scale: 0.97 }
                    }
                    transition={{ duration: 0.28, delay: idx * 0.03 }}
                  >
                    <CertificateEditorialCard
                      cert={cert}
                      indexNumber={featuredCerts.length + idx + 1}
                      isSelected={spotlightCert.id === cert.id}
                      onSelectSpotlight={
                        cert.certificateImageUrl
                          ? (c) => setSpotlightCert(c)
                          : undefined
                      }
                      onPreviewModal={(c) => setPreviewCert(c)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>

      {/* Larger PDF Preview Modal */}
      <Modal
        open={previewCert !== null}
        onClose={() => setPreviewCert(null)}
        title={previewCert?.title ?? ''}
        subtitle={previewCert?.issuer}
      >
        {previewCert && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {previewCert.note && (
                <span className="rounded-lg border border-[#F0B31C]/60 bg-[#FEF6DD] px-3 py-1 font-mono text-xs font-medium text-[#8A6205] dark:border-[#F0B31C]/40 dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]">
                  {previewCert.note}
                </span>
              )}
              {previewCert.issuedDate && (
                <span className="rounded-lg border border-black/10 bg-[#FAFAF7] px-3 py-1 font-mono text-xs text-black/70 dark:border-white/12 dark:bg-[#0B0B09] dark:text-[#FAFAF7]/80">
                  {previewCert.issuedDate}
                </span>
              )}
            </div>

            {previewCert.certificateImageUrl && (
              <div className="overflow-hidden rounded-xl border border-black/10 bg-[#F2F2EC] dark:border-white/12 dark:bg-[#0B0B09]">
                <iframe
                  src={`${previewCert.certificateImageUrl}#view=FitH`}
                  title={`${previewCert.title} PDF preview`}
                  className="h-[440px] w-full"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 border-t border-black/10 pt-4 dark:border-white/10">
              {previewCert.certificateImageUrl && (
                <>
                  <a
                    href={previewCert.certificateImageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-black px-4 font-label text-[11px] font-bold tracking-[0.14em] text-[#F0B31C] uppercase transition-colors hover:bg-[#1A1A1A] dark:bg-[#F0B31C] dark:text-black dark:hover:bg-[#E0A510]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open Original PDF</span>
                  </a>
                  <a
                    href={previewCert.certificateImageUrl}
                    download={previewCert.downloadFileName ?? true}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-black/12 bg-[#FAFAF7] px-4 font-label text-[11px] font-bold tracking-[0.14em] text-black uppercase transition-colors hover:border-[#F0B31C] dark:border-white/15 dark:bg-[#0B0B09] dark:text-[#FAFAF7]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download PDF</span>
                  </a>
                </>
              )}

              {previewCert.verificationUrl && (
                <a
                  href={previewCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#F0B31C]/60 bg-[#FEF6DD] px-4 font-label text-[11px] font-bold tracking-[0.14em] text-[#8A6205] uppercase transition-colors hover:bg-[#F0B31C] hover:text-black dark:border-[#F0B31C]/40 dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Verify Online</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
