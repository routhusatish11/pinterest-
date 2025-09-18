// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAAivubCA425xXr7QsuawoL442S1KWgxuU",
  authDomain: "pinterest-clone-42951.firebaseapp.com",
  projectId: "pinterest-clone-42951",
  storageBucket: "pinterest-clone-42951.appspot.com",
  messagingSenderId: "998681449652",
  appId: "1:998681449652:web:4171210515f69243c373e1"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const db = getFirestore(app);