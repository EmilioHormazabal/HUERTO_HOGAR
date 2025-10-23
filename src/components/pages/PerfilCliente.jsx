import React, { useContext } from "react";
import { UserContext } from "../../contexts/UserContext";

const PerfilCliente = () => {
    const { user } = useContext(UserContext); // Accedemos al usuario desde el contexto

    return (
        <div>
            <h2>Perfíl cliente </h2>
            <p>Bienvenido, {user?.nombre || "cliente"}!</p>
        </div>
    );
};

export default PerfilCliente;