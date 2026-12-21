import { useLanguage } from '../context/language';
import { faqs } from '../data/content';

const FAQ = () => {
  const { lang, t } = useLanguage();
  const currentFaqs = faqs[lang] || faqs.en;

  return (
    <section id="faq" className="mb-16 scroll-mt-24">
      <div className="mb-6">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 block mb-1">
          {t('inquiries')}
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-white">{t('faqTitle')}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
        {currentFaqs.map((faq, index) => (
          <details
            key={index}
            className="glass-panel group overflow-hidden border-white/10 rounded-xl"
          >
            <summary className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer hover:bg-white/[0.03] transition-colors list-none">
              <span className="text-sm font-semibold text-slate-100 leading-snug">{faq.question}</span>
              <span
                className="material-symbols-outlined group-open:rotate-180 transition-transform text-slate-400 shrink-0 text-xl"
                data-icon="expand_more"
              >
                expand_more
              </span>
            </summary>
            <div className="px-5 pb-4 pt-3 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-white/10">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
