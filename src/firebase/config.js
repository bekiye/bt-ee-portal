// src/firebase/config.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC4ygX6rekklZCGT6tbAs5O0i8lcepvQ4A",
  authDomain: "bt-ee-exercise-portal.firebaseapp.com",
  projectId: "bt-ee-exercise-portal",
  storageBucket: "bt-ee-exercise-portal.firebasestorage.app",
  messagingSenderId: "733045178696",
  appId: "1:733045178696:web:7dce53c80e04401054b37d",
  measurementId: "G-BTJ09Z90B7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and Export Services
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;