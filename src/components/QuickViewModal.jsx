import React, { useState } from 'react';
import { X, Star, ShoppingBag, Heart } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, toggleWishlist } from '../redux/store';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

const QuickViewModal = ({ product, onClose }) => {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || 'Unstitched');
  const [selectedColor, setSelectedColor] = useState(product.colorVariants?.[0] || { name: 'Default', hex: '#000000' });
  const [qty, setQty] = useState(1);

  const dispatch = useDispatch();
  const wishlist = useSelector(state => state.wishlist.items);
  const isWishlisted = wishlist.some(item => item.id === product.id);

  const handleAddToCart = () => {
    dispatch(addToCart({
      product,
      selectedSize,
      selectedColor,
      quantity: qty
    }));
    toast.success(`${product.name} added to cart`);
    onClose();
  };

  const handleWishlistToggle = () => {
    dispatch(toggleWishlist(product));
    if (!isWishlisted) {
      toast.success(`Added ${product.name} to wishlist`);
    } else {
      toast.success(`Removed ${product.name} from wishlist`);
    }
  };

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(product.price);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

      {/* Modal Content */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-2xl overflow-hidden max-w-4xl w-full relative z-10 grid grid-cols-1 md:grid-cols-2 shadow-luxury"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-primary hover:text-white rounded-full text-textMain z-20 transition-colors shadow-sm"
        >
          <X size={20} />
        </button>

        {/* Gallery */}
        <div className="p-6 bg-cardBg flex flex-col justify-between">
          <div className="aspect-[3/4] rounded-xl overflow-hidden bg-gray-100 mb-4">
            <img src={selectedImage} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex space-x-2.5 overflow-x-auto no-scrollbar py-1">
            {product.images.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setSelectedImage(img)}
                className={`w-16 h-20 rounded-md overflow-hidden border flex-shrink-0 transition-colors ${
                  selectedImage === img ? 'border-primary ring-1 ring-primary' : 'border-borderLight'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="p-8 flex flex-col justify-between overflow-y-auto max-h-[90vh] md:max-h-none">
          <div className="space-y-5">
            <div>
              <span className="text-xs uppercase tracking-widest text-primary font-bold">{product.category}</span>
              <h2 className="font-serif-luxury text-xl sm:text-2xl font-bold text-textMain mt-1 leading-tight">{product.name}</h2>
              <div className="flex items-center space-x-1.5 text-amber-500 mt-2">
                <Star size={14} fill="currentColor" />
                <span className="text-sm font-semibold text-textMain">{product.rating}</span>
                <span className="text-xs text-textSec">({product.reviewsCount} reviews)</span>
              </div>
            </div>

            <p className="text-sm text-textSec leading-relaxed">{product.description}</p>

            <div className="font-serif-luxury font-bold text-2xl text-textMain">{formattedPrice}</div>

            {/* Colors */}
            {product.colorVariants && (
              <div>
                <span className="block text-xs uppercase tracking-widest text-textSec font-semibold mb-2">Color: {selectedColor.name}</span>
                <div className="flex space-x-2">
                  {product.colorVariants.map((col, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(col)}
                      className={`w-6 h-6 rounded-full border transition-all ${
                        selectedColor.name === col.name ? 'ring-2 ring-primary border-white scale-110' : 'border-black/10'
                      }`}
                      style={{ backgroundColor: col.hex }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes && (
              <div>
                <span className="block text-xs uppercase tracking-widest text-textSec font-semibold mb-2">Select Sizing</span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3 py-2 border text-xs tracking-wider uppercase rounded-lg transition-all ${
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
            )}

            {/* Qty Selector */}
            <div className="flex items-center space-x-4">
              <span className="text-xs uppercase tracking-widest text-textSec font-semibold">Quantity</span>
              <div className="flex items-center border border-borderLight rounded-full overflow-hidden bg-cardBg">
                <button 
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="px-3 py-1.5 text-sm hover:bg-black/5"
                >
                  -
                </button>
                <span className="px-4 text-xs font-bold">{qty}</span>
                <button 
                  onClick={() => setQty(q => q + 1)}
                  className="px-3 py-1.5 text-sm hover:bg-black/5"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4 mt-8 pt-6 border-t border-borderLight">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-black text-white hover:bg-primary py-3.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all duration-300 btn-premium-hover"
            >
              <ShoppingBag size={14} />
              <span>Add to Cart</span>
            </button>
            <button
              onClick={handleWishlistToggle}
              className={`p-3.5 border border-borderLight rounded-full hover:border-black transition-colors ${
                isWishlisted ? 'text-primary bg-primary/5 border-primary/20' : 'text-textMain'
              }`}
            >
              <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default QuickViewModal;
