import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  CheckCircle2,
  Sparkles,
  Anchor,
  Waves,
  Utensils,
  BedDouble
} from 'lucide-react';

export const IntroStory = () => {
  const { t } = useLanguage();

  const stats = [
    { icon: Anchor, value: "380m", title: t('statBeach'), sub: t('statBeachSub') },
    { icon: Waves, value: "5", title: t('statPools'), sub: t('statPoolsSub') },
    { icon: Sparkles, value: "8", title: t('statAqua'), sub: t('statAquaSub') },
    { icon: Utensils, value: "6", title: t('statDining'), sub: t('statDiningSub') },
    { icon: BedDouble, value: "320+", title: t('statRooms'), sub: t('statRoomsSub') }
  ];

  return (
    <section className="py-20 lg:py-28 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-950 border border-neutral-800 text-white text-xs font-bold tracking-widest uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-white" />
              <span>{t('introEyebrow')}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
              <span>{t('introTitle')} </span>
              <span className="text-white underline decoration-neutral-600 decoration-4 underline-offset-8">
                {t('introTitleHighlight')}
              </span>
            </h2>

            <div className="space-y-4 text-neutral-300 text-base sm:text-lg leading-relaxed mb-8">
              <p>{t('introP1')}</p>
              <p>{t('introP2')}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 mb-8">
              {[
                t('introFeature1'),
                t('introFeature2'),
                t('introFeature3'),
                t('introFeature4')
              ].map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-neutral-950 p-3.5 rounded-xl border border-neutral-800">
                  <CheckCircle2 className="w-5 h-5 text-white shrink-0 mt-0.5" />
                  <span className="text-sm font-semibold text-white">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden border-2 border-neutral-800 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80"
                alt="AUREVIA GRAND HOTEL Coastline"
                className="w-full h-[420px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
            </div>

            <div className="absolute -bottom-6 -left-6 sm:-left-8 bg-black border-2 border-white p-5 sm:p-6 rounded-3xl shadow-2xl z-20 max-w-[260px]">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-black text-lg">
                  5★
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-neutral-400 font-bold">AUREVIA GRAND</div>
                  <div className="text-white font-extrabold text-sm">Monochrome Edition</div>
                </div>
              </div>
              <p className="text-xs text-neutral-300">
                Architectural beachfront hospitality crafted in pure black and white.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6 pt-6">
          {stats.map((s, idx) => {
            const IconComponent = s.icon;
            return (
              <div
                key={idx}
                className="bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 hover:border-white p-5 rounded-2xl transition-all text-center group flex flex-col items-center justify-center"
              >
                <div className="w-11 h-11 rounded-xl bg-black border border-neutral-800 group-hover:border-white flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                  {s.value}
                </div>
                <div className="text-xs sm:text-sm font-bold text-white mb-1">
                  {s.title}
                </div>
                <div className="text-[11px] text-neutral-400">
                  {s.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
