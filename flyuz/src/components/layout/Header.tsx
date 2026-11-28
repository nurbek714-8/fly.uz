'use client';

import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, Globe, DollarSign, User, LogOut, Settings, Ticket, HelpCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { useUIStore } from '../../store';

const navItems = [
  { href: '/', label: 'Bosh sahifa' },
  { href: '/flights', label: 'Reyslar' },
  { href: '/destinations', label: 'Yo\'nalishlar' },
  { href: '/my-bookings', label: 'Mening chiptalarim', protected: true },
  { href: '/help', label: 'Yordam' },
];

const languages = [
  { code: 'uz', label: 'UZ', name: 'O\'zbekcha' },
  { code: 'ru', label: 'RU', name: 'Русский' },
  { code: 'en', label: 'EN', name: 'English' },
];

const currencies = [
  { code: 'UZS', label: 'UZS', symbol: 'so\'m' },
  { code: 'USD', label: 'USD', symbol: '$' },
  { code: 'EUR', label: 'EUR', symbol: '€' },
];

export function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const { language, setLanguage, currency, setCurrency, mobileMenuOpen, setMobileMenuOpen } = useUIStore();
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showCurrencyMenu, setShowCurrencyMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langRef.current && !langRef.current.contains(event.target as Node)) setShowLangMenu(false);
      if (currencyRef.current && !currencyRef.current.contains(event.target as Node)) setShowCurrencyMenu(false);
      if (userRef.current && !userRef.current.contains(event.target as Node)) setShowUserMenu(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  return (
    <header
      className={`
        fixed top-0 left-0 right-0 z-40 transition-all duration-fast
        ${scrolled ? 'bg-white/95 dark:bg-navy-900/95 backdrop-blur-lg shadow-soft' : 'bg-transparent'}
        ${mobileMenuOpen ? 'bg-white dark:bg-navy-900' : ''}
      `}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8" aria-label="Asosiy navigatsiya">
        <div className="flex items-center justify-between h-16 lg:h-14">
          <Link to="/" className="flex items-center gap-2 flex-shrink-0" aria-label="FlyUz - Bosh sahifa">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <span className="text-heading-sm font-bold text-text-primary dark:text-white hidden sm:block">FlyUz</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`
                  px-3 py-2 rounded-xl text-body-md font-medium transition-all duration-fast
                  ${item.protected && !isAuthenticated ? 'text-navy-400 hover:text-navy-600 dark:text-navy-500' : 'text-text-secondary hover:text-text-primary hover:bg-navy-50 dark:hover:bg-navy-800'}
                `}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-body-sm font-medium text-text-secondary hover:text-text-primary hover:bg-navy-50 dark:hover:bg-navy-800 transition-colors"
                aria-expanded={showLangMenu}
                aria-haspopup="true"
                aria-label="Til tanlash"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">{language.toUpperCase()}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showLangMenu ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {showLangMenu && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-soft-lg border border-border dark:bg-navy-800 dark:border-border-dark py-1 animate-in">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => { setLanguage(lang.code as 'uz' | 'ru' | 'en'); setShowLangMenu(false); }}
                      className={`w-full px-4 py-2 text-left text-body-md transition-colors ${language === lang.code ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30' : 'text-text-secondary hover:bg-navy-50 dark:hover:bg-navy-700'}`}
                    >
                      <div className="font-medium">{lang.label}</div>
                      <div className="text-caption text-text-muted">{lang.name}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative" ref={currencyRef}>
              <button
                onClick={() => setShowCurrencyMenu(!showCurrencyMenu)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-body-sm font-medium text-text-secondary hover:text-text-primary hover:bg-navy-50 dark:hover:bg-navy-800 transition-colors"
                aria-expanded={showCurrencyMenu}
                aria-haspopup="true"
                aria-label="Valyuta tanlash"
              >
                <DollarSign className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">{currency}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showCurrencyMenu ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {showCurrencyMenu && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-soft-lg border border-border dark:bg-navy-800 dark:border-border-dark py-1 animate-in">
                  {currencies.map((curr) => (
                    <button
                      key={curr.code}
                      onClick={() => { setCurrency(curr.code as 'UZS' | 'USD' | 'EUR'); setShowCurrencyMenu(false); }}
                      className={`w-full px-4 py-2 text-left text-body-md transition-colors ${currency === curr.code ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30' : 'text-text-secondary hover:bg-navy-50 dark:hover:bg-navy-700'}`}
                    >
                      <div className="font-medium">{curr.code}</div>
                      <div className="text-caption text-text-muted">{curr.symbol}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {isAuthenticated ? (
              <div className="relative" ref={userRef}>
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-body-sm font-medium text-text-secondary hover:text-text-primary hover:bg-navy-50 dark:hover:bg-navy-800 transition-colors"
                  aria-expanded={showUserMenu}
                  aria-haspopup="true"
                  aria-label="Foydalanuvchi menyusi"
                >
                  {user?.avatar ? (
                    <img src={user.avatar} alt="" className="w-8 h-8 rounded-full" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                      <User className="w-4 h-4 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                    </div>
                  )}
                  <span className="hidden sm:inline max-w-[120px] truncate">{user?.firstName}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-soft-lg border border-border dark:bg-navy-800 dark:border-border-dark py-1 animate-in">
                    <div className="px-4 py-3 border-b border-border dark:border-border-dark">
                      <p className="text-body-md font-medium text-text-primary dark:text-white">{user?.firstName} {user?.lastName}</p>
                      <p className="text-body-sm text-text-muted">{user?.email}</p>
                    </div>
                    <Link
                      to="/profile"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-body-md text-text-secondary hover:text-text-primary hover:bg-navy-50 dark:hover:bg-navy-700 transition-colors"
                    >
                      <User className="w-5 h-5" aria-hidden="true" />
                      Profil
                    </Link>
                    <Link
                      to="/my-bookings"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-body-md text-text-secondary hover:text-text-primary hover:bg-navy-50 dark:hover:bg-navy-700 transition-colors"
                    >
                      <Ticket className="w-5 h-5" aria-hidden="true" />
                      Mening buyurtmalarim
                    </Link>
                    <Link
                      to="/settings"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-body-md text-text-secondary hover:text-text-primary hover:bg-navy-50 dark:hover:bg-navy-700 transition-colors"
                    >
                      <Settings className="w-5 h-5" aria-hidden="true" />
                      Sozlamalar
                    </Link>
                    <Link
                      to="/help"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-body-md text-text-secondary hover:text-text-primary hover:bg-navy-50 dark:hover:bg-navy-700 transition-colors"
                    >
                      <HelpCircle className="w-5 h-5" aria-hidden="true" />
                      Yordam
                    </Link>
                    <hr className="my-1 border-border dark:border-border-dark" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-4 py-2.5 text-body-md text-error hover:bg-error-light dark:hover:bg-red-900/30 transition-colors"
                    >
                      <LogOut className="w-5 h-5" aria-hidden="true" />
                      Chiqish
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="hidden sm:block">
                  <Button variant="ghost" size="sm">Kirish</Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="sm">Ro'yxatdan o'tish</Button>
                </Link>
              </div>
            )}

            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-navy-100 dark:hover:bg-navy-800 transition-colors"
              aria-label="Menyuni ochish"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <MobileMenu
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          isAuthenticated={isAuthenticated}
          user={user}
          onLogout={handleLogout}
        />
      )}
    </header>
  );
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  isAuthenticated: boolean;
  user: { firstName?: string; lastName?: string; email?: string } | null;
  onLogout: () => void;
}

