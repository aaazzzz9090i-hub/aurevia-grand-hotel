import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { hotelData } from '../data/hotelData';
import {
  Camera,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export const GallerySection = () => {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const images = hotelData.gallery;

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'beach', label: 'Beach & Coast' },
    { id: 'pools', label: 'Pools' },
    { id: 'rooms', label: 'Suites' },
    { id: 'dining', label: 'Dining' },
    { id: 'spa', label: 'Noir Spa' },
    { id: 'diving', label: 'Marine' }
  ];

  const filtered = activeFilter === 'all'
    ? images
    : images.filter(img => img.category === activeFilter);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-black relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-950 border border-neutral-800 text-white text-xs font-bold tracking-widest uppercase mb-4">
            <Camera className="w-3.5 h-3.5" />
            <span>{t('gallery')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            <span>Monochrome Frames of </span>
            <span className="text-neutral-400">AUREVIA GRAND</span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg">
            Explore curated architectural photography from our shoreline, infinity pools, and suites.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                  activeFilter === cat.id
                    ? 'bg-white text-black border-white'
                    : 'bg-neutral-950 text-neutral-300 border-neutral-800 hover:border-white hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="relative h-56 sm:h-64 rounded-2xl overflow-hidden cursor-pointer group border border-neutral-800 hover:border-white transition-all shadow-lg"
            >
              <img
                src={item.image}
                alt={lang === 'ar' ? item.titleAr : item.titleEn}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/65 transition-colors flex items-center justify-center p-4">
                <div className="opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all text-center">
                  <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center mx-auto mb-2 shadow-lg">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                  <div className="text-xs font-bold text-white">
                    {lang === 'ar' ? item.titleAr : item.titleEn}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 animate-fadeIn">
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 z-50 w-11 h-11 rounded-full bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors border border-white/20 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={() => setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors border border-white/20 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors border border-white/20 cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-5xl max-h-[85vh] flex flex-col items-center">
            <img
              src={filtered[lightboxIndex].image}
              alt={filtered[lightboxIndex].titleEn}
              className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl border border-neutral-800"
            />
            <div className="mt-4 text-center">
              <h3 className="text-base sm:text-lg font-bold text-white">
                {lang === 'ar' ? filtered[lightboxIndex].titleAr : filtered[lightboxIndex].titleEn}
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                {lightboxIndex + 1} of {filtered.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
