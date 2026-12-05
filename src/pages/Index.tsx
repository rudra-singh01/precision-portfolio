import { useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { SkillsSection } from '@/components/SkillsSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { StorySection } from '@/components/StorySection';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';
import { CustomCursor } from '@/components/CustomCursor';
import { Preloader } from '@/components/Preloader';
import { AnimatePresence } from 'framer-motion';

type Theme = 'light' | 'dark';

type ThemeTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<Theme>(() => (
    localStorage.getItem('rudra-portfolio-theme') === 'dark' ? 'dark' : 'light'
  ));

  useLayoutEffect(() => {
    if (!isLoading) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isLoading]);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('rudra-portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX || bounds.left + bounds.width / 2;
    const y = event.clientY || bounds.top + bounds.height / 2;
    document.documentElement.style.setProperty('--theme-x', `${x}px`);
    document.documentElement.style.setProperty('--theme-y', `${y}px`);

    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const transitionDocument = document as ThemeTransitionDocument;
    const updateTheme = () => {
      document.documentElement.dataset.theme = nextTheme;
      flushSync(() => setTheme(nextTheme));
    };

    if (transitionDocument.startViewTransition) {
      transitionDocument.startViewTransition(updateTheme);
    } else {
      updateTheme();
    }
  };

  return (
    <div className="portfolio-shell" data-theme={theme}>
      <CustomCursor />
      <AnimatePresence>
        {isLoading && <Preloader theme={theme} onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <HeroSection />
        <StorySection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
