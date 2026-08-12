import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Trash2, ShoppingBag, ArrowRight, Gift, Tag, RefreshCcw, Percent } from 'lucide-react';
import { removeFromCart, updateQuantity, toggleGiftWrap } from '../redux/store';
import { toast } from 'react-hot-toast';
import { SAREES_DATA } from '../data/sareeData';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector(state => state.cart.items);
  const coupon = useSelector(state => state.cart.coupon);
  const giftWrap = useSelector(state => state.cart.giftWrap);

  const handleQtyChange = (cartId, qty) => {
    if (qty > 0) {
      dispatch(updateQuantity({ cartId, quantity: qty }));
    }
  };

  const handleRemove = (cartId, name) => {
    dispatch(removeFromCart(cartId));
    toast.success(`Removed ${name} from cart`);
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const discountAmount = coupon ? subtotal * (coupon.discount / 100) : 0;
  const giftWrapCost = giftWrap ? 1500 : 0; // Royal Packaging
  const shippingCost = subtotal > 150000 ? 0 : 2500; // Premium courier fee
  const total = subtotal - discountAmount + giftWrapCost + shippingCost;

  // Currency Formatter
  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  // Recommendations for matching blouse/accessories
  const suggestions = SAREES_DATA.slice(4, 7);

  if (cartItems.length === 0) {
    return (
      <div className="pt-32 pb-20 min-h-[80vh] flex flex-col items-center justify-center bg-white space-y-6 text-center px-4">
        <div className="w-20 h-20 bg-cardBg rounded-full flex items-center justify-center text-textSec border border-borderLight mb-2">
          <ShoppingBag size={32} />
        </div>
        <div className="space-y-2">
          <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold uppercase tracking-wider text-textMain">Your Atelier Cart is Empty</h1>
          <p className="text-sm text-textSec max-w-sm mx-auto">Explore our heritage collections to add sarees, designer lehengas, or draped gowns to your order.</p>
        </div>
        <Link 
          to="/shop" 
          className="px-8 py-3.5 bg-black hover:bg-primary text-white rounded-full text-xs font-bold uppercase tracking-widest transition-colors btn-premium-hover shadow-md"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-textMain tracking-wide uppercase mb-10 text-left">Your Shopping Cart</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* 1. Items List */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div 
                key={item.cartId}
                className="flex flex-col sm:flex-row bg-cardBg border border-borderLight rounded-2xl p-5 gap-6 hover:shadow-luxury transition-shadow duration-300 relative group"
              >
                {/* Image */}
                <div className="w-full sm:w-28 aspect-[3/4] rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div className="space-y-1">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] uppercase tracking-widest text-primary font-bold">{item.product.category}</span>
                      
                      {/* Remove Button */}
                      <button 
                        onClick={() => handleRemove(item.cartId, item.product.name)}
                        className="text-textSec hover:text-red-600 transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <Link to={`/product/${item.product.id}`}>
                      <h3 className="font-serif-luxury font-bold text-base text-textMain hover:text-primary transition-colors pr-6">{item.product.name}</h3>
                    </Link>
                    <div className="flex flex-wrap gap-x-4 text-xs text-textSec pt-1">
                      <span>Size: <strong className="text-textMain">{item.selectedSize}</strong></span>
                      <span>Color: <strong className="text-textMain">{item.selectedColor.name}</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-borderLight">
                    {/* Qty controller */}
                    <div className="flex items-center border border-borderLight rounded-full overflow-hidden bg-white">
                      <button 
                        onClick={() => handleQtyChange(item.cartId, item.quantity - 1)}
                        className="px-2.5 py-1 text-xs hover:bg-black/5"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => handleQtyChange(item.cartId, item.quantity + 1)}
                        className="px-2.5 py-1 text-xs hover:bg-black/5"
                      >
                        +
                      </button>
                    </div>

                    {/* Total Price */}
                    <div className="font-serif-luxury font-bold text-base text-textMain">
                      {formatCurrency(item.product.price * item.quantity)}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Gift wrap option */}
            <div className="bg-cardBg border border-borderLight rounded-2xl p-5 flex items-center justify-between">
              <div className="flex items-start space-x-3.5">
                <div className="p-3 bg-primary/10 rounded-full text-primary mt-1">
                  <Gift size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-textMain uppercase tracking-wide">Signature Royal Gift Wrapping</h4>
                  <p className="text-xs text-textSec mt-0.5 leading-relaxed">
                    Wrapped in custom silk tissue, placed inside our hand-lined velvet cases with personal handwritten couture notes. (+₹1,500)
                  </p>
                </div>
              </div>
              <button
                onClick={() => dispatch(toggleGiftWrap())}
                className={`px-4 py-2 text-xs uppercase tracking-widest font-bold rounded-full border transition-all ${
                  giftWrap 
                    ? 'bg-primary text-white border-primary shadow-sm shadow-primary/20' 
                    : 'bg-white text-textMain border-borderLight hover:border-black/30'
                }`}
              >
                {giftWrap ? 'Added' : 'Add'}
              </button>
            </div>
          </div>

          {/* 2. Order Summary Card */}
          <div className="space-y-6">
            <div className="bg-cardBg border border-borderLight rounded-2xl p-6 space-y-6">
              <h3 className="font-serif-luxury font-bold text-lg uppercase tracking-wider text-textMain border-b border-borderLight pb-4">
                Atelier Summary
              </h3>

              {/* Price items */}
              <div className="space-y-3 text-xs tracking-wider uppercase text-textSec">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="text-textMain font-bold">{formatCurrency(subtotal)}</span>
                </div>
                {coupon && (
                  <div className="flex justify-between text-green-600 font-semibold">
                    <span>Privilege Discount</span>
                    <span>-{formatCurrency(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Royal Packaging</span>
                  <span className="text-textMain font-bold">{formatCurrency(giftWrapCost)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Insured Shipping</span>
                  <span className="text-textMain font-bold">
                    {shippingCost === 0 ? 'Complimentary' : formatCurrency(shippingCost)}
                  </span>
                </div>
                <div className="border-t border-borderLight pt-4 flex justify-between text-sm text-textMain font-bold">
                  <span className="font-serif-luxury text-base font-extrabold uppercase">Order Total</span>
                  <span className="font-serif-luxury text-lg font-extrabold">{formatCurrency(total)}</span>
                </div>
              </div>

              {/* Checkout Trigger */}
              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-black text-white hover:bg-primary py-4 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all btn-premium-hover shadow-lg"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={14} />
              </button>
            </div>
            
            {/* Security banner */}
            <div className="text-center text-[10px] text-textSec uppercase tracking-widest leading-relaxed">
              <span>Secure Transactions • Fully Insured Global Delivery • Certified Silks</span>
            </div>
          </div>

        </div>
      </section>

      {/* Suggested Products (Blouses/Jewelry match) */}
      <section className="bg-cardBg py-16 border-t border-borderLight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-primary font-bold">Complete The Silhouette</span>
            <h3 className="font-serif-luxury text-2xl font-bold uppercase tracking-wider text-textMain">You May Also Cherish</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {suggestions.map((prod) => (
              <div key={prod.id} className="bg-white border border-borderLight rounded-2xl overflow-hidden hover:shadow-luxury transition-shadow duration-300 p-4 flex flex-col justify-between">
                <div className="aspect-[3/4] rounded-xl overflow-hidden bg-gray-50 mb-3">
                  <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-serif-luxury font-bold text-sm text-textMain truncate">{prod.name}</h4>
                  <div className="flex justify-between items-center pt-2 border-t border-borderLight">
                    <span className="font-bold text-xs text-primary">{formatCurrency(prod.price)}</span>
                    <Link to={`/product/${prod.id}`} className="text-[10px] uppercase font-bold text-textSec hover:text-primary transition-colors">
                      View Garment
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cart;
