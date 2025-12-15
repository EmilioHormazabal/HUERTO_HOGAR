// Servicio para manejar las compras con el backend

const API_BASE_URL = 'http://localhost:8080/api/compras';

/**
 * Crea una nueva compra en el backend
 * @param {Object} compra - Datos de la compra
 * @returns {Promise<Object>} La compra creada
 */
export const crearCompra = async (compra) => {
    try {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(compra),
        });

        if (!response.ok) {
            throw new Error('Error al crear la compra');
        }

        return await response.json();
    } catch (error) {
        console.error('Error creando compra:', error);
        throw error;
    }
};

/**
 * Obtiene las compras de un usuario desde el backend
 * @param {string} correoUsuario - Correo del usuario
 * @returns {Promise<Array>} Lista de compras
 */
export const obtenerComprasPorUsuario = async (correoUsuario) => {
    try {
        const response = await fetch(`${API_BASE_URL}/usuario/${correoUsuario}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error('Error al obtener las compras');
        }

        const compras = await response.json();

        // Convertir fechaCreacion a Date objects
        return compras.map(compra => ({
            ...compra,
            fecha: new Date(compra.fechaCreacion)
        }));
    } catch (error) {
        console.error('Error obteniendo compras:', error);
        return [];
    }
};
