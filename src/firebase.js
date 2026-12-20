import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import {
  collection,
  doc,
  getDocs,
  getFirestore,
  setDoc,
} from "firebase/firestore/lite";

// These only name the project, and are meant to be public. Who can read what
// is decided by firestore.rules.
const firebaseConfig = {
  apiKey: "AIzaSyBXDq_1-m5RycNiljNM2mtezTVVmr8d66g",
  authDomain: "ecommerce-webapp-c76ae.firebaseapp.com",
  projectId: "ecommerce-webapp-c76ae",
  storageBucket: "ecommerce-webapp-c76ae.appspot.com",
  messagingSenderId: "732793424263",
  appId: "1:732793424263:web:11583fc3f3a5778ab22b22",
  measurementId: "G-GNMGQ9K044",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export const watchUser = (onChange) => onAuthStateChanged(auth, onChange);
export const signUp = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);
export const logIn = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);
export const logOut = () => signOut(auth);
export const resetPassword = (email) => sendPasswordResetEmail(auth, email);

const ordersOf = (userId) => collection(db, "users", userId, "orders");

export const addOrder = (userId, order) =>
  setDoc(doc(ordersOf(userId), order.id), order);

export async function getOrders(userId) {
  const { docs } = await getDocs(ordersOf(userId));
  return docs.map((item) => ({ ...item.data(), id: item.id }));
}
