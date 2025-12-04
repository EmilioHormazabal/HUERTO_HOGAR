import React from 'react';
// 1. Cambiamos Switch por Routes y nos aseguramos de importar BrowserRouter
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Tus imports siguen igual
import Home from "../components/pages/Home";
import Login from "../components/pages/Login";
import Registro from "../components/pages/Registro";
import PerfilAdmin from "../components/pages/PerfilAdmin";
import PerfilCliente from "../components/pages/PerfilCliente";
import Header from "../components/organisms/Header";
import Footer from "../components/organisms/Footer";
import Catalogo from "../components/pages/Catalogo";
import Carrito from "../components/pages/Carrito";
import Checkout from "../components/pages/Checkout";
import CompraExitosa from "../components/pages/CompraExitosa";
import ErrorPago from "../components/pages/ErrorPago";

// Importa tu nueva página de Nosotros (asegúrate de haber creado el archivo en el paso anterior)
import Nosotros from "../components/pages/Nosotros";

const RouterConfig = () => {
    return (
        // 2. ¡IMPORTANTE! Todo debe estar dentro de BrowserRouter
        <BrowserRouter>
            
            <Header />
            
            {/* 3. Switch ahora es Routes */}
            <Routes>
                {/* 4. component={X} ahora es element={<X />} */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/registro" element={<Registro />} />
                <Route path="/perfil-admin" element={<PerfilAdmin />} />
                <Route path="/perfil-cliente" element={<PerfilCliente />} />
                <Route path="/catalogo" element={<Catalogo />} />
                <Route path="/carrito" element={<Carrito />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/exito" element={<CompraExitosa />} />
                <Route path="/error" element={<ErrorPago />} />

                {/* Aquí agregamos tu nueva ruta */}
                <Route path="/nosotros" element={<Nosotros />} />
            </Routes>

            <Footer />

        </BrowserRouter>
    );
};

export default RouterConfig;