import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../config/firebase";
import { UserContext } from "../../contexts/UserContext";
import Input from "../atoms/Input";
import Button from "../atoms/Button";

const PerfilCliente = () => {
    const { user, setUser, updateUserData } = useContext(UserContext);
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({
        nombre: '',
        rut: '',
        correo: ''
    });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            setFormData({
                nombre: user.nombre || '',
                rut: user.rut || '',
                correo: user.correo || ''
            });
        }
    }, [user]);

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData({
            ...formData,
            [id]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await updateUserData(formData);
            setMessage('Perfil actualizado correctamente');
            setEditing(false);
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            console.error('Error actualizando perfil:', error);
            setMessage('Error al actualizar el perfil');
        }
    };

    const handleLogout = async () => {
        try {
            await signOut(auth);
            setUser(null);
            localStorage.removeItem("usuario");
            navigate("/login");
        } catch (error) {
            console.error("Error al cerrar sesión:", error);
        }
    };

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
                    <p>Debes iniciar sesión para acceder a tu perfil</p>
                </header>
            </main>
        );
    }

    return (
        <main>
            {/* Header similar al Home */}
            <header className="bienvenida text-center py-5">
                <h1>Mi Perfil</h1>
                <img
                    src="/assets/image/Logo_Huerto_Hogar.jpg"
                    alt="Imagen de HuertoHogar"
                    className="mb-3 img-fluid"
                    style={{ maxWidth: '200px', height: 'auto' }}
                />
                <p>Administra tu información personal</p>
            </header>

            {/* Perfil del cliente */}
            <section className="informacion container mb-5">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <div className="card shadow-sm">
                            <div className="card-body p-4">
                                <h3 className="card-title text-center mb-4">Información Personal</h3>

                                {message && (
                                    <div className={`alert ${message.includes('Error') ? 'alert-danger' : 'alert-success'} mb-3`}>
                                        {message}
                                    </div>
                                )}

                                {!editing ? (
                                    <div className="mb-4">
                                        <p><strong>Nombre:</strong> {user.nombre}</p>
                                        <p><strong>RUT:</strong> {user.rut}</p>
                                        <p><strong>Correo:</strong> {user.correo}</p>
                                        <p><strong>Rol:</strong> {user.rol === 'admin' ? 'Administrador' : 'Cliente'}</p>
                                        <Button
                                            onClick={() => setEditing(true)}
                                            className="btn btn-primary"
                                        >
                                            Editar Perfil
                                        </Button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="mb-4">
                                        <div className="mb-3">
                                            <Input
                                                id="nombre"
                                                label="Nombre"
                                                value={formData.nombre}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <Input
                                                id="rut"
                                                label="RUT"
                                                value={formData.rut}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <Input
                                                id="correo"
                                                label="Correo electrónico"
                                                type="email"
                                                value={formData.correo}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                        <div className="d-flex gap-2">
                                            <Button type="submit" className="btn btn-success">
                                                Guardar Cambios
                                            </Button>
                                            <Button
                                                type="button"
                                                onClick={() => {
                                                    setEditing(false);
                                                    setFormData({
                                                        nombre: user.nombre || '',
                                                        rut: user.rut || '',
                                                        correo: user.correo || ''
                                                    });
                                                }}
                                                className="btn btn-secondary"
                                            >
                                                Cancelar
                                            </Button>
                                        </div>
                                    </form>
                                )}

                                {/* Botón de cerrar sesión al final */}
                                <div className="text-center mt-5 pt-4 border-top">
                                    <Button
                                        onClick={handleLogout}
                                        className="btn btn-danger"
                                    >
                                        Cerrar Sesión
                                    </Button>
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

export default PerfilCliente;
