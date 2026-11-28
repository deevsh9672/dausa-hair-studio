import React from 'react';
import { MessageCircle, MapPin, Phone, Sparkles, Heart } from 'lucide-react';
import { InstagramIcon } from './Icons';
import { BUSINESS_INFO, CONTENT } from '../config/siteContent';

export default function Footer({ lang }) {
  const t = CONTENT[lang].footer;
  const nav = CONTENT[lang].nav;

  const scrollTo = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-charcoal-950 text-ivory-100 pt-16 pb-24 sm:pb-16 relative overflow-hidden border-t border-gold-400/20">
      
      {/* Decorative Background Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          
          {/* Brand Info (5 columns) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full border border-gold-400 bg-charcoal-900 flex items-center justify-center text-gold-400 font-serif font-bold text-xl shadow-gold-glow">
                GS
              </div>
              <div>
                <h3 className="font-serif text-xl tracking-wider font-semibold text-ivory-50">
                  GLOW SHINE STUDIO
                </h3>
                <p className="text-[11px] tracking-widest uppercase text-gold-300 font-light">
                  {lang === 'en' ? BUSINESS_INFO.tagline : BUSINESS_INFO.taglineHindi}
                </p>
              </div>
            </div>

            <p className="text-sm text-ivory-300/80 font-light leading-relaxed max-w-sm">
              {t.aboutText}
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gold-400/30 bg-charcoal-900/80 hover:bg-gold-400 hover:text-charcoal-950 text-gold-300 flex items-center justify-center transition-all duration-300 shadow-sm"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-emerald-400/30 bg-charcoal-900/80 hover:bg-emerald-500 hover:text-white text-emerald-400 flex items-center justify-center transition-all duration-300 shadow-sm"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gold-400/30 bg-charcoal-900/80 hover:bg-gold-400 hover:text-charcoal-950 text-gold-300 flex items-center justify-center transition-all duration-300 shadow-sm"
                aria-label="Google Maps"
              >
                <MapPin className="w-4 h-4" />
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-10 h-10 rounded-full border border-gold-400/30 bg-charcoal-900/80 hover:bg-gold-400 hover:text-charcoal-950 text-gold-300 flex items-center justify-center transition-all duration-300 shadow-sm"
                aria-label="Call"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Quick Links (3 columns) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-base font-semibold text-gold-300 tracking-wider uppercase mb-4">
              {t.quickLinks}
            </h4>
            <ul className="space-y-2 text-sm text-ivory-300/80 font-light">
              <li>
                <a href="#about" onClick={(e) => scrollTo(e, '#about')} className="hover:text-gold-300 transition-colors">
                  {nav.about}
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => scrollTo(e, '#services')} className="hover:text-gold-300 transition-colors">
                  {nav.services}
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => scrollTo(e, '#gallery')} className="hover:text-gold-300 transition-colors">
                  {nav.gallery}
                </a>
              </li>
              <li>
                <a href="#membership" onClick={(e) => scrollTo(e, '#membership')} className="hover:text-gold-300 transition-colors">
                  {nav.membership}
                </a>
              </li>
              <li>
                <a href="#reviews" onClick={(e) => scrollTo(e, '#reviews')} className="hover:text-gold-300 transition-colors">
                  {nav.reviews}
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => scrollTo(e, '#contact')} className="hover:text-gold-300 transition-colors">
                  {nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Timings (4 columns) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-serif text-base font-semibold text-gold-300 tracking-wider uppercase mb-4">
              Dausa Studio
            </h4>
            <p className="text-xs text-ivory-200/90 font-light leading-relaxed">
              📍 {BUSINESS_INFO.addressHi}
            </p>
            <p className="text-xs text-gold-200/70 font-light">
              Opposite Ramkaran Joshi School, Near BOI, Lalsot Road
            </p>
            <div className="pt-2 text-xs text-ivory-300/80">
              <p className="font-medium text-ivory-100">🕒 {BUSINESS_INFO.openingHours}</p>
              <p className="text-[11px] text-ivory-400">{BUSINESS_INFO.daysOpen}</p>
            </div>
            <div className="pt-2">
              <span className="text-[11px] text-gold-400 font-medium">
                Instagram: {BUSINESS_INFO.instagramHandle}
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory-400/80 font-light gap-4 text-center sm:text-left">
          <p>{t.copyright}</p>
          <p className="flex items-center space-x-1">
            <span>{t.designedWith}</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
