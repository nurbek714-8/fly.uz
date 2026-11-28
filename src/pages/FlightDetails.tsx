import { ArrowRight, ShieldCheck } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { mockFlights } from '../data/mockData'
import { useTranslation } from '../i18n'

export function FlightDetailsPage() {
  const t = useTranslation()
  const { id } = useParams()
  const flight = mockFlights.find((item) => item.id === id) ?? mockFlights[0]

  return (
    <div className="space-y-6 pb-16">
      <div className="rounded-[28px] bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white shadow-soft md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-blue-100">{t('flightDetails')}</p>
            <h1 className="mt-2 text-3xl font-black">{flight.fromCode} → {flight.toCode}</h1>
          </div>
          <div className="rounded-2xl bg-white/10 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.22em] text-blue-100">{t('price')}</p>
            <p className="text-3xl font-black">${flight.price}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <Card className="p-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-5 dark:border-slate-700">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-slate-800 dark:text-blue-300">{flight.airline.slice(0, 2).toUpperCase()}</div>
              <div>
                <p className="text-lg font-bold text-slate-900 dark:text-white">{flight.airline}</p>
                <p className="text-sm text-slate-500">{flight.flightNumber} • {flight.aircraft}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300">
              <ShieldCheck size={14} /> {t('refundable')}
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('departure')}</p>
              <p className="mt-2 text-2xl font-black text-slate-900 dark:text-white">{flight.fromCode}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">{flight.cityFrom}, {flight.from}</p>
              <p className="mt-2 text-sm font-medium">{t('terminal')} 2</p>
              <p className="text-sm">{new Date(flight.departure).toLocaleString()}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('arrival')}</p>
              <p className="mt-2 text-2xl font-black text-slate-900 dark:text-white">{flight.toCode}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">{flight.cityTo}, {flight.to}</p>
              <p className="mt-2 text-sm font-medium">{t('terminal')} 1</p>
              <p className="text-sm">{new Date(flight.arrival).toLocaleString()}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('duration')}</p>
              <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{flight.duration}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('baggage')}</p>
              <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{flight.baggage}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('meal')}</p>
              <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{t('included')}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('stops')}</p>
              <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{flight.stops === 0 ? t('direct') : `${flight.stops} ${t('oneStop')}`}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t('priceBreakdown')}</h3>
          <div className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex justify-between"><span>{t('baseFare')}</span><span>$300</span></div>
            <div className="flex justify-between"><span>{t('taxes')}</span><span>$35</span></div>
            <div className="flex justify-between"><span>{t('baggage')}</span><span>$20</span></div>
            <div className="flex justify-between"><span>{t('seatFee')}</span><span>$25</span></div>
            <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-700">
              <div className="flex justify-between text-base font-bold text-slate-900 dark:text-white"><span>{t('total')}</span><span>${flight.price}</span></div>
            </div>
          </div>
          <Link to={`/booking/${flight.id}/seats`} className="mt-6 block">
            <Button className="w-full justify-center" size="lg">{t('seatSelect')} <ArrowRight size={16} className="ml-2" /></Button>
          </Link>
        </Card>
      </div>
    </div>
  )
}
