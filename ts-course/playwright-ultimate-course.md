# 🎭 Playwright Ultimate Course

> **Arquitectura y Automatización Corporativa con Playwright, TypeScript & Agentes de IA**
> *Guía Integral de Ingeniería de Calidad*

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat&logo=githubactions&logoColor=white)
![MCP](https://img.shields.io/badge/MCP-Agents-8A2BE2?style=flat)
![Gemini](https://img.shields.io/badge/Gemini-AI-4285F4?style=flat&logo=google&logoColor=white)

---

## 📖 Cómo usar este curso

| Elemento | Descripción |
|---|---|
| **Audiencia** | QA Engineers, SDETs y desarrolladores con bases de TypeScript que quieren dominar Playwright a nivel corporativo. |
| **Prerrequisitos** | Node.js 20+ (LTS), Git, VS Code, conocimientos básicos de TypeScript (ver `ts-crash.md`). |
| **Enfoque** | Cada módulo combina teoría del *runtime* de Playwright, código TypeScript estricto listo para producción y ejercicios. |
| **Convención** | Todo el código asume `strict: true` y **cero `any`**. Los comentarios explican el *por qué*, no el *qué*. |

> [!TIP]
> Sigue los módulos en orden: a partir del Módulo 11 se construye un framework completo que reutiliza todo lo anterior.

### 🗂️ Estructura final del framework que construiremos

```text
playwright-ultimate/
├── .github/
│   └── workflows/
│       └── playwright.yml          # CI con sharding (Módulo 14)
├── .auth/                          # storageState generado (gitignored)
├── src/
│   ├── core/                       # Infraestructura: NO conoce la app bajo prueba
│   │   ├── config/env.ts           # Variables de entorno tipadas
│   │   ├── logger/logger.ts        # Logger estructurado (Winston)
│   │   ├── api/BaseApiClient.ts    # Cliente HTTP genérico
│   │   └── ai/GeminiClient.ts      # Integración GenAI (Módulo 15)
│   ├── pages/                      # Page Objects (conocen la app)
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   └── InventoryPage.ts
│   ├── api/                        # Clientes de dominio (BookingClient...)
│   ├── fixtures/test.ts            # test.extend con fixtures tipados
│   ├── data/                       # JSON, CSV, XLSX
│   └── utils/                      # Helpers puros (csv, excel, fechas)
├── tests/
│   ├── auth.setup.ts               # Login global (Módulo 7)
│   ├── ui/
│   ├── api/
│   └── visual/
├── features/                       # BDD Cucumber (Módulo 12)
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

---

## 📑 Tabla de Contenidos

| # | Módulo | Tema principal |
|---|---|---|
| 1 | [Fundamentos, Instalación y Configuración](#módulo-1-fundamentos-instalación-y-configuración-del-ecosistema) | Setup, `playwright.config.ts`, CLI |
| 2 | [Localizadores y Web-First Assertions](#módulo-2-localizadores-selectores-y-web-first-assertions) | Locators, CSS/XPath, Shadow DOM, auto-waiting |
| 3 | [Componentes UI y WebTables](#módulo-3-manipulación-avanzada-de-componentes-ui-y-webtables) | Checkbox, dropdowns, calendarios, tablas |
| 4 | [Gestos, Diálogos y Ventanas](#módulo-4-gestos-complejos-del-usuario-diálogos-y-ventanas) | Hover, drag & drop, iframes, popups |
| 5 | [Archivos, Screenshots y Auth HTTP](#módulo-5-archivos-red-screenshots-y-autenticación-http) | Upload/download, video, basic auth |
| 6 | [Observabilidad y Debugging](#módulo-6-observabilidad-debugging-y-herramientas-nativas) | Inspector, Codegen, Trace Viewer |
| 7 | [Estado y Autenticación Avanzada](#módulo-7-gestión-de-estado-storage-y-autenticación-avanzada) | Storage, `storageState`, setup projects |
| 8 | [API Testing y Mocking](#módulo-8-pruebas-de-api-intercepción-de-red-y-mocking) | `APIRequestContext`, `page.route()`, HAR |
| 9 | [Visual Testing](#módulo-9-visual-testing--aserciones-visuales) | `toHaveScreenshot()`, ARIA snapshots, accesibilidad |
| 10 | [Datos, Utilidades y Logging](#módulo-10-manejo-de-datos-utilidades-externas-y-logging) | JSON, CSV, Excel, Winston |
| 11 | [Arquitectura y Patrones](#módulo-11-arquitectura-de-software-patrones-de-diseño-y-fixtures) | POM, Strategy, Factory, fixtures |
| 12 | [BDD con Cucumber](#módulo-12-bdd-con-cucumber-y-playwright) | Gherkin, CustomWorld, hooks |
| 13 | [Reportes y Allure](#módulo-13-reportes-avanzados-y-allure-reporting) | Reporters nativos, Allure |
| 14 | [CI/CD con GitHub Actions](#módulo-14-devops-cicd-e-integración-con-github-actions) | Sharding, caché, artefactos |
| 15 | [GenAI y Gemini](#módulo-15-inteligencia-artificial-generativa-genai-y-gemini-ai) | Self-healing, triage de fallos |
| 16 | [MCP y Agentes de Testing](#módulo-16-model-context-protocol-mcp-y-agentes-de-testing) | Playwright MCP, Test Agents |
| 17 | [Sitios de Práctica y Proyecto E2E](#módulo-17-sitios-web-de-práctica-y-proyecto-e2e-de-referencia) | E-commerce completo |
| 18 | [Assignments de Certificación](#módulo-18-assignments-de-certificación) | 5 retos avanzados |
| — | [Apéndice: Cheat Sheet](#apéndice-cheat-sheet-de-playwright) | Referencia rápida |

---

## Módulo 1: Fundamentos, Instalación y Configuración del Ecosistema

### 1.1 ¿Por qué Playwright? El modelo de ejecución

Playwright no usa WebDriver. Se comunica con los navegadores a través de **protocolos nativos** (CDP para Chromium, protocolos parcheados para Firefox y WebKit) mediante una conexión WebSocket persistente. Esto explica su velocidad y su capacidad de *auto-waiting*.

```text
┌──────────────────────┐   WebSocket    ┌──────────────────────────────┐
│  Test Runner (Node)  │ ◄────────────► │  Browser Server (Playwright) │
│  @playwright/test    │   (protocolo)  │  Chromium / Firefox / WebKit │
└─────────┬────────────┘                └──────────────┬───────────────┘
          │ workers (procesos)                         │
          ▼                                            ▼
   Worker 1 ─ Browser ─┬─ BrowserContext A (aislado: cookies, storage)
                       │      └─ Page 1, Page 2 ...
                       └─ BrowserContext B (otro test, aislado)
```

Conceptos clave del runtime:

| Concepto | Qué es | Por qué importa |
|---|---|---|
| **Worker** | Proceso de Node.js del sistema operativo. | El paralelismo real es entre workers. Cada worker tiene su propio navegador. |
| **Browser** | Instancia del navegador. | Costosa de crear; se reutiliza dentro del worker. |
| **BrowserContext** | "Perfil incógnito" ligero. | Cada test recibe uno nuevo → **aislamiento total** sin coste de relanzar el navegador. |
| **Page** | Una pestaña dentro de un contexto. | El objeto con el que interactúas en el 90 % de los casos. |

### 1.2 Instalación desde cero

```bash
# 1. Crear el proyecto (asistente interactivo)
mkdir playwright-ultimate && cd playwright-ultimate
npm init playwright@latest
# Respuestas recomendadas:
#   ✔ TypeScript
#   ✔ Carpeta de tests: tests
#   ✔ Añadir workflow de GitHub Actions: true
#   ✔ Instalar navegadores: true

# 2. Dependencias adicionales que usaremos durante el curso
npm i -D dotenv zod @faker-js/faker winston csv-parse exceljs allure-playwright allure-js-commons @axe-core/playwright

# 3. Instalar navegadores + dependencias del SO (Linux/CI)
npx playwright install --with-deps

# Solo un navegador (útil para acelerar CI)
npx playwright install chromium --with-deps
```

> [!NOTE]
> En **Docker** usa la imagen oficial, que ya incluye navegadores y librerías del sistema:
> `mcr.microsoft.com/playwright:v1.xx.x-noble` (usa la misma versión que `@playwright/test` en tu `package.json`).

```dockerfile
# Dockerfile — la versión de la imagen DEBE coincidir con la de @playwright/test
FROM mcr.microsoft.com/playwright:v1.56.0-noble
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["npx", "playwright", "test"]
```

### 1.3 Anatomía del proyecto

#### `package.json`

```json
{
  "name": "playwright-ultimate",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "test": "playwright test",
    "test:smoke": "playwright test --grep @smoke",
    "test:headed": "playwright test --headed",
    "test:debug": "playwright test --debug",
    "test:ui": "playwright test --ui",
    "report": "playwright show-report",
    "codegen": "playwright codegen",
    "typecheck": "tsc --noEmit"
  },
  "devDependencies": {
    "@playwright/test": "^1.56.0",
    "@types/node": "^22.0.0",
    "dotenv": "^16.4.0",
    "typescript": "^5.6.0"
  }
}
```

> [!TIP]
> Playwright transpila TypeScript al vuelo, pero **no verifica tipos**. Añade `npm run typecheck` a tu pipeline para que un error de tipos rompa el build.

#### `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "strict": true,                       // Obligatorio en este curso
    "noImplicitAny": true,
    "noUncheckedIndexedAccess": true,     // arr[i] es T | undefined → menos crashes
    "esModuleInterop": true,
    "resolveJsonModule": true,            // import data from './users.json'
    "skipLibCheck": true,
    "baseUrl": ".",
    "paths": {
      "@core/*": ["src/core/*"],
      "@pages/*": ["src/pages/*"],
      "@fixtures/*": ["src/fixtures/*"],
      "@data/*": ["src/data/*"]
    }
  },
  "include": ["src/**/*.ts", "tests/**/*.ts", "features/**/*.ts", "playwright.config.ts"]
}
```

> Playwright respeta los `paths` de `tsconfig.json`, así que puedes importar `@pages/LoginPage` directamente en los tests.

#### `.gitignore`

```gitignore
node_modules/
/test-results/
/playwright-report/
/blob-report/
/playwright/.cache/
/allure-results/
/allure-report/
.auth/
.env*
!.env.example
```

### 1.4 Configuración avanzada: `playwright.config.ts`

```ts
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'node:path';

// Carga .env.qa, .env.staging, etc. según la variable ENV (por defecto: qa).
// Se ejecuta ANTES de definir la config, así process.env ya está poblado.
dotenv.config({ path: path.resolve(__dirname, `.env.${process.env.ENV ?? 'qa'}`) });

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',

  // Timeout por test completo (incluye hooks y fixtures). NO existe "testTimeout".
  timeout: 30_000,

  // Timeout global de las web-first assertions (expect(locator)...).
  expect: {
    timeout: 5_000,
    toHaveScreenshot: { maxDiffPixelRatio: 0.01 },
  },

  fullyParallel: true,          // Paraleliza también los tests de un mismo archivo
  forbidOnly: isCI,             // Un test.only olvidado rompe el pipeline
  retries: isCI ? 2 : 0,        // Reintentos solo en CI: en local quieres ver el fallo
  workers: isCI ? 2 : undefined, // undefined = 50 % de los núcleos lógicos

  reporter: isCI
    ? [['blob'], ['github'], ['junit', { outputFile: 'test-results/junit.xml' }]]
    : [['html', { open: 'never' }], ['list']],

  // Opciones compartidas por todos los proyectos
  use: {
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',   // Estándar corporativo (ver Módulo 2)
    actionTimeout: 10_000,          // click, fill, etc.
    navigationTimeout: 15_000,      // goto, waitForURL
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    locale: 'es-ES',
    timezoneId: 'Europe/Madrid',
  },

  projects: [
    // 1. Proyecto de setup: se ejecuta primero y genera .auth/user.json
    { name: 'setup', testMatch: /.*\.setup\.ts/ },

    // 2. Navegadores de escritorio, dependientes del setup
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: '.auth/user.json' },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: '.auth/user.json' },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], storageState: '.auth/user.json' },
      dependencies: ['setup'],
    },

    // 3. Emulación móvil (viewport, userAgent, touch, deviceScaleFactor)
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 15'] } },

    // 4. Navegadores con marca (requieren: npx playwright install chrome msedge)
    { name: 'google-chrome', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'ms-edge', use: { ...devices['Desktop Edge'], channel: 'msedge' } },

    // 5. Proyecto solo API: sin navegador
    { name: 'api', testDir: './tests/api', use: { baseURL: process.env.API_URL } },
  ],
});
```

#### Tabla de timeouts

| Opción | Ámbito | Valor por defecto |
|---|---|---|
| `timeout` | Test completo | 30 s |
| `expect.timeout` | Cada `expect(locator)` | 5 s |
| `use.actionTimeout` | `click`, `fill`, `check`... | Sin límite (lo acota `timeout`) |
| `use.navigationTimeout` | `goto`, `waitForURL`... | Sin límite (lo acota `timeout`) |
| `globalTimeout` | Toda la ejecución | Sin límite |

### 1.5 Variables de entorno tipadas

```ts
// src/core/config/env.ts
// Centraliza y valida las variables de entorno: falla rápido si falta alguna.

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`[env] Falta la variable obligatoria "${name}". Revisa tu archivo .env.${process.env.ENV ?? 'qa'}`);
  }
  return value;
}

export const env = {
  name: process.env.ENV ?? 'qa',
  baseUrl: required('BASE_URL'),
  apiUrl: required('API_URL'),
  user: {
    username: required('APP_USERNAME'),
    password: required('APP_PASSWORD'),
  },
} as const;

export type Env = typeof env;
```

```dotenv
# .env.example  (se versiona; los .env reales NO)
BASE_URL=https://www.saucedemo.com
API_URL=https://restful-booker.herokuapp.com
APP_USERNAME=standard_user
APP_PASSWORD=secret_sauce
```

### 1.6 Headless vs Headed, serial vs paralelo y tagging

```ts
// tests/ui/tags.spec.ts
import { test, expect } from '@playwright/test';

// Tags nativos (Playwright ≥ 1.42): más limpios que meterlos en el título.
test('login correcto', { tag: ['@smoke', '@critical'] }, async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Swag Labs/);
});

test.describe('regresión de catálogo', { tag: '@regression' }, () => {
  test('ordenar por precio', async ({ page }) => {
    await page.goto('/inventory.html');
    // ...
  });
});

// Serial: si uno falla, los siguientes se saltan. Úsalo SOLO cuando los pasos
// dependen entre sí de verdad (p. ej. un wizard con estado en servidor).
test.describe.serial('flujo de checkout dependiente', () => {
  test('paso 1: añadir al carrito', async ({ page }) => { /* ... */ });
  test('paso 2: pagar', async ({ page }) => { /* ... */ });
});

// Alternativa recomendada a nivel de archivo:
// test.describe.configure({ mode: 'serial' });
```

> [!WARNING]
> `test.describe.serial` es un *code smell*. Prefiere tests **independientes** que preparen su propio estado (vía API o `storageState`). Los tests seriales no escalan con el sharding.

### 1.7 La CLI de Playwright

| Comando | Uso |
|---|---|
| `npx playwright test` | Ejecuta todos los tests. |
| `npx playwright test tests/ui/login.spec.ts` | Un archivo. |
| `npx playwright test tests/ui/` | Un directorio. |
| `npx playwright test login.spec.ts:15` | El test de la línea 15. |
| `npx playwright test -g "login correcto"` | Filtra por título (`--grep`). |
| `npx playwright test --grep @smoke --grep-invert @slow` | Incluye `@smoke`, excluye `@slow`. |
| `npx playwright test --project=chromium --project=firefox` | Proyectos concretos. |
| `npx playwright test --headed` | Con navegador visible. |
| `npx playwright test --workers=1` | Sin paralelismo. |
| `npx playwright test --retries=3` | Fuerza reintentos. |
| `npx playwright test --repeat-each=10` | Detecta tests *flaky*. |
| `npx playwright test --last-failed` | Solo los que fallaron la última vez. |
| `npx playwright test --only-changed=main` | Solo tests afectados por cambios respecto a `main`. |
| `npx playwright test --ui` | Modo UI interactivo (watch, time-travel). |
| `npx playwright test --debug` | Abre el Inspector (Módulo 6). |
| `npx playwright test --shard=1/4` | Ejecuta el primer cuarto (Módulo 14). |
| `npx playwright show-report` | Abre el reporte HTML. |

```bash
# Variables de entorno dinámicas (Git Bash / Linux / macOS)
ENV=staging npx playwright test --project=chromium

# PowerShell
$env:ENV="staging"; npx playwright test --project=chromium
```

### 1.8 Anatomía de un test: hooks, anotaciones y ciclo de vida

```ts
// tests/ui/lifecycle.spec.ts
import { test, expect } from '@playwright/test';

// beforeAll/afterAll se ejecutan UNA vez por worker y por describe.
// Ojo: con fullyParallel cada worker que tome tests de este archivo los repite.
test.beforeAll(async ({ browser }) => {
  // Preparación costosa compartida (p. ej. abrir una conexión a BD de pruebas)
});

test.beforeEach(async ({ page }, testInfo) => {
  // Se ejecuta antes de CADA test: navegación común, datos por test
  testInfo.annotations.push({ type: 'env', description: process.env.ENV ?? 'qa' });
  await page.goto('/');
});

test.afterEach(async ({ page }, testInfo) => {
  // testInfo.status está disponible aquí: ideal para evidencias en fallo
  if (testInfo.status !== testInfo.expectedStatus) {
    await testInfo.attach('url', { body: page.url(), contentType: 'text/plain' });
  }
});

test.afterAll(async () => {
  // Limpieza de lo creado en beforeAll
});

test('test normal', async ({ page }) => {
  await expect(page).toHaveTitle(/Swag Labs/);
});
```

#### Anotaciones

| Anotación | Efecto | Uso típico |
|---|---|---|
| `test.skip(cond, 'motivo')` | No se ejecuta. | Funcionalidad no disponible en un navegador o entorno. |
| `test.fixme('motivo')` | No se ejecuta y se marca como "por arreglar". | Bug conocido con ticket abierto. |
| `test.fail()` | Se espera que falle; si pasa, el test falla. | Documentar un bug hasta que se corrija. |
| `test.slow()` | Triplica el timeout. | Flujos largos legítimos (reportes, exportaciones). |
| `test.only` | Ejecuta solo ese test. | Solo en local; `forbidOnly` lo bloquea en CI. |

```ts
test('pago con Apple Pay', async ({ page, browserName }) => {
  test.skip(browserName !== 'webkit', 'Apple Pay solo existe en Safari');
  // ...
});

test('exportar 10.000 filas', async ({ page }) => {
  test.slow();
  test.info().annotations.push({ type: 'issue', description: 'https://jira.example.com/browse/SHOP-77' });
  // ...
});
```

### 1.9 `globalSetup`, `globalTeardown` y `webServer`

```ts
// playwright.config.ts (extracto)
export default defineConfig({
  // Se ejecuta UNA vez antes de toda la suite (fuera de los workers).
  // Útil para: migrar/sembrar la BD, convertir Excel a JSON, comprobar salud del entorno.
  globalSetup: './global-setup.ts',
  globalTeardown: './global-teardown.ts',

  // Levanta la aplicación antes de los tests y la para al final
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000/health',
    reuseExistingServer: !process.env.CI, // en local reutiliza tu servidor ya arrancado
    timeout: 120_000,
    stdout: 'ignore',
    stderr: 'pipe',
  },
});
```

```ts
// global-setup.ts
import type { FullConfig } from '@playwright/test';

