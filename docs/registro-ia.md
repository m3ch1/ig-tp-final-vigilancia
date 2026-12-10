# Registro de uso de IA

Registro de trabajo para completar la declaración crítica del PDF (Parte 5) y el README.
Anotar cada uso apenas ocurre.

| Fecha | Herramienta | Etapa | Qué le pedí | Qué incorporé | Qué corregí o descarté | Errores o límites detectados |
|---|---|---|---|---|---|---|
| 06/12/2026 | Asistente de IA en OpenCode | Identidad visual | Comparar tipografías, contrastes y uso de Bootstrap | Departure Mono + Source Code Pro; paleta con roles; Bootstrap como base + CSS propio | UFO! y Snap It Mono por glifos faltantes; azul sobre negro; Bootswatch; confusión sobre `class` | No verificó acentos primero ni puede ver capturas; el gusto final lo decidí yo |
| 06/12/2026 | Asistente de IA en OpenCode | Inicio | Armar la portada y el recorrido sin salirme de la identidad | Portada, lista de secciones y cierre; ajustes responsive sobre Bootstrap | Simplifiqué estilos repetidos y saqué reglas que no usaba | Tiende a sumar secciones y efectos de más; el recorte lo hice yo |
| 06/12/2026 | Asistente de IA en OpenCode | Contexto y CSS | Pasar el marco teórico a hojas de expediente y revisar que el CSS no quedara complejo | Cuatro hojas (apertura + piezas 01/02/03), citas como fichas y antecedentes numerados | Saqué el plano interactivo y los sellos; citas sin página; corregí especificidad y borré CSS muerto | Propuso diagramas interactivos que no hacían falta; no ve el resultado renderizado, así que verifiqué yo |
| 10/12/2026 | Asistente de IA en OpenCode | Juego | Armar el juego del sitio con una mecánica simple y explicable, conectada con la temática | “El expediente”: 8 situaciones en HTML, opciones con `data-datos`, JS con objeto, arrays, bucles, condicionales, funciones, eventos y DOM | Dejé el código comentado, saqué la carpeta de pruebas y ajusté el texto para que se entienda sin explicación extra | La propuesta inicial podía crecer de más; tuve que recortar para que fuera fácil de defender |
| 10/12/2026 | Asistente de IA en OpenCode | CSS del juego | Unificar y simplificar el CSS del juego sin usar cosas que no vimos en clase | Un solo `estilos.css`, sección del juego al final, estilos agrupados y un solo media query de 576px | Saqué fondo cuadriculado, sello, flecha decorativa, animaciones, alturas fijas y scroll interno; no usé variables CSS | La IA tiende a dejar CSS de más; la revisión visual y el criterio de qué era necesario fueron míos |

## Entrada 1 — Identidad visual (06/12/2026)

**Commit:** `41a3e95`

- **Bootstrap:** base (navbar, container, grid) + CSS propio al final. Sin Bootswatch ni plantillas completas.
- **Colores:** contraste calculado antes de asignar roles. Lima para acción, magenta para segundo plano, azul solo sobre claro. Descarté azul sobre negro (2.55:1) y lima sobre off-white (1.20:1).
- **Tipografías:** Departure Mono en títulos, menú y etiquetas; Source Code Pro en el cuerpo. Descarté UFO! y Snap It Mono por glifos faltantes del español.
- **Límites de la IA:** no verificó los acentos primero, no puede ver capturas y tiende a complejizar. La verificación y la decisión visual quedaron de mi lado.

## Entrada 2 — Inicio (06/12/2026)

**Commit:** `14f2d20`

- **Estructura:** portada con título, bajada y accesos; recorrido por las secciones en una lista; cierre con la pregunta del proyecto. Todo sobre Bootstrap y el CSS propio de la identidad.
- **Estilos:** aproveché utilidades de Bootstrap para el ancho y el espaciado, y dejé en `estilos.css` solo lo que la identidad necesita. Saqué reglas repetidas y pruebas que no llegaron a usarse.
- **Límites de la IA:** tendía a agregar secciones y efectos que no estaban pedidos. Recortar el alcance y decidir qué quedaba fue tarea mía.

