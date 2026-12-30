import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  MapPin,
  Phone,
  Mail,
  ArrowUp,
  Award,
  ShieldCheck
} from 'lucide-react';

export const Footer = () => {
  const { lang, t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-neutral-300 pt-16 pb-10 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-black border-2 border-white flex items-center justify-center">
                <span className="text-white font-black text-lg">A</span>
              </div>
              <div>
                <div className="font-extrabold text-xl tracking-wider text-white">
                  AUREVIA GRAND HOTEL
                </div>
                <div className="text-[10px] tracking-[0.25em] text-neutral-400 uppercase font-semibold">
                  MONOCHROME LUXURY
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-md">
              {t('footerAbout')}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs text-neutral-400">Social:</span>
              <div className="flex items-center gap-2">
                {['Facebook', 'Instagram', 'X', 'LinkedIn'].map((social) => (
                  <a
                    key={social}
                    href="#contact"
                    className="w-8 h-8 rounded-full bg-neutral-950 hover:bg-white hover:text-black text-neutral-300 flex items-center justify-center text-xs transition-colors border border-neutral-800"
                  >
                    {social[0]}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-white">
              {t('quickLinks')}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="#rooms" className="hover:text-white transition-colors">{t('rooms')}</a></li>
              <li><a href="#dining" className="hover:text-white transition-colors">{t('dining')}</a></li>
              <li><a href="#facilities" className="hover:text-white transition-colors">{t('facilities')}</a></li>
              <li><a href="#activities" className="hover:text-white transition-colors">{t('activities')}</a></li>
              <li><a href="#offers" className="hover:text-white transition-colors">{t('offers')}</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">{t('gallery')}</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">{t('contact')}</a></li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs uppercase font-extrabold tracking-widest text-white">
              {lang === 'ar' ? 'معلومات الفندق' : 'Hotel Contact'}
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-neutral-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-white shrink-0 mt-0.5" />
                <span>{t('resortAddress')}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-white shrink-0" />
                <a href="tel:1111111111" className="hover:text-white transition-colors" dir="ltr">
                  1111111111
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-white shrink-0" />
                <a href="mailto:aaazzzz9090i@gmail.com" className="hover:text-white transition-colors">
                  aaazzzz9090i@gmail.com
                </a>
              </div>
            </div>

            <div className="pt-3 flex items-center gap-3">
              <span className="px-2.5 py-1 rounded bg-neutral-950 border border-neutral-800 text-[11px] text-white font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified 5-Star</span>
              </span>
              <span className="px-2.5 py-1 rounded bg-neutral-950 border border-neutral-800 text-[11px] text-white font-bold flex items-center gap-1">
                <Award className="w-3.5 h-3.5" />
                <span>Rating 4.8 / 5</span>
              </span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <div>
            © {new Date().getFullYear()} {t('allRightsReserved')}
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a href="#contact" className="hover:text-white transition-colors">{t('privacyPolicy')}</a>
            <span>•</span>
            <a href="#contact" className="hover:text-white transition-colors">{t('termsConditions')}</a>
            <span>•</span>
            <a href="#contact" className="hover:text-white transition-colors">{t('cookiePolicy')}</a>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-950 hover:bg-white text-neutral-300 hover:text-black transition-colors border border-neutral-800 cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
