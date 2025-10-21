// Validar correo (solo dominios permitidos)
export function validarCorreo(correo) {
    const regex = /^[\w.+-]+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i;
    return regex.test(correo);
}

// Validar run chileno (formato simple)
export function validarRun(run) {
    const regex = /^[0-9]{8}[0-9K]$/;
    return regex.test(run);
}

// Validar mayoría de edad (18+)
export function validarMayoriaEdad(fecha) {
    const hoy = new Date();
    const fechaNacimiento = new Date(fecha);
    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const mes  = hoy.getMonth() - fechaNacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
        edad --;
    }
    return edad >= 18;
}

// Validar nombre (solo letras y espacios, 2-50 caracteres)
export function validarNombre(nombre) {
    const regex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{2,50}$/;
    return regex.test(nombre.trim());
}

// Validar contraseña (mínimo 6 caracteres)
export function validarPassword(password) {
    return typeof password === "string" && password.length >= 6;
}

// Validar confirmación de contraseña
export function validarConfirmacion(password, confirmar) {
    return password === confirmar;
}

// Validación completa para registro
export function validarRegistro({nombre, correo, password, confirmar}) {
    let erroresRegistro = {};
    if (!validarNombre(nombre)) {
        erroresRegistro.nombre = "Nombre inválido (solo letras, mínimo 2 caracteres)";
    }
    if (!validarCorreo(correo)) {
        erroresRegistro.correo = "Correo inválido o dominio no permitido";
    }
    if (!validarPassword(password)) {
        erroresRegistro.password = "La contraseña debe tener al menos 6 caracteres";
    }
    if (!validarConfirmacion(password, confirmar)) {
        erroresRegistro.confirmar = "Las contraseñas no coinciden";
    }
    return erroresRegistro;
}

// Validación completa para formulario con run y fecha
export function validarUsuario({run, nombre, correo, fecha}) {
    let erroresUsuario = {};
    if (!validarRun(run)) {
        erroresUsuario .run = "RUN inválido (ej: 12345678-9)";
    }
    if (!validarNombre(nombre)) {
        erroresUsuario .nombre = "Nombre inválido (solo letras, mínimo 2 caracteres)";
    }
    if (!validarCorreo(correo)) {
        erroresUsuario .correo = "Correo inválido o dominio no permitido";
    }
    if (!validarMayoriaEdad(fecha)) {
        erroresUsuario .fecha = "Debes ser mayor de 18 años";
    }
    return erroresUsuario;
}