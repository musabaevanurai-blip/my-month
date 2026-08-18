import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAUfjt5hsNaKYcGQs-080E7zwaaqdeEKWU",
  authDomain: "my-month-14290.firebaseapp.com",
  projectId: "my-month-14290",
  storageBucket: "my-month-14290.firebasestorage.app",
  messagingSenderId: "512560574894",
  appId: "1:512560574894:web:edf6946e711d2ae255983f",
  measurementId: "G-S0S9J3GXZQ"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);