// js/firebaseConfig.js

// Import Firebase dari CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js";

// Konfigurasi Firebase kamu
const firebaseConfig = {
  apiKey: "AIzaSyB64m1qG05ljFqtHKjgJ3bSZ11tRpciNOY",
  authDomain: "input-nilai-mahasiswa-2d1af.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-2d1af",
  storageBucket: "input-nilai-mahasiswa-2d1af.firebasestorage.app",
  messagingSenderId: "885877872253",
  appId: "1:885877872253:web:2458c4ca05daaaef7fc314",
  measurementId: "G-4X1W5JBL39",
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
