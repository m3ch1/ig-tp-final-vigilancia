/* ============================================================
   galeria.js — "Archivo de la mirada"
   ------------------------------------------------------------
   La galería tiene doce fichas. Cada una guarda sus datos en un
   objeto: número, título, categoría, imagen, autor, año, fuente,
   crédito, descripción y una línea sobre por qué está acá.

   Idea general del código:
   1. Las tarjetas se generan desde el array "fichas".
   2. Los botones de filtro muestran u ocultan tarjetas según la
      categoría elegida.
   3. Al hacer clic en una tarjeta, se completa el panel de detalle
      y el foco pasa al título de la ficha.
   ============================================================ */

/* ------------------------------------------------------------
   1. Datos de las fichas
   Cada objeto es una ficha. El campo "fuente" queda vacío en las
   obras propias, para no mostrar un enlace que no existe.
   ------------------------------------------------------------ */

const fichas = [
  {
    numero: "01",
    titulo: "Plano del Panóptico",
    categoria: "Arquitectura",
    archivo: "img/panopticon.png",
    alt: "Plano circular del Panóptico de Bentham, con una torre central y celdas alrededor.",
    autor: "Jeremy Bentham",
    anio: "1791",
    fuente: "https://www.worldhistory.org/image/18477/benthams-panopticon/",
    credito: "World History Encyclopedia",
    descripcion: "Un edificio circular con una torre en el centro. Desde la torre se ve todo; desde las celdas, nada.",
    porQue: "No es una curiosidad histórica: es el manual de instrucciones de un poder que no necesita guardias."
  },
  {
    numero: "02",
    titulo: "Presidio Modelo, Isla de la Juventud",
    categoria: "Arquitectura",
    archivo: "img/panoptico-carcel-cuba.jpg",
    alt: "Vista del Presidio Modelo, una cárcel panóptica con módulos circulares y una torre central.",
    autor: "Fotografía: Friman",
    anio: "s. XX",
    fuente: "https://commons.wikimedia.org/wiki/Special:Redirect/page/2410607",
    credito: "Friman, CC BY-SA 3.0, Wikimedia Commons",
    descripcion: "La cárcel panóptica más grande construida en América Latina. Cinco módulos circulares, una torre central, miles de celdas.",
    porQue: "El plano era la idea. Esto es la idea construida. El panóptico no fue una utopía teórica: se levantó en hormigón."
  },
  {
    numero: "03",
    titulo: "Fitotrón",
    categoria: "Cuerpo",
    archivo: "img/fitotron.jpg",
    alt: "Estructura de acrílico con plantas y luces del Fitotrón de Benedit.",
    autor: "Luis Fernando Benedit",
    anio: "1972",
    fuente: "https://contemporary.burlington.org.uk/journal/journal/life-inside-a-system-eco-critical-stances-in-the-art-of-luis-fernando-benedit-196872",
    credito: "Burlington Contemporary",
    descripcion: "Un ecosistema artificial para plantas: estructura de acrílico, luces, riego automático. Diseñado para ser observado.",
    porQue: "El recinto no solo contiene organismos: organiza su comportamiento. Es la versión vegetal de la torre de Foucault."
  },
  {
    numero: "04",
    titulo: "Biotrón",
    categoria: "Cuerpo",
    archivo: "img/biotron.jpg",
    alt: "Estructura del Biotrón de Benedit con abejas y flores automáticas.",
    autor: "Luis Fernando Benedit",
    anio: "1970",
    fuente: "https://contemporary.burlington.org.uk/journal/journal/life-inside-a-system-eco-critical-stances-in-the-art-of-luis-fernando-benedit-196872",
    credito: "Burlington Contemporary",
    descripcion: "Presentado en la Bienal de Venecia de 1970: una estructura con 4.000 abejas y 24 flores automáticas.",
    porQue: "El Fitotrón es vegetal; el Biotrón es animal. Juntos muestran que Benedit no diseñó un hábitat: diseñó un método."
  },
  {
    numero: "05",
    titulo: "Surface Tension (Hong Kong)",
    categoria: "Mirada",
    archivo: "img/surface-tension1.jpg",
    alt: "Ojo gigante proyectado sobre una fachada en Hong Kong.",
    autor: "Rafael Lozano-Hemmer",
    anio: "1992 / 2023",
    fuente: "https://www.lozano-hemmer.com/surface_tension.php",
    credito: "© Rafael Lozano-Hemmer, cortesía del artista",
    descripcion: "Un ojo gigante proyectado en una fachada sigue al visitante por la sala. No hay cámara oculta: el ojo es la cámara.",
    porQue: "La obra te devuelve la mirada y convierte al espectador en parte del dispositivo."
  },
  {
    numero: "06",
    titulo: "Surface Tension (Buenos Aires)",
    categoria: "Mirada",
    archivo: "img/surface-tension2.jpg",
    alt: "Ojo gigante proyectado en una sala de Buenos Aires.",
    autor: "Rafael Lozano-Hemmer",
    anio: "1992 / 2012",
    fuente: "https://www.lozano-hemmer.com/surface_tension.php",
    credito: "© Rafael Lozano-Hemmer, cortesía del artista",
    descripcion: "La misma obra, otra ciudad. En Hong Kong flota en una fachada; en Buenos Aires, en una sala.",
    porQue: "Dos montajes de la misma obra muestran que el dispositivo no depende del lugar: depende de la mirada."
  },
  {
    numero: "07",
    titulo: "Cámara Flock Safety",
    categoria: "Red",
    archivo: "img/camara-flock1.png",
    alt: "Cámara de lectura de matrículas Flock Safety montada en un poste.",
    autor: "Fotografía: Wikipedia",
    anio: "2020s",
    fuente: "https://en.wikipedia.org/wiki/Flock_Safety",
    credito: "Wikimedia Commons",
    descripcion: "Una cámara de lectura automática de matrículas. No graba video: lee patentes, las compara con bases de datos y envía alertas. En la imagen, varias personas son rastreadas por una cámara PTZ (“Multiple individuals being tracked by a PTZ camera”).",
    porQue: "La torre ya no es un edificio. Es una red de cámaras en cada esquina, conectadas a una base de datos nacional."
  },
  {
    numero: "08",
    titulo: "Flock Safety, análisis de video con IA",
    categoria: "Red",
    archivo: "img/camara-flock2.png",
    alt: "Panel de análisis de video con inteligencia artificial de Flock Safety.",
    autor: "Flock Safety (blog oficial)",
    anio: "2020s",
    fuente: "https://commons.wikimedia.org/wiki/Special:Redirect/page/196089200",
    credito: "Dominio público, Wikimedia Commons",
    descripcion: "La misma empresa, otra capa: análisis de video con IA para cobertura 24/7 sin personal extra. En la imagen, una persona es rastreada automáticamente por una cámara PTZ de Flock (“An individual being automatically tracked by a Flock PTZ camera”).",
    porQue: "El hardware es el ojo. El software es el cerebro que decide qué es “persona”, qué es “vehículo” y qué es “sospechoso”."
  },
  {
    numero: "09",
    titulo: "Huella digital",
    categoria: "Herramientas",
    archivo: "img/cover-your-tracks.png",
    alt: "Visualización de una huella digital de navegador con datos de identificación.",
    autor: "Visualización propia a partir de EFF",
    anio: "2026",
    fuente: "https://coveryourtracks.eff.org/",
    credito: "Visualización propia. Diseño asistido por IA y ajustado por la autora.",
    descripcion: "Tu navegador es único entre 324.135. Aunque bloquees rastreadores, la huella sigue siendo única: 18,31 bits de información identificatoria.",
    porQue: "Cover Your Tracks te muestra lo que el sitio ya sabe de vos. Esta pieza traduce esos resultados a la estética del archivo."
  },
  {
    numero: "10",
    titulo: "Bajo Condiciones — Recinto 1: La pantalla",
    categoria: "Obra propia",
    archivo: "img/bajo-condiciones1.png",
    alt: "Pantalla de celular sobre un fondo dividido en blanco y negro, con dedos sobre el teclado y glitches rojos.",
    autor: "Mercedes Velázquez",
    anio: "2025–2026",
    fuente: "",
    credito: "Mercedes Velázquez",
    descripcion: "Un celular en el centro de la pantalla. Tipeás lo que quieras y el mensaje se revela letra por letra; cada tecla deja un glitch y una marca. No importa qué decís: importa que lo estás diciendo.",
    porQue: "El primer recinto pone el cuerpo frente a la pantalla. Acá la pantalla no funciona como una ventana: se vuelve una superficie que registra cada gesto, cada pausa y cada presencia, y convierte todo eso en datos. Mi lectura es que la vigilancia está en esa capa que la pantalla vuelve visible."
  },
  {
    numero: "11",
    titulo: "Bajo Condiciones — Recinto 2: La calle",
    categoria: "Obra propia",
    archivo: "img/bajo-condiciones2.png",
    alt: "Calle nocturna con edificios, una cámara-ojo que se abre y se cierra, y un cuadrado rojo que representa al jugador.",
    autor: "Mercedes Velázquez",
    anio: "2025–2026",
    fuente: "",
    credito: "Mercedes Velázquez",
    descripcion: "Una calle para recorrer con WASD. Una cámara-ojo parpadea: cuando se abre y te movés, la alarma se activa y la sospecha sube. La salida está arriba, en una esquina, y también está a la vista.",
    porQue: "El segundo recinto hace visible la conducta. Bajo la mirada de la cámara, moverse ya es sospechoso."
  },
  {
    numero: "12",
    titulo: "Bajo Condiciones — Recinto 3: Nosotros mismos",
    categoria: "Obra propia",
    archivo: "img/bajo-condiciones3.png",
    alt: "Reflejo de una persona que cambia con los clics, con un ojo que emerge y partículas rojas.",
    autor: "Mercedes Velázquez",
    anio: "2025–2026",
    fuente: "",
    credito: "Mercedes Velázquez",
    descripcion: "Un reflejo para clickear. Cada toque lo transforma un poco más, el ojo emerge de a poco y las partículas marcan el cambio. A los cincuenta clics, ya no sos el mismo.",
    porQue: "El tercer recinto cierra el circuito: la vigilancia no solo viene de afuera. También nos miramos, nos corregimos y nos transformamos."
  }
];

