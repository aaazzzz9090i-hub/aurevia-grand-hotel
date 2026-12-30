import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Compass,
  Sparkles,
  Info
} from 'lucide-react';

export const VirtualTourSection = () => {
  const { lang, t } = useLanguage();
  const [activeScene, setActiveScene] = useState(0);
  const [selectedHotspot, setSelectedHotspot] = useState(null);

  const scenes = [
    {
      id: "beach-pier",
      name: t('vtBeachView'),
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85",
      hotspots: [
        {
          x: 75,
          y: 45,
          titleEn: "160m Architectural Pier",
          titleAr: "الرصيف البحري المعماري بطول 160م",
          descEn: "Direct walkway to deep water and vibrant coastal reef snorkeling.",
          descAr: "ممشى مباشر إلى المياه العميقة ومناطق السنوركلينج."
        },
        {
          x: 35,
          y: 65,
          titleEn: "Monochrome Beach Cabanas",
          titleAr: "كبائن شاطئية خاصة",
          descEn: "Reserved for hotel guests with chilled towels and espresso service.",
          descAr: "مخصصة لنزلاء الفندق مع خدمة الفوط والمشروبات."
        }
      ]
    },
    {
      id: "pools-aqua",
      name: t('vtPoolView'),
      image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1600&q=85",
      hotspots: [
        {
          x: 48,
          y: 35,
          titleEn: "Aurevia Aqua Slides",
          titleAr: "برج زلاقات أوريفيا",
          descEn: "Eight modern slides surrounded by minimalist courtyard palms.",
          descAr: "ثماني زلاقات مائية عصرية محاطة بأفنية النخيل."
        },
        {
          x: 70,
          y: 70,
          titleEn: "Infinity Edge Deck",
          titleAr: "تراس مسبح الإنفينيتي",
          descEn: "Heated winter water with uninterrupted horizon views.",
          descAr: "مياه مدفأة شتاءً مع إطلالة مفتوحة على الأفق."
        }
      ]
    },
    {
      id: "room-suite",
      name: t('vtRoomView'),
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=85",
      hotspots: [
        {
          x: 80,
          y: 40,
          titleEn: "Cantilevered Sea Balcony",
          titleAr: "شرفة بحرية خاصة",
          descEn: "Frameless glass balustrade overlooking the northern coast.",
          descAr: "شرفة زجاجية مطلة على الساحل الشمالي."
        },
        {
          x: 40,
          y: 60,
          titleEn: "Emperor King Bed",
          titleAr: "سرير إمبراطور كينج",
          descEn: "Tailored Egyptian cotton linens in crisp white.",
          descAr: "مفروشات قطن مصري فاخر باللون الأبيض النقي."
        }
      ]
    }
  ];

  const currentScene = scenes[activeScene];

  return (
    <section className="py-20 lg:py-28 bg-neutral-950 relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black border border-neutral-800 text-white text-xs font-bold tracking-widest uppercase mb-4">
            <Compass className="w-3.5 h-3.5 animate-spin-slow" />
            <span>{t('vtEyebrow')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            <span>{t('vtTitle')} </span>
            <span className="text-neutral-400">{t('vtTitleHighlight')}</span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg">
            {t('vtSubtitle')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8">
            {scenes.map((scene, idx) => (
              <button
                key={scene.id}
                onClick={() => {
                  setActiveScene(idx);
                  setSelectedHotspot(null);
                }}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                  activeScene === idx
                    ? 'bg-white text-black border-white'
                    : 'bg-black text-neutral-300 border-neutral-800 hover:border-white hover:text-white'
                }`}
              >
                {scene.name}
              </button>
            ))}
          </div>
        </div>

        <div className="relative rounded-3xl overflow-hidden border-2 border-neutral-800 shadow-2xl bg-black h-[380px] sm:h-[520px]">
          <img
            src={currentScene.image}
            alt={currentScene.name}
            className="w-full h-full object-cover transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

          <div className="absolute top-4 left-4 bg-black/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/30 text-xs font-bold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            <span>360° Interactive View</span>
          </div>

          {currentScene.hotspots.map((spot, i) => (
            <div
              key={i}
              className="absolute z-20 transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            >
              <button
                onClick={() => setSelectedHotspot(spot)}
                className="relative group p-2 cursor-pointer"
                aria-label="Hotspot"
              >
                <span className="absolute inset-0 rounded-full bg-white opacity-35 animate-ping" />
                <span className="relative w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-bold shadow-[0_0_20px_rgba(255,255,255,0.6)] group-hover:scale-125 transition-transform">
                  <Info className="w-4 h-4" />
                </span>
              </button>
            </div>
          ))}

          {selectedHotspot && (
            <div className="absolute bottom-6 left-6 right-6 sm:left-auto sm:right-6 sm:max-w-md bg-black/95 backdrop-blur-xl border-2 border-white p-5 rounded-2xl shadow-2xl z-30 animate-fadeIn">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h4 className="text-base font-extrabold text-white">
                  {lang === 'ar' ? selectedHotspot.titleAr : selectedHotspot.titleEn}
                </h4>
                <button
                  onClick={() => setSelectedHotspot(null)}
                  className="text-neutral-400 hover:text-white text-xs font-bold px-2 py-0.5 rounded bg-neutral-900 cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {lang === 'ar' ? selectedHotspot.descAr : selectedHotspot.descEn}
              </p>
            </div>
          )}

          <div className="absolute bottom-4 left-6 hidden sm:flex items-center gap-2 bg-black/85 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs text-neutral-300 border border-white/15 pointer-events-none">
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>{t('vtExploreHotspots')}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
