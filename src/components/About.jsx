import React from 'react';
import { Sparkles, CheckCircle2, Shield, HeartHandshake, Award } from 'lucide-react';
import { BUSINESS_INFO, CONTENT, SITE_IMAGES } from '../config/siteContent';

export default function About({ lang }) {
  const t = CONTENT[lang].about;

  return (
    <section id="about" className="py-24 bg-ivory-100 relative overflow-hidden">
      
      {/* Subtle Background Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rosegold-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-gold-400/40 bg-gold-50/60 mb-4">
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

        {/* Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Storytelling Cards */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Salon Craft Photo */}
              <div className="relative rounded-3xl overflow-hidden shadow-luxury border-2 border-gold-200/60">
                <img
                  src={SITE_IMAGES.aboutStylist}
                  alt="Master hair stylist at Glow Shine Studio"
                  className="w-full h-[460px] object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
                
                {/* Floating Bottom Quote on Image */}
                <div className="absolute bottom-6 inset-x-6 text-ivory-50 p-4 rounded-2xl bg-charcoal-950/60 backdrop-blur-md border border-gold-300/30">
                  <p className="font-serif italic text-sm text-ivory-100 mb-2">
                    "{t.quote}"
                  </p>
                  <p className="text-[11px] uppercase tracking-wider text-gold-300 font-medium">
                    Glow Shine Studio • {t.founderTitle}
                  </p>
                </div>
              </div>

              {/* Floating Badge on Corner */}
              <div className="absolute -top-6 -left-6 bg-gradient-to-br from-ivory-50 to-blush-50 p-5 rounded-2xl border border-gold-400 shadow-luxury hidden sm:flex items-center space-x-3 animate-float">
                <div className="w-12 h-12 rounded-xl bg-gold-400/20 flex items-center justify-center text-gold-600">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <span className="block font-serif text-2xl font-bold text-charcoal-900 leading-none">
                    {BUSINESS_INFO.experienceYears}
                  </span>
                  <span className="text-[11px] text-charcoal-700 uppercase tracking-wider">
                    Years of Artistry
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Narrative & Key Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="space-y-4 mb-8 text-charcoal-800 font-light leading-relaxed text-base sm:text-lg">
              <p>{t.p1}</p>
              <p className="text-charcoal-700/90">{t.p2}</p>
            </div>

            {/* 4 Feature Pillar Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.features.map((feature, idx) => (
                <div 
                  key={idx}
                  className="p-5 rounded-2xl bg-ivory-50 border border-gold-300/40 hover:border-gold-400 hover:shadow-soft transition-all duration-300 group"
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-gold-100 flex-shrink-0 flex items-center justify-center text-gold-600 group-hover:bg-gold-400 group-hover:text-charcoal-950 transition-colors">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-serif font-semibold text-charcoal-900 text-base mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-xs text-charcoal-700/80 leading-relaxed font-light">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Location & Authenticity Assurance */}
            <div className="mt-8 pt-6 border-t border-gold-200/50 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-xs sm:text-sm font-medium text-charcoal-800">
                  {BUSINESS_INFO.landmark} • Dausa
                </span>
              </div>
              <a
                href="#services"
                className="text-xs uppercase tracking-widest font-semibold text-rosegold-500 hover:text-rosegold-600 transition-colors flex items-center space-x-1"
              >
                <span>Explore Services</span>
                <span>→</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
