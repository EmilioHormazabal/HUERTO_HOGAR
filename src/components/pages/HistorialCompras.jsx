import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../contexts/UserContext';
import { getUserPurchases } from '../../services/purchaseService';
import jsPDF from 'jspdf';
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
     * Genera y descarga la boleta en PDF
     */
    const imprimirBoletaPDF = (compra) => {
        try {
            const doc = new jsPDF();

            // Configuración de colores y fuentes
            const primaryColor = [139, 69, 19]; // Marrón para Huerto Hogar
            const secondaryColor = [100, 100, 100]; // Gris para texto secundario

            // Encabezado - Logo y nombre de la empresa
            doc.setFontSize(24);
            doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
            doc.text('HUERTO HOGAR', 105, 25, { align: 'center' });

            doc.setFontSize(12);
            doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
            doc.text('Productos Orgánicos y Frescos', 105, 35, { align: 'center' });
            doc.text('Venta de alimentos naturales y saludables', 105, 42, { align: 'center' });

            // Línea separadora
            doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
            doc.setLineWidth(0.5);
            doc.line(20, 50, 190, 50);

            // Información de la boleta
            doc.setFontSize(16);
            doc.setTextColor(0, 0, 0);
            doc.text('BOLETA ELECTRÓNICA', 105, 65, { align: 'center' });

            doc.setFontSize(10);
            doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
            doc.text(`N° Orden: ${compra.numeroOrden}`, 20, 80);
            doc.text(`Fecha: ${compra.fecha ? new Date(compra.fecha).toLocaleDateString('es-CL') : 'N/A'}`, 20, 87);
            doc.text(`Estado: ${compra.estado === 'completada' ? 'Completada' : 'Pendiente'}`, 20, 94);

            // Información del cliente
            doc.setFontSize(12);
            doc.setTextColor(0, 0, 0);
            doc.text('DATOS DEL CLIENTE', 20, 110);

            doc.setFontSize(10);
            doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
            doc.text(`Nombre: ${compra.cliente?.nombre || 'N/A'}`, 20, 120);
            doc.text(`RUT: ${compra.cliente?.rut || 'N/A'}`, 20, 127);
            doc.text(`Email: ${compra.cliente?.correo || 'N/A'}`, 20, 134);

            // Tabla de productos
            doc.setFontSize(12);
            doc.setTextColor(0, 0, 0);
            doc.text('DETALLE DE PRODUCTOS', 20, 150);

            // Encabezados de tabla
            doc.setFontSize(9);
            doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
            doc.text('Producto', 20, 165);
            doc.text('Cant.', 120, 165);
            doc.text('Precio', 140, 165);
            doc.text('Total', 165, 165);

            // Línea bajo encabezados
            doc.line(20, 168, 190, 168);

            // Productos
            let yPosition = 175;
            let subtotal = 0;

            if (compra.productos && compra.productos.length > 0) {
                compra.productos.forEach((producto, index) => {
                    if (yPosition > 250) { // Nueva página si es necesario
                        doc.addPage();
                        yPosition = 30;
                    }

                    const cantidad = producto.cantidad || 1;
                    const precio = producto.precio || 0;
                    const totalProducto = cantidad * precio;
                    subtotal += totalProducto;

                    doc.setFontSize(8);
                    doc.setTextColor(0, 0, 0);

                    // Nombre del producto (truncado si es muy largo)
                    const nombreProducto = producto.nombre.length > 25 ?
                        producto.nombre.substring(0, 22) + '...' : producto.nombre;
                    doc.text(nombreProducto, 20, yPosition);

                    // Cantidad, precio y total
                    doc.text(cantidad.toString(), 125, yPosition);
                    doc.text(`$${precio.toLocaleString('es-CL')}`, 140, yPosition);
                    doc.text(`$${totalProducto.toLocaleString('es-CL')}`, 165, yPosition);

                    yPosition += 8;
                });
            }

            // Línea separadora antes del total
            doc.line(20, yPosition + 5, 190, yPosition + 5);

            // Totales
            yPosition += 15;
            doc.setFontSize(10);
            doc.setTextColor(0, 0, 0);
            doc.text(`Subtotal: $${subtotal.toLocaleString('es-CL')}`, 140, yPosition);

            // Calcular IVA (19% en Chile)
            const iva = Math.round(subtotal * 0.19);
            yPosition += 8;
            doc.text(`IVA (19%): $${iva.toLocaleString('es-CL')}`, 140, yPosition);

            // Total final
            const total = subtotal + iva;
            yPosition += 8;
            doc.setFontSize(12);
            doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
            doc.text(`TOTAL: $${total.toLocaleString('es-CL')}`, 140, yPosition);

            // Información adicional
            yPosition += 20;
            doc.setFontSize(8);
            doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
            doc.text('Gracias por tu compra en Huerto Hogar', 105, yPosition, { align: 'center' });
            yPosition += 6;
            doc.text('Productos frescos y orgánicos para tu hogar', 105, yPosition, { align: 'center' });

            // Información de contacto
            yPosition += 15;
            doc.setFontSize(7);
            doc.text('HUERTO HOGAR - Venta de productos orgánicos', 105, yPosition, { align: 'center' });
            yPosition += 4;
            doc.text('Email: contacto@huertohogar.cl | Tel: +56 9 1234 5678', 105, yPosition, { align: 'center' });
            yPosition += 4;
            doc.text('www.huertohogar.cl', 105, yPosition, { align: 'center' });

            // Pie de página con fecha de emisión
            const fechaEmision = new Date().toLocaleDateString('es-CL') + ' ' + new Date().toLocaleTimeString('es-CL');
            doc.setFontSize(6);
            doc.text(`Boleta generada el: ${fechaEmision}`, 20, 285);

            // Guardar el PDF
            const fileName = `Boleta_HuertoHogar_${compra.numeroOrden}.pdf`;
            doc.save(fileName);

        } catch (error) {
            console.error('Error generando PDF:', error);
            alert('Error al generar el PDF. Por favor, inténtalo de nuevo.');
        }
    };

    /**
     * Simula el envío de la boleta por email
     */
    const enviarBoletaEmail = (compra) => {
        // En una implementación real, aquí se enviaría el email
        // Por ahora, mostramos un mensaje informativo
        alert(`Boleta enviada a: ${compra.cliente?.correo || 'tu correo electrónico'}\n\nEn una implementación completa, aquí se enviaría la boleta por email usando un servicio como SendGrid, Mailgun o similar.`);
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
