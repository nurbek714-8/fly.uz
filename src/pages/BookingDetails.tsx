import { Card } from '../components/ui/Card'
import { useTranslation } from '../i18n'

export function BookingDetails() {
  const t = useTranslation()
  return (
    <div className="space-y-6 pb-16">
      <Card className="p-6">
        <p className="text-xs uppercase tracking-[0.22em] text-blue-600">{t('bookingDetails')}</p>
        <h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">FU-2026-83921</h1>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('route')}</p>
            <p className="mt-2 text-xl font-bold">Tashkent → Dubai</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('status')}</p>
            <p className="mt-2 text-xl font-bold text-emerald-600">{t('upcoming')}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('passenger')}</p>
            <p className="mt-2 text-xl font-bold">Aliyev Dilshod</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('seat')}</p>
            <p className="mt-2 text-xl font-bold">12A</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
