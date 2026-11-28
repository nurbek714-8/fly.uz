import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { useTranslation } from '../i18n'

export function ForgotPassword() {
  const t = useTranslation()
  return (
    <div className="flex min-h-[60vh] items-center justify-center pb-16">
      <Card className="w-full max-w-md p-8">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">{t('forgotPassword')}</h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{t('forgotDescription')}</p>
        <div className="mt-6 space-y-4">
          <Input label={t('email')} type="email" defaultValue="user@example.com" />
          <Button className="w-full" size="lg">{t('resetLink')}</Button>
        </div>
      </Card>
    </div>
  )
}
