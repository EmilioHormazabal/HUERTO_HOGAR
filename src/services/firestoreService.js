import { db } from "../config/firebase";
import { collection, addDoc, doc, setDoc } from "firebase/firestore";

// --- LA SOLUCIÓN: Exportamos db para que los otros archivos lo puedan usar ---
export { db };

export async function addUser(user){
    try {
        // Usar setDoc con el UID como ID del documento para facilitar búsquedas
        const docRef = doc(db, "usuario", user.uid);
        await setDoc(docRef, {
            ...user,
            createAt: new Date(),
        });
        console.log("Usuario registrado con ID:", user.uid);
        return docRef;
    } catch (error) {
        console.log("Error al registrar usuario: ",error);
        throw error; // Propagar el error para mantenerlo en el frontend
    }
}
