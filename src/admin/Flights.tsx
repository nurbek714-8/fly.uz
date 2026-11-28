import { Card } from '../components/ui/Card'

export function AdminFlights() {
  return (
    <div className="space-y-6 pb-16">
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Flights management</h1>
      </div>
      <Card className="p-6">
        <p className="text-slate-600 dark:text-slate-300">Admin form for flights, pricing, status, aircraft, and seat count would be placed here.</p>
      </Card>
    </div>
  )
}
