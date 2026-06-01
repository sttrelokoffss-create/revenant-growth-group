import {
  CameraOff,
  Instagram,
  Sparkles,
  LayoutGrid,
  CornerRightUp,
} from "lucide-react";
import { FadeIn } from "./FadeIn";

export default function ProblemSolution() {
  return (
    <section className="py-24 sm:py-32 px-6 sm:px-12 bg-white dark:bg-[#050505] transition-colors duration-500 border-t border-black/5 dark:border-white/5 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-black/[0.015] dark:bg-white/[0.015] rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto">
        {/* Problem Phase */}
        <FadeIn className="grid md:grid-cols-2 gap-12 sm:gap-16 md:gap-24 items-center">
          <div className="flex flex-col">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#050505] dark:text-white leading-tight">
              У вас{" "}
              <span className="text-accent font-accent">
                потрясающая локация
              </span>
              . <br />
              <span className="text-black/40 dark:text-white/40 italic">
                А Instagram — нет.
              </span>
            </h2>
            <p className="mt-6 sm:mt-8 text-lg sm:text-xl text-black/60 dark:text-white/60 font-light leading-relaxed max-w-lg">
              У владельцев нет времени на создание контента. Результат? Обычные
              публикации, которые не отражают реальный уровень вашего проекта.
              Гости уходят к конкурентам с красивой лентой.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="aspect-[4/5] bg-neutral-100 dark:bg-neutral-900 rounded-2xl sm:rounded-3xl border border-black/5 dark:border-white/5 flex flex-col items-center justify-center p-4 sm:p-8 text-center relative overflow-hidden">
              {/* Fade out top and bottom slightly */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/20 dark:from-black/20 via-transparent to-white/20 dark:to-black/20 pointer-events-none" />
              <CameraOff className="w-6 h-6 sm:w-8 sm:h-8 text-neutral-600 mb-3 sm:mb-4 relative z-10" />
              <p className="text-neutral-500 font-medium text-xs sm:text-sm relative z-10">
                Обычные кадры
                <br />
                со смартфона
              </p>
            </div>
            <div className="aspect-[4/5] bg-neutral-100 dark:bg-neutral-900 rounded-2xl sm:rounded-3xl border border-black/5 dark:border-white/5 flex flex-col items-center justify-center p-4 sm:p-8 text-center sm:translate-y-8">
              <LayoutGrid className="w-6 h-6 sm:w-8 sm:h-8 text-neutral-600 mb-3 sm:mb-4" />
              <p className="text-neutral-500 font-medium text-xs sm:text-sm">
                Разрозненный
                <br />
                визуал в профиле
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-black/10 dark:via-white/10 to-transparent my-20 sm:my-32" />

        {/* Solution Phase */}
        <FadeIn className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="aspect-square sm:aspect-video md:aspect-square bg-gradient-to-tr from-neutral-200 dark:from-neutral-900 to-neutral-100 dark:to-neutral-800 rounded-[2rem] sm:rounded-[2.5rem] border border-black/10 dark:border-white/10 overflow-hidden relative shadow-2xl p-2 sm:p-4">
              {/* Mockup UI of IG Feed */}
              <div className="w-full h-full bg-white dark:bg-black rounded-[1.5rem] sm:rounded-[2rem] border border-black/10 dark:border-white/10 overflow-hidden flex flex-col">
                <div className="h-14 sm:h-16 border-b border-black/10 dark:border-white/10 flex items-center px-4 sm:px-6 gap-3 sm:gap-4">
                  <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-black dark:text-white" />
                  <span className="font-medium text-xs sm:text-sm text-black dark:text-white tracking-wide">
                    @pine.glamping
                  </span>
                </div>
                <div className="flex-1 overflow-hidden relative">
                  <img
                    src="/grid.png"
                    alt="Instagram Grid"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Trust Label Below */}
            <div className="mt-8 flex justify-center sm:justify-end md:justify-start items-center gap-3 text-black/60 dark:text-white/60">
              <CornerRightUp
                className="w-5 h-5 opacity-50 shrink-0 mt-3 hidden sm:block"
                strokeWidth={1.5}
              />
              <div className="flex flex-col text-center sm:text-left">
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#050505] dark:text-white mb-1">
                  Создано для
                </div>
                <div className="text-xs sm:text-sm font-medium leading-tight">
                  Глэмпингов и эко-отелей
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 sm:w-10 h-[1px] bg-accent" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-accent font-semibold">
                Наше решение
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#050505] dark:text-white leading-tight">
              <span className="text-accent font-accent">Готовый визуал</span>{" "}
              <br />
              <span className="text-black/40 dark:text-white/40 italic">
                для вашего профиля.
              </span>
            </h2>
            <p className="mt-6 sm:mt-8 text-lg sm:text-xl text-black/60 dark:text-white/60 font-medium leading-relaxed max-w-lg">
              Из 20 ваших фотографий создаём месяц готового контента.
            </p>
            <p className="mt-4 text-base sm:text-lg text-black/60 dark:text-white/60 font-light leading-relaxed max-w-lg">
              Вы присылаете фотографии объекта. Мы подготавливаем визуалы и
              материалы для публикации. Без съёмок, дизайнеров и
              контент-команды.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
