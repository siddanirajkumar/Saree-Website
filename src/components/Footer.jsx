import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, ArrowUp } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      toast.success('Thank you for subscribing to our luxury updates catalog.');
      setNewsletterEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-textMain text-white pt-20 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <span className="font-serif-luxury text-3xl font-extrabold tracking-widest text-primary uppercase">
              GG FASHION
            </span>
            <p className="text-sm text-textSec leading-relaxed max-w-sm">
              Crafting premium luxury sarees, heritage bridal lehengas, and editorial gowns that redefine elegance. Inspired by Indian handlooms and modern couture.
            </p>
            <div className="flex space-x-4">
              {/* Instagram inline SVG */}
              <a href="#" className="p-2 bg-white/5 hover:bg-primary transition-colors rounded-full hover:scale-110 duration-300" aria-label="Instagram">
                <svg className="w-[18px] h-[18px] text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              {/* Facebook inline SVG */}
              <a href="#" className="p-2 bg-white/5 hover:bg-primary transition-colors rounded-full hover:scale-110 duration-300" aria-label="Facebook">
                <svg className="w-[18px] h-[18px] text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-primary transition-colors rounded-full hover:scale-110 duration-300" aria-label="Pinterest">
                <Send size={18} />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-primary transition-colors rounded-full hover:scale-110 duration-300" aria-label="WhatsApp Support">
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Collections links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">Collections</h4>
            <ul className="space-y-3 text-sm text-textSec">
              <li><Link to="/shop?category=silk" className="hover:text-white transition-colors">Royal Banarasi Silk</Link></li>
              <li><Link to="/shop?category=wedding" className="hover:text-white transition-colors">Heritage Kanjivaram</Link></li>
              <li><Link to="/shop?category=designer" className="hover:text-white transition-colors">Designer Organza</Link></li>
              <li><Link to="/shop?category=lehengas" className="hover:text-white transition-colors">Bridal Lehengas</Link></li>
              <li><Link to="/shop?category=gowns" className="hover:text-white transition-colors">Couture Saree Gowns</Link></li>
            </ul>
          </div>

          {/* Customer Service links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">Customer Service</h4>
            <ul className="space-y-3 text-sm text-textSec">
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Atelier</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ & Sizing Guide</Link></li>
              <li><Link to="/profile" className="hover:text-white transition-colors">Track Orders</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Newsletter signup */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">The Atelier Letter</h4>
            <p className="text-xs text-textSec leading-relaxed">
              Subscribe to receive exclusive access to couture previews, runway updates, and private sales.
            </p>
            <form onSubmit={handleSubscribe} className="flex relative">
              <input
                type="email"
                required
                placeholder="YOUR EMAIL"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-full px-5 py-3 text-xs tracking-wider placeholder-white/30 text-white focus:outline-none focus:border-primary transition-colors"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-4 bg-primary text-white hover:bg-accent rounded-full transition-colors flex items-center justify-center"
                aria-label="Subscribe"
              >
                <Send size={14} />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-textSec">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <MapPin size={12} className="text-primary" />
            <span>Grand Ateliers in Mumbai, Delhi, & London</span>
          </div>

          <p className="mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} GG FASHION LTD. ALL RIGHTS RESERVED.
          </p>

          {/* Payments Icon Grid */}
          <div className="flex space-x-4 items-center">
            <span className="text-[10px] uppercase tracking-wider font-semibold">Secure Checkout</span>
            <div className="flex space-x-2">
              <div className="px-2 py-1 bg-white/5 border border-white/15 rounded text-[10px] font-bold text-white tracking-widest">VISA</div>
              <div className="px-2 py-1 bg-white/5 border border-white/15 rounded text-[10px] font-bold text-white tracking-widest">MC</div>
              <div className="px-2 py-1 bg-white/5 border border-white/15 rounded text-[10px] font-bold text-white tracking-widest">AMEX</div>
              <div className="px-2 py-1 bg-white/5 border border-white/15 rounded text-[10px] font-bold text-white tracking-widest">UPI</div>
            </div>
          </div>
        </div>

        {/* Back to top button */}
        <div className="flex justify-center mt-8">
          <button 
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-[10px] tracking-widest uppercase hover:text-primary transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp size={12} className="animate-bounce" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
