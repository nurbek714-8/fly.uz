import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { useTranslation } from '../i18n'

export function Login() {
  const t = useTranslation()
  return (
    <div className="flex min-h-[70vh] items-center justify-center pb-16">
      <Card className="w-full max-w-md p-8">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">{t('login')}</h1>
        <div className="mt-6 space-y-4">
          <Input label={t('email')} type="email" defaultValue="user@example.com" />
          <Input label={t('password')} type="password" defaultValue="password123" />
          <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
            <label className="flex items-center gap-2"><input type="checkbox" /> {t('rememberMe')}</label>
            <Link to="/forgot-password" className="text-blue-600">{t('forgotPassword')}</Link>
          </div>
          <Button className="w-full" size="lg">{t('login')}</Button>
          <Button variant="secondary" className="w-full">{t('googleLogin')}</Button>
          <p className="text-center text-sm text-slate-600 dark:text-slate-300">{t('noAccount')} <Link to="/register" className="font-semibold text-blue-600">{t('register')}</Link></p>
        </div>
      </Card>
    </div>
  )
}
