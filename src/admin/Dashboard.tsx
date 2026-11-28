import { Card } from '../components/ui/Card'

export function Dashboard() {
  return (
    <div className="space-y-6 pb-16">
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Admin Dashboard</h1>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {[
          ['Total bookings', '1,248'],
          ['Revenue', '$84.2k'],
          ['Customers', '8,500'],
          ['Flights', '96'],
        ].map(([label, value]) => (
          <Card key={label} className="p-5">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-3 text-3xl font-black text-slate-900 dark:text-white">{value}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