export default async function globalSetup(config: FullConfig): Promise<void> {
  const baseURL = config.projects[0]?.use.baseURL;
  if (!baseURL) throw new Error('baseURL no configurado');

  // Health-check: si el entorno está caído, falla en 1 s en lugar de 400 tests en timeout
  const res = await fetch(baseURL);
  if (!res.ok) throw new Error(`Entorno no disponible: ${baseURL} → ${res.status}`);
}
```

> [!TIP]
> Para autenticación prefiere **proyectos `setup`** (Módulo 7) sobre `globalSetup`: aparecen en el reporte, generan traces y pueden usar fixtures.

### 🏋️ Ejercicios del Módulo 1

1. Crea un proyecto desde cero y añade los proyectos `chromium`, `mobile-safari` y `api`.
2. Crea `.env.qa` y `.env.staging` con URLs distintas y demuestra que `ENV=staging` cambia el `baseURL`.
3. Etiqueta 3 tests con `@smoke` y crea el script `npm run test:smoke`.

---

## Módulo 2: Localizadores, Selectores y Web-First Assertions

### 2.1 Filosofía: localiza como lo haría un usuario

Un `Locator` **no es un elemento**: es una *receta* para encontrarlo. Se resuelve de forma perezosa en cada acción, por eso nunca queda "obsoleto" (adiós `StaleElementReferenceException`).

**Orden de prioridad recomendado:**

| Prioridad | Localizador | Ejemplo |
|---|---|---|
| 1 | `getByRole` | `page.getByRole('button', { name: 'Login' })` |
| 2 | `getByLabel` | `page.getByLabel('Email')` |
| 3 | `getByPlaceholder` | `page.getByPlaceholder('Username')` |
| 4 | `getByText` | `page.getByText('Products')` |
| 5 | `getByAltText` | `page.getByAltText('Sauce Labs Backpack')` |
| 6 | `getByTitle` | `page.getByTitle('Close')` |
| 7 | `getByTestId` | `page.getByTestId('login-button')` |
| 8 | CSS / XPath | Último recurso |

```ts
// tests/ui/locators.spec.ts
import { test, expect } from '@playwright/test';

test('localizadores orientados al usuario', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  // getByPlaceholder: estable y legible
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // getByRole: valida además la accesibilidad (rol + nombre accesible)
  await page.getByRole('button', { name: 'Login' }).click();

  // getByText con exact para evitar coincidencias parciales
  await expect(page.getByText('Products', { exact: true })).toBeVisible();

  // Encadenamiento y filtrado: el producto cuyo contenido incluye "Backpack"
  const backpack = page
    .getByTestId('inventory-item')
    .filter({ hasText: 'Sauce Labs Backpack' });

  await backpack.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
});
```

#### Strict mode: el error más común

Los localizadores son **estrictos**: si una acción (`click`, `fill`...) resuelve **más de un elemento**, Playwright lanza un error en lugar de elegir uno al azar.

```text
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Add to cart' })
resolved to 6 elements:
    1) <button data-test="add-to-cart-sauce-labs-backpack">Add to cart</button>
    2) <button data-test="add-to-cart-sauce-labs-bike-light">Add to cart</button>
    ...
```

Es una **protección**: obliga a que el localizador sea inequívoco. Cómo resolverlo, de mejor a peor:

```ts
// ✅ 1. Acotar por contexto (contenedor con filter)
page.getByTestId('inventory-item').filter({ hasText: 'Backpack' }).getByRole('button');

// ✅ 2. Nombre accesible exacto
page.getByRole('button', { name: 'Add to cart', exact: true });

// ⚠️ 3. Posición: solo si el orden ES el requisito (p. ej. "el primer resultado")
page.getByRole('listitem').first();
page.getByRole('listitem').last();
page.getByRole('listitem').nth(2); // índice base 0
```

#### Trabajar con listas de elementos

```ts
const items = page.getByTestId('inventory-item');

// Las aserciones sobre listas SÍ admiten varios elementos
await expect(items).toHaveCount(6);
await expect(items.getByTestId('inventory-item-name')).toContainText(['Backpack', 'Bike Light']);

// Leer todos los textos de una vez (sin bucles)
const names = await items.getByTestId('inventory-item-name').allInnerTexts();

// Iterar: .all() devuelve un Locator por elemento (no esperes a que la lista "cargue":
// haz antes una aserción como toHaveCount o toBeVisible sobre el primero)
for (const item of await items.all()) {
  await expect(item.getByRole('button')).toBeEnabled();
}
```

#### Opciones útiles de `getByRole`

```ts
page.getByRole('heading', { name: 'Products', level: 2 });   // <h2>
page.getByRole('checkbox', { checked: true });               // solo marcados
page.getByRole('tab', { selected: true });
page.getByRole('button', { name: /add to cart/i });           // regex, sin mayúsculas
page.getByRole('link', { includeHidden: true });              // incluye ocultos a11y
```

### 2.2 `testIdAttribute`: estándar corporativo

Por defecto `getByTestId` busca `data-testid`. Si tu equipo de desarrollo usa otro atributo, configúralo **una sola vez**:

```ts
// playwright.config.ts
use: { testIdAttribute: 'data-test' } // saucedemo usa data-test="..."
```

> [!TIP]
> Acuerda con desarrollo un contrato: *"todo elemento interactivo lleva `data-test`"*. Es el selector más estable porque no depende de estilos ni textos traducidos.

### 2.3 CSS profundo

```ts
// Por atributo
page.locator('input[name="user-name"]');
page.locator('[data-test^="add-to-cart"]');   // empieza por
page.locator('[class*="inventory_item"]');    // contiene
page.locator('a[href$=".pdf"]');              // termina en

// Combinadores
page.locator('.inventory_list > .inventory_item');  // hijo directo
page.locator('h2 + p');                             // hermano inmediato
page.locator('h2 ~ p');                             // cualquier hermano posterior

// Pseudo-clases CSS y extensiones de Playwright
page.locator('li:nth-child(2)');
page.locator('input:checked');
page.locator('button:has-text("Login")');           // extensión de Playwright
page.locator('.card:has(img[alt="Backpack"])');     // padre que contiene...
page.locator('button:visible');                     // solo visibles
```

### 2.4 XPath avanzado

```ts
// Texto normalizado (ignora espacios extra)
page.locator('xpath=//button[normalize-space()="Add to cart"]');

// contains() para textos parciales
page.locator('//div[contains(@class, "inventory_item_name")]');

// Ejes: subir al contenedor y bajar a su botón
page.locator(
  '//div[text()="Sauce Labs Backpack"]/ancestor::div[@class="inventory_item"]//button'
);

// following-sibling: la celda siguiente a la que contiene "Email"
page.locator('//td[text()="Email"]/following-sibling::td[1]');

// parent::
page.locator('//span[@class="price"]/parent::div');
```

> [!WARNING]
> **Selectores frágiles a evitar:** `//*[@id="root"]/div[3]/div[2]/span`, clases generadas (`.css-1x2y3z`), índices absolutos. El equivalente en Playwright con `filter()` casi siempre es más legible y robusto.

### 2.5 Shadow DOM

Playwright **atraviesa el Shadow DOM abierto automáticamente** con todos sus localizadores (excepto XPath).

```ts
test('web components con shadow DOM', async ({ page }) => {
  await page.goto('https://books-pwakit.appspot.com/');

  // El input vive dentro de varios shadowRoot anidados; no hace falta ">>>"
  await page.locator('#input').fill('Playwright');
  await page.keyboard.press('Enter');

  await expect(page.locator('book-item').first()).toBeVisible();
});
```

| Tipo de Shadow DOM | Soporte |
|---|---|
| `mode: 'open'` | ✅ Automático con CSS y `getBy*` |
| `mode: 'closed'` | ❌ No accesible (por diseño del navegador) |
| XPath | ❌ No atraviesa shadow roots |

### 2.6 Web-First Assertions

Las aserciones sobre `Locator` y `Page` son **asíncronas y reintentan** hasta cumplirse o agotar `expect.timeout`.

```ts
// ✅ Web-first: reintenta hasta 5 s
await expect(page.getByTestId('cart-badge')).toHaveText('1');

// ❌ Síncrona: lee el texto UNA vez → flaky si la UI tarda 100 ms
expect(await page.getByTestId('cart-badge').textContent()).toBe('1');
```

```ts
test('catálogo de aserciones críticas', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  const boxes = page.locator('#checkboxes input');

  await expect(boxes).toHaveCount(2);
  await expect(boxes.nth(1)).toBeChecked();
  await expect(boxes.first()).not.toBeChecked();      // aserción inversa
  await expect(boxes.first()).toBeEnabled();
  await expect(boxes.first()).toBeAttached();
  await expect(boxes.first()).toHaveAttribute('type', 'checkbox');

  await page.goto('https://the-internet.herokuapp.com/inputs');
  const input = page.locator('input[type="number"]');
  await input.fill('42');
  await expect(input).toHaveValue('42');

  // Timeout personalizado para UNA aserción lenta
  await expect(page.locator('h3')).toHaveText('Inputs', { timeout: 10_000 });

  // Soft assertions: registran el fallo pero el test continúa.
  // Útil para validar muchos campos de un formulario y ver TODOS los errores.
  await expect.soft(page).toHaveTitle('The Internet');
  await expect.soft(page).toHaveURL(/inputs/);
});
```

> [!NOTE]
> `expect.soft()` **no** controla timeouts: hace que el fallo no detenga el test. Para timeouts por aserción usa `{ timeout }`. También existe `expect.poll()` para reintentar funciones arbitrarias y `expect(...).toPass()` para reintentar un bloque completo.

```ts
// expect.poll: reintenta una función hasta que el valor cumpla
await expect.poll(async () => {
  const res = await page.request.get('/api/job/123');
  return (await res.json() as { status: string }).status;
}, { timeout: 30_000, intervals: [1_000, 2_000, 5_000] }).toBe('DONE');
```

### 2.7 Auto-waiting y actionability

Antes de cada acción, Playwright verifica automáticamente:

| Acción | Attached | Visible | Stable | Recibe eventos | Enabled | Editable |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| `click()` | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| `fill()` | ✅ | ✅ | — | — | ✅ | ✅ |
| `check()` | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| `hover()` | ✅ | ✅ | ✅ | ✅ | — | — |
| `selectOption()` | ✅ | ✅ | — | — | ✅ | — |

#### Esperas explícitas: cuándo sí

```ts
// Esperar navegación tras una acción que redirige
await page.getByRole('button', { name: 'Login' }).click();
await page.waitForURL('**/inventory.html');

// Esperar una respuesta concreta del backend (patrón: registrar ANTES de la acción)
const responsePromise = page.waitForResponse(
  (res) => res.url().includes('/api/orders') && res.status() === 201
);
await page.getByRole('button', { name: 'Place order' }).click();
const response = await responsePromise;

// Estados de carga
await page.waitForLoadState('domcontentloaded');

// Esperar a que un spinner desaparezca
await page.locator('.spinner').waitFor({ state: 'hidden' });
```

> [!CAUTION]
> **Anti-patrón:** `await page.waitForTimeout(3000)`. Hace los tests lentos *y* flaky a la vez. Evita también `networkidle` en apps con websockets o *polling*: puede no llegar nunca. Espera siempre a una **condición observable**.

### 🏋️ Ejercicios del Módulo 2

1. En `saucedemo.com`, añade al carrito el producto más caro usando solo `getByRole`, `getByTestId` y `filter()`.
2. Reescribe el mismo localizador en CSS y en XPath y compara su legibilidad.
3. Usa `expect.soft` para validar los 6 nombres de producto y provoca un fallo intencionado para ver el reporte.

---

## Módulo 3: Manipulación Avanzada de Componentes UI y WebTables

### 3.1 Checkboxes y Radio buttons

```ts
import { test, expect } from '@playwright/test';

test('checkboxes y radios', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  // check()/uncheck() son idempotentes: si ya está marcado, no hace nada.
  // click() en cambio invertiría el estado → evítalo para checkboxes.
  const monday = page.getByRole('checkbox', { name: 'Monday' });
  await monday.check();
  await expect(monday).toBeChecked();

  // Marcar todos los días de la semana
  const days = page.locator('.form-check-input[type="checkbox"]');
  for (const day of await days.all()) {
    await day.check();
  }
  await expect(page.locator('.form-check-input[type="checkbox"]:checked')).toHaveCount(await days.count());

  // Radio: setChecked permite parametrizar el estado deseado
  const male = page.getByRole('radio', { name: 'Male' });
  await male.setChecked(true);
  await expect(male).toBeChecked();
  await expect(page.getByRole('radio', { name: 'Female' })).not.toBeChecked();
});
```

### 3.2 Dropdowns

#### `<select>` nativo

```ts
test('dropdown nativo', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');
  const select = page.locator('#dropdown');

  await select.selectOption('1');                    // por value
  await select.selectOption({ label: 'Option 2' });  // por texto visible
  await select.selectOption({ index: 1 });           // por índice

  await expect(select).toHaveValue('1');

  // Validar todas las opciones disponibles
  await expect(select.locator('option')).toHaveText([
    'Please select an option', 'Option 1', 'Option 2',
  ]);
});
```

#### Dropdown personalizado (React / Angular / Vue)

Estos componentes son `<div>`/`<ul>` con JavaScript: `selectOption` **no** funciona. Hay que replicar al usuario.

```ts
// src/pages/components/CustomSelect.ts
import { type Locator, type Page, expect } from '@playwright/test';

/** Componente reutilizable para dropdowns no nativos (p. ej. react-select). */
export class CustomSelect {
  private readonly trigger: Locator;

  constructor(private readonly page: Page, root: Locator) {
    this.trigger = root;
  }

  async choose(optionText: string): Promise<void> {
    await this.trigger.click();
    // Las opciones suelen renderizarse en un portal al final del <body>,
    // por eso se buscan desde page y no desde el root del componente.
    const option = this.page.getByRole('option', { name: optionText, exact: true });
    await option.click();
    await expect(this.trigger).toContainText(optionText);
  }
}

// Uso en DemoQA
test('react-select', async ({ page }) => {
  await page.goto('https://demoqa.com/select-menu');
  await page.locator('#withOptGroup').click();
  await page.getByText('Group 1, option 1', { exact: true }).click();
  await expect(page.locator('#withOptGroup')).toContainText('Group 1, option 1');
});
```

#### Autocompletado / búsqueda dinámica

```ts
test('autocomplete', async ({ page }) => {
  await page.goto('https://demoqa.com/auto-complete');
  const input = page.locator('#autoCompleteSingleInput');

  // pressSequentially simula tecleo real (dispara keydown/keyup por carácter),
  // necesario cuando el componente filtra en cada pulsación.
  await input.pressSequentially('Re', { delay: 100 });
  await page.locator('.auto-complete__option', { hasText: 'Red' }).click();

  await expect(page.locator('.auto-complete__single-value')).toHaveText('Red');
});
```

### 3.3 Calendarios (Date pickers)

```ts
import { test, expect, type Page } from '@playwright/test';

// Estrategia 1: el input acepta texto → fill directo (la más rápida y estable)
test('date picker con input editable', async ({ page }) => {
  await page.goto('https://demoqa.com/date-picker');
  const input = page.locator('#datePickerMonthYearInput');
  await input.fill('05/20/2026');
  await input.press('Enter');
  await expect(input).toHaveValue('05/20/2026');
});

// Estrategia 2: navegar el calendario como un usuario
async function selectDate(page: Page, target: Date): Promise<void> {
  const monthYear = target.toLocaleString('en-US', { month: 'long', year: 'numeric' }); // "May 2026"
  const header = page.locator('.react-datepicker__current-month');

  // Avanza o retrocede hasta el mes objetivo (límite de seguridad: 120 meses)
  for (let i = 0; i < 120 && (await header.textContent()) !== monthYear; i++) {
    const current = new Date(`1 ${await header.textContent()}`);
    const nav = current < target ? 'Next Month' : 'Previous Month';
    await page.getByRole('button', { name: nav }).click();
  }

  // Excluye los días "outside-month" para no pulsar el 1 del mes siguiente
  await page
    .locator('.react-datepicker__day:not(.react-datepicker__day--outside-month)')
    .getByText(String(target.getDate()), { exact: true })
    .click();
}

test('date picker navegando el calendario', async ({ page }) => {
  await page.goto('https://demoqa.com/date-picker');
  await page.locator('#datePickerMonthYearInput').click();
  await selectDate(page, new Date(2026, 4, 20));
  await expect(page.locator('#datePickerMonthYearInput')).toHaveValue('05/20/2026');
});

// Estrategia 3: input readonly → escribir el valor vía DOM y disparar eventos
test('date picker readonly', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.locator('#datepicker').evaluate((el: HTMLInputElement, value: string) => {
    el.removeAttribute('readonly');
    el.value = value;
    // Los frameworks escuchan estos eventos para actualizar su estado interno
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }, '05/20/2026');
  await expect(page.locator('#datepicker')).toHaveValue('05/20/2026');
});
```

> [!TIP]
> Para fechas relativas ("hoy + 7 días") usa `page.clock.setFixedTime(new Date('2026-05-20'))` y congela el tiempo del navegador: los tests dejan de depender del día en que se ejecutan.

### 3.4 WebTables dinámicas

```ts
// src/pages/components/DataTable.ts
import { type Locator } from '@playwright/test';

/** Fila de tabla tipada genéricamente: las claves son las cabeceras. */
export type TableRow<K extends string = string> = Record<K, string>;

export class DataTable {
  constructor(private readonly root: Locator) {}

  private get headers(): Locator { return this.root.locator('thead th'); }
  private get rows(): Locator { return this.root.locator('tbody tr'); }

  /** Extrae toda la tabla como array de objetos. Ideal para aserciones de consistencia. */
  async toObjects(): Promise<TableRow[]> {
    const headers = (await this.headers.allInnerTexts()).map((h) => h.trim());
    const result: TableRow[] = [];

    for (const row of await this.rows.all()) {
      const cells = await row.locator('td').allInnerTexts();
      const obj: TableRow = {};
      headers.forEach((h, i) => { obj[h] = (cells[i] ?? '').trim(); });
      result.push(obj);
    }
    return result;
  }

  /** Fila que contiene un texto en cualquier celda (filter has/hasText). */
  rowWith(text: string): Locator {
    return this.rows.filter({ has: this.root.page().getByRole('cell', { name: text, exact: true }) });
  }

  /** Valores de una columna por nombre de cabecera. */
  async column(name: string): Promise<string[]> {
    const headers = (await this.headers.allInnerTexts()).map((h) => h.trim());
    const index = headers.indexOf(name);
    if (index === -1) throw new Error(`Columna "${name}" no encontrada. Disponibles: ${headers.join(', ')}`);
    return this.rows.locator(`td:nth-child(${index + 1})`).allInnerTexts();
  }
}
```

```ts
// tests/ui/tables.spec.ts
import { test, expect } from '@playwright/test';
import { DataTable } from '@pages/components/DataTable';

test.describe('tablas dinámicas', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/tables');
  });

  test('extraer y validar datos', async ({ page }) => {
    const table = new DataTable(page.locator('#table1'));
    const rows = await table.toObjects();

    expect(rows).toHaveLength(4);
    expect(rows).toContainEqual(expect.objectContaining({ 'Last Name': 'Smith', 'First Name': 'John' }));
  });

  test('ordenamiento por columna', async ({ page }) => {
    const table = new DataTable(page.locator('#table1'));
    await page.locator('#table1 th', { hasText: 'Due' }).click();

    const dues = (await table.column('Due')).map((d) => Number(d.replace('$', '')));
    const sorted = [...dues].sort((a, b) => a - b);
    expect(dues).toEqual(sorted);
  });

  test('acción en una fila concreta', async ({ page }) => {
    const table = new DataTable(page.locator('#table1'));
    const row = table.rowWith('jdoe@hotmail.com');
    await expect(row).toHaveCount(1);
    await row.getByRole('link', { name: 'edit' }).click();
    await expect(page).toHaveURL(/#edit/);
  });
});
```

