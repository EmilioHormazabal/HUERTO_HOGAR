import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
    apiKey: "AIzaSyD8yim_T-ST42Hb8bmT8lnJ4rA0oWFFvXA",
    authDomain: "tiendahuertohogar-3e504.firebaseapp.com",
    projectId: "tiendahuertohogar-3e504",
    storageBucket: "tiendahuertohogar-3e504.firebasestorage.app",
    messagingSenderId: "639270890195",
    appId: "1:639270890195:web:b7b8d8c71c9238a44a0226",
    measurementId: "G-NCGQV88EMC"
  };
  
  // Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);