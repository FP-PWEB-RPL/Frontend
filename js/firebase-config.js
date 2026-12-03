// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBZ63dEyC1L0dIVyiV-SOQD0SaREYKhUV4",
  authDomain: "roengpi-cfc74.firebaseapp.com",
  projectId: "roengpi-cfc74",
  storageBucket: "roengpi-cfc74.firebasestorage.app",
  messagingSenderId: "1039762130237",
  appId: "1:1039762130237:web:782f28ca71544a9c17b154",
  measurementId: "G-RD6B9YGSZK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);