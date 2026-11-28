import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Card } from '../components/ui/Card'
import { BookingStepper } from '../components/booking/BookingStepper'
import { useTranslation } from '../i18n'
import { useNavigate, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { useAppStore } from '../store/appStore'

const passengerSchema = z.object({
  firstName: z.string().min(1, 'Ismni kiriting'),
  lastName: z.string().min(1, 'Familiyani kiriting'),
  dateOfBirth: z.string().min(1, 'Tug‘ilgan kunni kiriting'),
  gender: z.string().min(1, 'Jinsni tanlang'),
  nationality: z.string().min(1, 'Millatni kiriting'),
  passportNumber: z.string().min(6, 'Passport raqami noto‘g‘ri'),
  passportExpiry: z.string().min(1, 'Passport muddati kiriting'),
  phone: z.string().min(1, 'Telefon raqamini kiriting'),
  email: z.string().email('Email noto‘g‘ri'),
})

type PassengerFormValues = z.infer<typeof passengerSchema>

export function PassengerInformation() {
  const t = useTranslation()
  const navigate = useNavigate()
  const { bookingId } = useParams()
  const user = useAppStore((state) => state.user)
  const setPassengers = useAppStore((state) => state.setPassengers)

  useEffect(() => {
    if (!user) navigate('/register')
  }, [navigate, user])

  const { register, handleSubmit, formState: { errors } } = useForm<PassengerFormValues>({
    resolver: zodResolver(passengerSchema),
    defaultValues: {
      firstName: user?.name.split(' ')[0] ?? '',
      lastName: user?.name.split(' ').slice(1).join(' ') ?? '',
      email: user?.email ?? '',
      nationality: 'uzb',
    },
  })

  const onSubmit = (data: PassengerFormValues) => {
    setPassengers([{
      id: `passenger-${Date.now()}`,
      ...data,
      type: 'adult',
    }])
    navigate(`/booking/${bookingId ?? 'new'}/addons`)
  }

  return (
    <div className="space-y-6 pb-16">
      <BookingStepper currentStep={2} />
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
        <p className="text-xs uppercase tracking-[0.22em] text-blue-600">{t('stepThree')}</p>
        <h1 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">{t('passengerTitle')}</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="p-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t('passengerOne')}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Input label={t('firstName')} {...register('firstName')} error={errors.firstName?.message} />
            <Input label={t('lastName')} {...register('lastName')} error={errors.lastName?.message} />
            <Input label={t('dateOfBirth')} type="date" {...register('dateOfBirth')} error={errors.dateOfBirth?.message} />
            <select className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white" {...register('gender')}>
              <option value="">{t('gender')}</option>
              <option value="male">{t('male')}</option>
              <option value="female">{t('female')}</option>
            </select>
            <Input label={t('nationality')} {...register('nationality')} error={errors.nationality?.message} />
            <Input label={t('passportNumber')} {...register('passportNumber')} error={errors.passportNumber?.message} />
            <Input label={t('passportExpiry')} type="date" {...register('passportExpiry')} error={errors.passportExpiry?.message} />
            <Input label={t('phone')} {...register('phone')} error={errors.phone?.message} />
            <div className="md:col-span-2">
              <Input label={t('email')} type="email" {...register('email')} error={errors.email?.message} />
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <Button type="submit">{t('saveContinue')}</Button>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{t('bookingSummary')}</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex justify-between"><span>{t('route')}</span><span>TAS → DXB</span></div>
            <div className="flex justify-between"><span>{t('date')}</span><span>2026-10-10</span></div>
            <div className="flex justify-between"><span>{t('passengers')}</span><span>1</span></div>
            <div className="flex justify-between"><span>{t('seat')}</span><span>12A</span></div>
            <div className="flex justify-between"><span>{t('total')}</span><span className="font-bold text-slate-900 dark:text-white">$395</span></div>
          </div>
        </Card>
      </form>
    </div>
  )
}
