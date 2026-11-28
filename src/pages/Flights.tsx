import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, Star } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { mockFlights } from '../data/mockData'
import { useTranslation } from '../i18n'

export function Flights() {
  const t = useTranslation()
  const [searchParams] = useSearchParams()
  const [sort, setSort] = useState('cheapest')

  const flights = useMemo(() => {
    const from = searchParams.get('from') || 'TAS'
    const to = searchParams.get('to') || 'DXB'
    const departure = searchParams.get('departure') || '2026-10-10'
    const adults = Number(searchParams.get('adults') || 1)

    const filtered = mockFlights.filter((flight) =>
      flight.fromCode === from && flight.toCode === to && flight.departure.startsWith(departure),
    )

    const sorted = [...filtered]
    if (sort === 'cheapest') sorted.sort((a, b) => a.price - b.price)
    if (sort === 'fastest') sorted.sort((a, b) => Number.parseInt(a.duration) - Number.parseInt(b.duration))
    if (sort === 'best') sorted.sort((a, b) => b.rating - a.rating)

    return adults > 0 ? sorted : []
  }, [searchParams, sort])

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-col gap-4 rounded-[28px] bg-slate-100 p-5 dark:bg-slate-900 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-blue-600">{t('searchResults')}</p>
          <h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">TAS → DXB</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <SlidersHorizontal size={15} />
            {t('filter')}
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800">
            <option value="cheapest">{t('cheapest')}</option>
            <option value="fastest">{t('fastest')}</option>
            <option value="best">{t('best')}</option>
          </select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <aside className="space-y-5 rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{t('stops')}</h3>
            <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {[t('direct'), t('oneStop'), t('twoStops')].map((item) => (
                <label key={item} className="flex items-center gap-2"><input type="checkbox" /> {item}</label>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{t('airlines')}</h3>
            <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {['Qanot Sharq', 'Turkish Airlines', 'Emirates'].map((item) => (
                <label key={item} className="flex items-center gap-2"><input type="checkbox" /> {item}</label>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{t('priceRange')}</h3>
            <input type="range" min={200} max={900} className="mt-3 w-full" />
          </div>
        </aside>

        <div className="space-y-5">
          {flights.length === 0 ? (
            <div className="rounded-[28px] border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{t('noFlights')}</h2>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{t('tryAnotherSearch')}</p>
              <Link to="/" className="mt-5 inline-block"><Button>{t('changeSearch')}</Button></Link>
            </div>
          ) : (
            flights.map((flight) => (
              <Card key={flight.id} className="p-0 overflow-hidden">
                <div className="grid gap-4 p-5 md:grid-cols-[1.5fr_1fr] md:items-center">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-lg font-black text-blue-700 dark:bg-slate-800 dark:text-blue-300">{flight.airline.slice(0, 2).toUpperCase()}</div>
                    <div>
                      <p className="text-lg font-bold text-slate-900 dark:text-white">{flight.airline}</p>
                      <p className="text-sm text-slate-500">{flight.flightNumber} • {flight.aircraft}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 md:justify-end">
                    <div className="text-right">
                      <p className="text-2xl font-black text-slate-900 dark:text-white">${flight.price}</p>
                    </div>
                    <Link to={`/flight/${flight.id}`}>
                      <Button>{t('choose')}</Button>
                    </Link>
                  </div>
                </div>

                <div className="border-t border-slate-200 p-5 dark:border-slate-700">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4 text-slate-700 dark:text-slate-200">
                      <div>
                        <p className="text-sm text-slate-500">{t('departure')}</p>
                        <p className="text-2xl font-bold">{flight.fromCode}</p>
                        <p className="text-sm">{new Date(flight.departure).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="text-xs text-slate-500">{flight.duration}</div>
                        <div className="my-2 h-px w-20 bg-slate-300 dark:bg-slate-600" />
                        <div className="text-xs text-slate-500">{flight.stops === 0 ? t('direct') : `${flight.stops} ${t('oneStop')}`}</div>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">{t('arrival')}</p>
                        <p className="text-2xl font-bold">{flight.toCode}</p>
                        <p className="text-sm">{new Date(flight.arrival).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                      <Star size={14} className="fill-yellow-400 text-yellow-400" /> {flight.rating}
                      <span>•</span>
                      <span>{flight.baggage}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
