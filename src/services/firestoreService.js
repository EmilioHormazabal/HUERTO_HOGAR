import { addDoc, collection } from "firebase/firestore";
import { db } from "../config/firebase";

export async function addUser(user){
    try {
        const docRef = await addDoc(collection(db, "usuario"), {
            ...user,
            createAt: new Date(),
        });
        console.log("Usuario registrado con ID:", docRef.id);
        return docRef;
    } catch (error) {
        console.log("Error al registrar usuario en firebase: ",error)
        throw error;
    }
}