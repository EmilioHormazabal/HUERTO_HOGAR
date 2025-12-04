import React, { useEffect, useState, useContext } from 'react';
import { collection, getDocs } from "firebase/firestore";
import { db, addProduct, updateProduct, deleteProduct, convertAllStocksToNumber } from "../../services/firestoreService";
import { UserContext } from "../../contexts/UserContext";
import Input from "../atoms/Input";
import Button from "../atoms/Button";

const GestionProductos = () => {
    const { user } = useContext(UserContext);
    const [productos, setProductos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: '',
        precio: '',
        stock: '',
        imagen: ''
    });
    const [message, setMessage] = useState('');
    const [convertingStocks, setConvertingStocks] = useState(false);

    useEffect(() => {
        if (user?.rol === 'admin') {
            obtenerProductos();
        }
    }, [user]);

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

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData({
            ...formData,
            [id]: id === 'stock' || id === 'precio' ? Number(value) : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingProduct) {
                await updateProduct(editingProduct.id, formData);
                setMessage('Producto actualizado correctamente');
            } else {
                await addProduct(formData);
                setMessage('Producto agregado correctamente');
            }
            obtenerProductos();
            resetForm();
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            console.error('Error:', error);
            setMessage('Error al guardar el producto');
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setFormData({
            nombre: product.nombre,
            descripcion: product.descripcion,
            precio: product.precio,
            stock: product.stock,
            imagen: product.imagen
        });
        setShowForm(true);
    };

    const handleDelete = async (productId) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar este producto?')) {
            try {
                await deleteProduct(productId);
                setMessage('Producto eliminado correctamente');
                obtenerProductos();
                setTimeout(() => setMessage(''), 3000);
            } catch (error) {
                console.error('Error:', error);
                setMessage('Error al eliminar el producto');
            }
        }
    };

    const resetForm = () => {
        setFormData({
            nombre: '',
            descripcion: '',
            precio: '',
            stock: '',
            imagen: ''
        });
        setEditingProduct(null);
        setShowForm(false);
    };

    if (!user || user.rol !== 'admin') {
        return (
            <main>
                <header className="bienvenida text-center py-5">
                    <h1>Acceso Denegado</h1>
                    <img
                        src="/assets/image/Logo_Huerto_Hogar.jpg"
                        alt="Imagen de HuertoHogar"
                        className="mb-3 img-fluid"
                        style={{ maxWidth: '200px', height: 'auto' }}
                    />
                    <p>No tienes permisos para acceder a esta página</p>
                </header>
            </main>
        );
    }

    if (loading) return <div className="container py-5 text-center"><h2>Cargando... ⏳</h2></div>;

    return (
        <main>
            {/* Header similar al Home */}
            <header className="bienvenida text-center py-5">
                <h1>Gestión de Productos</h1>
                <img
                    src="/assets/image/Logo_Huerto_Hogar.jpg"
                    alt="Imagen de HuertoHogar"
                    className="mb-3 img-fluid"
                    style={{ maxWidth: '200px', height: 'auto' }}
                />
                <p>Administra el catálogo de productos</p>
            </header>

            {/* Gestión de productos */}
            <section className="informacion container mb-5">
                <div className="row justify-content-center">
                    <div className="col-md-10">
                        <div className="card shadow-sm">
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <h3>Productos</h3>
                                    <div>
                                        <Button
                                            onClick={async () => {
                                                if (window.confirm('¿Convertir todos los stocks de string a number? Esto actualizará todos los productos existentes.')) {
                                                    setConvertingStocks(true);
                                                    try {
                                                        const convertedCount = await convertAllStocksToNumber();
                                                        setMessage(`¡Convertidos ${convertedCount} stocks de string a number!`);
                                                        obtenerProductos();
                                                    } catch (error) {
                                                        setMessage('Error al convertir stocks');
                                                    } finally {
                                                        setConvertingStocks(false);
                                                    }
                                                    setTimeout(() => setMessage(''), 5000);
                                                }
                                            }}
                                            className="btn btn-info me-2"
                                            disabled={convertingStocks}
                                        >
                                            {convertingStocks ? 'Convirtiendo...' : '🔄 Convertir Stocks'}
                                        </Button>
                                        <Button
                                            onClick={() => setShowForm(!showForm)}
                                            className="btn btn-success"
                                        >
                                            {showForm ? 'Cancelar' : '+ Nuevo Producto'}
                                        </Button>
                                    </div>
                                </div>

                                {message && (
                                    <div className={`alert ${message.includes('Error') ? 'alert-danger' : 'alert-success'} mb-3`}>
                                        {message}
                                    </div>
                                )}

                                {showForm && (
                                    <form onSubmit={handleSubmit} className="mb-4 p-3 border rounded">
                                        <h4>{editingProduct ? 'Editar Producto' : 'Nuevo Producto'}</h4>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <Input
                                                    id="nombre"
                                                    label="Nombre"
                                                    value={formData.nombre}
                                                    onChange={handleInputChange}
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6">
                                                <Input
                                                    id="precio"
                                                    label="Precio"
                                                    type="number"
                                                    value={formData.precio}
                                                    onChange={handleInputChange}
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6">
                                                <Input
                                                    id="stock"
                                                    label="Stock"
                                                    type="number"
                                                    value={formData.stock}
                                                    onChange={handleInputChange}
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6">
                                                <Input
                                                    id="imagen"
                                                    label="URL de Imagen"
                                                    value={formData.imagen}
                                                    onChange={handleInputChange}
                                                />
                                            </div>
                                            <div className="col-12">
                                                <label htmlFor="descripcion" className="form-label">Descripción</label>
                                                <textarea
                                                    id="descripcion"
                                                    className="form-control"
                                                    value={formData.descripcion}
                                                    onChange={handleInputChange}
                                                    required
                                                    rows="3"
                                                />
                                            </div>
                                        </div>
                                        <div className="mt-3">
                                            <Button type="submit" className="btn btn-success me-2">
                                                {editingProduct ? 'Actualizar' : 'Guardar'}
                                            </Button>
                                            <Button type="button" onClick={resetForm} className="btn btn-secondary">
                                                Cancelar
                                            </Button>
                                        </div>
                                    </form>
                                )}

                                <div className="table-responsive">
                                    <table className="table table-striped">
                                        <thead>
                                            <tr>
                                                <th>Imagen</th>
                                                <th>Nombre</th>
                                                <th>Descripción</th>
                                                <th>Precio</th>
                                                <th>Stock</th>
                                                <th>Acciones</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {productos.map((prod) => (
                                                <tr key={prod.id}>
                                                    <td>
                                                        {prod.imagen ? (
                                                            <img src={prod.imagen} alt={prod.nombre} style={{width: '50px', height: '50px', objectFit: 'cover'}} />
                                                        ) : (
                                                            <span>🍎</span>
                                                        )}
                                                    </td>
                                                    <td>{prod.nombre}</td>
                                                    <td>{prod.descripcion?.substring(0, 50)}...</td>
                                                    <td>${prod.precio}</td>
                                                    <td>{prod.stock}</td>
                                                    <td>
                                                        <Button
                                                            onClick={() => handleEdit(prod)}
                                                            className="btn btn-warning btn-sm me-2"
                                                        >
                                                            Editar
                                                        </Button>
                                                        <Button
                                                            onClick={() => handleDelete(prod.id)}
                                                            className="btn btn-danger btn-sm"
                                                        >
                                                            Eliminar
                                                        </Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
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

export default GestionProductos;
