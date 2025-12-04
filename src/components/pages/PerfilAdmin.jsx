import React, { useContext } from "react";
import { UserContext } from "../../contexts/UserContext";
import { Link } from "react-router-dom";

const PerfilAdmin = () => {
    const { user } = useContext(UserContext); // Accedemos al usuario desde el contexto

    return (
        <main>
            {/* Header similar al Home */}
            <header className="bienvenida text-center py-5">
                <h1>Panel de Administración</h1>
                <img
                    src="/assets/image/Logo_Huerto_Hogar.jpg"
                    alt="Imagen de HuertoHogar"
                    className="mb-3 img-fluid"
                    style={{ maxWidth: '200px', height: 'auto' }}
                />
                <p>Gestión completa de tu tienda en línea</p>
            </header>

            {/* Panel de administración */}
            <section className="informacion container mb-5">
                <div className="row justify-content-center">
                    <div className="col-md-8">
                        <div className="card shadow-sm">
                            <div className="card-body p-4">
                                <h3 className="text-center mb-4">Bienvenido, {user?.nombre || "Administrador"}!</h3>

                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <div className="card h-100 border-success">
                                            <div className="card-body text-center">
                                                <h5 className="card-title">📦 Gestionar Productos</h5>
                                                <p className="card-text">Añadir, editar y eliminar productos del catálogo</p>
                                                <Link to="/gestion-productos" className="btn btn-success w-100">
                                                    Ir a Gestión de Productos
                                                </Link>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <div className="card h-100 border-primary">
                                            <div className="card-body text-center">
                                                <h5 className="card-title">📊 Dashboard</h5>
                                                <p className="card-text">Ver estadísticas y reportes de ventas</p>
                                                <button className="btn btn-primary w-100" disabled>
                                                    Próximamente
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <div className="card h-100 border-info">
                                            <div className="card-body text-center">
                                                <h5 className="card-title">👥 Gestionar Usuarios</h5>
                                                <p className="card-text">Administrar roles y permisos de usuarios</p>
                                                <button className="btn btn-info w-100" disabled>
                                                    Próximamente
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <div className="card h-100 border-warning">
                                            <div className="card-body text-center">
                                                <h5 className="card-title">📋 Pedidos</h5>
                                                <p className="card-text">Ver y gestionar pedidos pendientes</p>
                                                <button className="btn btn-warning w-100" disabled>
                                                    Próximamente
                                                </button>
                                            </div>
                                        </div>
                                    </div>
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

export default PerfilAdmin;
