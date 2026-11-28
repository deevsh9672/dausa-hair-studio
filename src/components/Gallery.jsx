import React, { useState } from 'react';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { CONTENT, GALLERY_ITEMS } from '../config/siteContent';
import BeforeAfterSlider from './BeforeAfterSlider';

export default function Gallery({ lang }) {
  const [activeTab, setActiveTab] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const t = CONTENT[lang].gallery;

  const filteredItems = GALLERY_ITEMS.filter(item => {
    if (activeTab === 'all') return true;
    return item.category === activeTab;
  });

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const prevImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1));
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev < filteredItems.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="gallery" className="py-24 bg-ivory-100 relative overflow-hidden">
      
      {/* Background Accent Gradients */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-rosegold-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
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

        {/* 1. Interactive Before & After Slider Feature */}
        <BeforeAfterSlider lang={lang} />

        {/* 2. Portfolio Gallery Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {[
            { id: 'all', label: t.tabs.all },
            { id: 'bridal', label: t.tabs.bridal },
            { id: 'hair', label: t.tabs.hair },
            { id: 'jewelry', label: t.tabs.jewelry },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-charcoal-900 text-ivory-50 shadow-md border border-charcoal-900'
                  : 'bg-white text-charcoal-700 hover:text-charcoal-950 hover:bg-gold-50 border border-gold-200/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 3. Masonry-Style Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              className="group relative rounded-3xl overflow-hidden bg-white border border-gold-200/60 shadow-soft hover:shadow-luxury cursor-pointer transition-all duration-500 transform hover:-translate-y-1.5"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={item.image}
                  alt={lang === 'en' ? item.titleEn : item.titleHi}
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                
                {/* Floating Tag */}
                <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-charcoal-950/70 backdrop-blur-md border border-gold-400/40 text-gold-300 text-[10px] font-medium tracking-widest uppercase">
                  {item.tag}
                </div>

                {/* Hover Reveal Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-ivory-50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase tracking-widest text-gold-300">
                      Glow Shine Studio
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-ivory-50">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-ivory-100 leading-snug">
                    {lang === 'en' ? item.titleEn : item.titleHi}
                  </h4>
                  <p className="text-xs text-ivory-300/80 font-light mt-1 line-clamp-2">
                    {lang === 'en' ? item.descEn : item.descHi}
                  </p>
                </div>
              </div>

              {/* Mobile Info Bar under card */}
              <div className="p-4 bg-white sm:hidden border-t border-gold-100">
                <h4 className="font-serif text-sm font-semibold text-charcoal-900">
                  {lang === 'en' ? item.titleEn : item.titleHi}
                </h4>
                <p className="text-[11px] text-charcoal-600 font-light mt-0.5">
                  {lang === 'en' ? item.descEn : item.descHi}
                </p>
              </div>

            </div>
          ))}
        </div>

        {/* Tap Hint */}
        <p className="text-center text-xs text-charcoal-500 font-light mt-8">
          ✨ {t.lightboxTapHint}
        </p>

      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div 
          className="fixed inset-0 z-50 bg-charcoal-950/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-ivory-50 flex items-center justify-center z-50 transition-colors"
            aria-label="Close Preview"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev button */}
          <button
            onClick={prevImage}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-ivory-50 flex items-center justify-center z-50 transition-colors"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next button */}
          <button
            onClick={nextImage}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-ivory-50 flex items-center justify-center z-50 transition-colors"
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Modal Content */}
          <div 
            className="max-w-4xl max-h-[90vh] flex flex-col items-center text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-2xl overflow-hidden border border-gold-400/40 shadow-2xl mb-4 max-h-[70vh]">
              <img
                src={filteredItems[lightboxIndex].image}
                alt={lang === 'en' ? filteredItems[lightboxIndex].titleEn : filteredItems[lightboxIndex].titleHi}
                className="max-h-[70vh] w-auto object-contain mx-auto"
              />
            </div>
            <div className="text-ivory-100 max-w-xl">
              <span className="text-xs uppercase tracking-widest text-gold-300 font-medium">
                {filteredItems[lightboxIndex].tag}
              </span>
              <h3 className="font-serif text-2xl text-ivory-50 font-normal mt-1">
                {lang === 'en' ? filteredItems[lightboxIndex].titleEn : filteredItems[lightboxIndex].titleHi}
              </h3>
              <p className="text-sm text-ivory-300/80 font-light mt-1">
                {lang === 'en' ? filteredItems[lightboxIndex].descEn : filteredItems[lightboxIndex].descHi}
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
