import Home from "../components/pages/Home";
import PerfilAdmin from "../components/pages/PerfilAdmin";
import PerfilCliente from "../components/pages/PerfilCliente";
import PerfilVendedor from "../components/pages/PerfilVendedor";
import Header from "../components/organisms/Header";
import Footer from "../components/organisms/Footer";
import Catalogo from "../components/pages/Catalogo";
import Carrito from "../components/pages/Carrito";
import Checkout from "../components/pages/Checkout";
import CompraExitosa from "../components/pages/CompraExitosa";
import ErrorPago from "../components/pages/ErrorPago";
import Login from "../components/pages/Login";
import Registro from "../components/pages/Registro";
import Contacto from "../components/pages/Contacto";
// Importa tu nueva página de Nosotros (asegúrate de haber creado el archivo en el paso anterior)
import Nosotros from "../components/pages/Nosotros";
import GestionProductos from "../components/pages/GestionProductos";
import ProductoDetalle from "../components/pages/ProductoDetalle";
import HistorialCompras from "../components/pages/HistorialCompras";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { UserProvider } from "../contexts/UserContext";
import { CartProvider } from "../contexts/CartContext";

function App() {
    return (
        <UserProvider>
            <CartProvider>
                <Router>
                    <div className="App">
                        <Header />
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/registro" element={<Registro />} />
                            <Route path="/catalogo" element={<Catalogo />} />
                            <Route path="/carrito" element={<Carrito />} />
                            <Route path="/checkout" element={<Checkout />} />
                            <Route path="/compra-exitosa" element={<CompraExitosa />} />
                            <Route path="/error-pago" element={<ErrorPago />} />
                            <Route path="/nosotros" element={<Nosotros />} />
                            <Route path="/perfil-admin" element={<PerfilAdmin />} />
                            <Route path="/perfil-cliente" element={<PerfilCliente />} />
                            <Route path="/perfil-vendedor" element={<PerfilVendedor />} />
                            <Route path="/gestion-productos" element={<GestionProductos />} />
                            <Route path="/producto/:id" element={<ProductoDetalle />} />
                            <Route path="/contacto" element={<Contacto />} />
                            <Route path="/historial-compras" element={<HistorialCompras />} />
                        </Routes>
                        <Footer />
                    </div>
                </Router>
            </CartProvider>
        </UserProvider>
    );
}

export default App;
