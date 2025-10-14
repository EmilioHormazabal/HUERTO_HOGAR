

document.addEventListener("DOMContentLoaded", () =>{
  const form = document.getElementById("UserForm");
  const runImput= document.getElementById("run");
  const correoInput = document.getElementById("correo");
  const claveInput = document.getElementById("clave");
  const fechaInput = document.getElementById("fecha");
  const nombreInput= document.getElementById("nombre");
  
  if (!form) {
      console.error("no se logró visualizar el documento.");
      return;
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    //mensaje.innerText = "";

    const run = runImput.value.trim().toUpperCase();
    const nombre = nombreInput.value.trim();
    const correo = correoInput.value.trim();
    //const clave = claveInput.value.trim();
    const fecha = fechaInput.value;

    //if (!validarRun(run)) return mensaje.innerText("Run incorrecto");
    //if (!validarNombre(nombre)) return mensaje.innerText("Nombre en blanco");
    //if (!validarCorreo(correo)) mensaje.innerText("Correo incorrecto");
    //if (!validarMayoriaEdad(fecha)) return mensaje.innerText("Debe ser mayor de edad (18 años).");

  })
})
