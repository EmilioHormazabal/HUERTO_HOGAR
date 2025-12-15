import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../contexts/UserContext';
import { getUserPurchases } from '../../services/purchaseService';
import './Exito.css'; // Reutilizar estilos de CompraExitosa

/**
 * Componente de Historial de Compras
 * Muestra todas las boletas completas de compras del usuario
 */
const HistorialCompras = () => {
    const [compras, setCompras] = useState([]);
    const { user } = useContext(UserContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        // Obtener compras del usuario
        const userPurchases = getUserPurchases(user.id || user.correo);

        // Filtrar compras únicas por numeroOrden para evitar duplicados
        const uniqueCompras = userPurchases.filter((compra, index, self) =>
            index === self.findIndex(c => c.numeroOrden === compra.numeroOrden)
        );

        // Ordenar por fecha más reciente primero
        uniqueCompras.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

        setCompras(uniqueCompras);
    }, [user, navigate]);

    /**
     * Simula la impresión de la boleta en PDF
     */
    const imprimirBoletaPDF = (compra) => {
        alert(`Generando boleta en PDF para la orden ${compra.numeroOrden}...\nLa descarga comenzará en breve.`);
        // En una implementación real, aquí se generaría el PDF
    };

    /**
     * Simula el envío de la boleta por email
     */
    const enviarBoletaEmail = (compra) => {
        alert(`Boleta enviada a: ${compra.cliente.correo}\nRevisa tu bandeja de entrada.`);
    };

    if (!user) {
        return (
            <div className="cargando">
                <div className="spinner">🔄</div>
                <p>Redirigiendo al login...</p>
            </div>
        );
    }

    return (
        <div className="historial-compras-container">
            {/* Encabezado */}
            <header className="bienvenida text-center py-5">
                <h1>Historial de Compras</h1>
                <img
                    src="/assets/image/Logo_Huerto_Hogar.jpg"
                    alt="Imagen de HuertoHogar"
                    className="mb-3 img-fluid"
                    style={{ maxWidth: '200px', height: 'auto' }}
                />
                <p>Revisa todas tus boletas de compra</p>
            </header>

            {compras.length === 0 ? (
                <div className="container text-center py-5">
                    <p className="text-muted">No tienes compras registradas aún.</p>
                    <button
                        className="btn btn-primary"
                        onClick={() => navigate('/catalogo')}
                    >
                        Ir al Catálogo
                    </button>
                </div>
            ) : (
                <div className="container">
                    {compras.map((compra, index) => (
                        <div key={compra.numeroOrden || index} className="card mb-3 shadow-sm">
                            <div className="card-header bg-light border-bottom-0">
                                <div className="row align-items-center">
                                    <div className="col-6">
                                        <h6 className="mb-1 fw-bold" style={{ color: '#8B4513' }}>Orden #{compra.numeroOrden}</h6>
                                        <small className="text-muted d-block">
                                            📅 {compra.fecha ? new Date(compra.fecha).toLocaleDateString('es-CL') : 'Fecha no disponible'}
                                        </small>
                                    </div>
                                    <div className="col-6 text-end">
                                        <div className="d-flex flex-column align-items-end">
                                            <span className="fw-bold text-success fs-5">${compra.total?.toLocaleString('es-CL')}</span>
                                            <span className={`badge ${compra.estado === 'completada' ? 'bg-success' : 'bg-warning'} mt-1`}>
                                                {compra.estado === 'completada' ? '✅ Completada' : '⏳ Pendiente'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="card-body pt-0">
                                <div className="row g-3">
                                    <div className="col-md-8">
                                        <div className="productos-resumen">
                                            <h6 className="mb-2 text-secondary">🛒 Productos</h6>
                                            {compra.productos && compra.productos.slice(0, 3).map((producto, idx) => (
                                                <div key={idx} className="d-flex align-items-center mb-2 p-2 bg-light rounded">
                                                    <img
                                                        src={producto.imagen}
                                                        alt={producto.nombre}
                                                        className="me-3 flex-shrink-0"
                                                        style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #dee2e6' }}
                                                        onError={(e) => {
                                                            e.target.src = 'https://via.placeholder.com/45x45/cccccc/969696?text=Img';
                                                        }}
                                                    />
                                                    <div className="flex-grow-1">
                                                        <div className="fw-medium text-dark mb-1">{producto.nombre}</div>
                                                        <div className="d-flex justify-content-between align-items-center">
                                                            <small className="text-muted">Cant: {producto.cantidad || 1}</small>
                                                            <small className="fw-medium" style={{ color: '#8B4513' }}>${producto.precio?.toLocaleString('es-CL')}</small>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                            {compra.productos && compra.productos.length > 3 && (
                                                <div className="text-muted small">...y {compra.productos.length - 3} más</div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <div className="d-grid gap-2">
                                            <button
                                                className="btn btn-outline-primary btn-sm d-flex align-items-center justify-content-center"
                                                onClick={() => imprimirBoletaPDF(compra)}
                                            >
                                                <span className="me-1">📄</span>
                                                <span>PDF</span>
                                            </button>
                                            <button
                                                className="btn btn-outline-secondary btn-sm d-flex align-items-center justify-content-center"
                                                onClick={() => enviarBoletaEmail(compra)}
                                            >
                                                <span className="me-1">✉️</span>
                                                <span>Email</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'url(/assets/image/papel-textura.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.5, zIndex: -1, height:"100vh", width:"100vw" }}></div>
        </div>
    );
};

export default HistorialCompras;
