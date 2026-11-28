import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { useTranslation } from '../i18n'

export function Contact() {
  const t = useTranslation()
  return (
    <div className="space-y-6 pb-16">
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">{t('contactUs')}</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <div className="space-y-4">
            <Input label={t('name')} defaultValue="John Doe" />
            <Input label={t('email')} type="email" defaultValue="john@example.com" />
            <textarea className="w-full rounded-xl border border-slate-200 bg-white p-3 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white" rows={5} placeholder={t('message')} />
            <Button className="w-full">{t('send')}</Button>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t('support')}</h2>
          <ul className="mt-4 space-y-3 text-slate-600 dark:text-slate-300">
            <li>Email: support@flyuz.com</li>
            <li>Phone: +998 71 200 00 00</li>
            <li>Address: Tashkent, Uzbekistan</li>
          </ul>
          <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {t('available247')}
          </div>
        </Card>
      </div>
    </div>
  )
}