/* ------------------------------------------------------------
   2. Referencias al HTML
   ------------------------------------------------------------ */

const galeria = document.getElementById("galeria");
const botonesFiltro = document.querySelectorAll(".filtro");
const contadorGaleria = document.getElementById("contador-galeria");

const detalle = document.getElementById("detalle-galeria");
const detalleImagen = document.getElementById("detalle-imagen");
const detalleCategoria = document.getElementById("detalle-categoria");
const detalleTitulo = document.getElementById("detalle-titulo");
const detalleMeta = document.getElementById("detalle-meta");
const detalleDescripcion = document.getElementById("detalle-descripcion");
const detallePorQue = document.getElementById("detalle-porque");
const detalleEnlace = document.getElementById("detalle-enlace");
const detalleCredito = document.getElementById("detalle-credito");
const botonCerrar = document.getElementById("cerrar-detalle");

/* Guardamos qué ficha y qué enlace están abiertos para poder
   devolver el foco cuando se cierra el detalle. */
let fichaAbierta = null;
let enlaceAbierto = null;

/* ------------------------------------------------------------
   3. Funciones
   ------------------------------------------------------------ */

/* Crea una tarjeta con la imagen y los datos principales. */
function crearTarjeta(ficha) {
  const columna = document.createElement("div");
  columna.className = "col-12 col-sm-6 col-lg-4 col-ficha";
  columna.dataset.categoria = ficha.categoria;

  // La tarjeta entera es un enlace: se puede abrir con clic o teclado.
  const enlace = document.createElement("a");
  enlace.className = "tarjeta-galeria";
  enlace.href = "#detalle-galeria";

  const marco = document.createElement("div");
  marco.className = "ratio ratio-4x3";

  const imagen = document.createElement("img");
  imagen.src = ficha.archivo;
  imagen.alt = ficha.alt;
  imagen.loading = "lazy";

  marco.appendChild(imagen);

  const texto = document.createElement("div");
  texto.className = "galeria-texto";

  const categoria = document.createElement("p");
  categoria.className = "galeria-categoria";
  categoria.textContent = "Ficha " + ficha.numero + " · " + ficha.categoria;

  const titulo = document.createElement("p");
  titulo.className = "galeria-titulo";
  titulo.textContent = ficha.titulo;

  const anio = document.createElement("p");
  anio.className = "galeria-anio";
  anio.textContent = ficha.anio;

  texto.appendChild(categoria);
  texto.appendChild(titulo);
  texto.appendChild(anio);

  enlace.appendChild(marco);
  enlace.appendChild(texto);

  enlace.addEventListener("click", function (evento) {
    evento.preventDefault();
    abrirDetalle(ficha, enlace);
  });

  columna.appendChild(enlace);
  galeria.appendChild(columna);
}

