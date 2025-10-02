import { useLocation } from "react-router-dom";

function useQuery() { return new URLSearchParams(useLocation().search);}

const PerfilAdmin = () => {
    const q = useQuery();
    return <h2>Perfíl Administrador - Bienvenido {q.get("nombre")}</h2>
};

export default PerfilAdmin;