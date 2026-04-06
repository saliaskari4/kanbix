import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDa_dYRpFQ-Nkwf_jLc_wJvwVChOEwNuvk",
  authDomain: "team-kanban-65ffc.firebaseapp.com",
  projectId: "team-kanban-65ffc",
  storageBucket: "team-kanban-65ffc.firebasestorage.app",
  messagingSenderId: "823193268592",
  appId: "1:823193268592:web:2138eed92a2e7079bb5fb5"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);