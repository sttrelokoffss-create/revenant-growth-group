/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import Benefits from './components/Benefits';
import HowItWorks from './components/HowItWorks';
import TargetAudience from './components/TargetAudience';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import ThemeToggle from './components/ThemeToggle';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Ensure light mode is applied by default if no user preference
    if (!localStorage.getItem('theme')) {
      document.documentElement.classList.remove('dark');
    }
    
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-white dark:bg-[#050505] min-h-screen text-[#050505] dark:text-white font-sans selection:bg-accent/20 dark:selection:bg-white/20 transition-colors duration-500">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
            className="fixed inset-0 z-[200] bg-white dark:bg-[#050505] flex items-center justify-center flex-col gap-6"
          >
            <div className="relative text-xl sm:text-3xl font-medium tracking-tight uppercase">
              <span className="text-black/20 dark:text-white/20 select-none">Revenant Growth Group</span>
              <motion.span
                className="absolute left-0 top-0 text-[#050505] dark:text-white overflow-hidden whitespace-nowrap select-none"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              >
                Revenant Growth Group
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="px-4 sm:px-12 py-4 sm:py-5 flex justify-between items-center fixed top-0 w-full z-[100] bg-white/90 dark:bg-[#050505]/95 backdrop-blur-xl border-b border-black/5 dark:border-white/5 transition-all shadow-xl shadow-black/5 dark:shadow-black/40">
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <div className="flex w-10 h-10 sm:w-14 sm:h-14 border-[2px] sm:border-[3px] border-[#050505]/90 dark:border-white/90 rounded-full items-center justify-center shrink-0">
            <span className="text-sm sm:text-xl font-bold tracking-tighter text-[#050505] dark:text-white">RGG</span>
          </div>
          <span className="text-base leading-tight sm:text-2xl lg:text-3xl font-extrabold tracking-tight uppercase text-[#050505] dark:text-white w-min sm:w-auto sm:max-w-none">
            Revenant Growth Group
          </span>
        </div>
        
        <div className="flex items-center gap-4 sm:gap-8 lg:gap-14 ml-auto">
          <div className="hidden md:flex gap-8 lg:gap-12 text-[11px] lg:text-xs font-bold uppercase tracking-[0.2em] text-[#050505]/60 dark:text-white/60">
            <a href="#how-it-works" className="hover:text-accent transition-colors">Процесс</a>
            <a href="#benefits" className="hover:text-accent transition-colors">Преимущества</a>
            <a href="#faq" className="hover:text-accent transition-colors">Вопросы</a>
          </div>
          <ThemeToggle />
        </div>
      </nav>

      <main>
        <Hero />
        <ProblemSolution />
        <Benefits />
        <HowItWorks />
        <TargetAudience />
        <FAQ />
        <CTA />
      </main>

      <Footer />
      <FloatingCTA />
    </div>
  );
}
