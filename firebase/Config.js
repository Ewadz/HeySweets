import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCTMx7s0MWuGRANaqSBFlh0OV2jMzwKHoo",
  authDomain: "heysweets-fef99.firebaseapp.com",
  projectId: "heysweets-fef99",
  storageBucket: "heysweets-fef99.firebasestorage.app",
  messagingSenderId: "751442164434",
  appId: "1:751442164434:web:af0ff08366f69055324b0b",
  measurementId: "G-0HWDYL9WMJ"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);