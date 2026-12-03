# Feature: Contratación + Patrocinio, remoción de Maternidad

Objective: unify the two dossier documents into the site as two new sections (Contratación, Patrocinio), remove the Maternidad section, and keep the site artistically scoped.
Branch: `feat/contratacion-patrocinio` (from `main` at `b7cdffe`)
Delivery strategy: `ask-on-risk`
Test runner: none configured. Verification is `npm run build` plus structural checks (grep for orphan references, dev server render).

## Specs

- **S1** — The Maternidad section is fully removed: no menu item, no render, no imports, no orphaned styles. Section order becomes Hero, Bio, Música, Covers, Formatos, Contratación, Patrocinio, Libro, Cita, Galería, Contacto.
- **S2** — New "Contratación" section placed immediately after "Formatos", anchor `#contratacion`, with: where Antónica can perform; the live experience; value for the event; contracting conditions; a technical rider summary; and a `Solicitar rider completo` button pointing to `https://wa.me/5493704619259`.
- **S3** — New "Patrocinio" section placed immediately after "Contratación", anchor `#patrocinio`, with: where the contribution goes; the Bronce, Plata, Oro and Alianza puntual plans; the 6-month initial commitment; the statement `Los planes no incluyen la contratación de un show.`; the sponsor invitation (meeting + rehearsal); and a WhatsApp CTA.
- **S4** — `Contratación` and `Patrocinio` appear in both the desktop menu and the mobile menu. `Contacto` gains a TikTok link. Every new WhatsApp button uses `https://wa.me/5493704619259`.
- **S5** — Prices are displayed. Contratación: option 01 `$800.000 — $1.000.000` (event provides sound); option 02 `$1.000.000 — $2.000.000` (Antónica's own sound). Patrocinio: Bronce `$200.000`, Plata `$300.000`, Oro `$500.000`, ARS per month; Alianza puntual has no fixed amount.
- **S6** — No repetition of existing content. The show durations and both show formats stay only in "Formatos de show"; Contratación links to `#formatos` instead of restating them. The Géminis description stays only in "Mi música"; the cover repertoire only in "Covers"; the biography only in "Sobre mí". The audiovisual staging is conditional on the event providing those resources: `siempre que el evento contemple estos recursos`.
- **S7** — New copy is first person singular in Rioplatense Spanish, matching the voice of "Sobre mí". Member names are published in the rider summary (user approved).
- **S8** — Visual style is unchanged: same tokens, fonts, spacing, animations and existing components. New sections reuse `.section-head`, `.formato-card`, `.formato-list`, `.formato-subhead`, `.listen-btn` and `.eyebrow`. Responsive and accessible: semantic headings, list markup, visible `:focus-visible` outlines, no color-only meaning.
- **S9** — The `Contacto` mail link is NOT added: the existing form already delivers messages to the artist's mailbox. TikTok is added.
- **S10** — Unused assets are reported, not deleted.

## Tasks

| ID | Specs | Route | Status | Evidence |
| --- | --- | --- | --- | --- |
| T1 | S1, S10 | inline | done | `93e19c8` — build ok, grep clean |
| T2 | S2, S5, S6, S7, S8 | inline | done | `82ca73d` — build ok |
| T3 | S3, S5, S6, S7, S8 | inline | done | `0a6a565` — build ok |
| T4 | S4, S9 | inline | done | `0bb2b46` — build ok, anchors resolve |

## Log

### L1 — User request (verbatim)

> Contexto: este repo es la web de Antónica (antonicamusica.com), el proyecto solista de Antonella Nicastro (Formosa, Argentina). Hoy el menú tiene: Sobre mí, Maternidad, Mi música, Covers, Formatos, Mi libro, Galería, Contacto.
>
> Objetivo: unificar en la web la información de dos dossiers, que están en docs/dossier-contratacion.md y docs/dossier-patrocinio.md, y dejar la web solo con la parte artística.
>
> ANTES DE TOCAR NADA:
> 1. Explorá el proyecto: stack, estructura de componentes, rutas, estilos, cómo se arma el menú y de dónde sale el contenido de cada sección.
> 2. Leé el contenido actual de Sobre mí, Mi música, Covers, Formatos, Mi libro, Galería y Contacto.
> 3. Leé los dos dossiers.
> 4. Mostrame un plan breve con: qué secciones vas a crear, qué archivos vas a modificar y qué información de los dossiers ya existe en la web y por lo tanto NO vas a repetir. Esperá mi confirmación antes de editar.
>
> CAMBIOS A HACER:
>
> A) Eliminar la sección "Maternidad":
> - Sacala del menú, de las rutas y del render.
> - Quitá los imports, estilos y referencias que queden huérfanos.
> - No borres imágenes ni contenido de otras secciones. Avisame qué archivos dejaste sin uso.
>
> B) Crear la sección "Contratación" (después de Formatos) con la info del dossier de contratación que NO esté ya en la web:
> - Dónde puede funcionar Antónica (bares y pubs, festivales, eventos privados y empresariales, teatros, centros culturales).
> - La experiencia en vivo: puesta audiovisual, pantalla con logo, visuales, iluminación, vestuario, humo y escenografía "siempre que el evento contemple estos recursos"; duración 45 a 60 minutos, ampliable o en dos sets; público de 18 a 80 años.
> - Valor para el evento: acciones de difusión (publicaciones, historias y reels, flyer colaborativo, videos de invitación, entrevistas, registro audiovisual).
> - Condiciones: valores orientativos, fuera de la provincia con presupuesto personalizado, reserva con el 50% del total, no reembolsable ante suspensión o cancelación. [PRECIOS: mostrar / solo "consultar" — completar]
> - Resumen del rider técnico (formación, espacio y producción, canales y monitoreo) con un botón "Solicitar rider completo" por WhatsApp.
>
> C) Crear la sección "Patrocinio" (después de Contratación) con la info del dossier de patrocinio:
> - Adónde va el aporte: shows y movilidad, producción audiovisual, equipamiento e instrumentos, marketing y merchandising.
> - Planes Bronce, Plata, Oro y Alianza puntual, con compromiso inicial de 6 meses y los beneficios de cada uno. Aclarar que los planes no incluyen la contratación de un show. [MONTOS: mostrar / ocultar — completar]
> - Invitación a patrocinadores: reunión para definir acciones e invitación a un ensayo de la banda.
> - CTA por WhatsApp.
>
> D) Integración:
> - Agregá "Contratación" y "Patrocinio" al menú y a la navegación móvil, con scroll o rutas según cómo esté hecho hoy.
> - Si el Contacto actual no incluye mail, WhatsApp, Instagram, TikTok y YouTube, completalo sin duplicar.
> - Usá el WhatsApp con formato https://wa.me/5493704619259 en todos los botones.
>
> REGLAS:- La sección "Formatos de show" ya existe con dos formatos (Acústico y Banda Completa, 45 min a 1 hora ajustable). No crees formatos nuevos ni repitas la duración. Si hace falta mencionarlos en Contratación, linkeá a #formatos.
> - El texto nuevo debe estar en primera persona singular, con la voz de Antonella, igual que Sobre mí y Mi música. Adaptá los textos de los dossiers, no los copies tal cual.Si el Contacto ya tiene mail, WhatsApp y redes, el bloque de contacto de los dossiers no hace falta
> - NO repitas información que ya está en la web. Si algo ya está en Formatos, Mi música, Sobre mí o Galería, referenciá esa sección con un link interno en lugar de copiarlo.
> - Mantené exactamente el estilo visual actual (tipografías, colores, espaciados, animaciones y componentes existentes). Reutilizá componentes antes de crear nuevos.
> - Responsive y accesible (textos alt en imágenes, buen contraste, navegación con teclado).
> - Textos en español rioplatense, tono acorde al resto de la web.
> - No inventes datos: si falta algo, dejalo marcado con un TODO y avisame.
> - Trabajá por pasos: primero eliminar Maternidad, después Contratación, después Patrocinio. Al terminar cada paso, corré el build y mostrame un resumen de los archivos modificados.
> - No toques dependencias ni configuración de deploy.

