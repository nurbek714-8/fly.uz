import { Card } from '../components/ui/Card'

export function AdminBookings() {
  return (
    <div className="space-y-6 pb-16">
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Bookings</h1>
      </div>

      <div className="grid gap-5">
        {[
          ['FU-2026-83921', 'TAS → DXB', 'Upcoming', '$395'],
          ['FU-2026-32411', 'TAS → IST', 'Completed', '$260'],
          ['FU-2026-20191', 'TAS → LHR', 'Cancelled', '$540'],
        ].map(([id, route, status, price]) => (
          <Card key={id} className="flex items-center justify-between p-5">
            <div>
              <p className="text-lg font-bold text-slate-900 dark:text-white">{id}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">{route}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">{status}</span>
              <span className="text-lg font-bold text-slate-900 dark:text-white">{price}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