#### Paginación

```ts
/** Recorre todas las páginas hasta encontrar el registro o agotar la paginación. */
async function findInPaginatedTable(page: Page, text: string, maxPages = 50): Promise<Locator> {
  for (let p = 1; p <= maxPages; p++) {
    const row = page.locator('#productTable tbody tr').filter({ hasText: text });
    if (await row.count() > 0) return row;

    const next = page.locator('#pagination li a').nth(p); // siguiente página
    if (!(await next.isVisible())) break;
    await next.click();
  }
  throw new Error(`"${text}" no encontrado en ${maxPages} páginas`);
}
```

### 🏋️ Ejercicios del Módulo 3

1. Crea un `CustomSelect` genérico y úsalo en los 4 dropdowns de `demoqa.com/select-menu`.
2. En `the-internet.herokuapp.com/tables`, valida que la suma de la columna *Due* es `$251.00`.
3. Implementa `selectDateRange(start, end)` para un date picker de rango.

---

## Módulo 4: Gestos Complejos del Usuario, Diálogos y Ventanas

### 4.1 Hover en menús multinivel

```ts
test('menú hover multinivel', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/hovers');
  const figure = page.locator('.figure').first();

  await figure.hover();
  await expect(figure.getByText('name: user1')).toBeVisible();

  await page.goto('https://demoqa.com/menu');
  // Cada hover abre el siguiente nivel: el orden importa
  await page.getByText('Main Item 2').hover();
  await page.getByText('SUB SUB LIST »').hover();
  await expect(page.getByText('Sub Sub Item 1')).toBeVisible();
});
```

### 4.2 Sliders

```ts
test('slider con mouse y teclado', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/horizontal_slider');
  const slider = page.locator('input[type="range"]');

  // Opción A: teclado (la más determinista)
  await slider.focus();
  for (let i = 0; i < 4; i++) await slider.press('ArrowRight'); // step = 0.5
  await expect(page.locator('#range')).toHaveText('2');

  // Opción B: mouse virtual con bounding box
  const box = await slider.boundingBox();
  if (!box) throw new Error('El slider no es visible');

  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + 5, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.8, y, { steps: 10 }); // steps → movimiento suave
  await page.mouse.up();
  await expect(page.locator('#range')).toHaveText('4');
});
```

### 4.3 Elementos redimensionables

```ts
test('resizable', async ({ page }) => {
  await page.goto('https://demoqa.com/resizable');
  const box = page.locator('#resizableBoxWithRestriction');
  const handle = box.locator('.react-resizable-handle');

  const before = await box.boundingBox();
  const h = await handle.boundingBox();
  if (!before || !h) throw new Error('Elemento no visible');

  await page.mouse.move(h.x + h.width / 2, h.y + h.height / 2);
  await page.mouse.down();
  await page.mouse.move(h.x + 100, h.y + 50, { steps: 5 });
  await page.mouse.up();

  const after = await box.boundingBox();
  expect(after?.width).toBeGreaterThan(before.width);
});
```

### 4.4 Drag and Drop

```ts
test('drag and drop simple', async ({ page }) => {
  await page.goto('https://demoqa.com/droppable');
  await page.locator('#draggable').dragTo(page.locator('#droppable').first());
  await expect(page.locator('#droppable').first()).toHaveText('Dropped!');
});

test('drag and drop manual (HTML5 / listas sortables)', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
  const source = page.locator('#column-a');
  const target = page.locator('#column-b');

  // Control fino: algunos frameworks necesitan movimientos intermedios
  // para detectar el "dragover" antes del drop.
  await source.hover();
  await page.mouse.down();
  await target.hover({ position: { x: 10, y: 10 } });
  await target.hover(); // segundo movimiento: dispara dragover
  await page.mouse.up();

  await expect(page.locator('#column-a header')).toHaveText('B');
});
```

### 4.5 Clic derecho, doble clic y modificadores

```ts
test('clicks especiales', async ({ page }) => {
  await page.goto('https://demoqa.com/buttons');

  await page.getByRole('button', { name: 'Double Click Me' }).dblclick();
  await expect(page.locator('#doubleClickMessage')).toBeVisible();

  await page.getByRole('button', { name: 'Right Click Me' }).click({ button: 'right' });
  await expect(page.locator('#rightClickMessage')).toBeVisible();

  // Modificadores: Shift+click, Ctrl/Cmd+click (abrir en nueva pestaña)
  // "ControlOrMeta" se traduce a Ctrl en Windows/Linux y Cmd en macOS.
  await page.goto('https://the-internet.herokuapp.com/');
  const [newPage] = await Promise.all([
    page.context().waitForEvent('page'),
    page.getByRole('link', { name: 'A/B Testing' }).click({ modifiers: ['ControlOrMeta'] }),
  ]);
  await expect(newPage).toHaveURL(/abtest/);

  // Atajos de teclado
  await page.keyboard.press('ControlOrMeta+A');
});
```

### 4.6 Diálogos nativos (alert, confirm, prompt)

Por defecto Playwright **descarta automáticamente** los diálogos. Para controlarlos registra el listener **antes** de la acción que los dispara.

```ts
test.describe('diálogos JS', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  });

  test('alert', async ({ page }) => {
    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toBe('I am a JS Alert');
      await dialog.accept();
    });
    await page.getByRole('button', { name: 'Click for JS Alert' }).click();
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
  });

  test('confirm → cancelar', async ({ page }) => {
    page.once('dialog', (dialog) => dialog.dismiss());
    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
  });

  test('prompt con texto', async ({ page }) => {
    page.once('dialog', async (dialog) => {
      expect(dialog.defaultValue()).toBe('');
      await dialog.accept('Playwright');
    });
    await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
    await expect(page.locator('#result')).toHaveText('You entered: Playwright');
  });
});
```

> [!WARNING]
> Usa `page.once` y no `page.on` salvo que quieras manejar **todos** los diálogos. Un `page.on` que olvida llamar a `accept()`/`dismiss()` bloquea la página hasta el timeout.

### 4.7 IFrames

```ts
test('iframe simple', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/iframe');
  const frame = page.frameLocator('#mce_0_ifr');

  // Dentro del frame se usan los mismos localizadores y aserciones
  await expect(frame.locator('#tinymce')).toBeVisible();
});

test('iframes anidados', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/nested_frames');
  const middle = page
    .frameLocator('frame[name="frame-top"]')
    .frameLocator('frame[name="frame-middle"]');

  await expect(middle.locator('#content')).toHaveText('MIDDLE');
});

// Alternativa moderna: locator.contentFrame()
test('contentFrame', async ({ page }) => {
  await page.goto('https://demoqa.com/frames');
  const frame = page.locator('#frame1').contentFrame();
  await expect(frame.locator('#sampleHeading')).toHaveText('This is a sample page');
});
```

### 4.8 Pestañas, popups y ventanas hijas

```ts
test('nueva pestaña con target=_blank', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  // Patrón clave: crear la promesa ANTES del click y esperarla DESPUÉS.
  // Si esperas después del click, el evento puede haberse emitido ya.
  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Click Here' }).click();
  const popup = await popupPromise;

  await popup.waitForLoadState();
  await expect(popup.locator('h3')).toHaveText('New Window');

  // Volver al contexto original: simplemente usa la variable "page"
  await page.bringToFront();
  await expect(page.locator('h3')).toHaveText('Opening a new window');

  await popup.close();
});

test('gestionar varias páginas del contexto', async ({ context, page }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');
  const pagePromise = context.waitForEvent('page');
  await page.getByRole('link', { name: 'Click Here' }).click();
  await pagePromise;

  expect(context.pages()).toHaveLength(2);
  const titles = await Promise.all(context.pages().map((p) => p.title()));
  expect(titles).toContain('New Window');
});
```

### 4.9 Ejecutar JavaScript en el navegador

```ts
interface PerfMetrics {
  domContentLoaded: number;
  loadEvent: number;
}

test('evaluate con tipos', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  // El callback se SERIALIZA y se ejecuta en el navegador:
  // no puede usar variables de Node salvo las pasadas como argumento.
  const metrics = await page.evaluate((): PerfMetrics => {
    const [nav] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    return {
      domContentLoaded: nav?.domContentLoadedEventEnd ?? 0,
      loadEvent: nav?.loadEventEnd ?? 0,
    };
  });
  expect(metrics.domContentLoaded).toBeLessThan(3_000);

  // Pasar parámetros tipados de Node → navegador
  const scrolled = await page.evaluate(
    ({ x, y }) => { window.scrollTo(x, y); return window.scrollY; },
    { x: 0, y: 500 },
  );
  expect(scrolled).toBeGreaterThanOrEqual(0);

  // locator.evaluate: el primer argumento es el elemento
  const color = await page.getByRole('button', { name: 'Login' })
    .evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(color).toBe('rgb(61, 220, 145)');
});
```

### 🏋️ Ejercicios del Módulo 4

1. Automatiza `demoqa.com/sortable` reordenando la lista de "One…Six" al revés.
2. Abre 3 pestañas desde `the-internet.herokuapp.com/windows` y valida el título de todas con `context.pages()`.
3. Crea un helper `acceptNextDialog(page, text?)` reutilizable y tipado.

---

## Módulo 5: Archivos, Red, Screenshots y Autenticación HTTP

### 5.1 Subida de archivos

```ts
import { test, expect } from '@playwright/test';
import path from 'node:path';

const FILES = path.resolve(__dirname, '../../src/data/files');

test('upload único y múltiple', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');

  // setInputFiles funciona aunque el input esté oculto
  await page.locator('#file-upload').setInputFiles(path.join(FILES, 'sample.pdf'));
  await page.getByRole('button', { name: 'Upload' }).click();
  await expect(page.locator('#uploaded-files')).toHaveText('sample.pdf');
});

test('upload múltiple y desde buffer', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  const input = page.locator('#multipleFilesInput');

  await input.setInputFiles([path.join(FILES, 'a.txt'), path.join(FILES, 'b.txt')]);

  // Archivo generado en memoria: no ensucia el repo con fixtures binarios
  await input.setInputFiles({
    name: 'report.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from('id,name\n1,Playwright'),
  });

  await input.setInputFiles([]); // limpiar selección
});

test('upload sin <input type="file"> (filechooser)', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');
  const chooserPromise = page.waitForEvent('filechooser');
  await page.locator('#drag-drop-upload').click(); // zona drag & drop
  const chooser = await chooserPromise;

  expect(chooser.isMultiple()).toBe(true);
  await chooser.setFiles(path.join(FILES, 'sample.pdf'));
});
```

### 5.2 Descarga de archivos

```ts
import fs from 'node:fs/promises';

test('descargar y validar archivo', async ({ page }, testInfo) => {
  await page.goto('https://the-internet.herokuapp.com/download');

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: /\.txt$/ }).first().click();
  const download = await downloadPromise;

  const fileName = download.suggestedFilename();
  expect(fileName).toMatch(/\.txt$/);

  // testInfo.outputPath crea una ruta única por test → sin colisiones en paralelo
  const target = testInfo.outputPath(fileName);
  await download.saveAs(target);

  const stats = await fs.stat(target);
  expect(stats.size).toBeGreaterThan(0);
});
```

### 5.3 Screenshots y vídeo

```ts
test('screenshots', async ({ page }, testInfo) => {
  await page.goto('https://www.saucedemo.com/inventory.html');

  // Página completa (incluye lo que está fuera del viewport)
  await page.screenshot({ path: testInfo.outputPath('full.png'), fullPage: true });

  // Solo un elemento
  await page.locator('.inventory_list').screenshot({ path: testInfo.outputPath('list.png') });

  // Enmascarar datos sensibles (pinta cajas sobre ellos)
  await page.screenshot({
    path: testInfo.outputPath('masked.png'),
    mask: [page.locator('.inventory_item_price')],
    maskColor: '#FF00FF',
  });

  // Adjuntar al reporte HTML
  await testInfo.attach('catálogo', {
    body: await page.screenshot(),
    contentType: 'image/png',
  });
});
```

Configuración global en `playwright.config.ts`:

| Opción | Valores | Recomendación |
|---|---|---|
| `screenshot` | `'off'` · `'on'` · `'only-on-failure'` | `'only-on-failure'` |
| `video` | `'off'` · `'on'` · `'retain-on-failure'` · `'on-first-retry'` | `'retain-on-failure'` |
| `trace` | `'off'` · `'on'` · `'retain-on-failure'` · `'on-first-retry'` | `'on-first-retry'` en CI |

```ts
use: {
  video: { mode: 'retain-on-failure', size: { width: 1280, height: 720 } },
}
```

### 5.4 Autenticación HTTP básica y certificados

```ts
// Por configuración (todos los tests del proyecto)
use: {
  httpCredentials: { username: 'admin', password: 'admin' },
  ignoreHTTPSErrors: true, // entornos con certificados autofirmados
}
```

```ts
// Por test (sobrescribe la config para un describe)
test.describe('basic auth', () => {
  test.use({ httpCredentials: { username: 'admin', password: 'admin' } });

  test('acceso autorizado', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/basic_auth');
    await expect(page.locator('p')).toContainText('Congratulations');
  });
});

// Sin credenciales → 401
test('acceso denegado', async ({ browser }) => {
  const context = await browser.newContext(); // contexto limpio sin credenciales
  const page = await context.newPage();
  const response = await page.goto('https://the-internet.herokuapp.com/basic_auth');
  expect(response?.status()).toBe(401);
  await context.close();
});
```

#### Redirecciones

```ts
test('seguir redirección', async ({ page }) => {
  const response = await page.goto('https://the-internet.herokuapp.com/redirect');
  await page.getByRole('link', { name: 'here' }).click();
  await expect(page).toHaveURL(/status_codes/);
  expect(response?.ok()).toBe(true);
});
```

### 5.5 Emulación del entorno: geolocalización, permisos, red, tema y reloj

```ts
import { test, expect } from '@playwright/test';

test.describe('geolocalización', () => {
  // Opciones de contexto: aplican a todos los tests del describe
  test.use({
    geolocation: { latitude: 40.4168, longitude: -3.7038 }, // Madrid
    permissions: ['geolocation'],
    locale: 'es-ES',
    timezoneId: 'Europe/Madrid',
  });

  test('muestra la tienda más cercana', async ({ page, context }) => {
    await page.goto('https://www.openstreetmap.org');
    // Cambiar la ubicación en mitad del test
    await context.setGeolocation({ latitude: 41.3874, longitude: 2.1686 }); // Barcelona
  });
});

test('modo offline y red lenta', async ({ page, context }) => {
  await page.goto('https://demo.playwright.dev/todomvc');
  await context.setOffline(true);
  // Aquí validarías el banner "Sin conexión" de tu PWA
  await context.setOffline(false);

  // Simular latencia en una API concreta
  await page.route('**/api/**', async (route) => {
    await new Promise((r) => setTimeout(r, 3_000));
    await route.continue();
  });
});

test('tema oscuro y reduced motion', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('https://playwright.dev');
  const bg = await page.locator('html').evaluate((el) => getComputedStyle(el).colorScheme);
  expect(bg).toContain('dark');
});
```

#### Control del tiempo con `page.clock`

Esencial para probar sesiones que caducan, banners por fecha, cuentas atrás o calendarios relativos sin esperar de verdad.

```ts
test('la sesión caduca a los 15 minutos', async ({ page }) => {
  // install() debe llamarse ANTES de navegar: sustituye Date, setTimeout, setInterval...
  await page.clock.install({ time: new Date('2026-05-20T10:00:00') });
  await page.goto('/inventory.html');

  // Avanza 16 minutos disparando los timers pendientes
  await page.clock.fastForward('16:00');
  await expect(page.getByText('Tu sesión ha caducado')).toBeVisible();
});

test('promoción de Black Friday', async ({ page }) => {
  // setFixedTime: Date.now() siempre devuelve este valor (los timers siguen corriendo)
  await page.clock.setFixedTime(new Date('2026-11-27T09:00:00'));
  await page.goto('/');
  await expect(page.getByText('Black Friday')).toBeVisible();
});
```

| Método | Comportamiento |
|---|---|
| `clock.install({ time })` | Toma el control de todos los temporizadores desde ese instante. |
| `clock.fastForward('mm:ss')` | Avanza el tiempo ejecutando timers vencidos. |
| `clock.runFor(ms)` | Avanza ejecutando todos los timers intermedios uno a uno. |
| `clock.pauseAt(date)` / `clock.resume()` | Congela y reanuda. |
| `clock.setFixedTime(date)` | Fija `Date.now()` sin controlar timers. |

### 🏋️ Ejercicios del Módulo 5

1. Descarga todos los `.txt` de `/download` y valida que ninguno está vacío.
2. Genera un CSV en memoria, súbelo y valida el nombre mostrado.
3. Configura un proyecto `secure` con `httpCredentials` y `ignoreHTTPSErrors`.

---

## Módulo 6: Observabilidad, Debugging y Herramientas Nativas

### 6.1 Playwright Inspector

```bash
# Abre el Inspector y pausa antes de cada acción
npx playwright test login.spec.ts --debug

# Depurar un test concreto por línea
npx playwright test login.spec.ts:12 --debug

# Variable de entorno equivalente (Git Bash)
PWDEBUG=1 npx playwright test
# PowerShell
$env:PWDEBUG=1; npx playwright test
```

En el Inspector puedes: avanzar paso a paso (*Step over*), ver qué elemento resuelve cada locator, editar localizadores en vivo con **Pick locator** y ver los logs de *actionability*.

```ts
test('pausa manual', async ({ page }) => {
  await page.goto('/');
  await page.pause(); // Abre el Inspector aquí (solo en modo headed)
  await page.getByPlaceholder('Username').fill('standard_user');
});
```

> [!TIP]
> En VS Code instala la extensión oficial **Playwright Test for VSCode**: breakpoints nativos, "Pick locator", "Record new" y ejecución por test desde el gutter.

### 6.2 Codegen

```bash
# Graba acciones y genera código TypeScript
npx playwright codegen https://www.saucedemo.com

# Emular dispositivo
npx playwright codegen --device="iPhone 15" https://www.saucedemo.com

# Viewport personalizado
npx playwright codegen --viewport-size="1280,720" https://www.saucedemo.com

# Guardar sesión tras hacer login a mano...
npx playwright codegen --save-storage=.auth/manual.json https://www.saucedemo.com
# ...y reutilizarla después
npx playwright codegen --load-storage=.auth/manual.json https://www.saucedemo.com/inventory.html

# Generar en un archivo directamente
npx playwright codegen -o tests/ui/recorded.spec.ts https://www.saucedemo.com
```

> [!WARNING]
> Codegen es un **acelerador**, no un generador de framework. El código grabado debe refactorizarse a Page Objects (Módulo 11) antes de entrar al repositorio.

### 6.3 Trace Viewer

El trace es una "caja negra" del test: guarda snapshots del DOM antes/después de cada acción, red, consola, código fuente y tiempos.

```ts
// playwright.config.ts
use: { trace: 'on-first-retry' } // 'retain-on-failure' si no usas retries
```

