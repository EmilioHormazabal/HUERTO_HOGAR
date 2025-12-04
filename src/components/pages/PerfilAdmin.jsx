import React, { useContext, useState, useEffect } from "react";
import { UserContext } from "../../contexts/UserContext";
import { Link } from "react-router-dom";
import Input from "../atoms/Input";
import Button from "../atoms/Button";

const PerfilAdmin = () => {
    const { user, updateUserData } = useContext(UserContext); // Accedemos al usuario desde el contexto
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        run: ''
    });

    // Inicializar formData con los datos del usuario
    useEffect(() => {
        if (user) {
            setFormData({
                nombre: user.nombre || '',
                email: user.email || '',
                run: user.run || user.rut || ''
            });
        }
    }, [user]);

    // Manejar cambios en los inputs
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Manejar envío del formulario
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            await updateUserData(formData);
            setMessage('Perfil actualizado correctamente ✅');
            setIsEditing(false);
        } catch (error) {
            setMessage('Error al actualizar el perfil ❌');
        } finally {
            setLoading(false);
        }
    };

    // Cancelar edición
    const handleCancel = () => {
        if (user) {
            setFormData({
                nombre: user.nombre || '',
                email: user.email || '',
                run: user.run || user.rut || ''
            });
        }
        setIsEditing(false);
        setMessage('');
    };

    // Si no hay usuario logueado
    if (!user) {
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
                </header>
                <div className="container py-5 text-center">
                    <div className="alert alert-danger">
                        <h4>Debes iniciar sesión para acceder a esta página</h4>
                        <Link to="/login" className="btn btn-primary">Ir al Login</Link>
                    </div>
                </div>
            </main>
        );
    }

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

                                {/* Información del Perfil */}
                                <div className="mb-4">
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <h4 className="mb-0">Mi Información Personal</h4>
                                        {!isEditing ? (
                                            <Button
                                                onClick={() => setIsEditing(true)}
                                                className="btn btn-outline-primary"
                                            >
                                                Editar Perfil ✏️
                                            </Button>
                                        ) : (
                                            <div>
                                                <Button
                                                    onClick={handleCancel}
                                                    className="btn btn-outline-secondary me-2"
                                                >
                                                    Cancelar
                                                </Button>
                                                <Button
                                                    onClick={handleSubmit}
                                                    className="btn btn-success"
                                                    disabled={loading}
                                                >
                                                    {loading ? 'Guardando...' : 'Guardar Cambios 💾'}
                                                </Button>
                                            </div>
                                        )}
                                    </div>

                                    {message && (
                                        <div className={`alert ${message.includes('correctamente') ? 'alert-success' : 'alert-danger'} mb-3`}>
                                            {message}
                                        </div>
                                    )}

                                    <form onSubmit={handleSubmit}>
                                        <div className="row g-3">
                                            <div className="col-md-4">
                                                <label className="form-label fw-bold">Nombre</label>
                                                {isEditing ? (
                                                    <Input
                                                        type="text"
                                                        name="nombre"
                                                        value={formData.nombre}
                                                        onChange={handleInputChange}
                                                        required
                                                        className="form-control"
                                                        placeholder="Ingresa tu nombre"
                                                    />
                                                ) : (
                                                    <p className="form-control-plaintext border p-2 rounded bg-light">
                                                        {user?.nombre || 'No especificado'}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="col-md-4">
                                                <label className="form-label fw-bold">Correo Electrónico</label>
                                                {isEditing ? (
                                                    <Input
                                                        type="email"
                                                        name="email"
                                                        value={formData.email}
                                                        onChange={handleInputChange}
                                                        required
                                                        className="form-control"
                                                        placeholder="Ingresa tu email"
                                                    />
                                                ) : (
                                                    <p className="form-control-plaintext border p-2 rounded bg-light">
                                                        {user?.email || 'No especificado'}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="col-md-4">
                                                <label className="form-label fw-bold">RUN</label>
                                                {isEditing ? (
                                                    <Input
                                                        type="text"
                                                        name="run"
                                                        value={formData.run}
                                                        onChange={handleInputChange}
                                                        required
                                                        className="form-control"
                                                        placeholder="Ingresa tu RUN"
                                                    />
                                                ) : (
                                                    <p className="form-control-plaintext border p-2 rounded bg-light">
                                                        {user?.run || user?.rut || 'No especificado'}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="row g-3 mt-2">
                                            <div className="col-md-4">
                                                <label className="form-label fw-bold">Tipo de Usuario</label>
                                                <p className="form-control-plaintext border p-2 rounded bg-light">
                                                    {user?.rol === 'admin' ? 'Administrador 👑' : 'Cliente 👤'}
                                                </p>
                                            </div>

                                            <div className="col-md-4">
                                                <label className="form-label fw-bold">Fecha de Registro</label>
                                                <p className="form-control-plaintext border p-2 rounded bg-light">
                                                    {user?.createAt ? new Date(user.createAt.seconds * 1000).toLocaleDateString() : 'No disponible'}
                                                </p>
                                            </div>

                                            <div className="col-md-4">
                                                <label className="form-label fw-bold">Última Actualización</label>
                                                <p className="form-control-plaintext border p-2 rounded bg-light">
                                                    {user?.updateAt ? new Date(user.updateAt.seconds * 1000).toLocaleDateString() : 'No disponible'}
                                                </p>
                                            </div>
                                        </div>
                                    </form>
                                </div>

                                <hr className="my-4" />

                                <h4 className="text-center mb-4">Herramientas de Administración</h4>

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
