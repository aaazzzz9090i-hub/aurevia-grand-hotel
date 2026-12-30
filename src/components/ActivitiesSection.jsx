import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Sun,
  Sunset,
  Moon,
  CheckCircle2
} from 'lucide-react';

export const ActivitiesSection = () => {
  const { t } = useLanguage();

  const timeline = [
    {
      time: "07:00 – 12:00",
      icon: Sun,
      title: t('morningTitle'),
      desc: t('morningDesc'),
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
      highlights: [
        "Sunrise Pier Yoga",
        "Infinity Lap Swimming",
        "Morning Reef Snorkeling"
      ]
    },
    {
      time: "12:00 – 18:00",
      icon: Sunset,
      title: t('afternoonTitle'),
      desc: t('afternoonDesc'),
      image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
      highlights: [
        "Aurevia Aqua Slides",
        "Noir Spa & Hammam",
        "Private Cabana Lounging"
      ]
    },
    {
      time: "18:00 – 23:30",
      icon: Moon,
      title: t('eveningTitle'),
      desc: t('eveningDesc'),
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
      highlights: [
        "Seaside Tasting Dinner",
        "Live Acoustic Sets",
        "Courtyard Night Lounge"
      ]
    }
  ];

  return (
    <section id="activities" className="py-20 lg:py-28 bg-black relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-950 border border-neutral-800 text-white text-xs font-bold tracking-widest uppercase mb-4">
            <span className="w-2 h-2 rounded-full bg-white" />
            <span>{t('activitiesEyebrow')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            <span>{t('activitiesTitle')} </span>
            <span className="text-neutral-400">{t('activitiesTitleHighlight')}</span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg">
            {t('activitiesSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {timeline.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-neutral-950 border border-neutral-800 rounded-3xl overflow-hidden hover:border-white transition-all duration-300 shadow-xl group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-black/30 to-transparent" />

                    <div className="absolute top-4 left-4 bg-black/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/25 text-xs font-bold text-white flex items-center gap-2">
                      <Icon className="w-4 h-4 text-white" />
                      <span>{item.time}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-extrabold text-white mb-3">
                      {item.title}
                    </h3>
                    <p className="text-neutral-300 text-sm leading-relaxed mb-6">
                      {item.desc}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-neutral-800">
                      {item.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-neutral-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
