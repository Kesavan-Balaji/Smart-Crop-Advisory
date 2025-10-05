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
const provider = new GoogleAuthProvider();

const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const googleBtn = document.getElementById("googleBtn");
const authMessage = document.getElementById("authMessage");

const authSection = document.getElementById("authSection");
const userSection = document.getElementById("userSection");
const userEmail = document.getElementById("userEmail");
const userName = document.getElementById("userName");
const userUID = document.getElementById("userUID");
const logoutBtn = document.getElementById("logoutBtn");

// Show user info if logged in
onAuthStateChanged(auth, (user) => {
  if (user) {
    authSection.classList.add("hidden");
    userSection.classList.remove("hidden");
    userEmail.textContent = user.email || "N/A";
    userName.textContent = user.displayName || "N/A";
    userUID.textContent = user.uid || "N/A";
  } else {
    authSection.classList.remove("hidden");
    userSection.classList.add("hidden");
  }
});

// Login
loginBtn.addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  signInWithEmailAndPassword(auth, email, password)
    .then(() => (authMessage.textContent = ""))
    .catch((err) => (authMessage.textContent = err.message));
});

// Signup
signupBtn.addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  createUserWithEmailAndPassword(auth, email, password)
    .then(() => (authMessage.textContent = ""))
    .catch((err) => (authMessage.textContent = err.message));
});

// Google login
googleBtn.addEventListener("click", () => {
  signInWithPopup(auth, provider).catch(
    (err) => (authMessage.textContent = err.message)
  );
});

// Logout
logoutBtn.addEventListener("click", () => {
  signOut(auth);
});
