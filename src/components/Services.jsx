import React, { useState } from 'react';
import { 
  Sparkles, Crown, Wind, Scissors, Palette, 
  Smile, Feather, Crosshair, Gem, ShieldCheck, 
  MessageCircle, ArrowUpRight, Check 
} from 'lucide-react';
import { BUSINESS_INFO, CONTENT } from '../config/siteContent';

export default function Services({ lang }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const t = CONTENT[lang].services;

  // Icon mapping helper
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Crown': return <Crown className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
      case 'Wind': return <Wind className="w-6 h-6" />;
      case 'Scissors': return <Scissors className="w-6 h-6" />;
      case 'Palette': return <Palette className="w-6 h-6" />;
      case 'Smile': return <Smile className="w-6 h-6" />;
      case 'Feather': return <Feather className="w-6 h-6" />;
      case 'Crosshair': return <Crosshair className="w-6 h-6" />;
      case 'Gem': return <Gem className="w-6 h-6" />;
      default: return <Sparkles className="w-6 h-6" />;
    }
  };

  const filteredItems = t.items.filter(item => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  const getWaServiceUrl = (serviceName) => {
    const text = encodeURIComponent(
      lang === 'en'
        ? `Hello Glow Shine Studio! I want to book an appointment for: ${serviceName}. Please share details and available slots.`
        : `नमस्ते ग्लो शाइन स्टूडियो! मुझे "${serviceName}" के लिए अपॉइंटमेंट बुक करना है। कृपया उपलब्ध समय बताएं।`
    );
    return `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${text}`;
  };

  return (
    <section id="services" className="py-24 bg-ivory-50 relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-rosegold-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-gold-400/40 bg-gold-50/80 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-700">
              {t.sectionBadge}
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal-900 tracking-tight mb-4">
            {t.heading}
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-4" />
          <p className="text-base sm:text-lg text-charcoal-700/80 font-light">
            {t.subheading}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-14">
          {[
            { id: 'all', label: t.filterAll },
            { id: 'bridal', label: t.filterBridal },
            { id: 'hair', label: t.filterHair },
            { id: 'beauty', label: t.filterBeauty },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 ${
                activeFilter === tab.id
                  ? 'bg-charcoal-900 text-ivory-50 shadow-md border border-charcoal-900'
                  : 'bg-ivory-100 text-charcoal-700 hover:text-charcoal-950 hover:bg-gold-50 border border-gold-200/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 11 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((service) => (
            <div
              key={service.id}
              className="relative flex flex-col justify-between rounded-3xl p-7 bg-white border border-gold-300/40 hover:border-gold-400 shadow-soft hover:shadow-luxury transition-all duration-500 group transform hover:-translate-y-1.5"
            >
              {/* Signature badge if popular */}
              {service.popular && (
                <div className="absolute -top-3 right-6 bg-gradient-to-r from-gold-400 to-rosegold-500 text-charcoal-950 font-semibold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                  {t.popularBadge}
                </div>
              )}

              <div>
                {/* Icon & Title */}
                <div className="flex items-center space-x-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-ivory-100 to-blush-100 border border-gold-300/60 flex items-center justify-center text-gold-600 group-hover:scale-110 group-hover:text-rosegold-500 group-hover:border-gold-400 transition-all duration-300 shadow-sm">
                    {getIcon(service.icon)}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-charcoal-900 leading-snug">
                      {service.name}
                    </h3>
                    <p className="text-xs text-rosegold-500 font-medium tracking-wide">
                      {service.tagline}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-charcoal-700/85 text-sm font-light leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Key Benefit Bullets */}
                <div className="space-y-2 mb-8 pt-4 border-t border-gold-100">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-xs text-charcoal-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-400 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <a
                  href={getWaServiceUrl(service.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-2 py-3 rounded-full text-xs font-semibold tracking-wider uppercase border border-gold-400/80 bg-ivory-50 text-charcoal-900 group-hover:bg-gradient-to-r group-hover:from-gold-300 group-hover:to-gold-500 group-hover:text-charcoal-950 group-hover:border-transparent transition-all duration-300 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600 group-hover:text-charcoal-950" />
                  <span>{t.bookService}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-gold-600 group-hover:text-charcoal-950 ml-1" />
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Custom Consultation Prompt */}
        <div className="mt-16 text-center p-8 rounded-3xl bg-gradient-to-r from-ivory-100 via-blush-50 to-ivory-100 border border-gold-300/50 max-w-3xl mx-auto shadow-soft">
          <h4 className="font-serif text-xl sm:text-2xl text-charcoal-900 font-normal mb-2">
            {lang === 'en' ? "Need a Personalized Hair or Bridal Consultation?" : "क्या आपको विशेष हेयर या ब्राइडल परामर्श चाहिए?"}
          </h4>
          <p className="text-sm text-charcoal-700 font-light mb-5">
            {lang === 'en' 
              ? "Walk into our studio or message us on WhatsApp for a free hair texture & skin tone diagnosis." 
              : "हमारे स्टूडियो में पधारें या अपने बालों व त्वचा के अनुसार मुफ्त परामर्श हेतु व्हाट्सएप पर संपर्क करें।"}
          </p>
          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase text-charcoal-950 bg-gold-400 hover:bg-gold-500 transition-colors shadow-sm"
          >
            <span>{lang === 'en' ? "Chat with Master Stylist" : "मास्टर स्टाइलिस्ट से चैट करें"}</span>
            <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}
