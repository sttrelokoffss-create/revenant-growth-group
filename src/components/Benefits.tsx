import { FadeIn, FadeInStagger, FadeInItem } from './FadeIn';

const benefits = [
  {
    title: "Без штатной команды",
    description: "Получите визуал студийного качества. Вам не придется нанимать фотографов, монтажеров и эсэмэмщиков."
  },
  {
    title: "Регулярный контент",
    description: "Больше не нужно думать, что выложить сегодня. У вас будет готовый план публикаций на месяц вперед."
  },
  {
    title: "Журнальная эстетика",
    description: "Повышаем ценность вашего проекта в глазах гостей. Применяем стандарты глянца к обычным снимкам."
  },
  {
    title: "Рост бронирований",
    description: "Красивая лента вызывает доверие и конвертирует просмотры в реальные бронирования напрямую через ваш профиль."
  }
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 sm:py-32 px-6 sm:px-12 bg-white dark:bg-[#050505] transition-colors duration-500 border-t border-black/5 dark:border-white/5">
      <div className="w-full max-w-7xl mx-auto">
        <FadeIn className="mb-12 sm:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#050505] dark:text-white leading-tight">
            Уровень <span className="text-accent font-accent">премиум-бренда</span>, <br className="hidden md:block" />
            <span className="text-black/40 dark:text-white/40 italic">без лишних затрат.</span>
          </h2>
        </FadeIn>

        <FadeInStagger className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {benefits.map((benefit, index) => (
            <FadeInItem 
              key={index}
              className="bg-black/[0.02] dark:bg-white/[0.02] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 hover:bg-black/[0.04] dark:hover:bg-white/[0.04] transition-colors duration-500 flex flex-col justify-start h-full"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-[#050505] dark:text-white mb-4 tracking-tight leading-tight min-h-[56px] sm:min-h-[64px] flex items-start">
                {benefit.title}
              </h3>
              <p className="text-sm sm:text-base text-black/50 dark:text-white/50 font-light leading-relaxed">
                {benefit.description}
              </p>
            </FadeInItem>
          ))}
        </FadeInStagger>
      </div>
    </section>
  );
}
