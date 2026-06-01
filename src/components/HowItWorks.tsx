import { FadeIn, FadeInStagger, FadeInItem } from './FadeIn';

const steps = [
  {
    number: "01",
    title: "Отправляете фотографии",
    description: "Исходные материалы вашего объекта."
  },
  {
    number: "02",
    title: "Создаём контент",
    description: "Визуалы, тексты и оформление."
  },
  {
    number: "03",
    title: "Получаете пакет",
    description: "Всё готово к публикации."
  },
  {
    number: "04",
    title: "Публикуете",
    description: "Контент работает на ваш объект."
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 px-6 sm:px-12 bg-black/[0.02] dark:bg-white/[0.02] border-t border-black/5 dark:border-white/5 relative overflow-hidden transition-colors duration-500">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center">
        <FadeIn className="mb-16 sm:mb-24 flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 sm:w-10 h-[1px] bg-accent" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-accent font-semibold">Процесс</span>
            <div className="w-8 sm:w-10 h-[1px] bg-accent" />
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#050505] dark:text-white mb-6 leading-tight">
            <span className="text-black/40 dark:text-white/40 italic">Никакого хаоса.</span> <br />
            Только <span className="text-accent font-accent italic">понятный результат.</span>
          </h2>
          <p className="text-lg sm:text-xl text-black/40 dark:text-white/40 font-light max-w-2xl">
            Мы выстроили систему, в которой от вас требуется минимум действий. Вы занимаетесь развитием объекта, а мы — его визуальной упаковкой.
          </p>
        </FadeIn>

        <FadeInStagger className="grid md:grid-cols-2 gap-6 sm:gap-8 w-full z-10 relative">
          {steps.map((step, index) => (
            <FadeInItem 
              key={index} 
              className="group relative bg-[#ffffff] dark:bg-[#050505] border border-black/5 dark:border-white/5 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-12 overflow-hidden hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors duration-500 flex flex-col justify-between min-h-[320px] sm:min-h-[400px] shadow-sm dark:shadow-none"
            >
              <div className="absolute top-0 right-0 p-8 sm:p-12 pointer-events-none">
                <span className="text-7xl sm:text-9xl font-bold text-black/[0.08] dark:text-white/[0.08] group-hover:text-black/[0.15] dark:group-hover:text-white/[0.15] transition-colors duration-500 font-accent">
                  {step.number}
                </span>
              </div>
              
              <div className="relative z-10 flex flex-col h-full justify-end mt-12 sm:mt-16">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#050505] dark:text-white mb-4 tracking-tight leading-tight">{step.title}</h3>
                  <p className="text-base sm:text-lg text-black/50 dark:text-white/50 font-light leading-relaxed max-w-md">
                    {step.description}
                  </p>
                </div>
              </div>
            </FadeInItem>
          ))}
        </FadeInStagger>
      </div>
    </section>
  );
}
