import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, Star, Play, Pause, 
  Volume2, VolumeX, RotateCw, 
  ChevronLeft, ChevronRight, CheckCircle2, X, Eye 
} from 'lucide-react';
import { BUSINESS_INFO, CONTENT } from '../config/siteContent';
import { InstagramIcon } from './Icons';

export default function ClientReviews({ lang }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedVideoReel, setSelectedVideoReel] = useState(null);
  const [isPlayingModal, setIsPlayingModal] = useState(true);
  const [isMutedModal, setIsMutedModal] = useState(false);
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const modalVideoRef = useRef(null);

  const t = CONTENT[lang].reviews;
  const reels = t.reels || [];
  const totalReels = reels.length;

  // 3D Circular Rotation Timer
  useEffect(() => {
    if (!isAutoRotating || selectedVideoReel) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalReels);
    }, 4500);
    return () => clearInterval(interval);
  }, [isAutoRotating, selectedVideoReel, totalReels]);

  const rotateNext = () => {
    setIsAutoRotating(false);
    setActiveIndex((prev) => (prev + 1) % totalReels);
  };

  const rotatePrev = () => {
    setIsAutoRotating(false);
    setActiveIndex((prev) => (prev - 1 + totalReels) % totalReels);
  };

  const openInPageVideo = (reel) => {
    setSelectedVideoReel(reel);
    setIsPlayingModal(true);
    setIsMutedModal(false); // Unmute on explicit user interaction
  };

  const closeInPageVideo = () => {
    setSelectedVideoReel(null);
  };

  const toggleModalPlay = () => {
    if (!modalVideoRef.current) return;
    if (modalVideoRef.current.paused) {
      modalVideoRef.current.play();
      setIsPlayingModal(true);
    } else {
      modalVideoRef.current.pause();
      setIsPlayingModal(false);
    }
  };

  const toggleModalMute = () => {
    if (!modalVideoRef.current) return;
    modalVideoRef.current.muted = !modalVideoRef.current.muted;
    setIsMutedModal(modalVideoRef.current.muted);
  };

  // Calculate 3D position and transform for each card in the circle
  const getCardStyle = (index) => {
    const diff = (index - activeIndex + totalReels) % totalReels;

    if (diff === 0) {
      // FRONT & CENTER (Active)
      return {
        transform: 'translateX(0%) translateZ(120px) scale(1.04) rotateY(0deg)',
        zIndex: 30,
        opacity: 1,
        filter: 'blur(0px)',
      };
    } else if (diff === 1) {
      // RIGHT SIDE (3D Angled)
      return {
        transform: 'translateX(65%) translateZ(-40px) scale(0.88) rotateY(-30deg)',
        zIndex: 20,
        opacity: 0.85,
        filter: 'blur(0.5px)',
      };
    } else if (diff === totalReels - 1) {
      // LEFT SIDE (3D Angled)
      return {
        transform: 'translateX(-65%) translateZ(-40px) scale(0.88) rotateY(30deg)',
        zIndex: 20,
        opacity: 0.85,
        filter: 'blur(0.5px)',
      };
    } else {
      // BACK (Depth)
      return {
        transform: 'translateX(0%) translateZ(-160px) scale(0.75) rotateY(180deg)',
        zIndex: 10,
        opacity: 0.35,
        filter: 'blur(2px)',
      };
    }
  };

  return (
    <section id="reviews" className="py-24 bg-gradient-to-b from-ivory-100 via-ivory-50 to-ivory-100 relative overflow-hidden">
      
      {/* Light Theme Golden Ambient Atmosphere */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-br from-gold-100/40 via-rosegold-50/50 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-10 w-80 h-80 bg-gold-200/25 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header (Light Theme) */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-1 rounded-full border border-gold-300 bg-white/90 shadow-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold-500" />
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-700">
              {t.sectionBadge}
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal-900 tracking-tight mb-4">
            {t.heading}
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-4" />
          <p className="text-base sm:text-lg text-charcoal-700/85 font-light">
            {t.subheading}
          </p>
        </div>

        {/* ============================================================== */}
        {/* 1. 3D CIRCULAR REVOLVING REEL SHOWCASE (LIGHT THEME)            */}
        {/* ============================================================== */}
        <div 
          className="relative max-w-3xl mx-auto mb-16 select-none"
          onMouseEnter={() => setIsAutoRotating(false)}
          onMouseLeave={() => setIsAutoRotating(true)}
        >
          
          {/* 3D Perspective Stage */}
          <div 
            className="relative h-[480px] sm:h-[530px] flex items-center justify-center"
            style={{ perspective: '1100px', transformStyle: 'preserve-3d' }}
          >
            {reels.map((reel, index) => {
              const isCenter = index === activeIndex;
              const cardStyle = getCardStyle(index);

              return (
                <div
                  key={reel.id}
                  onClick={() => {
                    if (isCenter) {
                      openInPageVideo(reel);
                    } else {
                      setIsAutoRotating(false);
                      setActiveIndex(index);
                    }
                  }}
                  style={cardStyle}
                  className={`absolute w-[260px] sm:w-[290px] aspect-[9/16] rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ease-out bg-white/90 backdrop-blur-xl border-2 ${
                    isCenter 
                      ? 'border-gold-400 shadow-luxury-hover ring-4 ring-gold-300/30' 
                      : 'border-gold-200/70 shadow-soft'
                  }`}
                >
                  {/* Real Video or Poster Thumbnail */}
                  <div className="relative w-full h-full bg-charcoal-950 overflow-hidden">
                    
                    {/* Inline HTML5 Video Playing directly for the active center card */}
                    {isCenter && reel.videoSrc ? (
                      <video
                        src={reel.videoSrc}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover object-center pointer-events-none"
                      />
                    ) : (
                      <img
                        src={reel.thumbnail}
                        alt={reel.clientName}
                        className="w-full h-full object-cover object-center"
                        loading="lazy"
                      />
                    )}

                    {/* Light-friendly soft dark gradient for high-contrast labels */}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/20 to-charcoal-950/50" />

                    {/* Top Badges */}
                    <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
                      <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-charcoal-900 text-[11px] font-semibold shadow-sm">
                        <InstagramIcon className="w-3.5 h-3.5 text-pink-500" />
                        <span>Reel</span>
                      </div>
                      <span className="text-[11px] px-2.5 py-1 rounded-full bg-charcoal-900/80 backdrop-blur-md text-ivory-100 font-mono font-medium border border-gold-400/40">
                        {reel.views} Views
                      </span>
                    </div>

                    {/* Center Animated Play Pulse Indicator */}
                    <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                      <div className={`w-14 h-14 rounded-full bg-gradient-to-br from-gold-300 via-gold-400 to-gold-500 text-charcoal-950 flex items-center justify-center shadow-gold-glow transition-transform duration-300 ${
                        isCenter ? 'scale-105' : 'scale-90 opacity-70'
                      }`}>
                        <Play className="w-6 h-6 fill-charcoal-950 ml-1" />
                      </div>
                    </div>

                    {/* Bottom Information Details */}
                    <div className="absolute bottom-4 inset-x-4 z-10 text-ivory-50 space-y-1.5 pointer-events-none">
                      <div className="flex items-center space-x-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-gold-300 to-rosegold-500 flex items-center justify-center text-charcoal-950 font-bold text-xs shadow-sm">
                          {reel.clientName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-serif text-sm font-semibold text-white leading-none">
                            {reel.clientName}
                          </p>
                          <p className="text-[10px] text-gold-300 font-medium">
                            {reel.service}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs text-ivory-100 font-light line-clamp-2 leading-snug">
                        {reel.caption}
                      </p>

                      <div className="flex items-center justify-between pt-1 border-t border-white/20 text-[10px] text-ivory-200">
                        <span className="flex items-center space-x-1">
                          <Volume2 className="w-3 h-3 text-gold-400" />
                          <span className="truncate max-w-[120px]">{reel.audio}</span>
                        </span>
                        <span className="text-gold-300 font-bold uppercase tracking-wider underline">
                          {isCenter ? '▶ Play Video' : 'Click to Focus'}
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          {/* 3D Navigation Controls (Prev / Next Arrows) */}
          <div className="flex items-center justify-center space-x-6 mt-4">
            <button
              onClick={rotatePrev}
              className="w-12 h-12 rounded-full bg-white border border-gold-300 text-charcoal-900 shadow-soft hover:shadow-luxury hover:border-gold-400 hover:scale-110 active:scale-95 transition-all flex items-center justify-center"
              aria-label="Previous Reel in 3D circle"
            >
              <ChevronLeft className="w-5 h-5 text-charcoal-800" />
            </button>

            {/* Circular Reel Indicator Dots */}
            <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white border border-gold-300/60 shadow-sm">
              {reels.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setIsAutoRotating(false);
                    setActiveIndex(idx);
                  }}
                  className={`transition-all duration-300 rounded-full ${
                    idx === activeIndex
                      ? 'w-6 h-2 bg-gradient-to-r from-gold-400 to-rosegold-500 shadow-sm'
                      : 'w-2 h-2 bg-charcoal-300 hover:bg-gold-400'
                  }`}
                  aria-label={`View Reel ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={rotateNext}
              className="w-12 h-12 rounded-full bg-white border border-gold-300 text-charcoal-900 shadow-soft hover:shadow-luxury hover:border-gold-400 hover:scale-110 active:scale-95 transition-all flex items-center justify-center"
              aria-label="Next Reel in 3D circle"
            >
              <ChevronRight className="w-5 h-5 text-charcoal-800" />
            </button>
          </div>

          <p className="text-center text-xs text-charcoal-600 font-light mt-3">
            ✨ {t.reelNote}
          </p>

        </div>

        {/* ============================================================== */}
        {/* 2. WRITTEN CLIENT TESTIMONIAL CARDS (5-STAR RATINGS)           */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {t.testimonials.map((review, idx) => (
            <div
              key={idx}
              className="rounded-3xl p-6 bg-white border border-gold-200/80 shadow-soft hover:shadow-luxury hover:border-gold-400 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* 5-Star Gold Rating */}
                <div className="flex items-center space-x-1 text-gold-400 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>

                {/* Testimonial Quote */}
                <p className="text-charcoal-800 text-sm font-light leading-relaxed mb-6 italic">
                  "{review.text}"
                </p>
              </div>

              {/* Client Info Footer */}
              <div className="pt-4 border-t border-gold-100 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-semibold text-charcoal-900 text-sm">
                    {review.name}
                  </h4>
                  <p className="text-[11px] text-charcoal-500 font-light">
                    {review.location}
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center space-x-1 text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>{t.verifiedClient}</span>
                  </span>
                  <p className="text-[10px] text-gold-600 font-medium mt-0.5">
                    {review.service}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Instagram Profile Link */}
        <div className="text-center">
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2.5 px-7 py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase text-charcoal-900 bg-white border border-gold-400/80 shadow-sm hover:shadow-luxury hover:border-gold-500 transition-all duration-300"
          >
            <InstagramIcon className="w-4 h-4 text-pink-500" />
            <span>{t.followInstaBtn}</span>
            <span>→</span>
          </a>
        </div>

      </div>

      {/* ============================================================== */}
      {/* 3. IN-PAGE HD VIDEO MODAL PLAYER (PLAYS RIGHT HERE ON SITE!)    */}
      {/* ============================================================== */}
      {selectedVideoReel && (
        <div 
          className="fixed inset-0 z-50 bg-charcoal-950/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 animate-fade-in"
          onClick={closeInPageVideo}
        >
          <div 
            className="relative w-full max-w-sm sm:max-w-md aspect-[9/16] max-h-[90vh] rounded-3xl bg-charcoal-950 border-2 border-gold-400 shadow-2xl overflow-hidden flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Native HTML5 Video Element playing directly on page */}
            <video
              ref={modalVideoRef}
              src={selectedVideoReel.videoSrc}
              autoPlay
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover object-center"
              onPlay={() => setIsPlayingModal(true)}
              onPause={() => setIsPlayingModal(false)}
            />

            {/* Top Bar Controls */}
            <div className="relative z-20 flex items-center justify-between p-4 bg-gradient-to-b from-charcoal-950/80 to-transparent">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-charcoal-950 bg-gradient-to-r from-gold-300 to-gold-500 px-3 py-1 rounded-full shadow-sm">
                  {selectedVideoReel.views} Views
                </span>
                <span className="text-xs font-medium text-ivory-100 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                  {selectedVideoReel.service}
                </span>
              </div>

              {/* Close Button */}
              <button
                onClick={closeInPageVideo}
                className="w-10 h-10 rounded-full bg-charcoal-950/80 border border-white/30 flex items-center justify-center text-ivory-50 hover:bg-white/20 transition-colors shadow-lg"
                aria-label="Close Video Player"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Center Tap to Play/Pause Overlay */}
            <div 
              className="relative z-10 flex-1 flex items-center justify-center cursor-pointer"
              onClick={toggleModalPlay}
            >
              {!isPlayingModal && (
                <div className="w-16 h-16 rounded-full bg-charcoal-950/80 border border-gold-400 text-gold-400 flex items-center justify-center shadow-2xl">
                  <Play className="w-8 h-8 fill-gold-400 ml-1" />
                </div>
              )}
            </div>

            {/* Bottom Bar Controls & Caption */}
            <div className="relative z-20 p-5 bg-gradient-to-t from-charcoal-950/95 via-charcoal-950/70 to-transparent text-ivory-50 space-y-3">
              
              {/* Play / Sound Controls Bar */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={toggleModalPlay}
                    className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
                    aria-label={isPlayingModal ? "Pause" : "Play"}
                  >
                    {isPlayingModal ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                  </button>

                  <button
                    onClick={toggleModalMute}
                    className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors flex items-center space-x-1"
                    aria-label={isMutedModal ? "Unmute Sound" : "Mute Sound"}
                  >
                    {isMutedModal ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                    <span className="text-[10px] pr-1">{isMutedModal ? 'Muted' : 'Audio On'}</span>
                  </button>
                </div>

                <div className="flex items-center space-x-1 text-xs text-gold-300 font-medium">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Glow Shine Studio</span>
                </div>
              </div>

              {/* Client Name & Caption */}
              <div>
                <h3 className="font-serif text-base font-bold text-white">
                  {selectedVideoReel.clientName}
                </h3>
                <p className="text-xs text-ivory-200/90 font-light mt-0.5 line-clamp-2">
                  {selectedVideoReel.caption}
                </p>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
