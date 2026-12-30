import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  Navigation,
  Plane
} from 'lucide-react';

export const ContactSection = () => {
  const { lang, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitted(false);
    }, 6000);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-neutral-950 relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black border border-neutral-800 text-white text-xs font-bold tracking-widest uppercase mb-4">
            <Mail className="w-3.5 h-3.5" />
            <span>{t('contactEyebrow')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            <span>{t('contactTitle')} </span>
            <span className="text-neutral-400">{t('contactTitleHighlight')}</span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg">
            {t('contactSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-black border border-neutral-800 p-6 rounded-3xl space-y-5 shadow-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-neutral-950 border border-neutral-800 text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs uppercase font-extrabold text-neutral-400 mb-1">Hotel Address</div>
                  <div className="text-sm text-white leading-relaxed font-semibold">
                    {t('resortAddress')}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-neutral-950 border border-neutral-800 text-white flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs uppercase font-extrabold text-neutral-400 mb-1">Phone & Landline</div>
                  <a href="tel:1111111111" className="text-sm text-white hover:underline transition-colors font-semibold block" dir="ltr">
                    {t('resortPhone')}
                  </a>
                  <div className="text-[11px] text-neutral-400 mt-0.5">Landline & Mobile: 1111111111 (24/7)</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-neutral-950 border border-neutral-800 text-white flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs uppercase font-extrabold text-neutral-400 mb-1">Direct Email</div>
                  <a href="mailto:aaazzzz9090i@gmail.com" className="text-sm text-white hover:underline transition-colors font-semibold">
                    {t('resortEmail')}
                  </a>
                  <div className="text-[11px] text-neutral-400 mt-0.5">Concierge response within 2 hours</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black border border-neutral-800 p-4 rounded-2xl flex items-center gap-3">
                <Plane className="w-8 h-8 text-white shrink-0" />
                <div>
                  <div className="text-xs text-neutral-400">International Airport</div>
                  <div className="text-sm font-extrabold text-white">18 Mins Drive</div>
                </div>
              </div>
              <div className="bg-black border border-neutral-800 p-4 rounded-2xl flex items-center gap-3">
                <Navigation className="w-8 h-8 text-white shrink-0" />
                <div>
                  <div className="text-xs text-neutral-400">Marina District</div>
                  <div className="text-sm font-extrabold text-white">12 Mins Drive</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-black border border-neutral-800 p-6 sm:p-10 rounded-3xl shadow-2xl">
            <h3 className="text-2xl font-extrabold text-white mb-2">
              {lang === 'ar' ? 'أرسل لنا رسالة أو استفسار' : 'Send an Inquiry or Special Request'}
            </h3>
            <p className="text-neutral-300 text-sm mb-6">
              {lang === 'ar'
                ? 'فريق الكونسيرج يسعد بالإجابة على كافة تفاصيل إقامتك وخدمات النقل.'
                : 'Our concierge team will reply promptly to tailor your stay at AUREVIA GRAND HOTEL.'}
            </p>

            {isSubmitted ? (
              <div className="p-6 rounded-2xl bg-neutral-950 border border-white text-center animate-fadeIn">
                <CheckCircle2 className="w-12 h-12 text-white mx-auto mb-3" />
                <h4 className="text-lg font-bold text-white mb-1">
                  {lang === 'ar' ? 'تم استلام رسالتك بنجاح!' : 'Message Sent Successfully!'}
                </h4>
                <p className="text-xs sm:text-sm text-neutral-300">
                  {t('messageSentSuccess')}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-300 mb-1.5 uppercase">
                      {t('nameLabel')} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Kareem Adel"
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-white rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-300 mb-1.5 uppercase">
                      {t('emailLabel')} *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="aaazzzz9090i@gmail.com"
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-white rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-300 mb-1.5 uppercase">
                    {t('subjectLabel')}
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Airport Transfer / Suite Reservation"
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-white rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-300 mb-1.5 uppercase">
                    {t('messageLabel')} *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us how we can assist you..."
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-white rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-white hover:bg-neutral-200 text-black font-black py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
                >
                  <Send className="w-4 h-4 text-black" />
                  <span>{t('sendMessage')}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
