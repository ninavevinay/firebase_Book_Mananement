
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

export const firebaseConfig = {
  apiKey: "AIzaSyDNpbwkf2kVZ7km5AmMGUQ4PWGmIZ4McWM",
  authDomain: "app-book-b01ce.firebaseapp.com",
  projectId: "app-book-b01ce",
  storageBucket: "app-book-b01ce.appspot.com",
  messagingSenderId: "960383126522",
  appId: "1:960383126522:web:31701a11bc47b109c33243",
  measurementId: "G-S9SNMSKQM7"
};

const app = initializeApp(firebaseConfig);

// Firestore database
export const db = getFirestore(app);