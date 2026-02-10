// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBbmQUrkLagKqgKLzjsERhaNL3WFF4qCFg",
  authDomain: "coffee-store-6e352.firebaseapp.com",
  projectId: "coffee-store-6e352",
  storageBucket: "coffee-store-6e352.firebasestorage.app",
  messagingSenderId: "788246311067",
  appId: "1:788246311067:web:fc190828080c2d20dd963e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);