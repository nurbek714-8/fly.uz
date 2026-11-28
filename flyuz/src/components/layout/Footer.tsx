import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ChevronRight, Globe, MessageSquare, Camera, Video } from 'lucide-react';

const footerLinks = {
  company: [
    { label: 'Biz haqimizda', href: '/about' },
    { label: 'Kariera', href: '/careers' },
    { label: 'Press-center', href: '/press' },
    { label: 'Hamkorlik', href: '/partnership' },
    { label: 'Ijtimoiy mas\'uliyat', href: '/csr' },
  ],
  support: [
    { label: 'Yordam markazi', href: '/help' },
    { label: 'Tez-tez so\'raladigan savollar', href: '/faq' },
    { label: 'Onlayn chat', href: '/chat' },
    { label: 'Qo\'ng\'iroq markazi', href: 'tel:+998712000000' },
    { label: 'Shikoyat va takliflar', href: '/feedback' },
  ],
  services: [
    { label: 'Aviabiletlar', href: '/flights' },
    { label: 'Mehmonxonalar', href: '/hotels' },
    { label: 'Avtomobil ijarasi', href: '/cars' },
    { label: 'Sayohat sigortasi', href: '/insurance' },
    { label: 'Viza xizmatlari', href: '/visa' },
  ],
  legal: [
    { label: 'Foydalanish shartlari', href: '/terms' },
    { label: 'Maxfiylik siyosati', href: '/privacy' },
    { label: 'Cookie siyosati', href: '/cookies' },
    { label: 'Qaytarish qoidalari', href: '/refund-policy' },
    { label: 'Kundaliklar', href: '/accessibility' },
  ],
};

const socialLinks = [
  { icon: Globe, href: 'https://facebook.com/flyuz', label: 'Facebook' },
  { icon: MessageSquare, href: 'https://twitter.com/flyuz', label: 'Twitter' },
  { icon: Camera, href: 'https://instagram.com/flyuz', label: 'Instagram' },
  { icon: Video, href: 'https://youtube.com/flyuz', label: 'YouTube' },
];

const contactInfo = {
  address: 'Toshkent sh., Amir Temur ko\'chasi, 107',
  phone: '+998 71 200 00 00',
  email: 'info@flyuz.uz',
};

export function Footer() {
  return (
    <footer className="bg-navy-50 dark:bg-navy-950 border-t border-border dark:border-border-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4" aria-label="FlyUz - Bosh sahifa">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <span className="text-heading-md font-bold text-text-primary dark:text-white">FlyUz</span>
            </Link>
            <p className="text-body-md text-text-secondary dark:text-navy-400 mb-6 max-w-xs">
              Dunyoning istalgan nuqtasiga oson uching. Arzon va qulay aviachipta toping.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-navy-100 dark:bg-navy-800 flex items-center justify-center text-text-secondary hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Kompaniya">
            <h3 className="text-body-md font-semibold text-text-primary dark:text-white mb-4">Kompaniya</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-body-md text-text-secondary hover:text-primary-600 dark:text-navy-400 dark:hover:text-primary-400 transition-colors flex items-center gap-2"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Yordam">
            <h3 className="text-body-md font-semibold text-text-primary dark:text-white mb-4">Yordam</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-body-md text-text-secondary hover:text-primary-600 dark:text-navy-400 dark:hover:text-primary-400 transition-colors flex items-center gap-2"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Xizmatlar">
            <h3 className="text-body-md font-semibold text-text-primary dark:text-white mb-4">Xizmatlar</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-body-md text-text-secondary hover:text-primary-600 dark:text-navy-400 dark:hover:text-primary-400 transition-colors flex items-center gap-2"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Huquqiy">
            <h3 className="text-body-md font-semibold text-text-primary dark:text-white mb-4">Huquqiy</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-body-md text-text-secondary hover:text-primary-600 dark:text-navy-400 dark:hover:text-primary-400 transition-colors flex items-center gap-2"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 pt-8 border-t border-border dark:border-border-dark">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-3">
              <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400 flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="text-body-sm font-medium text-text-primary dark:text-white">Manzil</p>
                <p className="text-body-sm text-text-secondary dark:text-navy-400">{contactInfo.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-6 h-6 text-primary-600 dark:text-primary-400 flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="text-body-sm font-medium text-text-primary dark:text-white">Telefon</p>
                <a href={`tel:${contactInfo.phone}`} className="text-body-sm text-text-secondary hover:text-primary-600 dark:text-navy-400 dark:hover:text-primary-400 transition-colors">
                  {contactInfo.phone}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-6 h-6 text-primary-600 dark:text-primary-400 flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="text-body-sm font-medium text-text-primary dark:text-white">Email</p>
                <a href={`mailto:${contactInfo.email}`} className="text-body-sm text-text-secondary hover:text-primary-600 dark:text-navy-400 dark:hover:text-primary-400 transition-colors">
                  {contactInfo.email}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border dark:border-border-dark flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-body-sm text-text-muted dark:text-navy-500">
              © {new Date().getFullYear()} FlyUz. Barcha huquqlar himoyalangan.
            </p>
            <div className="flex items-center gap-4">
              <select className="px-3 py-2 rounded-xl border border-border bg-white text-body-sm text-text-primary dark:bg-navy-800 dark:border-border-dark dark:text-white appearance-none bg-no-repeat bg-right pr-8"
                style={{ backgroundImage: 'url("data:image/svg+xml,%3csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 20 20\'%3e%3cpath stroke=\'%236b7280\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'1.5\' d=\'M6 8l4 4 4-4\'/%3e%3c/svg%3e")', backgroundSize: '1.5rem 1.5rem' }}
                aria-label="Til tanlash"
              >
                <option value="uz">O'zbekcha</option>
                <option value="ru">Русский</option>
                <option value="en">English</option>
              </select>
              <select className="px-3 py-2 rounded-xl border border-border bg-white text-body-sm text-text-primary dark:bg-navy-800 dark:border-border-dark dark:text-white appearance-none bg-no-repeat bg-right pr-8"
                style={{ backgroundImage: 'url("data:image/svg+xml,%3csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 20 20\'%3e%3cpath stroke=\'%236b7280\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'1.5\' d=\'M6 8l4 4 4-4\'/%3e%3c/svg%3e")', backgroundSize: '1.5rem 1.5rem' }}
                aria-label="Valyuta tanlash"
              >
                <option value="UZS">UZS (so'm)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}