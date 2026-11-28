import React, { useState } from 'react';
import { Calendar, Clock, MessageCircle, Phone, Sparkles, CheckCircle2, User, PhoneCall } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BUSINESS_INFO, CONTENT } from '../config/siteContent';

export default function BookingSection({ lang }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    timeSlot: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const t = CONTENT[lang].booking;
  const servicesList = CONTENT[lang].services.items;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.service) {
      alert(lang === 'en' ? "Please fill in your name, phone, and select a service." : "कृपया अपना नाम, मोबाइल नंबर और सेवा चुनें।");
      return;
    }

    // Fire celebratory confetti!
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#B76E79', '#E6C280', '#F3E5AB']
    });

    setSubmitted(true);

    // Format WhatsApp message
    const message = 
      `*GLOW SHINE STUDIO - APPOINTMENT BOOKING*\n` +
      `-----------------------------------------\n` +
      `👤 *Client Name:* ${formData.name}\n` +
      `📞 *Phone Number:* ${formData.phone}\n` +
      `✨ *Service Requested:* ${formData.service}\n` +
      `📅 *Preferred Date:* ${formData.date || 'Earliest Available'}\n` +
      `⏰ *Preferred Time:* ${formData.timeSlot || 'Flexible'}\n` +
      (formData.notes ? `📝 *Special Requests / Notes:* ${formData.notes}\n` : '') +
      `-----------------------------------------\n` +
      `Kindly confirm slot availability at your Dausa studio. Thank you!`;

    const waUrl = `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp
    setTimeout(() => {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }, 500);
  };

  return (
    <section id="booking" className="py-24 bg-gradient-to-b from-ivory-100 via-ivory-50 to-ivory-100 relative overflow-hidden">
      
      {/* Background Soft Glows */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-gold-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-rosegold-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-gold-400/40 bg-gold-50/80 mb-4 shadow-sm">
            <Calendar className="w-3.5 h-3.5 text-gold-600" />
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

        {/* Booking Card Box */}
        <div className="rounded-3xl bg-white p-8 sm:p-12 border border-gold-300/50 shadow-luxury relative overflow-hidden">
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Grid 1: Name and Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-charcoal-800 mb-2">
                  {t.form.nameLabel}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.form.namePlaceholder}
                    className="w-full px-4 py-3.5 rounded-xl border border-gold-200 bg-ivory-50/50 text-charcoal-900 text-sm focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all placeholder:text-charcoal-400"
                  />
                  <User className="w-4 h-4 text-gold-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-charcoal-800 mb-2">
                  {t.form.phoneLabel}
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t.form.phonePlaceholder}
                    className="w-full px-4 py-3.5 rounded-xl border border-gold-200 bg-ivory-50/50 text-charcoal-900 text-sm focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all placeholder:text-charcoal-400"
                  />
                  <Phone className="w-4 h-4 text-gold-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

            </div>

            {/* Service Dropdown */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-charcoal-800 mb-2">
                {t.form.serviceLabel}
              </label>
              <select
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-3.5 rounded-xl border border-gold-200 bg-ivory-50/50 text-charcoal-900 text-sm focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all"
              >
                <option value="">{t.form.servicePrompt}</option>
                {servicesList.map((srv) => (
                  <option key={srv.id} value={srv.name}>
                    {srv.name}
                  </option>
                ))}
                <option value="4 Month VIP Membership (₹1199)">
                  ⭐ 4 Month VIP Membership (₹1199)
                </option>
                <option value="Other / Multiple Services Consultation">
                  Other / Multiple Services Consultation
                </option>
              </select>
            </div>

            {/* Grid 2: Date and Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-charcoal-800 mb-2">
                  {t.form.dateLabel}
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3.5 rounded-xl border border-gold-200 bg-ivory-50/50 text-charcoal-900 text-sm focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-charcoal-800 mb-2">
                  {t.form.timeLabel}
                </label>
                <select
                  name="timeSlot"
                  value={formData.timeSlot}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 rounded-xl border border-gold-200 bg-ivory-50/50 text-charcoal-900 text-sm focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all"
                >
                  <option value="">-- Choose Slot --</option>
                  {t.form.timeSlots.map((slot, i) => (
                    <option key={i} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>

            </div>

            {/* Notes Field */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-charcoal-800 mb-2">
                {t.form.notesLabel}
              </label>
              <textarea
                name="notes"
                rows="3"
                value={formData.notes}
                onChange={handleChange}
                placeholder={t.form.notesPlaceholder}
                className="w-full px-4 py-3 rounded-xl border border-gold-200 bg-ivory-50/50 text-charcoal-900 text-sm focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all placeholder:text-charcoal-400 resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-4 rounded-full text-sm font-semibold tracking-wider uppercase text-charcoal-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:from-gold-400 hover:to-gold-600 shadow-gold-glow flex items-center justify-center space-x-2 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageCircle className="w-5 h-5 text-emerald-800" />
                <span>{t.form.submitBtn}</span>
              </button>
            </div>

          </form>

          {/* Alternate Direct Call Option */}
          <div className="mt-8 pt-6 border-t border-gold-100 text-center">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center space-x-2 text-xs font-medium text-charcoal-700 hover:text-gold-600 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-gold-500" />
              <span>{t.form.callInstead}</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
