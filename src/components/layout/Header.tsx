import { useState } from 'react'
import { Menu, Moon, Sun, LogOut, Plane } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useAppStore } from '../../store/appStore'
import { useTranslation } from '../../i18n'
import { MobileMenu } from './MobileMenu'

export function Header() {
  const { user, darkMode, toggleDarkMode, logout, language, setLanguage } = useAppStore()
  const t = useTranslation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const navItems = [
    { label: t('navHome'), to: '/' },
    { label: t('navFlights'), to: '/flights' },
    { label: t('navDestinations'), to: '/destinations' },
    { label: t('navBookings'), to: '/my-bookings' },
    { label: t('navHelp'), to: '/faq' },
  ]
  const languageOptions = [
    { code: 'uz', label: 'UZ' },
    { code: 'ru', label: 'RU' },
    { code: 'en', label: 'EN' },
  ] as const

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
            <Plane size={18} />
          </div>
          <div>
            <Link to="/" className="text-xl font-black tracking-tight text-slate-900 dark:text-white">FlyUz</Link>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">{t('slogan')}</p>
          </div>
        </div>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800">
            {languageOptions.map((option) => (
              <button
                key={option.code}
                type="button"
                aria-label={`Select ${option.code.toUpperCase()} language`}
                onClick={() => setLanguage(option.code)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  language === option.code
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <button onClick={toggleDarkMode} className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {user ? (
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">A</div>
              <div className="text-left">
                <p className="text-xs text-slate-500">{t('profile')}</p>
                <p className="text-sm font-medium text-slate-800 dark:text-white">{user.name}</p>
              </div>
              <button onClick={logout} className="ml-2 text-slate-500 hover:text-red-500"><LogOut size={15} /></button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">{t('login')}</Link>
              <Link to="/register" className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700">{t('register')}</Link>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button onClick={toggleDarkMode} className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button onClick={() => setMobileOpen(true)} className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <Menu size={18} />
          </button>
        </div>
      </div>
    </header>
    <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
