import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BookingWidget } from './components/BookingWidget';
import { IntroStory } from './components/IntroStory';
import { RoomsSection } from './components/RoomsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { DiningSection } from './components/DiningSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { VirtualTourSection } from './components/VirtualTourSection';
import { GallerySection } from './components/GallerySection';
import { OffersSection } from './components/OffersSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

function MainContent() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingData, setBookingData] = useState(null);

  const handleOpenBooking = (room = null, promoCode = '') => {
    setBookingData({ room, promoCode });
    setBookingModalOpen(true);
  };

  const handleSearchFromWidget = (searchParams) => {
    setBookingData(searchParams);
    setBookingModalOpen(true);
  };

  const handleSelectRoomForBooking = (room) => {
    setBookingData({ room });
    setBookingModalOpen(true);
  };

  const handleClaimOffer = (offer) => {
    setBookingData({ promoCode: offer.code });
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans">
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      <main className="flex-1">
        <Hero onOpenBooking={() => handleOpenBooking()} />
        <BookingWidget onSearch={handleSearchFromWidget} />
        <IntroStory />
        <RoomsSection onSelectRoomForBooking={handleSelectRoomForBooking} />
        <FacilitiesSection />
        <DiningSection />
        <ActivitiesSection />
        <VirtualTourSection />
        <GallerySection />
        <OffersSection onClaimOffer={handleClaimOffer} />
        <ReviewsSection />
        <ContactSection />
        <Newsletter />
      </main>

      <Footer />

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialData={bookingData}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainContent />
    </LanguageProvider>
  );
}
