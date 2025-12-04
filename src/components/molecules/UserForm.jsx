import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase";
import Input from "../atoms/Input";
import Button from "../atoms/Button";
import { validarCorreo, validarMayoriaEdad, validarNombre, validarRun } from "../../utils/validaciones";
import { addUser } from "../../services/firestoreService";

const UserForm = () => {
    const [form, setForm] = useState({run: "", nombre: "", correo: "", clave: "", fecha: ""});
    const [msg, setMsg] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({...form, [e.target.id]: e.target.value});
        setMsg("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const {run, nombre, correo, clave, fecha} = form;

        if (!validarRun(run)) return setMsg("Run inválido");
        if (!validarNombre(nombre)) return setMsg("Nombre obligatorio");
        if (!validarCorreo(correo)) return setMsg("Correo no válido");
        if (!validarMayoriaEdad(fecha)) return setMsg("Debe ser mayor de edad (18 años)");

        setLoading(true);
        try {
            // Crear usuario en Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(auth, correo, clave);
            const user = userCredential.user;

            // Guardar datos adicionales en Firestore
            await addUser({
                uid: user.uid,
                run,
                nombre,
                correo,
                fecha,
                rol: "cliente" // Rol por defecto
            });

            setMsg("Usuario registrado correctamente. Redirigiendo...");
            setTimeout(() => {
                navigate("/login");
            }, 2000);
        } catch (error) {
            console.error("Error al registrar usuario:", error);
            if (error.code === 'auth/email-already-in-use') {
                setMsg("Este correo ya está registrado");
            } else if (error.code === 'auth/weak-password') {
                setMsg("La contraseña debe tener al menos 6 caracteres");
            } else {
                setMsg("Error al registrar usuario. Inténtalo de nuevo.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="text-center">
            <div className="mb-3">
                <Input id="run" label="RUN" value={form.run} onChange={handleChange} required />
            </div>
            <div className="mb-3">
                <Input id="nombre" label="Nombre" value={form.nombre} onChange={handleChange} required />
            </div>
            <div className="mb-3">
                <Input id="correo" label="Correo" type="email" value={form.correo} onChange={handleChange} required />
            </div>
            <div className="mb-3">
                <Input id="clave" label="Clave" type="password" value={form.clave} onChange={handleChange} required />
            </div>
            <div className="mb-3">
                <Input id="fecha" label="Fecha de Nacimiento" type="date" value={form.fecha} onChange={handleChange} required />
            </div>
            <Button type="submit" disabled={loading} className="btn btn-success w-100 btn-lg">
                {loading ? "Registrando..." : "Registrar"}
            </Button>
            <p className="mt-3" style={{ color: msg.includes("correctamente") ? "green" : "crimson" }}>{msg}</p>
        </form>
    );
};
export default UserForm;
