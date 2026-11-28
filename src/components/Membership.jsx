import React from 'react';
import { Sparkles, Crown, CheckCircle2, Gift, ArrowRight, ShieldCheck, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BUSINESS_INFO, CONTENT } from '../config/siteContent';

export default function Membership({ lang }) {
  const t = CONTENT[lang].membership;

  const handleClaimOffer = () => {
    // Fire celebratory confetti!
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#D4AF37', '#B76E79', '#F3E5AB', '#ffffff']
    });

    const url = `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(t.waMessage)}`;
    setTimeout(() => {
      window.open(url, '_blank', 'noopener,noreferrer');
    }, 400);
  };

  return (
    <section id="membership" className="py-24 bg-gradient-to-b from-ivory-50 via-blush-50/50 to-ivory-100 relative overflow-hidden">
      
      {/* Decorative Golden Ambient Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-gold-400/50 bg-gold-50 mb-4 shadow-sm">
            <Crown className="w-3.5 h-3.5 text-gold-600" />
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-700">
              {t.badge}
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-charcoal-900 tracking-tight mb-4">
            {t.title}
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-4" />
          <p className="text-base sm:text-lg text-charcoal-700/80 font-light">
            {t.description}
          </p>
        </div>

        {/* Master VIP Card Showcase */}
        <div className="relative rounded-3xl p-1 luxury-shimmer-border shadow-2xl">
          
          <div className="rounded-[22px] bg-charcoal-950 text-ivory-50 p-6 sm:p-10 lg:p-12 relative overflow-hidden">
            
            {/* Background Texture & Watermark */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-gold-400/5 blur-2xl pointer-events-none" />
            <div className="absolute bottom-4 right-8 opacity-5 pointer-events-none">
              <span className="font-serif font-black text-9xl text-gold-400">GS</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Visual VIP Pass Graphics */}
              <div className="lg:col-span-5 flex flex-col items-center">
                
                {/* Physical Card Mockup */}
                <div className="w-full max-w-sm aspect-[1.58/1] rounded-2xl bg-gradient-to-br from-charcoal-900 via-charcoal-950 to-charcoal-900 p-6 border border-gold-400/40 shadow-gold-glow relative overflow-hidden flex flex-col justify-between group hover:scale-102 transition-transform duration-500">
                  
                  {/* Subtle Gold Foil Lines */}
                  <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full border border-gold-400/20 pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                  {/* Top Bar of Card */}
                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center space-x-2">
                      <div className="w-7 h-7 rounded-full bg-gold-400/20 border border-gold-400 flex items-center justify-center text-gold-300 text-xs font-serif font-bold">
                        GS
                      </div>
                      <span className="font-serif text-xs font-semibold tracking-widest text-ivory-100">
                        GLOW SHINE STUDIO
                      </span>
                    </div>
                    <span className="text-[10px] tracking-widest uppercase font-semibold text-gold-300 border border-gold-400/40 px-2 py-0.5 rounded">
                      VIP PRIVILEGE
                    </span>
                  </div>

                  {/* Smart Chip Graphic */}
                  <div className="w-10 h-7 rounded-md bg-gradient-to-br from-gold-300 via-gold-400 to-gold-600 border border-gold-200/50 relative z-10 flex items-center justify-center opacity-90 shadow-sm">
                    <div className="w-6 h-4 border border-charcoal-900/30 rounded-sm" />
                  </div>

                  {/* Bottom Bar: Member Details & Price Tag */}
                  <div className="flex items-end justify-between relative z-10">
                    <div>
                      <p className="text-[9px] uppercase tracking-widest text-gold-200/60 font-light">
                        Membership Tier
                      </p>
                      <p className="font-serif text-sm font-medium tracking-wider text-ivory-100">
                        4 Months • 15 Services
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-serif text-2xl font-bold text-gold-300">
                        ₹1,199
                      </span>
                    </div>
                  </div>

                </div>

                {/* Urgency Badge */}
                <div className="mt-4 flex items-center space-x-1.5 text-xs text-gold-300 font-medium">
                  <Flame className="w-4 h-4 text-orange-400 animate-bounce" />
                  <span>{t.limitedNote}</span>
                </div>

              </div>

              {/* Right Column: Perks Breakdown & Claim Action */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                
                <div className="mb-6">
                  <div className="flex items-baseline space-x-3 mb-2">
                    <span className="font-serif text-4xl sm:text-5xl font-bold gold-gradient-text">
                      {t.price}
                    </span>
                    <span className="text-xs sm:text-sm text-ivory-200/80 uppercase tracking-widest">
                      / 4 Months Full Access
                    </span>
                  </div>
                  <p className="text-sm text-ivory-200/90 font-light">
                    {t.priceSub}
                  </p>
                </div>

                {/* 4 Feature Items */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {t.perks.map((perk, idx) => (
                    <div 
                      key={idx}
                      className="p-4 rounded-xl bg-charcoal-900/70 border border-gold-400/20 hover:border-gold-400/50 transition-colors"
                    >
                      <div className="flex items-start space-x-2.5">
                        <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs sm:text-sm font-semibold text-ivory-100">
                            {perk.title}
                          </h4>
                          <p className="text-[11px] text-ivory-300/70 font-light mt-0.5 leading-relaxed">
                            {perk.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Claim VIP Pass Button */}
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <button
                    onClick={handleClaimOffer}
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase text-charcoal-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:from-gold-400 hover:to-gold-600 shadow-gold-glow transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0"
                  >
                    <Gift className="w-4 h-4 text-charcoal-950" />
                    <span>{t.claimBtn}</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>

                  <span className="text-[11px] text-ivory-300/60 font-light text-center sm:text-left">
                    ✨ No hidden fees • Instant WhatsApp activation
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
