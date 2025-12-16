import { db } from "../config/firebase";
import { collection, addDoc, doc, setDoc, updateDoc, deleteDoc, getDocs } from "firebase/firestore";

// --- LA SOLUCIÓN: Exportamos db para que los otros archivos lo puedan usar ---
export { db };

export async function addUser(user){
    try {
        // Usar setDoc con el UID como ID del documento para facilitar búsquedas
        const docRef = doc(db, "usuario", user.uid);
        await setDoc(docRef, {
            ...user,
            createAt: new Date(),
        });
        console.log("Usuario registrado con ID:", user.uid);
        return docRef;
    } catch (error) {
        console.log("Error al registrar usuario: ",error);
        throw error; // Propagar el error para mantenerlo en el frontend
    }
}

// Funciones para gestión de productos
export async function addProduct(product){
    try {
        const docRef = await addDoc(collection(db, "producto"), {
            ...product,
            createAt: new Date(),
        });
        console.log("Producto agregado con ID:", docRef.id);
        return docRef;
    } catch (error) {
        console.log("Error al agregar producto: ", error);
        throw error;
    }
}

export async function updateProduct(productId, productData){
    try {
        const docRef = doc(db, "producto", productId);
        await updateDoc(docRef, {
            ...productData,
            updateAt: new Date(),
        });
        console.log("Producto actualizado con ID:", productId);
        return docRef;
    } catch (error) {
        console.log("Error al actualizar producto: ", error);
        throw error;
    }
}

export async function deleteProduct(productId){
    try {
        const docRef = doc(db, "producto", productId);
        await deleteDoc(docRef);
        console.log("Producto eliminado con ID:", productId);
        return docRef;
    } catch (error) {
        console.log("Error al eliminar producto: ", error);
        throw error;
    }
}

// Función para actualizar datos del usuario
export async function updateUser(userId, userData){
    try {
        const docRef = doc(db, "usuario", userId);
        await updateDoc(docRef, {
            ...userData,
            updateAt: new Date(),
        });
        console.log("Usuario actualizado con ID:", userId);
        return docRef;
    } catch (error) {
        console.log("Error al actualizar usuario: ", error);
        throw error;
    }
}

// Función para convertir todos los stocks de string a number
export async function convertAllStocksToNumber(){
    try {
        const productosCollection = collection(db, "producto");
        const querySnapshot = await getDocs(productosCollection);

        const updatePromises = [];
        querySnapshot.forEach((document) => {
            const productData = document.data();
            const currentStock = productData.stock;

            // Si el stock es string, convertirlo a number
            if (typeof currentStock === 'string') {
                const numericStock = parseInt(currentStock, 10);
                if (!isNaN(numericStock)) {
                    const docRef = doc(db, "producto", document.id);
                    updatePromises.push(
                        updateDoc(docRef, {
                            stock: numericStock,
                            updateAt: new Date(),
                        })
                    );
                }
            }
        });

        await Promise.all(updatePromises);
        console.log(`Convertidos ${updatePromises.length} stocks de string a number`);
        return updatePromises.length;
    } catch (error) {
        console.log("Error al convertir stocks: ", error);
        throw error;
    }
}

// Función para agregar una compra
export async function addPurchase(purchaseData){
    try {
        const docRef = await addDoc(collection(db, "compra"), {
            ...purchaseData,
            fechaCompra: new Date(),
        });
        console.log("Compra agregada con ID:", docRef.id);
        return docRef;
    } catch (error) {
        console.log("Error al agregar compra: ", error);
        throw error;
    }
}

