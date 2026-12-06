# Registro de uso de IA

Registro de trabajo para completar la declaración crítica del PDF (Parte 5) y el README.
Anotar cada uso apenas ocurre.

| Fecha | Herramienta | Etapa | Qué le pedí | Qué incorporé | Qué corregí o descarté | Errores o límites detectados |
|---|---|---|---|---|---|---|
| 06/12/2026 | Asistente de IA en OpenCode | Identidad visual | Comparar tipografías, contrastes y uso de Bootstrap | Departure Mono + Source Code Pro; paleta con roles; Bootstrap como base + CSS propio | UFO! y Snap It Mono por glifos faltantes; azul sobre negro; Bootswatch; confusión sobre `class` | No verificó acentos primero ni puede ver capturas; el gusto final lo decidí yo |

## Entrada 1 — Identidad visual (06/12/2026)

**Commit:** `41a3e95`

- **Bootstrap:** base (navbar, container, grid) + CSS propio al final. Sin Bootswatch ni plantillas completas.
- **Colores:** contraste calculado antes de asignar roles. Lima para acción, magenta para segundo plano, azul solo sobre claro. Descarté azul sobre negro (2.55:1) y lima sobre off-white (1.20:1).
- **Tipografías:** Departure Mono en títulos, menú y etiquetas; Source Code Pro en el cuerpo. Descarté UFO! y Snap It Mono por glifos faltantes del español.
- **Límites de la IA:** no verificó los acentos primero, no puede ver capturas y tiende a complejizar. La verificación y la decisión visual quedaron de mi lado.
