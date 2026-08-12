import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBDl28vPkOTepqBg2CLK0QFGn1sA0CDCWU",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "gg-sarees.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "gg-sarees",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "gg-sarees.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "1025630583298",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:1025630583298:web:3514df6ef77c81680e451b",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-VY2BKF8JPE"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
