import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Sparkles, Globe, Calendar } from 'lucide-react';
import { BUSINESS_INFO, CONTENT } from '../config/siteContent';

export default function Navbar({ lang, setLang }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = CONTENT[lang].nav;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.about, href: '#about' },
    { name: t.services, href: '#services' },
    { name: t.gallery, href: '#gallery' },
    { name: t.membership, href: '#membership' },
    { name: t.reviews, href: '#reviews' },
    { name: t.contact, href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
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

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'hi' : 'en');
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-ivory-50/95 backdrop-blur-md shadow-soft border-b border-gold-300/30 py-3' 
          : 'bg-gradient-to-b from-charcoal-950/70 via-charcoal-950/30 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Brand Emblem */}
          <a 
            href="#" 
            onClick={(e) => handleNavClick(e, '#root')}
            className="group flex items-center space-x-3 text-left focus:outline-none"
          >
            <div className="relative w-11 h-11 rounded-full flex items-center justify-center border border-gold-400 bg-gradient-to-br from-ivory-100 to-blush-100 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <span className="font-serif font-bold text-lg text-rosegold-500 tracking-wider">GS</span>
              <span className="absolute -top-1 -right-1 text-gold-400">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className={`font-serif font-semibold tracking-wider text-lg sm:text-xl transition-colors duration-300 ${
                  isScrolled ? 'text-charcoal-900' : 'text-ivory-50'
                }`}>
                  GLOW SHINE
                </span>
                <span className="text-xs uppercase font-sans tracking-widest px-1.5 py-0.5 rounded border border-gold-400/40 text-gold-500 bg-gold-50/50">
                  STUDIO
                </span>
              </div>
              <p className={`text-[10px] tracking-widest uppercase transition-colors duration-300 ${
                isScrolled ? 'text-charcoal-700/70' : 'text-ivory-200/80'
              }`}>
                HAIR & BRIDAL • DAUSA
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm tracking-wide font-medium transition-all duration-300 hover:text-gold-500 relative py-1 group ${
                  isScrolled ? 'text-charcoal-800' : 'text-ivory-100'
                }`}
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-gold-400 to-rosegold-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center space-x-4">
            
            {/* Language Toggle Pill */}
            <button
              onClick={toggleLanguage}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-300 ${
                isScrolled
                  ? 'border-gold-300/60 bg-ivory-100 text-charcoal-900 hover:border-gold-500 shadow-sm'
                  : 'border-ivory-200/30 bg-charcoal-900/40 text-ivory-100 hover:bg-charcoal-900/60 backdrop-blur-sm'
              }`}
              title="Change Language / भाषा बदलें"
              aria-label="Toggle Language"
            >
              <Globe className="w-3.5 h-3.5 text-gold-400" />
              <span>{lang === 'en' ? 'हिंदी' : 'English'}</span>
            </button>

            {/* Direct Call Button */}
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className={`p-2 rounded-full border transition-all duration-300 ${
                isScrolled
                  ? 'border-gold-300 text-charcoal-800 hover:bg-gold-50'
                  : 'border-ivory-200/30 text-ivory-100 hover:bg-white/10'
              }`}
              title="Call Studio"
              aria-label="Call Glow Shine Studio"
            >
              <Phone className="w-4 h-4 text-gold-500" />
            </a>

            {/* Book Now Button */}
            <a
              href="#booking"
              onClick={(e) => handleNavClick(e, '#booking')}
              className="inline-flex items-center space-x-2 px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase text-charcoal-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:from-gold-400 hover:to-gold-600 shadow-sm hover:shadow-gold-glow transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{t.bookBtn}</span>
            </a>
          </div>

          {/* Mobile Right Controls: Language + Hamburger */}
          <div className="flex items-center space-x-2 sm:hidden">
            <button
              onClick={toggleLanguage}
              className={`px-2.5 py-1 rounded-full text-xs font-medium border ${
                isScrolled 
                  ? 'border-gold-300 bg-ivory-100 text-charcoal-900' 
                  : 'border-ivory-200/30 bg-charcoal-900/40 text-ivory-100'
              }`}
              aria-label="Toggle Language"
            >
              {lang === 'en' ? 'हिंदी' : 'EN'}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors focus:outline-none ${
                isScrolled ? 'text-charcoal-900' : 'text-ivory-100'
              }`}
              aria-label="Open Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div 
        className={`sm:hidden fixed inset-x-0 top-full bg-ivory-50/98 backdrop-blur-xl border-b border-gold-300/40 shadow-xl transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? 'max-h-[500px] opacity-100 py-6' : 'max-h-0 opacity-0 overflow-hidden py-0'
        }`}
      >
        <div className="max-w-md mx-auto px-6 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-base font-serif text-charcoal-900 hover:text-gold-600 transition-colors py-1.5 border-b border-gold-200/30 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-gold-400 text-xs">→</span>
              </a>
            ))}
          </div>

          <div className="pt-3 flex flex-col space-y-2.5">
            <a
              href="#booking"
              onClick={(e) => handleNavClick(e, '#booking')}
              className="w-full text-center py-3 rounded-full text-xs font-semibold tracking-widest uppercase text-charcoal-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 shadow-md"
            >
              {t.bookBtn}
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center justify-center space-x-2 py-2.5 rounded-full text-xs font-medium text-charcoal-900 border border-gold-300 bg-white"
              >
                <Phone className="w-3.5 h-3.5 text-gold-500" />
                <span>Call Now</span>
              </a>
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 py-2.5 rounded-full text-xs font-medium text-emerald-800 border border-emerald-300 bg-emerald-50/80"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
