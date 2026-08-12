// Firebase Simulation Service using LocalStorage
// Mimics FirebaseAuth and FirebaseFirestore APIs

const STORAGE_KEYS = {
  USERS: 'luxury_saree_users',
  CURRENT_USER: 'luxury_saree_current_user',
  CART: 'luxury_saree_cart',
  WISHLIST: 'luxury_saree_wishlist',
  ORDERS: 'luxury_saree_orders',
  REVIEWS: 'luxury_saree_reviews'
};

// Initialize base data in localStorage if empty
const initStorage = () => {
  const defaultAdmin = {
    email: 'raju123@gmail.com',
    password: 'Raju@123',
    name: 'Fashnix Admin',
    address: 'Admin HQ',
    phone: '+91 99999 77777',
    admin: true
  };

  const storedUsers = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  const adminExists = storedUsers.some(
    (user) => user.email.toLowerCase() === defaultAdmin.email.toLowerCase() && user.admin === true
  );

  if (!storedUsers.length) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([defaultAdmin]));
  } else if (!adminExists) {
    storedUsers.push(defaultAdmin);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(storedUsers));
  }

  if (!localStorage.getItem(STORAGE_KEYS.REVIEWS)) {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify({}));
  }
};

initStorage();

export const authService = {
  getCurrentUser: () => {
    const userStr = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return userStr ? JSON.parse(userStr) : null;
  },

  signUp: (email, password, name) => {
    const normalizedEmail = (email || '').trim().toLowerCase();
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
        if (users.find(u => u.email.toLowerCase() === normalizedEmail)) {
          return reject(new Error('An account with this email already exists.'));
        }
        const newUser = { email: normalizedEmail, password: password || '', name, address: '', phone: '', admin: false };
        users.push(newUser);
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(newUser));
        resolve(newUser);
      }, 800);
    });
  },

  signIn: (email, password) => {
    const normalizedEmail = (email || '').trim().toLowerCase();
    const normalizedPassword = password || '';
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
        const user = users.find(
          u => u.email.toLowerCase() === normalizedEmail && u.password === normalizedPassword
        );
        if (!user) {
          return reject(new Error('Invalid email or password.'));
        }
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
        resolve(user);
      }, 800);
    });
  },

  signOut: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        resolve(null);
      }, 400);
    });
  },

  updateProfile: (name, phone, address) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const currentUser = authService.getCurrentUser();
        if (!currentUser) return reject(new Error('No active session.'));

        currentUser.name = name || currentUser.name;
        currentUser.phone = phone || currentUser.phone;
        currentUser.address = address || currentUser.address;

        // Update list of users
        const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
        const updatedUsers = users.map(u => u.email === currentUser.email ? currentUser : u);

        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(updatedUsers));
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
        resolve(currentUser);
      }, 500);
    });
  },

  resetPassword: (email, newPassword) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
        const userIndex = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
        if (userIndex === -1) {
          return reject(new Error('Email not found in the system.'));
        }
        users[userIndex].password = newPassword;
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
        resolve({ message: 'Password reset successfully. Please log in with your new password.' });
      }, 800);
    });
  }
};

export const firestoreService = {
  // Cart operations
  getCart: () => {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '[]');
  },

  saveCart: (cart) => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  },

  // Wishlist operations
  getWishlist: () => {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST) || '[]');
  },

  saveWishlist: (wishlist) => {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  },

  // Orders operations
  getOrders: () => {
    const user = authService.getCurrentUser();
    if (!user) return [];
    const orders = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
    return orders.filter(o => o.userEmail === user.email);
  },

  placeOrder: (orderItems, shippingAddress, paymentDetails, totalAmount) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = authService.getCurrentUser();
        if (!user) return reject(new Error('You must be logged in to complete checkout.'));

        const orders = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
        const newOrder = {
          id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
          userEmail: user.email,
          items: orderItems,
          shippingAddress,
          paymentMethod: paymentDetails.method,
          totalAmount,
          date: new Date().toISOString(),
          status: 'Processed' // Processed, Shipped, Delivered
        };

        orders.unshift(newOrder);
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
        // Clear cart on success
        localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]));
        resolve(newOrder);
      }, 1500);
    });
  },

  // Reviews operations
  getReviews: (productId) => {
    const allReviews = JSON.parse(localStorage.getItem(STORAGE_KEYS.REVIEWS) || '{}');
    return allReviews[productId] || [];
  },

  addReview: (productId, review) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const allReviews = JSON.parse(localStorage.getItem(STORAGE_KEYS.REVIEWS) || '{}');
        if (!allReviews[productId]) {
          allReviews[productId] = [];
        }

        const newReview = {
          id: 'REV-' + Math.floor(10000 + Math.random() * 90000),
          userName: review.userName,
          rating: review.rating,
          content: review.content,
          date: new Date().toISOString().split('T')[0],
          verified: true,
          photos: review.photos || []
        };

        allReviews[productId].unshift(newReview);
        localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(allReviews));
        resolve(newReview);
      }, 500);
    });
  }
};

// -------------------------------------------------------------
// Admin Service – CRUD operations for Admin Panel
// -------------------------------------------------------------
const ADMIN_STORAGE_KEYS = {
  PRODUCTS: 'luxury_admin_products',
  ORDERS: 'luxury_admin_orders',
  MESSAGES: 'luxury_admin_messages'
};

