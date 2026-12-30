import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Phone,
  Mail,
  MapPin,
  Sun,
  Globe,
  Menu,
  X,
  Calendar
} from 'lucide-react';

export const Navbar = ({ onOpenBooking }) => {
  const { lang, toggleLanguage, currency, setCurrency, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t('home') },
    { href: '#rooms', label: t('rooms') },
    { href: '#dining', label: t('dining') },
    { href: '#facilities', label: t('facilities') },
    { href: '#activities', label: t('activities') },
    { href: '#offers', label: t('offers') },
    { href: '#gallery', label: t('gallery') },
    { href: '#contact', label: t('contact') },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Utility Bar */}
      <div className={`bg-black border-b border-neutral-800 text-xs text-neutral-300 py-1.5 px-4 sm:px-8 transition-all duration-300 ${isScrolled ? 'hidden md:block py-1' : ''}`}>
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <div className="flex items-center gap-1.5 text-neutral-300">
              <MapPin className="w-3.5 h-3.5 text-white" />
              <span className="hidden sm:inline">{t('resortLocation')}</span>
              <span className="sm:hidden">North Marina Coast</span>
            </div>
            <a href="tel:1111111111" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-white" />
              <span dir="ltr">1111111111</span>
            </a>
            <a href="mailto:aaazzzz9090i@gmail.com" className="hidden md:flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5 text-white" />
              <span>aaazzzz9090i@gmail.com</span>
            </a>
            <div className="hidden lg:flex items-center gap-1.5 text-white font-medium">
              <Sun className="w-3.5 h-3.5 animate-spin-slow" />
              <span>{t('weather')}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 ms-auto">
            <div className="flex items-center gap-1 bg-neutral-950 px-2 py-0.5 rounded border border-neutral-800">
              <span className="text-[10px] text-neutral-400">CUR:</span>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-transparent text-white text-xs font-semibold focus:outline-none cursor-pointer"
              >
                <option value="USD" className="bg-black text-white">USD ($)</option>
                <option value="EUR" className="bg-black text-white">EUR (€)</option>
                <option value="EGP" className="bg-black text-white">EGP</option>
                <option value="GBP" className="bg-black text-white">GBP (£)</option>
              </select>
            </div>

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 bg-neutral-950 hover:bg-neutral-900 text-white px-2.5 py-1 rounded border border-neutral-800 hover:border-white transition-all text-xs font-medium cursor-pointer"
              title="Toggle English / العربية"
            >
              <Globe className="w-3.5 h-3.5 text-white" />
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className={`transition-all duration-300 ${
        isScrolled
          ? 'bg-black/95 backdrop-blur-md shadow-2xl py-3 border-b border-neutral-800'
          : 'bg-gradient-to-b from-black/90 via-black/70 to-transparent py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center gap-3 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black border-2 border-white flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <span className="text-white font-black text-lg tracking-tighter">A</span>
            </div>
            <div>
              <div className="font-extrabold text-base sm:text-xl tracking-wider text-white flex items-center gap-1.5">
                <span>AUREVIA</span>
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              </div>
              <div className="text-[10px] tracking-[0.28em] text-neutral-300 uppercase font-semibold">
                GRAND HOTEL
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-neutral-300 hover:text-white transition-colors relative py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenBooking}
              className="bg-white hover:bg-neutral-200 text-black font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all transform hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-black" />
              <span>{t('bookNow')}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-white bg-black border border-neutral-800 rounded-lg cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] bg-black/98 backdrop-blur-xl border-b border-neutral-800 shadow-2xl p-6 transition-all animate-fadeIn">
          <div className="flex flex-col gap-4 text-base font-semibold">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-neutral-300 hover:text-white py-2 border-b border-neutral-800 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-white text-sm">→</span>
              </a>
            ))}

            <div className="pt-2 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full bg-white text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                <span>{t('bookNow')}</span>
              </button>

              <button
                onClick={toggleLanguage}
                className="w-full bg-neutral-950 border border-neutral-800 text-white py-2.5 rounded-xl flex items-center justify-center gap-2"
              >
                <Globe className="w-4 h-4 text-white" />
                <span>{lang === 'ar' ? 'Switch to English' : 'التحويل للغة العربية'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
