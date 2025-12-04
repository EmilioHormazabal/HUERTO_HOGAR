import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../services/firestoreService";
import { useCart } from '../../contexts/CartContext';
import { UserContext } from '../../contexts/UserContext';
import Button from '../atoms/Button';

const ProductoDetalle = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { user } = useContext(UserContext);
    const [producto, setProducto] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const obtenerProducto = async () => {
            try {
                const docRef = doc(db, "producto", id);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    setProducto({ id: docSnap.id, ...docSnap.data() });
                } else {
                    setError("Producto no encontrado");
                }
                setLoading(false);
            } catch (error) {
                console.error("Error obteniendo producto:", error);
                setError("Error al cargar el producto");
                setLoading(false);
            }
        };

        if (id) {
            obtenerProducto();
        }
    }, [id]);

    const handleAddToCart = () => {
        if (producto) {
            addToCart(producto);
            alert('Producto agregado al carrito! 🛒');
        }
    };

    const handleBackToCatalog = () => {
        navigate('/catalogo');
    };

    if (loading) {
        return (
            <main>
                <header className="bienvenida text-center py-5">
                    <h1>Detalle del Producto</h1>
                    <img
                        src="/assets/image/Logo_Huerto_Hogar.jpg"
                        alt="Imagen de HuertoHogar"
                        className="mb-3 img-fluid"
                        style={{ maxWidth: '200px', height: 'auto' }}
                    />
                </header>
                <div className="container py-5 text-center">
                    <h2>Cargando producto... ⏳</h2>
                </div>
            </main>
        );
    }

    if (error || !producto) {
        return (
            <main>
                <header className="bienvenida text-center py-5">
                    <h1>Detalle del Producto</h1>
                    <img
                        src="/assets/image/Logo_Huerto_Hogar.jpg"
                        alt="Imagen de HuertoHogar"
                        className="mb-3 img-fluid"
                        style={{ maxWidth: '200px', height: 'auto' }}
                    />
                </header>
                <div className="container py-5 text-center">
                    <div className="alert alert-danger">
                        <h4>Error</h4>
                        <p>{error || "Producto no encontrado"}</p>
                        <Button onClick={handleBackToCatalog} className="btn btn-primary">
                            Volver al Catálogo
                        </Button>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main>
            {/* Header similar al Home */}
            <header className="bienvenida text-center py-5">
                <h1>Detalle del Producto</h1>
                <img
                    src="/assets/image/Logo_Huerto_Hogar.jpg"
                    alt="Imagen de HuertoHogar"
                    className="mb-3 img-fluid"
                    style={{ maxWidth: '200px', height: 'auto' }}
                />
                <p>Información completa del producto</p>
            </header>

            {/* Detalle del producto */}
            <section className="informacion container mb-5">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="card shadow-lg">
                            <div className="row g-0">
                                {/* Imagen del producto */}
                                <div className="col-md-6">
                                    <div className="card-img-top text-center bg-light py-5 display-1">
                                        {producto.imagen ? (
                                            <img
                                                src={producto.imagen}
                                                alt={producto.nombre}
                                                className="img-fluid rounded-start"
                                                style={{ maxHeight: '400px', objectFit: 'cover' }}
                                            />
                                        ) : (
                                            <span>🍎</span>
                                        )}
                                    </div>
                                </div>

                                {/* Información del producto */}
                                <div className="col-md-6">
                                    <div className="card-body p-4">
                                        <h2 className="card-title text-success mb-3">{producto.nombre}</h2>

                                        <div className="mb-3">
                                            <h4 className="text-primary fw-bold">${producto.precio}</h4>
                                            <small className="text-muted">
                                                Stock disponible: {producto.stock} unidades
                                            </small>
                                        </div>

                                        <div className="mb-4">
                                            <h5 className="card-subtitle mb-3 text-muted">Descripción</h5>
                                            <p className="card-text lead">{producto.descripcion}</p>
                                        </div>

                                        {/* Información adicional si existe */}
                                        {producto.categoria && (
                                            <div className="mb-3">
                                                <strong>Categoría:</strong> {producto.categoria}
                                            </div>
                                        )}

                                        {producto.origen && (
                                            <div className="mb-3">
                                                <strong>Origen:</strong> {producto.origen}
                                            </div>
                                        )}

                                        {producto.fechaCosecha && (
                                            <div className="mb-3">
                                                <strong>Fecha de cosecha:</strong> {new Date(producto.fechaCosecha.seconds * 1000).toLocaleDateString()}
                                            </div>
                                        )}

                                        {/* Botones de acción */}
                                        <div className="d-grid gap-2 mt-4">
                                            <Button
                                                onClick={handleAddToCart}
                                                className="btn btn-success btn-lg"
                                                disabled={producto.stock <= 0}
                                            >
                                                {producto.stock > 0 ? 'Añadir al Carrito 🛒' : 'Sin Stock'}
                                            </Button>

                                            <Button
                                                onClick={handleBackToCatalog}
                                                className="btn btn-outline-secondary"
                                            >
                                                ← Volver al Catálogo
                                            </Button>
                                        </div>

                                        {/* Información para admins */}
                                        {user && user.rol === 'admin' && (
                                            <div className="mt-3 p-3 bg-light rounded">
                                                <small className="text-muted">
                                                    <strong>Información para administradores:</strong><br/>
                                                    ID del producto: {producto.id}<br/>
                                                    Creado: {producto.createAt ? new Date(producto.createAt.seconds * 1000).toLocaleString() : 'N/A'}<br/>
                                                    Última actualización: {producto.updateAt ? new Date(producto.updateAt.seconds * 1000).toLocaleString() : 'N/A'}
                                                </small>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Textura final como en Home */}
            <div className="text-center mt-4">
                <img
                    src="/assets/image/papel-textura.jpg"
                    alt="textura"
                    className="img-fluid w-100"
                    style={{ height: '200px', objectFit: 'cover' }}
                />
            </div>
        </main>
    );
};

export default ProductoDetalle;
