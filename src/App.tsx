import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Footer } from './components/layout/Footer';
import { TopNavbar } from './components/layout/TopNavbar';
import { About } from './components/sections/About';
import { Achievements } from './components/sections/Achievements';
import { Certifications } from './components/sections/Certifications';
import { CodingProfiles } from './components/sections/CodingProfiles';
import { Contact } from './components/sections/Contact';
import { Education } from './components/sections/Education';
import { Experience } from './components/sections/Experience';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { ThemeProvider } from './context/ThemeContext';
import { navItems } from './data/profile';

const Global3DBackground = lazy(() =>
  import('./components/layout/Global3DBackground').then((m) => ({
    default: m.Global3DBackground,
  }))
);

export function App() {
  const [activeSection, setActiveSection] = useState<string>('#home');

  useEffect(() => {
    const elements = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-[#FAFAF7] text-black transition-colors duration-300 dark:bg-[#0B0B09] dark:text-[#FAFAF7]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-[#F0B31C] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-black"
          >
            Skip to main content
          </a>

          {/* Shared Persistent Floating 3D Background Across All Sections */}
          <Suspense fallback={null}>
            <Global3DBackground activeSection={activeSection} />
          </Suspense>

          <ScrollProgress />
          <TopNavbar activeSection={activeSection} />

          <main id="main-content" className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Achievements />
            <Certifications />
            <CodingProfiles />
            <Contact />
          </main>

          <div className="relative z-10">
            <Footer />
          </div>
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
