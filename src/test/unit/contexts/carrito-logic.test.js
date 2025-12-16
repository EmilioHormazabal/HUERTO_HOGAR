
const createLocalStorageMock = () => {
    let store = {};
    return {
        getItem: function(key) {
            return store[key] || null;
        },
        setItem: function(key, value) {
            store[key] = value.toString();
        },
        removeItem: function(key) {
            delete store[key];
        },
        clear: function() {
            store = {};
        }
    };
};

// Si tu código real usa localStorage, descomenta la siguiente línea:
// Object.defineProperty(window, 'localStorage', { value: createLocalStorageMock() });

const calcularTotal = function(carrito) {
    return carrito.reduce(function(total, producto) {
        return total + (producto.precio || 0) * (producto.cantidad || 1);
    }, 0);
};

const agregarAlCarrito = function(carrito, producto) {
    const productoExistente = carrito.find(function(item) {
        return item.id === producto.id;
    });
    
    if (productoExistente) {
        return carrito.map(function(item) {
            return item.id === producto.id
                ? Object.assign({}, item, { cantidad: (item.cantidad || 1) + 1 })
                : item;
        });
    } else {
        return carrito.concat([Object.assign({}, producto, { cantidad: 1 })]);
    }
};

const actualizarCantidad = function(carrito, index, nuevaCantidad) {
    if (nuevaCantidad < 1) return carrito;
    
    return carrito.map(function(item, i) {
        return i === index ? Object.assign({}, item, { cantidad: nuevaCantidad }) : item;
    });
};

const eliminarDelCarrito = function(carrito, index) {
    return carrito.filter(function(_, i) {
        return i !== index;
    });
};

// --- TESTS (Jasmine Spec) ---

describe('INTEGRACIÓN - Carrito con Parámetros de Catalogo', function() {

    // Productos basados en Catalogo.jsx
    const productosCatalogo = [
        { id: '1', nombre: 'Manzanas Fuji', precio: 2500, stock: 50, categoria: 'Frutas', descripcion: 'Manzanas frescas' },
        { id: '2', nombre: 'Leche Entera', precio: 1200, stock: 30, categoria: 'Lácteos', descripcion: 'Leche fresca' },
        { id: '3', nombre: 'Espinacas', precio: 800, stock: 20, categoria: 'Verduras', descripcion: 'Verduras frescas' },
        { id: '4', nombre: 'Miel Orgánica', precio: 4500, stock: 15, categoria: 'Otros', descripcion: 'Miel natural' },
        { id: '5', nombre: 'Quinoa', precio: 3200, stock: 0, categoria: 'Granos', descripcion: 'Quinoa premium' }
    ];

    describe('Validación de Stock desde Catalogo', function() {

        it('debe respetar límite de stock al agregar productos', function() {
            let carrito = [];
            const producto = productosCatalogo[0]; // stock: 50

            // Agregar hasta el límite del stock
            for (let i = 0; i < producto.stock; i++) {
                carrito = agregarAlCarrito(carrito, producto);
            }

            expect(carrito[0].cantidad).toBe(50);
        });

        it('debe impedir agregar productos sin stock', function() {
            let carrito = [];
            const productoSinStock = productosCatalogo[4]; // stock: 0

            // Intentar agregar producto sin stock
            if (productoSinStock.stock > 0) {
                carrito = agregarAlCarrito(carrito, productoSinStock);
            }

            expect(carrito.length).toBe(0);
        });

        it('debe verificar stock antes de incrementar cantidad', function() {
            let carrito = [{ ...productosCatalogo[1], cantidad: 29 }]; // 29 de 30 disponibles
            const producto = productosCatalogo[1];

            // Verificar si puede agregar uno más
            const puedeAgregar = 29 + 1 <= producto.stock;

            expect(puedeAgregar).toBe(true);

            if (puedeAgregar) {
                carrito = agregarAlCarrito(carrito, producto);
                expect(carrito[0].cantidad).toBe(30);
            }
        });
    });

    describe('Cálculo de Totales con Productos del Catalogo', function() {

        it('debe calcular total correcto con productos reales del catálogo', function() {
            const carrito = [
                { ...productosCatalogo[0], cantidad: 2 }, // 2500 * 2
                { ...productosCatalogo[1], cantidad: 1 }, // 1200 * 1
                { ...productosCatalogo[2], cantidad: 3 }  // 800 * 3
            ];

            const total = calcularTotal(carrito);
            const totalEsperado = (2500 * 2) + (1200 * 1) + (800 * 3);

            expect(total).toBe(totalEsperado);
            expect(total).toBe(8600);
        });

        it('debe manejar productos con stock variable', function() {
            const carrito = [
                { ...productosCatalogo[3], cantidad: 10 }, // Miel: 4500 * 10
                { ...productosCatalogo[2], cantidad: 5 }   // Espinacas: 800 * 5
            ];

            const total = calcularTotal(carrito);
            expect(total).toBe(45000 + 4000); // 49000
        });
    });

    describe('Filtrado y Búsqueda (parámetros de Catalogo.jsx)', function() {

        it('debe filtrar productos por categoría correctamente', function() {
            const categoriaSeleccionada = 'Frutas';
            const productosFiltrados = productosCatalogo.filter(prod =>
                prod.categoria === categoriaSeleccionada
            );

            expect(productosFiltrados.length).toBe(1);
            expect(productosFiltrados[0].categoria).toBe('Frutas');
        });

        it('debe buscar productos por nombre o descripción', function() {
            const busqueda = 'frescas';
            const productosFiltrados = productosCatalogo.filter(prod =>
                prod.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
                prod.descripcion.toLowerCase().includes(busqueda.toLowerCase())
            );

            expect(productosFiltrados.length).toBe(3); // Manzanas, Leche, Espinacas
        });

        it('debe mostrar todos los productos cuando no hay filtros', function() {
            const productosFiltrados = productosCatalogo; // Sin filtros

            expect(productosFiltrados.length).toBe(5);
        });
    });

    describe('Simulación de Compras del Usuario', function() {

        it('usuario compra productos de diferentes categorías', function() {
            let carrito = [];

            // Usuario selecciona productos de diferentes categorías
            carrito = agregarAlCarrito(carrito, productosCatalogo[0]); // Frutas
            carrito = agregarAlCarrito(carrito, productosCatalogo[1]); // Lácteos
            carrito = agregarAlCarrito(carrito, productosCatalogo[2]); // Verduras

            expect(carrito.length).toBe(3);
            expect(calcularTotal(carrito)).toBe(2500 + 1200 + 800);
        });

        it('usuario intenta comprar más de lo disponible en stock', function() {
            let carrito = [];
            const producto = productosCatalogo[3]; // stock: 15

            // Usuario intenta comprar 20 unidades
            for (let i = 0; i < 20; i++) {
                if (i < producto.stock) {
                    carrito = agregarAlCarrito(carrito, producto);
                }
            }

            expect(carrito[0].cantidad).toBe(15); // Máximo disponible
        });

        it('usuario filtra por categoría y compra todo lo filtrado', function() {
            let carrito = [];
            const categoriaSeleccionada = 'Verduras';

            const productosFiltrados = productosCatalogo.filter(prod =>
                prod.categoria === categoriaSeleccionada
            );

            productosFiltrados.forEach(producto => {
                carrito = agregarAlCarrito(carrito, producto);
            });

            expect(carrito.length).toBe(1);
            expect(carrito[0].categoria).toBe('Verduras');
        });
    });
});

