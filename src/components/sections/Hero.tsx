import {
  ArrowRight,
  ChevronDown,
  Code2,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { profileData } from '../../data/profile';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-5.5rem)] flex-col justify-between overflow-hidden border-b border-black/10 dark:border-white/10"
    >
      {/* Subtle Horizontal Readability Scrim over Shared 3D Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FAFAF7]/90 via-[#FAFAF7]/65 to-transparent dark:from-[#0B0B09]/92 dark:via-[#0B0B09]/60 dark:to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-12 lg:px-8 lg:py-16">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Playbook Opening */}
          <div className="lg:col-span-7">
            <motion.div {...fadeUp(0)} className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-1.5 font-label text-[10px] font-bold tracking-[0.2em] text-black uppercase dark:border-white/12 dark:bg-[#161611] dark:text-[#FAFAF7]">
                <GraduationCap className="h-3.5 w-3.5 text-[#C8920A] dark:text-[#F0B31C]" />
                <span>
                  {profileData.education.shortName} &middot; B.TECH CSE &apos;
                  {profileData.education.expectedGraduation.slice(-2)}
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#F0B31C]/70 bg-[#FEF6DD] px-3 py-1.5 font-label text-[10px] font-bold tracking-[0.2em] text-[#8A6205] uppercase dark:border-[#F0B31C]/45 dark:bg-[#F0B31C]/15 dark:text-[#F0B31C]">
                <Sparkles className="h-3 w-3" />
                <span>CGPA {profileData.education.cgpa}</span>
              </span>
            </motion.div>

            <motion.p
              {...fadeUp(0.06)}
              className="mt-7 font-label text-[10px] font-bold tracking-[0.24em] text-black/55 uppercase dark:text-[#F0B31C]"
            >
              SECTION 00 &middot; SOFTWARE ENGINEERING PORTFOLIO
            </motion.p>

            <motion.h1
              {...fadeUp(0.12)}
              className="font-display mt-3 text-[2.75rem] leading-[1.06] tracking-[0.01em] text-black uppercase dark:text-[#FAFAF7] sm:text-6xl lg:text-[4.5rem]"
            >
              SIRIPURAPU{' '}
              <span className="editorial-highlight mt-1.5 sm:mt-1">
                JITHAMANYU.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.18)}
              className="mt-5 font-label text-sm font-bold tracking-[0.2em] text-[#C8920A] uppercase dark:text-[#F0B31C] sm:text-base"
            >
              {profileData.title}
            </motion.p>

            <motion.div
              {...fadeUp(0.24)}
              className="mt-4 max-w-2xl space-y-3 text-base leading-relaxed text-black/75 dark:text-[#FAFAF7]/80 lg:text-[1.0625rem]"
            >
              <p className="font-medium text-black dark:text-[#FAFAF7]">
                {profileData.subtitle}
              </p>
              <p>{profileData.heroIntro}</p>
            </motion.div>

            {/* Existing Primary CTA Buttons (unchanged actions & labels) */}
            <motion.div
              {...fadeUp(0.3)}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <motion.a
                href="#projects"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-black px-5 font-label text-xs font-bold tracking-[0.14em] text-[#F0B31C] uppercase shadow-sm transition-colors hover:bg-[#1A1A1A] dark:bg-[#F0B31C] dark:text-black dark:hover:bg-[#E0A510]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </motion.a>

              <motion.a
                href={profileData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-black/15 bg-white px-5 font-label text-xs font-bold tracking-[0.14em] text-black uppercase transition-colors hover:border-[#F0B31C] hover:bg-[#FEF6DD] dark:border-white/15 dark:bg-[#161611] dark:text-[#FAFAF7] dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
              >
                <FileText className="h-4 w-4 text-[#C8920A] dark:text-[#F0B31C]" />
                <span>View Resume</span>
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-black/12 bg-transparent px-4 font-label text-xs font-bold tracking-[0.14em] text-black/75 uppercase transition-colors hover:border-black/35 hover:text-black dark:border-white/15 dark:text-[#FAFAF7]/80 dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </motion.a>
            </motion.div>

            {/* Direct Social Links */}
            <motion.div
              {...fadeUp(0.36)}
              className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-black/10 pt-5 dark:border-white/10"
            >
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-black/80 transition-colors hover:border-[#F0B31C] hover:text-black dark:border-white/12 dark:bg-[#161611] dark:text-[#FAFAF7]/85 dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
              >
                <Github className="h-3.5 w-3.5 text-[#C8920A] dark:text-[#F0B31C]" />
                <span>github.com/{profileData.githubHandle}</span>
              </a>

              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-black/80 transition-colors hover:border-[#F0B31C] hover:text-black dark:border-white/12 dark:bg-[#161611] dark:text-[#FAFAF7]/85 dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#C8920A] dark:text-[#F0B31C]" />
                <span>{profileData.linkedinHandle}</span>
              </a>

              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-black/80 transition-colors hover:border-[#F0B31C] hover:text-black dark:border-white/12 dark:bg-[#161611] dark:text-[#FAFAF7]/85 dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
              >
                <Mail className="h-3.5 w-3.5 text-[#C8920A] dark:text-[#F0B31C]" />
                <span>{profileData.email}</span>
              </a>
            </motion.div>
          </div>

          {/* Right High-Contrast Contrast Summary Card (echoing iQOO's HOW WE SCORE black card) */}
          <motion.div {...fadeUp(0.24)} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-black bg-black p-7 text-white shadow-xl dark:border-[#F0B31C]/35 dark:bg-[#141410]">
              <div className="flex items-center justify-between border-b border-white/12 pb-4">
                <div className="flex items-center gap-2.5">
                  <Terminal className="h-4 w-4 text-[#F0B31C]" />
                  <span className="font-display text-xl tracking-[0.025em] text-white uppercase">
                    ENGINEER PROFILE.
                  </span>
                </div>
                <span className="rounded-md border border-[#F0B31C]/45 bg-[#F0B31C]/15 px-2.5 py-0.5 font-label text-[10px] font-bold tracking-[0.2em] text-[#F0B31C] uppercase">
                  B.TECH &apos;28
                </span>
              </div>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3.5">
                  <dt className="font-label text-[10px] font-bold tracking-[0.22em] text-white/55 uppercase">
                    INSTITUTION
                  </dt>
                  <dd className="text-right font-medium text-white">
                    {profileData.education.shortName}
                    <span className="block text-xs font-normal text-white/60">
                      Computer Science &amp; Engineering
                    </span>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3.5">
                  <dt className="font-label text-[10px] font-bold tracking-[0.22em] text-white/55 uppercase">
                    ACADEMIC CGPA
                  </dt>
                  <dd className="iqoo-stat-num text-2xl font-bold">
                    {profileData.education.cgpa}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3.5">
                  <dt className="font-label text-[10px] font-bold tracking-[0.22em] text-white/55 uppercase">
                    INTERNSHIPS
                  </dt>
                  <dd className="text-right text-xs leading-relaxed text-white/90">
                    Future Interns &middot; AWS Academy
                    <span className="block text-white/60">
                      Prompt Engineering &amp; Cloud
                    </span>
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-4 pt-1">
                  <div className="flex items-center gap-2 font-label text-[10px] font-bold tracking-[0.22em] text-white/55 uppercase">
                    <Code2 className="h-3.5 w-3.5 text-[#F0B31C]" />
                    <span>PROFILES</span>
                  </div>
                  <a
                    href="#coding-profiles"
                    className="inline-flex items-center gap-1.5 font-label text-[11px] font-bold tracking-[0.16em] text-[#F0B31C] uppercase underline decoration-[#F0B31C] decoration-2 underline-offset-4 transition-opacity hover:opacity-85"
                  >
                    <span>Explore 4 Platforms</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 flex justify-center pb-5">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="group inline-flex flex-col items-center gap-1 font-label text-[10px] font-bold tracking-[0.26em] text-black/50 uppercase transition-colors hover:text-[#C8920A] dark:text-[#FAFAF7]/50 dark:hover:text-[#F0B31C]"
        >
          <span>Scroll</span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </a>
      </div>
    </section>
  );
}
