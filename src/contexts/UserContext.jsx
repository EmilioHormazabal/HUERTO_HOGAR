import { createContext, useState } from "react";
import { updateUser } from "../services/firestoreService";

// Contexto para manejar el estado del usuario (logueado o no, datos del usuario)
export const UserContext = createContext();

// Proveedor del contexto
export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null); // Estado inicial sin usuario

    // Función para actualizar los datos del usuario
    const updateUserData = async (userData) => {
        if (user && user.uid) {
            try {
                await updateUser(user.uid, userData);
                // Actualizar el estado local con los nuevos datos
                setUser({ ...user, ...userData });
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
