import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ShoppingBag, Sparkles, Check, PhoneCall, ShieldCheck, Heart } from "lucide-react";
import { Saree } from "../types";
import { BRAND_INFO } from "../data";

interface CollectionModalProps {
  saree: Saree | null;
  onClose: () => void;
  onBookVideoCall: () => void;
}

export default function CollectionModal({ saree, onClose, onBookVideoCall }: CollectionModalProps) {
  if (!saree) return null;

  const handleWhatsAppOrder = () => {
    const text = `Namaste Kausheya Studio! 🌸 I am interested in purchasing your beautiful *${saree.name}* (${saree.material}) listed for ₹${saree.price}. Please let me know its availability and payment details. Thank you!`;
    const encodedText = encodeURIComponent(text);
    window.open(`${BRAND_INFO.whatsappUrl}?text=${encodedText}`, "_blank");
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/75 backdrop-blur-sm">
        {/* Backdrop clickable closing */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          id="collection-modal"
          className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-brand-cream border border-brand-gold/20 shadow-2xl z-10 grid grid-cols-1 md:grid-cols-2"
        >
          {/* Left Column: Saree Visuals */}
          <div className="relative h-72 md:h-full min-h-[350px] bg-brand-charcoal overflow-hidden group">
            <img
              src={saree.image}
              alt={saree.name}
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Elegant overlay gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/90 via-transparent to-brand-charcoal/30" />

            {/* Saree Tag */}
            {saree.tag && (
              <span className="absolute top-4 left-4 bg-brand-maroon text-brand-gold-light font-serif text-xs px-3 py-1.5 rounded-full border border-brand-gold/30 tracking-widest uppercase">
                {saree.tag}
              </span>
            )}

            {/* Aesthetic watermarks */}
            <div className="absolute bottom-4 left-4 text-white">
              <p className="font-serif text-xs opacity-60 tracking-widest uppercase">KAUSHEYA STUDIO</p>
              <h3 className="font-serif text-lg text-brand-gold font-medium">{saree.material}</h3>
            </div>
            
            {/* Close Button on Mobile (visible only in left column) */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 md:hidden p-2 rounded-full bg-black/50 hover:bg-black/80 text-white/90 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Right Column: Premium Details & Actions */}
          <div className="p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[85vh] md:max-h-[600px] bg-brand-cream">
            {/* Top Bar for Desktop Close */}
            <div className="hidden md:flex justify-end absolute top-6 right-6">
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-brand-sand text-brand-charcoal transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              {/* Category & Title */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-brand-gold font-serif text-xs uppercase tracking-widest font-medium">
                  {saree.category} Collection
                </span>
                <span className="h-1 w-1 rounded-full bg-brand-gold" />
                <span className="text-brand-charcoal/60 text-xs font-mono">{saree.threadCount || "Premium Count"}</span>
              </div>

              <h2 className="font-serif text-2xl md:text-3xl text-brand-maroon font-semibold tracking-tight leading-tight mb-4">
                {saree.name}
              </h2>

              {/* Pricing section */}
              <div className="flex items-baseline gap-3 mb-6 bg-brand-sand/30 p-3 rounded-lg border border-brand-gold/10 inline-flex">
                <span className="text-2xl font-serif font-semibold text-brand-maroon">
                  ₹{saree.price}
                </span>
                {saree.originalPrice && (
                  <span className="text-sm font-sans line-through text-brand-charcoal/50">
                    ₹{saree.originalPrice}
                  </span>
                )}
                <span className="text-xs text-green-700 font-semibold uppercase tracking-wider bg-green-50 px-2 py-0.5 rounded border border-green-200">
                  Save {Math.round(((Number(saree.originalPrice) - Number(saree.price)) / Number(saree.originalPrice)) * 100)}%
                </span>
              </div>

              {/* Description */}
              <p className="text-brand-charcoal/85 text-sm leading-relaxed mb-6">
                {saree.description}
              </p>

              {/* Key Specs */}
              <div className="mb-6">
                <h4 className="font-serif text-xs uppercase tracking-wider text-brand-maroon font-semibold mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-brand-gold" /> Spec & Sizing
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-brand-sand/20 p-2.5 rounded border border-brand-gold/5 text-xs">
                    <p className="text-brand-charcoal/50">Material</p>
                    <p className="font-medium text-brand-maroon">{saree.material}</p>
                  </div>
                  <div className="bg-brand-sand/20 p-2.5 rounded border border-brand-gold/5 text-xs">
                    <p className="text-brand-charcoal/50">Thread Count</p>
                    <p className="font-medium text-brand-maroon">{saree.threadCount || "Premium Standard"}</p>
                  </div>
                </div>
              </div>

              {/* Premium Highlights */}
              <div className="space-y-2 mb-6">
                {saree.details.map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-brand-charcoal/80">
                    <Check className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>

              {/* Mandatory Opening Video Notice */}
              <div className="p-3 bg-brand-maroon/5 border border-brand-maroon/20 rounded-xl flex gap-3 mb-6">
                <ShieldCheck className="w-5 h-5 text-brand-maroon shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-semibold text-brand-maroon uppercase tracking-wider">Safety Policy:</span>{" "}
                  <span className="text-brand-charcoal/80">
                    Uncut 360° unboxing video is mandatory from all angles for any damage/missing claims.
                  </span>
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="space-y-3">
              <button
                onClick={handleWhatsAppOrder}
                className="w-full bg-brand-maroon hover:bg-brand-maroon-dark text-brand-gold-light hover:text-white font-serif py-3.5 rounded-xl border border-brand-gold/40 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer group"
              >
                <ShoppingBag className="w-4 h-4 transition-transform group-hover:scale-110" />
                <span>DM & ORDER VIA WHATSAPP</span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    onClose();
                    onBookVideoCall();
                  }}
                  className="bg-transparent hover:bg-brand-sand text-brand-maroon font-serif text-xs py-3 px-2 rounded-xl border border-brand-maroon/30 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>BOOK VIDEO CALL</span>
                </button>
                
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-brand-sand/50 hover:bg-brand-sand text-brand-charcoal font-sans text-xs py-3 px-2 rounded-xl border border-brand-gold/10 transition-all flex items-center justify-center gap-1.5"
                >
                  <Heart className="w-3.5 h-3.5 text-brand-maroon fill-brand-maroon" />
                  <span>VISIT INSTAGRAM</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
