import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { BookingStepper } from '../components/booking/BookingStepper'
import { useTranslation } from '../i18n'

export function Checkout() {
  const t = useTranslation()
  return (
    <div className="space-y-6 pb-16">
      <BookingStepper currentStep={4} />
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <p className="text-xs uppercase tracking-[0.22em] text-blue-600">{t('stepFive')}</p>
        <h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">{t('checkout')}</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="p-6">
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t('contactInfo')}</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <Input label={t('email')} type="email" defaultValue="user@example.com" />
                <Input label={t('phone')} defaultValue="+998 90 123 45 67" />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t('billingInfo')}</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <Input label={t('country')} defaultValue="Uzbekistan" />
                <Input label={t('city')} defaultValue="Tashkent" />
                <div className="md:col-span-2">
                  <Input label={t('address')} defaultValue="Amir Temur Street 12" />
                </div>
                <Input label={t('postalCode')} defaultValue="100003" />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t('paymentMethod')}</h2>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {[t('card'), 'Payme', 'Click', 'Uzum Bank', 'Apple Pay', 'Google Pay'].map((method) => (
                  <button type="button" key={method} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    {method}
                  </button>
                ))}
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
                  <Input label={t('cardNumber')} defaultValue="4242 4242 4242 4242" />
                </div>
                <Input label="MM/YY" defaultValue="12/29" />
                <Input label="CVV" defaultValue="123" />
                <div className="md:col-span-2">
                  <Input label={t('cardholder')} defaultValue="Aliyev Dilshod" />
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t('bookingSummary')}</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex justify-between"><span>{t('flight')}</span><span>TAS → DXB</span></div>
            <div className="flex justify-between"><span>{t('passengers')}</span><span>1</span></div>
            <div className="flex justify-between"><span>{t('seats')}</span><span>12A</span></div>
            <div className="flex justify-between"><span>{t('baseFare')}</span><span>$300</span></div>
            <div className="flex justify-between"><span>{t('taxes')}</span><span>$35</span></div>
            <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900 dark:border-slate-700 dark:text-white"><span>{t('total')}</span><span>$395</span></div>
          </div>
          <Link to="/payment" className="mt-6 block">
            <Button className="w-full" size="lg">{t('pay')}</Button>
          </Link>
          <p className="mt-3 text-center text-xs text-slate-500">{t('paymentSecure')}</p>
        </Card>
      </div>
    </div>
  )
}
