import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../config/firebase";
import { doc, getDoc } from "firebase/firestore";
import { UserContext } from "../../contexts/UserContext";
import Input from "../atoms/Input";
import Button from "../atoms/Button";

const Login = () => {
    const [form, setForm] = useState({ correo: "", clave: "" });
    const [msg, setMsg] = useState("");
    const [loading, setLoading] = useState(false);
    const { setUser } = useContext(UserContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.id]: e.target.value });
        setMsg("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { correo, clave } = form;

        setLoading(true);
        try {
            // Autenticar con Firebase Auth
            const userCredential = await signInWithEmailAndPassword(auth, correo, clave);
            const user = userCredential.user;

            // Obtener datos adicionales de Firestore
            const userDoc = await getDoc(doc(db, "usuario", user.uid));
            if (userDoc.exists()) {
                const userData = userDoc.data();
                const fullUser = {
                    uid: user.uid,
                    ...userData,
                    rol: userData.rol || "cliente" // Asumir cliente si no tiene rol
                };

                // Guardar en contexto y localStorage
                setUser(fullUser);
                localStorage.setItem("usuario", JSON.stringify(fullUser));

                // Redirigir según rol
                navigate(fullUser.rol === "admin" ? "/perfil-admin" : "/perfil-cliente");
            } else {
                setMsg("Usuario no encontrado en la base de datos");
            }
        } catch (error) {
            console.error("Error al iniciar sesión:", error);
            if (error.code === 'auth/user-not-found') {
                setMsg("Usuario no encontrado");
            } else if (error.code === 'auth/wrong-password') {
                setMsg("Contraseña incorrecta");
            } else if (error.code === 'auth/invalid-email') {
                setMsg("Correo electrónico inválido");
            } else {
                setMsg("Error al iniciar sesión. Inténtalo de nuevo.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <main>
            {/* Header similar al Home */}
            <header className="bienvenida text-center py-5">
                <h1>Iniciar Sesión</h1>
                <img
                    src="/assets/image/Logo_Huerto_Hogar.jpg"
                    alt="Imagen de HuertoHogar"
                    className="mb-3 img-fluid"
                    style={{ maxWidth: '200px', height: 'auto' }}
                />
                <p>Accede a tu cuenta para disfrutar de productos frescos</p>
            </header>

            {/* Formulario con estilo similar al Home */}
            <section className="informacion container mb-5">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <div className="card shadow-sm">
                            <div className="card-body p-4">
                                <form onSubmit={handleSubmit} className="text-center">
                                    <div className="mb-3">
                                        <Input
                                            id="correo"
                                            label="Correo electrónico"
                                            type="email"
                                            value={form.correo}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <Input
                                            id="clave"
                                            label="Contraseña"
                                            type="password"
                                            value={form.clave}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <Button type="submit" disabled={loading} className="btn btn-success w-100 btn-lg">
                                        {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
                                    </Button>
                                    <p className="mt-3" style={{ color: msg.includes("exitosamente") ? "green" : "crimson" }}>{msg}</p>
                                </form>
                                <div className="text-center mt-4">
                                    <p className="mb-2">¿No tienes cuenta?</p>
                                    <a href="/registro" className="btn btn-outline-success">Regístrate aquí</a>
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

export default Login;
