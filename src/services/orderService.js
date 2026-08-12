import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  query, 
  where, 
  orderBy, 
  runTransaction, 
  serverTimestamp 
} from "firebase/firestore";
import { auth, db } from "../firebase/firebaseConfig";

const ORDERS_COLLECTION = "orders";
const PRODUCTS_COLLECTION = "products";

export const orderService = {
  // Create a new order with stock validation & atomic update via Firestore Transaction
  createOrder: async ({ 
    items, 
    shippingAddress, 
    customer, 
    subtotal, 
    shipping = 0, 
    discount = 0, 
    total, 
    paymentMethod = "COD" 
  }) => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      throw new Error("You must be logged in to place an order.");
    }

    if (!items || items.length === 0) {
      throw new Error("Your shopping cart is empty.");
    }

    const orderId = `ORD-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const orderDocRef = doc(db, ORDERS_COLLECTION, orderId);

    // Format shipping address object
    let formattedAddress = shippingAddress;
    if (typeof shippingAddress === "string") {
      formattedAddress = {
        name: customer?.name || currentUser.displayName || "Customer",
        phone: customer?.phone || "",
        addressLine1: shippingAddress,
        addressLine2: "",
        city: "",
        state: "",
        pincode: ""
      };
    }

    const orderData = {
      orderId: orderId,
      userId: currentUser.uid,
      customer: {
        name: customer?.name || currentUser.displayName || "Customer",
        email: customer?.email || currentUser.email,
        phone: customer?.phone || ""
      },
      items: items.map(item => ({
        productId: item.productId || item.product?.id || item.id,
        name: item.name || item.product?.name,
        price: Number(item.price || item.product?.price || 0),
        quantity: Number(item.quantity || 1),
        size: item.selectedSize || item.size || "Free Size",
        color: item.selectedColor?.name || item.color || "Default",
        image: item.image || item.product?.images?.[0] || item.images?.[0] || ""
      })),
      subtotal: Number(subtotal),
      shipping: Number(shipping),
      discount: Number(discount),
      total: Number(total),
      shippingAddress: formattedAddress,
      paymentMethod: paymentMethod,
      paymentStatus: paymentMethod === "COD" ? "pending" : "completed",
      orderStatus: "placed", // statuses: placed, confirmed, processing, shipped, delivered, cancelled
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    // Run transaction for stock consistency & order creation
    await runTransaction(db, async (transaction) => {
      // 1. Verify stock for each ordered item
      for (const item of orderData.items) {
        if (!item.productId) continue;
        const productRef = doc(db, PRODUCTS_COLLECTION, item.productId);
        const productSnap = await transaction.get(productRef);

        if (productSnap.exists()) {
          const pData = productSnap.data();
          const currentStock = Number(pData.stock !== undefined ? pData.stock : 10);
          if (currentStock < item.quantity) {
            throw new Error(`Insufficient stock for "${item.name}". Only ${currentStock} item(s) available.`);
          }
          // Update product stock
          const newStock = currentStock - item.quantity;
          transaction.update(productRef, { 
            stock: newStock, 
            active: newStock > 0,
            updatedAt: serverTimestamp() 
          });
        }
      }

      // 2. Set Order Document inside orders/{orderId}
      transaction.set(orderDocRef, orderData);
    });

    return {
      id: orderId,
      ...orderData,
      createdAt: new Date().toISOString()
    };
  },

  // Customer: Fetch user's orders using current auth UID
  getUserOrders: async (uid) => {
    const userId = uid || auth.currentUser?.uid;
    if (!userId) return [];

    try {
      const q = query(
        collection(db, ORDERS_COLLECTION),
        where("userId", "==", userId)
      );
      const snapshot = await getDocs(q);
      const orders = [];
      snapshot.forEach(docSnap => {
        const data = docSnap.data();
        orders.push({
          id: docSnap.id,
          ...data,
          date: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString()
        });
      });
      // Sort manually by date descending
      return orders.sort((a, b) => new Date(b.date) - new Date(a.date));
    } catch (err) {
      console.error("Error getting user orders:", err);
      return [];
    }
  },

  // Get single order details by order ID
  getOrderById: async (orderId) => {
    const docRef = doc(db, ORDERS_COLLECTION, orderId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        ...data,
        date: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString()
      };
    }
    return null;
  },

  // Admin: Fetch ALL orders from Firestore
  getAllOrders: async () => {
    try {
      const q = collection(db, ORDERS_COLLECTION);
      const snapshot = await getDocs(q);
      const orders = [];
      snapshot.forEach(docSnap => {
        const data = docSnap.data();
        orders.push({
          id: docSnap.id,
          ...data,
          date: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString()
        });
      });
      return orders.sort((a, b) => new Date(b.date) - new Date(a.date));
    } catch (err) {
      console.error("Error getting all orders for admin:", err);
      return [];
    }
  },

  // Admin: Update order status (orderStatus, paymentStatus)
  updateOrderStatus: async (orderId, updates) => {
    const docRef = doc(db, ORDERS_COLLECTION, orderId);
    const docUpdates = {
      ...updates,
      updatedAt: serverTimestamp()
    };
    await updateDoc(docRef, docUpdates);
    
    const updatedSnap = await getDoc(docRef);
    const data = updatedSnap.data();
    return {
      id: updatedSnap.id,
      ...data,
      date: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString()
    };
  }
};

export default orderService;