```bash
# Abrir un trace local
npx playwright show-trace test-results/login-chromium-retry1/trace.zip

# Forzar trace en una ejecución puntual
npx playwright test --trace on
```

| Pestaña | Qué inspeccionar |
|---|---|
| **Actions** | Línea de tiempo de cada acción y su duración. |
| **Before / After** | Snapshot del DOM navegable (puedes inspeccionarlo con DevTools). |
| **Network** | Peticiones, cabeceras, payloads y tiempos. |
| **Console** | `console.log` y errores de la página. |
| **Source** | Línea del test que ejecutó la acción. |
| **Errors** | Stack trace del fallo. |

En CI sube `test-results/` como artefacto y abre el `trace.zip` en [trace.playwright.dev](https://trace.playwright.dev) (se procesa en el navegador, sin subir datos).

#### `test.step` para traces legibles

```ts
test('checkout', async ({ page }) => {
  await test.step('Login', async () => {
    await page.goto('/');
    // ...
  });
  await test.step('Añadir producto', async () => { /* ... */ });
  await test.step('Pagar', async () => { /* ... */ });
});
```

Los steps aparecen agrupados en el reporte HTML, el trace y Allure.

### 6.4 Diagnóstico sistemático de tests *flaky*

Un test *flaky* pasa y falla sin cambios en el código. Es el mayor enemigo de la confianza en una suite.

```bash
# 1. Reproducir: ejecutar muchas veces en paralelo para forzar la carrera
npx playwright test cart.spec.ts --repeat-each=30 --workers=6 --retries=0

# 2. Ralentizar la CPU/red no está en la CLI, pero puedes aumentar la presión con más workers
npx playwright test cart.spec.ts --repeat-each=30 --workers=12

# 3. Capturar trace de TODAS las ejecuciones para comparar una que pasa con una que falla
npx playwright test cart.spec.ts --repeat-each=30 --trace=on
```

| Síntoma en el trace | Causa probable | Solución |
|---|---|---|
| La acción ocurre antes de que la UI responda | Aserción síncrona o `isVisible()` puntual | Web-first assertion (`await expect(...)`). |
| Click sobre un elemento que luego se re-renderiza | Hidratación de React/Angular aún no terminada | Esperar a un indicador de "listo" o a la respuesta de API. |
| Falla solo en paralelo | Datos compartidos entre tests | Datos únicos por test (`Date.now()`, faker) y seeding por API. |
| Falla solo en CI | Recursos limitados / timeouts ajustados | Menos workers en CI, `test.slow()` justificado, revisar `actionTimeout`. |
| `strict mode violation` intermitente | Elementos duplicados durante transiciones | Localizador más específico o esperar a que desaparezca el anterior. |
| Falla a cierta hora / fecha | Dependencia del reloj real | `page.clock` (Módulo 5.5). |

```ts
// Detectar errores de consola o JS no capturados que suelen preceder a un flaky
test.beforeEach(async ({ page }) => {
  page.on('pageerror', (err) => { throw new Error(`Error JS no capturado: ${err.message}`); });
  page.on('console', (msg) => {
    if (msg.type() === 'error') console.warn(`[console.error] ${msg.text()}`);
  });
});
```

> [!IMPORTANT]
> Los `retries` **ocultan** los flaky, no los arreglan. El reporte HTML marca como *flaky* los tests que pasaron tras reintentar: revísalos semanalmente y trátalos como deuda técnica con ticket.

### 🏋️ Ejercicios del Módulo 6

1. Graba con Codegen un flujo de compra en saucedemo y refactorízalo con `test.step`.
2. Provoca un fallo, ejecútalo con `--retries=1` e identifica la causa en el Trace Viewer.

---

## Módulo 7: Gestión de Estado, Storage y Autenticación Avanzada

### 7.1 Local Storage vs Session Storage vs Cookies

| Mecanismo | Persistencia | Ámbito | Se incluye en `storageState` |
|---|---|---|---|
| **Cookies** | Según `expires` | Dominio | ✅ |
| **localStorage** | Indefinida | Origen | ✅ |
| **sessionStorage** | Hasta cerrar la pestaña | Pestaña + origen | ❌ |
| **IndexedDB** | Indefinida | Origen | ✅ con `indexedDB: true` |

```ts
test('manipular storage', async ({ page, context }) => {
  await page.goto('https://www.saucedemo.com');

  // Escribir/leer localStorage
  await page.evaluate(() => localStorage.setItem('feature-flag', 'on'));
  const flag = await page.evaluate(() => localStorage.getItem('feature-flag'));
  expect(flag).toBe('on');

  // sessionStorage: igual, pero desaparece al cerrar la pestaña
  await page.evaluate(() => sessionStorage.setItem('wizard-step', '2'));

  // Cookies vía API de contexto (no necesita evaluate)
  await context.addCookies([{ name: 'session-username', value: 'standard_user', url: 'https://www.saucedemo.com' }]);
  const cookies = await context.cookies();
  expect(cookies.some((c) => c.name === 'session-username')).toBe(true);

  await context.clearCookies();
});
```

### 7.2 Autenticación global con `storageState`

Hacer login por UI en cada test es lento y frágil. El patrón recomendado es:

```text
┌─────────────────┐   genera    ┌───────────────────┐   inyecta   ┌──────────────────┐
│ auth.setup.ts   │ ──────────► │ .auth/user.json   │ ──────────► │ tests chromium,  │
│ (proyecto setup)│             │ cookies + storage │             │ firefox, webkit  │
└─────────────────┘             └───────────────────┘             └──────────────────┘
```

```ts
// tests/auth.setup.ts
import { test as setup, expect } from '@playwright/test';
import { env } from '@core/config/env';

const authFile = '.auth/user.json';

setup('autenticar usuario estándar', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(env.user.username);
  await page.getByPlaceholder('Password').fill(env.user.password);
  await page.getByRole('button', { name: 'Login' }).click();

  // Espera a un indicador de "logueado" antes de guardar el estado:
  // si guardas demasiado pronto, las cookies pueden no existir aún.
  await expect(page.getByText('Products')).toBeVisible();

  await page.context().storageState({ path: authFile });
});
```

```ts
// playwright.config.ts (extracto)
projects: [
  { name: 'setup', testMatch: /.*\.setup\.ts/ },
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'], storageState: '.auth/user.json' },
    dependencies: ['setup'],
  },
],
```

```ts
// tests/ui/inventory.spec.ts — ya empieza logueado
test('ver catálogo sin login', async ({ page }) => {
  await page.goto('/inventory.html');
  await expect(page.getByTestId('inventory-list')).toBeVisible();
});

// Opt-out: un test que necesita estar deslogueado
test.describe('login', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('credenciales inválidas', async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByTestId('error')).toContainText('locked out');
  });
});
```

### 7.3 Múltiples roles

```ts
// tests/auth.setup.ts
const roles = [
  { name: 'admin', user: 'admin_user', file: '.auth/admin.json' },
  { name: 'viewer', user: 'viewer_user', file: '.auth/viewer.json' },
] as const;

for (const role of roles) {
  setup(`autenticar ${role.name}`, async ({ page }) => {
    // ... login con role.user
    await page.context().storageState({ path: role.file });
  });
}
```

```ts
// Un test que usa dos roles a la vez (p. ej. admin aprueba lo que creó un viewer)
test('flujo de aprobación', async ({ browser }) => {
  const adminCtx = await browser.newContext({ storageState: '.auth/admin.json' });
  const viewerCtx = await browser.newContext({ storageState: '.auth/viewer.json' });
  const admin = await adminCtx.newPage();
  const viewer = await viewerCtx.newPage();

  // ... interacción entre ambos

  await adminCtx.close();
  await viewerCtx.close();
});
```

### 7.4 Login por API (aún más rápido)

```ts
// tests/auth.setup.ts — login vía API y guardado del estado del request context
setup('autenticar vía API', async ({ request }) => {
  const res = await request.post('/api/login', {
    data: { username: env.user.username, password: env.user.password },
  });
  expect(res.ok()).toBeTruthy();
  // Las cookies Set-Cookie quedan en el request context
  await request.storageState({ path: '.auth/user.json' });
});
```

### 7.5 Restaurar `sessionStorage`

`storageState` no guarda `sessionStorage`. Si tu app guarda el token ahí, guárdalo a mano y reinyéctalo con `addInitScript` (se ejecuta antes que cualquier script de la página):

```ts
// En el setup: guardar
const session = await page.evaluate(() => JSON.stringify(sessionStorage));
await fs.writeFile('.auth/session.json', session, 'utf-8');

// En el test o en una fixture: restaurar ANTES de navegar
const saved = await fs.readFile('.auth/session.json', 'utf-8');
await context.addInitScript((data: string) => {
  if (window.location.hostname === 'app.example.com') {
    for (const [key, value] of Object.entries(JSON.parse(data) as Record<string, string>)) {
      window.sessionStorage.setItem(key, value);
    }
  }
}, saved);
```

### 7.6 Autenticación por worker (cuentas distintas en paralelo)

Si los tests **modifican** el estado del usuario (carrito, preferencias), compartir una sola cuenta entre workers provoca colisiones. Solución: una cuenta por worker.

```ts
// src/fixtures/auth.fixtures.ts
import { test as base } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

export const test = base.extend<object, { workerStorageState: string }>({
  storageState: ({ workerStorageState }, use) => use(workerStorageState),

  workerStorageState: [async ({ browser }, use, workerInfo) => {
    const file = path.resolve(`.auth/worker-${workerInfo.parallelIndex}.json`);
    if (!fs.existsSync(file)) {
      const page = await browser.newPage({ storageState: undefined });
      // Cada worker usa su propia cuenta: qa_user_0, qa_user_1, ...
      await page.goto('https://app.example.com/login');
      await page.getByLabel('Usuario').fill(`qa_user_${workerInfo.parallelIndex}`);
      await page.getByLabel('Contraseña').fill(process.env.QA_PASSWORD ?? '');
      await page.getByRole('button', { name: 'Entrar' }).click();
      await page.waitForURL('**/dashboard');
      await page.context().storageState({ path: file });
      await page.close();
    }
    await use(file);
  }, { scope: 'worker' }],
});
```

### 🏋️ Ejercicios del Módulo 7

1. Implementa el proyecto `setup` para saucedemo y mide la diferencia de tiempo frente a login por UI en 10 tests.
2. Crea dos roles y un test que use ambos contextos simultáneamente.

---

## Módulo 8: Pruebas de API, Intercepción de Red y Mocking

### 8.1 El fixture `request` (`APIRequestContext`)

Usaremos [Restful-Booker](https://restful-booker.herokuapp.com/apidoc/index.html) como API de práctica.

```ts
// src/api/types.ts — contratos tipados de la API
export interface BookingDates {
  checkin: string;   // YYYY-MM-DD
  checkout: string;
}

export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds?: string;
}

export interface CreateBookingResponse {
  bookingid: number;
  booking: Booking;
}

export interface AuthResponse {
  token: string;
}
```

```ts
// tests/api/booking.spec.ts
import { test, expect } from '@playwright/test';
import type { Booking, CreateBookingResponse, AuthResponse } from '../../src/api/types';

test.use({ baseURL: 'https://restful-booker.herokuapp.com' });

const newBooking: Booking = {
  firstname: 'Ada',
  lastname: 'Lovelace',
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: '2026-06-01', checkout: '2026-06-05' },
  additionalneeds: 'Breakfast',
};

test.describe('Booking API', () => {
  test('GET con query params', async ({ request }) => {
    const res = await request.get('/booking', { params: { firstname: 'Ada' } });
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('application/json');
  });

  test('CRUD completo', async ({ request }) => {
    // CREATE
    const createRes = await request.post('/booking', { data: newBooking });
    expect(createRes.ok()).toBeTruthy();
    // json() devuelve Promise<any>: lo tipamos explícitamente con el contrato
    const created = (await createRes.json()) as CreateBookingResponse;
    expect(created.booking).toMatchObject(newBooking);

    // AUTH
    const authRes = await request.post('/auth', { data: { username: 'admin', password: 'password123' } });
    const { token } = (await authRes.json()) as AuthResponse;

    // UPDATE (PUT requiere token en cookie)
    const updated: Booking = { ...newBooking, totalprice: 200 };
    const putRes = await request.put(`/booking/${created.bookingid}`, {
      data: updated,
      headers: { Cookie: `token=${token}` },
    });
    expect(putRes.status()).toBe(200);
    expect(((await putRes.json()) as Booking).totalprice).toBe(200);

    // DELETE
    const delRes = await request.delete(`/booking/${created.bookingid}`, {
      headers: { Cookie: `token=${token}` },
    });
    expect(delRes.status()).toBe(201); // así lo define esta API

    // VERIFY
    const getRes = await request.get(`/booking/${created.bookingid}`);
    expect(getRes.status()).toBe(404);
  });
});
```

### 8.2 Cliente de API reutilizable

```ts
// src/core/api/BaseApiClient.ts
import { type APIRequestContext, type APIResponse, expect } from '@playwright/test';

export class ApiError extends Error {
  constructor(public readonly status: number, public readonly body: string, endpoint: string) {
    super(`[API] ${endpoint} → ${status}: ${body.slice(0, 300)}`);
  }
}

/** Cliente genérico: no conoce ningún dominio, solo HTTP + tipado + errores. */
export abstract class BaseApiClient {
  protected constructor(
    protected readonly request: APIRequestContext,
    private readonly defaultHeaders: Record<string, string> = {},
  ) {}

  protected async send<T>(
    method: 'get' | 'post' | 'put' | 'patch' | 'delete',
    endpoint: string,
    options: { data?: unknown; params?: Record<string, string | number>; headers?: Record<string, string>; expectedStatus?: number } = {},
  ): Promise<T> {
    const response: APIResponse = await this.request[method](endpoint, {
      data: options.data,
      params: options.params,
      headers: { ...this.defaultHeaders, ...options.headers },
    });

    if (options.expectedStatus !== undefined) {
      expect(response.status(), `Status inesperado en ${method.toUpperCase()} ${endpoint}`).toBe(options.expectedStatus);
    } else if (!response.ok()) {
      throw new ApiError(response.status(), await response.text(), endpoint);
    }

    const text = await response.text();
    return (text ? JSON.parse(text) : undefined) as T;
  }
}
```

```ts
// src/api/BookingClient.ts
import type { APIRequestContext } from '@playwright/test';
import { BaseApiClient } from '@core/api/BaseApiClient';
import type { AuthResponse, Booking, CreateBookingResponse } from './types';

export class BookingClient extends BaseApiClient {
  private token?: string;

  constructor(request: APIRequestContext) {
    super(request, { Accept: 'application/json' });
  }

  async authenticate(username: string, password: string): Promise<void> {
    const { token } = await this.send<AuthResponse>('post', '/auth', { data: { username, password } });
    this.token = token;
  }

  create(booking: Booking): Promise<CreateBookingResponse> {
    return this.send<CreateBookingResponse>('post', '/booking', { data: booking });
  }

  get(id: number): Promise<Booking> {
    return this.send<Booking>('get', `/booking/${id}`);
  }

  async delete(id: number): Promise<void> {
    if (!this.token) throw new Error('Llama a authenticate() antes de delete()');
    await this.send<void>('delete', `/booking/${id}`, { headers: { Cookie: `token=${this.token}` }, expectedStatus: 201 });
  }
}
```

#### Bearer tokens

```ts
// Contexto de API independiente con cabeceras globales
const api = await playwright.request.newContext({
  baseURL: process.env.API_URL,
  extraHTTPHeaders: { Authorization: `Bearer ${process.env.API_TOKEN}` },
});
```

### 8.3 Intercepción de red con `page.route()`

```ts
test.describe('mocking de red', () => {
  test('mock de respuesta 200', async ({ page }) => {
    // El route se registra ANTES de navegar
    await page.route('**/api/v1/fruits', (route) =>
      route.fulfill({ status: 200, json: [{ name: 'Playwright-fruit', id: 99 }] }),
    );
    await page.goto('https://demo.playwright.dev/api-mocking');
    await expect(page.getByText('Playwright-fruit')).toBeVisible();
  });

  test('modificar la respuesta real', async ({ page }) => {
    await page.route('**/api/v1/fruits', async (route) => {
      const response = await route.fetch();           // llama al backend real
      const json = (await response.json()) as Array<{ name: string; id: number }>;
      json.push({ name: 'Injected', id: 100 });
      await route.fulfill({ response, json });        // mantiene headers/status
    });
    await page.goto('https://demo.playwright.dev/api-mocking');
    await expect(page.getByText('Injected')).toBeVisible();
  });

  test('resiliencia ante 500', async ({ page }) => {
    await page.route('**/api/v1/fruits', (route) =>
      route.fulfill({ status: 500, body: 'Internal Server Error' }),
    );
    await page.goto('https://demo.playwright.dev/api-mocking');
    // Aquí validarías el mensaje de error amigable de tu app
  });

  test('modificar la petición', async ({ page }) => {
    await page.route('**/api/**', (route) =>
      route.continue({ headers: { ...route.request().headers(), 'x-test-run': 'true' } }),
    );
  });
});
```

#### Bloquear recursos innecesarios

```ts
// Acelera los tests bloqueando analítica, anuncios e imágenes
test.beforeEach(async ({ page }) => {
  await page.route(/(google-analytics|googletagmanager|doubleclick|hotjar)/, (route) => route.abort());
  await page.route('**/*.{png,jpg,jpeg,gif,webp,woff2}', (route) => route.abort());
});
```

#### HAR: grabar y reproducir tráfico

```ts
test('replay desde HAR', async ({ page }) => {
  // update: true graba el HAR la primera vez; luego ponlo a false para reproducir
  await page.routeFromHAR('src/data/hars/fruits.har', {
    url: '**/api/v1/fruits',
    update: false,
  });
  await page.goto('https://demo.playwright.dev/api-mocking');
});
```

#### Esperar y validar llamadas del frontend

```ts
test('el frontend envía el payload correcto', async ({ page }) => {
  await page.goto('/checkout');
  const requestPromise = page.waitForRequest((req) => req.url().endsWith('/api/orders') && req.method() === 'POST');
  await page.getByRole('button', { name: 'Place order' }).click();
  const req = await requestPromise;

  const payload = req.postDataJSON() as { items: unknown[] };
  expect(payload.items).toHaveLength(2);
});
```

### 8.4 📝 Caso de estudio: Seeding API → Validación UI → Teardown API

```ts
// tests/ui/booking-e2e.spec.ts
import { test, expect } from '@playwright/test';
import { BookingClient } from '../../src/api/BookingClient';
import type { Booking } from '../../src/api/types';

test.describe('Reserva creada por API visible en UI', () => {
  let client: BookingClient;
  let bookingId: number;

  const seed: Booking = {
    firstname: `QA-${Date.now()}`,   // dato único → sin colisiones en paralelo
    lastname: 'Automation',
    totalprice: 321,
    depositpaid: true,
    bookingdates: { checkin: '2026-07-01', checkout: '2026-07-03' },
  };

  test.beforeEach(async ({ playwright }) => {
    // Contexto de API propio, independiente del baseURL de la UI
    const request = await playwright.request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
    client = new BookingClient(request);
    await client.authenticate('admin', 'password123');
    ({ bookingid: bookingId } = await client.create(seed));   // 1. SEEDING
  });

  test('la reserva aparece en el panel', async ({ page }) => {
    // 2. VALIDACIÓN EN UI (adapta la URL a tu aplicación real)
    await page.goto(`https://automationintesting.online/admin`);
    // ... login admin y búsqueda de seed.firstname
    // await expect(page.getByText(seed.firstname)).toBeVisible();
    expect(bookingId).toBeGreaterThan(0);
  });

  test.afterEach(async () => {
    // 3. TEARDOWN: se ejecuta aunque el test falle → entorno limpio
    await client.delete(bookingId);
  });
});
```

> [!TIP]
> En el Módulo 11 convertiremos este `beforeEach/afterEach` en un **fixture** que hace seeding y teardown automáticamente.

### 8.5 Validación de contrato con zod

Un `as Booking` **no valida nada en runtime**: si la API devuelve `totalprice: "150"` (string), el test sigue como si nada. Valida el contrato con un esquema:

```ts
// src/api/schemas.ts
import { z } from 'zod';

