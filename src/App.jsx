import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Membership from './components/Membership';
import ClientReviews from './components/ClientReviews';
import BookingSection from './components/BookingSection';
import ContactLocation from './components/ContactLocation';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  // Global Language state: 'en' (English) or 'hi' (Hindi)
  const [lang, setLang] = useState('en');

  // Dynamic document title update based on language
  useEffect(() => {
    if (lang === 'hi') {
      document.title = "ग्लो शाइन स्टूडियो | दौसा का सर्वश्रेष्ठ ब्राइडल मेकअप एवं हेयर सैलून";
    } else {
      document.title = "Glow Shine Studio | Best Bridal Makeup & Hair Salon in Dausa";
    }
  }, [lang]);

  return (
    <div className={`min-h-screen bg-ivory-100 text-charcoal-900 font-sans selection:bg-rosegold-200 selection:text-charcoal-950 ${
      lang === 'hi' ? 'font-hindi' : 'font-sans'
    }`}>
      
      {/* Sticky Transparent-to-Solid Luxury Navbar */}
      <Navbar lang={lang} setLang={setLang} />

      {/* Main Content Sections in Exact Required Order */}
      <main>
        {/* 1. Hero Section */}
        <Hero lang={lang} />

        {/* 2. About Section */}
        <About lang={lang} />

        {/* 3. Services Section (11 Services) */}
        <Services lang={lang} />

        {/* 4. Bridal Gallery & Before/After Transformation Slider */}
        <Gallery lang={lang} />

        {/* 5. Membership & Exclusive Offers (4-Month Pass @ ₹1199) */}
        <Membership lang={lang} />

        {/* 6. CLIENT REVIEWS: Vertical 9:16 Instagram Reels + Testimonials */}
        <ClientReviews lang={lang} />

        {/* 7. Appointment Booking Concierge (WhatsApp integrated) */}
        <BookingSection lang={lang} />

        {/* 8. Contact & Location with Interactive Map & Bilingual Address */}
        <ContactLocation lang={lang} />
      </main>

      {/* 9. Luxury Footer */}
      <Footer lang={lang} />

      {/* Extra: Floating WhatsApp Button & Sticky Mobile Action Bar */}
      <FloatingActions lang={lang} />

    </div>
  );
}
