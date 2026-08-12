import React from 'react';
import { Sparkles, Heart, Crown, Shield } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-24 min-h-screen bg-white">
      
      {/* Editorial Banner */}
      <section className="relative h-[60vh] bg-black overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1600" 
          alt="Weaver hands close-up" 
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />
        <div className="relative max-w-4xl mx-auto px-4 text-center text-white z-20 space-y-4">
          <span className="text-xs uppercase tracking-widest text-primary font-bold">GG Couture Atelier</span>
          <h1 className="font-serif-luxury text-4xl sm:text-6xl font-bold uppercase tracking-wider">Our Heritage Story</h1>
          <div className="w-12 h-0.5 bg-primary mx-auto mt-2"></div>
        </div>
      </section>

      {/* Narrative grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-widest text-primary font-bold">The loom secrets</span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-textMain uppercase tracking-wide leading-tight">Handwoven Traditions for the Modern Muse</h2>
            <p className="text-sm text-textSec leading-relaxed">
              Founded in Varanasi and expanded through creative hubs in Mumbai and London, GG Fashion stands as a testament to the timeless heritage of South Asian weaves. We do not manufacture; we create. Every single thread, bead, and embroidery sequin is placed with intention by artisans whose families have practiced handloom weaving for generations.
            </p>
            <p className="text-sm text-textSec leading-relaxed">
              Our designs bridge the gap between structural contemporary luxury and the sacred traditions of Kanjivaram and Banarasi silks. When you purchase a garment from GG Fashion, you are not merely buying clothing; you are commissioning a piece of art that will be handed down as an heirloom.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden aspect-[3/4]">
              <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600" alt="Saree close-up detail" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[3/4] pt-8">
              <img src="https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?q=80&w=600" alt="Bridal portrait details" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Core values block */}
      <section className="bg-cardBg py-20 border-t border-b border-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-3 mb-16">
            <span className="text-xs uppercase tracking-widest text-primary font-bold">Our Pillars</span>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold uppercase tracking-wider text-textMain">The Atelier Codes</h2>
            <div className="w-12 h-0.5 bg-primary mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4 p-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-2">
                <Crown size={20} />
              </div>
              <h3 className="font-serif-luxury font-bold text-base text-textMain">Pure Materials</h3>
              <p className="text-xs text-textSec leading-relaxed">We source certified 100% pure mulberry silks, authentic Katan silk, and 24-karat gold zari thread exclusively.</p>
            </div>
            <div className="space-y-4 p-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-2">
                <Sparkles size={20} />
              </div>
              <h3 className="font-serif-luxury font-bold text-base text-textMain">Artisan Sourcing</h3>
              <p className="text-xs text-textSec leading-relaxed">Direct profit splits with our master weavers in Varanasi and Kanchipuram, ensuring ethical livelihood logs.</p>
            </div>
            <div className="space-y-4 p-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-2">
                <Heart size={20} />
              </div>
              <h3 className="font-serif-luxury font-bold text-base text-textMain">Custom Sizing</h3>
              <p className="text-xs text-textSec leading-relaxed">Complimentary made-to-measure tailoring and bespoke styling sessions with master tailors.</p>
            </div>
            <div className="space-y-4 p-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-2">
                <Shield size={20} />
              </div>
              <h3 className="font-serif-luxury font-bold text-base text-textMain">Fully Insured</h3>
              <p className="text-xs text-textSec leading-relaxed">Every package is shipped in temperature-regulated containers with comprehensive transit insurance.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
