import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useAppStore } from '../store/appStore'
import { useTranslation } from '../i18n'

export function MyBookings() {
  const bookings = useAppStore((state) => state.bookings)
  const t = useTranslation()

  return (
    <div className="space-y-6 pb-16">
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <p className="text-xs uppercase tracking-[0.22em] text-blue-600">{t('navBookings')}</p>
        <h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">{t('navBookings')}</h1>
      </div>

      <div className="grid gap-5">
        {bookings.map((booking) => (
          <Card key={booking.id} className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('bookingId')}</p>
              <p className="mt-1 text-xl font-bold text-slate-900 dark:text-white">{booking.id}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{booking.route} • {booking.date}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">{booking.status}</span>
              <span className="text-sm text-slate-500">{t('seat')}: {booking.seat}</span>
              <span className="text-lg font-bold text-slate-900 dark:text-white">${booking.price}</span>
            </div>
            <Link to={`/booking/details/${booking.id}`}>
              <Button variant="secondary">{t('view')}</Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  )
}
