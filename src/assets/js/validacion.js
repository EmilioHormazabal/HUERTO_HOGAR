/* Funcion para valida el correo
   Funcion para validar el run
   Funcion para validar fecha de  nacimiento
*/

// validar correo
function validarCorreo(correo){
    const regex = /^[\W.+-]+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i;
    return regex.test(correo);
}

// validar run
function validarRun(run){
    const regex = /^[0-9]{8}-[0-9K]$/;
    return regex.test(run);
}

// validar fecha de nacimiento
function validarMayoriaEdad(fecha){
    const hoy = new Date();
    const fechaNacimiento = new Date(fecha);
    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const mes = hoy.getMonth() - fechaNacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())){
        edad--;
    }
    return edad >= 18;
}

document.addEventListener("DOMContentLoaded", () =>{
const runInput = document.getElementById("run");
const nombreInput = document.getElementById("nombre");
const correoInput = document.getElementById("correo");
const fechaInput = document.getElementById("fecha");
const mensaje = document.getElementById("mensaje");

// Limpiar los mensajes al ingresar datos en los inputs
    [runInput, nombreInput, correoInput, fechaInput].forEach(input => {
        input.addEventListener("input",() => {
        input.setCustomValidity("");
        mensaje.innerText = "";
        })
    })
    document.getElementById("formUsuario").addEventListener("submit",(e) =>{
    })
});

