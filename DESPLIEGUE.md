# Despliegue de ieee-icesi-web

**Dominio:** `ieeeicesi.com` (registrado en Hostinger)
**Hosting:** Cloudflare Workers con static assets
**Sitio:** Astro 6 completamente estático, sin SSR

Cada push a `main` despliega automáticamente.

Tiempo estimado: 45-60 min, casi todo esperando propagación de nameservers.

---

## Cómo encajan las piezas

| Pieza | Dónde vive | Por qué |
|---|---|---|
| Registro del dominio | **Hostinger** | Ahí lo compraste, ahí se renueva. No se toca. |
| DNS del dominio | **Cloudflare** | Hay que moverlo (Paso 3) |
| Archivos del sitio | **Cloudflare Workers** | Se construyen desde GitHub |

> **Lo importante:** el dominio **sigue siendo tuyo en Hostinger**. Solo cambian los
> nameservers, que es a quién le pregunta internet dónde vive el sitio. No estás
> transfiriendo el dominio ni pagando dos veces.
>
> Esto no es opcional: la documentación de Cloudflare exige *"an active Cloudflare
> zone"* para conectar un dominio propio a un Worker. No funciona apuntando un CNAME
> desde el DNS de Hostinger.

---

## Paso 1 — Subir los cambios de configuración

Ya dejé listos estos archivos:

| Archivo | Qué hace |
|---|---|
| `ieee-icesi/wrangler.jsonc` | Nuevo. Sirve `dist/` y usa tu `404.astro` |
| `ieee-icesi/astro.config.mjs` | Se agregó `site: "https://ieeeicesi.com"` — el sitemap lo necesita |
| `ieee-icesi/.gitignore` | Ignora `.wrangler/` y `.dev.vars` |

```bash
cd ieee-icesi
git add astro.config.mjs wrangler.jsonc .gitignore
git commit -m "chore: configuracion de despliegue en cloudflare"
git push origin main
```

---

## Paso 2 — Conectar el repo a Cloudflare

Crea la cuenta en https://dash.cloudflare.com/sign-up si aún no la tienes.

> **Usa un correo institucional o de la rama** (ej. `ieee@icesi.edu.co`), no uno
> personal. Cuando cambie la junta directiva, el acceso se hereda solo.

1. Dashboard → **Compute (Workers)** → **Create** → pestaña **Import a repository**
2. Autoriza GitHub y selecciona `Majumashe/ieee-icesi-web`
3. Configura el build **exactamente así**:

   | Campo | Valor |
   |---|---|
   | Project name | `ieee-icesi-web` |
   | Root directory | `ieee-icesi` |
   | Build command | `npm ci && npm run build` |
   | Deploy command | `npx wrangler deploy` |
   | Branch | `main` |

   > **El `Root directory` es lo que más se olvida.** El repo tiene un
   > `astro.config.mjs` y un `package-lock.json` sueltos en la raíz que son restos
   > viejos; si no apuntas a `ieee-icesi`, Cloudflare intenta construir esos y falla.

4. En **Variables and Secrets**, agrega:

   ```
   NODE_VERSION = 22.12.0
   ```

   Astro 6 exige Node 22+ (está en tu `package.json`, campo `engines`). Sin esta
   variable el build corre con una versión vieja y falla con un error poco obvio.

5. **Save and Deploy**

El primer build tarda 2-4 minutos. Al terminar tendrás una URL
`https://ieee-icesi-web.<tu-cuenta>.workers.dev`.

**Ábrela y revisa antes de seguir:** las imágenes de `public/` (son 19 MB), las
animaciones de Lottie, y las páginas `/community`, `/contact`, `/events`, `/join-us`.
Es más fácil arreglar problemas ahora que cuando el dominio ya esté apuntando.

---

## Paso 3 — Mover el DNS de Hostinger a Cloudflare

### 3a. Agregar el dominio a Cloudflare

1. Dashboard de Cloudflare → **Add a domain**
2. Escribe `ieeeicesi.com`
3. Elige el plan **Free**
4. Cloudflare escanea el DNS actual de Hostinger e importa lo que encuentre

   > **Revisa esa lista con cuidado.** Si tienes correo en ese dominio (registros MX)
   > o cualquier verificación (registros TXT), confirma que estén ahí. Si algo falta,
   > agrégalo a mano **antes** de seguir. Un MX que se pierde en este paso significa
   > correo rebotando sin aviso.

5. Cloudflare te muestra **dos nameservers**, algo como:

   ```
   xxxx.ns.cloudflare.com
   yyyy.ns.cloudflare.com
   ```

   Cópialos. Son únicos para tu cuenta.

### 3b. Cambiar los nameservers en Hostinger

1. Entra a hPanel de Hostinger → **Dominios** → `ieeeicesi.com`
2. Busca **DNS / Nameservers** → **Cambiar nameservers**
3. Elige **Usar nameservers personalizados** (no los de Hostinger)
4. Pega los dos de Cloudflare, reemplazando los que estaban
5. Guarda

