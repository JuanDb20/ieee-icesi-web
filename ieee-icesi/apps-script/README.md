# Formularios de la rama (sin Google Forms ni Tally)

La web guarda las inscripciones, los "avísame" y las postulaciones a la junta en
la hoja **"IEEE Icesi — Convocatorias"** (carpeta "IEEE Icesi — Formularios",
compartida con juanbalanta@ieee.org como editora). El programa que recibe los
envíos (`Code.gs`) es un proyecto de Apps Script **de la cuenta
juanbalanta@ieee.org**, así que los correos automáticos salen de esa cuenta.

## Instalación (una vez)

1. Con la cuenta **juanbalanta@ieee.org** (mejor en incógnito, sin otras cuentas
   abiertas): script.google.com → **Nuevo proyecto**. Nómbralo "Formularios IEEE Icesi".
2. ⚙ Configuración del proyecto → activa **Mostrar el archivo de manifiesto
   appsscript.json**. Pega `appsscript.json` y `Code.gs`. Guarda.
3. Elige **`setup`** → **Ejecutar** y acepta los permisos. Crea la carpeta
   *Postulaciones Junta — Hojas de vida* en el Drive de la cuenta IEEE.
4. **Implementar → Nueva implementación → Aplicación web**: ejecutar como **Yo**,
   acceso **Cualquier usuario**. Copia la URL `/exec` en `src/data/forms.ts`.

## Uso diario

Pestaña **Config** de la hoja: `convocatoria_miembros` y `postulaciones_junta`
en `abierta`/`cerrada`, fechas de cierre opcionales, cargos y correos de aviso.

Con la convocatoria de miembros abierta, cada unidad abre o cierra lo suyo con
`inscripciones_general`, `inscripciones_cs`, `inscripciones_comsoc`,
`inscripciones_cis`, `inscripciones_wie`, `inscripciones_pes` e
`inscripciones_aess`: `abierta`, `cerrada` o `pronto` (vacío = abierta). Las que
no estén abiertas no se pueden elegir; la gente puede pedir que le avisen
(columna "Avisarle cuando abran" de Inscripciones).

**Avisar a los interesados** cuando abra la convocatoria: en el editor de Apps
Script elige la función **`avisarInteresados`** → **Ejecutar**.

## Si cambias `Code.gs`

Implementar → Gestionar implementaciones → ✏ → Versión: **Nueva versión** →
Implementar. La URL no cambia.

## Privacidad

Datos personales (Ley 1581 de 2012). La hoja y la carpeta de hojas de vida son
privadas: compártelas solo con quien evalúa.
