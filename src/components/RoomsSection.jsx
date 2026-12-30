import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { hotelData } from '../data/hotelData';
import { RoomDetailModal } from './RoomDetailModal';
import {
  Users,
  Maximize,
  Bed,
  Eye,
  Calendar
} from 'lucide-react';

export const RoomsSection = ({ onSelectRoomForBooking }) => {
  const { lang, formatPrice, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedRoomForModal, setSelectedRoomForModal] = useState(null);

  const filters = [
    { id: 'all', label: t('filterAll') },
    { id: 'seaview', label: t('filterSeaView') },
    { id: 'family', label: t('filterFamily') },
    { id: 'standard', label: t('filterStandard') }
  ];

  const filteredRooms = activeFilter === 'all'
    ? hotelData.rooms
    : hotelData.rooms.filter(r => r.category === activeFilter);

  return (
    <section id="rooms" className="py-20 lg:py-28 bg-neutral-950 relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black border border-neutral-800 text-white text-xs font-bold tracking-widest uppercase mb-4">
            <span className="w-2 h-2 rounded-full bg-white" />
            <span>{t('roomsEyebrow')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            <span>{t('roomsTitle')} </span>
            <span className="text-neutral-400">{t('roomsTitleHighlight')}</span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg">
            {t('roomsSubtitle')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                  activeFilter === f.id
                    ? 'bg-white text-black border-white scale-105'
                    : 'bg-black text-neutral-300 hover:text-white border-neutral-800 hover:border-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="bg-black rounded-3xl overflow-hidden border border-neutral-800 hover:border-white transition-all duration-300 hover:-translate-y-1.5 shadow-xl group flex flex-col justify-between"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={lang === 'ar' ? room.nameAr : room.nameEn}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

                <div className="absolute top-4 left-4 bg-black/90 backdrop-blur-md border border-white text-white text-[11px] font-extrabold uppercase px-3 py-1 rounded-full shadow-lg">
                  {lang === 'ar' ? room.tagAr : room.tagEn}
                </div>

                <div className="absolute bottom-4 right-4 bg-black/95 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-neutral-700 text-right">
                  <div className="text-xs text-neutral-400">{t('perNight')}</div>
                  <div className="text-xl font-black text-white">
                    {formatPrice(room.priceUSD)}
                  </div>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-white mb-2">
                    {lang === 'ar' ? room.nameAr : room.nameEn}
                  </h3>

                  <p className="text-neutral-300 text-xs sm:text-sm line-clamp-2 mb-4 leading-relaxed">
                    {lang === 'ar' ? room.descAr : room.descEn}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-xs text-neutral-300 mb-6 bg-neutral-950 p-3 rounded-2xl border border-neutral-800">
                    <div className="flex items-center gap-1.5">
                      <Maximize className="w-3.5 h-3.5 text-white" />
                      <span>{room.size} m²</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-white" />
                      <span>{room.capacity}</span>
                    </div>
                    <div className="flex items-center gap-1.5 truncate">
                      <Bed className="w-3.5 h-3.5 text-white shrink-0" />
                      <span className="truncate">{lang === 'ar' ? room.bedAr : room.bedEn}</span>
                    </div>
                    <div className="flex items-center gap-1.5 truncate">
                      <Eye className="w-3.5 h-3.5 text-white shrink-0" />
                      <span className="truncate">{lang === 'ar' ? room.viewAr : room.viewEn}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={() => setSelectedRoomForModal(room)}
                    className="flex-1 py-3 px-3 rounded-xl bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 hover:border-white text-white text-xs font-bold transition-all text-center cursor-pointer"
                  >
                    {t('viewDetails')}
                  </button>

                  <button
                    onClick={() => onSelectRoomForBooking(room)}
                    className="flex-1 py-3 px-3 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5 text-black" />
                    <span>{t('bookThisRoom')}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedRoomForModal && (
        <RoomDetailModal
          room={selectedRoomForModal}
          onClose={() => setSelectedRoomForModal(null)}
          onBookRoom={(room) => {
            setSelectedRoomForModal(null);
            onSelectRoomForBooking(room);
          }}
        />
      )}
    </section>
  );
};
