# Contexto de Taller Digital by Omar

Léelo antes de tocar cualquier cosa. Resume el negocio, lo que ya está hecho, cómo está armado y lo que falta.
Última actualización: 13 de diciembre de 2026.

---

## 1. El negocio

- **Nombre:** Taller Digital by Omar
- **Qué hace:** sistemas a la medida para negocios mexicanos. Por ejemplo: ventas y notas con folio, inventario, cotizaciones, agenda y citas, cobranza, corte del día, cobros con link de pago, conexión con Mercado Libre y WhatsApp, y apps propias.
- **Dueño:** Omar, en la Ciudad de México. Trabaja también a distancia en todo México.
- **Lema:** "Tú lo imaginas. Yo lo programo."
- **Para quién:** barberías, talleres mecánicos, fondas, tiendas, gimnasios, refaccionarias, reparto, estéticas, consultorios y distribuidoras.
- **Idioma:** todo en **español de México**, con tono directo y cercano. Omar habla informal ("wey", "alv"); contéstale igual de claro y sin rodeos.

### Lo que lo hace diferente (úsalo en copys y anuncios)
1. **Sistemas que ya funcionan, no maquetas.** Hay un gestor real que una refaccionaria usa a diario. En la página se muestra con **otro nombre, otro diseño y datos inventados**.
2. **Conoce el negocio por dentro:** va en persona a ver cómo trabajan.
3. **Conecta con lo que ya se usa en México:** Mercado Libre, WhatsApp y Mercado Pago.
4. **Trato directo con Omar,** con avances cada semana.
5. **Recomendación:** especializarse al inicio, por ejemplo en refaccionarias y talleres.

### Reglas de honestidad (obligatorias)
- **No inventar** clientes, reseñas, cifras ni casos de éxito. Todo dato de ejemplo se marca como "datos de ejemplo" o "datos inventados".
- **Comandero** (el sistema de restaurante) **no tiene cliente real**. Es una demo.
- **No usar datos del negocio real de la refaccionaria** (conector Maya Autopartes) para marketing ni para la página.
- **No prometer** precios ni tiempos de entrega por escrito sin que Omar lo apruebe.
- **Secretos:** nunca pedir ni pegar tokens, llaves ni contraseñas en el chat. Van directo en Vercel (variables de entorno) o en el panel del servicio.

---

## 2. Datos públicos de contacto

| Qué | Valor |
|---|---|
| Página | https://tallerdigitalomar.com |
| WhatsApp de negocio | +52 56 6737 6938 |
| Correo | omar@tallerdigitalomar.com |
| Página de pago | https://tallerdigitalomar.com/pagar |
| Página de "gracias" (Google Ads) | https://tallerdigitalomar.com/gracias |

---

## 3. La página web (código)

- **Repositorio:** `coronelomar131-ui/repo-negocio-`
- **Carpeta del sitio:** `site/` (Next.js). La raíz del repo tiene otra app vieja que **no** es esta página.
- **Rama de trabajo:** `claude/quirky-allen-ytw0lo`. Hay un PR abierto hacia `main`: https://github.com/coronelomar131-ui/repo-negocio-/pull/7 (todavía sin integrar).
- **Stack:**
  - Next.js 16 (App Router, Turbopack), React 19, Tailwind 4 (sin `tailwind.config`; los tokens están en `site/src/app/globals.css`)
  - `motion` (importado como `motion/react`), lucide-react y Radix
- **Datos del negocio en un solo lugar:** `site/src/lib/sitio.ts` (WhatsApp, correo, zona, URL). Si cambia el número o el correo, se cambia ahí y se actualiza toda la página.

### Secciones (en `site/src/app/page.tsx`)
1. **Portada:** "Sistemas para negocios que ya no caben en la libreta." y una orden de trabajo animada.
2. **Giros:** franja negra con el lema y los giros deslizándose.
3. **Antes / Después:** libreta y Excel contra el sistema. Los tachones se dibujan solos.
4. **Trabajos:** dos demos que se pueden usar:
   - Refacciones Orión (refaccionaria; cliente de ejemplo "Transportes Ortega")
   - Comandero (restaurante)
