'use client';

import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Calendar, ChevronDown, ArrowRight, Shield, Zap, Headphones, Tag, Plane } from 'lucide-react';
import { Button, Input, Select, Card, Badge } from '@/components/ui';
import { mockDestinations, mockAirlines } from '@/data/destinations';
import { useFlights } from '@/hooks';
import { useUIStore } from '@/store';

const tripTypes = [
  { value: 'round-trip', label: 'Ketish-kelish' },
  { value: 'one-way', label: 'Bir yo\'nalishli' },
  { value: 'multi-city', label: 'Ko\'p shaharli' },
];

const cabinClasses = [
  { value: 'economy', label: 'Economy' },
  { value: 'premium-economy', label: 'Premium Economy' },
  { value: 'business', label: 'Business' },
  { value: 'first', label: 'First' },
];

const passengerOptions = [
  { label: 'Yosh katta', key: 'adults', min: 1, max: 9 },
  { label: 'Bolalar (2-11 yosh)', key: 'children', min: 0, max: 8 },
  { label: 'Chaqaloqlar (0-2 yosh)', key: 'infants', min: 0, max: 8 },
];

const features = [
  {
    icon: Tag,
    title: 'Eng yaxshi narxlar',
    description: '100+ aviya kompaniyasi va 5000+ yo\'nalish orasidan eng arzon narxni topamiz',
  },
  {
    icon: Zap,
    title: 'Oson bron qilish',
    description: '3 ta oddiy bosqichda chipta sotib oling: qidiring, tanlang, to\'lang',
  },
  {
    icon: Shield,
    title: 'O\'rindiqni o\'zingiz tanlang',
    description: 'Interaktiv samolyot xritasi orqali qulay o\'rindiqni o\'zingiz belgilang',
  },
  {
    icon: Headphones,
    title: '24/7 yordam',
    description: 'Kun bo\'yi, haftaning 7 kuni professional yordam xizmati siz bilan',
  },
];

const steps = [
  { number: 1, title: 'Reysni qidiring', description: 'Qayerdan, qayerga va qachon uchmoqchisizni kiriting' },
  { number: 2, title: 'Reysni tanlang', description: 'Narx, vaqt va aviya kompaniyasiga qarab tanlang' },
  { number: 3, title: 'O\'rindiqni tanlang', description: 'Samolyot xritasidan qulay o\'rindiqni belgilang' },
  { number: 4, title: 'Yo\'lovchi ma\'lumotlari', description: 'Barcha yo\'lovchilar uchun ma\'lumotlarni to\'ldiring' },
  { number: 5, title: 'To\'lov qiling', description: 'Qulay usulda xavfsiz to\'lov amalga oshiring' },
  { number: 6, title: 'Elektron chipta oling', description: 'E-chipta emailingizga yuboriladi va ilovada saqlanadi' },
];

const specialOffers = [
  {
    title: 'Erta bron qilish',
    description: 'Uchishdan 30 kun oldin bron qilsangiz 15% gacha chegirma',
    badge: '15% CHEGIRMA',
    color: 'from-blue-500 to-blue-600',
  },
  {
    title: 'Oila yo\'lovchilari uchun',
    description: '2 va undan ortiq bolaga chipta sotib olganda maxsus narx',
    badge: 'OILA NARXI',
    color: 'from-green-500 to-green-600',
  },
  {
    title: 'Talabalar uchun',
    description: 'Talabaklik guvohnomasi bilan 10% chegirma barcha yo\'nalishlarda',
    badge: '10% CHEGIRMA',
    color: 'from-purple-500 to-purple-600',
  },
];

const faqs = [
  {
    question: 'Chipta qanday sotib olinadi?',
    answer: 'Saytimizda "Reyslarni qidirish" tugmasini bosing, kerakli parametrlarni kiriting, reysni tanlang, o\'rindiq va yo\'lovchi ma\'lumotlarini to\'ldiring va to\'lov qiling. Chipta emailingizga yuboriladi.',
  },
  {
    question: 'Qanday to\'lov usullari qabul qilinadi?',
    answer: 'Biz UzCard, Humo, Visa, Mastercard, Payme, Click, Uzum Bank, Apple Pay va Google Pay orqali to\'lovni qabul qilamiz.',
  },
  {
    question: 'Chiptani qanday qaytarish yoki o\'zgartirish mumkin?',
    answer: 'Barcha qaytarish va o\'zgartirish shartlari aviya kompaniyasining tarifiga bog\'liq. Reys tanlashda "Qaytarish shartlari" bo\'limini ko\'ring.',
  },
  {
    question: 'Bolalar va chaqaloqlar uchun nima kerak?',
    answer: 'Bolalar uchun alohida o\'rindiq va passport kerak. Chaqaloqlar (2 yoshgacha) ota-onaning tortig\'ida uchadi, ularning uchun alohida chipta (asosan 10% narx) beriladi.',
  },
  {
    question: 'Bagaj qanday hisoblanadi?',
    answer: 'Har bir aviya kompaniyasining o\'z bagaj qoidasi bor. Economy sinfi odatda 23 kg cheklangan bagaj, Business - 32 kg. Qo\'shimcha bagaj narxi aviya kompaniyasiga qarab farqlanadi.',
  },
];

