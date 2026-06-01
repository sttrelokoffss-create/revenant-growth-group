import { Send } from 'lucide-react';
import { FadeIn } from './FadeIn';

export default function CTA() {
  return (
    <section id="main-cta" className="py-32 sm:py-48 px-6 sm:px-12 bg-white dark:bg-[#050505] relative overflow-hidden flex items-center justify-center min-h-[70vh] transition-colors duration-500 border-t border-black/5 dark:border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-accent/10 rounded-full blur-[140px] pointer-events-none mix-blend-screen" />

      <FadeIn className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center text-center">
        <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-semibold tracking-tighter text-[#050505] dark:text-white leading-[1.1] sm:leading-[1.05] mb-10 sm:mb-14 drop-shadow-2xl">
          <span className="text-accent font-accent inline-block mb-2 sm:mb-4">Месяц вашего контента</span> <br />
          <span className="text-black/40 dark:text-white/40 italic font-light tracking-tight">уже лежит в галерее вашего телефона.</span>
        </h2>
        
        <a
          href="https://t.me/mi_strelkov"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex px-10 sm:px-12 py-5 sm:py-6 items-center justify-center gap-3 rounded-full bg-[#050505] dark:bg-white text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-white dark:text-black transition-all duration-300 hover:bg-black/80 dark:hover:bg-neutral-100 hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_0_40px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
        >
          <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          <span>Написать в Telegram</span>
        </a>
      </FadeIn>
    </section>
  );
}
