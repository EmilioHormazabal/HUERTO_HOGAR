import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
// Importamos el hook del carrito
import { useCart } from '../../contexts/CartContext';
// Importamos el contexto del usuario
import { UserContext } from '../../contexts/UserContext';

const Header = () => {
    // Extraemos la cantidad total de items
    const { totalItems } = useCart();
    // Extraemos el usuario del contexto
    const { user } = useContext(UserContext);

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
            {/* Logo o Nombre */}
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
                <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>
                   HuertoHogar 🍎
                </Link>
            </div>

            {/* Menú de Navegación */}
            <nav>
                <Link to="/" style={linkStyle}>Inicio</Link>
                <Link to="/catalogo" style={linkStyle}>Catálogo</Link>
                <Link to="/contacto" style={linkStyle}>Contacto</Link>
                <Link to="/nosotros" style={linkStyle}>Nosotros</Link>

                {/* Enlace al Carrito con Contador Dinámico */}
                <Link to="/carrito" style={linkStyle}>
                    🛒 Carrito
                    {totalItems > 0 && (
                        <span className="badge bg-success ms-2" style={{ fontSize: '0.8rem' }}>
                            {totalItems}
                        </span>
                    )}
                </Link>

                {/* Enlace al perfil según el rol del usuario */}
                {user?.rol === 'admin' ? (
                    <Link to="/perfil-admin" style={linkStyle}>Mi Perfil</Link>
                ) : user?.rol === 'vendedor' ? (
                    <Link to="/perfil-vendedor" style={linkStyle}>Mi Perfil</Link>
                ) : (
                    <Link to="/perfil-cliente" style={linkStyle}>Mi Perfil</Link>
                )}
            </nav>
        </header>
    );
};

export default Header;