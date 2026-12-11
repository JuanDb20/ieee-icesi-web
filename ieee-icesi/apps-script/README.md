# Formularios de la rama (sin Google Forms ni Tally)

La web guarda las inscripciones, los "avísame" y las postulaciones a la junta en
una hoja de cálculo del **Drive de la cuenta IEEE de la rama**
(juanbalanta@ieee.org). Lo hace a través de un pequeño programa en Google Apps
Script (`Code.gs`) que vive en esa misma hoja.

## Instalación (una sola vez, ~5 minutos)

1. Entra a Google Drive **con la cuenta juanbalanta@ieee.org**.
2. Crea una hoja de cálculo nueva llamada **"IEEE Icesi — Convocatorias"**.
3. En la hoja: **Extensiones → Apps Script**.
4. Borra lo que haya en `Código.gs` y pega todo el contenido de `apps-script/Code.gs`. Guarda (Ctrl+S).
5. Arriba, elige la función **`setup`** y dale **Ejecutar**. Google pedirá permisos
   (hoja, Drive y enviar correos como tú): acéptalos. Se crean las pestañas
   *Config, Inscripciones, Interesados, Postulaciones Junta* y la carpeta
   *Postulaciones Junta — Hojas de vida*.
6. **Implementar → Nueva implementación → ⚙ → Aplicación web**:
   - Ejecutar como: **Yo (juanbalanta@ieee.org)**
   - Quién tiene acceso: **Cualquier usuario** (o "Cualquier usuario, incluso anónimo")
7. Copia la **URL de la aplicación web** (termina en `/exec`) y pégala en
   `src/data/forms.ts` → `FORMS_ENDPOINT`. Publica la web.

> Si al implementar no aparece la opción "Cualquier usuario", la cuenta IEEE
> tiene esa opción bloqueada por el administrador. En ese caso repite los pasos
> con una cuenta de Google de la rama que sí lo permita.

## Uso diario (sin tocar código)

Todo se maneja desde la pestaña **Config** de la hoja:

| clave | qué hacer |
|---|---|
| `convocatoria_miembros` | `abierta` → la web muestra el formulario de inscripción. `cerrada` → muestra "Avísame cuando abra". |
| `convocatoria_miembros_cierre` | Opcional: fecha en que se cierra sola (`2027-02-15`). |
| `convocatoria_miembros_texto` | Opcional: lo que ve la gente cuando está cerrada ("Vuelven en febrero"). |
| `postulaciones_junta` | `abierta` o `cerrada`. |
| `postulaciones_junta_cierre` | Opcional: fecha de cierre. |
| `cargos_junta` | Cargos a los que se puede postular, separados por coma. |
| `correos_aviso` | Quién recibe un correo por cada postulación. |

**Cuando abras la convocatoria:** en la hoja, menú **IEEE Icesi → Avisar a los
interesados**. Les llega un correo a todos los de la pestaña *Interesados* que
aún no han sido avisados (se marca la fecha en la columna "Avisado el").

Cada persona recibe además un correo de confirmación al enviar su formulario.

## Si cambias `Code.gs`

Después de pegar el código nuevo: **Implementar → Gestionar implementaciones →
✏ → Versión: Nueva versión → Implementar**. La URL no cambia.

## Privacidad

Los datos son personales (Ley 1581 de 2012). La hoja y la carpeta de hojas de
vida son privadas: compártelas solo con quien evalúa. Cada formulario pide la
autorización del titular y enlaza a `/privacidad`.