5. **Arma tu sistema:** se elige por giro, se marcan las piezas, hay campo para ideas propias y se arma el mensaje de WhatsApp.
6. **Cómo trabajo:** 4 pasos.
7. **Sobre mí:** falta la foto de Omar.
8. **Preguntas.**
9. **Cierre** y **pie de página.**
10. **Botón flotante** de demo gratis.

### Estilo visual (no romperlo)
- **Colores:** papel `#efe8dc` / `#f3eee6`, hoja `#fbf8f2`, tinta `#1d1b18`, naranja `#d9531e`, verde `#2f7d4f`, acero `#3e4a55`.
- **Fuentes:** Archivo (títulos, condensada), Instrument Sans (texto), JetBrains Mono (etiquetas) y Caveat (letra a mano).
- **Logo:** monograma **TD**. La T lleva marcas de regla y la D es naranja. Está en `site/src/components/Marca.tsx`, `site/src/app/icon.tsx` y `site/src/app/opengraph-image.tsx`.
- **Vidrio líquido solo en dos lugares:** la barra flotante al bajar y el menú del celular. No ponerlo en todo; se ve "de IA".
- **Animaciones:**
  - Entran por fases (clase `.revelar` en `globals.css`).
  - Puntero con contexto en `site/src/components/Puntero.tsx`: aro que sigue al mouse y dice "Pruébalo", "Márcalo", "WhatsApp"; en celular, onda al tocar.
  - Siempre respetan "reducir movimiento".
  - Curva `cubic-bezier(0.23, 1, 0.32, 1)`; nunca `ease-in`.
- **Copys:** directos, sin fórmulas de IA del tipo "No es X, es Y". Omar pidió explícitamente que **no se vea hecho por IA**.

### Pagos (Mercado Pago, Checkout Pro)
- **Archivos:**
  - `site/src/lib/mercadopago.ts`
  - `site/src/app/api/pago/route.ts`
  - `site/src/app/api/mercadopago/aviso/route.ts` (webhook)
  - `site/src/app/pago/resultado/page.tsx`
  - `site/src/components/Pagar.tsx`
- **Montos y conceptos:** de $50 a $200,000. Conceptos: anticipo, avance, mensualidad u otro.
- **API:** usa la de **Preferences**. Está pendiente migrar a la **Orders API** de Mercado Pago.

---

## 4. Infraestructura (sin secretos)

- **Vercel:**
  - **Proyecto:** `tallerdigital`, con raíz `site`.
  - **Variables de entorno:**
    - `NEXT_PUBLIC_SITIO_URL=https://tallerdigitalomar.com`
    - `MP_ACCESS_TOKEN`: está puesta, es sensible y solo vive en Vercel.
    - `MP_WEBHOOK_SECRET`: todavía no está puesta.
  - **Cómo se publica:** se sube el commit a la rama y se crea un deployment de producción desde ese commit.
- **Dominio:** `tallerdigitalomar.com`, comprado en Vercel. `www` redirige al dominio sin www.
- **Correo:** Zoho Mail, con los registros MX, SPF y DKIM en el DNS de Vercel.
  - **Cuentas:** omar@ y brandon@tallerdigitalomar.com.
  - **Ojo:** el plan es "Workplace Professional **Trial**" y vence el **25/12/2026**. Omar dijo que no le importa que le cobren.
- **Meta:**
  - **Portafolio comercial:** "Taller digital by Omar's", con el nombre mal escrito.
  - **Cuenta publicitaria nueva:** está en MXN y sin método de pago.
  - **Cuenta vieja:** tiene **MX$100.03** de saldo. Se mandó la solicitud para agregarla al portafolio, pero sigue pendiente. Se puede gastar ese saldo anunciando la página de Taller Digital desde la cuenta vieja.
