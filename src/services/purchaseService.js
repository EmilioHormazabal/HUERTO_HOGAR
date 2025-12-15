// Servicio para manejar las compras del usuario

/**
 * Obtiene las compras anteriores del usuario desde localStorage
 * En una implementación real, esto sería una llamada a la API
 * @param {string} userId - ID del usuario
 * @returns {Array} Lista de compras
 */
export const getUserPurchases = (userId) => {
    try {
        // Simular múltiples compras almacenadas en localStorage
        // En producción, esto sería una llamada a la API del backend
        const purchases = JSON.parse(localStorage.getItem('userPurchases') || '[]');
        return purchases.filter(purchase => purchase.idUsuario === userId);
    } catch (error) {
        console.error('Error obteniendo compras del usuario:', error);
        return [];
    }
};

/**
 * Guarda una nueva compra en el historial del usuario
 * @param {Object} purchase - Datos de la compra
 */
export const savePurchase = (purchase) => {
    try {
        const purchases = JSON.parse(localStorage.getItem('userPurchases') || '[]');
        purchases.push(purchase);
        localStorage.setItem('userPurchases', JSON.stringify(purchases));
    } catch (error) {
        console.error('Error guardando compra:', error);
    }
};
