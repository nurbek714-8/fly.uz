import { useTranslation } from '../i18n'

export function Privacy() {
  const t = useTranslation()
  return (
    <div className="space-y-6 pb-16">
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">{t('privacy')}</h1>
      </div>
      <div className="space-y-4 rounded-[28px] bg-white p-6 text-slate-700 dark:bg-slate-900 dark:text-slate-200">
        <p>{t('privacyP1')}</p>
        <p>{t('privacyP2')}</p>
        <p>{t('privacyP3')}</p>
      </div>
    </div>
  )
}
