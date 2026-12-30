import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Mail, Check, Send } from 'lucide-react';

export const Newsletter = () => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 6000);
  };

  return (
    <section className="bg-black py-16 border-y border-neutral-800 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 text-center relative z-10">
        <div className="w-12 h-12 rounded-2xl bg-white text-black flex items-center justify-center mx-auto mb-4">
          <Mail className="w-6 h-6" />
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-3">
          {t('newsletterTitle')}
        </h2>

        <p className="text-neutral-300 text-sm sm:text-base max-w-xl mx-auto mb-8">
          {t('newsletterSub')}
        </p>

        {subscribed ? (
          <div className="inline-flex items-center gap-2 bg-neutral-950 border border-white text-white px-6 py-3 rounded-full text-sm font-semibold animate-fadeIn">
            <Check className="w-4 h-4" />
            <span>{t('subscribeSuccess')}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="aaazzzz9090i@gmail.com"
              className="flex-1 bg-neutral-950 border border-neutral-800 focus:border-white text-white px-5 py-3.5 rounded-full text-sm placeholder-neutral-500 focus:outline-none transition-colors"
            />
            <button
              type="submit"
              className="bg-white hover:bg-neutral-200 text-black font-black px-7 py-3.5 rounded-full text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{t('subscribeBtn')}</span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
