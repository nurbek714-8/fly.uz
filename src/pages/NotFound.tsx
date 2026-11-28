import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { useTranslation } from '../i18n'

export function NotFound() {
  const t = useTranslation()
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center pb-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">404</p>
      <h1 className="mt-3 text-5xl font-black text-slate-900 dark:text-white">{t('pageNotFound')}</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-300">{t('pageNotFoundDescription')}</p>
      <Link to="/" className="mt-6 inline-block">
        <Button>{t('backHome')}</Button>
      </Link>
    </div>
  )
}
