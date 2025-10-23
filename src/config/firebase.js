import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

import { getAuth } from "firebase/auth"; // Importar auth

const firebaseConfig = {
    apiKey: "AIzaSyD8yim_T-ST42Hb8bmT8lnJ4rA0oWFFvXA",
    authDomain: "tiendahuertohogar-3e504.firebaseapp.com",
    projectId: "tiendahuertohogar-3e504",
    storageBucket: "tiendahuertohogar-3e504.appspot.com", // Actualizar
    messagingSenderId: "639270890195",
    appId: "1:639270890195:web:b7b8d8c71c9238a44a0226",
    measurementId: "G-NCGQV88EMC"
  };
  
  // Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app); //Se exporta auth