import { Card } from '../components/ui/Card'
import { useTranslation } from '../i18n'

export function FAQ() {
  const t = useTranslation()
  const faq = [
    { q: t('faqQ1'), a: t('faqA1') },
    { q: t('faqQ2'), a: t('faqA2') },
    { q: t('faqQ3'), a: t('faqA3') },
    { q: t('faqQ4'), a: t('faqA4') },
  ]
  return (
    <div className="space-y-6 pb-16">
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">{t('faqTitle')}</h1>
      </div>

      <div className="space-y-4">
        {faq.map((item) => (
          <Card key={item.q} className="p-5">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{item.q}</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">{item.a}</p>
          </Card>
        ))}
      </div>

      <div className="rounded-[28px] bg-slate-900 p-6 text-white shadow-soft sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">Qo‘lab-quvvatlash</p>
        <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-black sm:text-3xl">Biz bilan bog‘laning</h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300 sm:text-base">
              Reqsni o‘zgartirish, to‘lov savollari va shoshilinch yordam uchun 24/7 xizmat ko‘rsatamiz.
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm text-slate-200 sm:flex-row sm:items-center">
            <a href="tel:+998901234567" className="rounded-full bg-white px-4 py-2 font-semibold text-slate-900 transition hover:bg-blue-100">+998 95 174 17 14</a>
            <a href="mailto:support@flyuz.uz" className="rounded-full border border-white/20 px-4 py-2 font-medium transition hover:border-blue-300 hover:text-white">support@flyuz.uz</a>
          </div>
        </div>
      </div>
    </div>
  )
}
