// formulario.js: Validación del formulario y envío (contacto.html).

const formulario = document.getElementById("formulario-contacto");
const estado = document.getElementById("estado-formulario");

// Evita que se envíe dos veces mientras la primera petición está en curso.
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
  if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ -]+$/.test(valor)) {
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
  const entrada = document.getElementById(campo.id);
  const mensaje = document.getElementById(campo.error);

  entrada.classList.remove("campo-invalido");
  mensaje.textContent = "";
  mensaje.hidden = true;
}

function validarCampo(campo) {
  const entrada = document.getElementById(campo.id);
  const mensaje = document.getElementById(campo.error);
  const texto = campo.validar(entrada.value.trim());

  if (texto === "") {
    limpiarError(campo);
    return true;
  }

  entrada.classList.add("campo-invalido");
  mensaje.textContent = texto;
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
  enviando = true;
  estado.textContent = "";
  estado.className = "estado-formulario";

  try {
    const respuesta = await fetch(formulario.action, {
      method: "POST",
      body: new FormData(formulario),
      headers: { Accept: "application/json" }
    });

    if (respuesta.ok) {
      formulario.reset();
      campos.forEach(limpiarError);
      estado.textContent = "Mensaje enviado. Gracias por escribir.";
      estado.classList.add("exito");
    } else {
      estado.textContent = "No se pudo enviar el mensaje. Probá de nuevo en unos minutos.";
      estado.classList.add("fallo");
    }
  } catch (error) {
    estado.textContent = "No se pudo enviar el mensaje. Revisá tu conexión y probá de nuevo.";
    estado.classList.add("fallo");
  } finally {
    enviando = false;
  }
}

/* ------------------------------------------------------------
   4. Eventos
   ------------------------------------------------------------ */

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  if (enviando) {
    return;
  }

  estado.textContent = "";
  estado.className = "estado-formulario";

  let primerInvalido = null;

  // Se validan todos los campos para marcar todos los errores juntos.
  for (let i = 0; i < campos.length; i++) {
    if (!validarCampo(campos[i]) && primerInvalido === null) {
      primerInvalido = document.getElementById(campos[i].id);
    }
  }

  if (primerInvalido) {
    estado.textContent = "Revisá los campos marcados en magenta.";
    estado.classList.add("fallo");
    primerInvalido.focus();
    return;
  }

  enviarFormulario();
});

campos.forEach(function (campo) {
  const entrada = document.getElementById(campo.id);
  const mensaje = document.getElementById(campo.error);

  // Si el campo ya muestra un error, se vuelve a validar al corregirlo.
  entrada.addEventListener("input", function () {
    if (!mensaje.hidden) {
      validarCampo(campo);
    }
  });
});
