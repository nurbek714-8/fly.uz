import { Card } from '../components/ui/Card'
import { useTranslation } from '../i18n'

export function About() {
  const t = useTranslation()
  const features = [
    [t('easyBooking'), t('quickFlow')],
    [t('transparentFares'), t('noHiddenFees')],
    [t('support247'), t('friendlySupport')],
  ]
  return (
    <div className="space-y-6 pb-16">
      <div className="rounded-[28px] bg-slate-900 p-8 text-white">
        <h1 className="text-4xl font-black">{t('aboutFlyUz')}</h1>
        <p className="mt-4 max-w-2xl text-slate-300">{t('aboutIntro')}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {features.map(([title, text]) => (
          <Card key={title} className="p-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">{text}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
