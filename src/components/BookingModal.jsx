import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { hotelData } from '../data/hotelData';
import {
  X,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Printer
} from 'lucide-react';

export const BookingModal = ({ isOpen, onClose, initialData }) => {
  const { lang, formatPrice, t, isRTL } = useLanguage();

  const today = new Date();
  const defIn = new Date(today);
  defIn.setDate(today.getDate() + 3);
  const defOut = new Date(today);
  defOut.setDate(today.getDate() + 8);
  const formatDate = (d) => d.toISOString().split('T')[0];

  const [step, setStep] = useState(1);
  const [selectedRoomId, setSelectedRoomId] = useState(initialData?.room?.id || hotelData.rooms[0].id);
  const [checkIn, setCheckIn] = useState(initialData?.checkIn || formatDate(defIn));
  const [checkOut, setCheckOut] = useState(initialData?.checkOut || formatDate(defOut));
  const [adults, setAdults] = useState(initialData?.adults || 2);
  const [children, setChildren] = useState(initialData?.children || 0);

  const [addonTransfer, setAddonTransfer] = useState(false);
  const [addonHoneymoon, setAddonHoneymoon] = useState(false);
  const [addonLateCheckout, setAddonLateCheckout] = useState(false);

  const [guest, setGuest] = useState({
    name: '',
    email: '',
    phone: '',
    requests: '',
    promoCode: initialData?.promoCode || ''
  });

  const [bookingRef, setBookingRef] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (initialData?.room?.id) setSelectedRoomId(initialData.room.id);
      if (initialData?.checkIn) setCheckIn(initialData.checkIn);
      if (initialData?.checkOut) setCheckOut(initialData.checkOut);
      if (initialData?.adults) setAdults(initialData.adults);
      if (initialData?.children !== undefined) setChildren(initialData.children);
      if (initialData?.promoCode) {
        setGuest(prev => ({ ...prev, promoCode: initialData.promoCode }));
      }
      setStep(1);
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const currentRoom = hotelData.rooms.find(r => r.id === selectedRoomId) || hotelData.rooms[0];

  const date1 = new Date(checkIn);
  const date2 = new Date(checkOut);
  const diffTime = Math.abs(date2 - date1);
  const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  let baseTotalUSD = currentRoom.priceUSD * nights;
  if (guest.promoCode.toLowerCase().includes('aurevia') || guest.promoCode.toLowerCase().includes('noir')) {
    baseTotalUSD = Math.round(baseTotalUSD * 0.85);
  }
  if (addonTransfer) baseTotalUSD += 30;
  if (addonLateCheckout) baseTotalUSD += 40;

  const handleNextStep = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      if (!guest.name || !guest.email || !guest.phone) {
        alert(lang === 'ar' ? 'يرجى استكمال الاسم والبريد ورقم الهاتف' : 'Please fill in Name, Email, and Phone number');
        return;
      }
      const randomRef = 'AUR-' + Math.floor(100000 + Math.random() * 900000);
      setBookingRef(randomRef);
      setStep(3);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-neutral-950 border-2 border-neutral-800 rounded-3xl shadow-2xl overflow-hidden my-6">
        <div className="bg-black px-6 py-4 border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-black text-sm">
              A
            </div>
            <div>
              <h3 className="font-extrabold text-white text-base sm:text-lg">
                {t('modalTitle')}
              </h3>
              <p className="text-[11px] text-neutral-400">
                AUREVIA GRAND HOTEL • Direct Reservation
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-900 hover:bg-white text-neutral-300 hover:text-black flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-neutral-950 px-6 py-3 border-b border-neutral-800 flex items-center justify-between text-xs font-bold text-neutral-500">
          <span className={step === 1 ? 'text-white' : 'text-neutral-400'}>{t('step1')}</span>
          <span>→</span>
          <span className={step === 2 ? 'text-white' : 'text-neutral-400'}>{t('step2')}</span>
          <span>→</span>
          <span className={step === 3 ? 'text-white' : 'text-neutral-400'}>{t('step3')}</span>
        </div>

        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs uppercase font-extrabold text-neutral-300 mb-2">
                  {t('selectedRoom')}
                </label>
                <select
                  value={selectedRoomId}
                  onChange={(e) => setSelectedRoomId(e.target.value)}
                  className="w-full bg-black border border-neutral-800 text-white p-3 rounded-xl font-bold text-sm focus:border-white focus:outline-none"
                >
                  {hotelData.rooms.map((r) => (
                    <option key={r.id} value={r.id} className="bg-black">
                      {lang === 'ar' ? r.nameAr : r.nameEn} — ({formatPrice(r.priceUSD)} {t('perNight')})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-4 bg-black p-3.5 rounded-2xl border border-neutral-800 items-center">
                <img
                  src={currentRoom.image}
                  alt="Room"
                  className="w-24 h-20 object-cover rounded-xl shrink-0"
                />
                <div>
                  <h4 className="font-extrabold text-white text-sm">
                    {lang === 'ar' ? currentRoom.nameAr : currentRoom.nameEn}
                  </h4>
                  <div className="text-xs text-neutral-400">
                    {currentRoom.size} m² • {currentRoom.capacity} • {lang === 'ar' ? currentRoom.viewAr : currentRoom.viewEn}
                  </div>
                  <div className="text-white font-black text-sm mt-1">
                    {formatPrice(currentRoom.priceUSD)} <span className="text-xs font-normal text-neutral-400">{t('perNight')}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase font-extrabold text-neutral-300 mb-1.5">
                    {t('checkIn')}
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-black border border-neutral-800 text-white p-3 rounded-xl text-sm font-semibold focus:border-white focus:outline-none cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-extrabold text-neutral-300 mb-1.5">
                    {t('checkOut')}
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-black border border-neutral-800 text-white p-3 rounded-xl text-sm font-semibold focus:border-white focus:outline-none cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase font-extrabold text-neutral-300 mb-1.5">
                    {t('adults')}
                  </label>
                  <select
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="w-full bg-black border border-neutral-800 text-white p-3 rounded-xl text-sm font-semibold focus:border-white focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n} className="bg-black">{n} Adults</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase font-extrabold text-neutral-300 mb-1.5">
                    {t('children')}
                  </label>
                  <select
                    value={children}
                    onChange={(e) => setChildren(Number(e.target.value))}
                    className="w-full bg-black border border-neutral-800 text-white p-3 rounded-xl text-sm font-semibold focus:border-white focus:outline-none"
                  >
                    {[0, 1, 2, 3].map((n) => (
                      <option key={n} value={n} className="bg-black">{n} Children</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="bg-black p-4 rounded-2xl border border-neutral-800 flex items-center justify-between">
                <div>
                  <div className="text-xs text-neutral-400">
                    {nights} {t('nights')} × {formatPrice(currentRoom.priceUSD)}
                  </div>
                  <div className="text-xs text-neutral-300 font-medium">All-Inclusive Plan</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-neutral-400 uppercase font-bold">{t('totalPrice')}</div>
                  <div className="text-2xl font-black text-white">{formatPrice(baseTotalUSD)}</div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase font-extrabold text-neutral-300 mb-1">
                    {t('fullName')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={guest.name}
                    onChange={(e) => setGuest({ ...guest, name: e.target.value })}
                    placeholder="Kareem Adel"
                    className="w-full bg-black border border-neutral-800 text-white p-3 rounded-xl text-sm focus:border-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-extrabold text-neutral-300 mb-1">
                    {t('emailAddress')} *
                  </label>
                  <input
                    type="email"
                    required
                    value={guest.email}
                    onChange={(e) => setGuest({ ...guest, email: e.target.value })}
                    placeholder="aaazzzz9090i@gmail.com"
                    className="w-full bg-black border border-neutral-800 text-white p-3 rounded-xl text-sm focus:border-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase font-extrabold text-neutral-300 mb-1">
                    {t('phoneNumber')} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={guest.phone}
                    onChange={(e) => setGuest({ ...guest, phone: e.target.value })}
                    placeholder="1111111111"
                    className="w-full bg-black border border-neutral-800 text-white p-3 rounded-xl text-sm focus:border-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-extrabold text-neutral-300 mb-1">
                    Promo Code
                  </label>
                  <input
                    type="text"
                    value={guest.promoCode}
                    onChange={(e) => setGuest({ ...guest, promoCode: e.target.value })}
                    placeholder="e.g. AUREVIA64"
                    className="w-full bg-black border border-neutral-800 text-white p-3 rounded-xl text-sm focus:border-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <label className="block text-xs uppercase font-extrabold text-white">
                  Enhance Your Stay (Optional)
                </label>
                <label className="flex items-center gap-3 p-3 rounded-xl bg-black border border-neutral-800 cursor-pointer hover:border-white">
                  <input
                    type="checkbox"
                    checked={addonTransfer}
                    onChange={(e) => setAddonTransfer(e.target.checked)}
                    className="w-4 h-4 accent-white"
                  />
                  <span className="text-xs sm:text-sm text-neutral-200">{t('airportTransfer')}</span>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl bg-black border border-neutral-800 cursor-pointer hover:border-white">
                  <input
                    type="checkbox"
                    checked={addonHoneymoon}
                    onChange={(e) => setAddonHoneymoon(e.target.checked)}
                    className="w-4 h-4 accent-white"
                  />
                  <span className="text-xs sm:text-sm text-neutral-200">{t('honeymoonSetup')}</span>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl bg-black border border-neutral-800 cursor-pointer hover:border-white">
                  <input
                    type="checkbox"
                    checked={addonLateCheckout}
                    onChange={(e) => setAddonLateCheckout(e.target.checked)}
                    className="w-4 h-4 accent-white"
                  />
                  <span className="text-xs sm:text-sm text-neutral-200">{t('lateCheckout')}</span>
                </label>
              </div>

              <div className="bg-black p-4 rounded-2xl border border-neutral-800 flex items-center justify-between">
                <span className="text-sm font-bold text-neutral-300">Final Estimated Total:</span>
                <span className="text-2xl font-black text-white">{formatPrice(baseTotalUSD)}</span>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-4 space-y-6">
              <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-white mb-2">
                  {t('bookingSuccessTitle')}
                </h3>
                <p className="text-sm text-neutral-300 max-w-md mx-auto">
                  {t('bookingSuccessMsg')}
                </p>
                <div className="inline-block mt-3 px-6 py-2 rounded-xl bg-black border-2 border-white font-mono text-xl font-black text-white tracking-widest">
                  {bookingRef}
                </div>
              </div>

              <div className="bg-black border border-neutral-800 rounded-2xl p-5 text-left text-xs sm:text-sm space-y-2 max-w-md mx-auto">
                <div className="flex justify-between py-1 border-b border-neutral-800">
                  <span className="text-neutral-400">Guest Name:</span>
                  <span className="font-bold text-white">{guest.name}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-800">
                  <span className="text-neutral-400">Suite:</span>
                  <span className="font-bold text-white">{lang === 'ar' ? currentRoom.nameAr : currentRoom.nameEn}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-800">
                  <span className="text-neutral-400">Stay Dates:</span>
                  <span className="font-bold text-white">{checkIn} → {checkOut} ({nights} nights)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-800">
                  <span className="text-neutral-400">Guests:</span>
                  <span className="font-bold text-white">{adults} Adults, {children} Children</span>
                </div>
                <div className="flex justify-between py-1 font-bold">
                  <span className="text-neutral-300">Total Amount:</span>
                  <span className="text-base text-white">{formatPrice(baseTotalUSD)}</span>
                </div>
              </div>

              <p className="text-xs text-neutral-400 max-w-md mx-auto">
                {t('bookingSuccessNote')}
              </p>

              <div className="flex justify-center gap-3">
                <button
                  onClick={() => window.print()}
                  className="px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Voucher</span>
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-black px-6 py-4 border-t border-neutral-800 flex items-center justify-between">
          {step > 1 && step < 3 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
              <span>Back</span>
            </button>
          ) : <div />}

          {step < 3 ? (
            <button
              onClick={handleNextStep}
              className="px-8 py-3 rounded-xl bg-white hover:bg-neutral-200 text-black font-black text-sm flex items-center gap-2 cursor-pointer ms-auto"
            >
              <span>{step === 1 ? 'Continue to Guest Details' : t('confirmBookingBtn')}</span>
              <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-8 py-2.5 rounded-xl bg-white hover:bg-neutral-200 text-black font-bold text-sm cursor-pointer mx-auto"
            >
              {t('closeModal')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
