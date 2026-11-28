import { Link } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { useTranslation } from '../i18n'

export function BookingSuccess() {
  const t = useTranslation()
  return (
    <div className="space-y-6 pb-16">
      <Card className="p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300">✓</div>
        <h1 className="mt-6 text-3xl font-black text-slate-900 dark:text-white">{t('bookingSuccess')}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">{t('bookingReference')}: FU-2026-83921</p>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div><p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('passenger')}</p><p className="mt-2 text-lg font-bold">Aliyev Dilshod</p></div>
            <div><p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('flight')}</p><p className="mt-2 text-lg font-bold">TAS → DXB</p></div>
            <div><p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('seat')}</p><p className="mt-2 text-lg font-bold">12A</p></div>
            <div><p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('date')}</p><p className="mt-2 text-lg font-bold">2026-10-10</p></div>
            <div><p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('departure')}</p><p className="mt-2 text-lg font-bold">08:30</p></div>
            <div><p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('arrival')}</p><p className="mt-2 text-lg font-bold">11:50</p></div>
            <div className="sm:col-span-2"><p className="text-xs uppercase tracking-[0.2em] text-slate-500">{t('totalPaid')}</p><p className="mt-2 text-xl font-black text-blue-600">$395</p></div>
          </div>
        </Card>

        <Card className="p-5 text-center">
          <p className="text-sm font-semibold text-slate-500">{t('qrCode')}</p>
          <div className="mt-4 flex justify-center rounded-2xl bg-white p-3">
            <QRCodeSVG value="FU-2026-83921" size={180} />
          </div>
          <div className="mt-5 grid gap-2">
            <Link to="/booking/e-ticket/FU-2026-83921">
              <Button className="w-full">{t('electronicTicket')}</Button>
            </Link>
            <Button variant="secondary">{t('downloadTicket')}</Button>
            <Button variant="secondary">{t('pdfVersion')}</Button>
            <Button variant="secondary">{t('sendEmail')}</Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
