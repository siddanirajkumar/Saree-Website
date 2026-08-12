import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  query, 
  where, 
  orderBy, 
  serverTimestamp 
} from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { uploadProductImages } from "../firebase/storage";
import { SAREES_DATA } from "../data/sareeData";

const PRODUCTS_COLLECTION = "products";

const formatProductDoc = (docSnap) => {
  const data = docSnap.data();
  return {
    id: docSnap.id,
    ...data,
    price: Number(data.price || 0),
    originalPrice: Number(data.originalPrice || data.price || 0),
    stock: Number(data.stock !== undefined ? data.stock : 10),
    inStock: Boolean(data.active !== false && (data.stock === undefined || data.stock > 0)),
    images: Array.isArray(data.images) && data.images.length > 0 ? data.images : ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800"],
    sizes: data.sizes || (data.size ? [data.size] : ["S", "M", "L", "XL", "XXL"]),
    features: data.features || {
      fabric: data.fabric || "Pure Silk",
      work: data.work || "Handloom Zari",
      occasion: data.occasion || "Wedding / Reception",
      color: data.color || "Crimson Red",
      weight: data.weight || "850 grams",
      origin: data.origin || "Varanasi, India",
      care: "Dry Clean Only",
      shipping: "Ships in 3-5 business days"
    },
    colorVariants: data.colorVariants || [
      { name: data.color || "Red", hex: "#A31D1D" }
    ]
  };
};