export const BookingSchema = z.object({
  firstname: z.string().min(1),
  lastname: z.string().min(1),
  totalprice: z.number().int().nonnegative(),
  depositpaid: z.boolean(),
  bookingdates: z.object({
    checkin: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    checkout: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  }),
  additionalneeds: z.string().optional(),
}).strict(); // falla si aparecen campos no documentados

export const CreateBookingResponseSchema = z.object({
  bookingid: z.number().int().positive(),
  booking: BookingSchema,
});

// El tipo se DERIVA del esquema: una sola fuente de verdad
export type BookingDto = z.infer<typeof BookingSchema>;
```

```ts
test('contrato de POST /booking', async ({ request }) => {
  const res = await request.post('/booking', { data: newBooking });
  expect(res.status()).toBe(200);

  const parsed = CreateBookingResponseSchema.safeParse(await res.json());
  // Mensaje de error legible con la ruta exacta del campo inválido
  expect(parsed.success, parsed.success ? '' : JSON.stringify(parsed.error.issues, null, 2)).toBe(true);
});
```

> [!TIP]
> Integra la validación dentro de `BaseApiClient.send()` pasando el esquema como parámetro: cada llamada queda validada automáticamente y el tipo de retorno se infiere del esquema.

```ts
// Variante de send() con esquema
protected async sendValidated<S extends z.ZodTypeAny>(
  method: 'get' | 'post' | 'put' | 'patch' | 'delete',
  endpoint: string,
  schema: S,
  options: { data?: unknown } = {},
): Promise<z.infer<S>> {
  const raw = await this.send<unknown>(method, endpoint, options);
  return schema.parse(raw);
}
```

### 🏋️ Ejercicios del Módulo 8

1. Implementa `BookingClient.update()` y `partialUpdate()` (PATCH) con tests.
2. Mockea `/api/v1/fruits` con una lista vacía y valida el *empty state*.
3. Bloquea todas las imágenes y mide la mejora de tiempo con `--repeat-each=5`.

---

## Módulo 9: Visual Testing & Aserciones Visuales

### 9.1 Regresión visual

```ts
// tests/visual/home.spec.ts
import { test, expect } from '@playwright/test';

test.describe('regresión visual', { tag: '@visual' }, () => {
  test('página de login', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    // Primera ejecución: crea el baseline en home.spec.ts-snapshots/
    // Siguientes: compara píxel a píxel contra el baseline
    await expect(page).toHaveScreenshot('login.png');
  });

  test('componente aislado con tolerancia', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(page.locator('.inventory_item').first()).toHaveScreenshot('product-card.png', {
      maxDiffPixelRatio: 0.02, // hasta un 2 % de píxeles distintos
      threshold: 0.2,          // sensibilidad de color por píxel (0 = estricto, 1 = laxo)
    });
  });

  test('enmascarar contenido dinámico', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(page).toHaveScreenshot('inventory.png', {
      fullPage: true,
      mask: [page.locator('.inventory_item_price')], // precios cambiantes
      animations: 'disabled',                         // congela CSS animations
      caret: 'hide',                                  // oculta el cursor de texto
    });
  });
});
```

### 9.2 Estabilizar snapshots

```ts
// CSS inyectado solo durante la captura: oculta lo que cambia en cada ejecución
await expect(page).toHaveScreenshot({
  stylePath: 'src/data/visual/hide-dynamic.css',
});
```

```css
/* src/data/visual/hide-dynamic.css */
.timestamp, .ad-banner, [data-test="live-chat"] { visibility: hidden !important; }
```

### 9.3 Multiplataforma y actualización

Los snapshots se nombran por proyecto y SO: `login-chromium-win32.png`, `login-chromium-linux.png`. Una fuente renderiza distinto en Windows y Linux, así que:

> [!IMPORTANT]
> Genera y compara los baselines **en el mismo entorno** que CI, idealmente con la imagen Docker oficial de Playwright.

```bash
# Actualizar baselines tras un cambio visual intencionado
npx playwright test --update-snapshots

# Solo los que fallaron
npx playwright test --update-snapshots=changed

# Generar baselines de Linux desde Windows/Mac con Docker
docker run --rm -v ${PWD}:/app -w /app mcr.microsoft.com/playwright:v1.56.0-noble \
  npx playwright test --grep @visual --update-snapshots
```

```ts
// playwright.config.ts: plantilla de ruta personalizada para los snapshots
snapshotPathTemplate: '{testDir}/__screenshots__/{projectName}/{testFilePath}/{arg}{ext}',
```

### 9.4 Aserciones de estructura: ARIA snapshots

Una alternativa a los screenshots, inmune a cambios de fuente, color o SO: comparar el **árbol de accesibilidad** en YAML.

```ts
test('estructura del login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await expect(page.locator('form')).toMatchAriaSnapshot(`
    - textbox "Username"
    - textbox "Password"
    - button "Login"
  `);
});
```

> Genera el snapshot inicial con el botón **"Pick locator" → "Aria snapshot"** del modo UI o de Codegen, o con `npx playwright test --update-snapshots`.

### 9.5 Testing de accesibilidad con axe-core

```bash
npm i -D @axe-core/playwright
```

```ts
// tests/a11y/accessibility.spec.ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('accesibilidad WCAG 2.1 AA', { tag: '@a11y' }, () => {
  test('login sin violaciones', async ({ page }, testInfo) => {
    await page.goto('https://www.saucedemo.com');

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .exclude('.third-party-widget') // componentes ajenos que no controlas
      .analyze();

    // Adjunta el informe completo para el equipo de desarrollo
    await testInfo.attach('axe-results', { body: JSON.stringify(results.violations, null, 2), contentType: 'application/json' });

    // Mensaje legible: regla + nº de nodos afectados
    const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} nodos`);
    expect(summary).toEqual([]);
  });
});
```

| Impacto axe | Acción recomendada |
|---|---|
| `critical` / `serious` | Bloquear el merge. |
| `moderate` | Ticket en el sprint. |
| `minor` | Backlog. |

### 🏋️ Ejercicios del Módulo 9

1. Crea baselines del inventario en `chromium` y `webkit`.
2. Cambia el CSS de un botón con `page.addStyleTag` y comprueba el diff en el reporte HTML.

---

## Módulo 10: Manejo de Datos, Utilidades Externas y Logging

### 10.1 Parametrización con colecciones TypeScript

```ts
// tests/ui/login-data.spec.ts
import { test, expect } from '@playwright/test';

interface LoginCase {
  readonly id: string;
  readonly username: string;
  readonly password: string;
  readonly expectedError?: string;
}

const cases: readonly LoginCase[] = [
  { id: 'valid', username: 'standard_user', password: 'secret_sauce' },
  { id: 'locked', username: 'locked_out_user', password: 'secret_sauce', expectedError: 'locked out' },
  { id: 'wrong-pass', username: 'standard_user', password: 'bad', expectedError: 'do not match' },
  { id: 'empty', username: '', password: '', expectedError: 'Username is required' },
];

test.use({ storageState: { cookies: [], origins: [] } });

// Un test por caso: títulos únicos → reportes claros y paralelización
for (const c of cases) {
  test(`login: ${c.id}`, async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill(c.username);
    await page.getByPlaceholder('Password').fill(c.password);
    await page.getByRole('button', { name: 'Login' }).click();

    if (c.expectedError) {
      await expect(page.getByTestId('error')).toContainText(c.expectedError);
    } else {
      await expect(page).toHaveURL(/inventory/);
    }
  });
}
```

### 10.2 Datos desde JSON

`src/data/users.json`:

```json
{
  "qa":      { "standard": { "username": "standard_user", "password": "secret_sauce" } },
  "staging": { "standard": { "username": "stg_user",      "password": "stg_pass" } }
}
```

```ts
// src/data/users.ts — acceso tipado por entorno y rol (diccionario)
import raw from './users.json';

export interface Credentials { username: string; password: string }
type Environment = keyof typeof raw;          // 'qa' | 'staging'
type Role = keyof (typeof raw)['qa'];         // 'standard'

const users: Record<Environment, Record<Role, Credentials>> = raw;

export function getUser(role: Role, environment = (process.env.ENV ?? 'qa') as Environment): Credentials {
  const user = users[environment]?.[role];
  if (!user) throw new Error(`No hay usuario "${role}" para el entorno "${environment}"`);
  return user;
}
```

### 10.3 Datos desde CSV

```ts
// src/utils/csv.ts
import fs from 'node:fs';
import { parse } from 'csv-parse/sync';

/** Lee un CSV con cabeceras y lo devuelve como array tipado. */
export function readCsv<T extends Record<string, string>>(filePath: string): T[] {
  const content = fs.readFileSync(filePath, 'utf-8');
  return parse(content, { columns: true, skip_empty_lines: true, trim: true }) as T[];
}
```

`src/data/products.csv`:

```csv
name,price
Sauce Labs Backpack,29.99
Sauce Labs Bike Light,9.99
Sauce Labs Onesie,7.99
```

```ts
import path from 'node:path';
import { readCsv } from '../../src/utils/csv';

type ProductRow = { name: string; price: string };
const products = readCsv<ProductRow>(path.resolve(__dirname, '../../src/data/products.csv'));

for (const p of products) {
  test(`precio de ${p.name}`, async ({ page }) => {
    await page.goto('/inventory.html');
    const item = page.getByTestId('inventory-item').filter({ hasText: p.name });
    await expect(item.getByTestId('inventory-item-price')).toHaveText(`$${p.price}`);
  });
}
```

### 10.4 Utilidad de Excel (`exceljs`)

```ts
// src/utils/excel.ts
import ExcelJS from 'exceljs';

export type SheetRow = Record<string, string | number | boolean | null>;

export class ExcelUtil {
  /** Lee una hoja usando la primera fila como cabecera. */
  static async read(filePath: string, sheetName: string): Promise<SheetRow[]> {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const sheet = workbook.getWorksheet(sheetName);
    if (!sheet) throw new Error(`Hoja "${sheetName}" no encontrada en ${filePath}`);

    const headers: string[] = [];
    sheet.getRow(1).eachCell((cell, col) => { headers[col] = String(cell.value ?? ''); });

    const rows: SheetRow[] = [];
    sheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) return;
      const obj: SheetRow = {};
      row.eachCell({ includeEmpty: true }, (cell, col) => {
        const key = headers[col];
        if (!key) return;
        const v = cell.value;
        obj[key] = typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean' ? v : v === null ? null : String(v);
      });
      rows.push(obj);
    });
    return rows;
  }

  /** Escribe resultados (p. ej. un reporte de ejecución) en un nuevo xlsx. */
  static async write(filePath: string, sheetName: string, rows: SheetRow[]): Promise<void> {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet(sheetName);
    const first = rows[0];
    if (!first) throw new Error('No hay filas que escribir');

    sheet.columns = Object.keys(first).map((key) => ({ header: key, key, width: 20 }));
    sheet.addRows(rows);
    sheet.getRow(1).font = { bold: true };
    await workbook.xlsx.writeFile(filePath);
  }
}
```

> [!NOTE]
> La lectura de datos es **asíncrona**, pero la generación de tests en un bucle `for` es síncrona. Para Excel, lee los datos dentro del test o conviértelos a JSON en un script previo (`globalSetup`).

### 10.5 Datos aleatorios con Faker

```ts
// src/data/factories/userFactory.ts
import { faker } from '@faker-js/faker';

export interface CheckoutInfo { firstName: string; lastName: string; postalCode: string }

export const buildCheckoutInfo = (overrides: Partial<CheckoutInfo> = {}): CheckoutInfo => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  postalCode: faker.location.zipCode('#####'),
  ...overrides, // permite fijar campos concretos en un test
});
```

### 10.6 Logger corporativo (Winston)

```ts
// src/core/logger/logger.ts
import winston from 'winston';

const { combine, timestamp, printf, colorize, json } = winston.format;

const consoleFormat = printf(({ level, message, timestamp: ts, testTitle, step }) => {
  const ctx = [testTitle, step].filter(Boolean).join(' › ');
  return `${String(ts)} [${level}]${ctx ? ` (${String(ctx)})` : ''} ${String(message)}`;
});

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL ?? 'info',
  format: combine(timestamp({ format: 'HH:mm:ss.SSS' })),
  transports: [
    new winston.transports.Console({ format: combine(colorize(), consoleFormat) }),
    // JSON en archivo → indexable en ELK/Datadog
    new winston.transports.File({ filename: 'test-results/execution.log', format: json() }),
  ],
});

/** Logger hijo con el contexto del test: cada línea sabe a qué test pertenece. */
export const testLogger = (testTitle: string) => logger.child({ testTitle });
```

```ts
// Correlación con test.step
import { test } from '@playwright/test';
import { testLogger } from '@core/logger/logger';

test('checkout con logs', async ({ page }, testInfo) => {
  const log = testLogger(testInfo.title);

  await test.step('Abrir inventario', async () => {
    log.info('Navegando a inventario', { step: 'Abrir inventario' });
    await page.goto('/inventory.html');
  });

  log.debug('Test finalizado', { project: testInfo.project.name, retry: testInfo.retry });
});
```

### 🏋️ Ejercicios del Módulo 10

1. Crea un Excel con 5 usuarios y genera un test por fila (convierte a JSON en `globalSetup`).
2. Añade un transporte de Winston que escriba un archivo por worker (`testInfo.workerIndex`).

---

## Módulo 11: Arquitectura de Software, Patrones de Diseño y Fixtures

### 11.1 Capas del framework

```text
┌──────────────────────────────────────────────────────────────┐
│ tests/            ¿QUÉ se valida?  (escenarios + aserciones) │
├──────────────────────────────────────────────────────────────┤
│ fixtures/         ¿CÓMO se inyecta? (test.extend)            │
├──────────────────────────────────────────────────────────────┤
│ pages/  api/      ¿CÓMO se interactúa con la app? (dominio)  │
├──────────────────────────────────────────────────────────────┤
│ core/             Infraestructura genérica (env, logger,     │
│                   BaseApiClient, AI client) — reutilizable   │
│                   en CUALQUIER proyecto                      │
└──────────────────────────────────────────────────────────────┘
        Regla: las dependencias solo apuntan hacia ABAJO.
```

| Capa | Puede importar | Nunca debe |
|---|---|---|
| `tests/` | fixtures, pages, data | Contener localizadores o lógica HTTP |
| `fixtures/` | pages, api, core | Contener aserciones de negocio |
| `pages/`, `api/` | core | Importar desde `tests/` |
| `core/` | librerías externas | Conocer la aplicación bajo prueba |

### 11.2 Page Object Model tipado

```ts
// src/pages/BasePage.ts
import { type Locator, type Page, expect } from '@playwright/test';
import { logger } from '@core/logger/logger';

export abstract class BasePage {
  /** Ruta relativa al baseURL; cada página concreta la define. */
  protected abstract readonly path: string;

  constructor(protected readonly page: Page) {}

  async open(): Promise<this> {
    logger.info(`Navegando a ${this.path}`);
    await this.page.goto(this.path);
    await this.waitUntilLoaded();
    return this;
  }

  /** Cada página define su "señal de carga" (elemento ancla). */
  protected abstract waitUntilLoaded(): Promise<void>;

  protected async safeClick(locator: Locator, description: string): Promise<void> {
    logger.debug(`Click en ${description}`);
    await locator.click();
  }

