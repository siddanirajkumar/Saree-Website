import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { store, setUser } from './redux/store';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Orders from './pages/Orders';
import Wishlist from './pages/Wishlist';
import AdminPanel from './pages/AdminPanel';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import PrivacyPolicy from './pages/PrivacyPolicy';

// Helper to sync AuthContext with Redux Store
const AuthSync = () => {
  const { user, loading } = useAuth();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setUser(user));
  }, [user, dispatch]);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="font-serif-luxury text-sm tracking-widest uppercase text-textSec">Loading Atelier...</p>
        </div>
      </div>
    );
  }

  return null;
};

// Scroll to top helper on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const RequireAdmin = ({ children }) => {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) return null;

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!isAdmin && user.role !== 'admin' && !user.admin) {
    return <Navigate to="/profile" replace />;
  }

  return children;
};

// Layout Wrapper to conditionally hide components based on route
const Layout = ({ children }) => {
  const location = useLocation();
  const isCheckoutRoute = location.pathname === '/checkout';

  return (
    <div className="flex flex-col min-h-screen text-textMain">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      {!isCheckoutRoute && <Footer />}
      <WhatsAppFloat />
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <Router>
          <AuthSync />
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/my-orders" element={<Orders />} />
              <Route path="/my-orders/:orderId" element={<Orders />} />
              <Route path="/wishlist" element={<Wishlist />} />
              
              {/* Admin Routes */}
              <Route path="/admin" element={<RequireAdmin><AdminPanel /></RequireAdmin>} />
              <Route path="/admin/products" element={<RequireAdmin><AdminPanel defaultTab="list" /></RequireAdmin>} />
              <Route path="/admin/orders" element={<RequireAdmin><AdminPanel defaultTab="orders" /></RequireAdmin>} />
              <Route path="/admin/users" element={<RequireAdmin><AdminPanel defaultTab="users" /></RequireAdmin>} />
              
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              {/* Fallback redirect */}
              <Route path="*" element={<Home />} />
            </Routes>
          </Layout>
          <Toaster 
            position="bottom-left"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#111111',
                color: '#FFFFFF',
                fontSize: '12px',
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.05)',
                padding: '12px 18px'
              },
              success: {
                iconTheme: {
                  primary: '#FF2E7A',
                  secondary: '#FFFFFF'
                }
              }
            }}
          />
        </Router>
      </AuthProvider>
    </Provider>
  );
}

export default App;
