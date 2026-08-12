import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Search, Heart, ShoppingBag, User, Menu, X, ChevronDown, LogOut, ArrowRight, ShieldCheck } from 'lucide-react';
import { logoutThunk } from '../redux/store';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const profileRef = useRef(null);
  const megaMenuRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const user = useSelector(state => state.auth.user);
  const cartItems = useSelector(state => state.cart.items);
  const wishlistItems = useSelector(state => state.wishlist.items);

  // Cart total items
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Scroll logic for transparency/solid transitions
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target)) {
        setIsMegaMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close menus on path changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMegaMenuOpen(false);
    setIsProfileOpen(false);
    setIsSearchOpen(false);
  }, [location]);

  const handleLogout = async () => {
    await dispatch(logoutThunk());
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  // Check if current page should have a transparent navbar overlay (e.g. Home page)
  const isHomePage = location.pathname === '/';
  const navbarBgClass = isScrolled 
    ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-borderLight' 
    : isHomePage 
      ? 'bg-transparent text-white' 
      : 'bg-white text-textMain border-b border-borderLight';

  const logoColorClass = isScrolled ? 'text-primary' : isHomePage ? 'text-white' : 'text-primary';
  const navLinkColorClass = isScrolled ? 'text-textMain' : isHomePage ? 'text-white' : 'text-textMain';

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ease-in-out ${navbarBgClass}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Mobile Menu Toggle */}
            <div className="flex lg:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                className="p-2 hover:opacity-80 transition-opacity"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Logo */}
            <div className="flex-1 lg:flex-initial flex justify-center lg:justify-start">
              <Link to="/" className="flex items-center space-x-2">
                <span className={`font-serif-luxury text-2xl sm:text-3xl font-extrabold tracking-widest uppercase transition-colors duration-300 ${logoColorClass}`}>
                  GG FASHION
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-8 items-center h-full">
              <Link to="/" className={`text-sm font-medium uppercase tracking-wider nav-link-hover transition-colors ${navLinkColorClass}`}>
                Home
              </Link>
              
              {/* Mega Menu Trigger */}
              <div className="relative h-full flex items-center" ref={megaMenuRef}>
                <button
                  onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                  className={`flex items-center space-x-1 text-sm font-medium uppercase tracking-wider nav-link-hover transition-colors focus:outline-none ${navLinkColorClass}`}
                >
                  <span>Collections</span>
                  <ChevronDown size={14} className={`transform transition-transform duration-300 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Mega Menu Dropdown */}
                <AnimatePresence>
                  {isMegaMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      transition={{ duration: 0.3 }}
                      className="absolute top-20 left-1/2 transform -translate-x-1/2 w-screen max-w-4xl bg-white text-textMain shadow-luxury border border-borderLight rounded-2xl overflow-hidden z-50 p-8 grid grid-cols-4 gap-8"
                    >
                      <div>
                        <h4 className="font-serif-luxury font-bold text-base text-primary uppercase tracking-wider border-b border-borderLight pb-2 mb-4">Sarees</h4>
                        <ul className="space-y-2 text-sm text-textSec">
                          <li><Link to="/shop?category=silk" className="hover:text-primary transition-colors block py-1">Royal Silk Banarasi</Link></li>
                          <li><Link to="/shop?category=wedding" className="hover:text-primary transition-colors block py-1">Heritage Bridal Kanjivaram</Link></li>
                          <li><Link to="/shop?category=designer" className="hover:text-primary transition-colors block py-1">Organza Couture</Link></li>
                          <li><Link to="/shop?category=designer" className="hover:text-primary transition-colors block py-1">Lucknowi Chikankari</Link></li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-serif-luxury font-bold text-base text-primary uppercase tracking-wider border-b border-borderLight pb-2 mb-4">Occasions</h4>
                        <ul className="space-y-2 text-sm text-textSec">
                          <li><Link to="/shop?occasion=wedding" className="hover:text-primary transition-colors block py-1">Grand Wedding</Link></li>
                          <li><Link to="/shop?occasion=reception" className="hover:text-primary transition-colors block py-1">Royal Reception</Link></li>
                          <li><Link to="/shop?occasion=cocktail" className="hover:text-primary transition-colors block py-1">Cocktail Soiree</Link></li>
                          <li><Link to="/shop?occasion=festival" className="hover:text-primary transition-colors block py-1">Festive Luxury</Link></li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-serif-luxury font-bold text-base text-primary uppercase tracking-wider border-b border-borderLight pb-2 mb-4">Fusion & More</h4>
                        <ul className="space-y-2 text-sm text-textSec">
                          <li><Link to="/shop?category=lehengas" className="hover:text-primary transition-colors block py-1">Luxury Lehengas</Link></li>
                          <li><Link to="/shop?category=gowns" className="hover:text-primary transition-colors block py-1">Editorial Saree Gowns</Link></li>
                          <li><Link to="/shop?category=gowns" className="hover:text-primary transition-colors block py-1">Shimmer Cocktail Sarees</Link></li>
                        </ul>
                      </div>
                      {/* Image Feature */}
                      <div className="relative rounded-xl overflow-hidden group">
                        <img 
                          src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=400" 
                          alt="Luxury bridal collection" 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-4">
                          <span className="text-white text-xs font-semibold tracking-wider uppercase opacity-85">New Season</span>
                          <h5 className="font-serif-luxury text-white text-base font-bold mb-2">Heritage Couture</h5>
                          <Link to="/shop" className="text-primary text-xs font-semibold hover:underline flex items-center space-x-1 text-white">
                            <span>Shop The Look</span>
                            <ArrowRight size={12} />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link to="/shop" className={`text-sm font-medium uppercase tracking-wider nav-link-hover transition-colors ${navLinkColorClass}`}>
                Shop Collection
              </Link>
              {(user?.role === 'admin' || user?.admin) && (
                <Link to="/admin" className={`text-sm font-medium uppercase tracking-wider nav-link-hover transition-colors ${navLinkColorClass}`}>
                  Admin Dashboard
                </Link>
              )}
              <Link to="/about" className={`text-sm font-medium uppercase tracking-wider nav-link-hover transition-colors ${navLinkColorClass}`}>
                Our Story
              </Link>
              <Link to="/contact" className={`text-sm font-medium uppercase tracking-wider nav-link-hover transition-colors ${navLinkColorClass}`}>
                Contact
              </Link>
            </nav>

            {/* Navigation Icons */}
            <div className="flex items-center space-x-6">
              {/* Search Toggle */}
              <button 
                onClick={() => setIsSearchOpen(true)}
                className={`p-1.5 rounded-full hover:bg-black/5 transition-colors focus:outline-none ${navLinkColorClass}`}
                aria-label="Search"
              >
                <Search size={21} />
              </button>

              {/* Wishlist Link */}
              <Link 
                to="/wishlist" 
                className={`p-1.5 rounded-full hover:bg-black/5 transition-colors relative block ${navLinkColorClass}`}
                aria-label="Wishlist"
              >
                <Heart size={21} />
                {wishlistItems.length > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center scale-90">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>

              {/* Cart Link */}
              <Link 
                to="/cart" 
                className={`p-1.5 rounded-full hover:bg-black/5 transition-colors relative block ${navLinkColorClass}`}
                aria-label="Cart"
              >
                <ShoppingBag size={21} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center scale-90">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* User Dropdown */}
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className={`p-1.5 rounded-full hover:bg-black/5 transition-colors focus:outline-none flex items-center space-x-1 ${navLinkColorClass}`}
                  aria-label="Profile Menu"
                >
                  <User size={21} />
                  {user && (
                    <span className="hidden sm:inline text-xs font-semibold max-w-[80px] truncate">
                      {(user.role === 'admin' || user.admin) ? 'Admin Panel' : (user.name?.split(' ')[0] || 'Profile')}
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-3 w-56 bg-white text-textMain rounded-xl shadow-luxury border border-borderLight overflow-hidden z-50 py-1"
                    >
                      {user ? (
                        <>
                          <div className="px-4 py-3 border-b border-borderLight">
                            <p className="text-xs text-textSec">Signed in as</p>
                            <p className="text-sm font-bold truncate">{user.name || user.email}</p>
                            <p className="text-xs text-textSec truncate">{user.email}</p>
                            {(user.role === 'admin' || user.admin) && (
                              <span className="inline-block px-2 py-0.5 mt-1 bg-purple-100 text-purple-800 text-[9px] font-bold rounded uppercase">
                                Administrator
                              </span>
                            )}
                          </div>
                          {(user.role === 'admin' || user.admin) && (
                            <Link 
                              to="/admin" 
                              className="flex items-center space-x-2 px-4 py-2 text-sm text-primary hover:bg-cardBg font-bold transition-colors"
                            >
                              <ShieldCheck size={16} />
                              <span>Admin Dashboard</span>
                            </Link>
                          )}
                          <Link 
                            to="/profile" 
                            className="flex items-center space-x-2 px-4 py-2 text-sm hover:bg-cardBg transition-colors"
                          >
                            <User size={16} className="text-textSec" />
                            <span>My Profile</span>
                          </Link>
                          <Link 
                            to="/orders" 
                            className="flex items-center space-x-2 px-4 py-2 text-sm hover:bg-cardBg transition-colors"
                          >
                            <ShieldCheck size={16} className="text-textSec" />
                            <span>Track Orders</span>
                          </Link>
                          <hr className="border-borderLight" />
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center space-x-2 px-4 py-2 text-sm hover:bg-red-50 text-red-600 transition-colors text-left"
                          >
                            <LogOut size={16} />
                            <span>Sign Out</span>
                          </button>
                        </>
                      ) : (
                        <>
                          <div className="px-4 py-3 border-b border-borderLight text-center">
                            <p className="text-xs text-textSec mb-2">Access your luxury profile</p>
                            <Link 
                              to="/login"
                              className="block w-full py-1.5 bg-black text-white hover:bg-primary transition-colors text-center text-xs font-bold rounded-lg"
                            >
                              Log In
                            </Link>
                          </div>
                          <Link 
                            to="/register" 
                            className="block px-4 py-2 text-sm text-center hover:bg-cardBg text-primary font-semibold transition-colors"
                          >
                            Create an Account
                          </Link>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center px-4"
          >
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-8 right-8 text-white hover:text-primary transition-colors p-2"
            >
              <X size={32} />
            </button>
            <div className="w-full max-w-3xl">
              <form onSubmit={handleSearchSubmit} className="relative border-b-2 border-white/30 pb-4">
                <input 
                  type="text" 
                  placeholder="SEARCH FOR HERITAGE SAREES, LEHENGAS, COUTURE..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-white font-serif-luxury text-xl sm:text-3xl placeholder-white/40 focus:outline-none tracking-wider py-2 uppercase"
                  autoFocus
                />
                <button type="submit" className="absolute right-0 top-1/2 transform -translate-y-1/2 text-white hover:text-primary transition-colors">
                  <Search size={28} />
                </button>
              </form>
              <div className="mt-8 text-white/50 text-sm tracking-widest uppercase">
                <span className="text-white">Suggested:</span>
                <Link to="/shop?category=silk" className="ml-4 hover:text-white transition-colors">Banarasi Silk</Link>
                <Link to="/shop?category=wedding" className="ml-4 hover:text-white transition-colors">Bridal Collection</Link>
                <Link to="/shop?category=lehengas" className="ml-4 hover:text-white transition-colors">Zardozi Lehengas</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-y-0 left-0 w-80 bg-white shadow-luxury z-50 p-6 flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between border-b border-borderLight pb-4 mb-6">
                <span className="font-serif-luxury text-xl font-bold tracking-widest text-primary">GG FASHION</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-1 hover:text-primary">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <Link to="/" className="block text-base font-medium tracking-wide uppercase hover:text-primary transition-colors py-2 border-b border-borderLight/30">Home</Link>
                <Link to="/shop" className="block text-base font-medium tracking-wide uppercase hover:text-primary transition-colors py-2 border-b border-borderLight/30">Shop Collection</Link>
                {user?.admin && (
                  <Link to="/admin" className="block text-base font-medium tracking-wide uppercase hover:text-primary transition-colors py-2 border-b border-borderLight/30">Admin Dashboard</Link>
                )}
                <div>
                  <span className="block text-xs font-semibold text-textSec uppercase tracking-widest mb-2 mt-4">Categories</span>
                  <div className="pl-4 space-y-2">
                    <Link to="/shop?category=silk" className="block text-sm text-textSec hover:text-primary transition-colors py-1">Royal Silk</Link>
                    <Link to="/shop?category=wedding" className="block text-sm text-textSec hover:text-primary transition-colors py-1">Heritage Bridal</Link>
                    <Link to="/shop?category=designer" className="block text-sm text-textSec hover:text-primary transition-colors py-1">Couture Saree</Link>
                    <Link to="/shop?category=lehengas" className="block text-sm text-textSec hover:text-primary transition-colors py-1">Luxury Lehenga</Link>
                    <Link to="/shop?category=gowns" className="block text-sm text-textSec hover:text-primary transition-colors py-1">Editorial Gown</Link>
                  </div>
                </div>
                <Link to="/about" className="block text-base font-medium tracking-wide uppercase hover:text-primary transition-colors py-2 border-b border-borderLight/30 mt-4">Our Story</Link>
                <Link to="/contact" className="block text-base font-medium tracking-wide uppercase hover:text-primary transition-colors py-2 border-b border-borderLight/30">Contact</Link>
              </div>
            </div>

            <div className="border-t border-borderLight pt-6">
              {user ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-textSec">Signed in as</p>
                      <p className="text-sm font-bold">{user.admin ? 'Admin Panel' : user.name}</p>
                    </div>
                    <button onClick={handleLogout} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                      <LogOut size={20} />
                    </button>
                  </div>
                  {user.admin && (
                    <Link 
                      to="/admin" 
                      className="block py-3 text-center bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <Link 
                    to="/login" 
                    className="py-2 border border-black hover:bg-black hover:text-white transition-all text-center text-sm font-semibold rounded-lg"
                  >
                    Log In
                  </Link>
                  <Link 
                    to="/register" 
                    className="py-2 bg-primary text-white hover:bg-accent transition-colors text-center text-sm font-semibold rounded-lg"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
