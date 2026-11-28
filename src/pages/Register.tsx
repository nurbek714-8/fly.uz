import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { useTranslation } from '../i18n'
import { useAppStore } from '../store/appStore'

const registerSchema = z.object({
  firstName: z.string().min(2, 'Ism kamida 2 belgidan iborat bo‘lsin'),
  lastName: z.string().min(2, 'Familiya kamida 2 belgidan iborat bo‘lsin'),
  email: z.string().email('Email noto‘g‘ri'),
  phone: z.string().min(9, 'Telefon raqamini kiriting'),
  password: z.string().min(6, 'Parol kamida 6 belgidan iborat bo‘lsin'),
  confirmPassword: z.string(),
  agreeTerms: z.boolean().refine((value) => value, 'Foydalanish shartlariga rozilik bering'),
}).refine((value) => value.password === value.confirmPassword, {
  message: 'Parollar bir xil bo‘lishi kerak',
  path: ['confirmPassword'],
})

type RegisterValues = z.infer<typeof registerSchema>

export function Register() {
  const t = useTranslation()
  const navigate = useNavigate()
  const registerUser = useAppStore((state) => state.registerUser)
  const { register, handleSubmit, setError, formState: { errors } } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = (data: RegisterValues) => {
    const created = registerUser({
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      password: data.password,
    })
    if (!created) {
      setError('email', { message: 'Bu email allaqachon ro‘yxatdan o‘tgan' })
      return
    }
    navigate('/')
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center pb-16">
      <Card className="w-full max-w-lg p-8">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">{t('register')}</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4 md:grid-cols-2">
          <Input label={t('firstName')} {...register('firstName')} error={errors.firstName?.message} />
          <Input label={t('lastName')} {...register('lastName')} error={errors.lastName?.message} />
          <Input label={t('email')} type="email" {...register('email')} error={errors.email?.message} className="md:col-span-2" />
          <Input label={t('phone')} {...register('phone')} error={errors.phone?.message} className="md:col-span-2" />
          <Input label={t('password')} type="password" {...register('password')} error={errors.password?.message} />
          <Input label={t('confirmPassword')} type="password" {...register('confirmPassword')} error={errors.confirmPassword?.message} />
          <label className="md:col-span-2 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <input type="checkbox" {...register('agreeTerms')} /> {t('agreeTerms')}
          </label>
          {errors.agreeTerms && <p className="md:col-span-2 text-xs text-red-500">{errors.agreeTerms.message}</p>}
          <div className="md:col-span-2">
            <Button type="submit" className="w-full" size="lg">{t('register')}</Button>
          </div>
        </form>
        <p className="mt-4 text-center text-sm text-slate-600 dark:text-slate-300">{t('alreadyAccount')} <Link to="/login" className="font-semibold text-blue-600">{t('login')}</Link></p>
      </Card>
    </div>
  )
}
