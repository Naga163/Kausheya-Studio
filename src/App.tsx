import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Instagram, ShoppingBag, PhoneCall, Globe, ShieldCheck, 
  Sparkles, CheckCircle2, ChevronRight, Menu, X, Star, 
  ArrowUpRight, Heart, Award, ArrowRight, Truck, Info 
} from "lucide-react";
import { BRAND_INFO, SAREES, COLLECTIONS, TESTIMONIALS } from "./data";
import { Saree } from "./types";
import CollectionModal from "./components/CollectionModal";
import VideoCallScheduler from "./components/VideoCallScheduler";
import AIShowcase from "./components/AIShowcase";

export default function App() {
  const [selectedSaree, setSelectedSaree] = useState<Saree | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentHeroIdx, setCurrentHeroIdx] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  // Hero slideshow images (derived from premium curated saree visuals)
  const heroImages = [
    {
      url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1600&auto=format&fit=crop",
      title: "Handpicked Heritage",
      subtitle: "EXQUISITE ARTISAN CREATIONS",
      desc: "Immerse yourself in pure silk, intricate zari borders, and standard-setting weavers' masterpieces."
    },
    {
      url: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1600&auto=format&fit=crop",
      title: "120 Count Mulcotton",
      subtitle: "THE BREATH OF AIR WEAVE",
      desc: "Featherlight, summer-perfect, premium-cotton drapes handcrafted specifically for sophisticated comfort."
    },
    {
      url: "https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=1600&auto=format&fit=crop",
      title: "Onam Festival Specials",
      subtitle: "GOLD & IVORY SYMPHONY",
      desc: "Dazzling contrast borders, pristine threads, and classic heritage layouts designed to turn heads."
    }
  ];

  // Auto-slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroIdx((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Sticky header background transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filtered sarees list
  const filteredSarees = categoryFilter === "All"
    ? SAREES
    : SAREES.filter(s => s.category === categoryFilter);

  const triggerVideoCallScroll = () => {
    const element = document.getElementById("video-shopping");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileMenuOpen(false);
  };

  const triggerCatalogScroll = () => {
    const element = document.getElementById("catalog");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileMenuOpen(false);
  };

  const triggerSmartTechScroll = () => {
    const element = document.getElementById("smart-tech");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-brand-cream text-brand-charcoal font-sans antialiased selection:bg-brand-maroon selection:text-white">
      
      {/* ----------------- STICKY NAVIGATION HEADER ----------------- */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled 
            ? "glass py-3 shadow-lg border-b border-brand-gold/20" 
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Logo / Brand */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-full bg-brand-maroon flex items-center justify-center border border-brand-gold shadow-md transition-transform duration-500 group-hover:rotate-12">
              <span className="font-serif font-bold text-lg text-brand-gold">K</span>
            </div>
            <div>
              <span className="font-serif font-semibold text-lg md:text-xl text-brand-maroon tracking-wider block">
                KAUSHEYA
              </span>
              <span className="text-[9px] uppercase tracking-[0.35em] text-brand-gold block font-serif">
                Studio
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-serif uppercase tracking-widest text-brand-maroon font-medium">
            <button onClick={triggerCatalogScroll} className="hover:text-brand-gold transition-colors cursor-pointer">Collections</button>
            <button onClick={triggerVideoCallScroll} className="hover:text-brand-gold transition-colors cursor-pointer flex items-center gap-1">
              <span>Video Shopping</span>
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gold animate-ping" />
            </button>
            <button onClick={triggerSmartTechScroll} className="hover:text-brand-gold transition-colors cursor-pointer">Smart AI</button>
            <a href="#why-choose" className="hover:text-brand-gold transition-colors">About Us</a>
            <a href="#contact" className="hover:text-brand-gold transition-colors">Contact</a>
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button 
              onClick={triggerVideoCallScroll}
              className="bg-transparent hover:bg-brand-sand text-brand-maroon border border-brand-maroon/30 text-xs font-serif px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Book Video Call</span>
            </button>
            
            <a 
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-brand-maroon hover:bg-brand-maroon-dark text-brand-gold-light hover:text-white border border-brand-gold/30 text-xs font-serif px-5 py-2.5 rounded-xl transition-all shadow flex items-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>WhatsApp Order</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-brand-maroon hover:bg-brand-sand transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[70px] left-0 right-0 z-30 bg-brand-cream border-b border-brand-gold/20 shadow-xl overflow-hidden lg:hidden flex flex-col px-6 py-6 space-y-4"
          >
            <button onClick={triggerCatalogScroll} className="text-left font-serif text-sm uppercase tracking-wider text-brand-maroon py-2 border-b border-brand-gold/10">
              Browse Collections
            </button>
            <button onClick={triggerVideoCallScroll} className="text-left font-serif text-sm uppercase tracking-wider text-brand-maroon py-2 border-b border-brand-gold/10 flex items-center justify-between">
              <span>Video Call Shopping</span>
              <span className="bg-brand-gold/20 text-brand-maroon text-[9px] px-2 py-0.5 rounded-full font-sans uppercase">5+ sarees</span>
            </button>
            <button onClick={triggerSmartTechScroll} className="text-left font-serif text-sm uppercase tracking-wider text-brand-maroon py-2 border-b border-brand-gold/10">
              Smart AI Experience
            </button>
            <a href="#why-choose" onClick={() => setMobileMenuOpen(false)} className="font-serif text-sm uppercase tracking-wider text-brand-maroon py-2 border-b border-brand-gold/10">
              Our Safety Policies
            </a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="font-serif text-sm uppercase tracking-wider text-brand-maroon py-2">
              Contact & Socials
            </a>
            
            <div className="grid grid-cols-2 gap-3 pt-4">
              <button 
                onClick={triggerVideoCallScroll}
                className="w-full bg-brand-sand text-brand-maroon text-xs font-serif py-3 rounded-xl border border-brand-maroon/20 flex items-center justify-center gap-1.5"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Book Slot</span>
              </button>
              <a 
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-brand-maroon text-brand-gold-light text-xs font-serif py-3 rounded-xl border border-brand-gold/20 flex items-center justify-center gap-1.5"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* ----------------- 1. HERO SLIDESHOW SECTION ----------------- */}
      <section className="relative h-[85vh] md:h-screen w-full bg-brand-cream overflow-hidden lg:grid lg:grid-cols-12">
        
        {/* Left Editorial Panel (Visible only on Desktop lg+) */}
        <div className="hidden lg:flex lg:col-span-7 flex-col justify-center px-12 xl:px-24 py-16 space-y-8 relative border-r border-brand-maroon/10 bg-brand-cream h-full">
          {/* Subtle decorative framing */}
          <div className="absolute inset-8 border border-brand-maroon/5 pointer-events-none rounded-xl" />

          <div className="max-w-xl space-y-6 relative z-10">
            {/* Premium Sub-Label */}
            <span className="text-[11px] uppercase tracking-[0.4em] text-brand-gold font-sans font-bold block italic">
              {heroImages[currentHeroIdx].subtitle}
            </span>

            {/* Tagline */}
            <div className="space-y-3">
              <h1 className="font-serif text-5xl xl:text-6xl text-brand-maroon font-light leading-[1.1] tracking-tight">
                Kausheya <span className="font-serif italic font-normal text-brand-gold block">Studio</span>
              </h1>
              <h2 className="font-serif text-2xl text-brand-maroon font-medium italic">
                &ldquo;Handpicked Sarees Crafted for Elegance&rdquo;
              </h2>
            </div>

            {/* Dynamic Description */}
            <p className="text-brand-charcoal/80 text-sm md:text-base leading-relaxed font-sans font-light italic">
              {heroImages[currentHeroIdx].desc}
            </p>

            {/* Premium CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={triggerVideoCallScroll}
                className="bg-brand-maroon hover:bg-brand-maroon-dark text-brand-gold-light hover:text-white font-serif text-xs uppercase tracking-widest px-8 py-4 border border-brand-gold/30 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span className="w-4 h-4 bg-white/20 rounded-full flex items-center justify-center">📹</span>
                <span>Book Video Call</span>
              </button>

              <a 
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="border border-brand-maroon text-brand-maroon hover:bg-brand-maroon/5 font-serif text-xs uppercase tracking-widest px-8 py-4 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-brand-gold" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>

            {/* Short Editorial policies grid */}
            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-brand-maroon/10 pt-8">
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold font-sans text-brand-gold mb-1">Personalized Shopping</h4>
                <p className="text-[11px] text-brand-charcoal/65 font-sans leading-relaxed">Exclusive 1-on-1 video call slots for a curated showroom experience from home.</p>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold font-sans text-brand-gold mb-1">Worldwide Presence</h4>
                <p className="text-[11px] text-brand-charcoal/65 font-sans leading-relaxed">Seamless delivery across 45+ countries with real-time order tracking.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Slideshow Panel (Takes full screen on mobile, col-span-5 on Desktop) */}
        <div className="relative col-span-12 lg:col-span-5 h-full w-full bg-brand-charcoal overflow-hidden flex items-center">
          
          {/* Carousel slide items */}
          {heroImages.map((img, idx) => (
            <div 
              key={idx}
              className={`absolute inset-0 transition-all duration-1000 ${
                idx === currentHeroIdx ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
              }`}
            >
              {/* Curated Saree Background Image */}
              <img 
                src={img.url} 
                alt={img.title} 
                className="absolute inset-0 w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              {/* Elegant overlay textures: deep rich maroon vignette gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal/95 via-brand-charcoal/40 to-brand-charcoal/80 lg:hidden" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-brand-charcoal/20" />
              {/* Editorial dual border motif */}
              <div className="absolute inset-6 md:inset-10 border border-white/20 z-10 pointer-events-none" />
            </div>
          ))}

          {/* Slogan Overlay Content for Mobile only (rendered over full-screen slide) */}
          <div className="absolute inset-0 z-20 flex items-center lg:hidden px-6 md:px-12">
            <div className="max-w-xl space-y-6">
              
              {/* Premium Sub-Label */}
              <div className="flex items-center gap-2">
                <span className="h-[1px] w-8 bg-brand-gold" />
                <span className="font-serif text-brand-gold-light uppercase tracking-[0.3em] text-[10px] font-semibold">
                  {heroImages[currentHeroIdx].subtitle}
                </span>
              </div>

              {/* Tagline */}
              <div className="space-y-2">
                <h1 className="font-serif text-4xl sm:text-6xl text-white font-bold leading-none tracking-tight">
                  Kausheya <span className="text-brand-gold block font-normal italic">Studio</span>
                </h1>
                <p className="font-serif text-lg sm:text-xl text-brand-gold-light italic">
                  &ldquo;Handpicked Sarees Crafted for Elegance&rdquo;
                </p>
              </div>

              {/* Dynamic Description */}
              <p className="text-white/80 text-xs sm:text-sm leading-relaxed max-w-lg font-sans">
                {heroImages[currentHeroIdx].desc}
              </p>

              {/* Premium CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button 
                  onClick={triggerVideoCallScroll}
                  className="bg-brand-maroon hover:bg-brand-maroon-dark text-brand-gold-light hover:text-white font-serif py-3.5 px-6 rounded-xl border border-brand-gold/30 shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer group text-xs uppercase tracking-wider"
                >
                  <span className="w-3.5 h-3.5 bg-white/20 rounded-full flex items-center justify-center">📹</span>
                  <span>Book Video Call</span>
                </button>

                <a 
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white/10 hover:bg-white/20 text-white font-serif py-3.5 px-6 rounded-xl border border-white/20 backdrop-blur-md transition-all flex items-center justify-center gap-2 cursor-pointer text-xs uppercase tracking-wider"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-brand-gold" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>

            </div>
          </div>

          {/* Bottom editorial title tag (shows on right column slide) */}
          <div className="absolute bottom-12 left-12 right-12 z-20 text-white hidden lg:block">
            <div className="flex items-end justify-between">
              <div>
                <h3 className="text-3xl font-light italic text-brand-gold-light">The Mulcotton Edit</h3>
                <p className="text-[10px] uppercase tracking-[0.3em] opacity-80 mt-2 font-sans text-white">New Arrivals • Heritage Weaves</p>
              </div>
              <div className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center text-sm hover:border-white transition-colors cursor-pointer" onClick={triggerCatalogScroll}>
                →
              </div>
            </div>
          </div>

          {/* Dynamic Carousel Indicators */}
          <div className="absolute bottom-6 right-6 md:right-12 z-20 flex gap-2.5">
            {heroImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentHeroIdx(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentHeroIdx ? "w-6 bg-brand-gold" : "w-1.5 bg-white/40 hover:bg-white"
                }`}
              />
            ))}
          </div>

        </div>

      </section>

      {/* ----------------- STATS STRIP ----------------- */}
      <section className="bg-brand-maroon py-8 md:py-12 border-y border-brand-gold/25 relative overflow-hidden">
        {/* Motif background overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px] opacity-5" />
        
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center relative z-10">
          <div>
            <h3 className="font-serif text-3xl md:text-4xl text-brand-gold font-bold">{BRAND_INFO.stats.followers}</h3>
            <p className="text-[10px] uppercase tracking-widest text-brand-gold-light mt-1 font-sans">Instagram Community</p>
          </div>
          <div>
            <h3 className="font-serif text-3xl md:text-4xl text-brand-gold font-bold">{BRAND_INFO.stats.happyCustomers}</h3>
            <p className="text-[10px] uppercase tracking-widest text-brand-gold-light mt-1 font-sans">Loved Customers</p>
          </div>
          <div>
            <h3 className="font-serif text-3xl md:text-4xl text-brand-gold font-bold">120 Count</h3>
            <p className="text-[10px] uppercase tracking-widest text-brand-gold-light mt-1 font-sans">Premium Mulcotton</p>
          </div>
          <div>
            <h3 className="font-serif text-3xl md:text-4xl text-brand-gold font-bold">Worldwide</h3>
            <p className="text-[10px] uppercase tracking-widest text-brand-gold-light mt-1 font-sans">Insured Express Shipping</p>
          </div>
        </div>
      </section>


      {/* ----------------- 2. FEATURED COLLECTIONS SECTION ----------------- */}
      <section id="catalog" className="py-20 bg-brand-cream relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          {/* Section title */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-maroon/5 border border-brand-maroon/10 rounded-full text-brand-maroon text-xs tracking-widest uppercase font-serif mb-4">
              <Award className="w-3.5 h-3.5 text-brand-gold" /> Exquisite Catalogs
            </div>
            <h2 className="font-serif text-3xl md:text-5xl text-brand-maroon font-semibold tracking-tight mb-4">
              Handpicked Featured Weaves
            </h2>
            <p className="text-brand-charcoal/70 text-sm md:text-base">
              Browse our masterfully selected pure Mulcotton and exquisite silk sarees, sourced directly from certified heritage looms. Tap any model to view precise weaving counts, prices, and secure order details.
            </p>
          </div>

          {/* Collection Category Promo Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {COLLECTIONS.map((col) => (
              <div 
                key={col.id}
                onClick={() => {
                  setCategoryFilter(col.category);
                  const element = document.getElementById("catalog-grid");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
                className="group relative h-80 rounded-2xl overflow-hidden shadow-md cursor-pointer border border-brand-gold/15 bg-brand-charcoal"
              >
                <img 
                  src={col.image} 
                  alt={col.title} 
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Contrast overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/30 to-transparent" />
                
                {/* Card labels */}
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <span className="text-brand-gold text-[10px] tracking-[0.2em] font-serif uppercase block">
                    {col.subtitle}
                  </span>
                  <h3 className="font-serif text-lg font-bold group-hover:text-brand-gold transition-colors">
                    {col.title}
                  </h3>
                  <div className="flex items-center gap-1 text-[11px] text-white/70 group-hover:text-white transition-colors pt-2">
                    <span>{col.count}</span>
                    <ChevronRight className="w-3 h-3 text-brand-gold transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Category Filter Pills */}
          <div id="catalog-grid" className="flex flex-wrap justify-center items-center gap-2 mb-10 border-b border-brand-gold/10 pb-6">
            {["All", "Mulcotton", "Silk", "Onam Special", "New Arrivals"].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-5 py-2 rounded-full font-serif text-xs uppercase tracking-widest transition-all cursor-pointer ${
                  categoryFilter === cat
                    ? "bg-brand-maroon text-brand-gold-light border border-brand-gold/30 shadow"
                    : "bg-white hover:bg-brand-sand/40 text-brand-maroon/80 border border-brand-gold/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Interactive Saree Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredSarees.map((saree) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={saree.id}
                  onClick={() => setSelectedSaree(saree)}
                  className="group bg-white rounded-2xl border border-brand-gold/15 overflow-hidden shadow hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
                >
                  {/* Product visual container */}
                  <div className="relative aspect-[3/4] bg-brand-charcoal overflow-hidden">
                    <img 
                      src={saree.image} 
                      alt={saree.name} 
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/40 to-transparent opacity-60" />

                    {/* Left corner tag */}
                    {saree.tag && (
                      <span className="absolute top-4 left-4 bg-brand-maroon text-brand-gold-light font-serif text-[10px] tracking-widest uppercase px-3 py-1 rounded-full border border-brand-gold/20">
                        {saree.tag}
                      </span>
                    )}

                    {/* Saree Material watermark */}
                    <span className="absolute bottom-4 left-4 bg-black/40 text-white text-[10px] font-mono px-2.5 py-1 rounded backdrop-blur-sm tracking-wider uppercase">
                      {saree.material}
                    </span>

                    {/* Hover detail trigger block overlay */}
                    <div className="absolute inset-0 bg-brand-maroon/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-white/95 text-brand-maroon text-xs font-serif tracking-widest uppercase px-5 py-3 rounded-xl shadow-lg border border-brand-gold/25 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        Quick View Showcase
                      </span>
                    </div>
                  </div>

                  {/* Saree details footer */}
                  <div className="p-5 space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-brand-gold font-serif text-[10px] uppercase tracking-wider font-semibold">
                        <span>{saree.category}</span>
                        <span className="h-1 w-1 rounded-full bg-brand-gold" />
                        <span className="text-brand-charcoal/60 font-sans font-normal lowercase">{saree.threadCount || "premium weave"}</span>
                      </div>
                      <h3 className="font-serif text-base text-brand-maroon font-bold group-hover:text-brand-gold transition-colors leading-snug">
                        {saree.name}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-brand-gold/10">
                      {/* Price labels */}
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-serif font-bold text-brand-maroon">₹{saree.price}</span>
                        {saree.originalPrice && (
                          <span className="text-xs line-through text-brand-charcoal/40">₹{saree.originalPrice}</span>
                        )}
                      </div>
                      
                      {/* Order Button action indicator */}
                      <span className="text-[10px] font-serif uppercase tracking-wider text-brand-maroon font-bold flex items-center gap-1 group-hover:text-brand-gold transition-colors">
                        <span>Examine Weave</span>
                        <ChevronRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>


      {/* ----------------- 3. VIDEO SHOPPING EXPERIENCE ----------------- */}
      <VideoCallScheduler />


      {/* ----------------- 4. WHY CHOOSE KAUSHEYA STUDIO SECTION ----------------- */}
      <section id="why-choose" className="py-20 bg-brand-cream relative overflow-hidden">
        {/* Fine gold frame decor */}
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/15 to-transparent" />
        
        <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-maroon/5 border border-brand-maroon/10 rounded-full text-brand-maroon text-xs tracking-widest uppercase font-serif mb-4">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold" /> Our Signature
            </div>
            <h2 className="font-serif text-3xl md:text-5xl text-brand-maroon font-semibold tracking-tight mb-4">
              Why Discerning Women Trust Kausheya
            </h2>
            <p className="text-brand-charcoal/70 text-sm md:text-base">
              From our selective handloom curation to personalized, secure international dispatching, discover why thousands choose Kausheya Studio for high-end ethnic sarees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Card 1: Handpicked Collections */}
            <div className="bg-white p-6 rounded-2xl border border-brand-gold/15 shadow-sm space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-xl bg-brand-maroon/5 border border-brand-gold/25 flex items-center justify-center text-brand-maroon">
                <Sparkles className="w-6 h-6 text-brand-gold" />
              </div>
              <h3 className="font-serif text-lg font-bold text-brand-maroon">Handpicked Collections</h3>
              <p className="text-brand-charcoal/75 text-xs leading-relaxed">
                We do not source mass-manufactured sarees. Each piece is individually curated and assessed for flawless print alignment, fiber strength, and pristine loom quality.
              </p>
            </div>

            {/* Card 2: Worldwide Shipping */}
            <div className="bg-white p-6 rounded-2xl border border-brand-gold/15 shadow-sm space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-xl bg-brand-maroon/5 border border-brand-gold/25 flex items-center justify-center text-brand-maroon">
                <Globe className="w-6 h-6 text-brand-gold" />
              </div>
              <h3 className="font-serif text-lg font-bold text-brand-maroon">Worldwide Secure Shipping</h3>
              <p className="text-brand-charcoal/75 text-xs leading-relaxed">
                Whether you reside in Mumbai, the United Kingdom, Singapore, or the US, our parcels are fully insured and shipped via high-priority partners like DHL with tracking links.
              </p>
            </div>

            {/* Card 3: Premium Quality (120 count) */}
            <div className="bg-white p-6 rounded-2xl border border-brand-gold/15 shadow-sm space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-xl bg-brand-maroon/5 border border-brand-gold/25 flex items-center justify-center text-brand-maroon">
                <Award className="w-6 h-6 text-brand-gold" />
              </div>
              <h3 className="font-serif text-lg font-bold text-brand-maroon">120 Count Mulcotton Quality</h3>
              <p className="text-brand-charcoal/75 text-xs leading-relaxed">
                Experience elite softness. Our handloom mulcotton is crafted with supreme 120 count yarns, creating a featherlight drape that breathing feels like air.
              </p>
            </div>

            {/* Card 4: Personalized Service */}
            <div className="bg-white p-6 rounded-2xl border border-brand-gold/15 shadow-sm space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-xl bg-brand-maroon/5 border border-brand-gold/25 flex items-center justify-center text-brand-maroon">
                <Heart className="w-6 h-6 text-brand-gold" />
              </div>
              <h3 className="font-serif text-lg font-bold text-brand-maroon">Personalized Customer Care</h3>
              <p className="text-brand-charcoal/75 text-xs leading-relaxed">
                No robotic checkouts here. A real personal customer manager is assigned via WhatsApp to answer styling questions, coordinate custom blouse fabrics, and match drapes.
              </p>
            </div>

            {/* Card 5: Trust & Prepaid Policy */}
            <div className="bg-white p-6 rounded-2xl border border-brand-gold/15 shadow-sm space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-xl bg-brand-maroon/5 border border-brand-gold/25 flex items-center justify-center text-brand-maroon">
                <ShieldCheck className="w-6 h-6 text-brand-gold" />
              </div>
              <h3 className="font-serif text-lg font-bold text-brand-maroon">Trusted Security Rules</h3>
              <p className="text-brand-charcoal/75 text-xs leading-relaxed">
                Our secure prepaid ordering via trusted gateways ensures zero transaction failures. We maintain explicit shipping and unboxing policies to guarantee client satisfaction.
              </p>
            </div>

            {/* Card 6: 360° Mandatory Unboxing Notice */}
            <div className="bg-brand-maroon text-brand-gold-light p-6 rounded-2xl border border-brand-gold/30 shadow-md space-y-4 hover:-translate-y-1 transition-transform relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-xl pointer-events-none" />
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold">
                <Truck className="w-6 h-6 text-brand-gold-light" />
              </div>
              <h3 className="font-serif text-lg font-bold text-white group-hover:text-brand-gold transition-colors">360° Unboxing Mandatory</h3>
              <p className="text-brand-gold-light/90 text-xs leading-relaxed">
                For complete claim authenticity, a 360° uncut parcel opening video is strictly required for claims of damage or missing sarees. This standard policy ensures robust transparency.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ----------------- 5. AI-POWERED EXPERIENCE SECTION ----------------- */}
      <AIShowcase />


      {/* ----------------- 6. CUSTOMER TESTIMONIALS ----------------- */}
      <section className="py-20 bg-brand-charcoal text-white relative overflow-hidden">
        {/* Subtle royal background motifs */}
        <div className="absolute inset-0 bg-[radial-gradient(#580c1f_1px,transparent_1px)] [background-size:24px_24px] opacity-15" />
        
        <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-brand-gold-light text-xs tracking-widest uppercase font-serif mb-4">
              <Star className="w-3.5 h-3.5 text-brand-gold" /> Customer Voices
            </div>
            <h2 className="font-serif text-3xl md:text-5xl text-white font-semibold tracking-tight mb-4">
              Loved by 10,000+ Patrons Worldwide
            </h2>
            <p className="text-brand-gold-light/70 text-sm md:text-base">
              Read real reviews from our elite clientele who purchased handloom sarees via video calls and personalized Instagram coordination.
            </p>
          </div>

          {/* Testimonial grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t) => (
              <div 
                key={t.id}
                className="bg-brand-purple/20 border border-brand-gold/15 p-6 md:p-8 rounded-2xl space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Star Rating */}
                  <div className="flex items-center gap-1 text-brand-gold">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-brand-gold" />
                    ))}
                  </div>
                  
                  {/* Quote text */}
                  <p className="font-sans italic text-white/90 text-xs md:text-sm leading-relaxed">
                    &ldquo;{t.text}&rdquo;
                  </p>
                </div>

                {/* Customer Info */}
                <div className="flex items-center gap-3.5 pt-6 border-t border-brand-gold/10 mt-6">
                  <img 
                    src={t.avatar} 
                    alt={t.name} 
                    className="w-10 h-10 rounded-full object-cover border border-brand-gold/30"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-brand-gold">{t.name}</h4>
                    <p className="text-[10px] text-white/60 font-sans tracking-wide">
                      {t.location} <span className="mx-1">•</span> Verified Saree Buyer
                    </p>
                    <span className="inline-block bg-brand-gold/10 text-brand-gold text-[9px] font-mono px-2 py-0.5 rounded mt-1">
                      {t.sareePurchased}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ----------------- 7. CONTACT & SOCIALS FOOTER ----------------- */}
      <footer id="contact" className="bg-brand-charcoal text-white pt-20 pb-12 border-t border-brand-gold/20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-brand-gold/15">
            
            {/* Brand Intro Column */}
            <div className="lg:col-span-4 space-y-6">
              <a href="#" className="flex items-center gap-2.5 group">
                <div className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center border border-brand-maroon shadow">
                  <span className="font-serif font-bold text-lg text-brand-maroon">K</span>
                </div>
                <div>
                  <span className="font-serif font-semibold text-lg md:text-xl text-white tracking-wider block">
                    KAUSHEYA
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.35em] text-brand-gold-light block font-serif">
                    Studio
                  </span>
                </div>
              </a>

              <p className="text-white/70 text-xs leading-relaxed">
                Curators of handpicked premium Mulcotton and heirloom Silk sarees. Delivering luxury drapes directly from India's traditional handlooms to elegant wardrobes worldwide.
              </p>

              {/* Secure shopping notice badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="bg-white/5 border border-white/10 text-brand-gold text-[10px] px-2.5 py-1 rounded">No COD</span>
                <span className="bg-white/5 border border-white/10 text-brand-gold text-[10px] px-2.5 py-1 rounded">No Return Policy</span>
                <span className="bg-white/5 border border-white/10 text-brand-gold text-[10px] px-2.5 py-1 rounded">Quality Verified</span>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-brand-gold-light">
                Digital Showroom
              </h4>
              <ul className="space-y-2.5 text-xs text-white/75">
                <li><button onClick={triggerCatalogScroll} className="hover:text-brand-gold transition-colors text-left cursor-pointer">Browse Saree Catalogs</button></li>
                <li><button onClick={triggerVideoCallScroll} className="hover:text-brand-gold transition-colors text-left cursor-pointer">Schedule Curation Slot</button></li>
                <li><button onClick={triggerSmartTechScroll} className="hover:text-brand-gold transition-colors text-left cursor-pointer">Try AI Assistant</button></li>
                <li><a href="#why-choose" className="hover:text-brand-gold transition-colors">Our Safety Mandates</a></li>
              </ul>
            </div>

            {/* Direct Contact Column */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-brand-gold-light">
                Secure Ordering Line
              </h4>
              <p className="text-white/70 text-xs">
                To purchase, simply screenshot your favorite saree and message us. Our team replies instantly.
              </p>
              
              <div className="space-y-2.5 pt-2 text-xs text-white/80">
                <div className="flex items-center gap-2">
                  <span className="text-brand-gold font-serif">WhatsApp:</span>
                  <a href={BRAND_INFO.whatsappUrl} className="hover:underline text-brand-gold-light font-semibold font-mono">
                    +91 {BRAND_INFO.whatsapp}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-brand-gold font-serif">Instagram:</span>
                  <a href={BRAND_INFO.instagramUrl} target="_blank" rel="noreferrer" className="hover:underline font-semibold font-mono">
                    @{BRAND_INFO.instagram}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-brand-gold font-serif">Shipping:</span>
                  <span>Express Courier Worldwide ✈️</span>
                </div>
              </div>
            </div>

            {/* Action CTAs Column */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-brand-gold-light">
                Live Curation Hub
              </h4>
              
              <div className="space-y-2">
                <a 
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-brand-maroon hover:bg-brand-maroon-dark text-brand-gold-light hover:text-white text-xs font-serif py-3 px-4 rounded-xl border border-brand-gold/30 transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-brand-gold" />
                  <span>DM & ORDER VIA WHATSAPP</span>
                </a>

                <a 
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-white/5 hover:bg-white/10 text-white text-xs font-serif py-3 px-4 rounded-xl border border-white/15 transition-all flex items-center justify-center gap-2"
                >
                  <Instagram className="w-3.5 h-3.5 text-brand-gold" />
                  <span>FOLLOW US ON INSTAGRAM</span>
                </a>
              </div>
            </div>

          </div>

          {/* Sincere Footer copyright, address, and legal details */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-white/55 gap-4">
            <div>
              <p>© 2026 Kausheya Studio. All rights reserved.</p>
              <p className="mt-1">Crafted with pristine Indian handloom integrity.</p>
            </div>
            
            <div className="flex items-center gap-6">
              <a href="#why-choose" className="hover:text-brand-gold transition-colors">Safety Policy</a>
              <a href="#video-shopping" className="hover:text-brand-gold transition-colors">Video Call terms</a>
              <span>Prepaid orders only</span>
            </div>
          </div>

        </div>
      </footer>


      {/* ----------------- 8. DETAILED QUICK VIEW SCREEN DRAWER MODAL ----------------- */}
      <CollectionModal 
        saree={selectedSaree} 
        onClose={() => setSelectedSaree(null)} 
        onBookVideoCall={triggerVideoCallScroll}
      />


      {/* ----------------- 9. PERSISTENT CONTACT BUTTONS ----------------- */}
      
      {/* Floating pulsing WhatsApp bubble */}
      <a 
        href={BRAND_INFO.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-30 p-4 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center group border border-white/20 animate-bounce"
        title="Message us on WhatsApp"
      >
        <ShoppingBag className="w-6 h-6 transition-transform duration-300 group-hover:rotate-12" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border border-white" />
      </a>

      {/* Sticky Bottom Bar on Mobile Screens */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-brand-cream/95 backdrop-blur-md border-t border-brand-gold/25 px-4 py-3 z-30 grid grid-cols-2 gap-3 shadow-2xl">
        <button
          onClick={triggerVideoCallScroll}
          className="bg-brand-sand hover:bg-brand-sand text-brand-maroon font-serif text-[11px] tracking-wider py-3 rounded-xl border border-brand-maroon/20 font-bold flex items-center justify-center gap-1"
        >
          <PhoneCall className="w-3.5 h-3.5 text-brand-maroon" />
          <span>BOOK VIDEO CALL</span>
        </button>

        <a
          href={BRAND_INFO.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="bg-brand-maroon text-brand-gold-light text-[11px] tracking-wider py-3 rounded-xl border border-brand-gold/20 font-bold font-serif flex items-center justify-center gap-1.5"
        >
          <ShoppingBag className="w-3.5 h-3.5 text-brand-gold" />
          <span>WHATSAPP ORDER</span>
        </a>
      </div>

      {/* ----------------- 10. STICKY RIGHT SIDE SHOWROOM VISIT VERTICAL BADGE ----------------- */}
      <div className="fixed top-1/2 right-0 -translate-y-1/2 hidden lg:flex flex-col z-40">
        <button
          onClick={triggerVideoCallScroll}
          className="bg-brand-maroon hover:bg-brand-maroon-dark text-brand-gold-light hover:text-white px-3 py-8 text-[10px] uppercase tracking-[0.4em] font-sans font-bold border-l border-y border-brand-gold/30 shadow-2xl transition-all cursor-pointer select-none"
          style={{ writingMode: "vertical-rl" }}
        >
          Book Showroom Visit
        </button>
      </div>

    </div>
  );
}
