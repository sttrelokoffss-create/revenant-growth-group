import { Tent, Home, TreePine, Map, Sunrise, Flame, Utensils, Triangle, Package, Leaf, Building, LayoutGrid } from 'lucide-react';
import { FadeIn, FadeInStagger, FadeInItem } from './FadeIn';

const audiences = [
  { icon: Tent, name: "Глэмпинги" },
  { icon: Flame, name: "Бани (мобильные, срубы, бочки)" },
  { icon: Utensils, name: "Беседки с мангальной зоной" },
  { icon: Triangle, name: "А-фреймы (дома-треугольники)" },
  { icon: Package, name: "Дома-бочки" },
  { icon: Sunrise, name: "Купола (шатры, юрты)" },
  { icon: Building, name: "Срубы под отели/бани" },
  { icon: LayoutGrid, name: "Модульные и контейнерные дома" },
  { icon: Leaf, name: "Эко-домики" },
  { icon: Map, name: "Кемпинг-дома" }
];

export default function TargetAudience() {
  return (
    <section className="py-20 sm:py-24 px-6 sm:px-12 bg-white dark:bg-[#050505] border-t border-black/5 dark:border-white/5 overflow-hidden transition-colors duration-500">
      <FadeIn className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-24">
        
        <div className="md:w-1/3 shrink-0 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#050505] dark:text-white mb-3 sm:mb-4">
            Создано для <span className="text-accent font-accent">загородного отдыха</span>.
          </h2>
          <p className="text-black/60 dark:text-white/60 font-light leading-relaxed">
            Мы понимаем эстетику, которая продает впечатления.
          </p>
        </div>

        <FadeInStagger className="md:w-2/3 w-full flex flex-wrap justify-center md:justify-start gap-2.5 sm:gap-4">
          {audiences.map((item, i) => (
            <FadeInItem 
              key={i} 
              className="flex items-center gap-2 sm:gap-3 px-4 py-2.5 sm:px-6 sm:py-4 rounded-full bg-black/[0.02] dark:bg-white/[0.02] border border-black/10 dark:border-white/10 shrink-0 hover:bg-black/[0.05] dark:hover:bg-white/[0.05] transition-colors shadow-sm dark:shadow-none"
            >
              <item.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black/50 dark:text-white/50" />
              <span className="text-black/80 dark:text-white/80 text-xs sm:text-sm font-medium tracking-wide">{item.name}</span>
            </FadeInItem>
          ))}
        </FadeInStagger>

      </FadeIn>
    </section>
  );
}
