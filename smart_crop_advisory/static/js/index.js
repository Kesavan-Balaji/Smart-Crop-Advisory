import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDFW_Rumu4cNqfpAxfKX52qnOTSr03bTi8",
  authDomain: "smart-crop-advisory-44e74.firebaseapp.com",
  projectId: "smart-crop-advisory-44e74",
  storageBucket: "smart-crop-advisory-44e74.firebasestorage.app",
  messagingSenderId: "349769853863",
  appId: "1:349769853863:web:26365a4438a772a9e4a482",
  measurementId: "G-Q8STLRG8ZW",
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// DOM elements
const authSection = document.getElementById("authSection");
const appSection = document.getElementById("appSection");
const authMessage = document.getElementById("authMessage");
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const googleBtn = document.getElementById("googleBtn");
const logoutBtn = document.getElementById("logoutBtn");

// Auth state listener
onAuthStateChanged(auth, (user) => {
  if (user) {
    authSection.classList.add("hidden");
    appSection.classList.remove("hidden");
  } else {
    authSection.classList.remove("hidden");
    appSection.classList.add("hidden");
  }
});

// Login
loginBtn.addEventListener("click", () => {
  /* ... */
});

// Sign Up
signupBtn.addEventListener("click", () => {
  /* ... */
});

// Google Login
googleBtn.addEventListener("click", () => {
  /* ... */
});

// Logout
logoutBtn.addEventListener("click", () => signOut(auth));

// Crop prediction form
document.getElementById("predictForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  // fetch API logic
});
