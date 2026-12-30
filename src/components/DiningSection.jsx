import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { hotelData } from '../data/hotelData';
import {
  Utensils,
  Clock,
  Shirt,
  Sparkles,
  Check
} from 'lucide-react';

export const DiningSection = () => {
  const { lang, t } = useLanguage();
  const [selectedOutlet, setSelectedOutlet] = useState(0);

  const outlets = hotelData.dining;
  const current = outlets[selectedOutlet];

  return (
    <section id="dining" className="py-20 lg:py-28 bg-neutral-950 relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black border border-neutral-800 text-white text-xs font-bold tracking-widest uppercase mb-4">
            <span className="w-2 h-2 rounded-full bg-white" />
            <span>{t('diningEyebrow')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            <span>{t('diningTitle')} </span>
            <span className="text-neutral-400">{t('diningTitleHighlight')}</span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg">
            {t('diningSubtitle')}
          </p>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-4 mb-10 no-scrollbar justify-start sm:justify-center">
          {outlets.map((outlet, idx) => (
            <button
              key={outlet.id}
              onClick={() => setSelectedOutlet(idx)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer border ${
                selectedOutlet === idx
                  ? 'bg-white text-black border-white scale-105'
                  : 'bg-black text-neutral-300 border-neutral-800 hover:border-white hover:text-white'
              }`}
            >
              {lang === 'ar' ? outlet.nameAr : outlet.nameEn}
            </button>
          ))}
        </div>

        <div className="bg-black border-2 border-neutral-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[460px]">
              <img
                src={current.image}
                alt={lang === 'ar' ? current.nameAr : current.nameEn}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent lg:hidden" />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-950 text-white text-xs font-bold uppercase mb-4 border border-neutral-800">
                  <Utensils className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? current.cuisineAr : current.cuisineEn}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                  {lang === 'ar' ? current.nameAr : current.nameEn}
                </h3>

                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-6">
                  {lang === 'ar' ? current.descAr : current.descEn}
                </p>

                <div className="space-y-3 mb-6 bg-neutral-950 p-4 rounded-2xl border border-neutral-800">
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-200">
                    <Clock className="w-4 h-4 text-white shrink-0" />
                    <div>
                      <strong className="text-white me-1">{t('openingHours')}:</strong>
                      <span>{lang === 'ar' ? current.hoursAr : current.hoursEn}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-200">
                    <Shirt className="w-4 h-4 text-white shrink-0" />
                    <div>
                      <strong className="text-white me-1">{t('dressCode')}:</strong>
                      <span>{lang === 'ar' ? current.dressAr : current.dressEn}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs uppercase font-extrabold tracking-wider text-neutral-400 mb-3">
                    {t('viewMenu')}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(lang === 'ar' ? current.highlightsAr : current.highlightsEn).map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-white">
                        <Check className="w-4 h-4 text-white shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
                <span className="text-white font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>All-Inclusive Dining Privilege</span>
                </span>
                <span>Included with every stay</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