  async expectUrl(pattern: RegExp): Promise<void> {
    await expect(this.page).toHaveURL(pattern);
  }
}
```

```ts
// src/pages/LoginPage.ts
import { type Locator, type Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { InventoryPage } from './InventoryPage';
import type { Credentials } from '@data/users';

export class LoginPage extends BasePage {
  protected readonly path = '/';

  // Localizadores: readonly y definidos UNA vez en el constructor
  readonly username: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.submit = page.getByRole('button', { name: 'Login' });
    this.error = page.getByTestId('error');
  }

  protected async waitUntilLoaded(): Promise<void> {
    await expect(this.submit).toBeVisible();
  }

  /** Acción de éxito: devuelve la siguiente página (fluent navigation). */
  async loginAs(credentials: Credentials): Promise<InventoryPage> {
    await this.fill(credentials);
    return new InventoryPage(this.page).verifyLoaded();
  }

  /** Acción de error: se queda en la misma página. */
  async loginExpectingError(credentials: Credentials): Promise<this> {
    await this.fill(credentials);
    return this;
  }

  async expectError(text: string | RegExp): Promise<void> {
    await expect(this.error).toContainText(text);
  }

  private async fill({ username, password }: Credentials): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.safeClick(this.submit, 'botón Login');
  }
}
```

```ts
// src/pages/InventoryPage.ts
import { type Locator, type Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage extends BasePage {
  protected readonly path = '/inventory.html';
  readonly items: Locator;
  readonly cartBadge: Locator;
  readonly sortSelect: Locator;

  constructor(page: Page) {
    super(page);
    this.items = page.getByTestId('inventory-item');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.sortSelect = page.getByTestId('product-sort-container');
  }

  protected async waitUntilLoaded(): Promise<void> {
    await expect(this.items.first()).toBeVisible();
  }

  async verifyLoaded(): Promise<this> {
    await this.waitUntilLoaded();
    return this;
  }

  item(name: string): Locator {
    return this.items.filter({ hasText: name });
  }

  async addToCart(...names: string[]): Promise<this> {
    for (const name of names) {
      await this.item(name).getByRole('button', { name: 'Add to cart' }).click();
    }
    return this;
  }

  async sortBy(option: SortOption): Promise<this> {
    await this.sortSelect.selectOption(option);
    return this;
  }

  async prices(): Promise<number[]> {
    const texts = await this.items.getByTestId('inventory-item-price').allInnerTexts();
    return texts.map((t) => Number(t.replace('$', '')));
  }

  async expectCartCount(count: number): Promise<void> {
    await expect(this.cartBadge).toHaveText(String(count));
  }
}
```

> [!NOTE]
> **¿Aserciones en el Page Object?** Este curso permite métodos `expectX()` de *estado de la página* (reutilizables), pero las **aserciones de negocio** del escenario viven en el test.

### 11.3 Patrones de diseño aplicados

#### Single Responsibility Principle

Cada clase tiene **un motivo para cambiar**: `LoginPage` cambia si cambia el login; `BookingClient` si cambia la API; `logger` si cambia la estrategia de logs. Un test nunca debería romperse por un cambio en una capa que no usa.

#### Strategy Pattern: autenticación intercambiable

```ts
// src/core/auth/AuthStrategy.ts
import type { BrowserContext, Page } from '@playwright/test';

export interface AuthStrategy {
  readonly name: string;
  authenticate(context: BrowserContext, page: Page): Promise<void>;
}
```

```ts
// src/core/auth/strategies.ts
import type { BrowserContext, Page } from '@playwright/test';
import type { AuthStrategy } from './AuthStrategy';
import { LoginPage } from '@pages/LoginPage';
import { env } from '@core/config/env';

export class UiAuthStrategy implements AuthStrategy {
  readonly name = 'ui';
  async authenticate(_context: BrowserContext, page: Page): Promise<void> {
    await new LoginPage(page).open().then((p) => p.loginAs(env.user));
  }
}

export class CookieAuthStrategy implements AuthStrategy {
  readonly name = 'cookie';
  async authenticate(context: BrowserContext): Promise<void> {
    // Saucedemo guarda la sesión en esta cookie: inyectarla evita la UI
    await context.addCookies([{ name: 'session-username', value: env.user.username, url: env.baseUrl }]);
  }
}

const strategies: Record<string, AuthStrategy> = {
  ui: new UiAuthStrategy(),
  cookie: new CookieAuthStrategy(),
};

/** Se selecciona por variable de entorno: AUTH_STRATEGY=cookie */
export function resolveAuthStrategy(name = process.env.AUTH_STRATEGY ?? 'cookie'): AuthStrategy {
  const strategy = strategies[name];
  if (!strategy) throw new Error(`Estrategia de auth desconocida: ${name}`);
  return strategy;
}
```

#### Factory Pattern: creación de Page Objects

```ts
// src/pages/PageFactory.ts
import type { Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { InventoryPage } from './InventoryPage';
import { CartPage } from './CartPage';         // se implementa en el ejercicio 11.1
import { CheckoutPage } from './CheckoutPage'; // se implementa en el ejercicio 11.1

const registry = {
  login: LoginPage,
  inventory: InventoryPage,
  cart: CartPage,
  checkout: CheckoutPage,
} as const;

type PageKey = keyof typeof registry;
type PageInstance<K extends PageKey> = InstanceType<(typeof registry)[K]>;

/** Crea Page Objects de forma perezosa y cacheada por página. */
export class PageFactory {
  private readonly cache = new Map<PageKey, unknown>();
  constructor(private readonly page: Page) {}

  get<K extends PageKey>(key: K): PageInstance<K> {
    if (!this.cache.has(key)) this.cache.set(key, new registry[key](this.page));
    return this.cache.get(key) as PageInstance<K>;
  }
}
```

#### Execute Around Pattern

Encapsula el "abrir → ejecutar → cerrar siempre" para que ningún test olvide liberar recursos.

```ts
// src/core/patterns/executeAround.ts
import { test, type Browser, type BrowserContext, type Page } from '@playwright/test';
import { logger } from '@core/logger/logger';

/** Ejecuta una acción en un contexto aislado que se cierra SIEMPRE. */
export async function withIsolatedPage<T>(
  browser: Browser,
  action: (page: Page, context: BrowserContext) => Promise<T>,
): Promise<T> {
  const context = await browser.newContext();
  const page = await context.newPage();
  try {
    return await action(page, context);
  } finally {
    await context.close(); // garantizado aunque la acción lance
  }
}

/** Envuelve una operación en un test.step con log de inicio, fin y duración. */
export async function timedStep<T>(name: string, body: () => Promise<T>): Promise<T> {
  return test.step(name, async () => {
    const start = Date.now();
    logger.info(`▶ ${name}`);
    try {
      return await body();
    } catch (error) {
      logger.error(`✖ ${name}: ${error instanceof Error ? error.message : String(error)}`);
      throw error;
    } finally {
      logger.info(`■ ${name} (${Date.now() - start} ms)`);
    }
  });
}
```

### 11.4 Fixtures personalizados (`test.extend`)

**Antipatrón** que eliminamos:

```ts
// ❌ Inicialización manual repetida en cada archivo
let loginPage: LoginPage;
test.beforeEach(async ({ page }) => { loginPage = new LoginPage(page); });
```

**Solución:** fixtures tipados que se crean bajo demanda y se limpian solos.

```ts
// src/fixtures/test.ts
import { test as base, expect, type APIRequestContext } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { InventoryPage } from '@pages/InventoryPage';
import { PageFactory } from '@pages/PageFactory';
import { BookingClient } from '../api/BookingClient';
import type { Booking, CreateBookingResponse } from '../api/types';
import { testLogger } from '@core/logger/logger';
import type winston from 'winston';

// Fixtures por test
interface TestFixtures {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  pages: PageFactory;
  log: winston.Logger;
  seededBooking: CreateBookingResponse;
}

// Fixtures por worker (se crean una vez por proceso → caros pero compartidos)
interface WorkerFixtures {
  apiContext: APIRequestContext;
  bookingClient: BookingClient;
}

export const test = base.extend<TestFixtures, WorkerFixtures>({
  // --- Worker scope ---
  apiContext: [async ({ playwright }, use) => {
    const ctx = await playwright.request.newContext({ baseURL: process.env.API_URL });
    await use(ctx);
    await ctx.dispose();
  }, { scope: 'worker' }],

  bookingClient: [async ({ apiContext }, use) => {
    const client = new BookingClient(apiContext);
    await client.authenticate('admin', 'password123');
    await use(client);
  }, { scope: 'worker' }],

  // --- Test scope ---
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    // Ya logueado por storageState: abrimos directamente
    const inventory = new InventoryPage(page);
    await inventory.open();
    await use(inventory);
  },

  pages: async ({ page }, use) => {
    await use(new PageFactory(page));
  },

  log: async ({}, use, testInfo) => {
    await use(testLogger(testInfo.title));
  },

  // Seeding + teardown automáticos: el test solo declara que lo necesita
  seededBooking: async ({ bookingClient }, use) => {
    const booking: Booking = {
      firstname: `QA-${Date.now()}`,
      lastname: 'Fixture',
      totalprice: 100,
      depositpaid: true,
      bookingdates: { checkin: '2026-08-01', checkout: '2026-08-02' },
    };
    const created = await bookingClient.create(booking);
    await use(created);                         // ← aquí se ejecuta el test
    await bookingClient.delete(created.bookingid); // teardown garantizado
  },
});

export { expect };
```

```ts
// tests/ui/inventory.spec.ts — tests limpios, declarativos
import { test, expect } from '@fixtures/test';

test('ordenar por precio ascendente', { tag: '@regression' }, async ({ inventoryPage }) => {
  await inventoryPage.sortBy('lohi');
  const prices = await inventoryPage.prices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('añadir dos productos', async ({ inventoryPage }) => {
  await inventoryPage.addToCart('Sauce Labs Backpack', 'Sauce Labs Bike Light');
  await inventoryPage.expectCartCount(2);
});

test('reserva sembrada existe', async ({ seededBooking, bookingClient }) => {
  const booking = await bookingClient.get(seededBooking.bookingid);
  expect(booking.lastname).toBe('Fixture');
});
```

#### Fixtures automáticos y opciones

```ts
// Fixture "auto": se ejecuta en TODOS los tests sin declararlo
export const test = base.extend<{ failureContext: void }>({
  failureContext: [async ({ page }, use, testInfo) => {
    await use();
    if (testInfo.status !== testInfo.expectedStatus) {
      await testInfo.attach('url-en-fallo', { body: page.url(), contentType: 'text/plain' });
    }
  }, { auto: true }],
});

// Fixture "option": configurable desde playwright.config.ts o test.use()
export const testWithOptions = base.extend<{ locale: string }>({
  locale: ['es-ES', { option: true }],
});
```

#### Combinar fixtures de varios módulos

```ts
import { mergeTests } from '@playwright/test';
import { test as uiTest } from './ui.fixtures';
import { test as apiTest } from './api.fixtures';

export const test = mergeTests(uiTest, apiTest);
```

### 11.5 Reglas de oro: core vs tests

1. `core/` debe poder copiarse a otro proyecto **sin modificar una línea**.
2. Ningún test contiene `page.locator(...)`: todo pasa por Page Objects o componentes.
3. Ningún Page Object conoce datos de prueba concretos: los recibe por parámetro.
4. Los datos se generan por test (únicos) o se siembran vía API; nunca se comparten mutables entre tests.
5. Un test = un comportamiento. Si el título necesita "y", probablemente son dos tests.

### 11.6 Calidad de código: ESLint, Prettier y Husky

El bug más frecuente en Playwright es **olvidar un `await`**: el test "pasa" sin validar nada. TypeScript no lo detecta; ESLint con reglas tipadas sí.

```bash
npm i -D eslint typescript-eslint eslint-plugin-playwright prettier husky lint-staged
```

```js
// eslint.config.mjs
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';

export default tseslint.config(
  { ignores: ['playwright-report/**', 'test-results/**', 'allure-*/**'] },
  ...tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',  // ← await olvidado
      '@typescript-eslint/await-thenable': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
  {
    files: ['tests/**/*.ts'],
    ...playwright.configs['flat/recommended'],
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      'playwright/no-wait-for-timeout': 'error',
      'playwright/no-focused-test': 'error',         // test.only
      'playwright/prefer-web-first-assertions': 'error',
      'playwright/no-force-option': 'warn',           // click({ force: true })
      // Prohíbe localizadores crudos en los tests: deben vivir en Page Objects
      'no-restricted-syntax': ['error', {
        selector: "CallExpression[callee.property.name='locator']",
        message: 'Usa un Page Object en lugar de page.locator() dentro de tests/.',
      }],
    },
  },
);
```

```json
// package.json (extracto)
"scripts": {
  "lint": "eslint .",
  "format": "prettier --write .",
  "prepare": "husky"
},
"lint-staged": {
  "*.ts": ["eslint --fix", "prettier --write"]
}
```

```bash
# Hook pre-commit: lint + typecheck de lo que vas a commitear
npx husky init
echo "npx lint-staged && npx tsc --noEmit" > .husky/pre-commit
```

### 🏋️ Ejercicios del Módulo 11

1. Implementa `CartPage` y `CheckoutPage` siguiendo el patrón *fluent*.
2. Añade una fixture `authenticatedPage` que use `resolveAuthStrategy()`.
3. Escribe una regla ESLint (`no-restricted-syntax`) que prohíba `page.locator` dentro de `tests/`.

---

## Módulo 12: BDD con Cucumber y Playwright

### 12.1 Gherkin

```gherkin
# features/checkout.feature
@checkout @regression
Feature: Checkout de productos
  Como cliente registrado
  Quiero comprar productos
  Para recibirlos en mi domicilio

  Background:
    Given el usuario ha iniciado sesión como "standard_user"

  @smoke
  Scenario: Compra de un producto
    When añade "Sauce Labs Backpack" al carrito
    And completa el checkout con:
      | firstName | lastName | postalCode |
      | Ada       | Lovelace | 28001      |
    Then ve el mensaje "Thank you for your order!"

  Scenario Outline: Ordenar catálogo
    When ordena los productos por "<criterio>"
    Then el primer producto es "<primero>"

    Examples:
      | criterio | primero                           |
      | az       | Sauce Labs Backpack               |
      | za       | Test.allTheThings() T-Shirt (Red) |
      | lohi     | Sauce Labs Onesie                 |
```

| Palabra clave | Propósito |
|---|---|
| `Feature` | Funcionalidad de negocio. |
| `Background` | Pasos comunes a todos los escenarios del feature. |
| `Scenario` | Un caso concreto. |
| `Scenario Outline` + `Examples` | Escenario parametrizado. |
| Data Tables | Datos estructurados para un paso. |
| `@tags` | Filtrado y hooks condicionales. |

### 12.2 Instalación y configuración

```bash
npm i -D @cucumber/cucumber ts-node multiple-cucumber-html-reporter
```

```js
// cucumber.js
module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    require: ['features/support/**/*.ts', 'features/steps/**/*.ts'],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'html:reports/cucumber/report.html',
      'json:reports/cucumber/report.json',
    ],
    parallel: 2,
    retry: 1,
  },
};
```

```json
// package.json → scripts
"bdd": "cucumber-js",
"bdd:smoke": "cucumber-js --tags @smoke"
```

### 12.3 `CustomWorld` tipado

```ts
// features/support/world.ts
import { setWorldConstructor, World, type IWorldOptions } from '@cucumber/cucumber';
import type { Browser, BrowserContext, Page } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { InventoryPage } from '../../src/pages/InventoryPage';

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;

  // Page Objects perezosos: se crean al primer uso dentro del escenario
  private _login?: LoginPage;
  private _inventory?: InventoryPage;

  constructor(options: IWorldOptions) {
    super(options);
  }

  get loginPage(): LoginPage { return (this._login ??= new LoginPage(this.page)); }
  get inventoryPage(): InventoryPage { return (this._inventory ??= new InventoryPage(this.page)); }
}

setWorldConstructor(CustomWorld);
```

### 12.4 Hooks

```ts
// features/support/hooks.ts
import { Before, After, BeforeAll, AfterAll, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, selectors, type Browser } from '@playwright/test';
import type { CustomWorld } from './world';

setDefaultTimeout(60_000);
let browser: Browser;

BeforeAll(async () => {
  // Fuera del runner de Playwright no hay playwright.config.ts:
  // el atributo de test id se registra a mano.
  selectors.setTestIdAttribute('data-test');
  browser = await chromium.launch({ headless: process.env.HEADED !== 'true' });
});

Before(async function (this: CustomWorld) {
  this.browser = browser;
  this.context = await browser.newContext({ baseURL: 'https://www.saucedemo.com' });
  await this.context.tracing.start({ screenshots: true, snapshots: true });
  this.page = await this.context.newPage();
});

// Tagged hook: solo para escenarios @mobile
Before({ tags: '@mobile' }, async function (this: CustomWorld) {
  await this.page.setViewportSize({ width: 390, height: 844 });
});

After(async function (this: CustomWorld, { result, pickle }) {
  if (result?.status === Status.FAILED) {
    // Adjunta evidencias al reporte de Cucumber
    const screenshot = await this.page.screenshot({ fullPage: true });
    this.attach(screenshot, 'image/png');
    const tracePath = `reports/traces/${pickle.name.replace(/\W+/g, '_')}.zip`;
    await this.context.tracing.stop({ path: tracePath });
    this.attach(`Trace: ${tracePath}`, 'text/plain');
  } else {
    await this.context.tracing.stop();
  }
  await this.context.close();
});

AfterAll(async () => {
  await browser.close();
});
```

### 12.5 Step definitions con POM

```ts
// features/steps/checkout.steps.ts
import { Given, When, Then, type DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { CustomWorld } from '../support/world';
import type { SortOption } from '../../src/pages/InventoryPage';

Given('el usuario ha iniciado sesión como {string}', async function (this: CustomWorld, username: string) {
  await this.loginPage.open();
  await this.loginPage.loginAs({ username, password: 'secret_sauce' });
});

When('añade {string} al carrito', async function (this: CustomWorld, product: string) {
  await this.inventoryPage.addToCart(product);
});

When('completa el checkout con:', async function (this: CustomWorld, table: DataTable) {
  // hashes() → [{ firstName: 'Ada', lastName: 'Lovelace', postalCode: '28001' }]
  const [data] = table.hashes() as Array<{ firstName: string; lastName: string; postalCode: string }>;
  if (!data) throw new Error('La tabla de checkout está vacía');

  await this.page.getByTestId('shopping-cart-link').click();
  await this.page.getByTestId('checkout').click();
  await this.page.getByTestId('firstName').fill(data.firstName);
  await this.page.getByTestId('lastName').fill(data.lastName);
  await this.page.getByTestId('postalCode').fill(data.postalCode);
  await this.page.getByTestId('continue').click();
  await this.page.getByTestId('finish').click();
});

When('ordena los productos por {string}', async function (this: CustomWorld, option: string) {
  await this.inventoryPage.sortBy(option as SortOption);
});

Then('el primer producto es {string}', async function (this: CustomWorld, name: string) {
  await expect(this.inventoryPage.items.first()).toContainText(name);
});

Then('ve el mensaje {string}', async function (this: CustomWorld, message: string) {
  await expect(this.page.getByRole('heading', { name: message })).toBeVisible();
});
```

### 12.6 Reportes consolidados

```ts
// scripts/cucumber-report.ts
import report from 'multiple-cucumber-html-reporter';

report.generate({
  jsonDir: 'reports/cucumber',
  reportPath: 'reports/cucumber/html',
  pageTitle: 'Playwright BDD Report',
  metadata: {
    browser: { name: 'chrome', version: 'latest' },
    platform: { name: process.platform },
  },
  customData: {
    title: 'Ejecución',
    data: [
      { label: 'Entorno', value: process.env.ENV ?? 'qa' },
      { label: 'Fecha', value: new Date().toISOString() },
    ],
  },
});
```

> [!TIP]
> Si prefieres mantener el runner de Playwright (fixtures, sharding, trace viewer) con sintaxis Gherkin, evalúa **`playwright-bdd`**: genera specs de Playwright a partir de los `.feature`.

### 🏋️ Ejercicios del Módulo 12

1. Escribe un feature de login con `Scenario Outline` para los 4 usuarios de saucedemo.
2. Añade un hook `@api` que siembre datos con `BookingClient` antes del escenario.

---

## Módulo 13: Reportes Avanzados y Allure Reporting

### 13.1 Reporters nativos

| Reporter | Uso ideal |
|---|---|
| `list` | Local: una línea por test. |
| `line` | CI con logs compactos. |
| `dot` | Suites enormes: un carácter por test. |
| `html` | Reporte navegable con traces, vídeos y screenshots. |
| `junit` | Integración con Jenkins, Azure DevOps, Xray, TestRail. |
| `json` | Procesamiento propio / dashboards. |
| `blob` | Fragmentos para unir tras sharding (Módulo 14). |
| `github` | Anotaciones de error en la PR de GitHub. |

```ts
reporter: [
  ['list'],
  ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ['junit', { outputFile: 'test-results/junit.xml' }],
  ['json', { outputFile: 'test-results/results.json' }],
  ['allure-playwright', { resultsDir: 'allure-results', detail: true, suiteTitle: true }],
],
```

#### Reporter personalizado

```ts
// src/core/reporters/SlackSummaryReporter.ts
import type { Reporter, FullResult, TestCase, TestResult } from '@playwright/test/reporter';

export default class SummaryReporter implements Reporter {
  private passed = 0;
  private failed: string[] = [];

  onTestEnd(test: TestCase, result: TestResult): void {
    if (result.status === 'passed') this.passed++;
    else if (result.status === 'failed' || result.status === 'timedOut') this.failed.push(test.titlePath().join(' › '));
  }

  async onEnd(result: FullResult): Promise<void> {
    const summary = `Resultado: ${result.status} · ✅ ${this.passed} · ❌ ${this.failed.length}`;
    console.log(`\n${summary}\n${this.failed.map((f) => `  - ${f}`).join('\n')}`);
    // Aquí podrías enviar el resumen a un webhook (ver Módulo 14)
  }
}
```

```ts
reporter: [['./src/core/reporters/SlackSummaryReporter.ts']],
```

### 13.2 Allure

```bash
npm i -D allure-playwright allure-js-commons allure-commandline
```

```ts
// tests/ui/checkout.spec.ts
import { test, expect } from '@fixtures/test';
import * as allure from 'allure-js-commons';

test('checkout completo', async ({ inventoryPage, page }) => {
  await allure.epic('E-Commerce');
  await allure.feature('Checkout');
  await allure.story('Compra de un producto');
  await allure.severity(allure.Severity.CRITICAL);
  await allure.owner('qa-team');
  await allure.tag('smoke');
  await allure.issue('SHOP-123', 'https://jira.example.com/browse/SHOP-123');
  await allure.tms('TC-456', 'https://testrail.example.com/index.php?/cases/view/456');

  await allure.step('Añadir producto al carrito', async () => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.expectCartCount(1);
  });

  await allure.step('Adjuntar evidencia', async () => {
    await allure.attachment('Carrito', await page.screenshot(), 'image/png');
  });
});
```

```bash
# Generar y abrir el reporte
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report

