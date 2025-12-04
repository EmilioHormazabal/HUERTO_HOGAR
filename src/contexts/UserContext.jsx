import { createContext, useState, useEffect } from "react";
import { updateUser } from "../services/firestoreService";
import { auth, db } from "../config/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

// Contexto para manejar el estado del usuario (logueado o no, datos del usuario)
export const UserContext = createContext();

// Proveedor del contexto
export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null); // Estado inicial sin usuario

    useEffect(() => {
        // Listener para mantener la sesión persistente
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                // Usuario autenticado, obtener datos de Firestore
                try {
                    const userDoc = await getDoc(doc(db, "usuario", firebaseUser.uid));
                    if (userDoc.exists()) {
                        const userData = userDoc.data();
                        const fullUser = {
                            uid: firebaseUser.uid,
                            ...userData
                        };
                        setUser(fullUser);
                        localStorage.setItem("usuario", JSON.stringify(fullUser));
                    }
                } catch (error) {
                    console.error("Error obteniendo datos del usuario:", error);
                }
            } else {
                // Usuario no autenticado
                setUser(null);
                localStorage.removeItem("usuario");
            }
        });

        // Cargar usuario desde localStorage si existe
        const storedUser = localStorage.getItem("usuario");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        return () => unsubscribe();
    }, []);

    // Función para actualizar los datos del usuario
    const updateUserData = async (userData) => {
        if (user && user.uid) {
            try {
                await updateUser(user.uid, userData);
                // Actualizar el estado local con los nuevos datos
                const updatedUser = { ...user, ...userData };
                setUser(updatedUser);
                localStorage.setItem("usuario", JSON.stringify(updatedUser));
                return true;
            } catch (error) {
                console.error("Error actualizando usuario:", error);
                throw error;
            }
        }
    };

    //Usamos UserContext.Provider para proveer el estado y la función para actualizarlo a los componentes hijos
    return (
        <UserContext.Provider value={{ user, setUser, updateUserData }}>
            {children}
        </UserContext.Provider>
    );
};
