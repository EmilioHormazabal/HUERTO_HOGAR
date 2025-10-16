import { Route, BrowserRouter as Router, Switch } from "react-router-dom";
import PerfilAdmin from "../components/pages/PerfilAdmin";
import PerfilCliente from "../components/pages/PerfilCliente";
import Home from "../components/pages/Registro";
import CompraExitosa from "../components/pages/CompraExitosa";
import ErrorPago from "../components/pages/ErrorPago";
import Header from "../components/organisms/Header";
import Footer from "../components/organisms/Footer";

import Catalogo from "../components/pages/Catalogo";
import Carrito from "../components/pages/Carrito";
import Checkout from "../components/pages/Checkout";

const RouterConfig = ( ) => (
    <Router>
        <Switch>
            <Route exact path="/" component={Home} />
            <Route path="/perfilCliente" component={PerfilCliente}/>
            <Route path="/perfilAdmin" component={PerfilAdmin}/>
            <Route path="/catalogo" component={Catalogo}/>
            <Route path="/carrito" component={Carrito}/>
            <Route path="/checkout" component={Checkout}/>
            <Route path="/exito" component={CompraExitosa}/>
            <Route path="/error" component={ErrorPago}/>
        </Switch>
    </Router>
);

export default RouterConfig;