import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { storage } from "./firebaseConfig";

/**
 * Upload a single product image to Firebase Storage under products/{productId}/{filename}
 */
export const uploadProductImage = async (file, productId) => {
  if (!file) return null;
  // If file is already a URL string, return it as-is
  if (typeof file === "string") return file;

  const fileName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const storageRef = ref(storage, `products/${productId}/${fileName}`);

  const snapshot = await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(snapshot.ref);
  return downloadURL;
};

/**
 * Upload multiple product images to Firebase Storage
 */
export const uploadProductImages = async (files, productId) => {
  if (!files || files.length === 0) return [];
  const urls = [];
  for (const item of files) {
    if (typeof item === "string") {
      urls.push(item);
    } else {
      const url = await uploadProductImage(item, productId);
      if (url) urls.push(url);
    }
  }
  return urls;
};
