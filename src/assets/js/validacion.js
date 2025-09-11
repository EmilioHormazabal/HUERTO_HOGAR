// Validar correo (solo dominios permitidos)
function validarCorreo(correo) {
    const regex = /^[\w.+-]+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i;
    return regex.test(correo);
}

// Validar run chileno (formato simple)
function validarRun(run) {
    const regex = /^[0-9]{7,8}-[0-9Kk]$/;
    return regex.test(run);
}

// Validar mayoría de edad (18+)
function validarMayoriaEdad(fecha) {
    const hoy = new Date();
    const fechaNacimiento = new Date(fecha);
    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const mes = hoy.getMonth() - fechaNacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }
    return edad >= 18;
}

// Validar nombre (solo letras y espacios, 2-50 caracteres)
function validarNombre(nombre) {
    const regex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{2,50}$/;
    return regex.test(nombre.trim());
}

// Validar contraseña (mínimo 6 caracteres)
function validarPassword(password) {
    return typeof password === "string" && password.length >= 6;
}

// Validar confirmación de contraseña
function validarConfirmacion(password, confirmar) {
    return password === confirmar;
}

// Validación completa para registro
function validarRegistro({nombre, correo, password, confirmar}) {
    let errores = {};
    if (!validarNombre(nombre)) {
        errores.nombre = "Nombre inválido (solo letras, mínimo 2 caracteres)";
    }
    if (!validarCorreo(correo)) {
        errores.correo = "Correo inválido o dominio no permitido";
    }
    if (!validarPassword(password)) {
        errores.password = "La contraseña debe tener al menos 6 caracteres";
    }
    if (!validarConfirmacion(password, confirmar)) {
        errores.confirmar = "Las contraseñas no coinciden";
    }
    return errores;
}

// Validación completa para formulario con run y fecha
function validarUsuario({run, nombre, correo, fecha}) {
    let errores = {};
    if (!validarRun(run)) {
        errores.run = "RUN inválido (ej: 12345678-9)";
    }
    if (!validarNombre(nombre)) {
        errores.nombre = "Nombre inválido (solo letras, mínimo 2 caracteres)";
    }
    if (!validarCorreo(correo)) {
        errores.correo = "Correo inválido o dominio no permitido";
    }
    if (!validarMayoriaEdad(fecha)) {
        errores.fecha = "Debes ser mayor de 18 años";
    }
    return errores;
}

// Integración con formularios (ejemplo, modular)
document.addEventListener("DOMContentLoaded", () => {
    const runInput = document.getElementById("run");
    const nombreInput = document.getElementById("nombre");
    const correoInput = document.getElementById("correo");
    const fechaInput = document.getElementById("fecha");
    const mensaje = document.getElementById("mensaje");

    [runInput, nombreInput, correoInput, fechaInput].forEach(input => {
        if (input) {
            input.addEventListener("input", () => {
                input.setCustomValidity("");
                if (mensaje) mensaje.innerText = "";
            });
        }
    });

    const form = document.getElementById("formUsuario");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const errores = validarUsuario({
                run: runInput ? runInput.value : "",
                nombre: nombreInput ? nombreInput.value : "",
                correo: correoInput ? correoInput.value : "",
                fecha: fechaInput ? fechaInput.value : ""
            });

            // Limpiar mensajes previos
            if (runInput) runInput.setCustomValidity("");
            if (nombreInput) nombreInput.setCustomValidity("");
            if (correoInput) correoInput.setCustomValidity("");
            if (fechaInput) fechaInput.setCustomValidity("");

            // Asignar mensajes de error
            if (errores.run && runInput) runInput.setCustomValidity(errores.run);
            if (errores.nombre && nombreInput) nombreInput.setCustomValidity(errores.nombre);
            if (errores.correo && correoInput) correoInput.setCustomValidity(errores.correo);
            if (errores.fecha && fechaInput) fechaInput.setCustomValidity(errores.fecha);

            if (Object.keys(errores).length === 0) {
                if (mensaje) mensaje.innerText = "Formulario válido (simulación)";
                form.submit();
            } else {
                if (mensaje) mensaje.innerText = Object.values(errores).join(". ");
            }
        });
    }
});
