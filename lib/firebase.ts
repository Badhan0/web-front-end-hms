import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAw4ZwuiEAHM4M8AT3e73-rPl-lfqRUEFU",
  authDomain: "h-m-s-36b6f.firebaseapp.com",
  projectId: "h-m-s-36b6f",
  storageBucket: "h-m-s-36b6f.firebasestorage.app",
  messagingSenderId: "1017313384983",
  appId: "1:1017313384983:web:6695ed3d38adc04e73da52"
};

// Initialize Firebase (Prevents duplicate app initialization in Next.js)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Export common services for use in other components
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
