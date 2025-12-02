import React from 'react';

const Footer = () => {
    return (
        <footer className="text-center py-4 bg-light text-secondary mt-auto">
            <div className="container">
                <small>
                    &copy; 2025 Huerto Hogar | 
                    {/* Puedes poner enlaces reales aquí si quieres */}
                    <a href="#" className="text-success ms-2" style={{ textDecoration: 'none' }}>
                        Síguenos en redes sociales
                    </a>
                </small>
            </div>
        </footer>
    );
};

export default Footer;