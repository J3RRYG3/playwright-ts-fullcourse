# CLAUDE.md

Guía para Claude Code en este repositorio. **Regla permanente del usuario: actualiza este archivo en cada iteración** — al terminar cualquier cambio, refleja aquí lo que cambió (estructura, convenciones, decisiones, hallazgos) y agrega una entrada al [Registro de cambios](#registro-de-cambios).

## Proyecto

Curso práctico de automatización de pruebas con **Playwright + TypeScript**, orientado a un QA manual que se convierte en SDET. Contiene manuales extensos (Markdown + PDF) y un proyecto Playwright mínimo para practicar.

- Usuario: escribe en español; responde en español latinoamericano.
- Remoto: `github.com/J3RRYG3/playwright-ts-fullcourse` (rama `main`). Haz commit o push solo si el usuario lo pide; cuando pide un commit, va **directo a `main`** (sin rama intermedia) y sin push, salvo que diga otra cosa.

## Estructura

```
playwright-ts-fullcourse/
├── CLAUDE.md                       # Este archivo
├── README.md                       # En inglés: contenido, quick start, setup, comandos, troubleshooting
├── requerimiento.md                # Especificación (en español) del manual de TypeScript
├── package.json                    # "type": "module"; devDeps: @playwright/test, typescript, @types/node
├── tsconfig.json                   # ES2023 + NodeNext, strict, noEmit (ver abajo)
├── playwright.config.ts            # Config generada por npm init playwright (testDir ./tests)
├── tests/example.spec.ts           # Test de ejemplo de Playwright
├── tools/pdf/                      # Generador versionado de los PDF (ver tools/pdf/README.md)
│   ├── books.json                  # Config por libro: entrada, salida, idioma, portada, colores
│   ├── build.mjs                   # Markdown → HTML → guarda de desbordamiento → PDF → marcadores → verificación
│   ├── styles.css                  # Estilos de impresión (colores por libro como variables CSS)
│   ├── fix_outline.py              # Restaura títulos de marcadores
│   ├── verify_pdf.py               # Falla si falta alguna parte/módulo o si no cuadra el número de soluciones
│   └── package.json, package-lock.json, requirements.txt   # Versiones exactas (node_modules/.venv/.build ignorados)
└── ts-course/
    ├── typescript-ultimate-course.md   # Manual de TypeScript en inglés (módulos 0–8, 77 ejercicios)
    ├── UltimateTSManual.pdf            # PDF del manual en inglés (336 págs.)
    ├── manual-definitivo-ts.md         # El mismo manual en español latinoamericano (código incluido)
    ├── manual-definitivo-TS.pdf        # PDF en español (353 págs.)
    ├── playwright-ultimate-course.md   # Libro de Playwright en español (7 partes, 22 módulos —incluye 10.B— + apéndice)
    ├── playwright-ultimate-course.pdf  # PDF del libro de Playwright (545 págs.)
    ├── ts-crash-course.md              # Apuntes cortos del usuario: NO modificar salvo que lo pida
    └── playwright-course.md            # Prompt antiguo (menciona Gemini); no forma parte del curso actual
```

## Entorno verificado

Node.js 26.13.1 · npm 11.20.0 · TypeScript 7.0.2 · @playwright/test 1.65.1 · tsx 4.23.15 · Claude Code 2.1.119 · macOS.
Paquetes usados en el libro de Playwright (verificados en un laboratorio temporal, no instalados en el repo): @anthropic-ai/sdk 1.14.0, zod 4.6.7, @cucumber/cucumber 13.3.0, allure-playwright 3.15.0, @axe-core/playwright 4.14.1, @faker-js/faker 10.6.0, exceljs 4.4.0, winston 3.19.0, @playwright/mcp 0.0.86, dotenv 18.0.10, csv-parse 7.0.3.

## Comandos

```bash
npx tsc                       # Revisa tipos (noEmit: nunca genera .js)
npx tsx <archivo>.ts          # Ejecuta TS con toda la sintaxis (enum, parameter properties, decoradores)
node <archivo>.ts             # Ejecución nativa: solo sintaxis borrable (sin enum/namespace/parameter properties)
npx playwright test           # Tests de Playwright
npx playwright test --list    # Lista tests sin ejecutarlos (verificación rápida de config)
npm run pdf:playwright        # Regenera el PDF del libro de Playwright (también pdf:ts-en, pdf:ts-es, pdf:all)
```

Los únicos scripts de `package.json` son los `pdf:*`. Instala siempre en local (`npm install -D`); `npm install -g` falla con `EACCES` en esta Mac.

## Configuración clave

- `tsconfig.json`: `target`/`lib` ES2023 (+ DOM para `page.evaluate`), `module`/`moduleResolution` NodeNext, `strict`, `noImplicitAny`, `types: ["node"]`, `noEmit`, `allowImportingTsExtensions`, `skipLibCheck`; `include`: `src/**/*`, `tests/**/*`, `playwright.config.ts`.
- Imports relativos con extensión `.ts` (requisito de NodeNext + ESM).
- No uses `npx tsc --init`: en TS 7 genera `verbatimModuleSyntax`, `exactOptionalPropertyTypes` y `types: []`, que rompen el proyecto.

## Convenciones de los manuales

- **Idioma:** prosa del manual de TS en inglés (y su traducción al español); libro de Playwright en español latinoamericano ("tú", títulos en sentence case). README en inglés.
- **Pedagogía:** cada concepto con *Concepto* / *Bajo el capó* / ejemplo mínimo / *Caso de uso para SDET*. Notas como `> **Note:**` / `> **Nota:**`.
- **Código:** bloques autocontenidos; la primera línea es un comentario con la ruta del archivo (`// src/module-2/x.ts`, `// tests/modulo-04/x.spec.ts`). Errores didácticos marcados con `// @ts-expect-error`. Libro de Playwright: identificadores en inglés, comentarios en español, comillas simples. Manual en español: identificadores también en español.
- **Ejercicios:** al final de cada módulo, solución dentro de `<details><summary>Solution|Solución</summary>…</details>`, con `assert` o criterios explícitos.
- **Salidas reales:** toda salida, error o número citado debe venir de ejecutarlo de verdad (errores del compilador en español con `npx tsc --locale es`; los de Node.js solo existen en inglés). Nunca inventar salidas, versiones ni tiempos.
- **Anclas:** los índices usan slugs estilo GitHub (minúsculas, sin puntuación, acentos conservados, espacios → `-`).

## Verificación y generación de PDF

**Verificación del código** (el extractor no está versionado; vive en el scratchpad y ya se borró tres veces: recréalo si falta):

1. Extraer bloques `ts` de un `.md` a una carpeta (script `check_blocks.py`: empareja `// ruta.ts` en la primera línea y guarda la salida documentada del bloque `bash` siguiente).
2. `npx tsc` con 0 errores; ejecutar cada bloque con `npx tsx` (o `npx playwright test`) y comparar con la salida documentada. Los laboratorios de verificación (con los paquetes del libro) se crean en el scratchpad.

**PDF:** usa siempre el generador versionado `tools/pdf/` (`npm run pdf:*`; instalación en `tools/pdf/README.md`). Hace Markdown → HTML (`marked` 15.0.12 + `highlight.js` 11.12.0) → guarda de desbordamiento (falla si un elemento es más ancho que la hoja) → `page.pdf()` del Chromium de Playwright → `fix_outline.py` (marcadores) → `verify_pdf.py` (falla si falta una parte o módulo, o si el número de soluciones del PDF no coincide con los `<summary>` del Markdown: 97 en Playwright, 77 en cada manual de TS). Los tres PDF se generan en ~35 s; el libro de Playwright (545 págs.) no tiene problemas de memoria ni de timeout.

Si cambias un `.md` que tiene PDF, **regenera su PDF**.

## Decisiones del usuario

- IA: solo **Claude Code + `@anthropic-ai/sdk`** (modelo por defecto `claude-opus-5-5`); cero Gemini.
- Ejemplos del libro de Playwright contra **sitios públicos de práctica** (saucedemo, the-internet.herokuapp, demoqa, restful-booker, automationintesting.online, letcode…), no una app local. `books-pwakit.appspot.com` ya no existe.
- Código de IA verificado compilando + con respuestas simuladas (sin llamadas reales a la API).
- `ts-crash-course.md` son apuntes del usuario: no tocar.

## Hallazgos técnicos (no repetir errores)

- **TS 7:** `ts-node` no funciona; `typescript-eslint` solo soporta TS < 6.1 (ESLint no configurado); `tsc archivo.ts` con tsconfig presente da TS5112; `toSorted`/`toReversed` requieren ES2023; `RegExp.escape` requiere lib ES2025; `tsc --locale es` traduce los errores.
- **Node 26:** ejecuta `.ts` nativo (type stripping) pero rechaza `enum`, namespaces y parameter properties; en ESM, `Promise.then` corre antes que `process.nextTick`.
- **Playwright 1.65:** `init-agents --loop=claude` sobrescribe `.mcp.json` (ejecútalo antes de `claude mcp add`); en Allure 3, `issue()`/`tms()` reciben primero la URL; el reporter `blob` vacía su carpeta al iniciar; `mergeTests` con nombres de fixture repetidos usa la del último argumento; `test.info()` fuera de un test lanza error; las opciones de un reporter pueden contener funciones (se crean en el mismo proceso que la config).
- **PDF encogido en silencio:** si un elemento del HTML es más ancho que la hoja (una tabla con selectores largos sin espacios, un bloque con espacios de alineación), Chromium escala TODO el documento para que quepa: texto más chico y menos páginas, sin error. `build.mjs` ahora falla en ese caso (guarda de desbordamiento) y `styles.css` usa `overflow-wrap: anywhere` y `white-space: break-spaces`. El PDF de 475 págs. ya estaba ligeramente encogido por un bloque Gherkin del Módulo 14.
- **ESLint con TS 7:** `@typescript-eslint/parser` falla con `Error: typescript-eslint does not support TS 7.0.`; para reglas sintácticas (`no-restricted-syntax`) funciona `@babel/eslint-parser` + `@babel/preset-typescript` (verificado con ESLint 10.16.0).
- **Sitios del Módulo 13 (staff):** los encabezados de demoqa Web Tables ya NO ordenan (su tabla ahora es un `<table>` semántico con búsqueda y paginación); para ordenar se usa la demo de DataTables (`datatables.net/examples/basic_init/zero_configuration.html`, 57 filas, `aria-sort`, ciclo ascendente → descendente → sin orden, redibujado asíncrono, encabezados repetidos en `<tfoot>`, paginación con enlaces). El menú de Sauce Demo vive dentro de `primary-header` pero con `aria-hidden` durante su animación, y sus opciones son botones (hay una nueva: "Dynamic Catalog"); el carrito está en `localStorage` (`cart-contents`).
- **Módulo 10.B (verificado 2026-11-30):** `@playwright/experimental-ct-react` va atrasado: última versión 1.62.1 (jul-2026) y exige `playwright` exactamente 1.62.1 → vive en un subproyecto `component-tests/` con su propio `package.json`, navegadores y `tsconfig` (`jsx: react-jsx`, `moduleResolution: Bundler`); TS 7 exige `declare module '*.css'` (TS2882). `page.routeWebSocket()` funciona sin backend; `echo.websocket.org` sirve para frames reales (saluda primero con texto plano); `ws.postman-echo.com` y `sse.dev` ya no existen; SSE real: `stream.wikimedia.org/v2/stream/recentchange`. La demo de Service Worker de Chrome usa `skipWaiting()` + `clients.claim()` (esperar el control con `waitForFunction`, no suponerlo); las respuestas del SW no pasan por `page.route()`. mTLS: `client.badssl.com` funciona con el PEM de badssl (passphrase `badssl.com`), pero su `.p12` (RC2-40 + 3DES) lo rechaza Node (`Unsupported TLS certificate`); sin certificado Chromium da `ERR_CONNECTION_RESET` (curl da 400); badssl es inestable bajo automatización (tag `@external` + reintentos solo en ese archivo; en CI usar servidor mTLS local, 30/30). `grep`/`grepInvert` comparan contra "proyecto archivo describe título @tags", no contra el título solo. El primer parámetro de un test debe ser desestructuración (`({}, testInfo)`).
- **Scratchpad:** el directorio temporal se limpió dos veces entre sesiones (también se perdieron las herramientas de PDF); no guardes ahí nada que deba persistir.
- **Libro de Playwright completo:** `playwright-ultimate-course.md` tiene ~22 700 líneas con los módulos 1–21, el 10.B y el apéndice, y su PDF tiene las 7 partes (verificado con `verify_pdf.py`, pdfium y `mdls`). En `~/Desktop/playwright-ultimate-course.pdf` hay una copia del **manual antiguo** (90 págs., 28-nov 08:09): no es el PDF del repo.
- **"PDF truncado" = visor del chat:** el usuario revisa los PDF en un entorno de previsualización que deja de leer alrededor de la página 200 por límite de búfer. Los archivos están completos (Playwright 545, TS inglés 336, TS español 353). Ante un nuevo reporte de truncamiento, corre `verify_pdf.py` antes de tocar el generador o reescribir contenido. El Markdown en inglés se llama `typescript-ultimate-course.md` (no existe `UltimateTSManual.md`; ese es solo el nombre del PDF). Si alguien dice que está truncado, verifica primero con `grep -n "^## Módulo" ts-course/playwright-ultimate-course.md`: las vistas previas de GitHub o del IDE pueden cortar archivos grandes.

## Registro de cambios

- **2026-11-30** — Commit directo en `main` (a pedido del usuario) de los cambios pendientes: ampliación del Módulo 13 (13.8–13.13), Módulo 10.B, guarda de desbordamiento de `tools/pdf/` y los tres PDF regenerados. Sin push.
- **2026-11-30** — Nuevo **Módulo 10.B** en el libro de Playwright (Parte III, entre los módulos 10 y 11): WebSockets (handshake 101 por CDP, frames, `routeWebSocket` sin backend, reconexión con código 1012, proxy con `connectToServer`), SSE (stream real de Wikimedia y chat de IA simulado), component testing con `@playwright/experimental-ct-react` 1.62.1 en subproyecto `component-tests/` (3 navegadores, callbacks, `update()`, `toHaveScreenshot`), Service Workers (ciclo de vida, `fromServiceWorker`, `serviceWorkers: 'block'`, PWA local con IndexedDB y aislamiento), mTLS (`clientCertificates` con badssl y con CA local generada con openssl, modernización de `.p12` heredados, config desde entorno + workflow con secretos Base64) y gobernanza (flaky rate, MTTR, Test SLA, cuarentena automática por `quarantine.json` + proyectos `blocking`/`quarantine`). 5 ejercicios nuevos (97 soluciones). Todo verificado desde el código del libro: 19/19 tests + `@external` estables con reintentos, component tests 15/15. Índice del libro, `books.json` (22 módulos · 97 ejercicios) y README actualizados; PDF regenerado (545 págs., 30/30 partes y módulos, 97/97 soluciones).
- **2026-11-29** — Módulo 13 del libro de Playwright ampliado con las secciones 13.8–13.13 (arquitectura de Page Objects de nivel Staff, código en `pom/`): SRP y Component Object Model (`BaseComponent`, `HeaderNavComponent`, `DataTableComponent` con búsqueda/orden/paginación por postcondiciones, `ModalComponent`/`RegistrationFormModal`), navegación como máquina de estados (`loadedMarker`, `transitionTo`, `attempt()` con unión discriminada y `locator.or()`), Strategy (`UiAuthStrategy`, `StorageStateAuthStrategy` con cookies + localStorage, resolver por tag `@auth-ui` o `AUTH_STRATEGY`), `PageFactory` con `PAGE_REGISTRY` + `satisfies` y caché perezosa, fixtures `base.extend<AppPages>` con el orden real de fixtures (reporter propio) y reglas de calidad con ESLint. Ejercicio 5 nuevo (92 soluciones en total). Todo verificado: módulo 13 completo compila (59 archivos), 14 tests nuevos + 24 originales pasan, 60/60 con `--repeat-each=5`. `tools/pdf/`: guarda de desbordamiento y CSS para tokens largos; PDF regenerado (508 págs.).
- **2026-11-29** — Diagnosticado el reporte de truncamiento de los manuales de TS (págs. 202/353 y 216/335): ambos Markdown y PDF están completos (módulos 0–8, 77 soluciones); el corte era del visor del chat. `verify_pdf.py` ahora también cuenta las soluciones y exige que coincidan con el Markdown. Los tres PDF regenerados con `npm run pdf:all` y verificados. Commit `675bd99` en la rama `verificacion-soluciones-pdf`, integrado a `main` por fast-forward a pedido del usuario (sin push).
- **2026-11-29** — Creado `tools/pdf/` (generador versionado para los tres manuales, con `books.json`, `styles.css`, `verify_pdf.py`, dependencias fijadas y README) y scripts `npm run pdf:*`; `.gitignore` ignora `tools/pdf/node_modules`, `.venv` y `.build`. Regenerados los tres PDF (475, 335 y 353 págs.), todos verificados con todas sus partes y módulos. Diagnóstico del "PDF truncado": no hay truncamiento; la copia del Escritorio es el manual antiguo de 90 págs. README: agregados el libro de Playwright (tabla y árbol), `tools/pdf/` y la sección "PDF manuals".
- **2026-11-29** — Libro de Playwright ampliado (el usuario eligió "agregar lo que falta", sin reescribir): 12.8 formatos de log ECS/ELK, Datadog y consola coloreada; 13.5 `withIsolatedPage` y `timedStep`; 13.6 `mergeTests`; 14.2 nota de por qué no `ts-node` (TS 7) y 14.7 reporte consolidado con `multiple-cucumber-html-reporter` 4.7.0 (su `customData` es plano: la forma `{ title, data }` no se muestra); 18.6 clase `AiTriageReporter` (etiquetas PRODUCT_BUG/TEST_BUG/FLAKY/ENVIRONMENT, cliente inyectable) y `triage.ts` exporta `TRIAGE_SYSTEM_PROMPT`; 21.1 calificación ponderada 30/25/20/15/10 con mínimo de 60 por dimensión. Todo verificado (tsc 0 errores, tests reales). PDF regenerado: 475 págs. Antes se confirmó que el libro NO estaba truncado. "ShopFlow Enterprise" no se adoptó: ningún sitio público tiene tienda + API + iframe de pago.
- **2026-11-28** — Creado `CLAUDE.md` con estructura, entorno, convenciones, proceso de verificación/PDF, decisiones y hallazgos; agregado al árbol del README.
- **2026-11-28** — Libro de Playwright reescrito por completo (`playwright-ultimate-course.md` + PDF de 462 págs.): 7 partes, 21 módulos, apéndice, 91 ejercicios; Gemini eliminado; IA con Anthropic SDK, Claude Code y `@playwright/mcp`.
- **2026-11-27** — Manual de TypeScript traducido al español (`manual-definitivo-ts.md` + `manual-definitivo-TS.pdf`); correcciones al manual en inglés (` `, TS5097 vs TS2878, mensaje de `__dirname`).
- **2026-11-27** — Manual de TypeScript renombrado a `typescript-ultimate-course.md` ("The Ultimate Course"); materiales movidos a `ts-course/`; README reescrito.
- **2026-11-26** — Manual de TypeScript (módulos 0–8) escrito y verificado; `tsconfig.json` migrado a ES2023 + NodeNext y `package.json` a `"type": "module"`.
