/* ============================================================
   juego.js — "El expediente"
   ------------------------------------------------------------
   El juego consiste en atravesar ocho situaciones cotidianas.
   Cada opción agrega datos a un expediente que se muestra al
   costado de la pantalla. Al terminar, el expediente se
   convierte en una ficha con el perfil que se armó.

   Idea general del código:
   1. Las situaciones y sus opciones están escritas en juego.html.
   2. Cada botón guarda sus datos en el atributo data-datos,
      separados por una barra vertical (|). Ejemplo:
      data-datos="Ubicación|Dispositivo|Historial de navegación"
   3. Este archivo solo lee el clic, suma esos datos al perfil
      y muestra la situación siguiente.
   ============================================================ */

/* ------------------------------------------------------------
   1. Referencias al HTML
   Guardamos en constantes los elementos que vamos a usar.
   ------------------------------------------------------------ */

const situaciones = document.querySelectorAll(".situacion");
const opciones = document.querySelectorAll(".opcion");

const contadorSituacion = document.getElementById("contador-situacion");
const ultimo = document.getElementById("ultimo");

const lista = document.getElementById("lista-expediente");
const contadorDatos = document.getElementById("contador-datos");
const vacio = document.getElementById("expediente-vacio");

const juego = document.getElementById("juego");
const reglas = document.getElementById("reglas");
const pantallaFinal = document.getElementById("pantalla-final");
const listaFinal = document.getElementById("lista-final");
const finalDecisiones = document.getElementById("final-decisiones");
const finalDatos = document.getElementById("final-datos");
const botonReiniciar = document.getElementById("boton-reiniciar");
const fraseFinal = document.querySelector(".frase-final");

/* ------------------------------------------------------------
   2. Estado de la partida
   "perfil" es un objeto: adentro guarda el array con los datos
   acumulados y la cantidad de decisiones tomadas.
   "indice" indica qué situación se está mostrando.
   ------------------------------------------------------------ */

const perfil = {
  datos: [],
  decisiones: 0
};

let indice = 0;

// Guarda la animación de la frase final para poder cortarla
// si se reinicia la partida antes de que termine de escribir.
let maquinaFraseFinal = null;

// La frase final se escribe en dos partes: la introducción y el
// remate en magenta, con una pausa breve entre las dos.
const primeraFraseFinal = "Esto es lo que se puede saber de vos.";
const remateFraseFinal = '<br><span class="frase-remate">Lo construiste vos.</span>';
const htmlFraseFinal = primeraFraseFinal + remateFraseFinal;

/* ------------------------------------------------------------
   3. Eventos
   Recorremos todos los botones de opción y le adjudicamos
   un evento de clic a cada uno. Al hacer clic se ejecuta
   elegir() y le pasamos el botón que se apretó.
   ------------------------------------------------------------ */

for (let i = 0; i < opciones.length; i++) {
  opciones[i].addEventListener("click", function () {
    elegir(opciones[i]);
  });
}

/* ------------------------------------------------------------
   4. Funciones
   ------------------------------------------------------------ */

/* Se ejecuta cuando la persona elige una opción. */
function elegir(opcion) {
  // Desactivamos el botón para que un doble clic no cuente dos veces.
  opcion.disabled = true;

  // data-datos es un texto con los datos separados por "|".
  // split("|") lo convierte en un array.
  const datos = opcion.dataset.datos.split("|");

  // Recorremos el array de datos de la opción elegida.
  for (let i = 0; i < datos.length; i++) {
    // Si el dato todavía no está en el expediente, lo agregamos.
    if (perfil.datos.indexOf(datos[i]) === -1) {
      perfil.datos.push(datos[i]);
      agregarDato(datos[i]);
    }
  }

  // Sumamos una decisión y actualizamos el contador visible.
  perfil.decisiones = perfil.decisiones + 1;
  contadorDatos.textContent = perfil.datos.length;

  // Si ya hay datos, ocultamos el mensaje de expediente vacío.
  vacio.hidden = true;

  // Avisamos qué registró el sistema con esta elección.
  ultimo.textContent = "El sistema registró: " + datos.join(", ") + ".";

  // Ocultamos la situación actual y avanzamos a la siguiente.
  situaciones[indice].classList.remove("activa");
  indice = indice + 1;

  if (indice < situaciones.length) {
    // Todavía quedan situaciones: mostramos la siguiente.
    situaciones[indice].classList.add("activa");
    contadorSituacion.textContent = "Situación " + (indice + 1) + " de " + situaciones.length;

    // Movemos el foco al título nuevo. El tabindex="-1" que tiene el h2 en el HTML
    // permite enfocarlo desde JS, aunque no sea un botón ni un enlace.
    situaciones[indice].querySelector("h2").focus();
  } else {
    // No quedan situaciones: mostramos la ficha final.
    mostrarFinal();
  }
}

