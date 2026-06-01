import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { FadeIn, FadeInStagger, FadeInItem } from './FadeIn';

const faqs = [
  {
    question: "Что именно вы делаете?",
    answer: "Мы превращаем фотографии вашего объекта в готовый контент для Instagram. Вы получаете обработанные визуалы, тексты и материалы, готовые к публикации."
  },
  {
    question: "Для кого подходит услуга?",
    answer: "Для глэмпингов, бань (мобильных, срубов и бань-бочек), беседок с мангальной зоной, A-фреймов, домов-бочек, куполов (шатров и юрт), срубов под отели и бани, модульных и контейнерных домов, эко-домиков, кемпинг-домов и других объектов отдыха и размещения."
  },
  {
    question: "Нужно ли организовывать новую фотосессию?",
    answer: "Нет. В большинстве случаев достаточно уже существующих фотографий объекта. Мы работаем с теми материалами, которые у вас есть."
  },
  {
    question: "Сколько времени занимает подготовка контента?",
    answer: "Срок зависит от объема проекта. Обычно готовый контент-пакет подготавливается в течение нескольких дней."
  },
  {
    question: "Используете ли вы искусственный интеллект?",
    answer: "Да. Мы используем современные AI-инструменты для улучшения визуалов, генерации идей и ускорения создания контента."
  },
  {
    question: "Гарантируете ли вы увеличение бронирований?",
    answer: "Нет. Мы не гарантируем конкретные финансовые результаты. Наша задача заключается в создании качественного контента и усилении визуального присутствия вашего объекта."
  },
  {
    question: "Чем вы отличаетесь от обычного SMM-специалиста?",
    answer: "Мы специализируемся на объектах отдыха и используем AI для создания контента быстрее, сохраняя высокий уровень качества и единый визуальный стиль."
  },
  {
    question: "Как начать работу?",
    answer: "Свяжитесь с нами через Telegram, отправьте фотографии объекта и кратко опишите задачу. После согласования деталей мы приступим к работе."
  }
];

const FaqItem = ({ faq, index, isOpen, onClick }: { faq: any, index: number, isOpen: boolean, onClick: () => void }) => {
  return (
    <FadeInItem 
      className={`bg-black/[0.02] dark:bg-white/[0.02] border rounded-2xl sm:rounded-3xl overflow-hidden transition-colors ${isOpen ? 'border-black/20 dark:border-white/20 hover:bg-black/[0.03] dark:hover:bg-white/[0.03]' : 'border-black/5 dark:border-white/5 hover:bg-black/[0.04] dark:hover:bg-white/[0.04]'}`}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-6 sm:p-8 text-left"
      >
        <span className="font-medium text-[#050505] dark:text-white pr-6 text-base sm:text-lg">{faq.question}</span>
        <ChevronDown className={`w-5 h-5 text-black/40 dark:text-white/40 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-0 sm:p-8 sm:pt-0 text-black/50 dark:text-white/50 text-sm sm:text-base font-light leading-relaxed">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </FadeInItem>
  );
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 sm:py-32 px-6 sm:px-12 bg-white dark:bg-[#050505] transition-colors duration-500 border-t border-black/5 dark:border-white/5">
      <div className="w-full max-w-7xl mx-auto flex flex-col">
        <FadeIn>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 sm:w-10 h-[1px] bg-accent" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-accent font-semibold">Частые Вопросы</span>
            <div className="w-8 sm:w-10 h-[1px] bg-accent" />
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#050505] dark:text-white mb-10 sm:mb-16 text-center">
            <span className="text-accent font-accent italic">Всё, что вам </span> нужно знать.
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 items-start">
          <FadeInStagger className="flex flex-col gap-4 sm:gap-6">
            {faqs.slice(0, 4).map((faq, index) => (
              <FaqItem 
                key={index} 
                faq={faq} 
                index={index} 
                isOpen={openIndex === index} 
                onClick={() => setOpenIndex(openIndex === index ? null : index)} 
              />
            ))}
          </FadeInStagger>
          
          <FadeInStagger className="flex flex-col gap-4 sm:gap-6">
            {faqs.slice(4, 8).map((faq, index) => (
              <FaqItem 
                key={index + 4} 
                faq={faq} 
                index={index + 4} 
                isOpen={openIndex === index + 4} 
                onClick={() => setOpenIndex(openIndex === index + 4 ? null : index + 4)} 
              />
            ))}
          </FadeInStagger>
        </div>
      </div>
    </section>
  );
}
