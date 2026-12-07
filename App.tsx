import React, { useState, useEffect, useCallback } from 'react';
import StatusBar from './components/StatusBar';
import Hero from './components/Hero';
import ProjectMatrix, { CategoryFilter } from './components/ProjectMatrix';
import CaseStudy from './components/CaseStudy';
import Publications from './components/Publications';
import Stack from './components/Stack';
import Record from './components/Record';
import Contact from './components/Contact';
import { Stage } from './types';
import { trackEvent } from './utils/telemetry';

// Every URL variant (/, ?portfolio, ?hemanth, ...) renders the same page:
// nothing here reads the query string, path or hash.

type Theme = 'light' | 'dark';

const THEME_COLOURS: Record<Theme, string> = { light: '#F8F9FA', dark: '#0B0D10' };

function App() {
  // index.html applies a saved theme before first paint; read it back from the root element
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
  );
  // Shared filters: the hero pipeline sets the stage, the matrix filter bar sets the category
  const [stage, setStage] = useState<Stage | null>(null);
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [openProject, setOpenProject] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOURS[theme]);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Storage can be unavailable (private mode); the theme still applies for this visit
    }
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    trackEvent('toggle_theme', { theme: next });
  };

  const closeCaseStudy = useCallback(() => setOpenProject(null), []);

  return (
    <>
      <StatusBar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero activeStage={stage} onStageChange={setStage} />
        <ProjectMatrix
          category={category}
          onCategoryChange={setCategory}
          stage={stage}
          onStageChange={setStage}
          onOpen={setOpenProject}
        />
        <Publications />
        <Stack />
        <Record />
      </main>
      <Contact />
      {openProject && <CaseStudy projectId={openProject} onClose={closeCaseStudy} />}
    </>
  );
}

export default App;
