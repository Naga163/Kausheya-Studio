import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calendar, Clock, Video, CheckCircle, ArrowRight, 
  Sparkles, ShieldCheck, HeartHandshake, FileText 
} from "lucide-react";
import { BRAND_INFO } from "../data";
import { Booking } from "../types";

export default function VideoCallScheduler() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("11:00 AM - 12:00 PM");
  const [sareeCount, setSareeCount] = useState("5-10 Sarees");
  const [category, setCategory] = useState("Mulcotton & Silk Blend");
  const [myBookings, setMyBookings] = useState<Booking[]>([]);

  const timeSlots = [
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "02:00 PM - 03:00 PM",
    "03:00 PM - 04:00 PM",
    "05:00 PM - 06:00 PM"
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !whatsapp || !date) {
      alert("Please fill in all required fields.");
      return;
    }

    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      name,
      whatsapp,
      date,
      timeSlot,
      sareeCount,
      status: "Confirmed"
    };

    setMyBookings(prev => [newBooking, ...prev]);
    setFormSubmitted(true);
  };

  const handleOpenWhatsAppBooking = () => {
    const text = `Namaste Kausheya Studio! 📹 I would like to book a Video Call shopping slot:\n\n👤 *Name:* ${name}\n📱 *WhatsApp:* ${whatsapp}\n📅 *Preferred Date:* ${date}\n⏰ *Time Slot:* ${timeSlot}\n🛍️ *Saree Count Plan:* ${sareeCount}\n✨ *Interest:* ${category}\n\nPlease confirm availability! Thank you.`;
    const encodedText = encodeURIComponent(text);
    window.open(`${BRAND_INFO.whatsappUrl}?text=${encodedText}`, "_blank");
  };

  const handleReset = () => {
    setName("");
    setWhatsapp("");
    setDate("");
    setFormSubmitted(false);
  };

  return (
    <section id="video-shopping" className="py-20 bg-brand-cream/40 border-y border-brand-gold/10">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        
        {/* Layout: Info Panel & Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Premium Pitch */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-maroon/5 border border-brand-maroon/10 rounded-full text-brand-maroon text-xs tracking-widest uppercase font-serif">
              <Video className="w-3.5 h-3.5 text-brand-gold" /> Exclusive Concierge
            </div>
            
            <h2 className="font-serif text-3xl md:text-5xl text-brand-maroon font-semibold tracking-tight leading-tight">
              Personalized Video Shopping Experience
            </h2>
            
            <p className="text-brand-charcoal/80 text-sm md:text-base leading-relaxed">
              Explore our exquisite saree collections from the absolute comfort of your home. Connect with our dedicated designer team live via a high-definition video call to feel the fabric drape, examine zari shine, and co-curate your dream look.
            </p>

            {/* Feature Milestones */}
            <div className="space-y-4 pt-2">
              <div className="flex gap-4">
                <span className="flex-none w-10 h-10 rounded-full bg-brand-maroon/5 border border-brand-gold/25 flex items-center justify-center text-brand-maroon font-serif font-bold text-sm">
                  1
                </span>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-brand-maroon">Book Saree Selection Slot</h4>
                  <p className="text-brand-charcoal/70 text-xs mt-0.5">
                    Select a date, time, and specify if you're looking to purchase 5 or more sarees for your collection.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex-none w-10 h-10 rounded-full bg-brand-maroon/5 border border-brand-gold/25 flex items-center justify-center text-brand-maroon font-serif font-bold text-sm">
                  2
                </span>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-brand-maroon">Personalized Curated Showcase</h4>
                  <p className="text-brand-charcoal/70 text-xs mt-0.5">
                    Our experts prepare exclusive pieces beforehand matching your style, count, and color palette preferences.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex-none w-10 h-10 rounded-full bg-brand-maroon/5 border border-brand-gold/25 flex items-center justify-center text-brand-maroon font-serif font-bold text-sm">
                  3
                </span>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-brand-maroon">Secure Delivery Worldwide</h4>
                  <p className="text-brand-charcoal/70 text-xs mt-0.5">
                    After final selection, your chosen sarees are securely packaged under 360° unboxing rules and shipped directly.
                  </p>
                </div>
              </div>
            </div>

            {/* Note about 5 Saree minimum */}
            <div className="p-4 bg-brand-maroon/5 border border-brand-maroon/20 rounded-xl flex gap-3">
              <ShieldCheck className="w-5 h-5 text-brand-maroon shrink-0 mt-0.5" />
              <p className="text-xs text-brand-maroon/90 leading-normal">
                <strong>Important Note:</strong> Our customized video call shopping facility is specifically reserved for customers planning to select <strong>5 or more sarees</strong> for wedding, festive, or bulk styling needs.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Booking Widget */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-brand-gold/20 shadow-xl p-6 md:p-8 relative overflow-hidden">
            
            {/* Soft decorative background motifs */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-maroon/5 rounded-full blur-2xl pointer-events-none" />

            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.div
                  key="booking-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="flex items-center gap-2 mb-6">
                    <Calendar className="w-5 h-5 text-brand-gold" />
                    <h3 className="font-serif text-lg md:text-xl text-brand-maroon font-semibold">
                      Schedule Your Private Video Curation
                    </h3>
                  </div>

                  <form onSubmit={handleBookingSubmit} className="space-y-4">
                    {/* Full Name & WhatsApp */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-serif uppercase tracking-wider text-brand-charcoal/60 mb-1.5 font-medium">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Priyadarshini Rao"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-brand-cream/40 border border-brand-gold/20 focus:outline-none focus:border-brand-maroon/50 text-sm p-3 rounded-lg text-brand-charcoal font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-serif uppercase tracking-wider text-brand-charcoal/60 mb-1.5 font-medium">
                          WhatsApp Mobile Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 95029 99013"
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          className="w-full bg-brand-cream/40 border border-brand-gold/20 focus:outline-none focus:border-brand-maroon/50 text-sm p-3 rounded-lg text-brand-charcoal font-sans"
                        />
                      </div>
                    </div>

                    {/* Date & Saree Count */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-serif uppercase tracking-wider text-brand-charcoal/60 mb-1.5 font-medium">
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full bg-brand-cream/40 border border-brand-gold/20 focus:outline-none focus:border-brand-maroon/50 text-sm p-3 rounded-lg text-brand-charcoal font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-serif uppercase tracking-wider text-brand-charcoal/60 mb-1.5 font-medium">
                          Planning to See / Take *
                        </label>
                        <select
                          value={sareeCount}
                          onChange={(e) => setSareeCount(e.target.value)}
                          className="w-full bg-brand-cream/40 border border-brand-gold/20 focus:outline-none focus:border-brand-maroon/50 text-sm p-3 rounded-lg text-brand-charcoal font-sans"
                        >
                          <option value="5-10 Sarees">5 to 10 Sarees (Personal)</option>
                          <option value="10-20 Sarees">10 to 20 Sarees (Festive/Gifting)</option>
                          <option value="20+ Sarees">20+ Sarees (Bridal/Boutique)</option>
                        </select>
                      </div>
                    </div>

                    {/* Saree Categories */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-serif uppercase tracking-wider text-brand-charcoal/60 mb-1.5 font-medium">
                          Interest Category
                        </label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full bg-brand-cream/40 border border-brand-gold/20 focus:outline-none focus:border-brand-maroon/50 text-sm p-3 rounded-lg text-brand-charcoal font-sans"
                        >
                          <option value="Mulcotton & Silk Blend">120 Count Mulcotton & Silks</option>
                          <option value="Only Pure Handloom Mulcotton">Only Handloom Mulcotton</option>
                          <option value="Only Pure Mulberry Silk / Banarasi">Pure Mulberry Silk / Banarasi</option>
                          <option value="Festive Onam Specials">Festive Onam Specials</option>
                        </select>
                      </div>

                      {/* Time Slot Picker */}
                      <div>
                        <label className="block text-xs font-serif uppercase tracking-wider text-brand-charcoal/60 mb-1.5 font-medium">
                          Preferred Time Slot *
                        </label>
                        <select
                          value={timeSlot}
                          onChange={(e) => setTimeSlot(e.target.value)}
                          className="w-full bg-brand-cream/40 border border-brand-gold/20 focus:outline-none focus:border-brand-maroon/50 text-sm p-3 rounded-lg text-brand-charcoal font-sans"
                        >
                          {timeSlots.map((ts, idx) => (
                            <option key={idx} value={ts}>{ts}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-brand-maroon hover:bg-brand-maroon-dark text-brand-gold-light hover:text-white font-serif py-3.5 rounded-xl border border-brand-gold/40 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
                    >
                      <span>CONFIRM APPOINTMENT SLOT</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-6 space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-brand-maroon/5 border border-brand-gold flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-brand-gold" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-xl md:text-2xl text-brand-maroon font-semibold">
                      Your Saree Curation Slot is Pre-Booked!
                    </h3>
                    <p className="text-brand-charcoal/70 text-xs max-w-md mx-auto">
                      Thank you, <strong>{name}</strong>. We've reserved your slot on <strong>{date}</strong> during <strong>{timeSlot}</strong>.
                    </p>
                  </div>

                  {/* WhatsApp sync message */}
                  <div className="p-4 bg-brand-sand/30 border border-brand-gold/20 rounded-xl space-y-3 max-w-md mx-auto">
                    <div className="flex items-center gap-2 justify-center text-xs text-brand-maroon font-semibold">
                      <Sparkles className="w-4 h-4 text-brand-gold" />
                      <span>CONNECT INSTANTLY TO LOCK THE SLOT</span>
                    </div>
                    <p className="text-brand-charcoal/80 text-[11px]">
                      To securely lock this customized shopping session, please tap below to transmit your booking details directly to our WhatsApp support line.
                    </p>
                    <button
                      onClick={handleOpenWhatsAppBooking}
                      className="w-full bg-green-700 hover:bg-green-800 text-white font-sans text-xs py-3 rounded-lg transition-all font-semibold shadow flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>SYNC BOOKING TO WHATSAPP</span>
                    </button>
                  </div>

                  {/* Reset/Another slot */}
                  <button
                    onClick={handleReset}
                    className="text-xs text-brand-maroon hover:underline font-serif"
                  >
                    Schedule Another Session
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* List existing bookings client-side if any */}
            {myBookings.length > 0 && (
              <div className="mt-8 border-t border-brand-gold/15 pt-6">
                <h4 className="font-serif text-xs uppercase tracking-wider text-brand-maroon font-semibold mb-3 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-brand-gold" /> Your Active Bookings ({myBookings.length})
                </h4>
                <div className="space-y-2 max-h-32 overflow-y-auto pr-1">
                  {myBookings.map((b) => (
                    <div key={b.id} className="flex items-center justify-between bg-brand-cream/50 p-2.5 rounded border border-brand-gold/10 text-xs">
                      <div>
                        <span className="font-semibold text-brand-maroon">{b.name}</span>
                        <span className="mx-1.5 text-brand-charcoal/40">|</span>
                        <span className="text-brand-charcoal/70">{b.date} ({b.timeSlot})</span>
                      </div>
                      <span className="bg-green-100 text-green-800 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                        Pre-Confirmed
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
