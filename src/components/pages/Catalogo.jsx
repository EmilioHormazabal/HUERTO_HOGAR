import React, { useEffect, useState } from 'react';
// Importamos las herramientas de Firebase
import { collection, getDocs } from "firebase/firestore";
// Importamos la base de datos
import { db } from "../../services/firestoreService";
// Importamos Link para los botones

const Catalogo = () => {
    // Estado para guardar los productos
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const obtenerProductos = async () => {
            try {
                // Referencia a la colección "producto" en Firebase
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

    // Si está cargando, mostramos un mensaje
    if (loading) {
        return (
            <div className="container py-5 text-center">
                <h2>Cargando productos... ⏳</h2>
            </div>
        );
    }

    // Renderizamos el catálogo
    return (
        <div className="container py-5">
            <h2 className="text-center mb-4">Nuestros Productos</h2>
            
            {productos.length === 0 ? (
                <div className="alert alert-warning text-center">
                    No se encontraron productos. 
                    <br />
                    (Revisa que tu colección en Firebase se llame <strong>"producto"</strong>).
                </div>
            ) : (
                <div className="row">
                    {productos.map((prod) => (
                        <div className="col-md-3 mb-4" key={prod.id}>
                            <div className="card h-100 shadow-sm">
                                {/* Imagen del producto */}
                                <div className="card-img-top text-center bg-light py-4 display-4">
                                    {prod.imagen ? (
                                        <img src={prod.imagen} alt={prod.nombre} className="img-fluid" style={{maxHeight:'150px'}}/>
                                    ) : (
                                        <span>🍎</span>
                                    )}
                                </div>
                                
                                <div className="card-body text-center">
                                    <h5 className="card-title">{prod.nombre || "Sin nombre"}</h5>
                                    <p className="card-text small text-muted">
                                        {prod.descripcion || "Fresco del campo"}
                                    </p>
                                    <p className="card-text text-success fw-bold fs-5">
                                        ${prod.precio || 0}
                                    </p>
                                    <button className="btn btn-outline-success w-100">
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