## Entrada 3 — Contexto y simplificación del CSS (06/12/2026)

**Commit:** _(pendiente al momento de escribir esta entrada)_

- **Contenido:** el marco teórico pasó a cuatro hojas separadas, como piezas de un expediente: una apertura, la pieza de Foucault, la de Han y la de antecedentes. Separarlas hizo que la tercera dejara de perderse al final del texto.
- **Citas:** las fichas llevan el autor y el libro en una barra negra, y la frase en Departure Mono. Saqué los números de página para quedarme solo con autor y obra.
- **CSS:** borré el plano interactivo del panóptico y los sellos de gestos junto con todo su CSS, que quedó sin uso. También corregí un problema de especificidad que dejaba la etiqueta de los antecedentes en 15 px en vez de 11 px. El archivo bajó de 748 a 596 líneas.
- **Ayuda de la IA:** sirvió para ordenar la estructura de las hojas, proponer la ficha de cita y detectar reglas muertas. No sirvió para decidir el tono: proponía diagramas y bloques interactivos que terminamos sacando por innecesarios.
- **Límites de la IA:** no ve la página renderizada ni puede juzgar si una cita suena bien. La validación W3C, las capturas y la lectura final las hice yo.

## Entrada 4 — Juego: “El expediente” (10/12/2026)

**Commit:** _(pendiente al momento de escribir esta entrada)_

- **Mecánica:** el juego propone ocho situaciones cotidianas. En cada una hay que elegir una opción y, según la elección, se suman datos a un expediente lateral. Al final aparece una ficha con el total de decisiones y los datos recolectados.
- **HTML:** las situaciones están escritas en `juego.html`. Cada botón guarda sus datos en un atributo `data-datos`, separados por `|`, para que el JS los lea al hacer clic.
- **JS:** `js/juego.js` usa un objeto `perfil` con un array de datos y un contador de decisiones. Recorre botones con un bucle, escucha clics, separa los datos con `split("|")`, evita repetidos, actualiza el DOM y muestra la ficha final. También tiene una función para reiniciar la partida.
- **Accesibilidad y claridad:** el foco pasa al título de cada situación nueva y de la ficha final con `tabindex="-1"` y `focus()` desde JS, y el código quedó comentado por bloques para poder explicarlo.
- **Ayuda de la IA:** sirvió para bajar la idea a una estructura simple que cumple la consigna (variables, condicionales, funciones, bucles, arrays, objetos, eventos, DOM y generación dinámica).
- **Límites de la IA:** la propuesta inicial podía volverse más compleja de lo necesario. Revisé que la mecánica, los textos y el código quedaran entendibles para mí.

## Entrada 5 — CSS del juego y simplificación (10/12/2026)

**Commit:** _(pendiente al momento de escribir esta entrada)_

- **Unificación:** los estilos del juego pasaron de `css/juego.css` al final de `css/estilos.css`, para dejar una sola hoja de estilos en todo el sitio. Después se eliminó `css/juego.css` y se quitó su link en `juego.html`.
- **Recorte visual:** saqué elementos decorativos y reglas que no hacían falta: fondo cuadriculado, sello “Confidencial”, flecha de las opciones, animaciones/transiciones, alturas mínimas fijas y scroll interno del expediente. También se eliminó el bloque `.opciones` porque el layout ya lo resolvía Bootstrap con `d-grid gap-2`.
- **Simplificación técnica:** agrupé selectores repetidos del juego (borde común y rótulos chicos en mayúsculas), unifiqué el foco visible de `.opcion` con botones y dejé un solo `@media (max-width: 576px)` al final para no romper la cascada. No usé variables CSS ni recursos que no vimos en clase.
- **Resultado:** `estilos.css` bajó de 890 líneas / 14,6 KB a 883 líneas / 14,3 KB, con menos repetición y la misma apariencia general.
- **Verificación:** comprobé llaves balanceadas, una prueba completa del juego en escritorio y móvil, y que el reinicio volviera a cero. La decisión de qué recortar y qué mantener fue mía.
