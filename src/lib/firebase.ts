import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "skillselevate-jgwet",
  appId: "1:137479009081:web:565fd46c6e053f1affeee8",
  storageBucket: "skillselevate-jgwet.firebasestorage.app",
  apiKey: "AIzaSyBqQvUgy0__Tyo6CIBYJZGyLshkQSskZ08",
  authDomain: "skillselevate-jgwet.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "137479009081"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { app, db };
