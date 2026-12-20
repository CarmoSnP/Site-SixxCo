import { useI18n } from '@/app/i18n/i18n'
import { SectionHead } from '@/views/components/ui/section-head'

export function Faq() {
  const { t } = useI18n()
  return (
    <section className="bg-white py-[clamp(96px,12vw,176px)] text-ink" aria-labelledby="faq-title">
      <div className="page grid gap-x-16 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead index="05" eyebrow={t.faq.eyebrow} titleId="faq-title" title={<>{t.faq.title[0]}<br />{t.faq.title[1]}</>} tone="light" />
        </div>
        <div className="grid gap-3">
          {t.faq.items.map(item => (
            <details key={item.question} name="faq" className="faq-item group rounded-(--radius-media) bg-mist transition-colors duration-300 open:bg-yellow">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {item.question}
                <span className="grid size-10 flex-none place-items-center rounded-full bg-ink text-white transition-transform duration-500 ease-spring group-open:rotate-45" aria-hidden="true">
                  <svg className="size-3.5" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M7 1v12M1 7h12" /></svg>
                </span>
              </summary>
              <p className="max-w-xl px-6 pb-6 leading-relaxed text-ink/75">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