// Función para actualizar el stock después de una compra
export async function updateStockAfterPurchase(cartItems){
    try {
        const updatePromises = cartItems.map(async (item) => {
            const productRef = doc(db, "producto", item.id);

            // Obtener el stock actual del producto
            const productDoc = await getDocs(collection(db, "producto"));
            const productData = productDoc.docs.find(doc => doc.id === item.id)?.data();

            if (productData && productData.stock !== undefined) {
                const currentStock = parseInt(productData.stock, 10);
                const newStock = Math.max(0, currentStock - item.quantity); // No permitir stock negativo

                await updateDoc(productRef, {
                    stock: newStock,
                    updateAt: new Date(),
                });

                console.log(`Stock actualizado para ${item.nombre}: ${currentStock} -> ${newStock}`);
            }
        });

        await Promise.all(updatePromises);
        console.log("Stocks actualizados exitosamente");
    } catch (error) {
        console.log("Error al actualizar stocks: ", error);
        throw error;
    }
}

// Función para obtener estadísticas de ventas para vendedores
export async function getSalesStatistics(){
    try {
        const purchasesCollection = collection(db, "compra");
        const purchasesSnapshot = await getDocs(purchasesCollection);

        const productSales = {};
        let totalRevenue = 0;
        let totalOrders = 0;

        purchasesSnapshot.forEach((doc) => {
            const purchase = doc.data();
            totalOrders++;
            totalRevenue += purchase.total || 0;

            if (purchase.productos && Array.isArray(purchase.productos)) {
                purchase.productos.forEach((producto) => {
                    const productId = producto.id;
                    const quantity = producto.cantidad || 0;
                    const subtotal = producto.subtotal || 0;

                    if (!productSales[productId]) {
                        productSales[productId] = {
                            nombre: producto.nombre || 'Producto desconocido',
                            totalVendido: 0,
                            totalIngresos: 0,
                            cantidadPedidos: 0
                        };
                    }

                    productSales[productId].totalVendido += quantity;
                    productSales[productId].totalIngresos += subtotal;
                    productSales[productId].cantidadPedidos += 1;
                });
            }
        });

        // Encontrar el producto más vendido
        let bestSellingProduct = null;
        let maxSales = 0;

        for (const [productId, data] of Object.entries(productSales)) {
            if (data.totalVendido > maxSales) {
                maxSales = data.totalVendido;
                bestSellingProduct = {
                    id: productId,
                    ...data,
                    porcentajeVentas: totalRevenue > 0 ? ((data.totalIngresos / totalRevenue) * 100).toFixed(1) : 0
                };
            }
        }

        return {
            totalRevenue,
            totalOrders,
            bestSellingProduct,
            productSales: Object.values(productSales)
        };
    } catch (error) {
        console.error("Error obteniendo estadísticas de ventas:", error);
        throw error;
    }
}

// Función para obtener todos los usuarios (solo para administradores)
export async function getAllUsers(){
    try {
        const usersCollection = collection(db, "usuario");
        const usersSnapshot = await getDocs(usersCollection);

        const users = [];
        usersSnapshot.forEach((doc) => {
            const userData = doc.data();
            users.push({
                id: doc.id,
                ...userData,
                createAt: userData.createAt,
                updateAt: userData.updateAt
            });
        });

        return users;
    } catch (error) {
        console.error("Error obteniendo usuarios:", error);
        throw error;
    }
}

// Función para eliminar un usuario (solo para administradores)
export async function deleteUser(userId){
    try {
        const docRef = doc(db, "usuario", userId);
        await deleteDoc(docRef);
        console.log("Usuario eliminado con ID:", userId);
        return docRef;
    } catch (error) {
        console.log("Error al eliminar usuario: ", error);
        throw error;
    }
}

// Función para cambiar el rol de un usuario (solo para administradores)
export async function updateUserRole(userId, newRole){
    try {
        const docRef = doc(db, "usuario", userId);
        await updateDoc(docRef, {
            rol: newRole,
            updateAt: new Date(),
        });
        console.log(`Rol del usuario ${userId} actualizado a: ${newRole}`);
        return docRef;
    } catch (error) {
        console.log("Error al actualizar rol del usuario: ", error);
        throw error;
    }
}
