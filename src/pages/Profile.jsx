import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { User, Phone, MapPin, Loader2, Save, ShoppingBag, ShieldCheck } from 'lucide-react';
import { updateProfileThunk } from '../redux/store';
import { toast } from 'react-hot-toast';

const Profile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector(state => state.auth.user);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');
  const [isSaving, setIsSaving] = useState(false);

  // Sync form fields when user loads
  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setPhone(user.phone || '');
      setAddress(user.address || '');
    } else {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      await dispatch(updateProfileThunk({ name, phone, address })).unwrap();
      toast.success('Atelier profile details saved.');
    } catch (err) {
      toast.error(err || 'Failed to update details');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-textMain tracking-wide uppercase mb-10 text-left">Your Account Profile</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          
          {/* Quick links Sidebar */}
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
              <Link to="/profile" className="px-3.5 py-2.5 bg-white border border-borderLight rounded-xl text-primary font-bold shadow-sm">My Details</Link>
              <Link to="/orders" className="px-3.5 py-2.5 hover:bg-black/5 rounded-xl transition-colors">Order Tracking</Link>
              <Link to="/wishlist" className="px-3.5 py-2.5 hover:bg-black/5 rounded-xl transition-colors">My Wishlist ({useSelector(state => state.wishlist.items.length)})</Link>
            </div>
          </div>

          {/* Form area */}
          <div className="md:col-span-2 bg-cardBg border border-borderLight rounded-2xl p-6 sm:p-8">
            <form onSubmit={handleUpdate} className="space-y-6">
              <h3 className="font-serif-luxury text-lg font-bold uppercase tracking-wide text-textMain border-b border-borderLight pb-3">Atelier Information</h3>

              <div className="space-y-4">
                {/* Full name */}
                <div>
                  <label htmlFor="profName" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Display Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      id="profName"
                      required
                      placeholder="Royal Guest"
                      className="w-full bg-white border border-borderLight rounded-xl pl-10 pr-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    <User className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-textSec" size={14} />
                  </div>
                </div>

                {/* Phone contact */}
                <div>
                  <label htmlFor="profPhone" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Phone Contact</label>
                  <div className="relative">
                    <input
                      type="tel"
                      id="profPhone"
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full bg-white border border-borderLight rounded-xl pl-10 pr-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                    <Phone className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-textSec" size={14} />
                  </div>
                </div>

                {/* Default delivery address */}
                <div>
                  <label htmlFor="profAddress" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Atelier Delivery Address</label>
                  <div className="relative">
                    <textarea
                      id="profAddress"
                      rows={3}
                      placeholder="Your luxury delivery address coordinates..."
                      className="w-full bg-white border border-borderLight rounded-xl pl-10 pr-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                    <MapPin className="absolute left-3.5 top-4 text-textSec" size={14} />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="w-full bg-black text-white hover:bg-primary py-3.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all duration-300 btn-premium-hover shadow-lg"
              >
                {isSaving ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    <span>Saving configurations...</span>
                  </>
                ) : (
                  <>
                    <Save size={14} />
                    <span>Save Atelier Details</span>
                  </>
                )}
              </button>

            </form>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Profile;
