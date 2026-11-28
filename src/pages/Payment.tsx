import { CheckCircle2, XCircle } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { BookingStepper } from '../components/booking/BookingStepper'
import { useTranslation } from '../i18n'

export function Payment() {
  const t = useTranslation()
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')

  return (
    <div className="space-y-6 pb-16">
      <BookingStepper currentStep={4} />
      <div className="flex min-h-[60vh] items-center justify-center">
      <Card className="w-full max-w-lg p-8 text-center">
        {status === 'loading' && (
          <>
            <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
            <h1 className="mt-6 text-2xl font-black text-slate-900 dark:text-white">{t('processingPayment')}</h1>
            <p className="mt-3 text-slate-600 dark:text-slate-300">{t('pleaseWait')}</p>
            <Button className="mt-6" onClick={() => setStatus('success')}>{t('simulatePayment')}</Button>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300">
              <CheckCircle2 size={30} />
            </div>
            <h1 className="mt-6 text-2xl font-black text-slate-900 dark:text-white">{t('paymentSuccess')}</h1>
            <p className="mt-3 text-slate-600 dark:text-slate-300">{t('bookingCreated')}</p>
            <Link to="/booking/success/FU-2026-83921" className="mt-6 block">
              <Button className="w-full">{t('viewBooking')}</Button>
            </Link>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-300">
              <XCircle size={30} />
            </div>
            <h1 className="mt-6 text-2xl font-black text-slate-900 dark:text-white">{t('paymentFailed')}</h1>
            <p className="mt-3 text-slate-600 dark:text-slate-300">{t('retry')}</p>
            <Button className="mt-6" onClick={() => setStatus('loading')}>{t('retry')}</Button>
          </>
        )}
      </Card>
      </div>
    </div>
  )
}
