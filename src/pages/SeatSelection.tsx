import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { BookingStepper } from '../components/booking/BookingStepper'
import { createSeatMap } from '../data/mockData'
import { useAppStore } from '../store/appStore'
import { useTranslation } from '../i18n'

const seatColumns = ['A', 'B', 'C', 'D', 'E', 'F']

export function SeatSelection() {
  const t = useTranslation()
  const { bookingId } = useParams()
  const [seats, setSeats] = useState(createSeatMap())
  const selectedFlight = useAppStore((state) => state.selectedFlight)
  const selectedSeatIds = useAppStore((state) => state.selectedSeatIds)
  const setSelectedSeatIds = useAppStore((state) => state.setSelectedSeatIds)

  useEffect(() => {
    const seatMap = createSeatMap()
    setSeats(seatMap)
    const restored = selectedSeatIds.length > 0 ? selectedSeatIds : ['12A']
    setSelectedSeatIds(restored)
  }, [])

  const selectedSeat = seats.find((seat) => seat.id === selectedSeatIds[0])

  const summary = useMemo(() => {
    const total = selectedSeat?.price ?? 0
    return { total }
  }, [selectedSeat])

  const handleSeatClick = (seat: { id: string; status: string; type: string; price: number }) => {
    if (seat.status === 'occupied' || seat.status === 'blocked') return

    setSelectedSeatIds((current) => {
      const next = current.includes(seat.id) ? current.filter((id) => id !== seat.id) : [...current, seat.id]
      return next.slice(0, 1)
    })
  }

  return (
    <div className="space-y-6 pb-16">
      <BookingStepper currentStep={1} />
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-blue-600">{t('stepTwo')}</p>
            <h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">{t('seatTitle')}</h1>
          </div>
          <div className="text-right text-sm text-slate-500 dark:text-slate-300">
            <p>{t('selectedSeat')}: {selectedSeatIds[0] || '—'}</p>
            <p>{t('seatFee')}: ${summary.total}</p>
          </div>
        </div>

        <div className="overflow-x-auto pb-3">
          <div className="mx-auto min-w-[700px] rounded-[26px] border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800">
            <div className="mb-5 flex justify-center">
              <div className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300">{t('front')}</div>
            </div>
            <div className="mb-5 grid grid-cols-6 gap-3 text-center text-xs font-medium text-slate-500 dark:text-slate-300">
              {seatColumns.map((column) => (
                <div key={column}>{column}</div>
              ))}
            </div>

            <div className="space-y-3">
              {Array.from({ length: 30 }, (_, index) => index + 1).map((row) => (
                <div key={row} className="grid grid-cols-6 gap-3">
                  {seatColumns.map((column) => {
                    const seat = seats.find((item) => item.row === row && item.column === column)
                    if (!seat) return null
                    const isSelected = selectedSeatIds.includes(seat.id)
                    const color = seat.status === 'occupied' || seat.status === 'blocked'
                      ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                      : seat.type === 'premium'
                        ? 'bg-amber-100 text-amber-700 hover:bg-amber-200 dark:bg-amber-500/20 dark:text-amber-300'
                        : seat.type === 'extra-legroom'
                          ? 'bg-violet-100 text-violet-700 hover:bg-violet-200 dark:bg-violet-500/20 dark:text-violet-300'
                          : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300'

                    return (
                      <button
                        key={seat.id}
                        type="button"
                        onClick={() => handleSeatClick(seat)}
                        disabled={seat.status === 'occupied' || seat.status === 'blocked'}
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border text-xs font-semibold transition ${isSelected ? 'border-blue-600 bg-blue-600 text-white ring-2 ring-blue-500/20' : color}`}
                      >
                        {seat.id}
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-2"><span className="h-4 w-4 rounded bg-emerald-100 dark:bg-emerald-500/20" /> {t('available')}</div>
          <div className="flex items-center gap-2"><span className="h-4 w-4 rounded bg-blue-600" /> {t('selected')}</div>
          <div className="flex items-center gap-2"><span className="h-4 w-4 rounded bg-slate-300" /> {t('occupied')}</div>
          <div className="flex items-center gap-2"><span className="h-4 w-4 rounded bg-amber-100 dark:bg-amber-500/20" /> {t('premium')}</div>
          <div className="flex items-center gap-2"><span className="h-4 w-4 rounded bg-violet-100 dark:bg-violet-500/20" /> {t('extraLegroom')}</div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="p-5">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t('seatSummary')}</h2>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
              <span className="text-slate-500 dark:text-slate-300">{t('passengerOne')}</span>
              <span className="font-bold">{selectedSeatIds[0] || '—'}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
              <span>{t('seatFee')}</span>
              <span>${summary.total}</span>
            </div>
            <div className="flex items-center justify-between text-base font-bold text-slate-900 dark:text-white">
              <span>{t('total')}</span>
              <span>${(selectedFlight?.price ?? 320) + summary.total}</span>
            </div>
          </div>
        </Card>

        <div className="flex items-end justify-end">
          <Link to={`/booking/${bookingId}/passengers`}>
            <Button size="lg">{t('continue')}</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
