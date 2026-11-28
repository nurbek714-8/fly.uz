import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { useTranslation } from '../i18n'

export function Register() {
  const t = useTranslation()
  return (
    <div className="flex min-h-[70vh] items-center justify-center pb-16">
      <Card className="w-full max-w-lg p-8">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">{t('register')}</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Input label={t('firstName')} defaultValue="Ali" />
          <Input label={t('lastName')} defaultValue="Valiyev" />
          <Input label={t('email')} type="email" defaultValue="ali@example.com" className="md:col-span-2" />
          <Input label={t('phone')} defaultValue="+998 90 100 20 30" className="md:col-span-2" />
          <Input label={t('password')} type="password" defaultValue="password123" />
          <Input label={t('confirmPassword')} type="password" defaultValue="password123" />
          <label className="md:col-span-2 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300"><input type="checkbox" /> {t('agreeTerms')}</label>
          <div className="md:col-span-2">
            <Button className="w-full" size="lg">{t('register')}</Button>
          </div>
        </div>
        <p className="mt-4 text-center text-sm text-slate-600 dark:text-slate-300">{t('alreadyAccount')} <Link to="/login" className="font-semibold text-blue-600">{t('login')}</Link></p>
      </Card>
    </div>
  )
}
