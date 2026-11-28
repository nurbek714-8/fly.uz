import type { ReactNode } from 'react'

type SummaryItem = {
  label: string
  value: string
}

type BookingSummaryProps = {
  title?: string
  items: SummaryItem[]
  total?: string
  action?: ReactNode
}

export function BookingSummary({ title = 'Booking summary', items, total, action }: BookingSummaryProps) {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
      <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between gap-4">
            <span>{item.label}</span>
            <span className="text-right font-medium text-slate-800 dark:text-slate-100">{item.value}</span>
          </div>
        ))}

        {total && (
          <div className="border-t border-slate-200 pt-3 text-base font-bold text-slate-900 dark:border-slate-700 dark:text-white">
            <div className="flex items-center justify-between gap-4">
              <span>Total</span>
              <span>{total}</span>
            </div>
          </div>
        )}
      </div>

      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