/* Crea un <li> con un dato y lo agrega a la lista del expediente. */
function agregarDato(dato) {
  const item = document.createElement("li");
  item.textContent = dato;
  lista.appendChild(item);
}

/* ------------------------------------------------------------
   4.1 Frase final con Typewriter
   La frase ya está escrita en el HTML. Si la librería no cargó
   o el usuario pidió menos movimiento, queda completa y quieta.
   Si Typewriter está disponible, se escribe al mostrar la ficha.
   ------------------------------------------------------------ */

function detenerFraseFinal() {
  if (maquinaFraseFinal) {
    maquinaFraseFinal.stop();
    maquinaFraseFinal = null;
  }
}

function escribirFraseFinal() {
  // Cortamos una animación anterior y dejamos la frase completa.
  detenerFraseFinal();
  fraseFinal.innerHTML = htmlFraseFinal;

  // Respetamos la preferencia del sistema por menos movimiento.
  const menosMovimiento =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Si la librería no cargó, la frase ya quedó escrita arriba.
  if (menosMovimiento || typeof Typewriter === "undefined") {
    return;
  }

  // Vaciamos la frase para que no parpadee completa antes de escribirse.
  fraseFinal.innerHTML = "";

  maquinaFraseFinal = new Typewriter(fraseFinal, {
    delay: 45,
    cursor: ""
  });
  maquinaFraseFinal
    .typeString(primeraFraseFinal)
    .pauseFor(350)
    .typeString(remateFraseFinal)
    .start();
}

/* Arma y muestra la ficha final con el perfil completo. */
function mostrarFinal() {
  // Ocultamos el juego y las reglas; mostramos la ficha.
  juego.hidden = true;
  reglas.hidden = true;
  pantallaFinal.hidden = false;

  // Vaciamos la lista final por si se juega más de una vez.
  listaFinal.innerHTML = "";

  // Copiamos cada dato del perfil a la lista final.
  for (let i = 0; i < perfil.datos.length; i++) {
    const item = document.createElement("li");
    item.textContent = perfil.datos[i];
    listaFinal.appendChild(item);
  }

  // Completamos los números de la ficha.
  finalDecisiones.textContent = perfil.decisiones;
  finalDatos.textContent = perfil.datos.length;

  // Movemos el foco al título de la ficha.
  document.getElementById("titulo-final").focus();

  // Escribimos la frase de cierre, si Typewriter está disponible.
  escribirFraseFinal();
}

/* Deja todo como al principio para jugar otra vez. */
function reiniciar() {
  indice = 0;
  perfil.datos = [];
  perfil.decisiones = 0;

  // Vaciamos la lista y los contadores visibles.
  lista.innerHTML = "";
  contadorDatos.textContent = "0";
  vacio.hidden = false;
  ultimo.textContent = "";
  contadorSituacion.textContent = "Situación 1 de " + situaciones.length;

  // Volvemos a habilitar todos los botones.
  for (let i = 0; i < opciones.length; i++) {
    opciones[i].disabled = false;
  }

  // Ocultamos todas las situaciones y mostramos solo la primera.
  for (let i = 0; i < situaciones.length; i++) {
    situaciones[i].classList.remove("activa");
  }
  situaciones[0].classList.add("activa");

  // Cortamos la animación y dejamos la frase completa.
  detenerFraseFinal();
  fraseFinal.innerHTML = htmlFraseFinal;

  // Ocultamos la ficha final y mostramos el juego otra vez.
  pantallaFinal.hidden = true;
  juego.hidden = false;
  reglas.hidden = false;

  situaciones[0].querySelector("h2").focus();
}

/* ------------------------------------------------------------
   5. Inicio
   El botón "Volver a jugar" llama a reiniciar().
   ------------------------------------------------------------ */

botonReiniciar.addEventListener("click", reiniciar);
