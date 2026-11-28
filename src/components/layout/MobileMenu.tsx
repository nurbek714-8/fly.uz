import { X, Plane, Home, Search, MapPinned, Ticket, HelpCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAppStore } from '../../store/appStore'
import { useTranslation } from '../../i18n'

type MobileMenuProps = {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const language = useAppStore((state) => state.language)
  const setLanguage = useAppStore((state) => state.setLanguage)
  const t = useTranslation()
  const navItems = [
    { label: t('navHome'), to: '/', icon: Home },
    { label: t('navFlights'), to: '/flights', icon: Search },
    { label: t('navDestinations'), to: '/destinations', icon: MapPinned },
    { label: t('navBookings'), to: '/my-bookings', icon: Ticket },
    { label: t('navHelp'), to: '/faq', icon: HelpCircle },
  ]

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[60] bg-slate-950/60 backdrop-blur-sm lg:hidden" onClick={onClose}>
      <div className="ml-auto h-full w-[82%] max-w-sm bg-white p-5 shadow-2xl dark:bg-slate-900" onClick={(e) => e.stopPropagation()}>
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Plane size={18} />
            </div>
            <p className="text-xl font-black text-slate-900 dark:text-white">FlyUz</p>
          </div>
          <button onClick={onClose} className="rounded-xl border border-slate-200 p-2 dark:border-slate-700">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-2">
          {navItems.map(({ label, to, icon: Icon }) => (
            <Link key={to} to={to} onClick={onClose} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </div>

        <div className="mt-8 space-y-2 border-t border-slate-200 pt-5 dark:border-slate-700">
          <div className="flex justify-center gap-2 pb-2" aria-label="Choose language">
            {(['uz', 'ru', 'en'] as const).map((code) => (
              <button key={code} type="button" onClick={() => setLanguage(code)} aria-pressed={language === code} className={`rounded-lg px-4 py-2 text-sm font-semibold ${language === code ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <Link to="/login" onClick={onClose} className="block rounded-xl bg-slate-100 px-3 py-3 text-center font-semibold text-slate-800 dark:bg-slate-800 dark:text-white">{t('login')}</Link>
          <Link to="/register" onClick={onClose} className="block rounded-xl bg-blue-600 px-3 py-3 text-center font-semibold text-white">{t('register')}</Link>
        </div>
      </div>
    </div>
  )
}
