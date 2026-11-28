import { Link } from 'react-router-dom'
import { useTranslation } from '../../i18n'

export function Footer() {
  const t = useTranslation()
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <p className="text-2xl font-black text-slate-900 dark:text-white">FlyUz</p>
          <p className="mt-3 max-w-sm text-sm text-slate-600 dark:text-slate-300">
            {t('footerDescription')}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">{t('company')}</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li><Link to="/about">{t('about')}</Link></li>
            <li><Link to="/contact">{t('contact')}</Link></li>
            <li><Link to="/destinations">{t('navDestinations')}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">{t('support')}</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li><Link to="/faq">{t('faq')}</Link></li>
            <li><Link to="/terms">{t('terms')}</Link></li>
            <li><Link to="/privacy">{t('privacy')}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">{t('follow')}</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li>Instagram</li>
            <li>Telegram</li>
            <li>Facebook</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-5 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
        © 2026 FlyUz. {t('rights')}
      </div>
    </footer>
  )
}
