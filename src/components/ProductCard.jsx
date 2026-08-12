import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, Eye, ShoppingCart, Star } from 'lucide-react';
import { toggleWishlist, addToCart } from '../redux/store';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const ProductCard = ({ product, onQuickView }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colorVariants?.[0] || { name: 'Default', hex: '#000000' });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const wishlist = useSelector(state => state.wishlist.items);
  const isWishlisted = wishlist.some(item => item.id === product.id);

  const handleWishlistToggle = (e) => {
    e.stopPropagation();
    e.preventDefault();
    dispatch(toggleWishlist(product));
    if (!isWishlisted) {
      toast.success(`Added ${product.name} to wishlist`);
    } else {
      toast.success(`Removed ${product.name} from wishlist`);
    }
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    e.preventDefault();
    dispatch(addToCart({
      product,
      selectedSize: product.sizes?.[0] || 'Unstitched',
      selectedColor,
      quantity: 1
    }));
    toast.success(`${product.name} added to cart`);
  };

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(product.price);

  const formattedOriginalPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(product.originalPrice);

  const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative bg-cardBg rounded-2xl overflow-hidden border border-borderLight transition-all duration-500 hover:shadow-luxury"
    >
      {/* Image Gallery Container */}
      <Link to={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-gray-100">
        <img
          src={product.images[activeImageIndex]}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* Discount Badge */}
        {discountPercent > 0 && (
          <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full z-10">
            {discountPercent}% OFF
          </span>
        )}

        {/* Quick Buttons Overlay */}
        <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3 z-10">
          <button
            onClick={handleWishlistToggle}
            className={`p-3 bg-white rounded-full text-textMain hover:bg-primary hover:text-white transition-colors duration-300 shadow-md ${
              isWishlisted ? 'text-primary' : ''
            }`}
            title="Wishlist"
          >
            <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
          
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(product);
            }}
            className="p-3 bg-white text-textMain hover:bg-primary hover:text-white transition-colors duration-300 shadow-md"
            title="Quick View"
          >
            <Eye size={16} />
          </button>
          
          <button
            onClick={handleAddToCart}
            className="p-3 bg-white text-textMain hover:bg-primary hover:text-white transition-colors duration-300 shadow-md"
            title="Add to Cart"
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </Link>

      {/* Info Section */}
      <div className="p-5 space-y-3">
        {/* Category & Rating */}
        <div className="flex justify-between items-center text-xs tracking-wider uppercase text-textSec">
          <span>{product.category}</span>
          <div className="flex items-center space-x-1 text-amber-500">
            <Star size={12} fill="currentColor" />
            <span className="font-semibold text-textMain">{product.rating}</span>
          </div>
        </div>

        {/* Title */}
        <Link to={`/product/${product.id}`} className="block">
          <h3 className="font-serif-luxury font-bold text-sm sm:text-base text-textMain line-clamp-1 group-hover:text-primary transition-colors duration-300">
            {product.name}
          </h3>
        </Link>

        {/* Color Variants Dots */}
        {product.colorVariants && product.colorVariants.length > 1 && (
          <div className="flex items-center space-x-2 pt-1">
            {product.colorVariants.map((col, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSelectedColor(col);
                }}
                className={`w-3.5 h-3.5 rounded-full border transition-all duration-300 ${
                  selectedColor.name === col.name ? 'ring-2 ring-primary border-white scale-110' : 'border-black/10'
                }`}
                style={{ backgroundColor: col.hex }}
                title={col.name}
              />
            ))}
          </div>
        )}

        {/* Pricing & CTA */}
        <div className="flex justify-between items-center pt-2 border-t border-borderLight">
          <div className="flex flex-col">
            <span className="font-serif-luxury font-bold text-base text-textMain">
              {formattedPrice}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-textSec line-through">
                {formattedOriginalPrice}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className="text-xs font-bold uppercase tracking-wider text-primary hover:text-textMain transition-colors duration-300 focus:outline-none"
          >
            + Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
