import React, { useState, useRef, useCallback, useEffect } from 'react';
import { 
  Sparkles, MoveHorizontal, Play, Pause, 
  Video, Image as ImageIcon, Volume2, VolumeX, Maximize2, ExternalLink 
} from 'lucide-react';
import { CONTENT, SITE_IMAGES, SITE_VIDEOS, REEL_URL_5 } from '../config/siteContent';
import { InstagramIcon } from './Icons';

export default function BeforeAfterSlider({ lang }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [isLiveVideoMode, setIsLiveVideoMode] = useState(true); // Toggle between Live Video & Clean HD Photo
  const [isAutoAnimating, setIsAutoAnimating] = useState(true); // Auto-slider animation
  const [activeAfterOption, setActiveAfterOption] = useState('nanoplastia'); // 'nanoplastia' or 'botox'
  const [showFullVideoModal, setShowFullVideoModal] = useState(false);

  const containerRef = useRef(null);
  const animFrameRef = useRef(null);
  const animTimeRef = useRef(0);
  const beforeVideoRef = useRef(null);
  const afterVideoRef = useRef(null);

  const t = CONTENT[lang].gallery;

  // Auto-Slide Sine Animation
  useEffect(() => {
    if (!isAutoAnimating || isDragging) return;

    const animateSlider = () => {
      animTimeRef.current += 0.018;
      // Smooth oscillation between 20% and 80%
      const newPos = 50 + 30 * Math.sin(animTimeRef.current);
      setSliderPosition(newPos);
      animFrameRef.current = requestAnimationFrame(animateSlider);
    };

    animFrameRef.current = requestAnimationFrame(animateSlider);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isAutoAnimating, isDragging]);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    setIsAutoAnimating(false); // Pause auto-animation when user interacts
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleStart = () => {
    setIsAutoAnimating(false);
    setIsDragging(true);
  };
  
  const handleEnd = () => setIsDragging(false);

  // Selected After Image
  const afterImageSrc = activeAfterOption === 'nanoplastia' 
    ? SITE_IMAGES.afterHair 
    : SITE_IMAGES.botoxHair;

  return (
    <div className="max-w-4xl mx-auto mb-20 select-none">
      
      {/* Transformation Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full bg-rosegold-50 border border-rosegold-300 text-rosegold-600 text-xs font-semibold tracking-wider uppercase mb-2 shadow-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t.beforeAfterBadge}</span>
        </div>
        
        <h3 className="font-serif text-2xl sm:text-3xl text-charcoal-900 font-normal">
          {t.beforeAfterTitle}
        </h3>
        
        <p className="text-xs sm:text-sm text-charcoal-700/80 font-light mt-1 max-w-2xl mx-auto">
          {t.beforeAfterDesc}
        </p>

        {/* Dual Mode & Control Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-4">
          
          {/* Mode Switch: Video vs Photo */}
          <div className="inline-flex items-center p-1 rounded-full bg-ivory-200/90 border border-gold-300/60 shadow-sm">
            <button
              onClick={() => setIsLiveVideoMode(true)}
              className={`flex items-center space-x-1.5 px-3.5 py-1 rounded-full text-xs font-semibold transition-all ${
                isLiveVideoMode
                  ? 'bg-charcoal-900 text-ivory-50 shadow-sm'
                  : 'text-charcoal-700 hover:text-charcoal-950'
              }`}
            >
              <Video className="w-3.5 h-3.5 text-gold-400" />
              <span>{t.toggleVideoMode || 'Live Animated Video'}</span>
            </button>

            <button
              onClick={() => setIsLiveVideoMode(false)}
              className={`flex items-center space-x-1.5 px-3.5 py-1 rounded-full text-xs font-semibold transition-all ${
                !isLiveVideoMode
                  ? 'bg-charcoal-900 text-ivory-50 shadow-sm'
                  : 'text-charcoal-700 hover:text-charcoal-950'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5 text-gold-400" />
              <span>{t.togglePhotoMode || 'Clean HD Photo'}</span>
            </button>
          </div>

          {/* Auto-Slide Play/Pause Button */}
          <button
            onClick={() => setIsAutoAnimating(!isAutoAnimating)}
            className={`flex items-center space-x-1.5 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              isAutoAnimating
                ? 'bg-gold-50 border-gold-400 text-charcoal-950 shadow-sm'
                : 'bg-white border-gold-200 text-charcoal-700 hover:bg-gold-50'
            }`}
          >
            {isAutoAnimating ? <Pause className="w-3 h-3 text-gold-600" /> : <Play className="w-3 h-3 text-gold-600 fill-gold-600" />}
            <span>{t.autoAnimate || 'Auto-Slide'}</span>
          </button>

          {/* Full Video Modal Trigger */}
          <button
            onClick={() => setShowFullVideoModal(true)}
            className="flex items-center space-x-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-white border border-gold-300 text-charcoal-900 shadow-sm hover:border-gold-500 hover:bg-gold-50 transition-all"
          >
            <Maximize2 className="w-3 h-3 text-gold-600" />
            <span>{lang === 'en' ? 'Watch Full Video' : 'पूरी वीडियो देखें'}</span>
          </button>

        </div>
      </div>

      {/* Interactive Comparison Frame */}
      <div 
        ref={containerRef}
        onMouseDown={handleStart}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onMouseMove={handleMouseMove}
        onTouchStart={handleStart}
        onTouchEnd={handleEnd}
        onTouchMove={handleTouchMove}
        className="relative h-[400px] sm:h-[480px] md:h-[540px] rounded-3xl overflow-hidden shadow-luxury border-2 border-gold-400/80 cursor-ew-resize group bg-charcoal-950"
      >
        
        {/* AFTER CONTAINER (Full Background) */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          {isLiveVideoMode ? (
            <video
              ref={afterVideoRef}
              src={SITE_VIDEOS.treatmentAfter}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <img
              src={afterImageSrc}
              alt="Glow Shine Studio Nanoplastia Mirror Gloss Hair After"
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
          )}
        </div>
        
        {/* After Floating Tag */}
        <div className="absolute top-4 right-4 z-10 px-3.5 py-1.5 rounded-full bg-charcoal-950/85 backdrop-blur-md border border-gold-400 text-gold-300 text-xs font-medium tracking-wider uppercase pointer-events-none shadow-md">
          {activeAfterOption === 'nanoplastia'
            ? t.afterLabel
            : (lang === 'en' ? 'After (Hair Botox Deep Repair)' : 'बाद में (हेयर बोटोक्स डीप रिपेयर)')
          }
        </div>

        {/* BEFORE CONTAINER (Clipped Overlay with matching dimensions) */}
        <div 
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ width: `${sliderPosition}%` }}
        >
          {isLiveVideoMode ? (
            <video
              ref={beforeVideoRef}
              src={SITE_VIDEOS.treatmentBefore}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-center max-w-none"
              style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
            />
          ) : (
            <img
              src={SITE_IMAGES.beforeHair}
              alt="Clean Real Dry Damaged Hair in Salon Chair Before"
              className="w-full h-full object-cover object-center max-w-none"
              style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
              loading="lazy"
            />
          )}

          {/* Before Floating Tag */}
          <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full bg-charcoal-950/85 backdrop-blur-md border border-ivory-200/50 text-ivory-100 text-xs font-medium tracking-wider uppercase pointer-events-none shadow-md">
            {t.beforeLabel}
          </div>
        </div>

        {/* Draggable Divider Handle Line */}
        <div 
          className="absolute top-0 bottom-0 z-20 pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="relative h-full flex items-center justify-center -translate-x-1/2">
            
            {/* Vertical Golden Line */}
            <div className="w-1.5 h-full bg-gradient-to-b from-gold-300 via-gold-400 to-rosegold-400 shadow-gold-glow" />
            
            {/* Center Circular Grabber Button */}
            <div className="absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-ivory-50 to-gold-100 border-2 border-gold-400 shadow-luxury flex items-center justify-center text-charcoal-900 group-hover:scale-115 transition-transform">
              <MoveHorizontal className="w-5 h-5 text-gold-600" />
            </div>

          </div>
        </div>

        {/* Bottom Interactive Hint Overlay */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full bg-charcoal-950/80 backdrop-blur-md text-ivory-200 text-[11px] tracking-wider uppercase font-light pointer-events-none flex items-center space-x-1.5 border border-gold-400/20 shadow-md">
          <MoveHorizontal className="w-3.5 h-3.5 text-gold-400" />
          <span>{lang === 'en' ? 'Drag handle or tap to compare' : 'स्लाइडर को खिसकाकर देखें'}</span>
        </div>

      </div>

      {/* Direct Instagram Link */}
      <div className="mt-4 text-center">
        <a
          href={REEL_URL_5}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 text-xs font-medium text-charcoal-700 hover:text-rosegold-500 transition-colors"
        >
          <InstagramIcon className="w-3.5 h-3.5 text-pink-500" />
          <span>{t.watchReelBtn}</span>
          <ExternalLink className="w-3 h-3 text-gold-500" />
        </a>
      </div>

      {/* FULL VIDEO MODAL (PLAYS REAL 1080p HAIR TREATMENT VIDEO ON PAGE) */}
      {showFullVideoModal && (
        <div 
          className="fixed inset-0 z-[60] bg-charcoal-950/95 backdrop-blur-xl flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setShowFullVideoModal(false)}
        >
          <div 
            className="relative w-full max-w-sm sm:max-w-md aspect-[9/16] max-h-[85vh] rounded-3xl bg-charcoal-950 border-2 border-gold-400 shadow-2xl overflow-hidden flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src={SITE_VIDEOS.treatmentAfter}
              autoPlay
              loop
              controls
              playsInline
              className="w-full h-full object-cover object-center"
            />
            <button
              onClick={() => setShowFullVideoModal(false)}
              className="absolute top-4 right-4 z-40 w-10 h-10 rounded-full bg-charcoal-950/90 border border-white/40 text-white flex items-center justify-center shadow-2xl hover:bg-white/20 transition-colors"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