### 3c. Esperar

La propagación tarda entre 15 minutos y 24 horas — normalmente 1-2 horas. Cloudflare
te manda un correo cuando la zona queda activa. También lo ves en el dashboard: el
dominio pasa de *Pending Nameserver Update* a **Active**.

No sigas al Paso 4 hasta que diga **Active**.

> Si Hostinger te ofrece "mantener el DNS con nosotros" o algo similar, dile que no.
> Necesitas los nameservers de Cloudflare para que Workers pueda tomar el dominio.

---

## Paso 4 — Conectar el dominio al Worker

Con la zona ya activa:

1. Dashboard → tu Worker `ieee-icesi-web` → **Settings** → **Domains & Routes**
2. **Add** → **Custom Domain**
3. Escribe `ieeeicesi.com` → **Add Custom Domain**

Cloudflare crea el registro DNS y emite el certificado SSL solo. Tarda 1-5 minutos.

### El `www` necesita dos cosas, no una

Los custom domains exigen coincidencia exacta de hostname: un Worker en `ieeeicesi.com`
**no** recibe las peticiones de `www.ieeeicesi.com`. Y no basta con la regla de
redirección — hace falta también un registro DNS proxeado para que Cloudflare pueda
interceptar la petición:

1. **DNS** → **Records** → **Add record**
   - Tipo: `A`
   - Name: `www`
   - IPv4: `192.0.2.0`
   - Proxy status: **Proxied** (nube naranja, no gris)

   > `192.0.2.0` es una dirección reservada de relleno. Como el registro está
   > proxeado, la petición nunca llega ahí: Cloudflare la intercepta y aplica la regla.

2. **Rules** → **Redirect Rules** → **Create rule**
   - Si: `Hostname` `equals` `www.ieeeicesi.com`
   - Entonces: Dynamic redirect a `concat("https://ieeeicesi.com", http.request.uri.path)`
   - Código: **301** (permanente)

Sin esto quedan dos URLs indexadas compitiendo entre sí, y Google reparte la
autoridad del sitio entre ambas.

---

## Paso 5 — Verificar

- [ ] `https://ieeeicesi.com` carga con candado (SSL válido)
- [ ] `www.ieeeicesi.com` redirige a `ieeeicesi.com`
- [ ] `http://ieeeicesi.com` (sin la s) redirige a HTTPS
- [ ] `https://ieeeicesi.com/sitemap-index.xml` existe y las URLs adentro dicen `ieeeicesi.com`, no `localhost` ni `.workers.dev`
- [ ] Una URL inventada (`/asdfgh`) muestra tu 404, no el genérico de Cloudflare
- [ ] Se ve bien en celular
- [ ] Un push de prueba a `main` dispara un deploy nuevo

Si tenías correo en el dominio, manda un correo de prueba y confirma que llega.

Prueba la velocidad en https://pagespeed.web.dev. Un Astro estático en Cloudflare
debería dar 95-100 en performance; si sale bajo, casi seguro son las imágenes de
`public/` sin optimizar.

---

## Después: dos cosas que valen la pena

**Google Search Console** (https://search.google.com/search-console) — registra el
sitio y súbele `https://ieeeicesi.com/sitemap-index.xml`. Sin esto el sitio no aparece
en búsquedas, por más rápido que sea. La verificación se hace con un registro TXT que
ahora agregas desde Cloudflare.

**Cloudflare Web Analytics** — gratis, sin cookies, no requiere banner de consentimiento.
Se activa desde el dashboard sin tocar código.

---

## Si algo falla

| Síntoma | Causa casi siempre |
|---|---|
| Build falla: "cannot find package.json" | Falta `ieee-icesi` en Root directory |
| Build falla: error de versión de Node | Falta la variable `NODE_VERSION` |
| "You cannot create a Custom Domain on a hostname with an existing CNAME" | Quedó un CNAME viejo importado de Hostinger. Bórralo en DNS → Records y reintenta |
| El dominio sigue mostrando la página de Hostinger | Los nameservers no han propagado. Verifica en https://dnschecker.org |
| El sitio carga pero sin estilos | Import de Tailwind roto — revisa el log del build, no el navegador |
| Imágenes rotas en producción pero bien en local | Rutas con mayúsculas: Windows no distingue, Linux sí |
| El correo dejó de llegar | Se perdieron los registros MX al migrar el DNS. Cópialos de Hostinger a Cloudflare |

**Nota:** dejé una carpeta `node_modules/` incompleta dentro de `ieee-icesi/` de un
intento de build que no terminó. Bórrala y corre `npm install` antes de trabajar en
local, o `npm run dev` va a fallar de forma confusa. No afecta el despliegue —
está en `.gitignore`.

---

**Fuentes:** [Custom Domains en Workers](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) · [Astro en Cloudflare Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/)