### L2 — Clarifications (user)

- 4.1 (duration): approved — mention only the extension / two-set capability and link to `#formatos`, do not restate "45–60 min".
- 4.2 (musician names): approved — publish names in the rider summary.
- 4.3 (WhatsApp): approved — the existing number is already correct.
- Prices/montos: **show them**; they will be adjusted later.
- Do NOT add the mail link: the contact form already delivers to the artist's mailbox. TikTok still gets added.

### L3 — Exploration findings

- No router. Single page, anchor navigation, `scroll-behavior:smooth` in `src/index.css:20`.
- `src/components/Nav.jsx:3-13` — one `links` array feeds both desktop and mobile menus.
- Content is hardcoded per component except Galería (Supabase), Libro and Contacto (Supabase + EmailJS).
- Existing reusable classes: `.eyebrow`, `.section-head`, `.formato-card`, `.formato-list`, `.formato-subhead`, `.badge-soon`, `.formato-duracion`, `.listen-btn`, `.form-success`.
- Already on the site, so not repeated: biography (Bio), Géminis description (Musica), cover repertoire (Covers), formats and duration (Formatos), rehearsals/videoclips (Galeria), WhatsApp/Instagram/YouTube (Contacto).
- Test-first exception: no test runner exists in `package.json`; verification is `npm run build` plus grep-based structural checks.

### L4 — Verification

- `npm run build` run after each step: green (vite 4.5.3, 152 → 155 modules, no warnings beyond npm update notice).
- `grep -ri maternidad src/ index.html`: no references remain.
- Every `href` in `Nav.jsx` resolves to an existing `id` in `src/components/*.jsx`.
- WhatsApp links in `Contratacion.jsx`, `Patrocinio.jsx` and `Contacto.jsx` all use `https://wa.me/5493704619259`.
- No dependency or deploy config touched (`package.json`, `vite.config.js` unchanged).
- Visual check not performed in a real browser: no Chromium or Firefox binary is available in this environment (puppeteer cache empty, no system browser). Verification is structural plus production build.
- Unused assets left in place (reported, not deleted): `public/images/maternidad1.jpg`, `maternidad2.jpg`, `maternidad3.jpg`.