# Servidor temporal (genera + abre)
npx allure serve allure-results
```

> [!TIP]
> Para mantener el **histórico de tendencias** en CI, copia `allure-report/history` a `allure-results/history` antes de generar el siguiente reporte.

Añade información de entorno al reporte:

```ts
// playwright.config.ts
['allure-playwright', {
  environmentInfo: {
    ENV: process.env.ENV ?? 'qa',
    NODE: process.version,
    OS: process.platform,
  },
}],
```

### 🏋️ Ejercicios del Módulo 13

1. Añade metadatos Allure a 5 tests con distintas severidades y verifica el gráfico.
2. Implementa un reporter propio que genere un `summary.md` para el `GITHUB_STEP_SUMMARY`.

---

## Módulo 14: DevOps, CI/CD e Integración con GitHub Actions

### 14.1 Cómo funciona el sharding

```text
                       ┌─ shard 1/4 ─► blob-report-1 ─┐
 400 tests ─► matrix ──┼─ shard 2/4 ─► blob-report-2 ─┼─► merge-reports ─► HTML único
                       ├─ shard 3/4 ─► blob-report-3 ─┤
                       └─ shard 4/4 ─► blob-report-4 ─┘
```

Cada máquina ejecuta una fracción de los tests en paralelo; al final un job une los reportes `blob` en un único HTML.

### 14.2 Workflow completo

```yaml
# .github/workflows/playwright.yml
name: Playwright Tests

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  workflow_dispatch:
    inputs:
      env:
        description: 'Entorno'
        type: choice
        options: [qa, staging]
        default: qa
  schedule:
    - cron: '0 5 * * 1-5' # regresión nocturna L-V a las 05:00 UTC

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true # cancela ejecuciones obsoletas de la misma rama

jobs:
  test:
    timeout-minutes: 30
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false            # un shard que falla no cancela los demás
      matrix:
        shardIndex: [1, 2, 3, 4]
        shardTotal: [4]
    env:
      ENV: ${{ inputs.env || 'qa' }}
      BASE_URL: ${{ vars.BASE_URL }}
      API_URL: ${{ vars.API_URL }}
      APP_USERNAME: ${{ secrets.APP_USERNAME }}
      APP_PASSWORD: ${{ secrets.APP_PASSWORD }}

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm              # cachea ~/.npm según package-lock.json

      - run: npm ci

      - name: Type check
        run: npx tsc --noEmit

      # Caché de navegadores: la clave incluye la versión de Playwright
      - name: Get Playwright version
        id: pw
        run: echo "version=$(npx playwright --version | awk '{print $2}')" >> "$GITHUB_OUTPUT"

      - name: Cache Playwright browsers
        id: pw-cache
        uses: actions/cache@v4
        with:
          path: ~/.cache/ms-playwright
          key: playwright-${{ runner.os }}-${{ steps.pw.outputs.version }}

      - name: Install browsers
        if: steps.pw-cache.outputs.cache-hit != 'true'
        run: npx playwright install --with-deps

      - name: Install system deps only
        if: steps.pw-cache.outputs.cache-hit == 'true'
        run: npx playwright install-deps

      - name: Run Playwright tests
        run: npx playwright test --shard=${{ matrix.shardIndex }}/${{ matrix.shardTotal }} --reporter=blob

      - name: Upload blob report
        if: ${{ !cancelled() }}
        uses: actions/upload-artifact@v4
        with:
          name: blob-report-${{ matrix.shardIndex }}
          path: blob-report
          retention-days: 3

      - name: Upload traces
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: test-results-${{ matrix.shardIndex }}
          path: test-results
          retention-days: 7

  merge-reports:
    if: ${{ !cancelled() }}
    needs: [test]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci

      - name: Download blob reports
        uses: actions/download-artifact@v4
        with:
          path: all-blob-reports
          pattern: blob-report-*
          merge-multiple: true

      - name: Merge into HTML report
        run: npx playwright merge-reports --reporter html ./all-blob-reports

      - name: Upload HTML report
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: playwright-report
          retention-days: 14
```

### 14.3 Publicar en GitHub Pages

```yaml
  publish-report:
    needs: [merge-reports]
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deploy.outputs.page_url }}
    steps:
      - uses: actions/download-artifact@v4
        with:
          name: playwright-report
          path: playwright-report
      - uses: actions/upload-pages-artifact@v3
        with:
          path: playwright-report
      - id: deploy
        uses: actions/deploy-pages@v4
```

Para **Allure**, sube `allure-results` de cada shard, descárgalos con `merge-multiple: true`, ejecuta `npx allure generate` y publica `allure-report` con los mismos pasos de Pages.

### 14.4 Notificaciones

```yaml
  notify:
    needs: [test]
    if: failure() && github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - name: Notificar a Slack
        run: |
          curl -sS -X POST -H 'Content-type: application/json' \
            --data "{\"text\":\"❌ Playwright falló en ${{ github.repository }} (${{ github.ref_name }}): ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}\"}" \
            "${{ secrets.SLACK_WEBHOOK_URL }}"
```

| Canal | Mecanismo |
|---|---|
| **Slack** | Incoming Webhook (`SLACK_WEBHOOK_URL`) o `slackapi/slack-github-action`. |
| **Microsoft Teams** | Workflow de Power Automate / webhook con Adaptive Card. |
| **Email** | Acción SMTP (p. ej. `dawidd6/action-send-mail`) o notificaciones nativas de GitHub. |

> [!IMPORTANT]
> Nunca escribas credenciales en el YAML. Usa **Secrets** (sensibles) y **Variables** (no sensibles) del repositorio o del *environment*.

### 14.5 Ejecutar dentro del contenedor oficial

Alternativa a instalar navegadores en cada ejecución: usar la imagen de Playwright como contenedor del job. Elimina el paso de instalación y garantiza el mismo entorno que generó los snapshots visuales.

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    container:
      image: mcr.microsoft.com/playwright:v1.56.0-noble  # misma versión que package.json
      options: --user 1001
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npx playwright test
        env:
          HOME: /root   # necesario para Firefox dentro del contenedor
```

### 14.6 Otros orquestadores de CI

Los principios (instalar con `--with-deps`, `CI=true`, sharding, publicar `playwright-report` y `test-results`) son los mismos en cualquier plataforma:

```groovy
// Jenkinsfile (declarativo)
pipeline {
  agent { docker { image 'mcr.microsoft.com/playwright:v1.56.0-noble' } }
  environment { CI = 'true' }
  stages {
    stage('Install') { steps { sh 'npm ci' } }
    stage('Test')    { steps { sh 'npx playwright test' } }
  }
  post {
    always {
      junit 'test-results/junit.xml'
      archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
    }
  }
}
```

```yaml
# azure-pipelines.yml
pool: { vmImage: ubuntu-latest }
steps:
  - task: NodeTool@0
    inputs: { versionSpec: '20.x' }
  - script: npm ci && npx playwright install --with-deps
  - script: npx playwright test
    env: { CI: 'true' }
  - task: PublishTestResults@2
    condition: succeededOrFailed()
    inputs: { testResultsFormat: JUnit, testResultsFiles: test-results/junit.xml }
```

### 🏋️ Ejercicios del Módulo 14

1. Configura el workflow con 3 shards y compara el tiempo frente a 1 shard.
2. Publica el reporte HTML en GitHub Pages y añade el enlace al `GITHUB_STEP_SUMMARY`.

---

## Módulo 15: Inteligencia Artificial Generativa (GenAI) y Gemini AI

### 15.1 Fundamentos para SDETs

**GenAI** son modelos que *generan* contenido (texto, código, imágenes) a partir de instrucciones. En calidad de software se aplica a: generación de casos de prueba, datos sintéticos, análisis de fallos, reparación de selectores y revisión de código.

| Enfoque | Qué es | Coste | Cuándo usarlo |
|---|---|---|---|
| **Modelo fundacional** | LLM general preentrenado (Gemini, Claude, GPT). | Bajo | Punto de partida siempre. |
| **Prompt Engineering** | Diseñar instrucciones y contexto. | Muy bajo | 90 % de los casos de testing. |
| **RAG** | Inyectar documentación propia en el prompt. | Medio | Requisitos, historias de usuario. |
| **Fine-tuning** | Reentrenar el modelo con datos propios. | Alto | Rara vez justificado en QA. |

#### Técnicas de prompting

| Técnica | Ejemplo en testing |
|---|---|
| **Zero-shot** | "Genera 5 casos de prueba negativos para un formulario de login." |
| **Few-shot** | Dar 2 casos de ejemplo con tu formato y pedir 10 más iguales. |
| **Chain-of-Thought** | "Analiza el stack trace paso a paso antes de clasificar el fallo." |
| **Structured Output** | Exigir JSON validado con un esquema → parseable por código. |

> [!WARNING]
> Los LLMs pueden **alucinar**. Nunca uses su salida como *oráculo* de una aserción sin validación determinista. Y nunca envíes datos personales, secretos o código propietario a un servicio externo sin autorización de tu organización.

### 15.2 Cliente Gemini tipado

```bash
npm i -D @google/genai zod
```

```ts
// src/core/ai/GeminiClient.ts
import { GoogleGenAI, Type, type Schema } from '@google/genai';

export class GeminiClient {
  private readonly ai: GoogleGenAI;

  constructor(
    apiKey = process.env.GEMINI_API_KEY,
    private readonly model = process.env.GEMINI_MODEL ?? 'gemini-2.5-flash',
  ) {
    if (!apiKey) throw new Error('GEMINI_API_KEY no definida');
    this.ai = new GoogleGenAI({ apiKey });
  }

  /** Texto libre. */
  async ask(prompt: string): Promise<string> {
    const res = await this.ai.models.generateContent({ model: this.model, contents: prompt });
    return res.text ?? '';
  }

  /**
   * Salida estructurada: el modelo está obligado a responder JSON con el esquema.
   * El validador (p. ej. zod) garantiza el tipo en runtime: nunca confiamos a ciegas.
   */
  async askJson<T>(prompt: string, schema: Schema, validate: (raw: unknown) => T): Promise<T> {
    const res = await this.ai.models.generateContent({
      model: this.model,
      contents: prompt,
      config: { responseMimeType: 'application/json', responseSchema: schema, temperature: 0 },
    });
    return validate(JSON.parse(res.text ?? 'null') as unknown);
  }
}

export { Type };
```

### 15.3 Caso 1: Self-healing de selectores

```ts
// src/core/ai/selfHealing.ts
import { type Locator, type Page } from '@playwright/test';
import { z } from 'zod';
import { GeminiClient, Type } from './GeminiClient';
import { logger } from '@core/logger/logger';

const HealSchema = z.object({ selector: z.string().min(1), confidence: z.number().min(0).max(1) });

/**
 * Intenta el localizador original; si no resuelve, pide al LLM un selector
 * alternativo a partir del DOM actual. El selector "curado" se REGISTRA para
 * que una persona actualice el Page Object: la IA sugiere, el humano decide.
 */
export async function healingLocator(page: Page, original: Locator, intent: string, ai = new GeminiClient()): Promise<Locator> {
  if (await original.count() > 0) return original;

  logger.warn(`Selector roto para "${intent}". Solicitando sugerencia a la IA...`);

  // Reducimos el DOM: solo body, sin scripts/estilos → menos tokens y menos ruido
  const html = await page.evaluate(() => {
    const clone = document.body.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('script, style, svg, noscript').forEach((n) => n.remove());
    return clone.innerHTML.slice(0, 30_000);
  });

  const result = await ai.askJson(
    `Eres un experto en selectores CSS de Playwright.
Objetivo del elemento: "${intent}".
El selector original ya no existe: ${original.toString()}
Devuelve el selector CSS más estable (prioriza data-test, id, aria-label, name) para ese elemento en este HTML:
${html}`,
    {
      type: Type.OBJECT,
      properties: { selector: { type: Type.STRING }, confidence: { type: Type.NUMBER } },
      required: ['selector', 'confidence'],
    },
    (raw) => HealSchema.parse(raw),
  );

  const healed = page.locator(result.selector);
  if (result.confidence < 0.7 || (await healed.count()) !== 1) {
    throw new Error(`Self-healing no fiable para "${intent}" (sugerido: ${result.selector}, confianza ${result.confidence})`);
  }

  logger.warn(`🩹 Selector curado para "${intent}": ${result.selector} — actualiza el Page Object.`);
  return healed;
}
```

```ts
// Uso
const loginBtn = await healingLocator(page, page.locator('#login-btn-old'), 'botón de iniciar sesión');
await loginBtn.click();
```

### 15.4 Caso 2: Triage inteligente de fallos (Bug vs Flaky)

```ts
// src/core/reporters/AiTriageReporter.ts
import type { Reporter, TestCase, TestResult } from '@playwright/test/reporter';
import { z } from 'zod';
import { GeminiClient, Type } from '../ai/GeminiClient';

const Triage = z.object({
  category: z.enum(['PRODUCT_BUG', 'FLAKY', 'TEST_BUG', 'ENVIRONMENT']),
  reasoning: z.string(),
  suggestedFix: z.string(),
});
type Triage = z.infer<typeof Triage>;

export default class AiTriageReporter implements Reporter {
  private readonly ai = new GeminiClient();
  private readonly pending: Promise<void>[] = [];

  onTestEnd(test: TestCase, result: TestResult): void {
    if (result.status !== 'failed' && result.status !== 'timedOut') return;

    const error = result.errors.map((e) => `${e.message ?? ''}\n${e.stack ?? ''}`).join('\n---\n');
    this.pending.push(this.classify(test.titlePath().join(' › '), error, result.retry)
      .then((t) => console.log(`\n🤖 [${t.category}] ${test.title}\n   ${t.reasoning}\n   💡 ${t.suggestedFix}`))
      .catch((e: unknown) => console.warn(`Triage IA no disponible: ${String(e)}`)));
  }

  async onEnd(): Promise<void> {
    await Promise.all(this.pending);
  }

  private classify(title: string, error: string, retry: number): Promise<Triage> {
    return this.ai.askJson(
      `Analiza paso a paso este fallo de Playwright y clasifícalo.
- PRODUCT_BUG: la aplicación se comporta mal (aserción de negocio falla de forma consistente).
- FLAKY: timing, animaciones, carreras, timeouts intermitentes.
- TEST_BUG: selector incorrecto, lógica del test errónea.
- ENVIRONMENT: red, DNS, 5xx del entorno, credenciales.
Test: ${title}
Reintento número: ${retry}
Error:
${error.slice(0, 8_000)}`,
      {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING, enum: ['PRODUCT_BUG', 'FLAKY', 'TEST_BUG', 'ENVIRONMENT'] },
          reasoning: { type: Type.STRING },
          suggestedFix: { type: Type.STRING },
        },
        required: ['category', 'reasoning', 'suggestedFix'],
      },
      (raw) => Triage.parse(raw),
    );
  }
}
```

### 15.5 Caso 3: Datos de prueba semánticamente válidos

```ts
const Address = z.object({ street: z.string(), city: z.string(), postalCode: z.string().regex(/^\d{5}$/), province: z.string() });
const Addresses = z.array(Address).length(5);

const addresses = await new GeminiClient().askJson(
  'Genera 5 direcciones postales españolas realistas y coherentes (el código postal debe corresponder a la provincia).',
  {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        street: { type: Type.STRING }, city: { type: Type.STRING },
        postalCode: { type: Type.STRING }, province: { type: Type.STRING },
      },
      required: ['street', 'city', 'postalCode', 'province'],
    },
  },
  (raw) => Addresses.parse(raw),
);
```

> [!TIP]
> Cachea en disco las respuestas de IA usadas como datos (`src/data/generated/*.json`): ejecuciones deterministas, más rápidas y sin coste por ejecución.

### 15.6 GitHub Copilot y asistentes de código

Prompts contextuales efectivos (con el archivo de un Page Object existente abierto como referencia):

```text
Crea un Page Object CheckoutPage siguiendo exactamente el estilo de InventoryPage:
- extiende BasePage, localizadores readonly en el constructor usando getByTestId
- métodos fluent que devuelven la siguiente página
- sin aserciones de negocio, solo métodos expectX de estado
Campos: firstName, lastName, postalCode, botones continue y finish.
```

```text
Genera tests de Playwright para InventoryPage cubriendo: ordenación (4 opciones),
añadir/quitar del carrito y contador del badge. Usa el fixture inventoryPage
de @fixtures/test y tags @regression. No uses waitForTimeout.
```

Buenas prácticas: añade instrucciones del proyecto (`.github/copilot-instructions.md`, `CLAUDE.md`) con tus convenciones; revisa siempre el código generado como si fuera una PR de un compañero.

### 🏋️ Ejercicios del Módulo 15

1. Activa `AiTriageReporter` solo en CI y analiza 3 fallos provocados de categorías distintas.
2. Rompe un selector de `LoginPage` y comprueba que `healingLocator` lo recupera y lo registra.

---

## Módulo 16: Model Context Protocol (MCP) y Agentes de Testing

### 16.1 ¿Qué es MCP?

**Model Context Protocol** es un protocolo abierto (JSON-RPC) que estandariza cómo las aplicaciones de IA se conectan a herramientas y datos externos. Es "el USB-C de los LLMs": un servidor MCP escrito una vez funciona con cualquier cliente compatible.

```text
┌────────────────────────── HOST (Claude Code, Cursor, VS Code) ─────────────────┐
│                                                                                │
│   LLM  ◄──►  Cliente MCP ──┐                                                   │
│                            │  JSON-RPC (stdio / HTTP)                          │
└────────────────────────────┼───────────────────────────────────────────────────┘
                             ▼
                ┌──────────────────────────┐       ┌──────────────────┐
                │ Servidor MCP Playwright  │ ────► │ Navegador real   │
                │ tools: navigate, click,  │       │ (Chromium...)    │
                │ snapshot, type, ...      │       └──────────────────┘
                └──────────────────────────┘
```

| Componente | Rol |
|---|---|
| **Host** | La aplicación que usa el usuario (Claude Code, Cursor, VS Code). |
| **Cliente MCP** | Vive en el host; mantiene una conexión 1:1 con cada servidor. |
| **Servidor MCP** | Expone *tools*, *resources* y *prompts* (p. ej. controlar un navegador). |

**Seguridad:** el host pide permiso al usuario antes de ejecutar herramientas; el servidor solo expone las capacidades que declara.

### 16.2 Playwright MCP Server

El servidor oficial `@playwright/mcp` permite que un LLM controle un navegador. En lugar de screenshots, usa el **árbol de accesibilidad** (*accessibility snapshot*): más rápido, más barato en tokens y determinista.

#### Configuración en Claude Code

```bash
# Añadir el servidor al proyecto
claude mcp add playwright npx @playwright/mcp@latest

# Verificar
claude mcp list
```

