/* ============================================================
   formulario.js — "Escribinos"
   ------------------------------------------------------------
   El formulario de contacto tiene cuatro campos: nombre, correo,
   asunto y mensaje. Cada campo tiene su propio párrafo de error
   debajo.

   Idea general del código:
   1. Cada campo se valida con una función que devuelve un texto
      de error, o una cadena vacía si está bien.
   2. Al enviar se validan los cuatro campos, se marcan los que
      tienen error y el foco pasa al primero.
   3. Si todo está bien, los datos se envían a Formspree con
      fetch, sin recargar la página.
   ============================================================ */

const formulario = document.querySelector("#formulario-contacto"); //Guardo el <form> en la constante formulario.
const estado = document.querySelector("#estado-formulario");

// Variable para evitar que se envíe dos veces mientras la primera petición está en curso.
let enviando = false;

/* ------------------------------------------------------------
   1. Reglas de validación
   Cada función recibe el valor ya recortado y devuelve un texto
   de error. Si el valor está bien, devuelve una cadena vacía.
   ------------------------------------------------------------ */

function validarNombre(valor) {
  if (valor === "") {
    return "Escribí tu nombre.";
  }
  if (valor.length < 2) {
    return "El nombre tiene que tener al menos 2 caracteres.";
  }
  if (valor.length > 60) {
    return "El nombre no puede superar los 60 caracteres.";
  }
  // Solo letras (con acentos y ñ), espacios y guiones.
  if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ -]+$/.test(valor)) {       // Exigue que todo el texto sean letras, espacios o guiones.
    return "El nombre solo puede tener letras, espacios y guiones.";
  }
  return "";
}

function validarEmail(valor) {
  if (valor === "") {
    return "Escribí tu correo electrónico.";
  }
  // Algo antes de la arroba, una arroba, un dominio y una extensión.
  if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(valor)) {   
    return "Escribí un correo válido, por ejemplo nombre@dominio.com.";
  }
  if (valor.length > 100) {
    return "El correo no puede superar los 100 caracteres.";
  }
  return "";
}

function validarAsunto(valor) {
  if (valor === "") {
    return "Escribí un asunto.";
  }
  if (valor.length < 3) {
    return "El asunto tiene que tener al menos 3 caracteres.";
  }
  if (valor.length > 80) {
    return "El asunto no puede superar los 80 caracteres.";
  }
  return "";
}

function validarMensaje(valor) {
  if (valor === "") {
    return "Escribí un mensaje.";
  }
  if (valor.length < 10) {
    return "El mensaje tiene que tener al menos 10 caracteres.";
  }
  if (valor.length > 1000) {
    return "El mensaje no puede superar los 1000 caracteres.";
  }
  return "";
}

/* Cada campo relaciona su input con el párrafo donde se muestra
   el error y con la función que lo valida. */
const campos = [
  { id: "nombre", error: "error-nombre", validar: validarNombre },
  { id: "email", error: "error-email", validar: validarEmail },
  { id: "asunto", error: "error-asunto", validar: validarAsunto },
  { id: "mensaje", error: "error-mensaje", validar: validarMensaje }
];

/* ------------------------------------------------------------
   2. Mostrar y limpiar errores
   ------------------------------------------------------------ */

function limpiarError(campo) {
  const entrada = document.querySelector("#" + campo.id);
  const mensaje = document.querySelector("#" + campo.error);

  entrada.classList.remove("campo-invalido");   // Saca el borde magenta.
  mensaje.innerText = "";                     // Vacia el texto del error.
  mensaje.hidden = true;                        // Vuelve a ocultar el párrafo del error.
}

function validarCampo(campo) {
  const entrada = document.querySelector("#" + campo.id);
  const mensaje = document.querySelector("#" + campo.error);
  const texto = campo.validar(entrada.value.trim());    //trim para eliminar espacios de los extremos." Ana  " => "Ana"
  //Si el texto es "" (cadena vacía), no hay error y devuelve true.
  if (texto === "") {
    limpiarError(campo);
    return true;
  }

  // Si hay error, se marca el campo y se muestra el mensaje.
  entrada.classList.add("campo-invalido");
  mensaje.innerText = texto;
  mensaje.hidden = false;
  return false;
}

/* ------------------------------------------------------------
   3. Envío a Formspree
   Se manda el formulario con fetch y se pide la respuesta en JSON
   para no salir de la página. Si el JavaScript falla, el atributo
   action del formulario permite el envío POST tradicional.
   ------------------------------------------------------------ */

async function enviarFormulario() {
  enviando = true;          // Bloquea un segundo envio mientras se procesa la petición.
  estado.innerText = "";
  estado.classList.remove("exito", "fallo");

  try {
    const respuesta = await fetch(formulario.action, {  // formulario.action es la URL de Formspree que está en el atributo action del <form>.
      method: "POST",
      body: new FormData(formulario),           // FormData arma un paquete con todos los campos del formulario y sus atributos name.
      headers: { Accept: "application/json" }   // Le pido a Formspree que me devuelva la respuesta en JSON para no salir de la página.
    });

    if (respuesta.ok) {   // respuesta.ok es true cuando el servidor responde con un codigo de exito (200-299). Si hay un error de red, fetch lanza una excepción y se va al catch
      formulario.reset();
      campos.forEach(limpiarError);
      estado.innerText = "Mensaje enviado. Gracias por escribir.";
      estado.classList.add("exito");
    } else {
      estado.innerText = "No se pudo enviar el mensaje. Probá de nuevo en unos minutos.";
      estado.classList.add("fallo");
    }
  } catch (error) {
    estado.innerText = "No se pudo enviar el mensaje. Revisá tu conexión y probá de nuevo.";
    estado.classList.add("fallo");
  } finally {
    enviando = false;   // Pase lo que pase, se desbloquea el envío para que el usuario pueda intentar de nuevo.
  }
}

/* ------------------------------------------------------------
   4. Eventos
   ------------------------------------------------------------ */

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();    // Cancela el envio normal del navegador (para que no recargue la página y podamos enviar con fetch).

  if (enviando) {
    return;
  }

  estado.innerText = "";
  estado.classList.remove("exito", "fallo");

  let primerInvalido = null;

  // Se validan todos los campos para marcar todos los errores juntos.
  for (let i = 0; i < campos.length; i++) {
    if (!validarCampo(campos[i]) && primerInvalido === null) {   // Si encuentra un error, lo guarda en primerInvalido para luego hacerle focus.
      primerInvalido = document.querySelector("#" + campos[i].id);
    }
  }

  if (primerInvalido) {
    estado.innerText = "Revisá los campos marcados en magenta.";
    estado.classList.add("fallo");
    primerInvalido.focus();
    return;
  }

  enviarFormulario();
});

campos.forEach(function (campo) {
  const entrada = document.querySelector("#" + campo.id);
  const mensaje = document.querySelector("#" + campo.error);

  // Si el campo ya muestra un error, se vuelve a validar al corregirlo.
  entrada.addEventListener("input", function () {
    if (!mensaje.hidden) {
      validarCampo(campo);
    }
  });
});
