import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, CONTENT } from '../config/siteContent';

export default function FloatingActions({ lang }) {
  const t = CONTENT[lang].floating;

  const getWaUrl = () => {
    const text = encodeURIComponent(
      lang === 'en'
        ? "Hello Glow Shine Studio! I want to inquire about appointments and bridal makeup."
        : "नमस्ते ग्लो शाइन स्टूडियो! मुझे अपॉइंटमेंट और ब्राइडल मेकअप के बारे में जानकारी चाहिए।"
    );
    return `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${text}`;
  };

  return (
    <>
      {/* 1. FLOATING WHATSAPP BUTTON (Visible on all screens) */}
      <aside 
        aria-label="Quick WhatsApp Contact"
        className="fixed bottom-20 sm:bottom-8 right-5 z-40 flex items-center group"
      >
        
        {/* Hover Tooltip for Desktop */}
        <div className="hidden sm:block mr-3 px-3.5 py-1.5 rounded-full bg-charcoal-900/90 backdrop-blur-md text-ivory-50 text-xs font-medium border border-gold-400/30 shadow-luxury opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          {t.whatsappTooltip}
        </div>

        {/* WhatsApp Icon Circle with Pulsing Beacon */}
        <a
          href={getWaUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 text-white flex items-center justify-center shadow-luxury hover:scale-110 active:scale-95 transition-transform duration-300 border-2 border-white/60"
          aria-label="Chat on WhatsApp"
        >
          {/* Pulsing ring */}
          <span className="absolute -inset-1 rounded-full bg-emerald-400 opacity-60 animate-ping pointer-events-none" />
          <MessageCircle className="w-7 h-7 relative z-10" />
        </a>

      </aside>

      {/* 2. STICKY MOBILE BOTTOM BAR (Mobile Only: sm:hidden) */}
      <nav 
        aria-label="Mobile Quick Actions"
        className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-ivory-50/95 backdrop-blur-xl border-t border-gold-300/40 p-2.5 shadow-2xl flex items-center gap-2"
      >
        
        {/* Direct Call Button */}
        <a
          href={`tel:${BUSINESS_INFO.phoneRaw}`}
          className="flex-1 flex items-center justify-center space-x-2 py-3 rounded-full bg-white border border-gold-400/80 text-charcoal-900 text-xs font-semibold tracking-wider uppercase shadow-sm active:bg-gold-50"
        >
          <Phone className="w-3.5 h-3.5 text-gold-600" />
          <span>{t.mobileCall}</span>
        </a>

        {/* Book on WhatsApp Button */}
        <a
          href={getWaUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center space-x-2 py-3 rounded-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 text-charcoal-950 text-xs font-semibold tracking-wider uppercase shadow-gold-glow active:scale-98"
        >
          <MessageCircle className="w-3.5 h-3.5 text-emerald-900" />
          <span>{t.mobileBook}</span>
        </a>

      </nav>
    </>
  );
}
