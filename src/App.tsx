import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PlaylistDemo } from './components/PlaylistDemo';
import { FeaturesSection } from './components/FeaturesSection';
import { DataStructureSection } from './components/DataStructureSection';
import { AlgorithmsSection } from './components/AlgorithmsSection';
import { SampleOutputSection } from './components/SampleOutputSection';
import { TestingSection } from './components/TestingSection';
import { FutureScopeSection } from './components/FutureScopeSection';
import { Footer } from './components/Footer';

export default function App() {
  // Keep theme strictly in React state (no localStorage)
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-white text-zinc-900 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-100">
      <a
        href="#demo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-coral-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to live demo
      </a>

      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main>
        <Hero />
        <PlaylistDemo />
        <FeaturesSection />
        <DataStructureSection />
        <AlgorithmsSection />
        <SampleOutputSection />
        <TestingSection />
        <FutureScopeSection />
      </main>

      <Footer />
    </div>
  );
}
