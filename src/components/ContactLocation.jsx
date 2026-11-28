import React from 'react';
import { MapPin, Phone, MessageCircle, Clock, Navigation, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO, CONTENT } from '../config/siteContent';

export default function ContactLocation({ lang }) {
  const t = CONTENT[lang].contact;

  return (
    <section id="contact" className="py-24 bg-ivory-50 relative overflow-hidden">
      
      {/* Decorative Gradients */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-gold-400/40 bg-gold-50/80 mb-4 shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-gold-600" />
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

        {/* 2-Column Grid: Details & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Address Card with Dual Language support */}
            <div className="p-6 rounded-3xl bg-white border border-gold-300/40 shadow-soft">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-gold-50 border border-gold-200 flex-shrink-0 flex items-center justify-center text-gold-600">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-charcoal-900 mb-2">
                    {t.addressLabel}
                  </h3>
                  
                  {/* Hindi Address */}
                  <p className="text-sm font-hindi text-charcoal-800 font-medium leading-relaxed mb-2">
                    {BUSINESS_INFO.addressHi}
                  </p>
                  
                  {/* English Address */}
                  <p className="text-xs text-charcoal-600 font-light leading-relaxed mb-4">
                    {BUSINESS_INFO.addressEn}
                  </p>

                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs font-semibold text-gold-600 hover:text-gold-700 uppercase tracking-wider"
                  >
                    <span>{t.getDirectionsBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Connect Buttons */}
            <div className="p-6 rounded-3xl bg-white border border-gold-300/40 shadow-soft">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-gold-50 border border-gold-200 flex-shrink-0 flex items-center justify-center text-gold-600">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="w-full">
                  <h3 className="font-serif text-lg font-semibold text-charcoal-900 mb-1">
                    {t.phoneLabel}
                  </h3>
                  <p className="text-base font-serif font-bold text-charcoal-800 mb-4">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href={`tel:${BUSINESS_INFO.phoneRaw}`}
                      className="inline-flex items-center justify-center space-x-2 py-3 rounded-full text-xs font-semibold tracking-wider uppercase border border-gold-400 bg-gold-50 hover:bg-gold-100 text-charcoal-950 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-gold-600" />
                      <span>{t.callNowBtn}</span>
                    </a>
                    
                    <a
                      href={BUSINESS_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-2 py-3 rounded-full text-xs font-semibold tracking-wider uppercase bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{t.whatsappBtn}</span>
                    </a>
                  </div>

                </div>
              </div>
            </div>

            {/* Timings Card */}
            <div className="p-6 rounded-3xl bg-white border border-gold-300/40 shadow-soft">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-gold-50 border border-gold-200 flex-shrink-0 flex items-center justify-center text-gold-600">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-charcoal-900 mb-1">
                    {t.timingsLabel}
                  </h3>
                  <p className="text-base font-semibold text-charcoal-800">
                    {BUSINESS_INFO.openingHours}
                  </p>
                  <p className="text-xs text-charcoal-600 font-light mt-0.5">
                    {BUSINESS_INFO.daysOpen}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps Embed */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="h-full min-h-[420px] rounded-3xl overflow-hidden border-2 border-gold-300/50 shadow-luxury relative bg-ivory-200">
              
              <iframe
                title="Glow Shine Studio Dausa Location Map"
                src={BUSINESS_INFO.mapsEmbedSrc}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '420px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />

              {/* Floating Map Helper Badge */}
              <div className="absolute bottom-4 left-4 z-10 px-4 py-2 rounded-2xl bg-charcoal-950/85 backdrop-blur-md border border-gold-400/40 text-ivory-50 flex items-center space-x-2 shadow-lg">
                <Navigation className="w-4 h-4 text-gold-400" />
                <span className="text-xs font-medium">
                  Opposite Ramkaran Joshi School, Lalsot Road
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
