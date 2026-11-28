import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { BookingStepper } from '../components/booking/BookingStepper'
import { mockServices } from '../data/mockData'
import { useTranslation } from '../i18n'

export function Addons() {
  const t = useTranslation()
  return (
    <div className="space-y-6 pb-16">
      <BookingStepper currentStep={3} />
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <p className="text-xs uppercase tracking-[0.22em] text-blue-600">{t('stepFour')}</p>
        <h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">{t('servicesTitle')}</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {mockServices.map((service) => (
            <Card key={service.id} className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-slate-800 dark:text-blue-300">{service.icon}</div>
                <label className="inline-flex items-center gap-2">
                  <input type="checkbox" />
                </label>
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">{service.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{service.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm font-semibold text-blue-600">${service.price}</span>
                <span className="text-xs text-slate-500">{t('optional')}</span>
              </div>
            </Card>
          ))}
        </div>

        <Card className="p-5">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t('bookingSummary')}</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex justify-between"><span>{t('flight')}</span><span>TAS → DXB</span></div>
            <div className="flex justify-between"><span>{t('seat')}</span><span>12A</span></div>
            <div className="flex justify-between"><span>{t('services')}</span><span>$52</span></div>
            <div className="flex justify-between"><span>{t('total')}</span><span className="font-bold text-slate-900 dark:text-white">$395</span></div>
          </div>
          <Link to="/checkout" className="mt-6 block">
            <Button className="w-full">{t('goToPayment')}</Button>
          </Link>
        </Card>
      </div>
    </div>
  )
}
