import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

const legalData = {
  privacy_policy: {
    title: "Политика конфиденциальности",
    effective_date: "2026-06-01",
    company_name: "Revenant Growth Group",
    summary: "Используя сайт, пользователь подтверждает согласие с условиями настоящей Политики конфиденциальности и дает согласие на обработку предоставленных данных.",
    data_collected: [
      "Имя",
      "Telegram",
      "Email",
      "Номер телефона",
      "Информация, переданная через формы обратной связи",
      "IP-адрес",
      "Тип устройства",
      "Тип браузера",
      "Статистика посещений"
    ],
    purposes: [
      "Обработка заявок",
      "Связь с пользователем",
      "Предоставление услуг",
      "Подготовка коммерческих предложений",
      "Улучшение качества работы сайта",
      "Аналитика и безопасность"
    ],
    data_storage: {
      method: "Электронное хранение",
      security: "Применяются разумные технические и организационные меры защиты данных от несанкционированного доступа, изменения или удаления."
    },
    third_party_services: [
      "Telegram",
      "Vercel",
      "Google Analytics",
      "Сервисы аналитики и хостинга"
    ],
    third_party_transfer: "Передача данных третьим лицам допускается исключительно в случаях, необходимых для оказания услуг, функционирования сайта либо исполнения требований законодательства.",
    cookies: {
      enabled: true,
      purpose: "Аналитика посещаемости, улучшение пользовательского опыта и корректная работа сайта."
    },
    user_rights: [
      "Получить информацию о своих данных",
      "Запросить изменение данных",
      "Запросить удаление данных",
      "Отозвать согласие на обработку данных"
    ],
    policy_changes: "Администрация сайта вправе вносить изменения в настоящую Политику без предварительного уведомления пользователей.",
    contact: {
      telegram: "@mi_strelkov",
      email: "official.rgg@mail.ru"
    }
  },
  terms_of_service: {
    title: "Пользовательское соглашение",
    effective_date: "2026-06-01",
    company_name: "Revenant Growth Group",
    acceptance: "Использование сайта означает полное согласие пользователя с условиями настоящего Соглашения.",
    service_description: "Сайт предоставляет информацию об услугах по созданию контента, подготовке AI-визуалов, разработке контент-планов и маркетинговых материалов для объектов размещения.",
    user_obligations: [
      "Предоставлять достоверную информацию",
      "Не нарушать работу сайта",
      "Не использовать сайт для противоправных действий",
      "Соблюдать применимое законодательство"
    ],
    intellectual_property: {
      ownership: "Все тексты, изображения, дизайн, логотипы и иные материалы сайта являются собственностью Revenant Growth Group либо используются на законных основаниях.",
      restriction: "Копирование, распространение, публикация или коммерческое использование материалов сайта без письменного разрешения запрещены."
    },
    disclaimer: {
      results: "Revenant Growth Group не гарантирует получение конкретных финансовых результатов, увеличения продаж, роста прибыли, количества заявок, подписчиков, клиентов или бронирований.",
      availability: "Сайт предоставляется по принципу 'как есть'.",
      liability: "Администрация не несет ответственности за любые прямые или косвенные убытки, возникшие в результате использования или невозможности использования сайта."
    },
    payments: {
      pricing: "Стоимость услуг определяется индивидуально для каждого проекта.",
      refunds: "Условия возврата денежных средств определяются отдельными договоренностями между сторонами."
    },
    termination: {
      right: "Администрация вправе ограничить или прекратить доступ к сайту без предварительного уведомления."
    },
    governing_law: "Споры и разногласия подлежат разрешению в соответствии с применимым законодательством по месту регистрации владельца сайта.",
    contact: {
      telegram: "@mi_strelkov",
      email: "official.rgg@mail.ru"
    }
  }
};

const SectionData = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div className="space-y-3">
    <h3 className="text-lg font-medium text-white">{title}</h3>
    <div className="text-white/60 font-light leading-relaxed">{children}</div>
  </div>
);

export type ModalType = 'privacy' | 'terms' | null;

