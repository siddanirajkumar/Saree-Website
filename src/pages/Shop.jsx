import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Grid, List, SlidersHorizontal, ChevronDown, Check, X, RefreshCcw } from 'lucide-react';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { motion, AnimatePresence } from 'framer-motion';

const FABRICS = ['Pure Katan Silk', 'Mulberry Silk', 'Italian Organza', 'Micro Velvet', 'Viscose Georgette', 'Satin Crepe'];
const COLORS = [
  { name: 'Red', hex: '#A31D1D' },
  { name: 'Emerald', hex: '#0B5345' },
  { name: 'Gold', hex: '#D4AF37' },
  { name: 'Pink', hex: '#FADBD8' },
  { name: 'Wine', hex: '#4A1525' },
  { name: 'Ivory', hex: '#FDFEFE' },
  { name: 'Teal', hex: '#005F53' }
];

const Shop = () => {
  const location = useLocation();

  // Parse URL search params
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category') || 'all';
  const initialOccasion = queryParams.get('occasion') || 'all';
  const initialSearch = queryParams.get('search') || '';

  // Products from Firestore
  const [productsList, setProductsList] = useState([]);

  // Filter States
  const [selectedCategories, setSelectedCategories] = useState(initialCategory === 'all' ? [] : [initialCategory]);
  const [occasion, setOccasion] = useState(initialOccasion);
  const [search, setSearch] = useState(initialSearch);
  const [selectedFabric, setSelectedFabric] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [maxPrice, setMaxPrice] = useState(400000);
  const [sortOption, setSortOption] = useState('newest');
  
  // UI States
  const [viewMode, setViewMode] = useState('grid'); // grid | list
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(8);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Subscribe to Firestore Products
  useEffect(() => {
    setIsLoading(true);
    const unsubscribe = productService.subscribeProducts((items) => {
      setProductsList(items);
      setIsLoading(false);
    });
    return () => unsubscribe && unsubscribe();
  }, []);

  // Sync state with URL params changes (e.g. mega-menu links)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryParam = params.get('category') || 'all';
    setSelectedCategories(categoryParam === 'all' ? [] : [categoryParam]);
    setOccasion(params.get('occasion') || 'all');
    setSearch(params.get('search') || '');
  }, [location.search]);

  // Reset all filters
  const handleResetFilters = () => {
    setSelectedCategories([]);
    setOccasion('all');
    setSearch('');
    setSelectedFabric('all');
    setSelectedColor('all');
    setMaxPrice(400000);
    setSortOption('newest');
  };

  const toggleCategorySelection = (cat) => {
    setSelectedCategories((prev) => {
      if (prev.includes(cat)) {
        return prev.filter((item) => item !== cat);
      }
      return [...prev, cat];
    });
  };

  // Filtered Products Calculation
  const filteredProducts = productsList.filter((product) => {
    // 1. Search Query
    if (search && !product.name.toLowerCase().includes(search.toLowerCase()) && !product.description.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    // 2. Categories
    if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
      return false;
    }
    // 3. Occasion
    if (occasion !== 'all' && product.features.occasion.toLowerCase().includes(occasion.toLowerCase()) === false) {
      return false;
    }
    // 4. Fabric
    if (selectedFabric !== 'all' && !product.features.fabric.toLowerCase().includes(selectedFabric.toLowerCase())) {
      return false;
    }
    // 5. Color
    if (selectedColor !== 'all' && !product.features.color.toLowerCase().includes(selectedColor.toLowerCase()) && !product.colorVariants.some(v => v.name.toLowerCase().includes(selectedColor.toLowerCase()))) {
      return false;
    }
    // 6. Price
    if (product.price > maxPrice) {
      return false;
    }
    return true;
  }).sort((a, b) => {
    // Sorting logic
    if (sortOption === 'price-low') return a.price - b.price;
    if (sortOption === 'price-high') return b.price - a.price;
    if (sortOption === 'popularity') return b.reviewsCount - a.reviewsCount;
    return b.rating - a.rating; // newest / default rating sort
  });

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="pt-24 min-h-screen bg-white">
      
      {/* Header Banner */}
      <section className="bg-cardBg border-b border-borderLight py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-primary font-bold">GG Couture Atelier</span>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-textMain tracking-wide uppercase">
            {selectedCategories.length === 1 ? `${selectedCategories[0]} Collection` : selectedCategories.length > 1 ? 'Selected Collections' : occasion !== 'all' ? `${occasion} Edits` : 'Complete Atelier'}
          </h1>
          <p className="text-sm text-textSec max-w-xl mx-auto">
            Discover a curated array of heirloom Banarasis, Kanjivarams, delicate organzas, and structural saree-gowns designed for refined styling.
          </p>
        </div>
      </section>

      {/* Main Listing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-4 lg:gap-10">
          
          {/* 1. Sidebar Filters (Desktop) */}
          <div className="hidden lg:block space-y-8 border-r border-borderLight pr-8">
            <div className="flex items-center justify-between border-b border-borderLight pb-4">
              <span className="font-bold uppercase tracking-wider text-sm flex items-center space-x-2">
                <SlidersHorizontal size={16} />
                <span>Refine Search</span>
              </span>
              <button 
                onClick={handleResetFilters}
                className="text-xs text-primary hover:text-textMain font-semibold flex items-center space-x-1"
              >
                <RefreshCcw size={10} />
                <span>Reset</span>
              </button>
            </div>

            {/* Category Filter */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-widest font-bold text-textMain">Collections</h4>
              <div className="space-y-2">
                <label className="flex items-center space-x-3 text-sm uppercase tracking-wider text-textSec hover:text-textMain cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedCategories.length === 0}
                    onChange={() => setSelectedCategories([])}
                    className="h-4 w-4 rounded border-borderLight text-primary focus:ring-primary"
                  />
                  <span className="font-semibold">All</span>
                </label>
                {['silk', 'wedding', 'designer', 'lehengas', 'gowns'].map((cat) => (
                  <label key={cat} className="flex items-center space-x-3 text-sm uppercase tracking-wider text-textSec hover:text-textMain cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => toggleCategorySelection(cat)}
                      className="h-4 w-4 rounded border-borderLight text-primary focus:ring-primary"
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-4">
              <div className="flex justify-between text-xs uppercase tracking-widest font-bold text-textMain">
                <span>Max Price</span>
                <span className="text-primary font-bold">
                  {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min={50000}
                max={400000}
                step={10000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-primary bg-borderLight h-1 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-textSec">
                <span>₹50K</span>
                <span>₹400K</span>
              </div>
            </div>

            {/* Fabric Filter */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-widest font-bold text-textMain">Fabric</h4>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedFabric('all')}
                  className={`px-3 py-1.5 border text-xs tracking-wider rounded-lg uppercase ${
                    selectedFabric === 'all' ? 'border-primary text-primary font-semibold bg-primary/5' : 'border-borderLight hover:border-black/30 text-textSec bg-white'
                  }`}
                >
                  All Fabrics
                </button>
                {FABRICS.map((fabric) => (
                  <button
                    key={fabric}
                    onClick={() => setSelectedFabric(fabric)}
                    className={`px-3 py-1.5 border text-xs tracking-wider rounded-lg uppercase ${
                      selectedFabric === fabric ? 'border-primary text-primary font-semibold bg-primary/5' : 'border-borderLight hover:border-black/30 text-textSec bg-white'
                    }`}
                  >
                    {fabric.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Filter */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-widest font-bold text-textMain">Color Palette</h4>
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => setSelectedColor('all')}
                  className={`w-7 h-7 rounded-full border flex items-center justify-center text-[10px] uppercase font-bold transition-all ${
                    selectedColor === 'all' ? 'ring-2 ring-primary border-white' : 'border-borderLight bg-white text-textSec'
                  }`}
                  title="All Colors"
                >
                  ALL
                </button>
                {COLORS.map((col) => (
                  <button
                    key={col.name}
                    onClick={() => setSelectedColor(col.name)}
                    className={`w-7 h-7 rounded-full border transition-all relative ${
                      selectedColor === col.name ? 'ring-2 ring-primary border-white scale-110' : 'border-black/10'
                    }`}
                    style={{ backgroundColor: col.hex }}
                    title={col.name}
                  >
                    {selectedColor === col.name && (
                      <Check size={12} className="absolute inset-0 m-auto text-white" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Products Listing Display */}
          <div className="lg:col-span-3 space-y-8">
            
            {/* Top Toolbar (Sort, View Mode Toggle, Count) */}
            <div className="flex flex-col sm:flex-row items-center justify-between bg-cardBg border border-borderLight rounded-xl p-4 gap-4">
              <div className="text-xs uppercase tracking-widest text-textSec">
                Showing <span className="font-bold text-textMain">{displayedProducts.length}</span> of <span className="font-bold text-textMain">{filteredProducts.length}</span> luxury designs
              </div>
              <div className="flex items-center space-x-6 w-full sm:w-auto justify-between sm:justify-end">
                {/* Mobile Filters Toggle */}
                <button 
                  onClick={() => setShowMobileFilters(true)}
                  className="lg:hidden flex items-center space-x-2 text-xs font-bold uppercase tracking-wider border border-borderLight rounded-lg px-3 py-1.5 hover:bg-black/5"
                >
                  <SlidersHorizontal size={14} />
                  <span>Filters</span>
                </button>

                {/* Sort Option */}
                <div className="flex items-center space-x-2">
                  <label htmlFor="sort" className="text-xs text-textSec uppercase tracking-widest">Sort By:</label>
                  <select 
                    id="sort"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="bg-transparent border border-borderLight text-xs tracking-wider font-semibold uppercase rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-primary"
                  >
                    <option value="newest">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="popularity">Popularity</option>
                  </select>
                </div>

                {/* Grid/List Mode Toggle */}
                <div className="hidden sm:flex items-center border border-borderLight rounded-lg overflow-hidden bg-white">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-black text-white' : 'hover:bg-black/5 text-textSec'}`}
                    aria-label="Grid View"
                  >
                    <Grid size={16} />
                  </button>
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-black text-white' : 'hover:bg-black/5 text-textSec'}`}
                    aria-label="List View"
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Search query highlight */}
            {search && (
              <div className="bg-primary/5 border border-primary/20 text-xs text-primary rounded-xl px-4 py-3 flex items-center justify-between">
                <span>Filtered by query: <strong className="uppercase">"{search}"</strong></span>
                <button onClick={() => setSearch('')} className="p-1 hover:text-black">
                  <X size={14} />
                </button>
              </div>
            )}

            {/* Dynamic Grid / Skeleton Layout */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="animate-pulse space-y-4 bg-cardBg border border-borderLight rounded-2xl p-4">
                    <div className="bg-gray-200 aspect-[3/4] rounded-xl w-full"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-5 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-6 bg-gray-200 rounded w-1/2 pt-2"></div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-cardBg rounded-2xl border border-borderLight border-dashed space-y-4">
                <p className="text-textSec text-sm">No luxury garments match your selected refinement criteria.</p>
                <button 
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-primary transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={(p) => setQuickViewProduct(p)}
                  />
                ))}
              </div>
            ) : (
              // List View Render
              <div className="space-y-6">
                {displayedProducts.map((product) => (
                  <motion.div 
                    key={product.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col sm:flex-row bg-cardBg border border-borderLight rounded-2xl overflow-hidden hover:shadow-luxury transition-all duration-300 p-5 gap-6"
                  >
                    <div className="w-full sm:w-44 aspect-[3/4] rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                      <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1 space-y-4">
                      <div>
                        <span className="text-xs uppercase tracking-widest text-primary font-bold">{product.category}</span>
                        <h3 className="font-serif-luxury font-bold text-lg sm:text-xl text-textMain mt-1">{product.name}</h3>
                        <p className="text-xs text-textSec line-clamp-2 mt-2 leading-relaxed">{product.description}</p>
                      </div>
                      <div className="flex items-center space-x-4 pt-2 border-t border-borderLight justify-between">
                        <div className="font-serif-luxury font-bold text-lg text-textMain">
                          {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(product.price)}
                        </div>
                        <Link 
                          to={`/product/${product.id}`}
                          className="px-6 py-2 bg-black text-white hover:bg-primary text-xs font-bold uppercase tracking-widest rounded-full transition-colors"
                        >
                          View Garment
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Load More Button / Infinite scroll simulation */}
            {filteredProducts.length > displayedProducts.length && (
              <div className="flex justify-center pt-8">
                <button
                  onClick={() => setVisibleCount(c => c + 4)}
                  className="px-8 py-3.5 border border-black hover:bg-black hover:text-white rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300"
                >
                  Load More Masterpieces
                </button>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* 3. Mobile Filters Slide-over Menu */}
      <AnimatePresence>
        {showMobileFilters && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm lg:hidden p-4 flex items-center justify-end"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="bg-white max-w-sm w-full h-full rounded-2xl p-6 flex flex-col justify-between overflow-y-auto shadow-luxury"
            >
              <div>
                <div className="flex items-center justify-between border-b border-borderLight pb-4 mb-6">
                  <span className="font-bold uppercase tracking-wider text-sm">Filters</span>
                  <button onClick={() => setShowMobileFilters(false)} className="p-1 hover:text-primary">
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Category */}
                  <div className="space-y-2">
                    <h4 className="text-xs uppercase tracking-widest font-bold">Collection</h4>
                    <div className="space-y-2">
                      <label className="flex items-center space-x-3 text-sm uppercase tracking-wider text-textSec hover:text-textMain cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCategories.length === 0}
                          onChange={() => setSelectedCategories([])}
                          className="h-4 w-4 rounded border-borderLight text-primary focus:ring-primary"
                        />
                        <span className="font-semibold">All Collections</span>
                      </label>
                      {['silk', 'wedding', 'designer', 'lehengas', 'gowns'].map((cat) => (
                        <label key={cat} className="flex items-center space-x-3 text-sm uppercase tracking-wider text-textSec hover:text-textMain cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(cat)}
                            onChange={() => toggleCategorySelection(cat)}
                            className="h-4 w-4 rounded border-borderLight text-primary focus:ring-primary"
                          />
                          <span>{cat}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Fabric */}
                  <div className="space-y-2">
                    <h4 className="text-xs uppercase tracking-widest font-bold">Fabric</h4>
                    <select
                      value={selectedFabric}
                      onChange={(e) => setSelectedFabric(e.target.value)}
                      className="w-full bg-cardBg border border-borderLight text-xs tracking-wider uppercase font-semibold rounded-lg p-2.5"
                    >
                      <option value="all">All Fabrics</option>
                      {FABRICS.map(f => <option key={f} value={f}>{f}</option>)}
                    </select>
                  </div>

                  {/* Colors */}
                  <div className="space-y-2">
                    <h4 className="text-xs uppercase tracking-widest font-bold">Color</h4>
                    <select
                      value={selectedColor}
                      onChange={(e) => setSelectedColor(e.target.value)}
                      className="w-full bg-cardBg border border-borderLight text-xs tracking-wider uppercase font-semibold rounded-lg p-2.5"
                    >
                      <option value="all">All Colors</option>
                      {COLORS.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                    </select>
                  </div>

                  {/* Price range */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs font-bold">
                      <span>Max Price</span>
                      <span className="text-primary font-bold">₹{maxPrice.toLocaleString('en-IN')}</span>
                    </div>
                    <input
                      type="range"
                      min={50000}
                      max={400000}
                      step={10000}
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full accent-primary h-1 rounded-lg bg-borderLight"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-borderLight pt-6 grid grid-cols-2 gap-4">
                <button
                  onClick={handleResetFilters}
                  className="py-2.5 border border-black text-xs uppercase font-bold tracking-widest rounded-full hover:bg-black/5"
                >
                  Clear
                </button>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="py-2.5 bg-black text-white text-xs uppercase font-bold tracking-widest rounded-full hover:bg-primary"
                >
                  Apply
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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

export default Shop;
