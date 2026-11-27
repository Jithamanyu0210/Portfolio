import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navItems, profileData } from '../../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/[0.07] bg-[#FAFAF7] dark:border-white/10 dark:bg-[#0B0B09]">
      <div className="mx-auto max-w-6xl px-5 py-8 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-label text-[10px] font-bold tracking-[0.22em] text-black/45 uppercase dark:text-[#FAFAF7]/50">
              {profileData.fullName} &middot; {profileData.education.shortName} &middot; CLASS OF{' '}
              {profileData.education.expectedGraduation}
            </p>
            <p className="mt-1 text-xs text-black/60 dark:text-[#FAFAF7]/65">
              {profileData.education.degree} &middot; CGPA {profileData.education.cgpa}
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="font-label text-[10px] font-bold tracking-[0.2em] text-black/45 uppercase transition-colors hover:text-black dark:text-[#FAFAF7]/50 dark:hover:text-[#F0B31C]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/12 bg-white text-black/65 transition-colors hover:border-[#F0B31C] hover:text-black dark:border-white/15 dark:bg-[#161611] dark:text-[#FAFAF7]/75 dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/12 bg-white text-black/65 transition-colors hover:border-[#F0B31C] hover:text-black dark:border-white/15 dark:bg-[#161611] dark:text-[#FAFAF7]/75 dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${profileData.email}`}
              aria-label="Email"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/12 bg-white text-black/65 transition-colors hover:border-[#F0B31C] hover:text-black dark:border-white/15 dark:bg-[#161611] dark:text-[#FAFAF7]/75 dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-black/12 bg-white px-2.5 font-label text-[10px] font-bold tracking-[0.16em] text-black/70 uppercase transition-colors hover:border-[#F0B31C] hover:text-black dark:border-white/15 dark:bg-[#161611] dark:text-[#FAFAF7]/80 dark:hover:border-[#F0B31C] dark:hover:text-[#F0B31C]"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#C8920A] dark:text-[#F0B31C]" />
              <span>Top</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.06] pt-5 font-label text-[10px] font-bold tracking-[0.18em] text-black/45 uppercase dark:border-white/10 dark:text-[#FAFAF7]/45">
          <span>
            &copy; {year} {profileData.fullName}
          </span>
          <span>REACT · TYPESCRIPT · TAILWIND CSS · THREE.JS · MOTION</span>
        </div>
      </div>
    </footer>
  );
}
