import { db } from "../config/firebase";
import { collection, addDoc} from "firebase/firestore";

// --- LA SOLUCIÓN: Exportamos db para que los otros archivos lo puedan usar ---
export { db }; 

export async function addUser(user){
    try {
        const docRef = await addDoc(collection(db, "usuario"), {
            ...user, // usuario = { nombre, correo, clave, fecha}
            createAt: new Date(),
        });
        console.log("Usuario registrado con ID:", docRef.id);
        return docRef;
    } catch (error) {
        console.log("Error al registrar usuario: ",error);
        throw error; // Propagar el error para mantenerlo en el frontend
    }
}

export { db };