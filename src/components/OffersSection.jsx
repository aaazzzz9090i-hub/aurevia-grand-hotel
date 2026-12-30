import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { hotelData } from '../data/hotelData';
import {
  Copy,
  Check,
  Calendar,
  Gift,
  ChevronRight
} from 'lucide-react';

export const OffersSection = ({ onClaimOffer }) => {
  const { lang, t, isRTL } = useLanguage();
  const [copiedCode, setCopiedCode] = useState(null);

  const offers = hotelData.offers;

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <section id="offers" className="py-20 lg:py-28 bg-neutral-950 relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black border border-neutral-800 text-white text-xs font-bold tracking-widest uppercase mb-4">
            <Gift className="w-3.5 h-3.5" />
            <span>{t('offersEyebrow')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            <span>{t('offersTitle')} </span>
            <span className="text-neutral-400">{t('offersTitleHighlight')}</span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg">
            {t('offersSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="bg-black border-2 border-neutral-800 hover:border-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 shadow-2xl relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-white text-black text-xs font-black uppercase tracking-wider">
                    {lang === 'ar' ? offer.discountAr : offer.discount}
                  </span>
                  <span className="text-xs text-neutral-400 font-semibold">
                    {lang === 'ar' ? offer.badgeAr : offer.badgeEn}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
                  {lang === 'ar' ? offer.titleAr : offer.titleEn}
                </h3>

                <p className="text-neutral-300 text-sm leading-relaxed mb-6">
                  {lang === 'ar' ? offer.descAr : offer.descEn}
                </p>

                <div className="text-xs text-neutral-400 font-medium mb-6 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-white" />
                  <span>{lang === 'ar' ? offer.validUntilAr : offer.validUntilEn}</span>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-neutral-800">
                <div className="flex items-center justify-between bg-neutral-950 border border-dashed border-neutral-700 p-2.5 rounded-xl">
                  <div className="text-xs text-neutral-300">
                    <span className="text-neutral-400 me-1.5">{t('promoCodeLabel')}</span>
                    <strong className="text-white font-mono tracking-wider">{offer.code}</strong>
                  </div>
                  <button
                    onClick={() => handleCopy(offer.code)}
                    className="p-1.5 rounded-lg bg-black hover:bg-white text-white hover:text-black transition-colors cursor-pointer"
                    title="Copy code"
                  >
                    {copiedCode === offer.code ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <button
                  onClick={() => onClaimOffer(offer)}
                  className="w-full bg-white hover:bg-neutral-200 text-black font-extrabold py-3 rounded-xl transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
                >
                  <span>{t('claimOffer')}</span>
                  <ChevronRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
