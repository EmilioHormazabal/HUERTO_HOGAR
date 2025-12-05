import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { UserContext } from '../../contexts/UserContext';
import { addPurchase, updateStockAfterPurchase } from '../../services/firestoreService';

const Carrito = () => {
    // Traemos todo lo necesario del contexto
    const { cart, removeFromCart, clearCart, increaseQuantity, decreaseQuantity, total } = useCart();
    const { user } = useContext(UserContext);
    const navigate = useNavigate();

    const handleConfirmPurchase = async () => {
        if (!user) {
            alert("Debes iniciar sesión para confirmar una compra.");
            navigate("/login");
            return;
        }

        if (cart.length === 0) {
            alert("Tu carrito está vacío.");
            return;
        }

        try {
            // Preparar datos de la compra
            const purchaseData = {
                usuarioId: user.uid,
                usuarioNombre: user.nombre,
                usuarioCorreo: user.correo,
                productos: cart.map(item => ({
                    id: item.id,
                    nombre: item.nombre,
                    precio: item.precio,
                    cantidad: item.quantity,
                    subtotal: item.precio * item.quantity
                })),
                total: total,
                estado: "confirmada"
            };

            // Guardar en Firestore
            await addPurchase(purchaseData);

            // Actualizar stock de productos
            await updateStockAfterPurchase(cart);

            // Limpiar carrito
            clearCart();

            // Mostrar mensaje de éxito
            alert("¡Tu compra se ha realizado exitosamente! 🎉");

            // Redirigir a página de éxito
            navigate("/compra-exitosa");
        } catch (error) {
            console.error("Error al confirmar compra:", error);
            alert("Error al confirmar la compra. Inténtalo de nuevo.");
        }
    };

    if (cart.length === 0) {
        return (
            <div className="container py-5 text-center">
                <h2>Tu carrito está vacío 😔</h2>
                <p className="lead">Parece que no has añadido productos frescos aún.</p>
                <Link to="/catalogo" className="btn btn-success mt-3">
                    Ir al Catálogo
                </Link>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <h2 className="mb-4 text-center">Tu Carrito de Compras 🛒</h2>
            
            <div className="table-responsive">
                <table className="table table-hover align-middle">
                    <thead className="table-light">
                        <tr>
                            <th>Producto</th>
                            <th>Precio</th>
                            <th>Cantidad</th>
                            <th>Subtotal</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cart.map((item) => (
                            <tr key={item.id}>
                                <td>
                                    <div className="d-flex align-items-center">
                                        {/* Imagen pequeña */}
                                        {item.imagen ? (
                                            <img 
                                                src={item.imagen} 
                                                alt={item.nombre} 
                                                style={{ width: '50px', height: '50px', objectFit: 'cover', marginRight: '10px', borderRadius: '5px' }} 
                                            />
                                        ) : (
                                            <span style={{ fontSize: '24px', marginRight: '10px' }}>🍎</span>
                                        )}
                                        <span>{item.nombre}</span>
                                    </div>
                                </td>
                                <td>${item.precio}</td>
                                <td>
                                    <div className="d-flex align-items-center justify-content-center">
                                        <button
                                            className="btn btn-outline-secondary btn-sm me-2"
                                            onClick={() => decreaseQuantity(item.id)}
                                            disabled={item.quantity <= 1}
                                        >
                                            ➖
                                        </button>
                                        <span className="fw-bold mx-2">{item.quantity}</span>
                                        <button
                                            className="btn btn-outline-secondary btn-sm ms-2"
                                            onClick={() => increaseQuantity(item.id)}
                                        >
                                            ➕
                                        </button>
                                    </div>
                                </td>
                                <td><strong>${item.precio * item.quantity}</strong></td>
                                <td>
                                    <button 
                                        className="btn btn-outline-danger btn-sm"
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        Eliminar 🗑️
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Resumen del Total */}
            <div className="row justify-content-end mt-4">
                <div className="col-md-4">
                    <div className="card p-3 shadow-sm border-0 bg-light">
                        <h4 className="d-flex justify-content-between">
                            <span>Total:</span>
                            <span className="text-success fw-bold">${total}</span>
                        </h4>
                        <hr />
                        <button
                            className="btn btn-primary w-100 mb-2"
                            onClick={handleConfirmPurchase}
                        >
                            Ir a Pagar 💳
                        </button>
                        <button 
                            className="btn btn-outline-secondary w-100"
                            onClick={clearCart}
                        >
                            Vaciar Carrito
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Carrito;