/* Completa el panel de detalle con los datos de una ficha. */
function abrirDetalle(ficha, enlace) {
  fichaAbierta = ficha;
  enlaceAbierto = enlace;

  detalleImagen.src = ficha.archivo;
  detalleImagen.alt = ficha.alt;

  detalleCategoria.textContent = "Ficha " + ficha.numero + " · " + ficha.categoria;
  detalleTitulo.textContent = ficha.titulo;
  detalleMeta.textContent = ficha.autor + " · " + ficha.anio;
  detalleDescripcion.textContent = ficha.descripcion;
  detallePorQue.textContent = ficha.porQue;

  // Las obras propias no tienen enlace de fuente.
  if (ficha.fuente === "") {
    detalleEnlace.hidden = true;
    detalleCredito.textContent = ficha.credito;
  } else {
    detalleEnlace.hidden = false;
    detalleEnlace.href = ficha.fuente;
    detalleCredito.textContent = " · " + ficha.credito;
  }

  detalle.hidden = false;
  detalleTitulo.focus();
}

/* Cierra el detalle y devuelve el foco a la tarjeta que lo abrió. */
function cerrarDetalle() {
  const enlace = enlaceAbierto;

  detalle.hidden = true;
  fichaAbierta = null;
  enlaceAbierto = null;

  if (enlace !== null) {
    enlace.focus();
  }
}

