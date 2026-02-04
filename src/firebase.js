import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyBuNWs2DRvVid7YgeFW8Snz18HGhQG-9WU",
    authDomain: "zekeriya-9f824.firebaseapp.com",
    projectId: "zekeriya-9f824",
    storageBucket: "zekeriya-9f824.firebasestorage.app",
    messagingSenderId: "696316283248",
    appId: "1:696316283248:web:c35459a90cf83f7cc827b5",
    measurementId: "G-59YJE0QY80"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
