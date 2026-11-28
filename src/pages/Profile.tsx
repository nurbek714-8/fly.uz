import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Select } from '../components/ui/Select'
import { Button } from '../components/ui/Button'
import { useAppStore } from '../store/appStore'
import { useTranslation } from '../i18n'

export function Profile() {
  const language = useAppStore((state) => state.language)
  const setLanguage = useAppStore((state) => state.setLanguage)
  const t = useTranslation()
  return (
    <div className="space-y-6 pb-16">
      <Card className="p-6">
        <div className="flex items-center gap-5">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-2xl font-black text-white">AD</div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white">Aliyev Dilshod</h1>
            <p className="text-slate-500">dilshod@example.com</p>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t('profileDetails')}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Input label={t('fullName')} defaultValue="Aliyev Dilshod" />
            <Input label={t('email')} defaultValue="dilshod@example.com" />
            <Input label={t('phone')} defaultValue="+998 90 123 45 67" />
            <Input label={t('nationality')} defaultValue="Uzbek" />
            <Input label={t('passportInfo')} defaultValue="AA1234567" className="md:col-span-2" />
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t('preferences')}</h2>
          <div className="mt-5 space-y-4">
            <Select label={t('language')} value={language} onChange={(event) => setLanguage(event.target.value as 'uz' | 'ru' | 'en')}>
              <option value="uz">Uzbek</option>
              <option value="ru">Русский</option>
              <option value="en">English</option>
            </Select>
            <Select label={t('currency')} defaultValue="UZS">
              <option value="UZS">UZS</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </Select>
            <Button className="w-full">{t('saveChanges')}</Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
