import { useState } from "react";
import Button from "../atoms/Button";

import { useHistory } from  "react-router-dom";
import { addUser } from "../../services/firestoreService";
import { validarCorreo, validarMayoriaEdad, validarNombre, validarRun } from "../../utils/validaciones";

const UserForm = () => {
    const [form, setForm] = useState({ run:"", nombre:"", correo:"", clave:"", fecha:""});
    const [msg, setMsg] = useState("");
    const history = useHistory();

    const handleChange = e => setForm({...form, [e.target.id]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        const { run, nombre, correo, clave, fecha} =form;

        if ( !validarRun(run)) return setMsg("Run incorrecto");
        if (!validarNombre(nombre)) return setMsg("Nombre en blanco");
        if (!validarCorreo(correo)) return setMsg("Correo no válido.");
        if (!validarMayoriaEdad(fecha)) return setMsg("Debe ser mayor de edad (18 anios).");

        await addUser(form);
        setMsg("Formulario enviado correctamente.");

        setTimeout(() =>{
            history.push(correo === "admin@duoc.cl" ? "/perfil-admin?nombre="+nombre : "/perfil-cliente?nombre="+nombre)
        }, 2000);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input id="run" label="RUN" value={form.run} onChange={handleChange}> </input>
            <input id="nombre" label="Nombre" value={form.nombre} onChange={handleChange}> </input>
            <input id="correo" label="Correo" type="email" value={form.correo} onChange={handleChange}> </input>
            <input id="clave" label="Clave" type="password" value={form.clave} onChange={handleChange}> </input>
            <input id="fecha" label="Fecha de nacimiento" type="Date" value={form.fecha} onChange={handleChange}> </input>
            <Button type="submit">Enviar</Button>
            <p style={{color:"CaptionText"}}>algo</p>
        </form>
    );
};

export default UserForm;
