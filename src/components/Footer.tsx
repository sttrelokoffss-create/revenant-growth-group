import { useState } from 'react';
import { LegalModal, ModalType } from './LegalModal';

export default function Footer() {
  const [modalType, setModalType] = useState<ModalType>(null);

  return (
    <>
      <footer className="px-6 sm:px-12 py-8 sm:py-6 flex flex-col md:flex-row justify-between items-center bg-white dark:bg-[#050505] transition-colors duration-500 gap-6 sm:gap-4 relative z-10 border-t border-black/5 dark:border-white/5">
        <p className="text-[10px] text-black/40 dark:text-white/30 uppercase tracking-[0.2em] sm:tracking-[0.3em] text-center md:text-left leading-relaxed max-w-[200px] sm:max-w-none">
          Месяц контента уже лежит в галерее вашего телефона.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center">
           <span className="text-[10px] text-black/40 dark:text-white/30 uppercase tracking-widest hidden sm:block">©{new Date().getFullYear()} REVENANT GROWTH GROUP</span>
           <div className="flex gap-4 mt-2 sm:mt-0">
              <button onClick={() => setModalType('terms')} className="text-[10px] text-black/40 dark:text-white/30 uppercase tracking-widest hover:text-[#050505] dark:hover:text-white transition-colors">Правила</button>
              <button onClick={() => setModalType('privacy')} className="text-[10px] text-black/40 dark:text-white/30 uppercase tracking-widest hover:text-[#050505] dark:hover:text-white transition-colors">Конфиденциальность</button>
           </div>
           <span className="text-[10px] text-black/40 dark:text-white/30 uppercase tracking-widest sm:hidden mt-4">©{new Date().getFullYear()} REVENANT GROWTH GROUP</span>
        </div>
      </footer>
      <LegalModal type={modalType} onClose={() => setModalType(null)} />
    </>
  );
}
