import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, ChevronLeft, ChevronRight, Crown, Layers, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { productService } from '../services/productService';
import { OCCASIONS } from '../data/sareeData';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1600',
    title: 'Elegance Redefined.',
    subtitle: 'The Varanasi Heritage Collection',
    description: 'Immerse yourself in authentic 24-karat gold zari weaves, handcrafted over six months in our private Varanasi ateliers.'
  },
  {
    image: 'https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?q=80&w=1600',
    title: 'Royal Heritage.',
    subtitle: 'Kanjivaram Handloom Masterpieces',
    description: 'Mulberry silk threads woven with signature temple borders. Crafted for brides who cherish royal heritage.'
  },
  {
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1600',
    title: 'Ethereal Organza.',
    subtitle: 'Pastel Hand-Painted Couture',
    description: 'Delicate Italian organza detailed with hand-painted floral art and scalloped pearl edges.'
  }
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [productsList, setProductsList] = useState([]);
  const navigate = useNavigate();

  // Subscribe/Fetch products from Firestore
  useEffect(() => {
    productService.getProducts().then(setProductsList);
  }, []);

  // Auto Hero Slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length);
  };

  // Category list icons mapper
  const getCategoryIcon = (id) => {
    switch (id) {
      case 'silk': return <Crown className="w-6 h-6 text-primary" />;
      case 'wedding': return <Heart className="w-6 h-6 text-primary" />;
      case 'designer': return <Sparkles className="w-6 h-6 text-primary" />;
      default: return <Layers className="w-6 h-6 text-primary" />;
    }
  };

  // Carousel slider calculations
  const featuredProducts = productsList.length > 0 ? productsList.slice(0, 5) : [];
  const maxIdx = Math.max(1, featuredProducts.length - 2);
  const nextCarousel = () => {
    setCarouselIndex(prev => (prev + 1) % maxIdx);
  };
  const prevCarousel = () => {
    setCarouselIndex(prev => (prev - 1 + maxIdx) % maxIdx);
  };

  return (
    <div className="bg-white">
      
      {/* 1. Hero Section Slider */}
      <section className="relative h-screen w-full overflow-hidden bg-black">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 h-full w-full"
          >
            {/* Cinematic Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent z-10"></div>
            <img 
              src={HERO_SLIDES[currentSlide].image} 
              alt="Luxury saree showcase" 
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Hero Content */}
        <div className="absolute inset-0 z-20 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-xl text-white space-y-6">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xs uppercase tracking-widest text-primary font-bold block"
              >
                {HERO_SLIDES[currentSlide].subtitle}
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="font-serif-luxury text-5xl sm:text-7xl font-extrabold leading-tight tracking-wider"
              >
                {HERO_SLIDES[currentSlide].title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-sm text-textSec leading-relaxed"
              >
                {HERO_SLIDES[currentSlide].description}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap gap-4 pt-4"
              >
                <Link 
                  to="/shop" 
                  className="px-8 py-3.5 bg-primary hover:bg-accent text-white rounded-full text-xs font-bold uppercase tracking-widest flex items-center space-x-2 transition-all duration-300 btn-premium-hover shadow-lg shadow-primary/20"
                >
                  <span>Shop Collection</span>
                  <ArrowRight size={14} />
                </Link>
                <Link 
                  to="/about" 
                  className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest transition-colors duration-300"
                >
                  Explore Story
                </Link>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Slide navigation controls */}
        <button 
          onClick={handlePrevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white border border-white/10 transition-colors hidden sm:block focus:outline-none"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={handleNextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white border border-white/10 transition-colors hidden sm:block focus:outline-none"
        >
          <ChevronRight size={20} />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-12 h-1 transition-all rounded-full ${currentSlide === idx ? 'bg-primary' : 'bg-white/30'}`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. Premium Category Circle list */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs uppercase tracking-widest text-primary font-bold">Curated Yarns</span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-textMain uppercase tracking-wider">Browse Categories</h2>
          <div className="w-12 h-0.5 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {[
            { id: 'silk', name: 'Royal Silks', desc: 'Handwoven classics' },
            { id: 'wedding', name: 'Heritage Bridal', desc: 'Auspicious weaves' },
            { id: 'designer', name: 'Couture Sarees', desc: 'Artistic details' },
            { id: 'lehengas', name: 'Royal Lehengas', desc: 'Exquisite twirls' }
          ].map((cat) => (
            <motion.div
              key={cat.id}
              whileHover={{ scale: 1.03 }}
              onClick={() => navigate(`/shop?category=${cat.id}`)}
              className="flex flex-col items-center text-center cursor-pointer p-6 bg-cardBg rounded-2xl border border-borderLight hover:shadow-luxury transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-4 transition-all group-hover:bg-primary group-hover:text-white">
                {getCategoryIcon(cat.id)}
              </div>
              <h3 className="font-serif-luxury font-bold text-base text-textMain">{cat.name}</h3>
              <p className="text-xs text-textSec mt-1">{cat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Pinterest-Style Occasion grid */}
      <section className="py-20 bg-cardBg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="space-y-3 text-left">
              <span className="text-xs uppercase tracking-widest text-primary font-bold">Bridal Edits</span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-textMain uppercase tracking-wider">Occasion Catalog</h2>
              <div className="w-12 h-0.5 bg-primary"></div>
            </div>
            <Link to="/shop" className="text-xs font-bold uppercase tracking-widest text-primary hover:text-textMain mt-4 md:mt-0 flex items-center space-x-1">
              <span>View All Outfits</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Masonry Pinterest Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {OCCASIONS.map((occ, idx) => (
              <motion.div
                key={occ.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => navigate(`/shop?occasion=${occ.id}`)}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer aspect-[4/3] ${
                  idx === 0 || idx === 3 ? 'sm:col-span-2 lg:col-span-1 aspect-[3/4]' : ''
                }`}
              >
                <img 
                  src={occ.image} 
                  alt={occ.name} 
                  className="w-full h-full object-cover" 
                />
                {/* Elegant overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex flex-col justify-end p-6">
                  <span className="text-xs text-white/70 uppercase tracking-widest mb-1 font-medium">Explore Outfits</span>
                  <h3 className="font-serif-luxury text-xl font-bold text-white uppercase tracking-wider mb-3">{occ.name}</h3>
                  <button className="w-fit px-4 py-2 border border-white/30 text-[10px] text-white tracking-widest uppercase font-bold rounded-full group-hover:bg-white group-hover:text-black transition-colors duration-300">
                    Discover Collection →
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. New Arrivals Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs uppercase tracking-widest text-primary font-bold">Just In</span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-textMain uppercase tracking-wider">The New Arrivals</h2>
          <div className="w-12 h-0.5 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {productsList.slice(0, 4).map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onQuickView={(p) => setQuickViewProduct(p)} 
            />
          ))}
        </div>
      </section>

      {/* 5. Featured Luxury Carousel */}
      <section className="py-20 bg-textMain text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div className="space-y-3 text-left">
              <span className="text-xs uppercase tracking-widest text-primary font-bold">Limited Run</span>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold uppercase tracking-wider">Couture Spotlight</h2>
            </div>
            <div className="flex space-x-3">
              <button 
                onClick={prevCarousel}
                className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-full border border-white/10 transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft size={16} />
              </button>
              <button 
                onClick={nextCarousel}
                className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-full border border-white/10 transition-colors"
                aria-label="Next"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Carousel Frame */}
          <div className="relative">
            <motion.div 
              animate={{ x: `-${carouselIndex * 33.33}%` }}
              transition={{ type: 'spring', damping: 25, stiffness: 80 }}
              className="flex space-x-6 w-full"
            >
              {featuredProducts.map((product) => (
                <div key={product.id} className="min-w-[75vw] sm:min-w-[45vw] lg:min-w-[30vw] bg-white/5 rounded-2xl border border-white/5 overflow-hidden flex flex-col justify-between p-5 space-y-4">
                  <div className="aspect-[3/4] overflow-hidden rounded-xl bg-white/5 relative">
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-primary text-white text-[9px] font-bold tracking-wider rounded-full">Spotlight</span>
                  </div>
                  <div>
                    <h3 className="font-serif-luxury font-bold text-base line-clamp-1">{product.name}</h3>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10">
                      <span className="font-bold text-sm text-primary">
                        {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(product.price)}
                      </span>
                      <Link to={`/product/${product.id}`} className="text-[10px] uppercase font-bold tracking-wider text-white hover:text-primary transition-colors">
                        View Details →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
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

export default Home;
