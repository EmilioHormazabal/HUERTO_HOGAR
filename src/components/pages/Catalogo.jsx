import React, { useEffect, useState, useContext } from 'react';
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../services/firestoreService";
// 1. IMPORTAMOS EL CONTEXTO DEL CARRITO
import { useCart } from '../../contexts/CartContext';
// 2. IMPORTAMOS EL CONTEXTO DEL USUARIO
import { UserContext } from '../../contexts/UserContext';
import { Link } from 'react-router-dom';

const Catalogo = () => {
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(true);

    // 2. EXTRAEMOS LA FUNCIÓN addToCart
    const { addToCart } = useCart();
    const { user } = useContext(UserContext);

    useEffect(() => {
        const obtenerProductos = async () => {
            try {
                const productosCollection = collection(db, "producto");
                const data = await getDocs(productosCollection);
                const listaProductos = data.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setProductos(listaProductos);
                setLoading(false);
            } catch (error) {
                console.error("Error conectando a Firebase:", error);
                setLoading(false);
            }
        };
        obtenerProductos();
    }, []);

    if (loading) return <div className="container py-5 text-center"><h2>Cargando... ⏳</h2></div>;

    return (
        <div className="container py-5">
            <h2 className="text-center mb-4">Nuestros Productos</h2>
            
            {productos.length === 0 ? (
                <div className="alert alert-warning text-center">No hay productos.</div>
            ) : (
                <div className="row">
                    {productos.map((prod) => (
                        <div className="col-md-3 mb-4" key={prod.id}>
                            <div className="card h-100 shadow-sm">
                                <div className="card-img-top text-center bg-light py-4 display-4">
                                    {prod.imagen ? (
                                        <img src={prod.imagen} alt={prod.nombre} className="img-fluid" style={{maxHeight:'150px'}}/>
                                    ) : (
                                        <span>🍎</span>
                                    )}
                                </div>
                                <div className="card-body text-center">
                                    <h5 className="card-title">{prod.nombre}</h5>
                                    <p className="card-text small text-muted">{prod.descripcion}</p>
                                    <p className="card-text text-success fw-bold fs-5">${prod.precio}</p>

                                    {/* Botón para ver detalles */}
                                    <Link
                                        to={`/producto/${prod.id}`}
                                        className="btn btn-outline-primary w-100 mb-2"
                                    >
                                        Ver Detalles 👁️
                                    </Link>

                                    {/* 3. CONECTAMOS EL BOTÓN */}
                                    <button
                                        className="btn btn-success w-100"
                                        onClick={() => addToCart(prod)} // <-- AQUÍ OCURRE LA MAGIA
                                    >
                                        Añadir al Carrito 🛒
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Catalogo;