function MobileMenu({ isOpen, onClose, isAuthenticated, user, onLogout }: MobileMenuProps) {
  return (
    <div className="lg:hidden fixed inset-0 z-50 bg-white dark:bg-navy-900 animate-in">
      <div className="flex items-center justify-between h-16 px-4 border-b border-border dark:border-border-dark">
        <span className="text-heading-sm font-bold text-text-primary dark:text-white">FlyUz</span>
        <button
          onClick={onClose}
          className="p-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-navy-100 dark:hover:bg-navy-800 transition-colors"
          aria-label="Menyuni yopish"
        >
          <X className="w-6 h-6" aria-hidden="true" />
        </button>
      </div>
      <nav className="p-4 space-y-1" aria-label="Mobil navigatsiya">
        {navItems.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            onClick={onClose}
            className={`
              flex items-center gap-3 px-4 py-3 rounded-xl text-body-lg font-medium transition-colors
              ${item.protected && !isAuthenticated ? 'text-navy-400' : 'text-text-secondary hover:text-text-primary hover:bg-navy-50 dark:hover:bg-navy-800'}
            `}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="px-4 pb-4 space-y-3 border-t border-border dark:border-border-dark">
        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-border dark:border-border-dark text-text-secondary hover:bg-navy-50 dark:hover:bg-navy-800">
            <Globe className="w-5 h-5" aria-hidden="true" />
            Til
          </button>
          <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-border dark:border-border-dark text-text-secondary hover:bg-navy-50 dark:hover:bg-navy-800">
            <DollarSign className="w-5 h-5" aria-hidden="true" />
            Valyuta
          </button>
        </div>

        {isAuthenticated ? (
          <div className="space-y-2">
            <div className="px-4 py-3 bg-navy-50 dark:bg-navy-800 rounded-xl">
              <p className="text-body-md font-medium text-text-primary dark:text-white">{user?.firstName} {user?.lastName}</p>
              <p className="text-body-sm text-text-muted">{user?.email}</p>
            </div>
            <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-error-light text-error hover:bg-error/20 transition-colors">
              <LogOut className="w-5 h-5" aria-hidden="true" />
              Chiqish
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <Link to="/login" onClick={onClose} className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-border dark:border-border-dark text-text-secondary hover:bg-navy-50 dark:hover:bg-navy-800">
              Kirish
            </Link>
            <Link to="/register" onClick={onClose} className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary-600 text-white hover:bg-primary-700 transition-colors">
              Ro'yxatdan o'tish
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}