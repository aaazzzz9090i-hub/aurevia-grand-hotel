import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Calendar,
  Users,
  Bed,
  Search,
  CheckCircle2,
  ShieldCheck,
  Tag
} from 'lucide-react';

export const BookingWidget = ({ onSearch }) => {
  const { t } = useLanguage();

  const today = new Date();
  const defaultCheckIn = new Date(today);
  defaultCheckIn.setDate(today.getDate() + 3);

  const defaultCheckOut = new Date(today);
  defaultCheckOut.setDate(today.getDate() + 8);

  const formatDate = (date) => date.toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(formatDate(defaultCheckIn));
  const [checkOut, setCheckOut] = useState(formatDate(defaultCheckOut));
  const [adults, setAdults] = useState('2');
  const [children, setChildren] = useState('0');
  const [roomType, setRoomType] = useState('all');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({
      checkIn,
      checkOut,
      adults: parseInt(adults, 10),
      children: parseInt(children, 10),
      roomType
    });
  };

  return (
    <div className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 -mt-10 lg:-mt-14 mb-16">
      <div className="bg-neutral-950 border-2 border-neutral-800 hover:border-white/50 rounded-3xl p-5 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-all">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-center">
          <div className="bg-black p-3 rounded-2xl border border-neutral-800 flex flex-col justify-center">
            <label className="text-[11px] font-bold text-white uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>{t('checkIn')}</span>
            </label>
            <input
              type="date"
              value={checkIn}
              min={formatDate(today)}
              onChange={(e) => setCheckIn(e.target.value)}
              className="bg-transparent text-white text-sm font-semibold focus:outline-none cursor-pointer w-full"
            />
          </div>

          <div className="bg-black p-3 rounded-2xl border border-neutral-800 flex flex-col justify-center">
            <label className="text-[11px] font-bold text-white uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>{t('checkOut')}</span>
            </label>
            <input
              type="date"
              value={checkOut}
              min={checkIn}
              onChange={(e) => setCheckOut(e.target.value)}
              className="bg-transparent text-white text-sm font-semibold focus:outline-none cursor-pointer w-full"
            />
          </div>

          <div className="bg-black p-3 rounded-2xl border border-neutral-800 flex flex-col justify-center">
            <label className="text-[11px] font-bold text-white uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              <span>{t('guests')}</span>
            </label>
            <div className="flex items-center gap-2">
              <select
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
                className="bg-transparent text-white text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer w-1/2"
              >
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num} value={num} className="bg-black text-white">
                    {num} {t('adults')}
                  </option>
                ))}
              </select>
              <span className="text-neutral-600">•</span>
              <select
                value={children}
                onChange={(e) => setChildren(e.target.value)}
                className="bg-transparent text-white text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer w-1/2"
              >
                {[0, 1, 2, 3, 4].map((num) => (
                  <option key={num} value={num} className="bg-black text-white">
                    {num} {t('children')}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="bg-black p-3 rounded-2xl border border-neutral-800 flex flex-col justify-center">
            <label className="text-[11px] font-bold text-white uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Bed className="w-3.5 h-3.5" />
              <span>{t('roomType')}</span>
            </label>
            <select
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              className="bg-transparent text-white text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer w-full"
            >
              <option value="all" className="bg-black text-white">{t('allRoomTypes')}</option>
              <option value="seaview" className="bg-black text-white">Horizon Sea View</option>
              <option value="family" className="bg-black text-white">Family Suite</option>
              <option value="standard" className="bg-black text-white">Classic & Studio</option>
            </select>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <button
              type="submit"
              className="w-full h-full min-h-[52px] bg-white hover:bg-neutral-200 text-black font-extrabold text-sm sm:text-base rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Search className="w-4 h-4 text-black" />
              <span>{t('checkAvailability')}</span>
            </button>
          </div>
        </form>

        <div className="mt-4 pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-400">
          <div className="flex items-center gap-2 text-neutral-300">
            <CheckCircle2 className="w-4 h-4 text-white" />
            <span>{t('bestRateGuaranteed')}</span>
          </div>
          <div className="flex items-center gap-2 text-neutral-300">
            <ShieldCheck className="w-4 h-4 text-white" />
            <span>{t('instantConfirmation')}</span>
          </div>
          <div className="flex items-center gap-2 text-white font-semibold">
            <Tag className="w-3.5 h-3.5" />
            <span>{t('allInclusiveResort')}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