export const productService = {
  // Fetch all products from Firestore
  getProducts: async () => {
    try {
      const q = collection(db, PRODUCTS_COLLECTION);
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        // If collection is empty, seed initial products and return them
        await productService.seedInitialProducts();
        const seededSnapshot = await getDocs(q);
        return seededSnapshot.docs.map(formatProductDoc);
      }

      return snapshot.docs.map(formatProductDoc);
    } catch (err) {
      console.error("Error fetching products from Firestore:", err);
      return SAREES_DATA; // fallback to default local data if Firestore fails
    }
  },

  // Subscribe to real-time product updates
  subscribeProducts: (callback) => {
    const q = collection(db, PRODUCTS_COLLECTION);
    return onSnapshot(q, (snapshot) => {
      if (snapshot.empty) {
        productService.seedInitialProducts().then(() => {
          getDocs(q).then((snap) => callback(snap.docs.map(formatProductDoc)));
        });
      } else {
        callback(snapshot.docs.map(formatProductDoc));
      }
    }, (error) => {
      console.error("Error in product snapshot listener:", error);
    });
  },

  // Fetch single product by ID
  getProductById: async (productId) => {
    try {
      const docRef = doc(db, PRODUCTS_COLLECTION, productId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return formatProductDoc(docSnap);
      }
      // If not found in Firestore, search local fallback
      const localProduct = SAREES_DATA.find(p => p.id === productId);
      return localProduct || null;
    } catch (err) {
      console.error("Error getting product by id:", err);
      return SAREES_DATA.find(p => p.id === productId) || null;
    }
  },

  // Add new product (Admin)
  addProduct: async (productData, imageFiles = []) => {
    // 1. Generate new document reference to get ID
    const newDocRef = doc(collection(db, PRODUCTS_COLLECTION));
    const productId = newDocRef.id;

    // 2. Upload image files to Firebase Storage
    let imageUrls = [];
    if (imageFiles && imageFiles.length > 0) {
      imageUrls = await uploadProductImages(imageFiles, productId);
    } else if (productData.images && productData.images.length > 0) {
      imageUrls = productData.images;
    } else if (productData.imageUrl) {
      imageUrls = [productData.imageUrl];
    } else {
      imageUrls = ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800"];
    }

    // 3. Prepare product document
    const sku = productData.sku || `SAR-${Date.now().toString().slice(-4)}`;
    const fullProduct = {
      name: productData.name || "Untitled Saree",
      description: productData.description || "",
      price: Number(productData.price || 0),
      originalPrice: Number(productData.originalPrice || productData.price || 0),
      category: productData.category || "silk",
      color: productData.color || productData.colorVariants?.[0]?.name || "Red",
      fabric: productData.fabric || productData.features?.fabric || productData.subcategory || "Pure Katan Silk",
      size: productData.size || "Free Size",
      sizes: productData.sizes || (productData.selectedSizes?.length ? productData.selectedSizes : ["S", "M", "L", "XL", "XXL"]),
      stock: Number(productData.stock !== undefined ? productData.stock : 10),
      sku: sku,
      images: imageUrls,
      featured: productData.featured !== undefined ? productData.featured : false,
      active: productData.active !== undefined ? productData.active : true,
      rating: Number(productData.rating || 5.0),
      reviewsCount: Number(productData.reviewsCount || 1),
      features: productData.features || {
        fabric: productData.fabric || productData.subcategory || "Pure Katan Silk",
        work: productData.work || "Handloom Zari Brocade",
        occasion: productData.occasion || "Bridal / Grand Wedding",
        color: productData.color || "Red",
        weight: productData.weight || "850 grams",
        origin: productData.origin || "Varanasi, India",
        care: "Dry Clean Only",
        shipping: "Ships in 3-5 business days"
      },
      colorVariants: productData.colorVariants || [{ name: productData.color || "Default", hex: "#000000" }],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    // 4. Save to Firestore
    await setDoc(newDocRef, fullProduct);

    return {
      id: productId,
      ...fullProduct,
      inStock: fullProduct.active && fullProduct.stock > 0
    };
  },

  // Edit existing product (Admin)
  updateProduct: async (productId, updates, newImageFiles = []) => {
    const docRef = doc(db, PRODUCTS_COLLECTION, productId);

    // If new images provided, upload them
    let finalImages = updates.images || [];
    if (newImageFiles && newImageFiles.length > 0) {
      const uploadedUrls = await uploadProductImages(newImageFiles, productId);
      finalImages = [...finalImages, ...uploadedUrls];
    }

    const docUpdates = {
      ...updates,
      updatedAt: serverTimestamp()
    };

    if (finalImages.length > 0) {
      docUpdates.images = finalImages;
    }
    if (updates.price !== undefined) docUpdates.price = Number(updates.price);
    if (updates.originalPrice !== undefined) docUpdates.originalPrice = Number(updates.originalPrice);
    if (updates.stock !== undefined) docUpdates.stock = Number(updates.stock);

    await updateDoc(docRef, docUpdates);
    
    const updatedSnap = await getDoc(docRef);
    return formatProductDoc(updatedSnap);
  },

  // Delete product (Admin)
  deleteProduct: async (productId) => {
    const docRef = doc(db, PRODUCTS_COLLECTION, productId);
    await deleteDoc(docRef);
    return true;
  },

  // Seed initial products into Firestore if database is empty
  seedInitialProducts: async () => {
    try {
      const q = collection(db, PRODUCTS_COLLECTION);
      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        return; // Already populated
      }

      for (const item of SAREES_DATA) {
        const itemDocRef = doc(db, PRODUCTS_COLLECTION, item.id);
        await setDoc(itemDocRef, {
          name: item.name,
          description: item.description,
          price: Number(item.price),
          originalPrice: Number(item.originalPrice),
          category: item.category,
          color: item.features?.color || "Red",
          fabric: item.features?.fabric || "Pure Silk",
          size: "Free Size",
          sizes: item.sizes || ["S", "M", "L", "XL", "XXL"],
          stock: 10,
          sku: item.id.toUpperCase(),
          images: item.images,
          featured: true,
          active: true,
          rating: item.rating || 4.8,
          reviewsCount: item.reviewsCount || 20,
          features: item.features,
          colorVariants: item.colorVariants || [{ name: "Crimson Red", hex: "#A31D1D" }],
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      }
    } catch (err) {
      console.error("Error seeding initial products:", err);
    }
  }
};

export default productService;
