import { db } from "../config/firebase";
import { collection, addDoc, doc, setDoc, updateDoc, deleteDoc, getDocs } from "firebase/firestore";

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

// Funciones para gestión de productos
export async function addProduct(product){
    try {
        const docRef = await addDoc(collection(db, "producto"), {
            ...product,
            createAt: new Date(),
        });
        console.log("Producto agregado con ID:", docRef.id);
        return docRef;
    } catch (error) {
        console.log("Error al agregar producto: ", error);
        throw error;
    }
}

export async function updateProduct(productId, productData){
    try {
        const docRef = doc(db, "producto", productId);
        await updateDoc(docRef, {
            ...productData,
            updateAt: new Date(),
        });
        console.log("Producto actualizado con ID:", productId);
        return docRef;
    } catch (error) {
        console.log("Error al actualizar producto: ", error);
        throw error;
    }
}

export async function deleteProduct(productId){
    try {
        const docRef = doc(db, "producto", productId);
        await deleteDoc(docRef);
        console.log("Producto eliminado con ID:", productId);
        return docRef;
    } catch (error) {
        console.log("Error al eliminar producto: ", error);
        throw error;
    }
}

// Función para actualizar datos del usuario
export async function updateUser(userId, userData){
    try {
        const docRef = doc(db, "usuario", userId);
        await updateDoc(docRef, {
            ...userData,
            updateAt: new Date(),
        });
        console.log("Usuario actualizado con ID:", userId);
        return docRef;
    } catch (error) {
        console.log("Error al actualizar usuario: ", error);
        throw error;
    }
}
