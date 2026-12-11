# Nadie sostiene la torre

Sitio del Trabajo Práctico Final de Informática General (UNA, 2026). Parte del panóptico de Foucault y de la sociedad de la transparencia de Byung-Chul Han para pensar la vigilancia contemporánea, y propone una obra interactiva propia.

## Datos académicos

- **Estudiante:** Mercedes Velázquez
- **Materia:** Informática General (2026)
- **Carrera:** Artes Multimediales, Universidad Nacional de las Artes (UNA)

## Enlaces

- **Sitio publicado:** https://m3ch1.github.io/ig-tp-final-vigilancia/
- **PDF de documentación:** [docs/documentacion.pdf](docs/documentacion.pdf)
- **Apoyo visual de la presentación:** [docs/presentacion.pdf](docs/presentacion.pdf)

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Framework CSS: Bootstrap 5.3.3
- Librería JavaScript: Typewriter
- Servicio de envío del formulario: Formspree

## Funcionalidades

- **Galería interactiva:** “Archivo de la mirada”: doce fichas sobre el panóptico, el cuerpo, la mirada y la red. Los filtros por categoría muestran u ocultan tarjetas, y cada ficha abre un panel con imagen, autor, año, descripción, fuente, crédito y una línea sobre por qué está en el archivo. Las tarjetas se generan desde un array de objetos en `js/galeria.js`; las obras propias no muestran enlace de fuente.
- **Formulario de contacto:** validación en JavaScript de nombre, correo, asunto y mensaje, con mensajes de error visibles y corrección en vivo. El envío se hace con `fetch` al servicio Formspree (endpoint `https://formspree.io/f/xbgygjpy`) sin salir de la página; si el JavaScript no carga, el `action` del formulario permite el POST directo.
- **Juego o experiencia interactiva:** "El expediente": ocho decisiones cotidianas en las que cada elección agrega datos a un perfil. Al final se muestra la ficha completa con todo lo que se puede saber del visitante. Las dos líneas del cierre se escriben con Typewriter, con una pausa antes del remate en magenta.

## Uso de Inteligencia Artificial

Se usó un asistente de IA en OpenCode para comparar tipografías, ordenar el marco teórico, proponer la mecánica del juego y armar la galería. La selección de obras, la verificación de fuentes y las decisiones visuales fueron propias. La declaración crítica completa, con errores y correcciones, está en el PDF de documentación y en `docs/registro-ia.md`.

## Estructura del repositorio

```
index.html, contexto.html, galeria.html, juego.html,
contacto.html, creditos.html
css/    hoja de estilos propia
js/     scripts de cada funcionalidad
img/    imágenes del sitio
docs/   PDF de documentación, apoyo de la presentación y registro de IA
```
