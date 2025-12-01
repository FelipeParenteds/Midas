import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyAd1zKj5FAp5p03zXNl3fGRNwD3sLFwlDQ",
  authDomain: "midas02025.firebaseapp.com",
  databaseURL: "https://midas02025-default-rtdb.firebaseio.com",
  projectId: "midas02025",
  storageBucket: "midas02025.firebasestorage.app",
  messagingSenderId: "352486673883",
  appId: "1:352486673883:web:282543130c650edde3ebfe",
  measurementId: "G-RH13NJ16M0"
};


export const firebase = initializeApp(firebaseConfig);
export const auth = getAuth(firebase);