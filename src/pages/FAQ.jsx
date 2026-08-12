import React, { useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ_ITEMS = [
  {
    question: "How do I provide measurements for a custom stitched blouse?",
    answer: "When purchasing a saree, select the 'Custom Made-To-Measure Blouse' size option. Once your order booking is confirmed, our atelier team will email you a measurements guide and a link to submit your shoulder, bust, sleeve length, and neck depth specifications. You can also send them via our concierge WhatsApp line."
  },
  {
    question: "Are your silk sarees certified for authentic zari threads?",
    answer: "Yes, every Banarasi Silk and Kanjivaram Saree is woven with certified pure mulberry silk and comes with an authenticity seal. Our premium collections utilize 24-karat gold-plated silver thread coils for traditional borders."
  },
  {
    question: "Do you ship worldwide, and is transit insured?",
    answer: "We ship internationally to over 150 countries. Every single order is packed in custom velvet cases and fully insured against theft, loss, or transit damages, requiring a signature upon hand-delivery."
  },
  {
    question: "What is your return policy for designer lehengas and gowns?",
    answer: "Unstitched sarees can be returned within 7 days of delivery for a full refund or store swap. However, custom-stitched blouses, custom lehengas, and made-to-measure gowns are final sales due to their individualized sizing."
  },
  {
    question: "How should I store and care for my heirloom saree?",
    answer: "Luxury silks should only be dry cleaned. Store them wrapped in a clean, soft muslin cloth in a dry, ventilated closet. We recommend refolding them every 3 months to prevent thread strain along crease lines."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="pt-24 min-h-screen bg-white">
      
      {/* Banner */}
      <section className="bg-cardBg border-b border-borderLight py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-primary font-bold">Atelier Assistance</span>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-textMain tracking-wide uppercase">Frequently Asked Questions</h1>
          <p className="text-sm text-textSec max-w-xl mx-auto">
            Find details on our weaving processes, custom tailoring options, and secure delivery logistics.
          </p>
        </div>
      </section>

      {/* Accordions */}
      <section className="max-w-3xl mx-auto px-4 py-20">
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="bg-cardBg border border-borderLight rounded-2xl overflow-hidden transition-all duration-300 hover:border-black/20"
              >
                <button
                  onClick={() => toggleItem(idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-textMain font-serif-luxury font-bold text-base sm:text-lg focus:outline-none"
                >
                  <span className="pr-4">{item.question}</span>
                  <ChevronDown className={`transform transition-transform duration-300 text-primary flex-shrink-0 ${
                    isOpen ? 'rotate-180' : ''
                  }`} size={18} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 pb-5 pt-1 text-sm text-textSec border-t border-borderLight/30 leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};

export default FAQ;
