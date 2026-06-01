import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send } from 'lucide-react';

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show the button after scrolling past the hero section
      const scrolled = window.scrollY > window.innerHeight * 0.5;
      
      const ctaSection = document.getElementById('main-cta');
      let hideDueToCta = false;
      
      if (ctaSection) {
        const rect = ctaSection.getBoundingClientRect();
        // Hide if the main CTA section is entering the screen
        if (rect.top <= window.innerHeight - 100) {
          hideDueToCta = true;
        }
      }

      setIsVisible(scrolled && !hideDueToCta);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check immediately

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] sm:left-12 sm:translate-x-0 sm:w-auto z-[90]"
        >
          <a
            href="https://t.me/mi_strelkov"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full items-center justify-center gap-3 px-6 py-4 rounded-full bg-[#050505] dark:bg-white text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-white dark:text-black shadow-2xl transition-all duration-300 hover:bg-black/90 dark:hover:bg-neutral-200 hover:scale-[1.05] active:scale-[0.98]"
          >
            <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            <span>Написать в Telegram</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
