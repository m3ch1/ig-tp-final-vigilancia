# Registro de uso de IA

Registro de trabajo para completar la declaración crítica del PDF (Parte 5) y el README.
Anotar cada uso apenas ocurre.

| Fecha | Herramienta | Etapa | Qué le pedí | Qué incorporé | Qué corregí o descarté | Errores o límites detectados |
|---|---|---|---|---|---|---|
| 06/12/2026 | Asistente de IA en OpenCode | Identidad visual | Comparar tipografías, contrastes y uso de Bootstrap | Departure Mono + Source Code Pro; paleta con roles; Bootstrap como base + CSS propio | UFO! y Snap It Mono por glifos faltantes; azul sobre negro; Bootswatch; confusión sobre `class` | No verificó acentos primero ni puede ver capturas; el gusto final lo decidí yo |
| 06/12/2026 | Asistente de IA en OpenCode | Inicio | Armar la portada y el recorrido sin salirme de la identidad | Portada, lista de secciones y cierre; ajustes responsive sobre Bootstrap | Simplifiqué estilos repetidos y saqué reglas que no usaba | Tiende a sumar secciones y efectos de más; el recorte lo hice yo |
| 06/12/2026 | Asistente de IA en OpenCode | Contexto y CSS | Pasar el marco teórico a hojas de expediente y revisar que el CSS no quedara complejo | Cuatro hojas (apertura + piezas 01/02/03), citas como fichas y antecedentes numerados | Saqué el plano interactivo y los sellos; citas sin página; corregí especificidad y borré CSS muerto | Propuso diagramas interactivos que no hacían falta; no ve el resultado renderizado, así que verifiqué yo |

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
