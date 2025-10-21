import React, { useState } from "react";
import Input from "../atoms/Input";
import Button from "../atoms/Button";
import { validarCorreo, validarMayoriaEdad, validarNombre, validarRun } from "../../utils/validaciones";
import { addUser } from "../../services/firestoreService";

const UserForm = () => {
    const [form, setForm] = useState({run: "", nombre: "", correo: "", clave: "", fecha: ""});
    const [msg, setMsg] = useState("");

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

        try {
            console.log("Enviando a Firestore:", { run, nombre, correo, clave, fecha });
            await addUser({ run, nombre, correo, clave, fecha });
            setMsg("Usuario registrado correctamente");
        } catch (error) {
            console.error(error);
            setMsg("Error al guardar usuario en Firebase");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <Input id="run" label="RUN" value={form.run} onChange={handleChange}> required </Input>
            <Input id="nombre" label="Nombre" value={form.nombre} onChange={handleChange}> required </Input>
            <Input id="correo" label="Correo" type="email" value={form.correo} onChange={handleChange}> required </Input>
            <Input id="clave" label="Clave" type="password" value={form.clave} onChange={handleChange}> required </Input>
            <Input id="fecha" label="Fecha de Nacimiento" type="date" value={form.fecha} onChange={handleChange}> required </Input>
            <Button type="submit">Enviar</Button>
            <p style={{ color: "crimson" }}>{msg}</p>
        </form>
    );
};
export default UserForm;
