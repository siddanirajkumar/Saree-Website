import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShieldCheck, Truck, CreditCard, CheckCircle, ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import { placeOrderThunk } from '../redux/store';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cartItems = useSelector(state => state.cart.items);
  const coupon = useSelector(state => state.cart.coupon);
  const giftWrap = useSelector(state => state.cart.giftWrap);
  const user = useSelector(state => state.auth.user);

  // Stepper state: 1 = Address, 2 = Shipping, 3 = Payment, 4 = Success
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  // Form states
  const [addressData, setAddressData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: '',
    state: '',
    pincode: ''
  });

  const [shippingMethod, setShippingMethod] = useState('insured'); // insured | express
  const [paymentMethod, setPaymentMethod] = useState('card'); // card | upi | cod
  const [cardDetails, setCardDetails] = useState({ number: '', name: '', expiry: '', cvc: '' });
  const [upiId, setUpiId] = useState('');

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const discountAmount = coupon ? subtotal * (coupon.discount / 100) : 0;
  const giftWrapCost = giftWrap ? 1500 : 0;
  const shippingCost = shippingMethod === 'express' ? 3500 : subtotal > 150000 ? 0 : 2500;
  const total = subtotal - discountAmount + giftWrapCost + shippingCost;

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!addressData.name || !addressData.email || !addressData.phone || !addressData.address || !addressData.city || !addressData.pincode) {
      toast.error('Please fill in all delivery details');
      return;
    }
    setStep(2);
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(3);
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('You must be logged in to place an order.');
      navigate('/login', { state: { from: '/checkout' } });
      return;
    }

    if (paymentMethod === 'card' && (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvc)) {
      toast.error('Please enter complete card details');
      return;
    }
    if (paymentMethod === 'upi' && !upiId.trim()) {
      toast.error('Please enter your UPI ID');
      return;
    }

    setIsSubmitting(true);

    try {
      const formattedAddress = {
        name: addressData.name,
        phone: addressData.phone,
        addressLine1: addressData.address,
        addressLine2: '',
        city: addressData.city,
        state: addressData.state,
        pincode: addressData.pincode
      };

      const result = await dispatch(placeOrderThunk({
        items: cartItems.map(item => ({
          productId: item.product.id,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
          selectedSize: item.selectedSize || 'Free Size',
          selectedColor: item.selectedColor,
          image: item.product.images?.[0] || ''
        })),
        customer: {
          name: addressData.name,
          email: addressData.email,
          phone: addressData.phone
        },
        shippingAddress: formattedAddress,
        subtotal,
        shipping: shippingCost,
        discount: discountAmount,
        totalAmount: total,
        paymentMethod: paymentMethod.toUpperCase()
      })).unwrap();

      setPlacedOrder(result);
      setStep(4);
      toast.success('Your order has been placed successfully!');
    } catch (err) {
      toast.error(err || 'Order processing failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0 && step !== 4) {
    return (
      <div className="pt-32 pb-20 min-h-[85vh] flex flex-col items-center justify-center bg-white space-y-4">
        <h2 className="font-serif-luxury text-2xl font-bold uppercase tracking-wider">No active items for checkout</h2>
        <Link to="/shop" className="text-primary font-bold hover:underline">Explore Collections</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Stepper Headers */}
        {step < 4 && (
          <div className="max-w-3xl mx-auto mb-12">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-textSec">
              <span className={step >= 1 ? 'text-primary' : ''}>1. Address</span>
              <div className={`flex-1 h-0.5 mx-4 ${step >= 2 ? 'bg-primary' : 'bg-borderLight'}`}></div>
              <span className={step >= 2 ? 'text-primary' : ''}>2. Shipping</span>
              <div className={`flex-1 h-0.5 mx-4 ${step >= 3 ? 'bg-primary' : 'bg-borderLight'}`}></div>
              <span className={step >= 3 ? 'text-primary' : ''}>3. Payment</span>
            </div>
          </div>
        )}

        <div className={`grid grid-cols-1 ${step === 4 ? 'max-w-xl mx-auto' : 'lg:grid-cols-3 gap-10'} items-start`}>
          
          {/* Main Checkout Funnel */}
          {step < 4 && (
            <div className="lg:col-span-2 bg-cardBg border border-borderLight rounded-2xl p-6 sm:p-8">
              
              {/* STEP 1: ADDRESS */}
              {step === 1 && (
                <form onSubmit={handleAddressSubmit} className="space-y-6">
                  <h3 className="font-serif-luxury text-xl font-bold uppercase tracking-wide text-textMain border-b border-borderLight pb-3">
                    Delivery Atelier
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="chkName" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Full Name</label>
                      <input 
                        type="text" 
                        id="chkName"
                        required
                        className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                        value={addressData.name}
                        onChange={(e) => setAddressData({...addressData, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <label htmlFor="chkEmail" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Email Address</label>
                      <input 
                        type="email" 
                        id="chkEmail"
                        required
                        className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                        value={addressData.email}
                        onChange={(e) => setAddressData({...addressData, email: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="chkPhone" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Phone Contact</label>
                      <input 
                        type="tel" 
                        id="chkPhone"
                        required
                        className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                        value={addressData.phone}
                        onChange={(e) => setAddressData({...addressData, phone: e.target.value})}
                      />
                    </div>
                    <div>
                      <label htmlFor="chkPincode" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Pincode / ZIP</label>
                      <input 
                        type="text" 
                        id="chkPincode"
                        required
                        className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                        value={addressData.pincode}
                        onChange={(e) => setAddressData({...addressData, pincode: e.target.value})}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="chkAddress" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Street Address</label>
                    <textarea 
                      id="chkAddress"
                      required
                      rows={3}
                      className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                      value={addressData.address}
                      onChange={(e) => setAddressData({...addressData, address: e.target.value})}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="chkCity" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">City</label>
                      <input 
                        type="text" 
                        id="chkCity"
                        required
                        className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                        value={addressData.city}
                        onChange={(e) => setAddressData({...addressData, city: e.target.value})}
                      />
                    </div>
                    <div>
                      <label htmlFor="chkState" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">State / Region</label>
                      <input 
                        type="text" 
                        id="chkState"
                        required
                        className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                        value={addressData.state}
                        onChange={(e) => setAddressData({...addressData, state: e.target.value})}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-black text-white hover:bg-primary py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-colors btn-premium-hover"
                  >
                    Proceed to Shipping Methods
                  </button>
                </form>
              )}

              {/* STEP 2: SHIPPING */}
              {step === 2 && (
                <form onSubmit={handleShippingSubmit} className="space-y-6">
                  <div className="flex items-center space-x-2 border-b border-borderLight pb-3">
                    <button type="button" onClick={() => setStep(1)} className="text-textSec hover:text-black">
                      <ArrowLeft size={16} />
                    </button>
                    <h3 className="font-serif-luxury text-xl font-bold uppercase tracking-wide text-textMain">
                      Shipping Options
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {/* Free shipping option */}
                    <label className={`flex items-start justify-between p-5 border rounded-2xl cursor-pointer transition-all ${
                      shippingMethod === 'insured' ? 'border-primary bg-primary/5' : 'border-borderLight bg-white hover:border-black/30'
                    }`}>
                      <div className="flex items-start space-x-3.5">
                        <input
                          type="radio"
                          name="shipping"
                          checked={shippingMethod === 'insured'}
                          onChange={() => setShippingMethod('insured')}
                          className="mt-1 accent-primary"
                        />
                        <div>
                          <span className="font-bold text-sm text-textMain uppercase tracking-wider block">Insured Signature Delivery</span>
                          <span className="text-xs text-textSec mt-1 block">Ships via DHL secure services. Hand-delivered under signature.</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-textMain uppercase">
                        {subtotal > 150000 ? 'Complimentary' : '₹2,500'}
                      </span>
                    </label>

                    {/* Express delivery option */}
                    <label className={`flex items-start justify-between p-5 border rounded-2xl cursor-pointer transition-all ${
                      shippingMethod === 'express' ? 'border-primary bg-primary/5' : 'border-borderLight bg-white hover:border-black/30'
                    }`}>
                      <div className="flex items-start space-x-3.5">
                        <input
                          type="radio"
                          name="shipping"
                          checked={shippingMethod === 'express'}
                          onChange={() => setShippingMethod('express')}
                          className="mt-1 accent-primary"
                        />
                        <div>
                          <span className="font-bold text-sm text-textMain uppercase tracking-wider block">Express Atelier Priority</span>
                          <span className="text-xs text-textSec mt-1 block">Priority queue processing. Delivers in 2-3 business days.</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-textMain">₹3,500</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-black text-white hover:bg-primary py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-colors btn-premium-hover"
                  >
                    Proceed to Payment Gateways
                  </button>
                </form>
              )}

              {/* STEP 3: PAYMENT */}
              {step === 3 && (
                <form onSubmit={handlePlaceOrder} className="space-y-6">
                  <div className="flex items-center space-x-2 border-b border-borderLight pb-3">
                    <button type="button" onClick={() => setStep(2)} className="text-textSec hover:text-black">
                      <ArrowLeft size={16} />
                    </button>
                    <h3 className="font-serif-luxury text-xl font-bold uppercase tracking-wide text-textMain">
                      Secure Payment
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-3 border-b border-borderLight pb-6">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`py-3.5 border rounded-xl flex flex-col items-center justify-center text-[10px] uppercase font-bold tracking-wider transition-colors ${
                        paymentMethod === 'card' ? 'border-primary bg-primary/5 text-primary' : 'border-borderLight hover:bg-black/5 text-textSec bg-white'
                      }`}
                    >
                      <CreditCard size={18} className="mb-1" />
                      <span>Credit Card</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi')}
                      className={`py-3.5 border rounded-xl flex flex-col items-center justify-center text-[10px] uppercase font-bold tracking-wider transition-colors ${
                        paymentMethod === 'upi' ? 'border-primary bg-primary/5 text-primary' : 'border-borderLight hover:bg-black/5 text-textSec bg-white'
                      }`}
                    >
                      <ShieldCheck size={18} className="mb-1" />
                      <span>UPI GPay</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cod')}
                      className={`py-3.5 border rounded-xl flex flex-col items-center justify-center text-[10px] uppercase font-bold tracking-wider transition-colors ${
                        paymentMethod === 'cod' ? 'border-primary bg-primary/5 text-primary' : 'border-borderLight hover:bg-black/5 text-textSec bg-white'
                      }`}
                    >
                      <Truck size={18} className="mb-1" />
                      <span>Atelier COD</span>
                    </button>
                  </div>

                  {/* Card payment forms */}
                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="cardNo" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Card Number</label>
                        <input
                          type="text"
                          id="cardNo"
                          placeholder="4000 1234 5678 9010"
                          maxLength={16}
                          className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                          value={cardDetails.number}
                          onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="cardExpiry" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Expiry Date</label>
                          <input
                            type="text"
                            id="cardExpiry"
                            placeholder="MM/YY"
                            maxLength={5}
                            className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                            value={cardDetails.expiry}
                            onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                          />
                        </div>
                        <div>
                          <label htmlFor="cardCvc" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">CVC / CVV</label>
                          <input
                            type="password"
                            id="cardCvc"
                            placeholder="•••"
                            maxLength={3}
                            className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                            value={cardDetails.cvc}
                            onChange={(e) => setCardDetails({ ...cardDetails, cvc: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* UPI Form */}
                  {paymentMethod === 'upi' && (
                    <div>
                      <label htmlFor="upiId" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">UPI Identifier</label>
                      <input
                        type="text"
                        id="upiId"
                        placeholder="username@okaxis"
                        className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                      />
                    </div>
                  )}

                  {/* COD Warning */}
                  {paymentMethod === 'cod' && (
                    <div className="bg-amber-500/10 border border-amber-500/20 text-amber-800 text-xs rounded-xl p-4 leading-relaxed">
                      <span><strong>Atelier Cash on Delivery:</strong> For heritage bookings, we verify COD requests through telephone confirmation. A representative will contact you shortly to verify.</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-accent disabled:opacity-50 text-white py-4 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all btn-premium-hover shadow-lg"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        <span>Logging secure checkout...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck size={14} />
                        <span>Place Order & Pay {formatCurrency(total)}</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          )}

          {/* STEP 4: SUCCESS SCREEN */}
          {step === 4 && placedOrder && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="lg:col-span-3 text-center space-y-8 bg-cardBg border border-borderLight rounded-3xl p-8 sm:p-12 shadow-luxury"
            >
              <div className="w-20 h-20 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto text-green-600">
                <CheckCircle size={44} />
              </div>
              
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-widest text-primary font-bold flex items-center justify-center space-x-1.5">
                  <Sparkles size={12} />
                  <span>Order Authenticated</span>
                </span>
                <h2 className="font-serif-luxury text-3xl font-bold uppercase tracking-wider text-textMain">Thank You For Your Booking</h2>
                <p className="text-sm text-textSec max-w-sm mx-auto">
                  Our weavers have been assigned to prepare your drape. A secure PDF invoice has been emailed to {addressData.email}.
                </p>
              </div>

              {/* Receipt details */}
              <div className="max-w-md mx-auto bg-white border border-borderLight rounded-2xl p-5 text-left text-xs tracking-wider uppercase text-textSec space-y-3.5">
                <div className="flex justify-between">
                  <span>Booking ID</span>
                  <span className="text-textMain font-bold">{placedOrder.id}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date</span>
                  <span className="text-textMain font-bold">{new Date(placedOrder.date).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Destination</span>
                  <span className="text-textMain font-bold truncate max-w-[200px]">{addressData.city}, {addressData.state}</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment Log</span>
                  <span className="text-textMain font-bold">{placedOrder.paymentMethod}</span>
                </div>
                <div className="border-t border-borderLight pt-3.5 flex justify-between text-sm text-textMain font-bold">
                  <span className="font-serif-luxury text-base font-extrabold">Amount Cleared</span>
                  <span className="font-serif-luxury text-base font-extrabold text-primary">{formatCurrency(placedOrder.totalAmount)}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                <Link
                  to="/orders"
                  className="px-8 py-3.5 bg-black text-white hover:bg-primary rounded-full text-xs font-bold uppercase tracking-widest transition-all btn-premium-hover text-center"
                >
                  Track Order Status
                </Link>
                <Link
                  to="/"
                  className="px-8 py-3.5 border border-borderLight hover:border-black rounded-full text-xs font-bold uppercase tracking-widest transition-colors text-center"
                >
                  Continue Shopping
                </Link>
              </div>
            </motion.div>
          )}

          {/* Right Sidebar: Cart Summary (Visible during steps 1-3) */}
          {step < 4 && (
            <div className="space-y-6">
              <div className="bg-cardBg border border-borderLight rounded-2xl p-6 space-y-6">
                <h3 className="font-serif-luxury font-bold text-sm uppercase tracking-wider text-textMain border-b border-borderLight pb-4">
                  Booking Summary
                </h3>

                {/* Items preview list */}
                <div className="max-h-60 overflow-y-auto space-y-4 pr-1">
                  {cartItems.map((item) => (
                    <div key={item.cartId} className="flex items-center space-x-3.5">
                      <div className="w-12 h-16 rounded overflow-hidden bg-gray-100 flex-shrink-0">
                        <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif-luxury font-bold text-xs text-textMain truncate">{item.product.name}</h4>
                        <p className="text-[10px] text-textSec mt-0.5 uppercase">Qty: {item.quantity} • {item.selectedSize}</p>
                      </div>
                      <span className="text-xs text-textMain font-bold">{formatCurrency(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                {/* Prices items */}
                <div className="space-y-3.5 text-[10px] tracking-widest uppercase text-textSec border-t border-borderLight pt-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-textMain font-bold">{formatCurrency(subtotal)}</span>
                  </div>
                  {coupon && (
                    <div className="flex justify-between text-green-600 font-semibold">
                      <span>Discount</span>
                      <span>-{formatCurrency(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Royal Packaging</span>
                    <span className="text-textMain font-bold">{formatCurrency(giftWrapCost)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping Fee</span>
                    <span className="text-textMain font-bold">
                      {shippingCost === 0 ? 'Complimentary' : formatCurrency(shippingCost)}
                    </span>
                  </div>
                  <div className="border-t border-borderLight pt-4 flex justify-between text-xs text-textMain font-bold">
                    <span className="font-serif-luxury text-sm font-extrabold uppercase">To Clear</span>
                    <span className="font-serif-luxury text-sm font-extrabold">{formatCurrency(total)}</span>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      </section>
    </div>
  );
};

export default Checkout;
