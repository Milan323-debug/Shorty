// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "shorty-milan.firebaseapp.com",
  projectId: "shorty-milan",
  storageBucket: "shorty-milan.firebasestorage.app",
  messagingSenderId: "251543239604",
  appId: "1:251543239604:web:0919e6153c13a5703310e1",
  measurementId: "G-63BQS9FCBT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