const initAdminStorage = () => {
  if (!localStorage.getItem(ADMIN_STORAGE_KEYS.MESSAGES)) {
    localStorage.setItem(ADMIN_STORAGE_KEYS.MESSAGES, JSON.stringify([
      {
        id: 'MSG-10001',
        from: 'guest@luxury.com',
        subject: 'Order Inquiry',
        message: 'Hello, I would like to know the estimated delivery time for the Varanasi Brocade Heritage Saree.',
        date: '2026-07-25',
        replied: false,
        reply: ''
      },
      {
        id: 'MSG-10002',
        from: 'priya.s@example.com',
        subject: 'Customization Request',
        message: 'Can I get a custom blouse size for the Kanjivaram Silk Saree? I need tailored measurements.',
        date: '2026-07-26',
        replied: false,
        reply: ''
      },
      {
        id: 'MSG-10003',
        from: 'meera.k@example.com',
        subject: 'Product Availability',
        message: 'Is the Hand-Painted Floral Organza Saree available in Lavender Mist color? I want to order urgently.',
        date: '2026-07-27',
        replied: false,
        reply: ''
      }
    ]));
  }
};

initAdminStorage();

export const adminService = {
  // ---- Products ----
  getProducts: () => {
    return JSON.parse(localStorage.getItem(ADMIN_STORAGE_KEYS.PRODUCTS) || '[]');
  },

  saveProducts: (products) => {
    localStorage.setItem(ADMIN_STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  },

  addProduct: (product) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const products = adminService.getProducts();
        const newProduct = { ...product, id: 'ADM-PROD-' + Date.now(), createdAt: new Date().toISOString() };
        products.unshift(newProduct);
        adminService.saveProducts(products);
        resolve(newProduct);
      }, 300);
    });
  },

  updateProduct: (id, updates) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const products = adminService.getProducts();
        const index = products.findIndex(p => p.id === id);
        if (index > -1) {
          products[index] = { ...products[index], ...updates };
          adminService.saveProducts(products);
          resolve(products[index]);
        } else {
          resolve(null);
        }
      }, 300);
    });
  },

  deleteProduct: (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let products = adminService.getProducts();
        products = products.filter(p => p.id !== id);
        adminService.saveProducts(products);
        resolve(true);
      }, 200);
    });
  },

  // ---- Orders ----
  getAllOrders: () => {
    // Merge orders placed through checkout with admin-managed orders
    const checkoutOrders = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
    const adminOrders = JSON.parse(localStorage.getItem(ADMIN_STORAGE_KEYS.ORDERS) || '[]');
    // Deduplicate by id
    const allMap = new Map();
    checkoutOrders.forEach(o => allMap.set(o.id, o));
    adminOrders.forEach(o => allMap.set(o.id, o));
    return Array.from(allMap.values()).sort((a, b) => new Date(b.date) - new Date(a.date));
  },

  updateOrder: (id, updates) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Update in checkout orders
        const checkoutOrders = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
        let coIndex = checkoutOrders.findIndex(o => o.id === id);
        if (coIndex > -1) {
          checkoutOrders[coIndex] = { ...checkoutOrders[coIndex], ...updates };
          localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(checkoutOrders));
          resolve(checkoutOrders[coIndex]);
          return;
        }

        // Update in admin orders
        const adminOrders = JSON.parse(localStorage.getItem(ADMIN_STORAGE_KEYS.ORDERS) || '[]');
        let aoIndex = adminOrders.findIndex(o => o.id === id);
        if (aoIndex > -1) {
          adminOrders[aoIndex] = { ...adminOrders[aoIndex], ...updates };
          localStorage.setItem(ADMIN_STORAGE_KEYS.ORDERS, JSON.stringify(adminOrders));
          resolve(adminOrders[aoIndex]);
          return;
        }
        resolve(null);
      }, 300);
    });
  },

  deleteOrder: (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const checkoutOrders = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
        const filteredCheckout = checkoutOrders.filter(o => o.id !== id);
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(filteredCheckout));

        const adminOrders = JSON.parse(localStorage.getItem(ADMIN_STORAGE_KEYS.ORDERS) || '[]');
        const filteredAdmin = adminOrders.filter(o => o.id !== id);
        localStorage.setItem(ADMIN_STORAGE_KEYS.ORDERS, JSON.stringify(filteredAdmin));
        resolve(true);
      }, 200);
    });
  },

  // ---- Messages ----
  getMessages: () => {
    return JSON.parse(localStorage.getItem(ADMIN_STORAGE_KEYS.MESSAGES) || '[]');
  },

  saveMessages: (messages) => {
    localStorage.setItem(ADMIN_STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
  },

  addMessage: (msg) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const messages = adminService.getMessages();
        const newMsg = { ...msg, id: 'MSG-' + Math.floor(10000 + Math.random() * 90000), date: new Date().toISOString().split('T')[0], replied: false, reply: '' };
        messages.unshift(newMsg);
        adminService.saveMessages(messages);
        resolve(newMsg);
      }, 300);
    });
  },

  updateMessage: (id, updates) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const messages = adminService.getMessages();
        const index = messages.findIndex(m => m.id === id);
        if (index > -1) {
          messages[index] = { ...messages[index], ...updates };
          adminService.saveMessages(messages);
          resolve(messages[index]);
        } else {
          resolve(null);
        }
      }, 300);
    });
  },

  deleteMessage: (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let messages = adminService.getMessages();
        messages = messages.filter(m => m.id !== id);
        adminService.saveMessages(messages);
        resolve(true);
      }, 200);
    });
  }
};
