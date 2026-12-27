import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { VerticalTimeline } from './components/VerticalTimeline';
import { ContactFooter } from './components/ContactFooter';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const sectionIds = ['om-mig', 'erfaring', 'kontakt'] as const;
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection('kontakt');
        return;
      }

      const triggerY = Math.min(window.innerHeight * 0.35, 280);
      let current = '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-[#F8F7F4] text-[#141618]">
        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <VerticalTimeline />
          <ContactFooter />
        </main>
      </div>
    </MotionConfig>
  );
}
