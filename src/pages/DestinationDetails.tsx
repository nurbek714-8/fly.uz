import { useParams } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { mockDestinations } from '../data/mockData'
import { useTranslation } from '../i18n'

export function DestinationDetails() {
  const t = useTranslation()
  const { slug } = useParams()
  const destination = mockDestinations.find((item) => item.slug === slug) ?? mockDestinations[0]

  return (
    <div className="space-y-6 pb-16">
      <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
        <img src={destination.image} alt={destination.city} className="h-72 w-full object-cover" />
        <div className="p-6">
          <h1 className="text-4xl font-black text-slate-900 dark:text-white">{destination.city}</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">{destination.description}</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t('aboutDestination')}</h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300">{destination.description}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800"><p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('bestTime')}</p><p className="mt-2 font-bold">{destination.bestTime}</p></div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800"><p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('averageDuration')}</p><p className="mt-2 font-bold">{destination.duration}</p></div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t('popularFlights')}</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex justify-between"><span>TAS → DXB</span><span>$320</span></div>
            <div className="flex justify-between"><span>TAS → IST</span><span>$290</span></div>
            <div className="flex justify-between"><span>TAS → LHR</span><span>$540</span></div>
          </div>
        </Card>
      </div>
    </div>
  )
}
