import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  updateProfile as updateFirebaseProfile
} from "firebase/auth";
import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  collection, 
  getDocs, 
  serverTimestamp 
} from "firebase/firestore";
import { auth, db } from "./firebaseConfig";

// Register user using Firebase Auth + Firestore users collection
export const registerUserInFirebase = async ({ email, password, name, phone = "" }) => {
  const normalizedEmail = email.trim().toLowerCase();
  
  // Create authentication account
  const userCredential = await createUserWithEmailAndPassword(auth, normalizedEmail, password);
  const firebaseUser = userCredential.user;

  // Update Firebase auth display name
  if (name) {
    await updateFirebaseProfile(firebaseUser, { displayName: name });
  }

  // Determine role: assign admin if email is raju123@gmail.com or admin email keyword, else user
  const role = normalizedEmail === "raju123@gmail.com" || normalizedEmail.includes("admin@") ? "admin" : "user";

  const userProfile = {
    uid: firebaseUser.uid,
    name: name || "",
    email: normalizedEmail,
    phone: phone || "",
    role: role,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };

  // Create Firestore document inside users/{uid} without storing password!
  await setDoc(doc(db, "users", firebaseUser.uid), userProfile);

  return {
    ...userProfile,
    admin: role === "admin"
  };
};

// Login user using Firebase Auth + fetch role from Firestore
export const loginUserInFirebase = async ({ email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const userCredential = await signInWithEmailAndPassword(auth, normalizedEmail, password);
  const firebaseUser = userCredential.user;

  // Read users/{uid} document from Firestore
  const userDocRef = doc(db, "users", firebaseUser.uid);
  const userDoc = await getDoc(userDocRef);

  let profile = {};
  if (userDoc.exists()) {
    profile = userDoc.data();
  } else {
    // Fallback if doc doesn't exist yet (e.g. created directly in Auth console)
    const role = normalizedEmail === "raju123@gmail.com" || normalizedEmail.includes("admin@") ? "admin" : "user";
    profile = {
      uid: firebaseUser.uid,
      name: firebaseUser.displayName || normalizedEmail.split("@")[0],
      email: normalizedEmail,
      phone: "",
      role: role,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };
    await setDoc(userDocRef, profile);
  }

  return {
    uid: firebaseUser.uid,
    name: profile.name || firebaseUser.displayName || "",
    email: profile.email || firebaseUser.email,
    phone: profile.phone || "",
    role: profile.role || "user",
    admin: profile.role === "admin",
    address: profile.address || ""
  };
};

// Sign Out
export const logoutUserInFirebase = async () => {
  await signOut(auth);
};

// Reset Password
export const resetUserPasswordInFirebase = async (email) => {
  await sendPasswordResetEmail(auth, email.trim());
};

// Fetch user profile document
export const getUserProfileFromFirebase = async (uid) => {
  const userDocRef = doc(db, "users", uid);
  const userDoc = await getDoc(userDocRef);
  if (userDoc.exists()) {
    const data = userDoc.data();
    return {
      ...data,
      admin: data.role === "admin"
    };
  }
  return null;
};

// Update profile in Firestore users/{uid}
export const updateUserProfileInFirebase = async (uid, { name, phone, address }) => {
  const userDocRef = doc(db, "users", uid);
  const updates = {
    updatedAt: serverTimestamp()
  };
  if (name !== undefined) updates.name = name;
  if (phone !== undefined) updates.phone = phone;
  if (address !== undefined) updates.address = address;

  await updateDoc(userDocRef, updates);
  const updatedDoc = await getDoc(userDocRef);
  const data = updatedDoc.data();

  return {
    ...data,
    admin: data?.role === "admin"
  };
};

// Fetch all registered users for Admin panel
export const getAllUsersFromFirebase = async () => {
  const usersCollection = collection(db, "users");
  const snapshot = await getDocs(usersCollection);
  const usersList = [];
  snapshot.forEach((docSnap) => {
    const data = docSnap.data();
    usersList.push({
      uid: docSnap.id,
      name: data.name || "N/A",
      email: data.email || "",
      phone: data.phone || "N/A",
      role: data.role || "user",
      createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString()
    });
  });
  return usersList;
};