O de forma declarativa en `.mcp.json` (versionable con el repo):

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest", "--browser", "chromium"]
    }
  }
}
```

#### Configuración en VS Code / Cursor

```json
// .vscode/mcp.json (VS Code) o ~/.cursor/mcp.json (Cursor)
{
  "servers": {
    "playwright": { "command": "npx", "args": ["@playwright/mcp@latest"] }
  }
}
```

Opciones útiles: `--headless`, `--browser firefox|webkit|chrome`, `--device "iPhone 15"`, `--isolated` (perfil temporal), `--storage-state <archivo>`, `--allowed-origins` (restringir dominios).

#### Automatización con lenguaje natural

Ejemplos de prompts en Claude Code con el servidor activo:

```text
Abre https://www.saucedemo.com, inicia sesión con standard_user / secret_sauce,
añade los dos productos más baratos al carrito y dime el total del checkout.
```

```text
Navega por https://the-internet.herokuapp.com, explora 5 páginas y genera
un test de Playwright en TypeScript para cada una usando getByRole cuando sea posible.
Guárdalos en tests/generated/.
```

> [!TIP]
> El flujo más productivo: **explorar con MCP → generar el test → refactorizar a POM → ejecutar con el runner normal**. El MCP acelera la exploración; el test resultante es código determinista, sin IA en tiempo de ejecución.

### 16.3 Playwright Test Agents

Desde la versión 1.56, Playwright incluye **Test Agents**: definiciones de agentes que un asistente de IA (Claude Code, VS Code Copilot, opencode) usa con el MCP para el ciclo completo de testing.

| Agente | Entrada | Salida |
|---|---|---|
| 🎭 **Planner** | URL + objetivo ("prueba el checkout") | Plan de pruebas en Markdown (`specs/*.md`). |
| 🎭 **Generator** | Plan en Markdown | Tests de Playwright ejecutables (`tests/*.spec.ts`). |
| 🎭 **Healer** | Test que falla | Test reparado (relanza, inspecciona la UI y corrige). |

```bash
# Genera las definiciones de agentes para tu herramienta
npx playwright init-agents --loop=claude   # Claude Code
npx playwright init-agents --loop=vscode   # VS Code + Copilot
npx playwright init-agents --loop=opencode
```

Esto crea las definiciones de agentes y un `seed.spec.ts` (test semilla con el setup/fixtures que los agentes usarán como punto de partida).

```text
Flujo típico en Claude Code:

1. "Usa el agente planner para crear un plan de pruebas del carrito de saucedemo"
      → specs/cart.md
2. "Usa el agente generator para implementar specs/cart.md"
      → tests/cart/*.spec.ts
3. Ejecutas la suite; un test falla tras un cambio de UI
4. "Usa el agente healer para reparar tests/cart/remove-item.spec.ts"
      → test corregido + explicación
```

> [!NOTE]
> Los Test Agents y sus comandos evolucionan rápido entre versiones. Verifica siempre la sintaxis en la [documentación oficial de Test Agents](https://playwright.dev/docs/test-agents) para tu versión de `@playwright/test`.

### 16.4 Page Agent: patrón de agente autónomo propio

Un *Page Agent* es un bucle **observar → decidir → actuar** donde un LLM elige la siguiente acción a partir del estado de la página. Implementación didáctica con Gemini sobre la API de Playwright:

```ts
// src/core/ai/PageAgent.ts
import { type Page } from '@playwright/test';
import { z } from 'zod';
import { GeminiClient, Type } from './GeminiClient';
import { logger } from '@core/logger/logger';

const Action = z.discriminatedUnion('type', [
  z.object({ type: z.literal('click'), role: z.string(), name: z.string() }),
  z.object({ type: z.literal('fill'), label: z.string(), value: z.string() }),
  z.object({ type: z.literal('goto'), url: z.string().url() }),
  z.object({ type: z.literal('done'), success: z.boolean(), summary: z.string() }),
]);
type Action = z.infer<typeof Action>;

type AriaRole = Parameters<Page['getByRole']>[0];

export class PageAgent {
  private readonly history: string[] = [];

  constructor(private readonly page: Page, private readonly ai = new GeminiClient(), private readonly maxSteps = 15) {}

  async run(goal: string): Promise<{ success: boolean; summary: string }> {
    for (let step = 1; step <= this.maxSteps; step++) {
      // OBSERVAR: snapshot de accesibilidad en YAML (compacto y semántico)
      const snapshot = await this.page.locator('body').ariaSnapshot();

      // DECIDIR
      const action = await this.decide(goal, snapshot);
      logger.info(`🤖 Paso ${step}: ${JSON.stringify(action)}`);
      this.history.push(JSON.stringify(action));

      // ACTUAR (solo acciones de una lista blanca → el agente no puede hacer cualquier cosa)
      if (action.type === 'done') return { success: action.success, summary: action.summary };
      await this.execute(action);
    }
    return { success: false, summary: `Límite de ${this.maxSteps} pasos alcanzado` };
  }

  private decide(goal: string, snapshot: string): Promise<Action> {
    return this.ai.askJson(
      `Eres un agente de testing que controla un navegador.
Objetivo: ${goal}
Acciones previas: ${this.history.join(' | ') || 'ninguna'}
URL actual: ${this.page.url()}
Árbol de accesibilidad:
${snapshot.slice(0, 20_000)}
Elige UNA acción. Usa "done" cuando el objetivo se cumpla o sea imposible.`,
      {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING, enum: ['click', 'fill', 'goto', 'done'] },
          role: { type: Type.STRING }, name: { type: Type.STRING },
          label: { type: Type.STRING }, value: { type: Type.STRING },
          url: { type: Type.STRING }, success: { type: Type.BOOLEAN }, summary: { type: Type.STRING },
        },
        required: ['type'],
      },
      (raw) => Action.parse(raw),
    );
  }

  private async execute(action: Exclude<Action, { type: 'done' }>): Promise<void> {
    switch (action.type) {
      case 'click':
        await this.page.getByRole(action.role as AriaRole, { name: action.name }).click();
        break;
      case 'fill':
        await this.page.getByLabel(action.label).or(this.page.getByPlaceholder(action.label)).fill(action.value);
        break;
      case 'goto':
        await this.page.goto(action.url);
        break;
    }
  }
}
```

```ts
// tests/exploratory/agent.spec.ts
import { test, expect } from '@playwright/test';
import { PageAgent } from '../../src/core/ai/PageAgent';

test('exploración autónoma: compra', { tag: '@agent' }, async ({ page }) => {
  test.skip(!process.env.GEMINI_API_KEY, 'Requiere GEMINI_API_KEY');
  test.setTimeout(180_000);

  await page.goto('https://www.saucedemo.com');
  const result = await new PageAgent(page).run(
    'Inicia sesión con standard_user / secret_sauce y añade la mochila al carrito',
  );

  // Oráculo DETERMINISTA: no confiamos en lo que "dice" el agente
  expect(result.success).toBe(true);
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
});
```

### 16.5 Casos de uso de validación exploratoria con agentes

| Caso | Descripción |
|---|---|
| **Smoke exploratorio** | Tras un deploy, un agente recorre los flujos críticos y reporta anomalías. |
| **Accesibilidad** | El agente navega solo por roles/nombres: si no puede completar un flujo, hay un problema de a11y. |
| **Generación de regresión** | Planner + Generator convierten historias de usuario en suites. |
| **Mantenimiento** | Healer repara tests rotos tras cambios de UI, con revisión humana en PR. |

> [!CAUTION]
> Los agentes son **no deterministas** y tienen coste por ejecución. No los uses como gate de CI bloqueante; úsalos para explorar, generar y reparar, y deja que la suite determinista decida si se despliega.

### 🏋️ Ejercicios del Módulo 16

1. Configura `@playwright/mcp` en Claude Code y genera 3 tests de `the-internet.herokuapp.com` por lenguaje natural.
2. Ejecuta `init-agents` y usa Planner → Generator para el flujo de checkout de saucedemo.
3. Añade la acción `select` (dropdown) al `PageAgent`.

---

## Módulo 17: Sitios Web de Práctica y Proyecto E2E de Referencia

### 17.1 Catálogo de sitios de práctica

| Sitio | URL | Ideal para módulos |
|---|---|---|
| **The Internet (Herokuapp)** | https://the-internet.herokuapp.com | 2, 3, 4, 5 (alerts, frames, upload, basic auth, tablas) |
| **DemoQA** | https://demoqa.com | 3, 4 (forms, date pickers, drag & drop, menús, frames) |
| **Sauce Demo** | https://www.saucedemo.com | 7, 9, 11, 12 (login, e-commerce, POM, BDD, visual) |
| **LetCode** | https://letcode.in/test | 2, 3, 4 (inputs, selects, tablas, ventanas) |
| **Automation Exercise** | https://automationexercise.com | 8, 17 (UI + API pública de productos/usuarios) |
| **Test Automation Practice** | https://testautomationpractice.blogspot.com | 3, 5 (checkbox, date pickers, tablas paginadas, upload) |
| **Playwright Demo** | https://demo.playwright.dev/todomvc | 1, 2 (primeros tests) |
| **Playwright API Mocking** | https://demo.playwright.dev/api-mocking | 8 (route, HAR) |
| **Restful-Booker** | https://restful-booker.herokuapp.com | 8, 11 (CRUD con auth) |
| **Restful-Booker Platform** | https://automationintesting.online | 8, 17 (UI + API combinadas) |
| **Books PWA** | https://books-pwakit.appspot.com | 2 (Shadow DOM) |

### 17.2 Proyecto E2E: "ShopFlow" (e-commerce ficticio)

#### Requisitos

| # | Requisito | Técnicas |
|---|---|---|
| R1 | Login de usuario con `storageState` reutilizable. | Módulo 7 |
| R2 | Seeding de catálogo y carrito vía API antes de cada test. | Módulos 8, 11 |
| R3 | Checkout con componentes dinámicos (dropdown de envío, date picker de entrega). | Módulo 3 |
| R4 | Pago en **iframe** simulado. | Módulo 4 |
| R5 | Validación de la orden: descarga de factura **PDF** y email simulado (mock). | Módulos 5, 8 |
| R6 | Reporte Allure + trace archivado en CI. | Módulos 6, 13, 14 |

#### Arquitectura

```text
tests/e2e/checkout.spec.ts
        │ usa fixtures
        ▼
src/fixtures/shop.fixtures.ts
  ├── shopApi       (worker)  → ShopApiClient  (seed productos/carrito, cleanup)
  ├── cartSeed      (test)    → carrito con N productos, teardown automático
  ├── mailbox       (test)    → page.route('**/api/notifications/email') captura emails
  └── pages         (test)    → PageFactory(cart, checkout, payment, confirmation)
        │
        ▼
src/pages/
  ├── CartPage.ts
  ├── CheckoutPage.ts         (ShippingSelect: CustomSelect, DeliveryDate: DatePicker)
  ├── PaymentFrame.ts         (frameLocator('#payment-iframe'))
  └── ConfirmationPage.ts     (descarga de factura)
```

#### Fixture del buzón de correo simulado

```ts
// src/fixtures/shop.fixtures.ts (extracto)
import { test as base } from '@playwright/test';

export interface CapturedEmail { to: string; subject: string; body: string }

export const test = base.extend<{ mailbox: CapturedEmail[] }>({
  mailbox: async ({ page }, use) => {
    const emails: CapturedEmail[] = [];
    // Interceptamos la llamada del frontend/backend-for-frontend al servicio de email
    await page.route('**/api/notifications/email', async (route) => {
      emails.push(route.request().postDataJSON() as CapturedEmail);
      await route.fulfill({ status: 202, json: { queued: true } });
    });
    await use(emails);
  },
});
```

#### Test E2E de referencia

```ts
// tests/e2e/checkout.spec.ts
import { test, expect } from '@fixtures/shop.fixtures';
import * as allure from 'allure-js-commons';
import fs from 'node:fs/promises';

test('compra completa con pago en iframe y factura PDF', { tag: ['@e2e', '@critical'] }, async ({ pages, cartSeed, mailbox, page }, testInfo) => {
  await allure.epic('ShopFlow');
  await allure.severity(allure.Severity.BLOCKER);

  const cart = await test.step('Abrir carrito sembrado por API', async () => {
    const cartPage = await pages.get('cart').open();
    await expect(cartPage.rows).toHaveCount(cartSeed.items.length);
    return cartPage;
  });

  const checkout = await test.step('Envío y fecha de entrega', async () => {
    const c = await cart.proceedToCheckout();
    await c.shipping.choose('Express (24h)');
    await c.deliveryDate.select(new Date(Date.now() + 3 * 86_400_000));
    return c;
  });

  const confirmation = await test.step('Pago en iframe', async () => {
    const payment = await checkout.continueToPayment();
    await payment.pay({ card: '4242424242424242', expiry: '12/30', cvc: '123' });
    return payment.confirm();
  });

  await test.step('Validar orden, factura y email', async () => {
    await expect(confirmation.orderNumber).toHaveText(/^ORD-\d{6}$/);

    const invoicePath = testInfo.outputPath('invoice.pdf');
    await confirmation.downloadInvoice(invoicePath);
    const header = (await fs.readFile(invoicePath)).subarray(0, 5).toString();
    expect(header).toBe('%PDF-'); // firma mágica de un PDF válido

    await expect.poll(() => mailbox.length).toBe(1);
    expect(mailbox[0]?.subject).toContain('Confirmación de pedido');
  });
});
```

> [!TIP]
> Como no existe una app "ShopFlow" pública, implementa el proyecto sobre **automationexercise.com** (UI + API) o **automationintesting.online**, adaptando los Page Objects. Lo importante es la arquitectura, no el dominio.

---

## Módulo 18: Assignments de Certificación

Cada assignment se evalúa con la misma rúbrica:

| Criterio | Peso |
|---|---|
| Arquitectura (capas, SRP, fixtures, sin duplicación) | 30 % |
| Robustez (cero `waitForTimeout`, web-first assertions, aislamiento) | 25 % |
| Tipado (`strict`, cero `any`, contratos de API) | 20 % |
| Observabilidad (steps, logs, traces, reportes) | 15 % |
| CI/CD (pipeline verde, reproducible) | 10 % |

### 🏆 Assignment 1: Framework multi-entorno desde cero

**Enunciado:** construye el esqueleto del framework para `saucedemo.com` ejecutable en `qa` y `staging` (simulado con distintos `.env`).

**Requisitos técnicos:**
- `env.ts` validado que falle con un mensaje claro si falta una variable.
- Proyectos `setup`, `chromium`, `firefox`, `mobile-safari` con `storageState`.
- Scripts `test:smoke`, `test:regression`, `typecheck`.

**Criterios de aceptación:** `ENV=staging npm run test:smoke` funciona; un `test.only` rompe CI; `tsc --noEmit` sin errores.

### 🏆 Assignment 2: Suite híbrida API + UI con fixtures

**Enunciado:** sobre Restful-Booker Platform, crea reservas por API y valídalas en la UI de administración.

**Requisitos técnicos:**
- `BaseApiClient` genérico + cliente de dominio con contratos tipados.
- Fixture `seededBooking` con teardown garantizado.
- 3 tests de mocking (`200` vacío, `500`, latencia de 5 s con `route.fulfill` diferido).

**Criterios de aceptación:** ejecutar 10 veces en paralelo (`--repeat-each=10 --workers=4`) sin fallos ni datos huérfanos.

### 🏆 Assignment 3: Componentes complejos y regresión visual

**Enunciado:** automatiza en DemoQA los widgets de *date picker*, *select menu*, *sortable*, *resizable* y *frames*.

**Requisitos técnicos:**
- Un componente reutilizable por widget (`CustomSelect`, `DatePicker`, `SortableList`).
- Baselines visuales con máscaras para contenido dinámico, generados en Docker.
- Tabla de datos extraída a objetos y validada con `toContainEqual`.

**Criterios de aceptación:** los snapshots pasan en CI Linux; ningún test usa coordenadas fijas absolutas.

### 🏆 Assignment 4: BDD + Allure + CI con sharding

**Enunciado:** escribe 3 features Gherkin (login, catálogo, checkout) y publica los reportes.

**Requisitos técnicos:**
- `CustomWorld` con Page Objects perezosos y hooks con screenshot + trace en fallo.
- Allure con épica, feature, severidad y links a issues.
- GitHub Actions con 3 shards, merge de reportes y publicación en GitHub Pages.

**Criterios de aceptación:** enlace público al reporte; el tiempo total con shards es al menos un 50 % menor que sin ellos.

### 🏆 Assignment 5: Calidad aumentada con IA y MCP

**Enunciado:** integra IA en el ciclo de vida de la suite.

**Requisitos técnicos:**
- `AiTriageReporter` activo solo en CI, con salida estructurada validada con zod.
- `healingLocator` en 2 Page Objects, registrando los selectores curados en un archivo `healed-selectors.json`.
- Usa Playwright MCP + Test Agents para generar un plan y 5 tests nuevos; refactorízalos a POM.
- Documento `AI-USAGE.md` explicando qué datos se envían al LLM y cómo se protegen.

**Criterios de aceptación:** ningún secreto ni dato personal en los prompts; los tests generados pasan sin IA en tiempo de ejecución; la decisión de pasar/fallar siempre es determinista.

---

## Apéndice: Cheat Sheet de Playwright

### Localizadores

```ts
page.getByRole('button', { name: 'Enviar' })
page.getByLabel('Email')
page.getByPlaceholder('Buscar')
page.getByText('Bienvenido', { exact: true })
page.getByTestId('submit')
page.locator('css=.item').filter({ hasText: 'X' }).first()
page.locator('.row').filter({ has: page.getByRole('cell', { name: 'Ada' }) })
locatorA.or(locatorB)        // cualquiera de los dos
locatorA.and(locatorB)       // ambos a la vez
page.frameLocator('#iframe').getByRole('button')
```

### Acciones

```ts
await loc.click() / dblclick() / click({ button: 'right', modifiers: ['Shift'] })
await loc.fill('texto') / pressSequentially('texto', { delay: 50 }) / clear()
await loc.check() / uncheck() / setChecked(true)
await loc.selectOption({ label: 'Opción' })
await loc.hover() / focus() / press('Enter')
await loc.dragTo(target)
await loc.setInputFiles('file.pdf')
await loc.scrollIntoViewIfNeeded()
```

### Aserciones

```ts
await expect(loc).toBeVisible() / toBeHidden() / toBeEnabled() / toBeChecked()
await expect(loc).toHaveText('x') / toContainText('x') / toHaveValue('x')
await expect(loc).toHaveAttribute('href', /pdf/) / toHaveClass(/active/)
await expect(loc).toHaveCount(3)
await expect(page).toHaveURL(/inventory/) / toHaveTitle('Swag Labs')
await expect(page).toHaveScreenshot()
await expect.soft(loc).toBeVisible()
await expect.poll(fn).toBe(value)
await expect(async () => { /* bloque */ }).toPass({ timeout: 10_000 })
```

### Eventos (patrón promesa → acción → await)

```ts
const p = page.waitForEvent('popup' | 'download' | 'filechooser');
await trigger.click();
const result = await p;

page.once('dialog', (d) => d.accept());
const res = page.waitForResponse('**/api/orders');
```

### Anti-patrones

| ❌ Evitar | ✅ Usar |
|---|---|
| `page.waitForTimeout(3000)` | Web-first assertion o `waitForResponse` |
| `expect(await loc.isVisible()).toBe(true)` | `await expect(loc).toBeVisible()` |
| XPath absolutos / clases generadas | `getByRole`, `getByTestId` |
| Login por UI en cada test | `storageState` + proyecto `setup` |
| Datos compartidos entre tests | Seeding por test vía API + fixtures |
| `test.describe.serial` por defecto | Tests independientes |
| `any` en respuestas de API | Interfaces + validación (zod) |

---

> 📚 **Referencias oficiales:** [playwright.dev/docs](https://playwright.dev/docs/intro) · [API Reference](https://playwright.dev/docs/api/class-playwright) · [Best Practices](https://playwright.dev/docs/best-practices) · [Playwright MCP](https://github.com/microsoft/playwright-mcp) · [Model Context Protocol](https://modelcontextprotocol.io)
>
> *Fin del curso. ¡Éxito en tu camino hacia Staff SDET!* 🎭
