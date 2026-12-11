import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC7LZGv_K_CW636CdCFOD-dniBm4ao_Dpc",
  authDomain: "call-games-2ecd6.firebaseapp.com",
  projectId: "call-games-2ecd6",
  storageBucket: "call-games-2ecd6.firebasestorage.app",
  messagingSenderId: "28863644251",
  appId: "1:28863644251:web:21d08bbbd3491d519fb57e"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);