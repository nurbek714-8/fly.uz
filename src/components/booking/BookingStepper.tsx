import { useTranslation } from '../../i18n'

const steps = [
  { id: 'flight', labelKey: 'stepFlight' },
  { id: 'seat', labelKey: 'stepSeat' },
  { id: 'passengers', labelKey: 'stepPassenger' },
  { id: 'services', labelKey: 'stepServices' },
  { id: 'payment', labelKey: 'stepPayment' },
] as const

type BookingStepperProps = {
  currentStep: number
}

export function BookingStepper({ currentStep }: BookingStepperProps) {
  const t = useTranslation()
  return (
    <div className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="flex flex-wrap items-center gap-2">
        {steps.map((step, index) => {
          const isActive = index === currentStep
          const isComplete = index < currentStep

          return (
            <div key={step.id} className="flex items-center gap-2">
              <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : isComplete
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300'
              }`}>
                {index + 1}
              </div>
              <span className={`text-sm font-medium ${isActive ? 'text-blue-600 dark:text-blue-300' : 'text-slate-500 dark:text-slate-300'}`}>
                {t(step.labelKey)}
              </span>
              {index < steps.length - 1 && (
                <div className="hidden h-px w-6 bg-slate-200 dark:bg-slate-700 sm:block" />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