/* Muestra solo las tarjetas de la categoría elegida. */
function filtrar(categoria, boton) {
  const tarjetas = document.querySelectorAll(".col-ficha");
  let visibles = 0;

  for (let i = 0; i < tarjetas.length; i++) {
    const coincide = categoria === "Todas" || tarjetas[i].dataset.categoria === categoria;
    tarjetas[i].hidden = !coincide;

    if (coincide) {
      visibles = visibles + 1;
    }
  }

  // Marcamos como activo solo el botón que se apretó.
  for (let i = 0; i < botonesFiltro.length; i++) {
    botonesFiltro[i].classList.remove("activo");
  }
  boton.classList.add("activo");

  actualizarContador(visibles);

  // Si el detalle abierto ya no pertenece al filtro, lo cerramos.
  if (fichaAbierta !== null && categoria !== "Todas" && fichaAbierta.categoria !== categoria) {
    detalle.hidden = true;
    fichaAbierta = null;
    enlaceAbierto = null;
  }
}

/* Actualiza el texto "12 fichas" o "1 ficha". */
function actualizarContador(cantidad) {
  if (cantidad === 1) {
    contadorGaleria.textContent = "1 ficha";
  } else {
    contadorGaleria.textContent = cantidad + " fichas";
  }
}

/* ------------------------------------------------------------
   4. Eventos e inicio
   ------------------------------------------------------------ */

// Cada botón de filtro aplica su categoría.
for (let i = 0; i < botonesFiltro.length; i++) {
  botonesFiltro[i].addEventListener("click", function () {
    filtrar(botonesFiltro[i].dataset.categoria, botonesFiltro[i]);
  });
}

botonCerrar.addEventListener("click", cerrarDetalle);

// Generamos todas las tarjetas al cargar la página.
for (let i = 0; i < fichas.length; i++) {
  crearTarjeta(fichas[i]);
}

actualizarContador(fichas.length);
