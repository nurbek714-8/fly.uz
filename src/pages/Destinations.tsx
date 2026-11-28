import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { mockDestinations } from '../data/mockData'
import { useTranslation } from '../i18n'

export function Destinations() {
  const t = useTranslation()

  return (
    <div className="space-y-6 pb-16">
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">{t('navDestinations')}</h1>
      </div>

      <div className="space-y-5">
        {mockDestinations.map((destination) => (
          <Link key={destination.slug} to={`/destinations/${destination.slug}`} className="block">
            <Card className="overflow-hidden border border-slate-200 bg-slate-50/80 p-0 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/80">
              <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <p className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">{destination.city}</p>
                  <p className="mt-2 text-base text-slate-600 dark:text-slate-300">{destination.country}</p>
                  <div className="mt-6 flex items-center justify-between gap-6">
                    <div className="inline-flex items-center gap-2 text-base font-medium text-blue-600 dark:text-blue-400">
                      {t('view')} <ArrowRight size={18} />
                    </div>
                    <span className="text-right text-xl font-bold text-blue-600 dark:text-blue-400">
                      {t('fromPrice')} ${destination.priceFrom}
                    </span>
                  </div>
                </div>

                <div className="w-full sm:w-[250px]">
                  <img
                    src={destination.image}
                    alt={destination.city}
                    className="h-28 w-full rounded-2xl object-cover sm:h-32"
                  />
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
