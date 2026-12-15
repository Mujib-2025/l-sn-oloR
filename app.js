import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  query,
  where,
  addDoc,
  deleteDoc,
  updateDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAJYDzNUklXJHM9rg-K_mUnkXW-tSi5WAI",
  authDomain: "verkkokauppar.firebaseapp.com",
  projectId: "verkkokauppar",
  storageBucket: "verkkokauppar.firebasestorage.app",
  messagingSenderId: "1093866041976",
  appId: "1:1093866041976:web:0edace1fef93aa8c19f38d",
  measurementId: "G-TG7KC3K2XQ",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

function signUpStudent(email, password, fullName) {
  createUserWithEmailAndPassword(auth, email, password)
    .then(function (userCredential) {
      const user = userCredential.user;
      const userRef = doc(db, "users", user.uid);
      const userData = {
        email: email,
        name: fullName,
        role: "student",
      };
      return setDoc(userRef, userData);
    })
    .then(function () {
      console.log("Student account created.");
      window.location.href = "student.html";
    })
    .catch(function (error) {
      console.error("Signup error:", error.message);
      alert("Virhe: " + error.message);
    });
}

function loginUser(email, password) {
  signInWithEmailAndPassword(auth, email, password).catch(function (error) {
    console.error("Login error:", error.message);
    alert("Kirjautuminen epäonnistui: " + error.message);
  });
}

function logoutUser() {
  signOut(auth)
    .then(function () {
      window.location.href = "login.html";
    })
    .catch(function (error) {
      console.error("Logout error:", error.message);
    });
}

onAuthStateChanged(auth, function (user) {
  const path = window.location.pathname;
  const onLoginPage = path.indexOf("login.html") !== -1;

  if (user) {
    const userRef = doc(db, "users", user.uid);
    getDoc(userRef).then(function (snap) {
      if (!snap.exists()) {
        return;
      }
      const role = snap.data().role;
      if (onLoginPage) {
        if (role === "teacher") {
          window.location.href = "teacher.html";
        } else {
          window.location.href = "student.html";
        }
      }
    });
  } else {
    if (!onLoginPage) {
      window.location.href = "login.html";
    }
  }
});

export {
  auth,
  db,
  signUpStudent,
  loginUser,
  logoutUser,
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  query,
  where,
  addDoc,
  deleteDoc,
  updateDoc,
  serverTimestamp,
  onAuthStateChanged,
};
