import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { hotelData } from '../data/hotelData';
import {
  Star,
  Quote,
  CheckCircle2
} from 'lucide-react';

export const ReviewsSection = () => {
  const { lang, t } = useLanguage();

  const reviews = hotelData.reviews;

  return (
    <section className="py-20 lg:py-28 bg-black relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-950 border border-neutral-800 text-white text-xs font-bold tracking-widest uppercase mb-4">
            <Star className="w-3.5 h-3.5 fill-white text-white" />
            <span>{t('reviewsEyebrow')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            <span>{t('reviewsTitle')} </span>
            <span className="text-neutral-400">{t('reviewsTitleHighlight')}</span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg">
            {t('reviewsSubtitle')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
            <div className="bg-neutral-950 border border-neutral-800 px-6 py-3 rounded-2xl flex items-center gap-3 shadow-lg">
              <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-black">
                ★
              </div>
              <div className="text-left">
                <div className="text-xs text-neutral-400">Travelers' Choice</div>
                <div className="text-lg font-black text-white flex items-center gap-2">
                  <span>{t('tripAdvisorScore')}</span>
                  <div className="flex text-white">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-white" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-neutral-950 border border-neutral-800 px-6 py-3 rounded-2xl flex items-center gap-3 shadow-lg">
              <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-black">
                9.1
              </div>
              <div className="text-left">
                <div className="text-xs text-neutral-400">Verified Guest Index</div>
                <div className="text-lg font-black text-white flex items-center gap-2">
                  <span>{t('bookingComScore')}</span>
                  <span className="text-sm font-bold text-neutral-300">Exceptional</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-neutral-950 border border-neutral-800 hover:border-white p-6 rounded-3xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-xl relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-white">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-white" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-neutral-700 group-hover:text-white transition-colors" />
                </div>

                <p className="text-neutral-200 text-xs sm:text-sm leading-relaxed mb-6 italic">
                  "{lang === 'ar' ? rev.textAr : rev.textEn}"
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-800">
                <div className="font-extrabold text-sm text-white">{rev.name}</div>
                <div className="text-xs text-neutral-400">{rev.country}</div>
                <div className="mt-2 flex items-center gap-1.5 text-[11px] text-neutral-300 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                  <span>{t('verifiedGuest')} • {rev.room}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
