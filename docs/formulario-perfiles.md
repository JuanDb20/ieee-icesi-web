# Formulario de perfiles de miembros

Cada miembro llena un Google Form; la WebMaster pasa las respuestas a
`ieee-icesi/src/data/team.ts` y las fotos a las carpetas indicadas.

## Preguntas del formulario

| Pregunta | Tipo | Va a |
|---|---|---|
| Nombre completo (como quieres que aparezca) | Texto corto | `name` |
| Foto de perfil (cuadrada, buena luz, fondo limpio) | Subir archivo | `src/assets/images/members/` + `photo` |
| Carrera | Texto corto | `career` |
| Semestre que cursas | Número | `semester` |
| Cuéntanos de ti en 2 a 4 frases, en primera persona | Párrafo | `bio` |
| Capítulos y grupos a los que perteneces | Casillas: ComSoc, CS, CIS, WIE, PES, AESS | `chapters` |
| Comités a los que perteneces | Casillas | `committees` |
| Cargo dentro de un capítulo o comité (si tienes) | Texto corto | `chapters: [{ slug, role }]` |
| LinkedIn / Instagram / GitHub / sitio web | URL | `linkedin`, `instagram`, `github`, `website` |
| ¿Tienes membresía IEEE activa? | Sí / No | `ieeeMember` (solo muestra la insignia) |
| Reconocimientos (nombre, puesto, quién lo otorgó, fecha, descripción) | Párrafo | `src/data/achievements.ts` |
| Fotos de tus reconocimientos | Subir archivos | `src/assets/members/[tu-slug]/[reconocimiento]/` |
| **Autorizo a la Rama IEEE Icesi a publicar en ieeeicesi.com mi foto y los datos de este formulario** | Casilla obligatoria | — |

## Notas

- Sin la casilla de autorización no se publica nada (Ley 1581 de 2012).
- Nunca se publican correos, teléfonos ni números de membresía IEEE.
- El slug de la persona es su nombre en minúsculas con guiones:
  "Juan Diego Balanta Molina" → `juan-diego-balanta-molina`.
- Foto de un reconocimiento: la primera en orden alfabético es la portada
  (nómbrala `00-portada.jpg`).
