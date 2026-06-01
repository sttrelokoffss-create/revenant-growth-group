import { motion } from 'motion/react';
import { Send, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-32 pb-16 px-6 sm:px-12 overflow-hidden">
      {/* Background gradients or subtle noise could go here */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-black/[0.02] dark:bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="w-8 sm:w-10 h-[1px] bg-accent" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-accent font-semibold">Для загородных проектов</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl font-semibold leading-[1.1] tracking-tight"
        >
          <span className="text-accent font-accent italic">Месяц контента</span> <br className="hidden sm:block" />
          <span className="text-black/40 dark:text-white/40 italic">из фото, которые у вас уже есть.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.0, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 sm:mt-8 text-lg sm:text-xl text-black/60 dark:text-white/60 max-w-2xl leading-relaxed font-light px-4 sm:px-0"
        >
          Отправьте нам фотографии вашего объекта. Мы превратим их в готовую ленту для Instagram, созданную для бронирований.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto justify-center"
        >
          <a
            href="https://t.me/mi_strelkov"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full sm:w-auto px-10 py-4 items-center justify-center gap-2 rounded-full bg-[#050505] dark:bg-white text-xs sm:text-sm font-semibold uppercase tracking-widest text-white dark:text-black transition-all hover:bg-black/80 dark:hover:bg-neutral-200"
          >
            <Send className="w-4 h-4" />
            Написать в Telegram
          </a>
          <a
            href="#how-it-works"
            className="group flex w-full sm:w-auto px-10 py-4 items-center justify-center gap-2 rounded-full bg-transparent border border-black/20 dark:border-white/20 text-xs sm:text-sm font-semibold uppercase tracking-widest text-black dark:text-white transition-all hover:bg-black/10 dark:hover:bg-white/10"
          >
            Как это работает
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>

      {/* Trust section pinned to bottom of hero or right below it */}
      <motion.div
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.8, delay: 2.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-6xl mx-auto mt-24 sm:mt-32 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-black/5 dark:border-white/5 bg-[#fafafa] dark:bg-[#050505] shadow-sm dark:shadow-none"
      >
        {[
          { label: "Премиальный визуал", value: "Эстетика" },
          { label: "Готовность за 48 часов", value: "Скорость" },
          { label: "Фокус на глэмпингах", value: "Экспертиза" },
          { label: "Без найма команды", value: "Экономия" }
        ].map((stat, i) => (
          <div key={i} className="flex flex-col py-8 sm:py-12 px-6 sm:px-10 border-b border-black/5 dark:border-white/5 sm:border-r sm:[&:nth-child(even)]:border-r-0 lg:[&:nth-child(even)]:border-r lg:last:border-r-0 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0">
            <span className="text-[10px] uppercase tracking-widest text-black/40 dark:text-white/40 font-bold mb-3 sm:mb-4">Факт 0{i + 1}</span>
            <span className="text-base sm:text-lg font-medium text-[#050505] dark:text-white mb-1 sm:mb-2">{stat.value}</span>
            <span className="text-xs sm:text-sm text-black/40 dark:text-white/40 leading-relaxed">{stat.label}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
