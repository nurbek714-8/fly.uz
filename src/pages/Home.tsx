import { ArrowRight, MapPinned, ShieldCheck, Ticket, Plane, CheckCircle2, BadgePercent } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { mockDestinations } from '../data/mockData'
import { useAppStore } from '../store/appStore'

const translations = {
  uz: {
    heroTitle: 'Dunyoning istalgan nuqtasiga uching',
    heroSubtitle: 'Arzon va qulay aviachipta toping, o‘rindiqingizni tanlang va bir necha daqiqada buyurtma qiling.',
    from: 'Qayerdan',
    to: 'Qayerga',
    originCity: 'Toshkent',
    destinationCity: 'Dubai',
    departure: 'Ketish',
    return: 'Qaytish',
    passengers: 'Yo‘lovchilar',
    departureDate: '10 Okt',
    returnDate: '20 Okt',
    passengerSummary: '1 Katta',
    searchButton: 'Reyslarni qidirish',
    popular: 'Mashhur yo‘nalishlar',
    why: 'Nega FlyUz?',
    works: 'Qanday ishlaydi',
    offers: 'Maxsus takliflar',
    airlines: 'Mashhur aviakompaniyalar',
    faq: 'Tez-tez so‘raladigan savollar',
    featureTitles: ['Eng yaxshi narxlar', 'Oson bron qilish', 'O‘rindiqni tanlang', '24/7 yordam'],
    featureDescriptions: ['Arzon va raqobatbardosh narxlar', 'Bir necha bosqichda tez bron qiling', 'Aniq joyingizni o‘zingiz tanlang', 'Har doim yordam berishga tayyormiz'],
    howSteps: ['Reysni qidiring', 'Reysni tanlang', 'O‘rindiqni tanlang', 'Yo‘lovchi ma’lumotlarini kiriting', 'To‘lov qiling', 'Elektron chipta oling'],
    faqItems: ['Qayerdan uchishni tanlashim mumkinmi?', 'O‘rindiqni keyinroq tanlasam bo‘ladimi?', 'Buyurtmam himoyalanganmi?', 'Chiptani PDF yoki email orqali olamanmi?'],
    priceFrom: 'dan', viewLink: 'Ko‘rish', offerDiscount: '40% gacha chegirma', offerTitle: 'Dubai sayohati', offerRoute: 'Toshkent → Dubai', offerButton: 'Ko‘rish',
    dealOffers: [
      { discount: '40% gacha chegirma', title: 'Dubai sayohati', route: 'Toshkent → Dubai', price: '$299', button: 'Ko‘rish' },
      { discount: '30% gacha chegirma', title: 'Istanbul sayohati', route: 'Toshkent → Istanbul', price: '$249', button: 'Ko‘rish' },
      { discount: '35% gacha chegirma', title: 'Dubai & Abu Dhabi', route: 'Toshkent → Abu Dhabi', price: '$319', button: 'Ko‘rish' },
      { discount: '25% gacha chegirma', title: 'Doha safari', route: 'Toshkent → Doha', price: '$269', button: 'Ko‘rish' },
      { discount: '28% gacha chegirma', title: 'Bangkok sayohati', route: 'Toshkent → Bangkok', price: '$399', button: 'Ko‘rish' },
      { discount: '20% gacha chegirma', title: 'London aksiyasi', route: 'Toshkent → London', price: '$459', button: 'Ko‘rish' },
    ],
  },
  ru: {
    heroTitle: 'Летите в любую точку мира',
    heroSubtitle: 'Находите выгодные авиабилеты, выбирайте место и оформляйте бронь за несколько минут.',
    from: 'Откуда',
    to: 'Куда',
    originCity: 'Ташкент',
    destinationCity: 'Дубай',
    departure: 'Туда',
    return: 'Обратно',
    passengers: 'Пассажиры',
    departureDate: '10 окт',
    returnDate: '20 окт',
    passengerSummary: '1 Взрослый',
    searchButton: 'Найти рейсы',
    popular: 'Популярные направления',
    why: 'Почему FlyUz?',
    works: 'Как это работает',
    offers: 'Специальные предложения',
    airlines: 'Популярные авиакомпании',
    faq: 'Часто задаваемые вопросы',
    featureTitles: ['Лучшие цены', 'Простое бронирование', 'Выбор места', 'Поддержка 24/7'],
    featureDescriptions: ['Выгодные и конкурентные тарифы', 'Быстрое бронирование за несколько шагов', 'Выберите удобное место в самолёте', 'Всегда готовы помочь путешественникам'],
    howSteps: ['Найдите рейс', 'Выберите рейс', 'Выберите место', 'Введите данные пассажира', 'Оплатите заказ', 'Получите электронный билет'],
    faqItems: ['Как выбрать город вылета?', 'Можно выбрать место позже?', 'Моё бронирование защищено?', 'Можно получить билет в PDF или по email?'],
    priceFrom: 'от', viewLink: 'Подробнее', offerDiscount: 'Скидка до 40%', offerTitle: 'Путешествие в Дубай', offerRoute: 'Ташкент → Дубай', offerButton: 'Подробнее',
    dealOffers: [
      { discount: 'Скидка до 40%', title: 'Путешествие в Дубай', route: 'Ташкент → Дубай', price: '$299', button: 'Подробнее' },
      { discount: 'Скидка до 30%', title: 'Путешествие в Стамбул', route: 'Ташкент → Стамбул', price: '$249', button: 'Подробнее' },
      { discount: 'Скидка до 35%', title: 'Дубай и Абу-Даби', route: 'Ташкент → Абу-Даби', price: '$319', button: 'Подробнее' },
      { discount: 'Скидка до 25%', title: 'Доха-сафари', route: 'Ташкент → Доха', price: '$269', button: 'Подробнее' },
      { discount: 'Скидка до 28%', title: 'Путешествие в Бангкок', route: 'Ташкент → Бангкок', price: '$399', button: 'Подробнее' },
      { discount: 'Скидка до 20%', title: 'Акция в Лондон', route: 'Ташкент → Лондон', price: '$459', button: 'Подробнее' },
    ],
  },
  en: {
    heroTitle: 'Fly to any destination in the world',
    heroSubtitle: 'Find affordable flights, choose your seat, and book in just a few minutes.',
    from: 'From',
    to: 'To',
    originCity: 'Tashkent',
    destinationCity: 'Dubai',
    departure: 'Departure',
    return: 'Return',
    passengers: 'Passengers',
    departureDate: 'Oct 10',
    returnDate: 'Oct 20',
    passengerSummary: '1 Adult',
    searchButton: 'Search flights',
    popular: 'Popular destinations',
    why: 'Why choose FlyUz?',
    works: 'How it works',
    offers: 'Special offers',
    airlines: 'Popular airlines',
    faq: 'Frequently asked questions',
    featureTitles: ['Great fares', 'Easy booking', 'Choose your seat', '24/7 support'],
    featureDescriptions: ['Affordable and competitive prices', 'Book quickly in a few simple steps', 'Pick the exact seat you want', 'Our team is here whenever you need us'],
    howSteps: ['Search for a flight', 'Choose a flight', 'Choose a seat', 'Enter passenger details', 'Complete payment', 'Get your e-ticket'],
    faqItems: ['How do I choose a departure city?', 'Can I choose my seat later?', 'Is my booking protected?', 'Can I get my ticket as a PDF or by email?'],
    priceFrom: 'from', viewLink: 'View', offerDiscount: 'Up to 40% off', offerTitle: 'Dubai getaway', offerRoute: 'Tashkent → Dubai', offerButton: 'View',
    dealOffers: [
      { discount: 'Up to 40% off', title: 'Dubai getaway', route: 'Tashkent → Dubai', price: '$299', button: 'View' },
      { discount: 'Up to 30% off', title: 'Istanbul getaway', route: 'Tashkent → Istanbul', price: '$249', button: 'View' },
      { discount: 'Up to 35% off', title: 'Dubai & Abu Dhabi', route: 'Tashkent → Abu Dhabi', price: '$319', button: 'View' },
      { discount: 'Up to 25% off', title: 'Doha safari', route: 'Tashkent → Doha', price: '$269', button: 'View' },
      { discount: 'Up to 28% off', title: 'Bangkok escape', route: 'Tashkent → Bangkok', price: '$399', button: 'View' },
      { discount: 'Up to 20% off', title: 'London deal', route: 'Tashkent → London', price: '$459', button: 'View' },
    ],
  },
} as const

