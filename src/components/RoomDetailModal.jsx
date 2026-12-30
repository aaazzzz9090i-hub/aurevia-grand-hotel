import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  X,
  Check,
  Users,
  Maximize,
  Bed,
  Eye,
  Calendar,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export const RoomDetailModal = ({ room, onClose, onBookRoom }) => {
  const { lang, formatPrice, t } = useLanguage();
  const [activePhoto, setActivePhoto] = useState(0);

  if (!room) return null;

  const photos = room.gallery && room.gallery.length > 0 ? room.gallery : [room.image];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-neutral-950 border-2 border-neutral-800 rounded-3xl shadow-2xl overflow-hidden my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/80 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors border border-white/20 cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[85vh] overflow-y-auto">
          <div className="lg:col-span-7 bg-black flex flex-col justify-between p-4 sm:p-6">
            <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80 mb-3 border border-neutral-800">
              <img
                src={photos[activePhoto]}
                alt={lang === 'ar' ? room.nameAr : room.nameEn}
                className="w-full h-full object-cover transition-all duration-500"
              />
              {photos.length > 1 && (
                <div className="absolute inset-0 flex items-center justify-between px-3 pointer-events-none">
                  <button
                    onClick={() => setActivePhoto((prev) => (prev > 0 ? prev - 1 : photos.length - 1))}
                    className="pointer-events-auto w-9 h-9 rounded-full bg-black/70 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActivePhoto((prev) => (prev < photos.length - 1 ? prev + 1 : 0))}
                    className="pointer-events-auto w-9 h-9 rounded-full bg-black/70 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            {photos.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {photos.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePhoto(i)}
                    className={`relative w-20 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      i === activePhoto ? 'border-white scale-105' : 'border-transparent opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-neutral-800 text-center">
              <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-800">
                <Maximize className="w-4 h-4 text-white mx-auto mb-1" />
                <div className="text-xs text-neutral-400">{t('sqm')}</div>
                <div className="text-sm font-bold text-white">{room.size} m²</div>
              </div>
              <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-800">
                <Users className="w-4 h-4 text-white mx-auto mb-1" />
                <div className="text-xs text-neutral-400">{t('guestsMax')}</div>
                <div className="text-sm font-bold text-white">{room.capacity}</div>
              </div>
              <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-800">
                <Bed className="w-4 h-4 text-white mx-auto mb-1" />
                <div className="text-xs text-neutral-400">{t('bedType')}</div>
                <div className="text-xs font-bold text-white truncate">{lang === 'ar' ? room.bedAr : room.bedEn}</div>
              </div>
              <div className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-800">
                <Eye className="w-4 h-4 text-white mx-auto mb-1" />
                <div className="text-xs text-neutral-400">View</div>
                <div className="text-xs font-bold text-white truncate">{lang === 'ar' ? room.viewAr : room.viewEn}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 flex flex-col justify-between">
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-black border border-white text-white text-xs font-bold uppercase mb-3">
                {lang === 'ar' ? room.tagAr : room.tagEn}
              </div>

              <h3 className="text-2xl font-extrabold text-white mb-2">
                {lang === 'ar' ? room.nameAr : room.nameEn}
              </h3>

              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-3xl font-black text-white">{formatPrice(room.priceUSD)}</span>
                <span className="text-xs text-neutral-400">{t('perNight')}</span>
                <span className="ms-2 px-2.5 py-0.5 rounded-md bg-neutral-900 border border-neutral-700 text-[11px] font-semibold text-white">
                  {t('allInclusiveBadge')}
                </span>
              </div>

              <p className="text-neutral-300 text-sm leading-relaxed mb-6">
                {lang === 'ar' ? room.descAr : room.descEn}
              </p>

              <div className="mb-6">
                <h4 className="text-xs uppercase tracking-wider font-bold text-neutral-400 mb-3">
                  Included In-Room Amenities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(lang === 'ar' ? room.amenitiesAr : room.amenitiesEn).map((amenity, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-neutral-200">
                      <Check className="w-3.5 h-3.5 text-white shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-800">
              <button
                onClick={() => {
                  onClose();
                  onBookRoom(room);
                }}
                className="w-full bg-white hover:bg-neutral-200 text-black font-extrabold py-3.5 rounded-xl flex items-center justify-center gap-2 text-base transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Calendar className="w-5 h-5 text-black" />
                <span>{t('bookThisRoom')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