- **Google Ads:** la campaña está en proceso. La página /gracias ya existe; falta instalar la etiqueta de Google (ID `AW-…`).
- **Material de marca** (en `marca/`):
  - Logos y sello
  - Portada de Facebook (`portada-facebook.png`, 1640×624 @2x)
  - Videos de anuncio. El bueno es `anuncio-si-lo-imaginas-voz.mp4`: 24.6 s, con voz de ElevenLabs, el WhatsApp nuevo y el dominio.

---

## 5. Brandon (consigue clientes)

- **Correo:** brandon@tallerdigitalomar.com
- **Qué hace:** busca negocios (en Google Maps, Facebook, Instagram y con conocidos), les manda mensajes **personalizados** (nunca masivos) y le pasa a Omar los que se interesan: nombre, negocio, giro, WhatsApp y qué les interesó.
- **Lleva un registro** de cada contacto: fecha, negocio, giro, teléfono y si contestó.
- **No debe:**
  - prometer precios ni tiempos,
  - inventar clientes,
  - insistir más de una vez,
  - pedir pagos (todo pago va por la página con Mercado Pago).
- **Comisión acordada:**
  - **25%** de lo cobrado por cada cliente que cierre (que pague su anticipo).
  - **Hasta 50/50** si el proyecto es bueno; se platica en cada caso.
  - Se le paga cuando el cliente le paga a Omar, en la misma proporción.
- **Mensaje base para prospectos:**
  > "Hola, buen día. Te escribo de parte de Taller Digital. Hacemos sistemas a la medida para negocios como el tuyo: agenda de citas, control de inventario, cobros con link, corte del día. ¿Te gustaría que Omar te platique cómo podría ayudarte? La cotización no cuesta. Te dejo el video para que veas de qué va."
  > (Se manda junto con el video y el link https://tallerdigitalomar.com)

---

## 6. Pendientes (por prioridad)

1. **Probar un pago real de $50** en la página (en incógnito o con otra tarjeta) y confirmar que llega a Mercado Pago.
2. **Foto de Omar** para "Sobre mí".
3. **Aviso de privacidad:** poner el nombre completo y un domicilio para notificaciones (hay un `TODO` en `site/src/app/aviso-de-privacidad/page.tsx`).
4. **Etiqueta de Google Ads** (`AW-…`) en la página, para medir /gracias.
5. **Webhook de Mercado Pago:** configurar `MP_WEBHOOK_SECRET` y la URL `https://tallerdigitalomar.com/api/mercadopago/aviso` en el panel de Mercado Pago.
6. **Primer anuncio en Meta:** objetivo Mensajes → WhatsApp; CDMX y Edomex, de 25 a 55 años; $50 a $150 al día con fecha de fin. Revisar el resumen con Omar antes de publicar.
7. **Usuarios de Insta y Facebook** en el pie de la página.
8. **Reseñas reales** cuando haya clientes. Nunca inventarlas.
9. **Migración a la Orders API** de Mercado Pago (opcional, no urgente).
10. **Integrar el PR #7 a `main`** cuando Omar quiera.
11. **Corregir el nombre del portafolio de Meta** a "Taller Digital by Omar".

---

## 7. Cómo trabajar en este proyecto

- **Antes de subir:** correr `npx tsc --noEmit` y `npm run build` dentro de `site/`.
- **Revisar en celular:** con Playwright a 390 px de ancho, antes de publicar.
- **Commits:** en español; se suben a la rama de trabajo.
- **Ojo con las sesiones:** pueden estar trabajando **dos sesiones de Claude** en la misma rama. Antes de cambiar algo, hacer `git fetch` y traer lo último para no pisar el trabajo de la otra.
- **Nota:** el `CLAUDE.md` del repo describe el flujo de "construir una landing desde cero" con cuestionario. **Ese flujo ya terminó.** Ahora toca mantener y mejorar lo que hay.