const featureIcons = [BadgePercent, Ticket, SeatIcon, ShieldCheck]

function SeatIcon() {
  return <MapPinned size={22} />
}

export function Home() {
  const language = useAppStore((state) => state.language)
  const copy = translations[language]
  const features = featureIcons.map((icon, index) => ({
    icon,
    title: copy.featureTitles[index],
    description: copy.featureDescriptions[index],
  }))

  return (
    <div className="space-y-10 pb-16">
      <section className="relative overflow-hidden rounded-[32px] bg-slate-900 px-6 py-8 text-white shadow-soft sm:px-10 lg:px-12 lg:py-14">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(96,165,250,0.3),transparent_35%),linear-gradient(120deg,rgba(2,6,23,0.85),rgba(15,23,42,0.8))]" />
        <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1600&q=80" alt="Flight" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="relative z-10 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100 backdrop-blur-sm">
              <Plane size={14} /> FlyUz flights
            </div>
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl">{copy.heroTitle}</h1>
            <p className="mt-4 max-w-lg text-base text-slate-200 sm:text-lg">
              {copy.heroSubtitle}
            </p>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
            <div className="grid gap-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-950/40 p-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-300">{copy.from}</p>
                  <p className="mt-2 text-2xl font-bold">TAS</p>
                  <p className="text-sm text-slate-300">{copy.originCity}</p>
                </div>
                <div className="rounded-2xl bg-slate-950/40 p-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-300">{copy.to}</p>
                  <p className="mt-2 text-2xl font-bold">DXB</p>
                  <p className="text-sm text-slate-300">{copy.destinationCity}</p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-950/40 p-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-300">{copy.departure}</p>
                  <p className="mt-2 text-sm font-semibold">{copy.departureDate}</p>
                </div>
                <div className="rounded-2xl bg-slate-950/40 p-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-300">{copy.return}</p>
                  <p className="mt-2 text-sm font-semibold">{copy.returnDate}</p>
                </div>
                <div className="rounded-2xl bg-slate-950/40 p-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-300">{copy.passengers}</p>
                  <p className="mt-2 text-sm font-semibold">{copy.passengerSummary}</p>
                </div>
              </div>
              <Link to="/flights?from=TAS&to=DXB&departure=2026-10-10&return=2026-10-20&adults=1">
                <Button className="w-full justify-center" size="lg">
                  {copy.searchButton} <ArrowRight size={16} className="ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">{copy.popular}</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{copy.popular}</h2>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {mockDestinations.slice(0, 8).map((destination) => (
            <Card key={destination.slug} className="overflow-hidden p-0">
              <img src={destination.image} alt={destination.city} className="h-48 w-full object-cover" />
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xl font-bold text-slate-900 dark:text-white">{destination.city}</p>
                    <p className="text-sm text-slate-500">{destination.country}</p>
                  </div>
                  <p className="text-sm font-bold text-blue-600">{copy.priceFrom} ${destination.priceFrom}</p>
                </div>
                <Link to={`/destinations/${destination.slug}`} className="mt-4 inline-flex items-center text-sm font-semibold text-blue-600">
                  {copy.viewLink} <ArrowRight size={14} className="ml-1" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">{copy.why}</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{copy.why}</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {features.map(({ icon: Icon, title, description }, index) => (
            <Card key={index} className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-slate-800 dark:text-blue-300">
                <Icon size={22} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="rounded-[28px] bg-slate-100 p-6 dark:bg-slate-900">
        <div className="mb-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">{copy.works}</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{copy.works}</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {copy.howSteps.map((step, index) => (
            <div key={step} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">{index + 1}</div>
              <p className="font-medium text-slate-700 dark:text-slate-200">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">{copy.offers}</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{copy.offers}</h2>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {copy.dealOffers.map(({ discount, title, route, price, button }, index) => (
            <Card key={`${title}-${index}`} className="bg-gradient-to-br from-blue-600 to-cyan-500 p-5 text-white">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/15 px-2 py-1 text-xs font-medium">{discount}</span>
                <BadgePercent size={18} />
              </div>
              <h3 className="mt-8 text-2xl font-bold">{title}</h3>
              <p className="mt-2 text-sm text-blue-100">{route}</p>
              <div className="mt-6 flex items-center justify-between text-sm">
                <span>{copy.priceFrom} {price}</span>
                <button className="rounded-full bg-white px-3 py-2 font-semibold text-blue-600">{button}</button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">{copy.airlines}</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{copy.airlines}</h2>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {['Qanot Sharq', 'Turkish Airlines', 'Emirates', 'Etihad', 'Qatar Airways'].map((airline) => (
            <Card key={airline} className="flex items-center justify-center py-6 text-center font-semibold text-slate-700 dark:text-slate-200">
              {airline}
            </Card>
          ))}
        </div>
      </section>

      <section className="rounded-[28px] bg-slate-100 p-6 dark:bg-slate-900">
        <div className="mb-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">{copy.faq}</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{copy.faq}</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {copy.faqItems.map((item) => (
            <div key={item} className="rounded-2xl border border-slate-200 bg-white p-4 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 text-blue-600" size={18} />
                <p>{item}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
