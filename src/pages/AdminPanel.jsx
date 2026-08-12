import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Plus, 
  List, 
  ShoppingBag, 
  Users as UsersIcon, 
  UploadCloud, 
  Edit, 
  Trash2, 
  X, 
  Check, 
  Search, 
  Eye, 
  RefreshCw, 
  Sparkles, 
  DollarSign, 
  Package, 
  Clock, 
  CheckCircle, 
  AlertTriangle 
} from 'lucide-react';
import { productService } from '../services/productService';
import { orderService } from '../services/orderService';
import { userService } from '../services/userService';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const ADMIN_TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'add', label: 'Add Product', icon: Plus },
  { id: 'list', label: 'Products', icon: List },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'users', label: 'Users', icon: UsersIcon }
];

const PRODUCT_CATEGORIES = [
  { id: 'silk', label: 'Royal Silk' },
  { id: 'wedding', label: 'Heritage Bridal' },
  { id: 'designer', label: 'Couture Saree' },
  { id: 'lehengas', label: 'Luxury Lehenga' },
  { id: 'gowns', label: 'Editorial Gown' }
];

const SIZE_OPTIONS = ['S', 'M', 'L', 'XL', 'XXL', 'Unstitched', 'Custom Sizing'];
const ORDER_STATUSES = ['placed', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
const PAYMENT_STATUSES = ['pending', 'completed', 'failed', 'refunded'];

const EMPTY_PRODUCT_FORM = {
  name: '',
  description: '',
  category: 'silk',
  fabric: 'Pure Katan Silk',
  color: 'Crimson Red',
  price: '',
  originalPrice: '',
  stock: '10',
  sku: '',
  featured: false,
  active: true
};

const AdminPanel = ({ defaultTab = 'dashboard' }) => {
  const navigate = useNavigate();
  const currentUser = useSelector((state) => state.auth.user);

  const [activeTab, setActiveTab] = useState(defaultTab);
  const [loading, setLoading] = useState(true);

  // Firestore Data States
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [usersList, setUsersList] = useState([]);

  // Product Form State
  const [productForm, setProductForm] = useState({ ...EMPTY_PRODUCT_FORM });
  const [selectedSizes, setSelectedSizes] = useState(['M', 'L']);
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Modals State
  const [editProduct, setEditProduct] = useState(null);
  const [viewOrder, setViewOrder] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Search & Filter States
  const [productSearch, setProductSearch] = useState('');
  const [orderSearch, setOrderSearch] = useState('');
  const [userSearch, setUserSearch] = useState('');

  useEffect(() => {
    if (defaultTab) {
      setActiveTab(defaultTab);
    }
  }, [defaultTab]);

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    if (!currentUser.admin && currentUser.role !== 'admin') {
      navigate('/profile');
      return;
    }
    loadData();
  }, [currentUser, navigate]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [prods, ords, usrs] = await Promise.all([
        productService.getProducts(),
        orderService.getAllOrders(),
        userService.getAllUsers()
      ]);
      setProducts(prods || []);
      setOrders(ords || []);
      setUsersList(usrs || []);
    } catch (err) {
      console.error('Error loading admin data:', err);
      toast.error('Failed to load live data from Firestore.');
    } finally {
      setLoading(false);
    }
  };

  // ---- Image Upload Handlers ----
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    setImageFiles(prev => [...prev, ...files]);
    const previews = files.map(file => URL.createObjectURL(file));
    setImagePreviews(prev => [...prev, ...previews]);
  };

  const handleRemovePreview = (index) => {
    setImageFiles(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleToggleSize = (size) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const handleFormChange = (key, value) => {
    setProductForm(prev => ({ ...prev, [key]: value }));
  };

  // ---- Add Product to Firestore & Storage ----
  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price) {
      toast.error('Product name and price are required.');
      return;
    }

    setIsSubmitting(true);
    try {
      const newProd = await productService.addProduct({
        ...productForm,
        sizes: selectedSizes,
        price: Number(productForm.price),
        originalPrice: Number(productForm.originalPrice || productForm.price),
        stock: Number(productForm.stock || 10)
      }, imageFiles);

      toast.success(`Product "${newProd.name}" added successfully to Firestore!`);
      setProductForm({ ...EMPTY_PRODUCT_FORM });
      setSelectedSizes(['M', 'L']);
      setImageFiles([]);
      setImagePreviews([]);
      setActiveTab('list');
      loadData();
    } catch (err) {
      console.error('Add product error:', err);
      toast.error(err.message || 'Failed to add product');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ---- Edit Product ----
  const handleSaveEditProduct = async () => {
    if (!editProduct) return;
    setIsSubmitting(true);
    try {
      await productService.updateProduct(editProduct.id, {
        name: editProduct.name,
        description: editProduct.description,
        category: editProduct.category,
        price: Number(editProduct.price),
        originalPrice: Number(editProduct.originalPrice || editProduct.price),
        stock: Number(editProduct.stock || 0),
        fabric: editProduct.fabric,
        color: editProduct.color,
        active: editProduct.active,
        featured: editProduct.featured
      });
      toast.success('Product updated in Firestore!');
      setEditProduct(null);
      loadData();
    } catch (err) {
      toast.error(err.message || 'Failed to update product');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ---- Delete Product ----
  const handleDeleteProduct = async (id) => {
    try {
      await productService.deleteProduct(id);
      toast.success('Product deleted from Firestore!');
      setDeleteConfirm(null);
      loadData();
    } catch (err) {
      toast.error('Failed to delete product');
    }
  };

  // ---- Update Order Status ----
  const handleUpdateOrderStatus = async (orderId, orderStatus, paymentStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, { orderStatus, paymentStatus });
      toast.success(`Order status updated to "${orderStatus}"`);
      loadData();
    } catch (err) {
      toast.error('Failed to update order status');
    }
  };

  // ---- Seed Catalog ----
  const handleSeedCatalog = async () => {
    setIsSubmitting(true);
    try {
      await productService.seedInitialProducts();
      toast.success('Initial sarees catalog seeded into Firestore!');
      loadData();
    } catch (err) {
      toast.error('Seeding failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ---- Calculate Dashboard Statistics ----
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || o.totalAmount || 0), 0);
  const pendingOrdersCount = orders.filter(o => ['placed', 'confirmed', 'processing'].includes((o.orderStatus || o.status || '').toLowerCase())).length;
  const deliveredOrdersCount = orders.filter(o => (o.orderStatus || o.status || '').toLowerCase() === 'delivered').length;

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val || 0);

  const filteredProductsList = products.filter(p => 
    p.name.toLowerCase().includes(productSearch.toLowerCase()) || 
    p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  const filteredOrdersList = orders.filter(o => 
    (o.id || '').toLowerCase().includes(orderSearch.toLowerCase()) || 
    (o.customer?.name || '').toLowerCase().includes(orderSearch.toLowerCase()) || 
    (o.customer?.email || '').toLowerCase().includes(orderSearch.toLowerCase())
  );

  const filteredUsersList = usersList.filter(u => 
    (u.name || '').toLowerCase().includes(userSearch.toLowerCase()) || 
    (u.email || '').toLowerCase().includes(userSearch.toLowerCase())
  );

  return (
    <div className="pt-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-borderLight pb-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-primary font-bold flex items-center space-x-1">
              <Sparkles size={14} />
              <span>Backend Management</span>
            </span>
            <h1 className="font-serif-luxury text-3xl font-bold uppercase tracking-wider text-textMain mt-1">
              Admin Atelier Dashboard
            </h1>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleSeedCatalog}
              disabled={isSubmitting}
              className="px-4 py-2 bg-cardBg border border-borderLight text-textMain hover:bg-black/5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
            >
              Seed Catalog
            </button>
            <button
              onClick={loadData}
              className="p-2.5 bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-xl transition-all"
              title="Refresh Firestore Data"
            >
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center space-x-2 border-b border-borderLight overflow-x-auto pb-4 mb-8">
          {ADMIN_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id === 'dashboard') navigate('/admin');
                  else navigate(`/admin/${tab.id}`);
                }}
                className={`flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  isActive 
                    ? 'bg-black text-white shadow-luxury' 
                    : 'bg-cardBg border border-borderLight text-textSec hover:text-textMain'
                }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: DASHBOARD OVERVIEW */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              
              <div className="bg-cardBg border border-borderLight rounded-2xl p-6 space-y-2">
                <div className="flex items-center justify-between text-primary">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-textSec">Total Products</span>
                  <Package size={20} />
                </div>
                <h3 className="font-serif-luxury text-3xl font-bold text-textMain">{products.length}</h3>
                <p className="text-xs text-textSec">Active products in catalog</p>
              </div>

              <div className="bg-cardBg border border-borderLight rounded-2xl p-6 space-y-2">
                <div className="flex items-center justify-between text-primary">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-textSec">Registered Users</span>
                  <UsersIcon size={20} />
                </div>
                <h3 className="font-serif-luxury text-3xl font-bold text-textMain">{usersList.length}</h3>
                <p className="text-xs text-textSec">Registered customer accounts</p>
              </div>

              <div className="bg-cardBg border border-borderLight rounded-2xl p-6 space-y-2">
                <div className="flex items-center justify-between text-primary">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-textSec">Total Orders</span>
                  <ShoppingBag size={20} />
                </div>
                <h3 className="font-serif-luxury text-3xl font-bold text-textMain">{orders.length}</h3>
                <p className="text-xs text-textSec">{pendingOrdersCount} pending / {deliveredOrdersCount} delivered</p>
              </div>

              <div className="bg-cardBg border border-borderLight rounded-2xl p-6 space-y-2 sm:col-span-2 lg:col-span-3">
                <div className="flex items-center justify-between text-primary">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-textSec">Total Gross Revenue</span>
                  <DollarSign size={20} />
                </div>
                <h3 className="font-serif-luxury text-4xl font-bold text-primary">{formatCurrency(totalRevenue)}</h3>
                <p className="text-xs text-textSec">Calculated dynamically from real Firestore order records</p>
              </div>

            </div>

            {/* Quick Actions */}
            <div className="bg-cardBg border border-borderLight rounded-2xl p-6 space-y-4">
              <h3 className="font-serif-luxury text-lg font-bold uppercase tracking-wider text-textMain">Quick Atelier Actions</h3>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setActiveTab('add')}
                  className="px-6 py-3 bg-black text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-primary transition-all flex items-center space-x-2"
                >
                  <Plus size={14} />
                  <span>Add New Saree Product</span>
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="px-6 py-3 bg-white border border-borderLight text-textMain text-xs font-bold uppercase tracking-wider rounded-xl hover:border-primary transition-all flex items-center space-x-2"
                >
                  <ShoppingBag size={14} />
                  <span>Manage All Customer Orders ({orders.length})</span>
                </button>
                <button
                  onClick={() => setActiveTab('users')}
                  className="px-6 py-3 bg-white border border-borderLight text-textMain text-xs font-bold uppercase tracking-wider rounded-xl hover:border-primary transition-all flex items-center space-x-2"
                >
                  <UsersIcon size={14} />
                  <span>View Registered Customers ({usersList.length})</span>
                </button>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: ADD PRODUCT */}
        {activeTab === 'add' && (
          <div className="max-w-3xl bg-cardBg border border-borderLight rounded-2xl p-8 space-y-6">
            <h3 className="font-serif-luxury text-xl font-bold uppercase tracking-wider text-textMain border-b border-borderLight pb-4">
              Add New Product (Firestore & Storage)
            </h3>

            <form onSubmit={handleAddProduct} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-textSec mb-2">Product Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kanchipuram Pure Silk Saree"
                    className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary"
                    value={productForm.name}
                    onChange={(e) => handleFormChange('name', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-textSec mb-2">Category *</label>
                  <select
                    className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary"
                    value={productForm.category}
                    onChange={(e) => handleFormChange('category', e.target.value)}
                  >
                    {PRODUCT_CATEGORIES.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-textSec mb-2">Price (₹) *</label>
                  <input
                    type="number"
                    required
                    placeholder="4999"
                    className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary"
                    value={productForm.price}
                    onChange={(e) => handleFormChange('price', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-textSec mb-2">Original Price (M.R.P ₹)</label>
                  <input
                    type="number"
                    placeholder="5999"
                    className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary"
                    value={productForm.originalPrice}
                    onChange={(e) => handleFormChange('originalPrice', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-textSec mb-2">Fabric</label>
                  <input
                    type="text"
                    placeholder="Pure Katan Silk"
                    className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary"
                    value={productForm.fabric}
                    onChange={(e) => handleFormChange('fabric', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-textSec mb-2">Color</label>
                  <input
                    type="text"
                    placeholder="Crimson Red"
                    className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary"
                    value={productForm.color}
                    onChange={(e) => handleFormChange('color', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-textSec mb-2">Stock Quantity</label>
                  <input
                    type="number"
                    placeholder="10"
                    className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary"
                    value={productForm.stock}
                    onChange={(e) => handleFormChange('stock', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-textSec mb-2">SKU Code</label>
                  <input
                    type="text"
                    placeholder="SAR-001"
                    className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary"
                    value={productForm.sku}
                    onChange={(e) => handleFormChange('sku', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-textSec mb-2">Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe the saree weave, embroidery, and details..."
                  className="w-full bg-white border border-borderLight rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-primary"
                  value={productForm.description}
                  onChange={(e) => handleFormChange('description', e.target.value)}
                />
              </div>

              {/* Sizes Selector */}
              <div>
                <label className="block text-[10px] uppercase font-bold text-textSec mb-2">Available Sizes</label>
                <div className="flex flex-wrap gap-2">
                  {SIZE_OPTIONS.map(size => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => handleToggleSize(size)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        selectedSizes.includes(size)
                          ? 'bg-black text-white'
                          : 'bg-white border border-borderLight text-textSec hover:border-primary'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Firebase Storage Image Upload */}
              <div>
                <label className="block text-[10px] uppercase font-bold text-textSec mb-2">Product Images (Uploads to Firebase Storage)</label>
                <div className="border-2 border-dashed border-borderLight rounded-2xl p-6 text-center space-y-3 bg-white">
                  <UploadCloud size={32} className="mx-auto text-primary" />
                  <p className="text-xs text-textSec">Click to select saree photos to upload to Storage</p>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    id="admin-image-input"
                  />
                  <button
                    type="button"
                    onClick={() => document.getElementById('admin-image-input')?.click()}
                    className="px-5 py-2 bg-cardBg border border-borderLight text-textMain text-xs font-bold uppercase rounded-xl hover:bg-black/5"
                  >
                    Browse Local Files
                  </button>
                </div>

                {/* Previews */}
                {imagePreviews.length > 0 && (
                  <div className="flex flex-wrap gap-3 mt-4">
                    {imagePreviews.map((url, idx) => (
                      <div key={idx} className="relative w-20 h-24 rounded-xl overflow-hidden border border-borderLight group">
                        <img src={url} alt="Preview" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemovePreview(idx)}
                          className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full opacity-90 hover:opacity-100"
                        >
                          <X size={10} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-black text-white hover:bg-primary py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-luxury"
              >
                {isSubmitting ? 'Uploading to Firebase Storage & Saving Firestore Doc...' : 'Add Product to Firestore'}
              </button>

            </form>
          </div>
        )}

        {/* TAB 3: PRODUCTS LIST & EDIT/DELETE */}
        {activeTab === 'list' && (
          <div className="space-y-6">
            
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="Search products by name/category..."
                  className="w-full bg-cardBg border border-borderLight rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-primary"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                />
                <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textSec" />
              </div>
              <span className="text-xs text-textSec font-bold">Showing {filteredProductsList.length} products</span>
            </div>

            <div className="bg-cardBg border border-borderLight rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-textMain text-white uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="p-4">Product</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Price</th>
                      <th className="p-4">Stock</th>
                      <th className="p-4">SKU</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-borderLight">
                    {filteredProductsList.map((product) => (
                      <tr key={product.id} className="hover:bg-white/60 transition-colors">
                        <td className="p-4 flex items-center space-x-3">
                          <div className="w-12 h-14 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 border border-borderLight">
                            <img src={product.images?.[0]} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <span className="font-serif-luxury font-bold text-textMain block line-clamp-1">{product.name}</span>
                            <span className="text-[10px] text-textSec uppercase">{product.fabric || 'Pure Silk'}</span>
                          </div>
                        </td>
                        <td className="p-4 capitalize font-bold text-textSec">{product.category}</td>
                        <td className="p-4 font-bold text-primary">{formatCurrency(product.price)}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
                          </span>
                        </td>
                        <td className="p-4 text-textSec font-mono text-[11px]">{product.sku || product.id}</td>
                        <td className="p-4 text-right space-x-2">
                          <button
                            onClick={() => setEditProduct(product)}
                            className="p-2 bg-white border border-borderLight text-textMain hover:border-primary rounded-lg"
                            title="Edit Product"
                          >
                            <Edit size={14} />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm({ type: 'product', id: product.id, name: product.name })}
                            className="p-2 bg-white border border-borderLight text-red-600 hover:border-red-600 rounded-lg"
                            title="Delete Product"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="Search orders by ID or customer..."
                  className="w-full bg-cardBg border border-borderLight rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-primary"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                />
                <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textSec" />
              </div>
              <span className="text-xs text-textSec font-bold">Showing {filteredOrdersList.length} total orders</span>
            </div>

            <div className="bg-cardBg border border-borderLight rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-textMain text-white uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="p-4">Order ID</th>
                      <th className="p-4">Customer</th>
                      <th className="p-4">Total</th>
                      <th className="p-4">Payment</th>
                      <th className="p-4">Order Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-borderLight">
                    {filteredOrdersList.map((order) => {
                      const status = (order.orderStatus || order.status || 'placed').toLowerCase();
                      return (
                        <tr key={order.id} className="hover:bg-white/60 transition-colors">
                          <td className="p-4 font-mono font-bold text-primary">{order.orderId || order.id}</td>
                          <td className="p-4">
                            <span className="font-bold text-textMain block">{order.customer?.name || 'Customer'}</span>
                            <span className="text-[10px] text-textSec">{order.customer?.email || order.userId}</span>
                          </td>
                          <td className="p-4 font-bold text-textMain">{formatCurrency(order.total || order.totalAmount)}</td>
                          <td className="p-4">
                            <span className="capitalize font-bold text-xs">{order.paymentMethod || 'COD'}</span>
                            <span className="block text-[10px] text-textSec uppercase">{order.paymentStatus || 'Pending'}</span>
                          </td>
                          <td className="p-4">
                            <select
                              value={status}
                              onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value, order.paymentStatus)}
                              className="bg-white border border-borderLight rounded-lg px-2.5 py-1 text-xs font-bold uppercase text-primary focus:outline-none"
                            >
                              {ORDER_STATUSES.map(s => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => setViewOrder(order)}
                              className="p-2 bg-white border border-borderLight text-textMain hover:border-primary rounded-lg"
                              title="View Order Details"
                            >
                              <Eye size={14} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 5: REGISTERED USERS */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="Search registered customers by name/email..."
                  className="w-full bg-cardBg border border-borderLight rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-primary"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                />
                <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textSec" />
              </div>
              <span className="text-xs text-textSec font-bold">Total Accounts: {filteredUsersList.length}</span>
            </div>

            <div className="bg-cardBg border border-borderLight rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-textMain text-white uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="p-4">UID / Name</th>
                      <th className="p-4">Email</th>
                      <th className="p-4">Phone</th>
                      <th className="p-4">Role</th>
                      <th className="p-4">Account Created</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-borderLight">
                    {filteredUsersList.map((usr) => (
                      <tr key={usr.uid} className="hover:bg-white/60 transition-colors">
                        <td className="p-4">
                          <span className="font-bold text-textMain block">{usr.name}</span>
                          <span className="text-[10px] text-textSec font-mono">{usr.uid}</span>
                        </td>
                        <td className="p-4 font-bold text-textMain">{usr.email}</td>
                        <td className="p-4 text-textSec">{usr.phone || 'N/A'}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                            usr.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                          }`}>
                            {usr.role || 'user'}
                          </span>
                        </td>
                        <td className="p-4 text-textSec">{new Date(usr.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* MODAL 1: EDIT PRODUCT */}
        {editProduct && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-4 shadow-luxury">
              <div className="flex justify-between items-center border-b border-borderLight pb-3">
                <h3 className="font-serif-luxury text-lg font-bold uppercase text-textMain">Edit Product (Firestore)</h3>
                <button onClick={() => setEditProduct(null)} className="text-textSec hover:text-black">
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-textSec mb-1">Product Name</label>
                  <input
                    type="text"
                    className="w-full border border-borderLight rounded-xl p-2.5"
                    value={editProduct.name}
                    onChange={(e) => setEditProduct({ ...editProduct, name: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-textSec mb-1">Price (₹)</label>
                    <input
                      type="number"
                      className="w-full border border-borderLight rounded-xl p-2.5"
                      value={editProduct.price}
                      onChange={(e) => setEditProduct({ ...editProduct, price: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-textSec mb-1">Stock</label>
                    <input
                      type="number"
                      className="w-full border border-borderLight rounded-xl p-2.5"
                      value={editProduct.stock}
                      onChange={(e) => setEditProduct({ ...editProduct, stock: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-textSec mb-1">Description</label>
                  <textarea
                    rows={3}
                    className="w-full border border-borderLight rounded-xl p-2.5"
                    value={editProduct.description}
                    onChange={(e) => setEditProduct({ ...editProduct, description: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-borderLight">
                <button onClick={() => setEditProduct(null)} className="px-4 py-2 border border-borderLight rounded-xl text-xs uppercase font-bold">Cancel</button>
                <button onClick={handleSaveEditProduct} disabled={isSubmitting} className="px-6 py-2 bg-black text-white rounded-xl text-xs uppercase font-bold hover:bg-primary">Save Changes</button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL 2: VIEW ORDER DETAILS */}
        {viewOrder && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-6 shadow-luxury max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center border-b border-borderLight pb-3">
                <div>
                  <h3 className="font-serif-luxury text-lg font-bold uppercase text-textMain">Order Details: {viewOrder.orderId || viewOrder.id}</h3>
                  <p className="text-[10px] text-textSec">User UID: {viewOrder.userId}</p>
                </div>
                <button onClick={() => setViewOrder(null)} className="text-textSec hover:text-black">
                  <X size={18} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="font-bold block text-textSec">Customer Name:</span>
                  <span>{viewOrder.customer?.name}</span>
                </div>
                <div>
                  <span className="font-bold block text-textSec">Customer Email:</span>
                  <span>{viewOrder.customer?.email}</span>
                </div>
                <div>
                  <span className="font-bold block text-textSec">Payment Method:</span>
                  <span>{viewOrder.paymentMethod}</span>
                </div>
                <div>
                  <span className="font-bold block text-textSec">Order Status:</span>
                  <span className="uppercase font-bold text-primary">{viewOrder.orderStatus || viewOrder.status}</span>
                </div>
              </div>

              <div className="space-y-3">
                <span className="font-bold text-xs block uppercase text-textSec">Items Purchased</span>
                <div className="space-y-2">
                  {viewOrder.items?.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-cardBg p-3 rounded-xl text-xs">
                      <div className="flex items-center space-x-3">
                        <img src={item.image} alt="" className="w-10 h-12 object-cover rounded" />
                        <div>
                          <p className="font-bold">{item.name}</p>
                          <p className="text-[10px] text-textSec">Qty: {item.quantity} • {item.size}</p>
                        </div>
                      </div>
                      <span className="font-bold">{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-borderLight pt-4 flex justify-between items-center text-sm font-bold">
                <span>Grand Total:</span>
                <span className="text-primary font-serif-luxury text-lg">{formatCurrency(viewOrder.total || viewOrder.totalAmount)}</span>
              </div>
            </div>
          </div>
        )}

        {/* MODAL 3: DELETE CONFIRM */}
        {deleteConfirm && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 text-center">
              <AlertTriangle size={36} className="mx-auto text-red-600" />
              <h4 className="font-bold text-base text-textMain uppercase">Confirm Deletion</h4>
              <p className="text-xs text-textSec">Are you sure you want to delete "{deleteConfirm.name}"? This will remove the document from Firestore.</p>
              <div className="flex justify-center space-x-3 pt-2">
                <button onClick={() => setDeleteConfirm(null)} className="px-4 py-2 border border-borderLight rounded-xl text-xs uppercase font-bold">Cancel</button>
                <button onClick={() => handleDeleteProduct(deleteConfirm.id)} className="px-5 py-2 bg-red-600 text-white rounded-xl text-xs uppercase font-bold">Delete</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminPanel;
