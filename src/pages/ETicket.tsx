import { Printer, Download, Mail, Plane } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { useTranslation } from '../i18n'

export function ETicket() {
  const t = useTranslation()
  const printTicket = () => {
    if (typeof window !== 'undefined') {
      window.print()
    }
  }

  return (
    <div className="space-y-6 pb-16">
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <p className="text-xs uppercase tracking-[0.22em] text-blue-600">E-ticket</p>
        <h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">{t('electronicTicket')}</h1>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
                <Plane size={20} />
              </div>
              <div>
                <p className="text-xl font-black">FlyUz</p>
                <p className="text-xs uppercase tracking-[0.18em] text-blue-100">{t('boardingPass')}</p>
              </div>
            </div>
            <div className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em]">{t('confirmed')}</div>
          </div>
        </div>

        <div className="grid gap-6 p-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{t('passenger')}</p>
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">Aliyev Dilshod</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{t('bookingReference')}</p>
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">FU-2026-83921</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{t('flight')}</p>
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">HH-201</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{t('seat')}</p>
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">12A</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{t('from')}</p>
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">TAS</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">Tashkent</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{t('to')}</p>
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">DXB</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">Dubai</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{t('date')}</p>
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">2026-10-10</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{t('boarding')}</p>
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">07:40</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{t('gate')}</p>
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">A12</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{t('terminal')}</p>
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">T2</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{t('baggage')}</p>
                <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">23 kg</p>
              </div>
            </div>
          </div>

          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-700 dark:bg-slate-800">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{t('qrCode')}</p>
            <div className="mt-4 flex justify-center rounded-2xl bg-white p-3">
              <QRCodeSVG value="FU-2026-83921" size={160} />
            </div>
            <div className="mt-4 h-10 rounded-lg border border-dashed border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900" />
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-slate-500">{t('boardingPassLabel')}</p>
          </div>
        </div>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Button onClick={printTicket} className="gap-2"><Printer size={16} /> {t('print')}</Button>
        <Button variant="secondary" className="gap-2"><Download size={16} /> {t('downloadPdf')}</Button>
        <Button variant="secondary" className="gap-2"><Mail size={16} /> {t('sendEmail')}</Button>
      </div>
    </div>
  )
}
