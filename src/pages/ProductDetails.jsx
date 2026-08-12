import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Star, ShieldCheck, Heart, ShoppingBag, Eye, RefreshCw, ChevronDown, Check, Sparkles, MessageCircle } from 'lucide-react';
import { SAREES_DATA, REVIEWS_MOCK } from '../data/sareeData';
import { addToCart, toggleWishlist } from '../redux/store';
import { productService } from '../services/productService';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // Component States
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('Unstitched');
  const [selectedColor, setSelectedColor] = useState({ name: 'Default', hex: '#000000' });
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('features'); // features | story | delivery
  const [is360Active, setIs360Active] = useState(false);
  const [rotateIndex, setRotateIndex] = useState(0);

  // Magnifier State
  const [zoomStyle, setZoomStyle] = useState({ display: 'none', transform: 'scale(1.8)' });
  const [magnifierCoords, setMagnifierCoords] = useState({ x: 0, y: 0 });
  const imageRef = useRef(null);

  // Reviews State
  const [reviews, setReviews] = useState(REVIEWS_MOCK);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [reviewerName, setReviewerName] = useState('');

  // Wishlist check
  const wishlist = useSelector(state => state.wishlist.items);
  const isWishlisted = product ? wishlist.some(item => item.id === product.id) : false;

  // Load product from Firestore by ID
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    productService.getProductById(id).then((p) => {
      if (isMounted && p) {
        setProduct(p);
        setSelectedImage(p.images?.[0] || '');
        setSelectedSize(p.sizes?.[0] || 'Unstitched');
        setSelectedColor(p.colorVariants?.[0] || { name: p.color || 'Default', hex: '#000000' });
        setLoading(false);
      }
    });
    return () => { isMounted = false; };
  }, [id]);

  if (loading || !product) {
    return (
      <div className="pt-32 min-h-screen bg-white flex justify-center items-start">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="font-serif-luxury text-sm tracking-widest text-textSec uppercase">Loading Saree Details...</p>
        </div>
      </div>
    );
  }

  // Image zoom/magnifier logic
  const handleMouseMove = (e) => {
    if (!imageRef.current) return;
    const { left, top, width, height } = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      display: 'block',
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(2.2)',
      backgroundImage: `url(${selectedImage})`
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none' });
  };

  // 360 viewer drag-to-rotate logic
  const handleDrag360 = (e) => {
    if (!is360Active) return;
    // Rotate based on mouse moves
    const rotationRatio = 20; // degree of sensitivity
    const moveIdx = Math.floor(Math.abs(e.clientX) / rotationRatio) % product.images.length;
    setRotateIndex(moveIdx);
  };

  const handleAddToCart = () => {
    dispatch(addToCart({
      product,
      selectedSize,
      selectedColor,
      quantity: qty
    }));
    toast.success(`${product.name} added to cart`);
  };

  const handleWishlistToggle = () => {
    dispatch(toggleWishlist(product));
    if (!isWishlisted) {
      toast.success(`Added ${product.name} to wishlist`);
    } else {
      toast.success(`Removed ${product.name} from wishlist`);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!reviewerName.trim() || !newComment.trim()) {
      toast.error('Please fill in all review details');
      return;
    }

    const reviewObj = {
      userName: reviewerName,
      rating: newRating,
      content: newComment,
      photos: []
    };

    const createdReview = await firestoreService.addReview(product.id, reviewObj);
    setReviews(prev => [createdReview, ...prev]);
    toast.success('Thank you for sharing your feedback.');
    setShowReviewModal(false);
    setReviewerName('');
    setNewComment('');
  };

  // Pricing format
  const formattedPrice = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(product.price);
  const formattedOriginalPrice = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(product.originalPrice);

  // Recommended products list
  const recommended = SAREES_DATA.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="pt-24 min-h-screen bg-white">
      
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs tracking-widest uppercase text-textSec border-b border-borderLight flex items-center space-x-2">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-textMain font-bold truncate max-w-[150px]">{product.name}</span>
      </div>

      {/* Main Detail Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Gallery Module */}
          <div className="flex flex-col-reverse md:flex-row gap-6">
            
            {/* Vertical Thumbnails */}
            <div className="flex md:flex-col space-x-3 md:space-x-0 md:space-y-3 overflow-x-auto md:overflow-x-visible no-scrollbar">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setSelectedImage(img);
                    setIs360Active(false);
                  }}
                  className={`w-16 h-20 md:w-20 md:h-24 rounded-lg overflow-hidden border flex-shrink-0 transition-all ${
                    selectedImage === img && !is360Active ? 'border-primary ring-1 ring-primary' : 'border-borderLight'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}

              {/* 360 Viewer Toggle Button */}
              {product.views360 && (
                <button
                  onClick={() => setIs360Active(true)}
                  className={`w-16 h-20 md:w-20 md:h-24 rounded-lg overflow-hidden border flex-shrink-0 flex flex-col items-center justify-center bg-cardBg transition-all ${
                    is360Active ? 'border-primary ring-1 ring-primary' : 'border-borderLight hover:border-black/30'
                  }`}
                >
                  <RefreshCw className="w-5 h-5 text-primary mb-1 animate-spin [animation-duration:10s]" />
                  <span className="text-[9px] uppercase tracking-wider font-bold">360° VIEW</span>
                </button>
              )}
            </div>

            {/* Display Area (Magnifier or 360) */}
            <div className="flex-1 bg-cardBg rounded-2xl overflow-hidden border border-borderLight relative group">
              {is360Active ? (
                // 360 Rotator Display
                <div 
                  onMouseMove={handleDrag360}
                  className="aspect-[3/4] flex items-center justify-center cursor-ew-resize relative select-none"
                >
                  <img 
                    src={product.images[rotateIndex]} 
                    alt="360 view model" 
                    className="w-full h-full object-cover pointer-events-none" 
                  />
                  <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-black/60 backdrop-blur-md rounded-full text-white text-[10px] tracking-widest uppercase font-bold flex items-center space-x-2">
                    <RefreshCw size={12} className="animate-spin" />
                    <span>Hover/Drag to Rotate</span>
                  </div>
                </div>
              ) : (
                // Magnifier Display
                <div 
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  className="aspect-[3/4] relative overflow-hidden cursor-crosshair bg-white"
                >
                  <img 
                    ref={imageRef}
                    src={selectedImage} 
                    alt={product.name} 
                    className="w-full h-full object-cover" 
                  />
                  
                  {/* Magnifier Glass overlay */}
                  <div 
                    className="absolute inset-0 pointer-events-none border border-borderLight hidden md:block bg-no-repeat rounded-2xl"
                    style={{
                      ...zoomStyle,
                      width: '100%',
                      height: '100%'
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Product Info Module */}
          <div className="space-y-8 lg:pl-4">
            
            {/* Title & Brand header */}
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest text-primary font-bold flex items-center space-x-1">
                <Sparkles size={12} />
                <span>Handmade Heirloom</span>
              </span>
              <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-textMain leading-tight">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-4 pt-1">
                <div className="flex items-center space-x-1 text-amber-500">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={14} fill={s <= Math.floor(product.rating) ? 'currentColor' : 'none'} />
                  ))}
                  <span className="text-sm font-semibold text-textMain ml-1">{product.rating}</span>
                </div>
                <span className="text-xs text-textSec uppercase tracking-widest font-semibold border-l border-borderLight pl-4">
                  {reviews.length} VERIFIED REVIEWS
                </span>
              </div>
            </div>

            {/* Price section */}
            <div className="p-5 bg-cardBg border border-borderLight rounded-2xl flex items-center justify-between">
              <div>
                <span className="text-xs text-textSec uppercase tracking-widest block mb-1">Privilege Price</span>
                <div className="flex items-baseline space-x-3">
                  <span className="font-serif-luxury text-3xl font-extrabold text-textMain">{formattedPrice}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-textSec line-through">{formattedOriginalPrice}</span>
                  )}
                </div>
              </div>
              <div className="bg-primary/5 text-primary text-[10px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-full border border-primary/10">
                In Stock
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-textSec leading-relaxed">
              {product.description}
            </p>

            {/* Colors selection */}
            <div>
              <span className="block text-xs uppercase tracking-widest text-textMain font-bold mb-3">
                Color Way: <strong className="text-primary font-bold">{selectedColor.name}</strong>
              </span>
              <div className="flex space-x-3">
                {product.colorVariants.map((col, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedColor(col)}
                    className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all ${
                      selectedColor.name === col.name ? 'ring-2 ring-primary border-white scale-110' : 'border-black/10'
                    }`}
                    style={{ backgroundColor: col.hex }}
                    title={col.name}
                  >
                    {selectedColor.name === col.name && (
                      <Check size={12} className="text-white" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizing Selector */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="block text-xs uppercase tracking-widest text-textMain font-bold">Size</span>
                <a href="#size-chart" className="text-xs text-primary hover:underline font-semibold">Size Guide</a>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((sz, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-4 py-2.5 border text-xs tracking-wider uppercase rounded-xl transition-all ${
                      selectedSize === sz 
                        ? 'border-black bg-black text-white' 
                        : 'border-borderLight bg-white text-textMain hover:border-black/30'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector & Add triggers */}
            <div className="flex items-center space-x-4 pt-4 border-t border-borderLight">
              <div className="flex items-center border border-borderLight rounded-full overflow-hidden bg-cardBg">
                <button 
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="px-3.5 py-2.5 hover:bg-black/5 text-sm font-bold"
                >
                  -
                </button>
                <span className="px-5 text-sm font-bold">{qty}</span>
                <button 
                  onClick={() => setQty(q => q + 1)}
                  className="px-3.5 py-2.5 hover:bg-black/5 text-sm font-bold"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 bg-black text-white hover:bg-primary py-3.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all duration-300 btn-premium-hover shadow-md"
              >
                <ShoppingBag size={14} />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={handleWishlistToggle}
                className={`p-3.5 border rounded-full hover:border-black transition-colors ${
                  isWishlisted ? 'text-primary bg-primary/5 border-primary/20' : 'text-textMain border-borderLight'
                }`}
              >
                <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Accordion Tabs (Specs, Delivery, Story) */}
            <div className="border-t border-borderLight pt-6">
              <div className="flex space-x-6 border-b border-borderLight text-xs tracking-widest uppercase font-bold mb-4">
                {['features', 'story', 'delivery'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-2 border-b-2 transition-colors ${
                      activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-textSec hover:text-textMain'
                    }`}
                  >
                    {tab === 'features' ? 'Specifications' : tab === 'story' ? 'Couture Story' : 'Shipping & Returns'}
                  </button>
                ))}
              </div>

              <div className="text-sm text-textSec leading-relaxed">
                {activeTab === 'features' && (
                  <dl className="grid grid-cols-2 gap-y-2.5 gap-x-4">
                    {Object.entries(product.features).map(([key, val]) => (
                      <div key={key} className="border-b border-borderLight/30 pb-2">
                        <dt className="text-[10px] uppercase font-bold text-textMain tracking-widest">{key}</dt>
                        <dd className="text-xs mt-1 text-textSec">{val}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {activeTab === 'story' && (
                  <p>
                    Every detail of this design is conceptualized in our studios and handcrafted by traditional weavers who have kept these arts alive for generations. Pure silver thread coils, hand-dyed organically, and silk base weaves are selected to guarantee a piece that will last as an heirloom.
                  </p>
                )}
                {activeTab === 'delivery' && (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-xs font-semibold text-textMain">
                      <ShieldCheck size={14} className="text-green-600" />
                      <span>Complimentary secure insured shipping globally.</span>
                    </div>
                    <p className="text-xs">
                      Due to the hand-finished nature of our garments, shipping takes 5-10 business days. Standard returns or sizing swaps can be initiated within 7 days of delivery.
                    </p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Dynamic Reviews Module */}
      <section className="bg-cardBg border-t border-b border-borderLight py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-borderLight pb-8 mb-12">
            <div>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-textMain uppercase tracking-wider">Garment Reviews</h2>
              <div className="flex items-center space-x-2 mt-2">
                <span className="text-2xl font-extrabold text-textMain">{product.rating}</span>
                <div className="flex text-amber-500">
                  <Star size={16} fill="currentColor" />
                </div>
                <span className="text-xs text-textSec font-semibold">Based on {reviews.length} verification statements</span>
              </div>
            </div>
            <button
              onClick={() => setShowReviewModal(true)}
              className="mt-4 md:mt-0 px-6 py-3 bg-black text-white hover:bg-primary text-xs font-bold uppercase tracking-widest rounded-full transition-colors flex items-center space-x-2"
            >
              <MessageCircle size={14} />
              <span>Write a Review</span>
            </button>
          </div>

          {/* List of Reviews */}
          <div className="space-y-8">
            {reviews.map((rev) => (
              <div key={rev.id} className="bg-white p-6 rounded-2xl border border-borderLight shadow-sm space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-sm text-textMain">{rev.userName}</h4>
                    <div className="flex text-amber-500 mt-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={12} fill={s <= rev.rating ? 'currentColor' : 'none'} />
                      ))}
                    </div>
                  </div>
                  <span className="text-[10px] text-textSec uppercase tracking-wider">{rev.date}</span>
                </div>
                <p className="text-xs sm:text-sm text-textSec leading-relaxed">
                  {rev.content}
                </p>
                {rev.photos && rev.photos.length > 0 && (
                  <div className="flex space-x-3 pt-2">
                    {rev.photos.map((p, idx) => (
                      <div key={idx} className="w-14 h-18 rounded-md overflow-hidden bg-gray-100 border border-borderLight">
                        <img src={p} alt="User review photo" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Products */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs uppercase tracking-widest text-primary font-bold">You May Also Cherish</span>
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-textMain uppercase tracking-wider">Related Garments</h2>
          <div className="w-12 h-0.5 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {recommended.map((product) => (
            <div key={product.id} className="group relative bg-cardBg rounded-2xl overflow-hidden border border-borderLight hover:shadow-luxury transition-all duration-300">
              <Link to={`/product/${product.id}`} className="block aspect-[3/4] overflow-hidden">
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
              </Link>
              <div className="p-4 space-y-2">
                <h3 className="font-serif-luxury font-bold text-sm text-textMain truncate">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-primary">
                    {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(product.price)}
                  </span>
                  <Link to={`/product/${product.id}`} className="text-[10px] uppercase font-bold text-textSec hover:text-primary transition-colors">
                    View Outfits
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Write a Review Modal */}
      <AnimatePresence>
        {showReviewModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setShowReviewModal(false)}></div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full relative z-10 space-y-6 shadow-luxury"
            >
              <div className="flex items-center justify-between border-b border-borderLight pb-4">
                <h3 className="font-serif-luxury font-bold text-lg uppercase tracking-wider">Submit Review</h3>
                <button onClick={() => setShowReviewModal(false)} className="text-textSec hover:text-black">
                  <ChevronDown className="transform rotate-90" />
                </button>
              </div>

              <form onSubmit={handleSubmitReview} className="space-y-4 text-left">
                {/* Rating selection */}
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-textSec mb-2">Rating</label>
                  <div className="flex space-x-1.5 text-amber-500">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setNewRating(s)}
                        className="focus:outline-none"
                      >
                        <Star size={24} fill={s <= newRating ? 'currentColor' : 'none'} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label htmlFor="revName" className="block text-xs uppercase tracking-widest font-bold text-textSec mb-2">Name</label>
                  <input
                    type="text"
                    id="revName"
                    required
                    placeholder="Your full name"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    className="w-full bg-cardBg border border-borderLight rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary"
                  />
                </div>

                {/* Comment */}
                <div>
                  <label htmlFor="revComment" className="block text-xs uppercase tracking-widest font-bold text-textSec mb-2">Review</label>
                  <textarea
                    id="revComment"
                    required
                    rows={4}
                    placeholder="Write your luxury purchase experience..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="w-full bg-cardBg border border-borderLight rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-white hover:bg-primary py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-colors btn-premium-hover mt-4"
                >
                  Publish Statement
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sticky Purchase Card (Bottom bar for desktop/mobile scrolling) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-borderLight shadow-lg py-3.5 px-4 z-30 block md:hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <span className="text-[10px] text-textSec uppercase tracking-widest">Selected Sizing: {selectedSize}</span>
            <div className="font-serif-luxury font-bold text-base text-textMain">{formattedPrice}</div>
          </div>
          <button
            onClick={handleAddToCart}
            className="bg-primary hover:bg-accent text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center space-x-2 transition-all btn-premium-hover shadow-md"
          >
            <ShoppingBag size={12} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>

    </div>
  );
};

export default ProductDetails;
