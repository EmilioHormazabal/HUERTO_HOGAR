import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    // Estilos simples para que se vea como una barra de navegación
    const headerStyle = {
        background: '#333',
        color: '#fff',
        padding: '1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    };

    const linkStyle = {
        color: '#fff',
        textDecoration: 'none',
        marginRight: '15px',
        fontSize: '18px'
    };

    return (
        <header style={headerStyle}>
            {/* Logo o Nombre de la tienda */}
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
                <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>
                   Mi Proyecto
                </Link>
            </div>

            {/* Menú de Navegación */}
            <nav>
                <Link to="/" style={linkStyle}>Inicio</Link>
                <Link to="/catalogo" style={linkStyle}>Catálogo</Link>
                <Link to="/nosotros" style={linkStyle}>Nosotros</Link>
                
                {/* Botones de usuario */}
                <Link to="/perfil-cliente" style={linkStyle}>Mi Perfil</Link>
                <Link to="/carrito" style={linkStyle}>🛒 Carrito</Link>
            </nav>
        </header>
    );
};

export default Header;