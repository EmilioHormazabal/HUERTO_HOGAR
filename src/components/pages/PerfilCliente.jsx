import { useLocation } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../../contexts/UserContext";
function useQuery() { return new URLSearchParams(useLocation().search);}

const PerfilCliente = () => {
    const { user } = useContext(UserContext);

    return (
        <div>
            <h2>Perfíl cliente </h2>
            <h2>Bienvenido, {user?.nombre || "cliente"}</h2>
        </div>
    )
};

export default PerfilCliente;