import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Star, ChevronRight } from 'lucide-react';

export const Hero = ({ onOpenBooking }) => {
  const { t, isRTL } = useLanguage();

  const heroBackgrounds = [
    {
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=85",
      caption: "Private Shoreline & Pier"
    },
    {
      url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1920&q=85",
      caption: "Infinity Pools & Courtyards"
    },
    {
      url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1920&q=85",
      caption: "Monochrome Ocean Suites"
    }
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroBackgrounds.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroBackgrounds.length]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 bg-black">
      {heroBackgrounds.map((bg, idx) => (
        <div
          key={bg.url}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === activeSlide ? 'opacity-45 scale-105' : 'opacity-0 scale-100'
          }`}
          style={{
            backgroundImage: `url('${bg.url}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transition: 'opacity 1.5s ease-in-out, transform 8s ease'
          }}
        />
      ))}

      {/* Monochrome Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/65 to-black/75 z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-neutral-950/90 backdrop-blur-md border border-white/30 text-white text-xs sm:text-sm font-bold tracking-[0.2em] uppercase mb-6">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span>{t('heroEyebrow')}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.15] max-w-5xl mb-6">
          <span>{t('heroTitlePart1')} </span>
          <span className="text-white underline decoration-white/40 decoration-4 underline-offset-8">
            {t('heroTitleHighlight')}
          </span>
        </h1>

        <p className="text-neutral-300 text-sm sm:text-lg md:text-xl max-w-3xl leading-relaxed mb-8 sm:mb-10 font-normal">
          {t('heroSubtitle')}
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto mb-12">
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-neutral-200 text-black font-extrabold text-base sm:text-lg shadow-[0_0_30px_rgba(255,255,255,0.25)] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3 cursor-pointer"
          >
            <span>{t('heroBookBtn')}</span>
            <ChevronRight className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
          </button>

          <button
            onClick={() => scrollToSection('rooms')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-black/80 hover:bg-neutral-900 text-white font-bold text-base sm:text-lg border border-white/30 hover:border-white backdrop-blur-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{t('heroExploreBtn')}</span>
          </button>
        </div>

        <div className="flex items-center gap-3 bg-neutral-950/90 backdrop-blur-md border border-neutral-800 px-5 py-2.5 rounded-full text-xs sm:text-sm text-neutral-300">
          <div className="flex text-white">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-white" />
            ))}
          </div>
          <span className="font-semibold text-white">{t('heroRating')}</span>
        </div>

        <div className="flex items-center gap-2 mt-8">
          {heroBackgrounds.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === activeSlide ? 'w-8 bg-white' : 'w-2 bg-white/30 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
