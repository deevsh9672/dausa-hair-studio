import React, { useState, useEffect } from 'react';
import { Calendar, MessageCircle, Star, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO, CONTENT, SITE_IMAGES } from '../config/siteContent';

export default function Hero({ lang }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const t = CONTENT[lang].hero;
  const slides = SITE_IMAGES.heroSlides || [];

  // Automatically rotate background images every 5 seconds
  useEffect(() => {
    if (!slides.length) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [slides.length]);

  const scrollToBooking = (e) => {
    e.preventDefault();
    const element = document.querySelector('#booking');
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

  const getWaHeroUrl = () => {
    const text = encodeURIComponent(
      lang === 'en'
        ? "Hello Glow Shine Studio! I want to inquire about bridal makeup and hair services in Dausa."
        : "नमस्ते ग्लो शाइन स्टूडियो! मुझे दौसा में ब्राइडल मेकअप और हेयर सेवाओं के बारे में जानकारी चाहिए।"
    );
    return `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${text}`;
  };

  return (
    <section className="relative min-h-[95vh] sm:min-h-screen flex items-center justify-center overflow-hidden pt-32 sm:pt-36 pb-16 sm:py-0">
      
      {/* 1. Beautiful Auto-Rotating HD Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.url}
              alt={lang === 'en' ? slide.titleEn : slide.titleHi}
              className={`w-full h-full object-cover object-center brightness-[0.88] contrast-[1.05] transition-transform duration-[6000ms] ease-out ${
                index === currentSlide ? 'scale-105' : 'scale-100'
              }`}
              loading={index === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}

        {/* Soft, luxury glass scrim ensuring 100% text legibility with light golden ambiance */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/45 to-charcoal-950/60" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-charcoal-950/30 to-charcoal-950/75" />
      </div>

      {/* Slide Navigation Dots & Rotating Indicators */}
      <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 z-20 flex items-center space-x-2 bg-charcoal-950/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-gold-400/30 shadow-md">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`transition-all duration-300 rounded-full ${
              idx === currentSlide
                ? 'w-6 h-2 bg-gradient-to-r from-gold-300 to-gold-500 shadow-sm'
                : 'w-2 h-2 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Decorative Golden Floating Rings */}
      <div className="absolute top-1/4 right-8 w-64 h-64 rounded-full border border-gold-300/20 pointer-events-none hidden lg:block animate-float" />
      <div className="absolute bottom-1/4 left-8 w-80 h-80 rounded-full border border-rosegold-400/15 pointer-events-none hidden lg:block" />

      {/* 2. Streamlined, High-Definition Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Top Eyebrow Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-gold-300/60 bg-charcoal-950/70 backdrop-blur-md mb-6 shadow-luxury">
          <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-spin-slow" />
          <span className="text-xs sm:text-sm font-medium tracking-widest uppercase text-gold-200">
            {t.badge}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400"></span>
        </div>

        {/* Master Heading — Crisp, High-Contrast Typography */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-white leading-[1.15] mb-5 drop-shadow-md">
          <span className="block font-light italic text-ivory-100">{t.titleLine1}</span>
          <span className="block font-medium gold-gradient-text tracking-wide mt-1">
            {t.titleLine2}
          </span>
        </h1>

        {/* Short, Punchy Subtitle without visual clutter */}
        <p className="max-w-xl text-base sm:text-lg text-ivory-100 font-light leading-relaxed mb-9 drop-shadow-sm">
          {t.description}
        </p>

        {/* Dual Primary Call-to-Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full sm:w-auto mb-12">
          
          <a
            href="#booking"
            onClick={scrollToBooking}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-8 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase text-charcoal-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:from-gold-400 hover:to-gold-600 shadow-gold-glow hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <Calendar className="w-4 h-4 text-charcoal-950" />
            <span>{t.ctaBook}</span>
          </a>

          <a
            href={getWaHeroUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-8 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase text-white border border-white/40 bg-charcoal-900/60 hover:bg-charcoal-900/90 backdrop-blur-md hover:border-gold-400 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>{t.ctaWhatsapp}</span>
          </a>

        </div>

        {/* Clean, Sharp Glassmorphic Trust Badges */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl pt-5 border-t border-gold-300/25">
          {t.stats.map((stat, idx) => (
            <div 
              key={idx}
              className="p-3 rounded-2xl bg-charcoal-950/60 backdrop-blur-md border border-gold-400/20 flex flex-col items-center justify-center text-center shadow-soft"
            >
              <div className="flex items-center space-x-1 mb-0.5">
                <span className="font-serif font-bold text-xl sm:text-2xl text-gold-300">
                  {stat.count}
                </span>
                {idx === 1 && <Star className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />}
              </div>
              <p className="text-[11px] text-ivory-200/90 tracking-wide font-light leading-tight">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
