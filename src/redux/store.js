import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { userService } from '../services/userService';
import { orderService } from '../services/orderService';
import { auth } from '../firebase/firebaseConfig';

const CART_STORAGE_KEY = 'luxury_saree_cart';
const WISHLIST_STORAGE_KEY = 'luxury_saree_wishlist';

// Helper for local cart storage
const getStoredCart = () => {
  try {
    return JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
  } catch (e) {
    return [];
  }
};

const saveStoredCart = (items) => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (e) {}
};

const getStoredWishlist = () => {
  try {
    return JSON.parse(localStorage.getItem(WISHLIST_STORAGE_KEY) || '[]');
  } catch (e) {
    return [];
  }
};

const saveStoredWishlist = (items) => {
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items));
  } catch (e) {}
};

// -------------------------------------------------------------
// Thunks for Async Firebase Operations
// -------------------------------------------------------------

export const loginThunk = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const user = await userService.login({ email, password });
      return user;
    } catch (err) {
      return rejectWithValue(err.message || 'Login failed');
    }
  }
);

export const registerThunk = createAsyncThunk(
  'auth/register',
  async ({ email, password, name, phone }, { rejectWithValue }) => {
    try {
      const user = await userService.register({ email, password, name, phone });
      return user;
    } catch (err) {
      return rejectWithValue(err.message || 'Registration failed');
    }
  }
);

export const logoutThunk = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await userService.logout();
      return null;
    } catch (err) {
      return rejectWithValue(err.message || 'Logout failed');
    }
  }
);

export const updateProfileThunk = createAsyncThunk(
  'auth/updateProfile',
  async ({ name, phone, address }, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      const uid = state.auth.user?.uid || auth.currentUser?.uid;
      if (!uid) throw new Error('User not logged in');

      const user = await userService.updateProfile(uid, { name, phone, address });
      return user;
    } catch (err) {
      return rejectWithValue(err.message || 'Update failed');
    }
  }
);

export const fetchUserOrdersThunk = createAsyncThunk(
  'orders/fetchUserOrders',
  async (_, { rejectWithValue }) => {
    try {
      const orders = await orderService.getUserOrders();
      return orders;
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to fetch orders');
    }
  }
);

export const placeOrderThunk = createAsyncThunk(
  'orders/placeOrder',
  async ({ items, shippingAddress, customer, subtotal, shipping, discount, totalAmount, paymentMethod }, { rejectWithValue, dispatch }) => {
    try {
      const order = await orderService.createOrder({
        items,
        shippingAddress,
        customer,
        subtotal,
        shipping,
        discount,
        total: totalAmount,
        paymentMethod
      });
      dispatch(clearCart());
      return order;
    } catch (err) {
      return rejectWithValue(err.message || 'Failed to place order');
    }
  }
);

// -------------------------------------------------------------
// Slices
// -------------------------------------------------------------

// Auth Slice
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    loading: false,
    error: null
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.loading = false;
    },
    clearAuthError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Register
      .addCase(registerThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Logout
      .addCase(logoutThunk.fulfilled, (state) => {
        state.user = null;
        state.loading = false;
      })
      // Update Profile
      .addCase(updateProfileThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateProfileThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(updateProfileThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

// Cart Slice
const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: getStoredCart(),
    coupon: null,
    giftWrap: false
  },
  reducers: {
    addToCart: (state, action) => {
      const { product, selectedSize, selectedColor, quantity } = action.payload;
      const sizeStr = selectedSize || 'Free Size';
      const colorStr = typeof selectedColor === 'object' ? selectedColor?.name : (selectedColor || 'Default');

      const existingItemIndex = state.items.findIndex(
        item => (item.product?.id || item.productId) === (product?.id || product?.productId) && 
                item.selectedSize === sizeStr && 
                (typeof item.selectedColor === 'object' ? item.selectedColor?.name : item.selectedColor) === colorStr
      );

      if (existingItemIndex > -1) {
        state.items[existingItemIndex].quantity += quantity;
      } else {
        state.items.push({
          cartId: `${product.id}-${sizeStr}-${colorStr}`,
          product,
          selectedSize: sizeStr,
          selectedColor: typeof selectedColor === 'object' ? selectedColor : { name: colorStr, hex: '#000000' },
          quantity
        });
      }
      saveStoredCart(state.items);
    },
    removeFromCart: (state, action) => {
      const cartId = action.payload;
      state.items = state.items.filter(item => item.cartId !== cartId);
      saveStoredCart(state.items);
    },
    updateQuantity: (state, action) => {
      const { cartId, quantity } = action.payload;
      const item = state.items.find(item => item.cartId === cartId);
      if (item && quantity > 0) {
        item.quantity = quantity;
        saveStoredCart(state.items);
      }
    },
    applyCoupon: (state, action) => {
      const code = action.payload.toUpperCase();
      if (code === 'LUXURY10') {
        state.coupon = { code: 'LUXURY10', discount: 10 };
      } else if (code === 'ROYAL20') {
        state.coupon = { code: 'ROYAL20', discount: 20 };
      } else {
        state.coupon = null;
      }
    },
    removeCoupon: (state) => {
      state.coupon = null;
    },
    toggleGiftWrap: (state) => {
      state.giftWrap = !state.giftWrap;
    },
    clearCart: (state) => {
      state.items = [];
      state.coupon = null;
      state.giftWrap = false;
      saveStoredCart([]);
    }
  }
});

// Wishlist Slice
const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: getStoredWishlist()
  },
  reducers: {
    toggleWishlist: (state, action) => {
      const product = action.payload;
      const exists = state.items.some(item => item.id === product.id);
      if (exists) {
        state.items = state.items.filter(item => item.id !== product.id);
      } else {
        state.items.push(product);
      }
      saveStoredWishlist(state.items);
    }
  }
});

// Orders Slice
const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    list: [],
    loading: false,
    error: null
  },
  reducers: {
    setOrdersList: (state, action) => {
      state.list = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserOrdersThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserOrdersThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchUserOrdersThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(placeOrderThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(placeOrderThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.list.unshift(action.payload);
      })
      .addCase(placeOrderThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

// Export Actions
export const { setUser, clearAuthError } = authSlice.actions;
export const { addToCart, removeFromCart, updateQuantity, applyCoupon, removeCoupon, toggleGiftWrap, clearCart } = cartSlice.actions;
export const { toggleWishlist } = wishlistSlice.actions;
export const { setOrdersList } = ordersSlice.actions;

// Create Store
export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    cart: cartSlice.reducer,
    wishlist: wishlistSlice.reducer,
    orders: ordersSlice.reducer
  }
});
