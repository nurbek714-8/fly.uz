import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { useTranslation } from '../i18n'
import { useAppStore } from '../store/appStore'

const loginSchema = z.object({
  email: z.string().email('Email noto‘g‘ri'),
  password: z.string().min(1, 'Parolni kiriting'),
})
type LoginValues = z.infer<typeof loginSchema>

export function Login() {
  const t = useTranslation()
  const navigate = useNavigate()
  const login = useAppStore((state) => state.login)
  const { register, handleSubmit, setError, formState: { errors } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = (data: LoginValues) => {
    if (!login(data.email, data.password)) {
      setError('password', { message: 'Email yoki parol noto‘g‘ri' })
      return
    }
    navigate('/')
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center pb-16">
      <Card className="w-full max-w-md p-8">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">{t('login')}</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <Input label={t('email')} type="email" {...register('email')} error={errors.email?.message} />
          <Input label={t('password')} type="password" {...register('password')} error={errors.password?.message} />
          <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
            <label className="flex items-center gap-2"><input type="checkbox" /> {t('rememberMe')}</label>
            <Link to="/forgot-password" className="text-blue-600">{t('forgotPassword')}</Link>
          </div>
          <Button type="submit" className="w-full" size="lg">{t('login')}</Button>
          <Button variant="secondary" className="w-full">{t('googleLogin')}</Button>
          <p className="text-center text-sm text-slate-600 dark:text-slate-300">{t('noAccount')} <Link to="/register" className="font-semibold text-blue-600">{t('register')}</Link></p>
        </form>
      </Card>
    </div>
  )
}
