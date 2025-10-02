import { Route, BrowserRouter as Router, Switch } from "react-router-dom";
import PerfilAdmin from "../components/pages/PerfilAdmin";
import PerfilCliente from "../components/pages/PerfilCliente";
import Home from "../components/pages/Registro";

const RouterConfig = ( ) => (
    <Router>
        <Switch>
            <Route exact path="/" component={Home} />
            <Route path="/PerfilCliente" component={PerfilCliente}/>
            <Route path="/PerfilAdmin" component={PerfilAdmin}/>
        </Switch>
    </Router>
);

export default RouterConfig;