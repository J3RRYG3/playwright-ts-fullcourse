# CLAUDE.md

Guía para Claude Code en este repositorio. **Regla permanente del usuario: actualiza este archivo en cada iteración** — al terminar cualquier cambio, refleja aquí lo que cambió (estructura, convenciones, decisiones, hallazgos) y agrega una entrada al [Registro de cambios](#registro-de-cambios).

## Proyecto

Curso práctico de automatización de pruebas con **Playwright + TypeScript**, orientado a un QA manual que se convierte en SDET. Contiene manuales extensos (Markdown + PDF) y un proyecto Playwright mínimo para practicar.

- Usuario: escribe en español; responde en español latinoamericano.
- Remoto: `github.com/J3RRYG3/playwright-ts-fullcourse` (rama `main`). Haz commit o push solo si el usuario lo pide.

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
└── ts-course/
    ├── typescript-ultimate-course.md   # Manual de TypeScript en inglés (módulos 0–8, 77 ejercicios)
    ├── UltimateTSManual.pdf            # PDF del manual en inglés (335 págs.)
    ├── manual-definitivo-ts.md         # El mismo manual en español latinoamericano (código incluido)
    ├── manual-definitivo-TS.pdf        # PDF en español (353 págs.)
    ├── playwright-ultimate-course.md   # Libro de Playwright en español (7 partes, 21 módulos + apéndice)
    ├── playwright-ultimate-course.pdf  # PDF del libro de Playwright (462 págs.)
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
```

No hay scripts en `package.json`. Instala siempre en local (`npm install -D`); `npm install -g` falla con `EACCES` en esta Mac.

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

Proceso usado (las herramientas viven en el scratchpad temporal de la sesión y **pueden borrarse**; recréalas si faltan):

1. Extraer bloques `ts` de un `.md` a una carpeta (script `check_blocks.py`: empareja `// ruta.ts` en la primera línea y guarda la salida documentada del bloque `bash` siguiente).
2. `npx tsc` con 0 errores; ejecutar cada bloque con `npx tsx` (o `npx playwright test`) y comparar con la salida documentada.
3. PDF: Markdown → HTML con `marked` 15 + `highlight.js` 11 (anclas estilo GitHub, `<details>` abiertos, portada, saltos de página por módulo/parte) → `page.pdf()` del Chromium de Playwright (Letter, `outline: true`, pie con título y número de página).
4. Post-proceso con `pypdf`: restaurar los títulos de marcadores (Chromium elimina el espacio donde un título se corta de línea) y fijar metadatos.

Si cambias un `.md` que tiene PDF, **regenera su PDF**.

## Decisiones del usuario

- IA: solo **Claude Code + `@anthropic-ai/sdk`** (modelo por defecto `claude-opus-5-5`); cero Gemini.
- Ejemplos del libro de Playwright contra **sitios públicos de práctica** (saucedemo, the-internet.herokuapp, demoqa, restful-booker, automationintesting.online, letcode…), no una app local. `books-pwakit.appspot.com` ya no existe.
- Código de IA verificado compilando + con respuestas simuladas (sin llamadas reales a la API).
- `ts-crash-course.md` son apuntes del usuario: no tocar.

## Hallazgos técnicos (no repetir errores)

- **TS 7:** `ts-node` no funciona; `typescript-eslint` solo soporta TS < 6.1 (ESLint no configurado); `tsc archivo.ts` con tsconfig presente da TS5112; `toSorted`/`toReversed` requieren ES2023; `RegExp.escape` requiere lib ES2025; `tsc --locale es` traduce los errores.
- **Node 26:** ejecuta `.ts` nativo (type stripping) pero rechaza `enum`, namespaces y parameter properties; en ESM, `Promise.then` corre antes que `process.nextTick`.
- **Playwright 1.65:** `init-agents --loop=claude` sobrescribe `.mcp.json` (ejecútalo antes de `claude mcp add`); en Allure 3, `issue()`/`tms()` reciben primero la URL; el reporter `blob` vacía su carpeta al iniciar.
- **Scratchpad:** el directorio temporal se limpió una vez entre sesiones; no guardes ahí nada que deba persistir.

## Registro de cambios

- **2026-11-28** — Creado `CLAUDE.md` con estructura, entorno, convenciones, proceso de verificación/PDF, decisiones y hallazgos; agregado al árbol del README.
- **2026-11-28** — Libro de Playwright reescrito por completo (`playwright-ultimate-course.md` + PDF de 462 págs.): 7 partes, 21 módulos, apéndice, 91 ejercicios; Gemini eliminado; IA con Anthropic SDK, Claude Code y `@playwright/mcp`.
- **2026-11-27** — Manual de TypeScript traducido al español (`manual-definitivo-ts.md` + `manual-definitivo-TS.pdf`); correcciones al manual en inglés (` `, TS5097 vs TS2878, mensaje de `__dirname`).
- **2026-11-27** — Manual de TypeScript renombrado a `typescript-ultimate-course.md` ("The Ultimate Course"); materiales movidos a `ts-course/`; README reescrito.
- **2026-11-26** — Manual de TypeScript (módulos 0–8) escrito y verificado; `tsconfig.json` migrado a ES2023 + NodeNext y `package.json` a `"type": "module"`.