export function LegalModal({ type, onClose }: { type: ModalType, onClose: () => void }) {
  if (!type) return null;
  
  const isPrivacy = type === 'privacy';
  const data = isPrivacy ? legalData.privacy_policy : legalData.terms_of_service;

  return (
    <AnimatePresence>
      {type && (
        <div className="fixed inset-0 z-[300] flex items-end sm:items-center justify-center p-0 sm:p-6 pb-0 shadow-2xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative w-full max-w-3xl max-h-[90vh] sm:max-h-[80vh] bg-[#0A0A0A] border border-white/10 rounded-t-[2rem] sm:rounded-3xl overflow-hidden flex flex-col"
          >
            <div className="flex items-center justify-between p-6 sm:p-8 border-b border-white/5 shrink-0">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">{data.title}</h2>
                <p className="text-xs text-white/40 mt-1 uppercase tracking-wider">Дата: {data.effective_date}</p>
              </div>
              <button 
                onClick={onClose} 
                className="p-2 -mr-2 rounded-full hover:bg-white/10 transition-colors shrink-0"
              >
                <X className="w-6 h-6 text-white/50" />
              </button>
            </div>
            
            <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-8 no-scrollbar">
              <p className="text-white/80 leading-relaxed font-medium">
                {isPrivacy ? legalData.privacy_policy.summary : legalData.terms_of_service.acceptance}
              </p>

              {isPrivacy && (
                <>
                  <SectionData title="Собираемые данные">
                    <ul className="list-disc pl-5 space-y-2">
                      {legalData.privacy_policy.data_collected.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </SectionData>
                  <SectionData title="Цели сбора данных">
                    <ul className="list-disc pl-5 space-y-2">
                      {legalData.privacy_policy.purposes.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </SectionData>
                  <SectionData title="Хранение и безопасность">
                    <p><strong>Метод:</strong> {legalData.privacy_policy.data_storage.method}</p>
                    <p className="mt-2 text-white/50 text-sm">{legalData.privacy_policy.data_storage.security}</p>
                  </SectionData>
                  <SectionData title="Сторонние сервисы">
                    <p>{legalData.privacy_policy.third_party_transfer}</p>
                    <ul className="list-disc pl-5 space-y-1 mt-3 text-sm">
                      {legalData.privacy_policy.third_party_services.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </SectionData>
                  <SectionData title="Использование Cookies">
                    <p>{legalData.privacy_policy.cookies.purpose}</p>
                  </SectionData>
                  <SectionData title="Права пользователя">
                    <ul className="list-disc pl-5 space-y-2">
                      {legalData.privacy_policy.user_rights.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </SectionData>
                  <SectionData title="Изменения Политики">
                    <p>{legalData.privacy_policy.policy_changes}</p>
                  </SectionData>
                </>
              )}

              {!isPrivacy && (
                <>
                  <SectionData title="Описание услуг">
                    <p>{legalData.terms_of_service.service_description}</p>
                  </SectionData>
                  <SectionData title="Обязанности пользователя">
                    <ul className="list-disc pl-5 space-y-2">
                      {legalData.terms_of_service.user_obligations.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </SectionData>
                  <SectionData title="Интеллектуальная собственность">
                    <p className="mb-2">{legalData.terms_of_service.intellectual_property.ownership}</p>
                    <p className="text-white/50 text-sm">{legalData.terms_of_service.intellectual_property.restriction}</p>
                  </SectionData>
                  <SectionData title="Ограничение ответственности">
                    <p className="mb-3"><strong>Гарантии:</strong> {legalData.terms_of_service.disclaimer.results}</p>
                    <p className="mb-3"><strong>Доступность:</strong> {legalData.terms_of_service.disclaimer.availability}</p>
                    <p className="text-white/50 text-sm">{legalData.terms_of_service.disclaimer.liability}</p>
                  </SectionData>
                  <SectionData title="Оплата и возврат">
                    <p className="mb-2"><strong>Стоимость:</strong> {legalData.terms_of_service.payments.pricing}</p>
                    <p><strong>Возврат:</strong> {legalData.terms_of_service.payments.refunds}</p>
                  </SectionData>
                  {/* Additional Generic Info */}
                  <div className="space-y-4 text-sm bg-white/5 p-4 rounded-xl border border-white/5">
                    <p><strong>Прекращение доступа:</strong> {legalData.terms_of_service.termination.right}</p>
                    <p><strong>Применимое право:</strong> {legalData.terms_of_service.governing_law}</p>
                  </div>
                </>
              )}
              
              <div className="pt-6 border-t border-white/5 pb-8 sm:pb-0">
                <h3 className="text-lg font-medium text-white mb-3">Контакты</h3>
                <div className="flex flex-col gap-2 text-white/60">
                  <p>Telegram: <a href="https://t.me/mi_strelkov" target="_blank" rel="noreferrer" className="text-white hover:text-accent transition-colors">@mi_strelkov</a></p>
                  <p>Email: <a href="mailto:official.rgg@mail.ru" className="text-white hover:text-accent transition-colors">official.rgg@mail.ru</a></p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
