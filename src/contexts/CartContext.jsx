import React, { createContext, useState, useContext, useEffect } from 'react';
import { collection, getDocs } from "firebase/firestore";
import { db } from "../services/firestoreService";

// 1. Creamos el contexto (la "nube" de datos)
const CartContext = createContext();

// 2. Creamos un Hook personalizado para usarlo fácil en cualquier parte
export const useCart = () => useContext(CartContext);

// 3. El Proveedor que envolverá tu App
export const CartProvider = ({ children }) => {
    // Inicializamos el carrito leyendo del localStorage (memoria del navegador)
    const [cart, setCart] = useState(() => {
        try {
            const item = window.localStorage.getItem('cart');
            return item ? JSON.parse(item) : [];
        } catch (error) {
            return [];
        }
    });

    // Cada vez que el carrito cambia, actualizamos el localStorage
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    // --- FUNCIONES DEL CARRITO ---

    // Agregar producto
    const addToCart = (product) => {
        setCart((prevCart) => {
            const existingProduct = prevCart.find(item => item.id === product.id);

            if (existingProduct) {
                return prevCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: (item.quantity || 1) + 1 }
                        : item
                );
            } else {
                return [...prevCart, { ...product, quantity: 1 }];
            }
        });
        alert(`¡${product.nombre} añadido al carrito! 🛒`);
    };

    // Eliminar un producto por completo
    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    // Aumentar cantidad de un producto
    const increaseQuantity = async (productId) => {
        try {
            // Obtener el stock actual del producto desde Firebase
            const productosCollection = collection(db, "producto");
            const querySnapshot = await getDocs(productosCollection);
            const productData = querySnapshot.docs.find(doc => doc.id === productId)?.data();

            if (productData) {
                const currentStock = productData.stock || 0;
                const currentQuantity = cart.find(item => item.id === productId)?.quantity || 0;

                if (currentQuantity + 1 > currentStock) {
                    alert(`No hay suficiente stock. Solo quedan ${currentStock} unidades disponibles.`);
                    return;
                }
            }

            setCart((prevCart) =>
                prevCart.map(item =>
                    item.id === productId
                        ? { ...item, quantity: (item.quantity || 1) + 1 }
                        : item
                )
            );
        } catch (error) {
            console.error("Error al verificar stock:", error);
            alert("Error al verificar el stock. Inténtalo de nuevo.");
        }
    };

    // Disminuir cantidad de un producto
    const decreaseQuantity = (productId) => {
        setCart((prevCart) =>
            prevCart.map(item =>
                item.id === productId && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        );
    };

    // Vaciar todo el carrito
    const clearCart = () => setCart([]);

    // Calcular precio total
    const total = cart.reduce((acc, item) => acc + (item.precio * (item.quantity || 1)), 0);

    // Calcular cantidad total de items
    const totalItems = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);

    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            increaseQuantity,
            decreaseQuantity,
            removeFromCart,
            clearCart,
            total,
            totalItems
        }}>
            {children}
        </CartContext.Provider>
    );
};