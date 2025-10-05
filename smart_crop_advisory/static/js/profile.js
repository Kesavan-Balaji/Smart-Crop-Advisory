import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";

// Firebase config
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

const userEmail = document.getElementById("userEmail");
const userName = document.getElementById("userName");
const userUID = document.getElementById("userUID");
const logoutBtn = document.getElementById("logoutBtn");

// Show user info if logged in
onAuthStateChanged(auth, (user) => {
  if (user) {
    userEmail.textContent = user.email || "N/A";
    userName.textContent = user.displayName || "N/A";
    userUID.textContent = user.uid || "N/A";
  } else {
    window.location.href = "/"; // redirect to login if not logged in
  }
});

// Logout
logoutBtn.addEventListener("click", () => {
  signOut(auth).then(() => {
    window.location.href = "/";
  });
});
