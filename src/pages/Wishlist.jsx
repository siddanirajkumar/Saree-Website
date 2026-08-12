import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { AnimatePresence } from 'framer-motion';

const Wishlist = () => {
  const wishlistItems = useSelector(state => state.wishlist.items);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  if (wishlistItems.length === 0) {
    return (
      <div className="pt-32 pb-20 min-h-[80vh] flex flex-col items-center justify-center bg-white space-y-6 text-center px-4">
        <div className="w-20 h-20 bg-cardBg rounded-full flex items-center justify-center text-textSec border border-borderLight mb-2">
          <Heart size={32} />
        </div>
        <div className="space-y-2">
          <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold uppercase tracking-wider text-textMain">Your Wishlist is Empty</h1>
          <p className="text-sm text-textSec max-w-sm mx-auto">Bookmark your favorite Banarasis, Kanjivarams, and lehengas while browsing our catalog.</p>
        </div>
        <Link 
          to="/shop" 
          className="px-8 py-3.5 bg-black hover:bg-primary text-white rounded-full text-xs font-bold uppercase tracking-widest transition-colors btn-premium-hover shadow-md"
        >
          Browse Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-textMain tracking-wide uppercase mb-10 text-left">Your Wishlist Selection</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlistItems.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onQuickView={(p) => setQuickViewProduct(p)} 
            />
          ))}
        </div>
      </section>

      {/* Quick View Modal State */}
      <AnimatePresence>
        {quickViewProduct && (
          <QuickViewModal 
            product={quickViewProduct} 
            onClose={() => setQuickViewProduct(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Wishlist;