export function Home() {
  const { searchFlights, loading } = useFlights();
  const { currency } = useUIStore();
  const [searchData, setSearchData] = useState({
    tripType: 'round-trip',
    from: 'TAS',
    to: 'DXB',
    departureDate: '',
    returnDate: '',
    adults: 1,
    children: 0,
    infants: 0,
    cabinClass: 'economy',
  });
  const [showPassengerDropdown, setShowPassengerDropdown] = useState(false);
  const [faqsOpen, setFaqsOpen] = useState<number | null>(null);

  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  if (!searchData.departureDate) setSearchData({ ...searchData, departureDate: today });
  if (!searchData.returnDate) setSearchData({ ...searchData, returnDate: tomorrow });

  const totalPassengers = searchData.adults + searchData.children + searchData.infants;

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    searchFlights({
      tripType: searchData.tripType as 'round-trip' | 'one-way' | 'multi-city',
      from: searchData.from,
      to: searchData.to,
      departureDate: searchData.departureDate,
      returnDate: searchData.tripType === 'round-trip' ? searchData.returnDate : undefined,
      adults: searchData.adults,
      children: searchData.children,
      infants: searchData.infants,
      cabinClass: searchData.cabinClass as 'economy' | 'premium-economy' | 'business' | 'first',
    });
  };

  const updatePassenger = (key: 'adults' | 'children' | 'infants', value: number) => {
    if (key === 'infants' && value > searchData.adults) return;
    setSearchData(prev => ({ ...prev, [key]: value }));
  };

  const swapAirports = () => {
    setSearchData(prev => ({ ...prev, from: prev.to, to: prev.from }));
  };

  return (
    <div className="min-h-screen">
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900" aria-hidden="true" />
        <div className="absolute inset-0 bg-[url('/images/hero-pattern.svg')] bg-cover opacity-5" aria-hidden="true" />
        <div className="absolute inset-0 bg-black/30" aria-hidden="true" />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <Badge variant="primary" className="mb-6">Yangi: O\'rindiqni xritadan tanlang</Badge>
            <h1 className="text-display-md lg:text-display-lg font-bold text-white mb-6 text-balance">
              Dunyoning istalgan nuqtasiga uching
            </h1>
            <p className="text-body-xl lg:text-heading-sm text-primary-100 mb-8 max-w-2xl mx-auto">
              Arzon va qulay aviachipta toping, o\'rindiqingizni tanlang va bir necha daqiqada buyurtma qiling.
            </p>
          </div>

          <Card className="max-w-4xl mx-auto shadow-soft-lg bg-white/95 backdrop-blur-sm border-0">
            <form onSubmit={handleSearch} className="p-6 lg:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6 mb-4">
                <div className="lg:col-span-1">
                  <label className="block text-body-sm font-medium text-text-secondary mb-1.5">Yo\'nalish turi</label>
                  <Select
                    options={tripTypes}
                    value={searchData.tripType}
                    onChange={(e) => setSearchData(prev => ({ ...prev, tripType: e.target.value }))}
                    className="w-full"
                  />
                </div>

                <div className="lg:col-span-1 relative">
                  <label className="block text-body-sm font-medium text-text-secondary mb-1.5">Qayerdan</label>
                  <div className="flex items-center">
                    <Select
                      options={[
                        { value: 'TAS', label: 'Toshkent (TAS)' },
                        { value: 'DXB', label: 'Dubai (DXB)' },
                        { value: 'IST', label: 'Istanbul (IST)' },
                        { value: 'ICN', label: 'Seul (ICN)' },
                        { value: 'LHR', label: 'London (LHR)' },
                        { value: 'CDG', label: 'Paris (CDG)' },
                        { value: 'BKK', label: 'Bangkok (BKK)' },
                        { value: 'FCO', label: 'Rome (FCO)' },
                        { value: 'JFK', label: 'New York (JFK)' },
                      ]}
                      value={searchData.from}
                      onChange={(e) => setSearchData(prev => ({ ...prev, from: e.target.value }))}
                      className="flex-1"
                    />
                    <button
                      type="button"
                      onClick={swapAirports}
                      className="p-2 rounded-xl bg-navy-100 dark:bg-navy-800 text-text-secondary hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors ml-2 flex-shrink-0"
                      aria-label="Aeroportlarni almashtirish"
                    >
                      <MapPin className="w-5 h-5 rotate-90" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-1">
                  <label className="block text-body-sm font-medium text-text-secondary mb-1.5">Qayerga</label>
                  <Select
                    options={[
                      { value: 'DXB', label: 'Dubai (DXB)' },
                      { value: 'TAS', label: 'Toshkent (TAS)' },
                      { value: 'IST', label: 'Istanbul (IST)' },
                      { value: 'ICN', label: 'Seul (ICN)' },
                      { value: 'LHR', label: 'London (LHR)' },
                      { value: 'CDG', label: 'Paris (CDG)' },
                      { value: 'BKK', label: 'Bangkok (BKK)' },
                      { value: 'FCO', label: 'Rome (FCO)' },
                      { value: 'JFK', label: 'New York (JFK)' },
                    ]}
                    value={searchData.to}
                    onChange={(e) => setSearchData(prev => ({ ...prev, to: e.target.value }))}
                    className="w-full"
                  />
                </div>

                <div className="lg:col-span-1">
                  <label className="block text-body-sm font-medium text-text-secondary mb-1.5">Ketish sanasi</label>
                  <Input
                    type="date"
                    value={searchData.departureDate}
                    onChange={(e) => setSearchData(prev => ({ ...prev, departureDate: e.target.value }))}
                    min={today}
                    leftIcon={<Calendar className="w-5 h-5" />}
                    className="w-full"
                  />
                </div>

                <div className="lg:col-span-1">
                  <label className="block text-body-sm font-medium text-text-secondary mb-1.5">
                    {searchData.tripType === 'round-trip' ? 'Qaytish sanasi' : 'Yosh katta soni'}
                  </label>
                  {searchData.tripType === 'round-trip' ? (
                    <Input
                      type="date"
                      value={searchData.returnDate}
                      onChange={(e) => setSearchData(prev => ({ ...prev, returnDate: e.target.value }))}
                      min={searchData.departureDate || today}
                      leftIcon={<Calendar className="w-5 h-5" />}
                      className="w-full"
                    />
                  ) : (
                    <Select
                      options={Array.from({ length: 9 }, (_, i) => ({ value: String(i + 1), label: String(i + 1) }))}
                      value={String(searchData.adults)}
                      onChange={(e) => setSearchData(prev => ({ ...prev, adults: Number(e.target.value) }))}
                      className="w-full"
                    />
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-4">
                <div className="md:col-span-2 lg:col-span-2 relative">
                  <label className="block text-body-sm font-medium text-text-secondary mb-1.5">Yo\'lovchilar</label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setShowPassengerDropdown(!showPassengerDropdown)}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-white text-left focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none dark:bg-navy-800 dark:border-border-dark dark:text-white hover:border-primary-300 dark:hover:border-primary-700"
                      aria-expanded={showPassengerDropdown}
                      aria-haspopup="true"
                    >
                      <span className="flex-1 truncate">
                        {totalPassengers} yo\'lovchi ({searchData.adults} yosh katta, {searchData.children} bola, {searchData.infants} chaqaloq)
                      </span>
                      <ChevronDown className={`w-5 h-5 text-navy-400 transition-transform ${showPassengerDropdown ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                    {showPassengerDropdown && (
                      <div className="absolute z-10 top-full left-0 right-0 mt-1 bg-white rounded-xl border border-border shadow-soft-lg dark:bg-navy-800 dark:border-border-dark p-4 animate-in">
                        {passengerOptions.map((opt) => (
                          <div key={opt.key} className="flex items-center justify-between py-2">
                            <div className="flex flex-col">
                              <span className="text-body-md text-text-primary dark:text-white">{opt.label}</span>
                              <span className="text-caption text-text-muted">Maksimal: {opt.max}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => updatePassenger(opt.key, Math.max(opt.min, searchData[opt.key] - 1))}
                                disabled={searchData[opt.key] <= opt.min}
                                className="w-10 h-10 rounded-xl bg-navy-100 dark:bg-navy-700 text-text-secondary hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                aria-label={`${opt.label} kamaytirish`}
                              >
                                <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
                              </button>
                              <span className="text-body-lg font-medium text-text-primary dark:text-white w-8 text-center">
                                {searchData[opt.key]}
                              </span>
                              <button
                                type="button"
                                onClick={() => updatePassenger(opt.key, Math.min(opt.max, searchData[opt.key] + 1))}
                                disabled={searchData[opt.key] >= opt.max || (opt.key === 'infants' && searchData.adults <= searchData.infants)}
                                className="w-10 h-10 rounded-xl bg-navy-100 dark:bg-navy-700 text-text-secondary hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                aria-label={`${opt.label} orttirish`}
                              >
                                <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                              </button>
                            </div>
                          </div>
                        ))}
                        <div className="pt-2 border-t border-border dark:border-border-dark flex justify-end">
                          <Button variant="ghost" size="sm" onClick={() => setShowPassengerDropdown(false)}>Qo'yish</Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="md:col-span-1 lg:col-span-1">
                  <label className="block text-body-sm font-medium text-text-secondary mb-1.5">Sinfi</label>
                  <Select
                    options={cabinClasses}
                    value={searchData.cabinClass}
                    onChange={(e) => setSearchData(prev => ({ ...prev, cabinClass: e.target.value }))}
                    className="w-full"
                  />
                </div>

                <div className="md:col-span-1 lg:col-span-2 flex items-end">
                  <Button type="submit" variant="primary" size="lg" fullWidth loading={loading} leftIcon={<Search className="w-5 h-5" />}>
                    Reyslarni qidirish
                  </Button>
                </div>
              </div>
            </form>
          </Card>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
          <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white dark:bg-navy-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-heading-lg lg:text-heading-xl font-bold text-text-primary dark:text-white mb-4">
              Mashhur yo\'nalishlar
            </h2>
            <p className="text-body-lg text-text-secondary dark:text-navy-400 max-w-2xl mx-auto">
              Eng ko\'p so\'raladigan yo\'nalishlardan birini tanlang va sayohatingizni bugun boshlang
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockDestinations.slice(0, 8).map((dest) => (
              <Link key={dest.id} to={`/destinations/${dest.id}`} className="group">
                <Card variant="hover" className="overflow-hidden h-full">
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy-100 dark:bg-navy-800">
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-600/20 via-transparent to-transparent" aria-hidden="true" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Plane className="w-16 h-16 text-primary-500/50" aria-hidden="true" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                      <span className="text-body-sm font-medium text-white">{dest.city}, {dest.country}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-heading-md font-semibold text-text-primary dark:text-white mb-2">
                      {dest.name}
                    </h3>
                    <p className="text-body-sm text-text-secondary dark:text-navy-400 mb-3 line-clamp-2">
                      {dest.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-heading-sm font-bold text-primary-600 dark:text-primary-400">
                        {currency === 'UZS' ? `${(dest.startingPrice * 12500).toLocaleString()} so'm` : `${dest.currency === 'USD' ? '$' : '€'}${dest.startingPrice}`}
                      </span>
                      <Button variant="ghost" size="sm" className="group-hover:bg-primary-50 dark:group-hover:bg-primary-900/30">
                        Ko'rish <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/destinations">
              <Button variant="outline" size="lg">Barcha yo\'nalishlarni ko'rish</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-navy-50 dark:bg-navy-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-heading-lg lg:text-heading-xl font-bold text-text-primary dark:text-white mb-4">
              Nima uchun FlyUz?
            </h2>
            <p className="text-body-lg text-text-secondary dark:text-navy-400 max-w-2xl mx-auto">
              Minglab yo\'lovchilar bizga ishonadi. Chunki biz eng qulay va xavfsiz sayohat tajribasini taqdim etamiz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} variant="hover" className="text-center p-8">
                <div className="w-14 h-14 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-4 text-primary-600 dark:text-primary-400">
                  <feature.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="text-heading-sm font-semibold text-text-primary dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-body-md text-text-secondary dark:text-navy-400">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white dark:bg-navy-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-heading-lg lg:text-heading-xl font-bold text-text-primary dark:text-white mb-4">
              Qanday ishlaydi?
            </h2>
            <p className="text-body-lg text-text-secondary dark:text-navy-400 max-w-2xl mx-auto">
              Faqat 6 oddiy bosqichda sizning ideal sayohatingizni rejalashtiring
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                    <span className="text-heading-md font-bold">{step.number}</span>
                  </div>
                  <div>
                    <h3 className="text-heading-sm font-semibold text-text-primary dark:text-white mb-1">
                      {step.title}
                    </h3>
                    <p className="text-body-md text-text-secondary dark:text-navy-400">
                      {step.description}
                    </p>
                  </div>
                </div>
                {step.number < 6 && (
                  <div className="absolute left-[34px] top-12 bottom-[-8px] w-0.5 bg-navy-200 dark:bg-navy-700 hidden lg:block" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-navy-50 dark:bg-navy-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-heading-lg lg:text-heading-xl font-bold text-text-primary dark:text-white mb-4">
              Maxsus takliflar
            </h2>
            <p className="text-body-lg text-text-secondary dark:text-navy-400 max-w-2xl mx-auto">
              Chegirmalar va maxsus takliflardan foydalanib, sayohatingizni hali ham arzonlashtiring
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {specialOffers.map((offer, index) => (
              <Card key={index} variant="hover" className="relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${offer.color} opacity-5`} aria-hidden="true" />
                <div className="relative p-6">
                  <Badge variant="primary" className="mb-4">{offer.badge}</Badge>
                  <h3 className="text-heading-md font-semibold text-text-primary dark:text-white mb-2">
                    {offer.title}
                  </h3>
                  <p className="text-body-md text-text-secondary dark:text-navy-400 mb-6">
                    {offer.description}
                  </p>
                  <Button variant="outline" className="w-full">
                    Batafsil
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white dark:bg-navy-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-heading-lg lg:text-heading-xl font-bold text-text-primary dark:text-white mb-4">
              Mashhur aviya kompaniyalari
            </h2>
            <p className="text-body-lg text-text-secondary dark:text-navy-400 max-w-2xl mx-auto">
              Biz dunyoning eng nufuzli aviya kompaniyalari bilan hamkorlik qilamiz
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {mockAirlines.map((airline) => (
              <div
                key={airline.code}
                className="p-6 rounded-2xl bg-navy-50 dark:bg-navy-800 border border-border dark:border-border-dark flex flex-col items-center justify-center aspect-square hover:border-primary-300 dark:hover:border-primary-700 transition-colors group"
              >
                <div className="w-20 h-20 bg-white dark:bg-navy-900 rounded-xl flex items-center justify-center shadow-soft mb-4 group-hover:shadow-card-hover transition-shadow">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 rounded-lg flex items-center justify-center">
                    <Plane className="w-8 h-8 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                  </div>
                </div>
                <span className="text-body-md font-medium text-text-primary dark:text-white text-center">
                  {airline.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-navy-50 dark:bg-navy-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-heading-lg lg:text-heading-xl font-bold text-text-primary dark:text-white mb-4">
              Tez-tez so'raladigan savollar
            </h2>
            <p className="text-body-lg text-text-secondary dark:text-navy-400">
              Eng ko'p so'raladigan savollarga javoblar toping
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} variant="outlined" className="overflow-hidden">
                <button
                  onClick={() => setFaqsOpen(faqsOpen === index ? null : index)}
                  className="w-full p-6 flex items-center justify-between text-left gap-4"
                  aria-expanded={faqsOpen === index}
                >
                  <span className="text-body-lg font-medium text-text-primary dark:text-white flex-1 text-left">
                    {faq.question}
                  </span>
                  <ChevronDown className={`w-5 h-5 text-text-muted flex-shrink-0 transition-transform ${faqsOpen === index ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {faqsOpen === index && (
                  <div className="px-6 pb-6 pt-0 border-t border-border dark:border-border-dark animate-in">
                    <p className="text-body-md text-text-secondary dark:text-navy-400">{faq.answer}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-primary-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-heading-lg lg:text-heading-xl font-bold text-white mb-4">
            Sayohatingizni bugun boshlang
          </h2>
          <p className="text-body-lg text-primary-100 mb-8 max-w-2xl mx-auto">
              1000+ yo'nalish, eng yaxshi narxlar va 24/7 yordam. FlyUz bilan uchish unutilmas tajriba bo'ladi.
          </p>
          <Link to="/flights">
            <Button variant="secondary" size="lg" leftIcon={<Search className="w-5 h-5" />}>
              Reyslarni qidirish
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}