import React, { useEffect } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShieldCheck, Truck, ShoppingBag, Eye, RefreshCw, Calendar, MapPin, CheckCircle, Package, Clock } from 'lucide-react';
import { fetchUserOrdersThunk } from '../redux/store';

const Orders = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { orderId } = useParams();

  const user = useSelector(state => state.auth.user);
  const { list: orders, loading } = useSelector(state => state.orders);

  // Redirect if not logged in & fetch user orders from Firestore
  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      dispatch(fetchUserOrdersThunk());
    }
  }, [user, navigate, dispatch]);

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val || 0);

  const formatAddress = (addr) => {
    if (!addr) return 'N/A';
    if (typeof addr === 'string') return addr;
    return `${addr.name || ''} (${addr.phone || ''}) - ${addr.addressLine1 || ''}, ${addr.city || ''}, ${addr.state || ''} ${addr.pincode || ''}`;
  };

  const filteredOrders = orderId ? orders.filter(o => o.id === orderId || o.orderId === orderId) : orders;

  if (loading && orders.length === 0) {
    return (
      <div className="pt-32 min-h-screen bg-white flex justify-center items-start">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="font-serif-luxury text-sm tracking-widest text-textSec uppercase">Loading your orders...</p>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="pt-24 min-h-screen bg-white">
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-textMain tracking-wide uppercase mb-10 text-left">Track Orders</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
            
            {/* Quick Links Sidebar */}
            <div className="bg-cardBg border border-borderLight rounded-2xl p-5 space-y-4">
              <div className="flex items-center space-x-3.5 pb-4 border-b border-borderLight">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center font-serif-luxury font-bold text-lg text-primary">
                  {user?.name?.[0]}
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-sm text-textMain truncate">{user?.name}</h4>
                  <p className="text-[10px] text-textSec truncate">{user?.email}</p>
                </div>
              </div>
              
              <div className="flex flex-col space-y-2 text-xs uppercase font-bold tracking-wider text-textSec">
                <Link to="/profile" className="px-3.5 py-2.5 hover:bg-black/5 rounded-xl transition-colors">My Details</Link>
                <Link to="/orders" className="px-3.5 py-2.5 bg-white border border-borderLight rounded-xl text-primary font-bold shadow-sm">Order Tracking</Link>
                <Link to="/wishlist" className="px-3.5 py-2.5 hover:bg-black/5 rounded-xl transition-colors">My Wishlist</Link>
              </div>
            </div>

            {/* No orders view */}
            <div className="md:col-span-2 text-center py-20 bg-cardBg rounded-2xl border border-borderLight border-dashed space-y-4">
              <p className="text-textSec text-sm">No orders found under your profile.</p>
              <Link
                to="/shop"
                className="inline-block px-8 py-3 bg-black text-white hover:bg-primary text-xs font-bold uppercase tracking-wider rounded-full transition-colors btn-premium-hover"
              >
                Browse Collection
              </Link>
            </div>

          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-textMain tracking-wide uppercase mb-10 text-left">Track Orders</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          
          {/* Quick Links Sidebar */}
          <div className="bg-cardBg border border-borderLight rounded-2xl p-5 space-y-4">
            <div className="flex items-center space-x-3.5 pb-4 border-b border-borderLight">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center font-serif-luxury font-bold text-lg text-primary">
                {user?.name?.[0]}
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-sm text-textMain truncate">{user?.name}</h4>
                <p className="text-[10px] text-textSec truncate">{user?.email}</p>
              </div>
            </div>
            
            <div className="flex flex-col space-y-2 text-xs uppercase font-bold tracking-wider text-textSec">
              <Link to="/profile" className="px-3.5 py-2.5 hover:bg-black/5 rounded-xl transition-colors">My Details</Link>
              <Link to="/orders" className="px-3.5 py-2.5 bg-white border border-borderLight rounded-xl text-primary font-bold shadow-sm">Order Tracking</Link>
              <Link to="/wishlist" className="px-3.5 py-2.5 hover:bg-black/5 rounded-xl transition-colors">My Wishlist</Link>
            </div>
          </div>

          {/* Orders Tracking List */}
          <div className="md:col-span-2 space-y-8">
            {filteredOrders.map((order) => {
              const statusStr = (order.orderStatus || order.status || 'placed').toLowerCase();
              return (
                <div 
                  key={order.id || order.orderId}
                  className="bg-cardBg border border-borderLight rounded-2xl overflow-hidden hover:shadow-luxury transition-shadow duration-300"
                >
                  {/* Header info */}
                  <div className="bg-textMain text-white p-5 flex flex-wrap gap-4 justify-between items-center text-xs tracking-wider uppercase">
                    <div className="space-y-1">
                      <span className="text-textSec text-[10px] block">Order Date</span>
                      <span className="font-bold flex items-center space-x-1.5">
                        <Calendar size={12} className="text-primary" />
                        <span>{new Date(order.date || Date.now()).toLocaleDateString()}</span>
                      </span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-textSec text-[10px] block">Order ID</span>
                      <span className="font-bold text-primary">{order.orderId || order.id}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-textSec text-[10px] block">Grand Total</span>
                      <span className="font-serif-luxury font-extrabold text-sm">{formatCurrency(order.total || order.totalAmount)}</span>
                    </div>
                  </div>

                  {/* Tracking Progress */}
                  <div className="p-6 border-b border-borderLight bg-white space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase tracking-widest text-textSec font-bold block">Status: <strong className="text-primary uppercase">{statusStr}</strong></span>
                      <span className="text-[10px] uppercase tracking-widest text-textSec font-bold block">Payment: <strong className="text-black uppercase">{order.paymentStatus || 'Pending'}</strong></span>
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-textSec">
                      <div className={`flex flex-col items-center space-y-2 ${['placed', 'confirmed', 'processing', 'shipped', 'delivered'].includes(statusStr) ? 'text-primary' : 'text-textSec'}`}>
                        <CheckCircle size={16} />
                        <span>Placed</span>
                      </div>
                      <div className={`flex-1 h-0.5 mx-2 ${['confirmed', 'processing', 'shipped', 'delivered'].includes(statusStr) ? 'bg-primary' : 'bg-borderLight'}`}></div>

                      <div className={`flex flex-col items-center space-y-2 ${['processing', 'shipped', 'delivered'].includes(statusStr) ? 'text-primary' : 'text-textSec'}`}>
                        <Package size={16} />
                        <span>Processing</span>
                      </div>
                      <div className={`flex-1 h-0.5 mx-2 ${['shipped', 'delivered'].includes(statusStr) ? 'bg-primary' : 'bg-borderLight'}`}></div>

                      <div className={`flex flex-col items-center space-y-2 ${['shipped', 'delivered'].includes(statusStr) ? 'text-primary' : 'text-textSec'}`}>
                        <Truck size={16} />
                        <span>Shipped</span>
                      </div>
                      <div className={`flex-1 h-0.5 mx-2 ${statusStr === 'delivered' ? 'bg-primary' : 'bg-borderLight'}`}></div>

                      <div className={`flex flex-col items-center space-y-2 ${statusStr === 'delivered' ? 'text-primary' : 'text-textSec'}`}>
                        <ShieldCheck size={16} />
                        <span>Delivered</span>
                      </div>
                    </div>
                  </div>

                  {/* Items list */}
                  <div className="p-6 space-y-4 bg-cardBg/45">
                    <span className="text-[10px] uppercase tracking-widest text-textSec font-bold block mb-2">Items Ordered</span>
                    {order.items?.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between gap-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-14 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                            <img src={item.image || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800'} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <h4 className="font-serif-luxury font-bold text-xs text-textMain line-clamp-1">{item.name}</h4>
                            <p className="text-[9px] text-textSec mt-0.5 uppercase">Size: {item.size || 'Free Size'} • Color: {item.color || 'Default'} • Qty: {item.quantity}</p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-textMain">{formatCurrency((item.price || 0) * (item.quantity || 1))}</span>
                      </div>
                    ))}
                  </div>

                  {/* Shipping coordinate */}
                  <div className="p-5 border-t border-borderLight bg-white text-xs text-textSec flex items-start space-x-2">
                    <MapPin size={14} className="text-primary mt-0.5 flex-shrink-0" />
                    <span>Destination: {formatAddress(order.shippingAddress)}</span>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>
    </div>
  );
};

export default Orders;
