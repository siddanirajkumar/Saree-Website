import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Mail, Lock, Loader2, ArrowRight, Sparkles, ArrowLeft } from 'lucide-react';
import { loginThunk, clearAuthError } from '../redux/store';
import { userService } from '../services/userService';
import { toast } from 'react-hot-toast';

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [mode, setMode] = useState('login'); // 'login' | 'forgot'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetLoading, setResetLoading] = useState(false);

  const { user, loading, error } = useSelector(state => state.auth);

  // Clear errors on load
  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  // Navigate if already logged in
  useEffect(() => {
    if (user) {
      navigate(user.admin ? '/admin' : '/profile');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const normalizedEmail = email.trim();
    if (!normalizedEmail || !password) {
      toast.error('Please enter both email and password');
      return;
    }

    try {
      const result = await dispatch(loginThunk({ email: normalizedEmail, password })).unwrap();
      toast.success(`Welcome back, ${result.name}`);
      navigate(result.admin ? '/admin' : '/profile');
    } catch (err) {
      toast.error(err || 'Authentication failed');
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error('Please enter your email address');
      return;
    }

    setResetLoading(true);
    try {
      await userService.resetPassword(email);
      toast.success('Password reset email sent! Please check your inbox.');
      setMode('login');
    } catch (err) {
      toast.error(err.message || 'Password reset failed');
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-white flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-cardBg border border-borderLight rounded-3xl p-8 sm:p-10 shadow-luxury space-y-8">
        
        {/* Title */}
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-widest text-primary font-bold flex items-center justify-center space-x-1">
            <Sparkles size={12} />
            <span>Atelier Account</span>
          </span>
          <h2 className="font-serif-luxury text-3xl font-bold uppercase tracking-wider text-textMain">
            {mode === 'login' ? 'Log In' : 'Reset Password'}
          </h2>
          <p className="text-xs text-textSec">
            {mode === 'login' 
              ? 'Access your luxury bookings, measurements, and privilege lists.' 
              : 'Create a new password to regain access to your account.'}
          </p>
        </div>

        {/* LOGIN MODE */}
        {mode === 'login' && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              
              {/* Email Input */}
              <div className="relative">
                <label htmlFor="logEmail" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    id="logEmail"
                    required
                    placeholder="name@example.com"
                    className="w-full bg-white border border-borderLight rounded-xl pl-10 pr-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Mail className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-textSec" size={14} />
                </div>
              </div>

              {/* Password Input */}
              <div className="relative">
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="logPass" className="block text-[10px] uppercase tracking-widest text-textSec font-bold">Password</label>
                  <button type="button" onClick={() => setMode('forgot')} className="text-[10px] uppercase tracking-widest text-primary hover:underline font-bold">Forgot?</button>
                </div>
                <div className="relative">
                  <input
                    type="password"
                    id="logPass"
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
                  <span>Authenticating session...</span>
                </>
              ) : (
                <>
                  <span>Access Profile</span>
                  <ArrowRight size={14} />
                </>
              )}
            </button>
          </form>
        )}

        {/* FORGOT PASSWORD MODE */}
        {mode === 'forgot' && (
          <form onSubmit={handleResetPassword} className="space-y-6">
            <div className="space-y-4">
              
              {/* Email Input */}
              <div className="relative">
                <label htmlFor="resetEmail" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    id="resetEmail"
                    required
                    placeholder="name@example.com"
                    className="w-full bg-white border border-borderLight rounded-xl pl-10 pr-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Mail className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-textSec" size={14} />
                </div>
              </div>

              {/* New Password Input */}
              <div className="relative">
                <label htmlFor="newPass" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">New Password</label>
                <div className="relative">
                  <input
                    type="password"
                    id="newPass"
                    required
                    placeholder="••••••••"
                    className="w-full bg-white border border-borderLight rounded-xl pl-10 pr-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                  <Lock className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-textSec" size={14} />
                </div>
              </div>

              {/* Confirm Password Input */}
              <div className="relative">
                <label htmlFor="confirmPass" className="block text-[10px] uppercase tracking-widest text-textSec font-bold mb-2">Confirm Password</label>
                <div className="relative">
                  <input
                    type="password"
                    id="confirmPass"
                    required
                    placeholder="••••••••"
                    className="w-full bg-white border border-borderLight rounded-xl pl-10 pr-4 py-2.5 text-xs tracking-wider focus:outline-none focus:border-primary"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <Lock className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-textSec" size={14} />
                </div>
              </div>

            </div>

            <button
              type="submit"
              disabled={resetLoading}
              className="w-full bg-black text-white hover:bg-primary py-3.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all duration-300 btn-premium-hover shadow-lg"
            >
              {resetLoading ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  <span>Resetting password...</span>
                </>
              ) : (
                <>
                  <span>Reset Password</span>
                  <ArrowRight size={14} />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('login');
                setEmail('');
                setNewPassword('');
                setConfirmPassword('');
              }}
              className="w-full text-primary hover:underline py-2 text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all"
            >
              <ArrowLeft size={14} />
              <span>Back to Login</span>
            </button>
          </form>
        )}

        {/* Footer */}
        <div className="text-center text-xs tracking-wide text-textSec border-t border-borderLight pt-6">
          <span>New to our Atelier? </span>
          <Link to="/register" className="text-primary hover:underline font-bold uppercase tracking-wider text-[10px] ml-1">Create Account</Link>
        </div>

        {/* Admin credentials help box */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 text-xs text-textMain leading-relaxed space-y-1 text-left">
          <p className="font-bold text-primary">Admin Access:</p>
          <p>Email: <code className="bg-white/80 px-1.5 py-0.5 rounded font-mono">raju123@gmail.com</code></p>
          <p>Password: <code className="bg-white/80 px-1.5 py-0.5 rounded font-mono">Raju@123</code></p>
        </div>

      </div>
    </div>
  );
};

export default Login;
