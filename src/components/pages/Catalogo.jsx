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
    const [productosFiltrados, setProductosFiltrados] = useState([]);
    const [loading, setLoading] = useState(true);
    const [busqueda, setBusqueda] = useState('');
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todas');

    // 2. EXTRAEMOS LA FUNCIÓN addToCart
    const { addToCart } = useCart();
    const { user } = useContext(UserContext);

    // Extraer categorías únicas de los productos
    const categorias = ['Todas', ...new Set(productos.map(prod => prod.categoria).filter(Boolean))];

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
                setProductosFiltrados(listaProductos);
                setLoading(false);
            } catch (error) {
                console.error("Error conectando a Firebase:", error);
                setLoading(false);
            }
        };
        obtenerProductos();
    }, []);

    // Filtrar productos cuando cambie la búsqueda o categoría
    useEffect(() => {
        let filtrados = productos;

        // Filtrar por búsqueda
        if (busqueda.trim()) {
            filtrados = filtrados.filter(prod =>
                (prod.nombre && prod.nombre.toLowerCase().includes(busqueda.toLowerCase())) ||
                (prod.descripcion && prod.descripcion.toLowerCase().includes(busqueda.toLowerCase()))
            );
        }

        // Filtrar por categoría
        if (categoriaSeleccionada !== 'Todas') {
            filtrados = filtrados.filter(prod => prod.categoria && prod.categoria === categoriaSeleccionada);
        }

        setProductosFiltrados(filtrados);
    }, [productos, busqueda, categoriaSeleccionada]);

    if (loading) return <div className="container py-5 text-center"><h2>Cargando... ⏳</h2></div>;

    return (
        <div className="container py-5">
            <h2 className="text-center mb-4">Nuestros Productos</h2>

            {/* Barra de búsqueda y filtros */}
            <div className="row mb-4">
                <div className="col-md-6">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Buscar productos..."
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                    />
                </div>
                <div className="col-md-6">
                    <select
                        className="form-select"
                        value={categoriaSeleccionada}
                        onChange={(e) => setCategoriaSeleccionada(e.target.value)}
                    >
                        {categorias.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </div>

            {productosFiltrados.length === 0 ? (
                <div className="alert alert-warning text-center">
                    {productos.length === 0 ? "No hay productos." : "No se encontraron productos con los filtros aplicados."}
                </div>
            ) : (
                <div className="row">
                    {productosFiltrados.map((prod) => (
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