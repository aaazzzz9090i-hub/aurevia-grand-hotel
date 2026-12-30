import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { hotelData } from '../data/hotelData';
import {
  Waves,
  Droplets,
  Anchor,
  Sparkles,
  Compass,
  Smile,
  ChevronRight
} from 'lucide-react';

export const FacilitiesSection = () => {
  const { lang, t, isRTL } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);

  const iconMap = {
    Waves,
    Droplets,
    Anchor,
    Sparkles,
    Compass,
    Smile
  };

  const facilities = hotelData.facilities;

  return (
    <section id="facilities" className="py-20 lg:py-28 bg-black relative overflow-hidden border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-950 border border-neutral-800 text-white text-xs font-bold tracking-widest uppercase mb-4">
            <span className="w-2 h-2 rounded-full bg-white" />
            <span>{t('facilitiesEyebrow')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            <span>{t('facilitiesTitle')} </span>
            <span className="text-neutral-400">{t('facilitiesTitleHighlight')}</span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg">
            {t('facilitiesSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 bg-neutral-950 border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <div className="lg:col-span-5 space-y-3">
            {facilities.map((fac, idx) => {
              const Icon = iconMap[fac.icon] || Waves;
              const isActive = activeTab === idx;
              return (
                <button
                  key={fac.id}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-4 rounded-2xl transition-all flex items-center justify-between cursor-pointer border ${
                    isActive
                      ? 'bg-black border-white text-white shadow-lg'
                      : 'bg-transparent border-transparent text-neutral-400 hover:bg-black/50 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      isActive ? 'bg-white text-black' : 'bg-black text-white border border-neutral-800'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-sm sm:text-base">
                        {lang === 'ar' ? fac.titleAr : fac.titleEn}
                      </div>
                      <div className="text-[11px] text-neutral-400">
                        {lang === 'ar' ? fac.statsAr : fac.statsEn}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform ${
                    isActive ? 'text-white translate-x-1' : 'text-neutral-600'
                  } ${isRTL ? 'rotate-180' : ''}`} />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl group">
              <img
                src={facilities[activeTab].image}
                alt={facilities[activeTab].titleEn}
                className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8">
                <div className="inline-block px-3 py-1 rounded-full bg-white text-black text-xs font-black uppercase mb-3">
                  {lang === 'ar' ? facilities[activeTab].statsAr : facilities[activeTab].statsEn}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                  {lang === 'ar' ? facilities[activeTab].titleAr : facilities[activeTab].titleEn}
                </h3>
                <p className="text-neutral-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                  {lang === 'ar' ? facilities[activeTab].descAr : facilities[activeTab].descEn}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white text-black flex items-center justify-center shrink-0">
              <Waves className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-1">
                {lang === 'ar' ? 'أكوا بارك آمنة ومراقبة' : 'Supervised Aquatic Fun'}
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {lang === 'ar'
                  ? 'منقذون مدربون ومناطق ألعاب مائية خاصة لسلامة الأطفال بالكامل.'
                  : 'Certified lifeguards, safety vests, and daily sanitized water circuits.'}
              </p>
            </div>
          </div>

          <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white text-black flex items-center justify-center shrink-0">
              <Anchor className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-1">
                {lang === 'ar' ? 'رصيف بحري خاص للشعب' : 'Private Reef Pier'}
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {lang === 'ar'
                  ? 'ممشى خشبي يتيح لك الغطس مباشرة فوق الشعب المرجانية دون قوارب.'
                  : 'Walk 160m offshore to snorkel directly above coastal coral reefs.'}
              </p>
            </div>
          </div>

          <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white text-black flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-1">
                {lang === 'ar' ? 'استرخاء نوار سبا' : 'Noir Spa Sanctuary'}
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {lang === 'ar'
                  ? 'جلسات تدليك وحمام تركي من الحجر الأسود لتجديد النشاط.'
                  : 'Black-stone Turkish hammam rituals and deep restorative therapies.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
