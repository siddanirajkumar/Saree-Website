import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { User, Mail, Lock, Phone, Loader2, ArrowRight, Sparkles } from 'lucide-react';
import { registerThunk, clearAuthError } from '../redux/store';
import { toast } from 'react-hot-toast';

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const { user, loading, error } = useSelector(state => state.auth);

  // Clear errors on load
  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  // Navigate if already logged in
  useEffect(() => {
    if (user) {
      navigate(user.admin || user.role === 'admin' ? '/admin' : '/profile');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password) {
      toast.error('Please fill in all registration fields');
      return;
    }

    try {
      const result = await dispatch(registerThunk({ email, password, name, phone })).unwrap();
      toast.success(`Welcome to the Atelier, ${result.name}`);
      navigate(result.admin || result.role === 'admin' ? '/admin' : '/profile');
    } catch (err) {
      toast.error(err || 'Registration failed');
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-white flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-cardBg border border-borderLight rounded-3xl p-8 sm:p-10 shadow-luxury space-y-8">
        
        {/* Title */}
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-widest text-primary font-bold flex items-center justify-center space-x-1">
            <Sparkles size={12} />
            <span>Join Couture Circle</span>
          </span>
          <h2 className="font-serif-luxury text-3xl font-bold uppercase tracking-wider text-textMain">Register</h2>
          <p className="text-xs text-textSec">Create a profile to track measurements, drapes, and royal invoices.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            
            {/* Name Input */}
            <div className="relative">
              <label htmlFor="regName" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  id="regName"
                  required
                  placeholder="Raj Kumar"
                  className="w-full bg-white border border-borderLight rounded-xl pl-10 pr-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <User className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-textSec" size={14} />
              </div>
            </div>

            {/* Email Input */}
            <div className="relative">
              <label htmlFor="regEmail" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  id="regEmail"
                  required
                  placeholder="name@example.com"
                  className="w-full bg-white border border-borderLight rounded-xl pl-10 pr-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Mail className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-textSec" size={14} />
              </div>
            </div>

            {/* Phone Input */}
            <div className="relative">
              <label htmlFor="regPhone" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Phone Number</label>
              <div className="relative">
                <input
                  type="tel"
                  id="regPhone"
                  placeholder="9876543210"
                  className="w-full bg-white border border-borderLight rounded-xl pl-10 pr-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <Phone className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-textSec" size={14} />
              </div>
            </div>

            {/* Password Input */}
            <div className="relative">
              <label htmlFor="regPass" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Password</label>
              <div className="relative">
                <input
                  type="password"
                  id="regPass"
                  required
                  placeholder="••••••••"
                  className="w-full bg-white border border-borderLight rounded-xl pl-10 pr-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Lock className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-textSec" size={14} />
              </div>
            </div>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white hover:bg-primary py-3.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all duration-300 btn-premium-hover shadow-lg"
          >
            {loading ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                <span>Creating profile...</span>
              </>
            ) : (
              <>
                <span>Register Account</span>
                <ArrowRight size={14} />
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center text-xs tracking-wide text-textSec border-t border-borderLight pt-6">
          <span>Already registered? </span>
          <Link to="/login" className="text-primary hover:underline font-bold uppercase tracking-wider text-[10px] ml-1">Log In</Link>
        </div>

      </div>
    </div>
  );
};

export default Register;
