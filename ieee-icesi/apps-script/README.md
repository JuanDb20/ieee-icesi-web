# Formularios de la rama (sin Google Forms ni Tally)

La web guarda las inscripciones, los "avísame" y las postulaciones a la junta en
la hoja **"IEEE Icesi — Convocatorias"**, dentro de la carpeta **"IEEE Icesi —
Formularios"** del Drive de juandiegonacional11@gmail.com. Lo hace a través de un
pequeño programa en Google Apps Script (`Code.gs`) que vive en esa misma hoja.
Los correos automáticos salen de esa cuenta con el nombre "IEEE Icesi" y las
respuestas llegan a juanbalanta@ieee.org.

## Instalación (una sola vez, ~5 minutos)

1. Abre la hoja **"IEEE Icesi — Convocatorias"** (ya creada, con las pestañas listas)
   con la cuenta juandiegonacional11@gmail.com.
2. En la hoja: **Extensiones → Apps Script**.
3. Borra lo que haya en `Código.gs` y pega todo el contenido de `apps-script/Code.gs`.
   Luego, en **⚙ Configuración del proyecto**, activa **"Mostrar el archivo de manifiesto
   appsscript.json en el editor"**, vuelve al editor, abre `appsscript.json` y reemplaza
   su contenido por el de `apps-script/appsscript.json`. Guarda (Ctrl+S).
   Ese archivo limita los permisos: el script solo ve **esta hoja** y **los archivos
   que él mismo crea** (la carpeta de hojas de vida), no el resto de tu Drive.
4. Arriba, elige la función **`setup`** y dale **Ejecutar**. Google pedirá permisos
   reducidos (esta hoja, archivos creados por la app, enviar correos y mostrar el menú):
   acéptalos. Se crea la carpeta *Postulaciones Junta — Hojas de vida* en Mi unidad;
   puedes moverla a *IEEE Icesi — Formularios*.
5. **Implementar → Nueva implementación → ⚙ → Aplicación web**:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario** (o "Cualquier usuario, incluso anónimo")
6. Copia la **URL de la aplicación web** (termina en `/exec`) y pégala en
   `src/data/forms.ts` → `FORMS_ENDPOINT`. Publica la web.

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
