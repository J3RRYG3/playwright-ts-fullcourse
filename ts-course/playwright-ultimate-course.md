# Playwright Ultimate Course

El libro de referencia de Playwright con TypeScript a nivel corporativo: desde tu primer test hasta la arquitectura de un framework enterprise con CI/CD, observabilidad y agentes de IA con Claude Code y el protocolo MCP.

## A quién va dirigido

- **Si empiezas desde cero:** cada concepto se explica primero desde su base (qué hace, por qué existe, qué problema resuelve en la web y qué pasa dentro del navegador) antes de mostrar el código.
- **Si ya automatizas pruebas:** cada módulo baja al comportamiento interno de Playwright (protocolos, actionability, motor de fixtures) y sube hasta patrones de arquitectura, optimización de pipelines y observabilidad de nivel Staff.

## Cómo usar este libro

- **Avanza en orden.** Las partes se construyen una sobre otra: fundamentos, interacción, red y estado, diseño de software, CI/CD, IA y el proyecto maestro.
- **Ejecuta cada ejemplo.** Cada bloque de código empieza con un comentario que indica la ruta del archivo. Los tests corren contra sitios públicos de práctica, así que necesitas conexión a internet.
- **Haz los ejercicios.** Cada módulo termina con ejercicios graduados, de básico a reto avanzado. La solución está dentro de un bloque desplegable: intenta resolverlos antes de abrirla.
- **Si TypeScript es nuevo para ti,** apóyate en el manual compañero *TypeScript para SDETs: El curso definitivo* (`manual-definitivo-ts.md`), que este libro cita cuando hace falta profundizar en el lenguaje.

> **Nota:** Los sitios públicos de práctica pertenecen a terceros y pueden cambiar. Todos los ejemplos se verificaron contra ellos en noviembre de 2026; si un selector deja de funcionar, el módulo 4 te enseña a encontrar el nuevo, y el módulo 15 a diagnosticar el fallo.

## Entorno verificado

Todo el código de este libro se compiló con TypeScript en modo estricto y se ejecutó con estas versiones:

| Herramienta | Versión |
|---|---|
| Node.js | 26.13.1 |
| npm | 11.20.0 |
| TypeScript | 7.0.2 |
| @playwright/test | 1.65.1 |
| @anthropic-ai/sdk | 1.14.0 |
| @playwright/mcp | 0.0.86 |
| Claude Code | 2.1.119 |
| zod | 4.6.7 |
| @cucumber/cucumber | 13.3.0 |
| allure-playwright | 3.15.0 |
| @axe-core/playwright | 4.14.1 |
| @faker-js/faker | 10.6.0 |
| exceljs | 4.4.0 |
| winston | 3.19.0 |

> **Nota:** El código de inteligencia artificial usa exclusivamente el SDK oficial de Anthropic (`@anthropic-ai/sdk`) y Claude Code. Los ejemplos se verificaron compilándolos y ejecutándolos con respuestas simuladas; para usarlos con la API real solo necesitas configurar la variable de entorno `ANTHROPIC_API_KEY`.

## Contenido

- **[Parte I: Fundamentos, asincronismo y arquitectura del motor](#parte-i-fundamentos-asincronismo-y-arquitectura-del-motor)**
  - [Módulo 1: La web moderna y la arquitectura interna de Playwright](#módulo-1-la-web-moderna-y-la-arquitectura-interna-de-playwright)
  - [Módulo 2: Fundamentos de TypeScript y asincronismo para SDETs](#módulo-2-fundamentos-de-typescript-y-asincronismo-para-sdets)
  - [Módulo 3: Setup enterprise y configuración exhaustiva](#módulo-3-setup-enterprise-y-configuración-exhaustiva)
- **[Parte II: Interacción robusta y control del DOM](#parte-ii-interacción-robusta-y-control-del-dom)**
  - [Módulo 4: Anatomía de localizadores, árbol de accesibilidad y strict mode](#módulo-4-anatomía-de-localizadores-árbol-de-accesibilidad-y-strict-mode)
  - [Módulo 5: Motor de actionability, auto-waiting y aserciones web-first](#módulo-5-motor-de-actionability-auto-waiting-y-aserciones-web-first)
  - [Módulo 6: Componentes UI complejos y patrones de interacción](#módulo-6-componentes-ui-complejos-y-patrones-de-interacción)
  - [Módulo 7: Gestos avanzados, ventanas, frames y manipulación con JavaScript](#módulo-7-gestos-avanzados-ventanas-frames-y-manipulación-con-javascript)
- **[Parte III: Red, estado, archivos y testing integrado](#parte-iii-red-estado-archivos-y-testing-integrado)**
  - [Módulo 8: Archivos, emulación y APIs del navegador](#módulo-8-archivos-emulación-y-apis-del-navegador)
  - [Módulo 9: Autenticación avanzada, sesiones y estado](#módulo-9-autenticación-avanzada-sesiones-y-estado)
  - [Módulo 10: Pruebas de API, intercepción de red y mocking](#módulo-10-pruebas-de-api-intercepción-de-red-y-mocking)
  - [Módulo 11: Pruebas de regresión visual y accesibilidad](#módulo-11-pruebas-de-regresión-visual-y-accesibilidad)
- **[Parte IV: Diseño de software, frameworks y BDD](#parte-iv-diseño-de-software-frameworks-y-bdd)**
  - [Módulo 12: Manejo de datos, factorías y logging estructurado](#módulo-12-manejo-de-datos-factorías-y-logging-estructurado)
  - [Módulo 13: Patrones de diseño de software y fixtures avanzados](#módulo-13-patrones-de-diseño-de-software-y-fixtures-avanzados)
  - [Módulo 14: BDD con Cucumber y Playwright](#módulo-14-bdd-con-cucumber-y-playwright)
- **[Parte V: Observabilidad, reporting y CI/CD](#parte-v-observabilidad-reporting-y-cicd)**
  - [Módulo 15: Observabilidad y depuración avanzada](#módulo-15-observabilidad-y-depuración-avanzada)
  - [Módulo 16: Reportes corporativos y Allure](#módulo-16-reportes-corporativos-y-allure)
  - [Módulo 17: DevOps, CI/CD y sharding en GitHub Actions](#módulo-17-devops-cicd-y-sharding-en-github-actions)
- **[Parte VI: Agentes de IA con Claude Code y MCP](#parte-vi-agentes-de-ia-con-claude-code-y-mcp)**
  - [Módulo 18: Testing aumentado con Claude Code y Anthropic SDK](#módulo-18-testing-aumentado-con-claude-code-y-anthropic-sdk)
  - [Módulo 19: Model Context Protocol (MCP) y agentes autónomos de Playwright](#módulo-19-model-context-protocol-mcp-y-agentes-autónomos-de-playwright)
- **[Parte VII: Proyecto maestro paso a paso y certificación](#parte-vii-proyecto-maestro-paso-a-paso-y-certificación)**
  - [Módulo 20: Arquitectura de framework de un proyecto corporativo (proyecto maestro paso a paso)](#módulo-20-arquitectura-de-framework-de-un-proyecto-corporativo-proyecto-maestro-paso-a-paso)
  - [Módulo 21: Assignments de certificación de grado Staff](#módulo-21-assignments-de-certificación-de-grado-staff)
  - [Apéndice: Cheat sheet exhaustivo de métodos, opciones y mejores prácticas](#apéndice-cheat-sheet-exhaustivo-de-métodos-opciones-y-mejores-prácticas)

# Parte I: Fundamentos, asincronismo y arquitectura del motor

Cómo funciona la web moderna, qué pasa dentro de Playwright cuando ejecutas un test, el modelo asíncrono de Node.js que te obliga a escribir `await` y la configuración profesional de un proyecto desde el primer día.

---

## Módulo 1: La web moderna y la arquitectura interna de Playwright

Antes de escribir pruebas profesionales necesitas entender qué está automatizando Playwright: un navegador real, con sus procesos, su árbol de documento y su propio bucle de eventos, controlado a distancia por un protocolo. Casi todos los errores difíciles de diagnosticar (pruebas inestables, esperas que no alcanzan, estados que se filtran entre pruebas) se explican con lo que vas a aprender en este módulo.

> **Nota:** Todos los ejemplos de este módulo se verificaron con Node.js 26.13.1, TypeScript 7.0.2 y @playwright/test 1.65.1 en macOS, contra los sitios públicos de práctica que se indican en cada ejemplo.

### 1.1 Qué hace un navegador cuando abre una página

**Concepto.** Un navegador no "muestra" HTML: lo transforma en varias estructuras de datos y, a partir de ellas, dibuja píxeles. Cuando una prueba dice "el botón está visible", en realidad está preguntando por el estado de esas estructuras.

**Bajo el capó.** Al cargar una URL, un navegador moderno como Chromium sigue esta canalización (*rendering pipeline*):

| Etapa | Entrada | Salida | Qué significa para una prueba |
|---|---|---|---|
| **Parseo de HTML** | Bytes del documento | **DOM** (*Document Object Model*): un árbol de nodos | Los localizadores buscan elementos en este árbol |
| **Parseo de CSS** | Hojas de estilo | **CSSOM**: reglas de estilo calculables | Decide si un elemento está oculto (`display: none`, `visibility: hidden`) |
| **Árbol de renderizado** | DOM + CSSOM | Solo los nodos que se van a pintar | Un elemento que existe en el DOM puede no estar aquí: existe, pero no es visible |
| **Layout** (diseño) | Árbol de renderizado | Posición y tamaño de cada caja | Playwright usa estas cajas para saber dónde hacer clic |
| **Paint y composición** | Cajas calculadas | Capas y píxeles en pantalla | Las capturas de pantalla y las animaciones viven aquí |

Además, cada pestaña ejecuta su JavaScript en un **proceso de renderizado** separado, con su propio **bucle de eventos** (*event loop*). Ese bucle funciona como el de Node.js que estudiaste en el manual de TypeScript, con una diferencia importante: entre tareas, el navegador también puede ejecutar los **pasos de renderizado** (recalcular estilos, layout y pintar), y los callbacks de `requestAnimationFrame` se ejecutan justo antes de pintar.

El orden de ejecución dentro del navegador se puede observar desde una prueba, porque `page.evaluate()` ejecuta una función **dentro de la página**:

```ts
// tests/modulo-01/browser-event-loop.spec.ts
import { test, expect } from '@playwright/test';

test('el event loop del navegador ejecuta las microtareas antes que las tareas', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/');

  // Esta función se serializa, viaja al navegador y se ejecuta allí, no en Node.js.
  const order = await page.evaluate(async () => {
    const log: string[] = [];
    log.push('código síncrono');
    setTimeout(() => log.push('tarea: setTimeout'), 0);
    Promise.resolve().then(() => log.push('microtarea: promesa'));
    requestAnimationFrame(() => log.push('renderizado: requestAnimationFrame'));
    // Espera 200 ms dentro del navegador para que todo lo anterior se ejecute.
    await new Promise((resolve) => setTimeout(resolve, 200));
    return log;
  });

  console.log(order);
  expect(order.slice(0, 2)).toEqual(['código síncrono', 'microtarea: promesa']);
});
```

```bash
npx playwright test tests/modulo-01/browser-event-loop.spec.ts --project=chromium --reporter=line
```

```bash
[
  'código síncrono',
  'microtarea: promesa',
  'tarea: setTimeout',
  'renderizado: requestAnimationFrame'
]
  1 passed (1.4s)
```

El código síncrono y la microtarea siempre van primero. La posición de `requestAnimationFrame` respecto de `setTimeout` depende de cuándo toca el siguiente fotograma, por eso la aserción solo comprueba lo que está garantizado.

> **Caso de uso para SDET:** Una aplicación que muestra un mensaje "Guardado" con una animación de 300 ms, o que actualiza la lista en el siguiente fotograma, cambia el DOM **después** de que termina el clic. Una prueba que lee el texto justo después del clic, sin esperar, lee el estado anterior. Por eso Playwright combina sus acciones con esperas automáticas (Módulo 5): nunca asumas que el DOM ya cambió porque tu acción terminó.

### 1.2 Qué es un protocolo de automatización

**Concepto.** Tu prueba corre en un proceso (Node.js) y el navegador en otros procesos. Para que la prueba pueda decir "navega a esta URL" o "escribe este texto", ambos lados necesitan un idioma común: un **protocolo de automatización**. Es como el control remoto de un televisor: el control no cambia los canales por sí mismo, envía órdenes con un formato que el televisor entiende.

**Bajo el capó.** Hay tres familias de protocolos:

| Protocolo | Transporte | Modelo de comunicación | Quién lo usa |
|---|---|---|---|
| **WebDriver clásico** (W3C) | HTTP: una petición REST por cada comando | Petición → respuesta; el navegador no puede avisar de eventos por iniciativa propia | Selenium |
| **CDP** (*Chrome DevTools Protocol*) | WebSocket o *pipe*, con mensajes JSON | Bidireccional: comandos con `id` y **eventos** que el navegador emite cuando algo ocurre | Herramientas de Chrome, Puppeteer, Playwright (Chromium) |
| **WebDriver BiDi** (W3C) | WebSocket con mensajes JSON | Bidireccional y estandarizado entre navegadores | En adopción por Selenium, Firefox y Chromium |

La diferencia clave es la **bidireccionalidad**. Con WebDriver clásico, para saber si apareció un elemento hay que preguntar una y otra vez (*polling*) por HTTP. Con un protocolo bidireccional, el navegador **notifica** eventos (una respuesta de red, un nuevo `frame`, un diálogo), y la herramienta reacciona en el momento.

> **Caso de uso para SDET:** Escuchar las peticiones de red de la página, interceptarlas o esperar una respuesta concreta (Módulo 10) solo es práctico con un protocolo que entrega eventos. Es una de las razones por las que Playwright puede ofrecer `page.route()` y `page.waitForResponse()` sin servidores proxy externos.

### 1.3 La arquitectura interna de Playwright

**Concepto.** Playwright tiene dos mitades:

- **El cliente:** la biblioteca que usas en tus pruebas (`page.goto()`, `locator.click()`). Existe para TypeScript/JavaScript, Python, Java y .NET.
- **El servidor (o *driver*):** el código de `playwright-core` que lanza los navegadores y habla sus protocolos.

El cliente nunca habla directamente con el navegador: envía mensajes al servidor, y el servidor los traduce al protocolo de cada navegador.

```text
 Tu prueba (Node.js)
 ┌──────────────────────────┐   mensajes "channel"   ┌──────────────────────────────────┐
 │ Cliente de Playwright     │ ────────────────────▶  │ Servidor de Playwright            │
 │ page.goto(), fill(), ...  │ ◀────────────────────  │ DispatcherConnection + Dispatchers │
 └──────────────────────────┘   (en el mismo proceso,  └───────────────┬──────────────────┘
                                 por pipe o WebSocket)                  │ protocolo del navegador
                                                                         ▼  (pipe por defecto)
                                        ┌──────────────┬─────────────────┬────────────────┐
                                        │ Chromium     │ Firefox          │ WebKit          │
                                        │ CDP          │ Juggler          │ Inspector       │
                                        └──────────────┴─────────────────┴────────────────┘
```

**Bajo el capó: los mensajes del canal.** Cada objeto del cliente (`Browser`, `BrowserContext`, `Page`, `Frame`...) tiene un gemelo en el servidor llamado **Dispatcher** (`BrowserDispatcher`, `BrowserContextDispatcher`, `FrameDispatcher`...). Los dos se identifican con un `guid`. Cuando llamas a un método, el cliente envía un mensaje con el `guid` del objeto, el nombre del método y sus parámetros; la `DispatcherConnection` del servidor lo entrega al dispatcher correcto.

Puedes ver esos mensajes con la variable de entorno `DEBUG=pw:channel`:

```ts
// scripts/modulo-01/protocol-trace.ts
import { chromium } from '@playwright/test';

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('https://the-internet.herokuapp.com/login');
await page.getByLabel('Username').fill('tomsmith');
await browser.close();
```

```bash
DEBUG=pw:channel npx tsx scripts/modulo-01/protocol-trace.ts 2>&1 | grep -E "newContext|newPage|goto|fill"
```

```bash
pw:channel SEND> {"id":"qdfn@2","guid":"browser@65b4a8179eedb14b4bd24c82ea8793ae","method":"newContext","params":{"noDefaultViewport":false,"selectorEngines":[]}}
pw:channel SEND> {"id":"qdfn@3","guid":"browser-context@8b96348e78440e54728d7f724297e8c6","method":"newPage","params":{}}
pw:channel SEND> {"id":"qdfn@4","guid":"frame@c969accfc2489abbbca3c838d6703803","method":"goto","params":{"url":"https://the-internet.herokuapp.com/login","waitUntil":"load"}}
pw:channel SEND> {"id":"qdfn@5","guid":"frame@c969accfc2489abbbca3c838d6703803","method":"fill","params":{"selector":"internal:label=\"Username\"i","strict":true,"value":"tomsmith"}}
```

(Se quitó la marca de tiempo del inicio de cada línea; los `guid` cambian en cada ejecución.)

Fíjate en tres detalles que explican comportamientos que verás durante todo el curso:

1. `browser.newPage()` crea primero un **contexto** (`newContext`) y luego la página: toda página vive dentro de un contexto.
2. `page.goto()` se envía al **frame principal** (`guid: "frame@..."`), no a la página: la página es un contenedor de frames.
3. `getByLabel('Username')` viaja como un **selector interno** (`internal:label="Username"i`) con `"strict": true`. El localizador no busca nada en el cliente: el servidor resuelve el selector dentro del navegador, en el momento de la acción. Por eso los localizadores son "perezosos" (Módulo 4).

**Bajo el capó: el protocolo hacia el navegador.** Con `DEBUG=pw:protocol` ves lo que el servidor envía al navegador. Para el mismo script en Chromium:

```bash
DEBUG=pw:protocol npx tsx scripts/modulo-01/protocol-trace.ts 2>&1 | grep -E "createBrowserContext|createTarget|Page.navigate|Input.insertText"
```

```bash
pw:protocol SEND ► {"id":3,"method":"Target.createBrowserContext","params":{"disposeOnDetach":true}}
pw:protocol SEND ► {"id":5,"method":"Target.createTarget","params":{"url":"about:blank","browserContextId":"296C8567C322D59C031B2D8E9D7152F3"}}
pw:protocol SEND ► {"id":22,"method":"Page.navigate","params":{"url":"https://the-internet.herokuapp.com/login","frameId":"01D4EAFA535E3B5F1FCC75607CAB6903","referrerPolicy":"unsafeUrl"},...}
pw:protocol SEND ► {"id":31,"method":"Input.insertText","params":{"text":"tomsmith"},"sessionId":"7C5766B01C9EBC9BBF3ED549CF2364CB"}
```

Un solo `fill()` del cliente se convierte en varios comandos CDP: antes de `Input.insertText`, el servidor envía varios `Runtime.callFunctionOn` para encontrar el elemento, comprobar que se puede editar y enfocarlo. En la ejecución de verificación, el script completo, de apenas cinco líneas, produjo 214 líneas de protocolo entre comandos y eventos; el número exacto varía con cada carga de la página.

> **Nota:** `DEBUG=pw:protocol` y `DEBUG=pw:channel` escriben en la salida de error, por eso los comandos usan `2>&1` antes del `grep`.

**Pipe o WebSocket.** Por defecto, Playwright lanza el navegador y se comunica con él por un **pipe** (una tubería del sistema operativo entre procesos), no por la red. Puedes comprobarlo con `DEBUG=pw:browser`, que muestra los argumentos de arranque: Chromium recibe `--remote-debugging-pipe`, Firefox `-juggler-pipe` y WebKit `--inspector-pipe`. El WebSocket aparece cuando el navegador corre en **otra máquina o proceso** y te conectas a él:

```ts
// scripts/modulo-01/remote-connection.ts
import { chromium } from '@playwright/test';

// Lanza un servidor de navegador que acepta conexiones remotas por WebSocket.
const server = await chromium.launchServer();
const endpoint = server.wsEndpoint();
console.log(endpoint.replace(/[0-9a-f]{32}/, '<id>').replace(/:\d+\//, ':<puerto>/'));

// Cualquier proceso que conozca el endpoint puede controlar ese navegador.
const browser = await chromium.connect(endpoint);
console.log('conectado:', browser.isConnected());

await browser.close();
await server.close();
```

```bash
ws://[::1]:<puerto>/<id>
conectado: true
```

(El host puede aparecer como `[::1]` o `localhost` según la configuración de red de tu máquina.) Este es el mecanismo que usan las granjas de navegadores y los contenedores Docker remotos (Módulo 17).

> **Caso de uso para SDET:** Cuando una prueba falla con `Target page, context or browser has been closed`, el mensaje viene de esta arquitectura: el cliente envió un mensaje a un dispatcher cuyo objeto del servidor ya no existe. Entender que hay dos mitades te ayuda a buscar la causa correcta: casi siempre, algo cerró el contexto o la página antes de que terminara una acción pendiente (por ejemplo, un `await` olvidado, Módulo 2).

### 1.4 Un protocolo distinto para cada navegador

**Concepto.** Playwright no automatiza "Chrome, Firefox y Safari" instalados en tu máquina: descarga sus propias compilaciones de **Chromium, Firefox y WebKit**. Las de Firefox y WebKit están **parcheadas** para exponer un protocolo de automatización completo.

```ts
// scripts/modulo-01/browser-versions.ts
import { chromium, firefox, webkit } from '@playwright/test';

for (const browserType of [chromium, firefox, webkit]) {
  const browser = await browserType.launch();
  console.log(`${browserType.name().padEnd(8)} ${browser.version()}`);
  await browser.close();
}
```

```bash
npx tsx scripts/modulo-01/browser-versions.ts
```

```bash
chromium 159.0.8154.6
firefox  159.0
webkit   27.2
```

Cada navegador recibe sus órdenes en su propio protocolo. Estos son los primeros comandos que el servidor envió en el mismo script de la sección 1.3, capturados con `DEBUG=pw:protocol`:

| Navegador | Protocolo | Primeros comandos reales |
|---|---|---|
| Chromium | **CDP** | `Target.createBrowserContext`, `Target.createTarget`, `Page.navigate`, `Runtime.callFunctionOn`, `Input.insertText` |
| Firefox | **Juggler** (protocolo propio de Playwright, integrado en su compilación de Firefox) | `Browser.enable`, `Browser.createBrowserContext`, `Browser.newPage`, `Page.navigate`, `Runtime.evaluate` |
| WebKit | **Protocolo del Inspector de WebKit**, extendido con un dominio `Playwright` | `Playwright.enable`, `Playwright.createContext`, `Playwright.createPage`, `Emulation.setDeviceMetricsOverride`, `Target.sendMessageToTarget` |

**Y WebDriver BiDi.** El código de `playwright-core` 1.65 incluye una implementación de WebDriver BiDi (sus clases `BidiBrowser`, `BidiFirefox`, y canales como `moz-firefox` para controlar un Firefox estándar instalado en el sistema). Es una implementación **experimental**, no documentada como API pública; la configuración por defecto sigue usando Juggler para Firefox, como muestra la tabla. Para tus pruebas, la API de Playwright es idéntica en los tres navegadores: el protocolo es un detalle del servidor.

> **Caso de uso para SDET:** Que Playwright use su propia compilación de WebKit significa que tus pruebas en WebKit se acercan al motor de Safari, pero no **son** Safari en un iPhone real. Si un defecto solo aparece en Safari de iOS, necesitas además pruebas en dispositivos reales o en un servicio de nube. Saber qué ejecuta realmente tu pipeline evita conclusiones equivocadas del tipo "pasó en WebKit, entonces funciona en el iPhone".

### 1.5 El modelo de aislamiento: proceso, worker, navegador, contexto y página

**Concepto.** Playwright Test organiza la ejecución en capas, como un edificio de oficinas:

| Capa | Analogía | Qué es | Cuántas hay |
|---|---|---|---|
| **Proceso principal** | La recepción del edificio | El *test runner*: lee la configuración, reparte el trabajo y reúne los resultados | Una por ejecución |
| **Worker** | Un piso del edificio | Un proceso de Node.js independiente que ejecuta archivos de prueba | Tantos como `workers` (por defecto, la mitad de los núcleos de CPU) |
| **Browser** | La red eléctrica del piso | Una instancia de navegador; se **reutiliza** entre las pruebas de un mismo worker | Normalmente una por worker y proyecto |
| **BrowserContext** | Una oficina con llave propia | Un perfil aislado, como una ventana de incógnito: cookies, `localStorage`, caché y permisos propios | **Uno nuevo por cada prueba** |
| **Page** | Un escritorio dentro de la oficina | Una pestaña dentro de un contexto | Una (o más, si la prueba abre pestañas) |

**Bajo el capó.** Crear un navegador cuesta cientos de milisegundos; crear un contexto, unos pocos. Playwright aprovecha esa diferencia: lanza el navegador una vez por worker y crea un **contexto nuevo y vacío para cada prueba**. Así consigue aislamiento total sin pagar el costo de arrancar un navegador por prueba.

El aislamiento se puede comprobar: en este ejemplo, un contexto inicia sesión en Sauce Demo y otro contexto **del mismo navegador** intenta entrar directamente al inventario.

```ts
// tests/modulo-01/context-isolation.spec.ts
import { test, expect } from '@playwright/test';

test('dos contextos del mismo navegador no comparten la sesión', async ({ browser }) => {
  const loggedInContext = await browser.newContext();
  const anonymousContext = await browser.newContext();

  try {
    // Contexto A: inicia sesión.
    const pageA = await loggedInContext.newPage();
    await pageA.goto('https://www.saucedemo.com/');
    await pageA.getByPlaceholder('Username').fill('standard_user');
    await pageA.getByPlaceholder('Password').fill('secret_sauce');
    await pageA.getByRole('button', { name: 'Login' }).click();
    await expect(pageA.getByText('Products')).toBeVisible();

    // Contexto B: mismo navegador, otro "perfil". No hay sesión.
    const pageB = await anonymousContext.newPage();
    await pageB.goto('https://www.saucedemo.com/inventory.html');
    // El sitio redirige a la pantalla de login y muestra el error en un elemento con role="alert".
    await expect(pageB.getByRole('alert')).toHaveText(
      "Epic sadface: You can only access '/inventory.html' when you are logged in.",
    );

    // Las cookies de A no existen en B.
    const cookiesA = await loggedInContext.cookies();
    const cookiesB = await anonymousContext.cookies();
    console.log(`Cookies en A: ${cookiesA.length} | Cookies en B: ${cookiesB.length}`);
    expect(cookiesB).toHaveLength(0);
  } finally {
    // Los contextos que creas a mano, los cierras tú (Módulo 2, fugas de memoria).
    await loggedInContext.close();
    await anonymousContext.close();
  }
});
```

```bash
Cookies en A: 1 | Cookies en B: 0
  1 passed (2.6s)
```

> **Nota:** El mensaje de error de Sauce Demo es un `<h3>`, pero `getByRole('heading')` no lo encuentra: el elemento declara `role="alert"`, y un rol explícito **reemplaza** al rol implícito de la etiqueta en el árbol de accesibilidad. Los localizadores por rol buscan en ese árbol, no en el HTML (Módulo 4).

Para ver los workers en acción, esta prueba imprime en qué proceso y con qué navegador se ejecuta cada caso:

```ts
// tests/modulo-01/worker-model.spec.ts
import { test } from '@playwright/test';

// "parallel" permite que las pruebas de este archivo se repartan entre workers.
test.describe.configure({ mode: 'parallel' });

for (const id of [1, 2, 3, 4]) {
  test(`caso ${id}`, async ({ browser, page }, testInfo) => {
    await page.goto('https://the-internet.herokuapp.com/');
    console.log(
      `caso ${id} → worker ${testInfo.workerIndex}, pid ${process.pid}, ` +
        `navegador ${browser.version()}, contextos abiertos: ${browser.contexts().length}`,
    );
  });
}
```

```bash
npx playwright test tests/modulo-01/worker-model.spec.ts --project=chromium --workers=2 --reporter=line
```

```bash
caso 1 → worker 0, pid 48211, navegador 159.0.8154.6, contextos abiertos: 1
caso 2 → worker 1, pid 48212, navegador 159.0.8154.6, contextos abiertos: 1
caso 3 → worker 0, pid 48211, navegador 159.0.8154.6, contextos abiertos: 1
caso 4 → worker 1, pid 48212, navegador 159.0.8154.6, contextos abiertos: 1
  4 passed (3.1s)
```

(Los `pid`, el orden de las líneas y los tiempos cambian en cada ejecución.) Hay dos procesos (dos `pid`), cada uno con su navegador, y en cada prueba existe **un solo** contexto abierto: el que Playwright creó para esa prueba y cerrará al terminarla.

> **Caso de uso para SDET:** El aislamiento por contexto es la razón por la que las pruebas de Playwright pueden ejecutarse en paralelo sin interferir. Pero solo aísla lo que vive **en el navegador**. Si dos pruebas en workers distintos modifican el mismo usuario en la base de datos del entorno de pruebas, siguen chocando. El aislamiento de datos es tu responsabilidad (Módulos 9 y 12).

### 1.6 Playwright frente a Selenium WebDriver y Cypress

**Concepto.** Las tres herramientas automatizan navegadores, pero lo hacen desde lugares muy distintos, y esa diferencia de arquitectura explica sus ventajas y límites.

**Bajo el capó.**

- **Selenium WebDriver:** tu código envía comandos HTTP a un *driver* (chromedriver, geckodriver, safaridriver), que a su vez controla el navegador. Es el estándar W3C, con soporte oficial de los fabricantes de navegadores y la mayor variedad de lenguajes. Las esperas son explícitas: tú decides cuándo y qué esperar. Selenium 4 está incorporando WebDriver BiDi para obtener eventos.
- **Cypress:** tu prueba se ejecuta **dentro del navegador**, en el mismo bucle de eventos que la aplicación, y un proxy controla el tráfico de red. Eso le da acceso directo a la aplicación y una experiencia de depuración muy visual, pero hereda los límites del navegador: una pestaña a la vez y restricciones entre orígenes distintos.
- **Playwright:** tu prueba se ejecuta **fuera** del navegador y lo controla por un protocolo bidireccional (secciones 1.3 y 1.4), con un contexto aislado por prueba.

| Aspecto | Playwright | Selenium WebDriver | Cypress |
|---|---|---|---|
| Dónde corre la prueba | Proceso de Node.js (u otro lenguaje) fuera del navegador | Proceso del lenguaje, fuera del navegador | Dentro del navegador, junto a la aplicación |
| Comunicación | CDP / Juggler / Inspector por pipe o WebSocket, bidireccional | HTTP (W3C WebDriver); BiDi en adopción | Inyección en la página + proxy de red |
| Esperas | Automáticas antes de cada acción (*actionability*) y en las aserciones web-first | Explícitas (`WebDriverWait`) o implícitas globales | Automáticas en la cadena de comandos `cy.*`, con reintentos |
| Varias pestañas y ventanas | Sí: cada `Page` es una pestaña controlable | Sí, cambiando el foco con *window handles* | No: una sola pestaña por prueba |
| Iframes | Sí, con `frameLocator()` y `contentFrame()` | Sí, cambiando de contexto con `switchTo().frame()` | Limitado; requiere soluciones adicionales |
| Varios orígenes en una prueba | Sí | Sí | Con restricciones (`cy.origin`) |
| Red: interceptar y simular | Integrado (`page.route`, `context.route`, HAR) | Con BiDi o herramientas externas | Integrado (`cy.intercept`) |
| Lenguajes | TypeScript/JavaScript, Python, Java, .NET | Java, Python, C#, Ruby, JavaScript y más | JavaScript/TypeScript |
| Navegadores | Chromium, Firefox y WebKit (compilaciones propias), más canales de Chrome y Edge | Los navegadores reales instalados, con sus drivers oficiales | Familia Chrome, Firefox; WebKit experimental |
| Paralelismo | Integrado: workers, *sharding* y contextos aislados | Con Selenium Grid o el *runner* del lenguaje | Paralelización oficial mediante su servicio en la nube |
| Aislamiento entre pruebas | Un `BrowserContext` nuevo por prueba | Normalmente un navegador nuevo por prueba (más lento) | Limpieza del estado del navegador entre pruebas |

Ninguna herramienta es "la mejor" en abstracto. Playwright destaca cuando necesitas varias pestañas u orígenes, control de red, paralelismo integrado y pruebas de API y UI en la misma suite. Selenium sigue siendo la opción natural para equipos con grandes inversiones en Java o C# y para pruebas en navegadores comerciales reales a gran escala. Cypress ofrece una experiencia de desarrollo muy cómoda para aplicaciones de un solo origen.

> **Caso de uso para SDET:** Cuando te pidan justificar una migración de Selenium a Playwright, la discusión productiva no es "Playwright es más moderno", sino los costos medibles: cuánto tiempo de la suite se va en esperas explícitas y reintentos, cuántas pruebas inestables se deben a sincronización, y cuánto cuesta mantener la infraestructura de Grid. Este módulo te da el vocabulario técnico para esa conversación.

### 1.7 Tu primera prueba

Con la arquitectura clara, esta es una prueba completa. Usa Sauce Demo, un sitio público de práctica con un usuario de prueba conocido.

```ts
// tests/modulo-01/first-test.spec.ts
import { test, expect } from '@playwright/test';

test('un usuario estándar inicia sesión y ve el catálogo', async ({ page }) => {
  // 1. Navegar: Playwright espera al evento "load" antes de continuar.
  await page.goto('https://www.saucedemo.com/');

  // 2. Interactuar con localizadores orientados al usuario.
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // 3. Verificar con aserciones web-first: reintentan hasta cumplirse o agotar el tiempo.
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products')).toBeVisible();
});
```

```bash
npx playwright test tests/modulo-01/first-test.spec.ts --project=chromium --reporter=line
```

```bash
Running 1 test using 1 worker

[1/1] [chromium] › tests/modulo-01/first-test.spec.ts:4:1 › un usuario estándar inicia sesión y ve el catálogo
  1 passed (1.3s)
```

Lo que ocurrió, conectado con este módulo:

1. El proceso principal leyó la configuración y lanzó **un worker**.
2. El worker lanzó Chromium por un pipe y le pidió un **contexto nuevo** y una **página** (la *fixture* `page`).
3. Cada `await` envió un mensaje al dispatcher correspondiente, que lo tradujo a comandos CDP.
4. Al terminar la prueba, Playwright cerró el contexto: la sesión de `standard_user` desapareció con él.

### Ejercicios del módulo 1

#### Ejercicio 1 (básico): la misma prueba en tres navegadores

Configura un `playwright.config.ts` con tres proyectos (Chromium, Firefox y WebKit) y ejecuta `tests/modulo-01/first-test.spec.ts` en los tres.

**Criterios de verificación:**

- `npx playwright test tests/modulo-01/first-test.spec.ts --list` muestra **3** pruebas, una por proyecto.
- La ejecución completa termina con `3 passed`.

<details>
<summary>Solución</summary>

```ts
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  reporter: 'line',
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
```

```bash
npx playwright test tests/modulo-01/first-test.spec.ts --list
```

```bash
Listing tests:
  [chromium] › modulo-01/first-test.spec.ts:4:1 › un usuario estándar inicia sesión y ve el catálogo
  [firefox] › modulo-01/first-test.spec.ts:4:1 › un usuario estándar inicia sesión y ve el catálogo
  [webkit] › modulo-01/first-test.spec.ts:4:1 › un usuario estándar inicia sesión y ve el catálogo
Total: 3 tests in 1 file
```

Cada proyecto es una "copia" de la suite con otra configuración: aquí cambia el navegador, pero también podría cambiar el dispositivo emulado, la URL base o el idioma (Módulo 3). Los dispositivos `Desktop Chrome`, `Desktop Firefox` y `Desktop Safari` fijan el motor, el tamaño de ventana y el *user agent*.

</details>

#### Ejercicio 2 (básico): lee el protocolo

Ejecuta `scripts/modulo-01/protocol-trace.ts` con `DEBUG=pw:protocol` y responde con comandos, no a ojo:

1. ¿Cuántas veces se envió el comando `Page.navigate`?
2. ¿Qué comando CDP escribió el texto `tomsmith`?

**Criterios de verificación:** dos comandos de terminal cuya salida responde cada pregunta.

<details>
<summary>Solución</summary>

```bash
DEBUG=pw:protocol npx tsx scripts/modulo-01/protocol-trace.ts 2>&1 | grep 'SEND' | grep -c '"method":"Page.navigate"'
```

```bash
1
```

```bash
DEBUG=pw:protocol npx tsx scripts/modulo-01/protocol-trace.ts 2>&1 | grep 'SEND' | grep '"text":"tomsmith"' | grep -o '"method":"[A-Za-z.]*"'
```

```bash
"method":"Input.insertText"
```

Filtrar por `SEND` evita contar los eventos que el navegador envía de vuelta (`◀ RECV`). Filtrar por `"text":"tomsmith"`, y no solo por `tomsmith`, importa: el texto también viaja como argumento de un `Runtime.callFunctionOn` previo, con el que Playwright prepara el campo, así que una búsqueda más amplia devolvería dos comandos. `fill()` no simula tecla por tecla: inserta el texto completo con `Input.insertText`, como haría un usuario que pega texto. Si necesitas eventos de teclado individuales, existe `pressSequentially()` (Módulo 7).

</details>

#### Ejercicio 3 (intermedio): aislamiento del carrito entre contextos

Escribe una prueba que use **dos contextos** del mismo navegador. En ambos, inicia sesión con `standard_user`. En el contexto A, agrega "Sauce Labs Backpack" al carrito. Verifica que:

- En A, el ícono del carrito muestra `1`.
- En B, el ícono del carrito no muestra ningún número.

**Criterios de verificación:** la prueba pasa, y cierra ambos contextos aunque falle una aserción.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-01/exercise-3-cart-isolation.spec.ts
import { test, expect, type Browser, type Page } from '@playwright/test';

async function loginInNewContext(browser: Browser): Promise<{ page: Page; close: () => Promise<void> }> {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  return { page, close: () => context.close() };
}

test('el carrito de un contexto no aparece en otro', async ({ browser }) => {
  const sessionA = await loginInNewContext(browser);
  const sessionB = await loginInNewContext(browser);

  try {
    const backpack = sessionA.page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
    await backpack.getByRole('button', { name: 'Add to cart' }).click();

    await expect(sessionA.page.locator('.shopping_cart_badge')).toHaveText('1');
    await expect(sessionB.page.locator('.shopping_cart_badge')).toHaveCount(0);
  } finally {
    await sessionA.close();
    await sessionB.close();
  }
});
```

Sauce Demo guarda el carrito en el `localStorage` del navegador. Como cada contexto tiene su propio almacenamiento, el carrito de A no existe en B, aunque sea el mismo usuario. `toHaveCount(0)` es la forma correcta de afirmar que un elemento **no existe**: reintenta hasta que la cuenta sea cero (Módulo 5).

</details>

#### Ejercicio 4 (reto): demuestra la reutilización del navegador

Escribe un archivo con 6 pruebas en modo paralelo que registren `testInfo.workerIndex`, `process.pid` y un identificador del navegador que **no cambie** mientras el navegador sea el mismo. Ejecútalo con `--workers=2` y demuestra con la salida que:

1. Hay exactamente 2 procesos distintos.
2. Todas las pruebas de un mismo worker usaron el mismo navegador.

**Pista:** la fixture `browser` es la misma instancia de objeto durante toda la vida del worker; puedes asignarle un identificador con un `WeakMap`.

**Criterios de verificación:** la salida muestra dos `pid` distintos, y para cada `pid` un único identificador de navegador.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-01/exercise-4-browser-reuse.spec.ts
import { test, type Browser } from '@playwright/test';

test.describe.configure({ mode: 'parallel' });

// Vive a nivel de módulo: cada worker (proceso) tiene su propia copia.
const browserIds = new WeakMap<Browser, string>();
let nextId = 1;

function idFor(browser: Browser): string {
  let id = browserIds.get(browser);
  if (id === undefined) {
    id = `navegador-${process.pid}-${nextId++}`;
    browserIds.set(browser, id);
  }
  return id;
}

for (const n of [1, 2, 3, 4, 5, 6]) {
  test(`prueba ${n}`, async ({ browser }, testInfo) => {
    console.log(`prueba ${n}: worker ${testInfo.workerIndex}, pid ${process.pid}, ${idFor(browser)}`);
  });
}
```

```bash
npx playwright test tests/modulo-01/exercise-4-browser-reuse.spec.ts --project=chromium --workers=2 --reporter=line
```

```bash
prueba 1: worker 0, pid 51834, navegador-51834-1
prueba 2: worker 1, pid 51835, navegador-51835-1
prueba 3: worker 0, pid 51834, navegador-51834-1
prueba 4: worker 1, pid 51835, navegador-51835-1
prueba 5: worker 0, pid 51834, navegador-51834-1
prueba 6: worker 1, pid 51835, navegador-51835-1
  6 passed (1.2s)
```

(Los `pid` y el orden cambian en cada ejecución.) Cada `pid` tiene un solo identificador terminado en `-1`: el navegador se creó una vez por worker y se reutilizó. Un `WeakMap` no impide que el recolector de basura libere el navegador cuando el worker termina, así que el registro no provoca fugas de memoria.

</details>

---

## Módulo 2: Fundamentos de TypeScript y asincronismo para SDETs

El Módulo 1 mostró que cada acción de Playwright es un mensaje que viaja a otro proceso y vuelve. Este módulo explica la consecuencia directa: **todo en Playwright es asíncrono**, y un solo `await` olvidado puede producir pruebas que pasan por casualidad. También verás cómo el sistema de tipos y Zod protegen tus pruebas de datos inesperados.

> **Nota:** Si TypeScript es nuevo para ti, el manual *TypeScript para SDETs: El curso definitivo* (`ts-course/manual-definitivo-ts.md`) explica en profundidad los temas que aquí se aplican a Playwright: el Event Loop y las promesas (Módulos 1 y 5), `unknown` y las guardas de tipo (Módulos 1 y 6) y la configuración de `tsconfig.json` (Módulos 0 y 8).

### 2.1 Dos bucles de eventos que se comunican por mensajes

**Concepto.** Una prueba de Playwright involucra **dos** bucles de eventos que no comparten memoria:

- El de **Node.js**, donde corre el código de tu prueba.
- El del **navegador**, donde corre el JavaScript de la aplicación.

Entre ellos solo viajan mensajes (Módulo 1). Por eso ninguna operación que toque el navegador puede devolver un resultado inmediato: el resultado llega más tarde, como la respuesta a una carta. En JavaScript, "un resultado que llegará más tarde" es una **promesa** (*Promise*).

**Bajo el capó.** Cuando llamas a `page.title()`, el cliente envía el mensaje y devuelve **de inmediato** una promesa pendiente. Node.js sigue ejecutando tu código. Cuando el navegador responde, la promesa se cumple y el código que esperaba con `await` continúa, como una microtarea del bucle de Node.js.

```ts
// tests/modulo-02/two-event-loops.spec.ts
import { test, expect } from '@playwright/test';

test('una operación del navegador devuelve una promesa que se cumple después', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/');
  const steps: string[] = [];

  // Sin await: obtenemos la promesa, no el resultado.
  const pending = page.evaluate(async () => {
    // Esto se ejecuta en el navegador: espera 300 ms en SU bucle de eventos.
    await new Promise((resolve) => setTimeout(resolve, 300));
    return document.title;
  });
  steps.push(`1. Node.js recibió: ${pending instanceof Promise ? 'una Promise pendiente' : 'un valor'}`);

  // Node.js no se bloqueó: siguió ejecutando mientras el navegador esperaba.
  steps.push('2. Node.js siguió trabajando sin esperar al navegador');

  const title = await pending;
  steps.push(`3. Con await, la promesa se cumplió con: "${title}"`);

  console.log(steps.join('\n'));
  expect(title).toBe('The Internet');
});
```

```bash
1. Node.js recibió: una Promise pendiente
2. Node.js siguió trabajando sin esperar al navegador
3. Con await, la promesa se cumplió con: "The Internet"
  1 passed (1.3s)
```

### 2.2 Qué lleva `await` y qué no

**Concepto.** No todo en Playwright es asíncrono. La regla es simple: **si la operación necesita al navegador, devuelve una promesa y lleva `await`**. Crear un localizador no necesita al navegador: solo describe **cómo** encontrar un elemento.

| Código | ¿Devuelve promesa? | Por qué |
|---|---|---|
| `page.getByRole('button', { name: 'Login' })` | No | Crea un `Locator`: una descripción, no una búsqueda |
| `locator.filter({ hasText: 'x' })`, `locator.first()` | No | Refinan la descripción |
| `locator.click()`, `locator.fill('x')` | **Sí** | Actúan en el navegador |
| `locator.textContent()`, `locator.count()` | **Sí** | Leen del navegador |
| `page.goto(url)`, `page.waitForResponse(url)` | **Sí** | Esperan algo del navegador |
| `expect(locator).toBeVisible()` | **Sí** | Aserción web-first: reintenta consultando al navegador |
| `expect(page).toHaveURL(/inventory/)` | **Sí** | Aserción web-first sobre la página |
| `expect(count).toBe(6)` | No | Aserción genérica sobre un valor que ya tienes en Node.js |

```ts
// tests/modulo-02/await-rules.spec.ts
import { test, expect } from '@playwright/test';

test('await solo donde interviene el navegador', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Sin await: solo describimos los elementos.
  const username = page.getByPlaceholder('Username');
  const password = page.getByPlaceholder('Password');
  const loginButton = page.getByRole('button', { name: 'Login' });

  // Con await: cada acción viaja al navegador.
  await username.fill('standard_user');
  await password.fill('secret_sauce');
  await loginButton.click();

  // Aserción web-first: lleva await porque reintenta contra el navegador.
  await expect(page.locator('.inventory_item')).toHaveCount(6);

  // Leer un valor lleva await; comprobar ese valor ya no.
  const itemCount = await page.locator('.inventory_item').count();
  expect(itemCount).toBe(6);
});
```

### 2.3 Qué pasa cuando olvidas un `await`

**Concepto.** Una promesa a la que nadie espera es una **promesa flotante** (*floating promise*). La operación se inicia, pero tu prueba sigue adelante sin saber cuándo termina ni si falló. Es la causa más común de pruebas inestables en Playwright.

Estas tres pruebas tienen un `await` olvidado cada una:

```ts
// tests/modulo-02/missing-await.spec.ts
import { test, expect } from '@playwright/test';

// ⚠️ Archivo con errores intencionales: las dos primeras pruebas fallan a propósito.

test('aserción sin await', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  expect(page.getByRole('heading', { name: 'Login Page' })).toBeVisible();
});

test('acción sin await', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  page.getByLabel('Username').fill('tomsmith');
});

test('navegación sin await', async ({ page }) => {
  page.goto('https://the-internet.herokuapp.com/login');
  await expect(page.getByRole('heading', { name: 'Login Page' })).toBeVisible();
});
```

```bash
npx playwright test tests/modulo-02/missing-await.spec.ts --project=chromium --reporter=line
```

```bash
  1) [chromium] › tests/modulo-02/missing-await.spec.ts:6:1 › aserción sin await ──────────────

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: 'Login Page' })
    Expected: visible
    Error: Test ended.

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: 'Login Page' }) with timeout 5000ms
      - waiting for getByRole('heading', { name: 'Login Page' })
      - Test ended.

  2) [chromium] › tests/modulo-02/missing-await.spec.ts:11:1 › acción sin await ───────────────

    Error: locator.fill: Test ended.
    Call log:
      - waiting for getByLabel('Username')

  2 failed
    [chromium] › tests/modulo-02/missing-await.spec.ts:6:1 › aserción sin await ───────────────
    [chromium] › tests/modulo-02/missing-await.spec.ts:11:1 › acción sin await ────────────────
  1 passed (4.2s)
```

(Se omitieron las líneas de código fuente y las rutas que Playwright imprime con cada error.) Hay tres lecciones en esta salida:

1. **Playwright detecta operaciones pendientes al terminar la prueba.** Cuando la función de la prueba termina, Playwright cierra el contexto. Cualquier acción o aserción que siguiera en curso falla con `Test ended.`, **incluso una aserción que habría pasado**: el encabezado "Login Page" sí existe, pero la prueba terminó antes de que la aserción pudiera comprobarlo.
2. **El mensaje apunta a la línea exacta.** El error se reporta en la línea de la promesa flotante, no en otra parte.
3. **El tercer caso pasa, y es el más peligroso.** El `goto` sin `await` empezó la navegación, y la aserción siguiente, que sí espera, reintentó hasta que la página cargó. La prueba "funciona" por casualidad. Si mañana alguien inserta una acción entre esas dos líneas, por ejemplo un `fill`, esa acción puede ejecutarse sobre `about:blank` antes de que exista el formulario.

**Cómo detectarlo.** El compilador no lo detecta: `npx tsc` acepta los tres casos sin errores, porque ignorar una promesa es código válido. Las defensas, de más a menos automáticas:

| Defensa | Qué detecta | Estado con TypeScript 7 |
|---|---|---|
| Detección de Playwright al terminar la prueba (`Test ended.`) | Acciones y aserciones que siguen pendientes cuando la prueba termina | Siempre activa; es la que viste arriba |
| Regla `@typescript-eslint/no-floating-promises` | Cualquier promesa ignorada, en tiempo de edición | `typescript-eslint` todavía no es compatible con TypeScript 7 (solo con versiones menores que 6.1), como explica el Módulo 0 del manual de TypeScript |
| Regla `playwright/missing-playwright-await` del plugin `eslint-plugin-playwright` | `expect` web-first y acciones sin `await` | Necesita el analizador de `typescript-eslint` para leer TypeScript, con la misma limitación |
| Revisión de código con una regla simple | Toda llamada a `page.`, `locator.` o `expect(locator)` que actúe en el navegador empieza con `await` | Siempre disponible |

> **Caso de uso para SDET:** En una revisión de código, busca las acciones sin `await` como buscarías una aserción ausente. El tercer caso de arriba no produce ningún error hoy, pero convierte la prueba en una bomba de tiempo: pasa mientras el orden de las líneas sea el actual.

### 2.4 Esperar dos cosas a la vez: el patrón de la promesa iniciada

**Concepto.** A veces necesitas esperar un evento que **provoca tu propia acción**: una pestaña nueva que abre un clic, una respuesta de red que dispara un botón, una descarga. Si haces clic y **después** empiezas a esperar, el evento puede haber ocurrido ya, y la espera nunca termina.

**Bajo el capó.** La solución es iniciar la espera **antes** de la acción, guardando la promesa sin `await`, y esperarla después. Este es un uso **intencional** de una promesa que todavía no se espera, a diferencia de una promesa flotante: la promesa se guarda en una variable y se espera unas líneas más abajo.

```ts
// tests/modulo-02/wait-for-event.spec.ts
import { test, expect } from '@playwright/test';

test('una pestaña nueva que abre un clic', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  // 1. Empezar a escuchar ANTES del clic (sin await todavía).
  const popupPromise = page.waitForEvent('popup');

  // 2. Provocar el evento.
  await page.getByRole('link', { name: 'Click Here' }).click();

  // 3. Ahora sí, esperar el resultado.
  const popup = await popupPromise;
  await expect(popup.getByRole('heading', { name: 'New Window' })).toBeVisible();
  await expect(popup).toHaveURL(/\/windows\/new/);
});
```

> **Nota:** Una variante equivalente es `const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link', { name: 'Click Here' }).click()])`. `Promise.all` inicia las dos operaciones y espera ambas. El patrón de la promesa guardada se lee mejor cuando entre la espera y el resultado hay más pasos.

### 2.5 Fugas de memoria en suites de pruebas

**Concepto.** Una fuga de memoria (*memory leak*) aparece cuando tu código mantiene referencias a objetos que ya no necesita, y el recolector de basura no puede liberarlos. En una prueba aislada nunca se nota. En una suite de miles de pruebas que comparten un mismo worker durante una hora, termina en un worker que se queda sin memoria.

**Bajo el capó.** En Playwright, las tres fuentes más comunes son:

| Fuente | Por qué fuga | Corrección |
|---|---|---|
| Contextos o páginas creados a mano con `browser.newContext()` | El navegador es compartido por todo el worker: lo que no cierres, sigue abierto hasta que el worker termine | Cerrarlos en un bloque `finally`, o mejor, usar fixtures que los cierran (Módulo 13) |
| Listeners `page.on(...)` registrados en objetos de larga vida | Cada listener retiene su función y todo lo que esta captura en su *closure* | Quitarlos con `page.off(...)` o devolver una función de limpieza |
| Arreglos o mapas a nivel de módulo que acumulan respuestas, capturas o logs | Viven tanto como el worker | Guardar los datos dentro de la prueba, o limpiarlos en `afterEach` |

Esta prueba demuestra la primera fuente con la cuenta real de contextos abiertos del navegador:

```ts
// tests/modulo-02/context-leak.spec.ts
import { test, expect } from '@playwright/test';

test('los contextos creados a mano se acumulan si no se cierran', async ({ browser }) => {
  const before = browser.contexts().length;

  // ❌ Fuga: tres contextos que nadie cierra.
  for (let i = 0; i < 3; i++) {
    await browser.newContext();
  }
  console.log(`Contextos abiertos tras la fuga: ${browser.contexts().length - before}`);

  // ✅ Corrección: cerrar todo lo que esta prueba creó.
  for (const context of browser.contexts().slice(before)) {
    await context.close();
  }
  console.log(`Contextos abiertos tras cerrar: ${browser.contexts().length - before}`);
  expect(browser.contexts().length).toBe(before);
});
```

```bash
Contextos abiertos tras la fuga: 3
Contextos abiertos tras cerrar: 0
  1 passed (1.1s)
```

> **Caso de uso para SDET:** Si las pruebas de un worker se vuelven más lentas con el tiempo, o si el worker termina con `JavaScript heap out of memory` en una prueba que no tiene nada de especial, sospecha de una fuga. La prueba que falla rara vez es la culpable: es solo la que estaba corriendo cuando se acabó la memoria.

### 2.6 Tipado estricto en pruebas

**Concepto.** El paquete `@playwright/test` exporta los tipos de todos sus objetos: `Page`, `Locator`, `BrowserContext`, `Browser`, `APIRequestContext`, `APIResponse`. Usarlos en tus funciones auxiliares convierte errores de ejecución en errores de compilación.

```ts
// tests/modulo-02/typed-helpers.spec.ts
import { test, expect, type Page, type Locator } from '@playwright/test';

type Credentials = { username: string; password: string };

const STANDARD_USER: Credentials = { username: 'standard_user', password: 'secret_sauce' };

// La firma documenta qué recibe y qué devuelve: no hay que leer el cuerpo para usarla.
async function login(page: Page, credentials: Credentials): Promise<void> {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill(credentials.username);
  await page.getByPlaceholder('Password').fill(credentials.password);
  await page.getByRole('button', { name: 'Login' }).click();
}

// Devuelve un Locator (síncrono): quien lo use decide qué hacer con él.
function productCard(page: Page, productName: string): Locator {
  return page.locator('.inventory_item').filter({ hasText: productName });
}

test('helpers tipados', async ({ page }) => {
  await login(page, STANDARD_USER);

  // @ts-expect-error: falta la propiedad 'password'; el compilador lo detecta antes de ejecutar.
  const incomplete: Credentials = { username: 'locked_out_user' };
  expect(incomplete.username).toBe('locked_out_user');

  await expect(productCard(page, 'Sauce Labs Backpack').locator('.inventory_item_price')).toHaveText('$29.99');
});
```

Sin el comentario `@ts-expect-error`, `npx tsc` reporta:

```bash
error TS2741: Property 'password' is missing in type '{ username: string; }' but required in type 'Credentials'.
```

**El punto ciego: los datos que vienen de fuera.** `response.json()` devuelve `Promise<any>`. El tipo `any` desactiva todas las comprobaciones (Módulo 1 del manual de TypeScript), así que cualquier cosa que leas de una API o de un archivo JSON es, para el compilador, "lo que tú digas". Ahí entra Zod.

### 2.7 Validación en tiempo de ejecución con Zod

**Concepto.** TypeScript revisa tu **código**, pero sus tipos se borran al ejecutar: nunca verifican los **datos** reales. **Zod** es una biblioteca que define un **esquema** (la forma esperada de los datos), lo valida en tiempo de ejecución y, además, genera el tipo de TypeScript a partir de ese mismo esquema. Una sola definición sirve para las dos cosas.

**Bajo el capó.** Un esquema de Zod es un objeto que sabe validarse. `Schema.parse(data)` devuelve los datos tipados o lanza un error con la lista de problemas. `Schema.safeParse(data)` no lanza: devuelve `{ success: true, data }` o `{ success: false, error }`. `z.infer<typeof Schema>` extrae el tipo de TypeScript.

Esta prueba crea una reserva en la API pública Restful-Booker y valida el contrato de la respuesta:

```ts
// tests/modulo-02/zod-booking.spec.ts
import { test, expect } from '@playwright/test';
import { z } from 'zod';

// El esquema es el contrato: si la API cambia, la prueba lo detecta.
const BookingSchema = z.object({
  firstname: z.string().min(1),
  lastname: z.string().min(1),
  totalprice: z.number().int().nonnegative(),
  depositpaid: z.boolean(),
  bookingdates: z.object({
    checkin: z.iso.date(),
    checkout: z.iso.date(),
  }),
  additionalneeds: z.string().optional(),
});

const CreateBookingResponseSchema = z.object({
  bookingid: z.number().int().positive(),
  booking: BookingSchema,
});

// El tipo se deriva del esquema: nunca se desincronizan.
type Booking = z.infer<typeof BookingSchema>;

test('el contrato de creación de reservas se cumple', async ({ request }) => {
  const newBooking: Booking = {
    firstname: 'Ana',
    lastname: 'López',
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2026-12-01', checkout: '2026-12-05' },
    additionalneeds: 'Desayuno',
  };

  const response = await request.post('https://restful-booker.herokuapp.com/booking', {
    data: newBooking,
    headers: { Accept: 'application/json' },
  });
  expect(response.ok()).toBe(true);

  // response.json() es any; parse() lo convierte en un valor tipado y validado.
  const body = CreateBookingResponseSchema.parse(await response.json());

  expect(body.booking).toEqual(newBooking);
  console.log(`Reserva creada con id numérico: ${body.bookingid > 0}`);
});
```

```bash
Reserva creada con id numérico: true
  1 passed (1.8s)
```

Cuando los datos no cumplen el esquema, `z.prettifyError()` produce un informe legible que dice **qué** campo falló y **por qué**:

```ts
// scripts/modulo-02/zod-errors.ts
import { z } from 'zod';

const BookingSummarySchema = z.object({
  firstname: z.string(),
  totalprice: z.number().int().nonnegative(),
});

// Una respuesta con dos defectos de contrato.
const result = BookingSummarySchema.safeParse({ firstname: 42, totalprice: -1 });

if (!result.success) {
  console.log(z.prettifyError(result.error));
}
```

```bash
✖ Invalid input: expected string, received number
  → at firstname
✖ Too small: expected number to be >=0
  → at totalprice
```

> **Nota:** Los mensajes de Zod están en inglés. Zod permite traducirlos (`z.config(z.locales.es())`), pero en una suite corporativa conviene mantenerlos en inglés, que es como aparecen en la documentación y en los foros.

> **Caso de uso para SDET:** Una prueba de API que solo comprueba `status === 200` pasa aunque el backend devuelva `totalprice` como texto o pierda el campo `bookingdates`. Con un esquema de Zod, cada prueba que toca la API también verifica el contrato, sin escribir una aserción por campo. El Módulo 10 lleva esta idea a la validación completa de contratos.

### 2.8 Un tsconfig corporativo para un proyecto de Playwright

**Concepto.** El `tsconfig.json` de un proyecto de pruebas no compila nada (Playwright ejecuta los `.ts` directamente), pero sí decide **qué errores detecta el compilador**. En un equipo, eso es una política de calidad.

```json
{
  "compilerOptions": {
    "target": "ES2023",
    "lib": ["ES2023", "DOM"],
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "types": ["node"],
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noFallthroughCasesInSwitch": true,
    "noEmit": true,
    "allowImportingTsExtensions": true,
    "skipLibCheck": true
  },
  "include": ["tests/**/*", "pages/**/*", "fixtures/**/*", "core/**/*", "scripts/**/*", "playwright.config.ts"]
}
```

| Opción | Por qué en un proyecto de pruebas |
|---|---|
| `target` / `lib: ["ES2023", "DOM"]` | ES2023 da métodos como `toSorted()`; `DOM` da los tipos de `document` y `window` para las funciones que se ejecutan con `page.evaluate()` |
| `module` / `moduleResolution: "NodeNext"` | Sigue las reglas de Node.js con `"type": "module"`: imports relativos con extensión `.ts` |
| `strict` | Activa todas las comprobaciones estrictas, como `strictNullChecks` |
| `noUncheckedIndexedAccess` | `rows[0]` es `T \| undefined`: obliga a comprobar que una fila de tabla o un elemento de lista existe antes de usarlo |
| `noImplicitOverride` | En jerarquías de Page Objects, obliga a escribir `override` al redefinir un método de la clase base |
| `noFallthroughCasesInSwitch` | Evita que un `case` siga al siguiente por olvidar `break` o `return` |
| `noEmit` | Solo revisa tipos; nunca genera archivos `.js` |

Y los scripts que hacen de la revisión de tipos un paso obligatorio:

```json
{
  "type": "module",
  "scripts": {
    "typecheck": "tsc",
    "test": "playwright test",
    "test:ci": "npm run typecheck && playwright test"
  }
}
```

> **Caso de uso para SDET:** En CI, `npm run test:ci` falla en segundos si alguien rompe un tipo, antes de lanzar un solo navegador. Y como Playwright ejecuta los `.ts` sin revisar tipos (igual que tsx en el manual de TypeScript), sin ese paso un error de tipos solo aparecería cuando la prueba falle en tiempo de ejecución.

### Ejercicios del módulo 2

#### Ejercicio 1 (básico): corrige los await

Esta prueba tiene **cuatro** líneas a las que les falta `await`, y **una** que lo tiene de más. Corrígela sin cambiar su comportamiento esperado.

```ts
// tests/modulo-02/exercise-1-broken.spec.ts
import { test, expect } from '@playwright/test';

// ⚠️ Versión con errores intencionales: corrígela en tu propia copia.
test('inicio de sesión con errores de await', async ({ page }) => {
  page.goto('https://www.saucedemo.com/');
  const username = await page.getByPlaceholder('Username');
  page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  page.getByRole('button', { name: 'Login' }).click();
  expect(page.locator('.inventory_item')).toHaveCount(6);
  expect(await username.count()).toBe(0);
});
```

**Criterios de verificación:** la versión corregida pasa, y cada línea que habla con el navegador empieza con `await`.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-02/exercise-1-fixed.spec.ts
import { test, expect } from '@playwright/test';

test('inicio de sesión con los await correctos', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/'); // 1. faltaba
  const username = page.getByPlaceholder('Username'); // sobraba: crear un Locator es síncrono
  await username.fill('standard_user'); // 2. faltaba
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click(); // 3. faltaba
  await expect(page.locator('.inventory_item')).toHaveCount(6); // 4. faltaba
  expect(await username.count()).toBe(0); // correcto: await para leer, sin await para comparar
});
```

El `await` de más en `getByPlaceholder` no rompe nada (esperar un valor que no es promesa devuelve el mismo valor), pero confunde a quien lee el código: sugiere que crear un localizador habla con el navegador. La última línea vale `0` porque, después de iniciar sesión, el campo "Username" ya no existe en la página del inventario.

</details>

#### Ejercicio 2 (intermedio): una pestaña nueva con Promise.all

Reescribe la prueba de la sección 2.4 usando `Promise.all` en lugar de la promesa guardada, y agrega una verificación: después de cerrar la pestaña nueva, la página original sigue mostrando el encabezado "Opening a new window".

**Criterios de verificación:** la prueba pasa, y la pestaña nueva se cierra con `await popup.close()`.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-02/exercise-2-popup.spec.ts
import { test, expect } from '@playwright/test';

test('pestaña nueva con Promise.all', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  // Promise.all inicia la espera y el clic a la vez, y espera ambas.
  const [popup] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByRole('link', { name: 'Click Here' }).click(),
  ]);

  await expect(popup.getByRole('heading', { name: 'New Window' })).toBeVisible();
  await popup.close();

  // La página original no se vio afectada.
  await expect(page.getByRole('heading', { name: 'Opening a new window' })).toBeVisible();
});
```

El orden de los elementos dentro de `Promise.all` no importa para la sincronización: ambas operaciones se inician antes de que cualquiera termine. Lo que sí importa es el orden de los resultados: el primer valor del arreglo corresponde a la primera promesa, por eso `[popup]` recibe la pestaña.

</details>

#### Ejercicio 3 (intermedio): el contrato de autenticación

La API de Restful-Booker tiene un endpoint `POST /auth`. Con las credenciales `admin` / `password123` responde `{"token": "..."}`; con credenciales incorrectas responde **también con estado 200**, pero con `{"reason": "Bad credentials"}`.

Define con Zod una **unión** de los dos posibles cuerpos, y escribe una prueba que verifique ambos casos usando `safeParse` y la propiedad que distingue a cada uno.

**Criterios de verificación:** la prueba pasa; el token es un texto no vacío; con credenciales incorrectas, el cuerpo contiene `reason` y no contiene `token`.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-02/exercise-3-auth-contract.spec.ts
import { test, expect } from '@playwright/test';
import { z } from 'zod';

const AuthSuccessSchema = z.object({ token: z.string().min(1) });
const AuthFailureSchema = z.object({ reason: z.string() });
const AuthResponseSchema = z.union([AuthSuccessSchema, AuthFailureSchema]);

const AUTH_URL = 'https://restful-booker.herokuapp.com/auth';

test('el endpoint de autenticación respeta su contrato', async ({ request }) => {
  const ok = await request.post(AUTH_URL, { data: { username: 'admin', password: 'password123' } });
  const okBody = AuthResponseSchema.safeParse(await ok.json());
  expect(okBody.success).toBe(true);
  expect(okBody.success && 'token' in okBody.data).toBe(true);

  const bad = await request.post(AUTH_URL, { data: { username: 'admin', password: 'incorrecta' } });
  // Esta API responde 200 incluso con credenciales incorrectas: el estado no basta.
  expect(bad.status()).toBe(200);
  const badBody = AuthResponseSchema.parse(await bad.json());
  expect('reason' in badBody && badBody.reason).toBe('Bad credentials');
  expect('token' in badBody).toBe(false);
});
```

`z.union` prueba cada esquema en orden y acepta el primero que coincide. El operador `in` estrecha el tipo (Módulo 6 del manual de TypeScript): después de `'reason' in badBody`, TypeScript sabe que `badBody.reason` existe. Esta API es un buen ejemplo de por qué validar solo el código de estado HTTP es insuficiente.

</details>

#### Ejercicio 4 (reto): un recolector de errores de JavaScript sin fugas

Una excepción de JavaScript no capturada en la página no aparece como mensaje de consola: Playwright la entrega en el evento `pageerror`, con un objeto `Error`. Escribe una función `collectPageErrors(page)` que:

1. Registre un listener del evento `pageerror` que guarde el mensaje de cada error.
2. Devuelva un objeto `{ errors, dispose }`, donde `errors` es el arreglo de mensajes y `dispose()` quita el listener.

Pruébala en `https://the-internet.herokuapp.com/javascript_error`, una página que lanza un error de JavaScript al cargar. Verifica que se capturó ese error y, para demostrar que `dispose()` funciona, provoca **otro** error en la página después de llamarlo y comprueba que ya no se registra.

**Criterios de verificación:** la prueba pasa; el listener se elimina aunque una aserción falle; el segundo error no aparece en `errors`.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-02/exercise-4-page-errors.spec.ts
import { test, expect, type Page } from '@playwright/test';

type PageErrorCollector = { errors: string[]; dispose: () => void };

function collectPageErrors(page: Page): PageErrorCollector {
  const errors: string[] = [];
  const onPageError = (error: Error): void => {
    errors.push(error.message);
  };
  page.on('pageerror', onPageError);
  // dispose() quita exactamente este listener: no afecta a otros que existan.
  return { errors, dispose: () => page.off('pageerror', onPageError) };
}

test('captura errores de JavaScript y deja de escuchar al limpiar', async ({ page }) => {
  const collector = collectPageErrors(page);

  try {
    await page.goto('https://the-internet.herokuapp.com/javascript_error');
    await expect.poll(() => collector.errors.length).toBe(1);
    console.log(`Error capturado: ${collector.errors[0]}`);
  } finally {
    collector.dispose();
  }

  // Un segundo error, provocado DESPUÉS de dispose(): no debe registrarse.
  const secondError = page.waitForEvent('pageerror');
  await page.evaluate(() => {
    setTimeout(() => {
      throw new Error('error posterior a dispose');
    }, 0);
  });
  await secondError; // El error ocurrió de verdad...
  expect(collector.errors).toHaveLength(1); // ...pero el recolector ya no escuchaba.
});
```

```bash
Error capturado: Cannot read properties of undefined (reading 'xyz')
  1 passed (1.4s)
```

`expect.poll()` reintenta la función hasta que la condición se cumple: el error llega como un evento, en algún momento durante la carga, así que leer `errors.length` una sola vez podría dar `0`. El bloque `finally` garantiza la limpieza aunque la aserción falle. La prueba de `dispose()` usa `waitForEvent` para saber con certeza que el segundo error **ocurrió**: así, `toHaveLength(1)` demuestra que el listener ya no estaba, y no solo que el error todavía no había llegado. Este patrón (registrar, devolver un `dispose`, limpiar en `finally`) es la base de las fixtures con *teardown* que verás en el Módulo 13.

> **Nota:** El mensaje del error (`Cannot read properties of undefined (reading 'xyz')`) lo genera el motor de JavaScript del navegador, por eso aparece en inglés.

</details>

---

## Módulo 3: Setup enterprise y configuración exhaustiva

Un proyecto de automatización corporativo no empieza con un test: empieza con una configuración que decide cómo se ejecutan **todos** los tests. En este módulo construyes esa base pieza por pieza: la estructura de carpetas, cada opción de `playwright.config.ts`, los proyectos por navegador y dispositivo, los tiempos límite y una configuración de entorno validada con Zod que falla de inmediato si algo está mal.

> **Entorno verificado:** todos los ejemplos de este módulo se ejecutaron en macOS con Node.js 26.13.1, TypeScript 7.0.2 y `@playwright/test` 1.65.1, contra los sitios públicos `saucedemo.com` y `selenium.dev`.

### 3.1 Crear el proyecto

**Concepto.** `npm init playwright@latest` ejecuta el paquete `create-playwright`, un asistente que instala `@playwright/test`, descarga los navegadores y genera un archivo de configuración y un test de ejemplo.

```bash
npm init playwright@latest
```

El asistente pregunta el lenguaje, la carpeta de tests, si quieres un workflow de GitHub Actions y si debe instalar los navegadores. En un entorno de CI, o para documentar el proceso en un README, usa la versión no interactiva:

```bash
npm init playwright@latest -- --quiet --lang=TypeScript --browser=chromium --browser=firefox --browser=webkit --gha
```

| Opción | Efecto |
|---|---|
| `--quiet` | No hace preguntas: usa los valores por defecto y los que pases |
| `--lang <language>` | Lenguaje del proyecto (`js` o `TypeScript`) |
| `--browser <browser...>` | Navegadores del config inicial (por defecto `chromium,firefox,webkit`) |
| `--no-browsers` | No descarga navegadores (se instalan después con `npx playwright install`) |
| `--no-examples` | No crea tests de ejemplo |
| `--install-deps` | Instala también las dependencias del sistema operativo (Linux) |
| `--gha` | Crea un workflow de GitHub Actions |
| `--ct` | Instala Playwright Component Testing |

**Bajo el capó.** `npx playwright install` descarga **builds propios de Playwright** de Chromium, Firefox y WebKit, no los navegadores que tienes instalados. Cada versión de `@playwright/test` está atada a versiones exactas de esos builds; por eso, al actualizar Playwright, debes volver a ejecutar `npx playwright install`. En Linux, `npx playwright install --with-deps` instala además las bibliotecas del sistema que los navegadores necesitan (fuentes, códecs, librerías gráficas).

Después del asistente, completa el proyecto con las dependencias que usa este curso:

```bash
npm install -D typescript @types/node zod dotenv
npm pkg set type=module
```

### 3.2 Estructura de carpetas corporativa

```text
mi-framework-e2e/
├── config/
│   └── env.ts                 # Variables de entorno validadas con Zod
├── tests/
│   ├── setup/
│   │   └── auth.setup.ts      # Proyecto "setup": login y storageState
│   ├── modulo-03/             # Tests organizados por dominio o módulo
│   └── modulo-04/
├── .auth/                     # Sesiones guardadas (NUNCA se versiona)
├── test-results/              # Artefactos de cada ejecución (no se versiona)
├── playwright-report/         # Reporte HTML (no se versiona)
├── .env.example               # Plantilla de variables (sí se versiona)
├── .env                       # Valores reales (NUNCA se versiona)
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

Agrega al `.gitignore` las carpetas generadas y los secretos:

```bash
# .gitignore
node_modules/
test-results/
playwright-report/
blob-report/
.auth/
.env
```

**Caso de uso para SDET.** `.auth/` contiene cookies de sesión válidas. Subirla al repositorio equivale a publicar una contraseña: cualquiera con acceso al repo podría entrar a la aplicación como ese usuario.

El `tsconfig.json` del proyecto usa la misma configuración estricta del manual de TypeScript:

```json
{
  "compilerOptions": {
    "target": "ES2023",
    "lib": ["ES2023", "DOM"],
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noImplicitAny": true,
    "types": ["node"],
    "noEmit": true,
    "allowImportingTsExtensions": true,
    "skipLibCheck": true
  },
  "include": ["config/**/*", "tests/**/*", "playwright.config.ts"]
}
```

`DOM` en `lib` es necesario porque el código que pasas a `page.evaluate()` se ejecuta dentro del navegador y usa `document` y `window`.

### 3.3 Variables de entorno validadas con Zod

**Concepto.** Las URLs, usuarios y opciones cambian entre entornos (local, QA, staging). Se leen de **variables de entorno**, normalmente cargadas desde un archivo `.env` con el paquete `dotenv`.

**Bajo el capó.** `process.env` es un objeto donde **todos** los valores son `string | undefined`. Una variable mal escrita en `.env` (`BASE_ULR` en lugar de `BASE_URL`) no produce ningún error: simplemente vale `undefined`, y el primer test falla 30 segundos después con un mensaje que no menciona la causa. La solución es validar el entorno **una sola vez, al arrancar**, y detener todo si algo está mal: el principio **fail fast**.

La plantilla versionada documenta cada variable:

```bash
# .env.example
BASE_URL=https://www.saucedemo.com
TEST_ENV=qa
STANDARD_USER=standard_user
STANDARD_PASSWORD=secret_sauce
# Opcional: número de workers; si no se define, Playwright usa la mitad de los núcleos
# WORKERS=4
```

El módulo de entorno carga el archivo, valida con Zod y exporta un objeto ya tipado:

```ts
// config/env.ts
import { config } from 'dotenv';
import { z } from 'zod';

// quiet: true evita el mensaje "injected env (N) from .env" que dotenv imprime desde la versión 17.
config({ quiet: true });

const EnvSchema = z.object({
  BASE_URL: z.url(),
  TEST_ENV: z.enum(['local', 'qa', 'staging']).default('qa'),
  STANDARD_USER: z.string().min(1),
  STANDARD_PASSWORD: z.string().min(1),
  // Las variables de entorno siempre son texto: coerce las convierte a número.
  WORKERS: z.coerce.number().int().positive().optional(),
  // stringbool acepta "true", "1", "yes", "on"… y sus opuestos.
  CI: z.stringbool().default(false),
});

export type Env = z.infer<typeof EnvSchema>;

function loadEnv(): Env {
  const result = EnvSchema.safeParse(process.env);
  if (!result.success) {
    // Fail fast: el mensaje lista TODAS las variables inválidas de una vez.
    throw new Error(`Configuración de entorno inválida:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

export const env: Env = loadEnv();
```

- `safeParse` no lanza excepciones: devuelve `{ success: true, data }` o `{ success: false, error }`.
- `z.infer<typeof EnvSchema>` genera el tipo TypeScript a partir del esquema: el esquema es la única fuente de verdad.
- El resto del framework importa `env`, nunca `process.env` directamente. Así `env.BASE_URL` es `string` garantizado y `env.CI` es `boolean`.

Si arrancas con una URL inválida y sin usuario, Playwright ni siquiera intenta abrir un navegador:

```bash
BASE_URL=saucedemo.com STANDARD_USER= npx playwright test
```

```text
Error: Configuración de entorno inválida:
✖ Invalid URL
  → at BASE_URL
✖ Too small: expected string to have >=1 characters
  → at STANDARD_USER
```

> **Nota:** Los mensajes de Zod están en inglés por defecto. Zod 4 incluye traducciones: con `z.config(z.locales.es())` el primer error se imprime como `✖ Inválido URL`. La traducción es literal y a veces poco natural, por eso muchos equipos prefieren los mensajes en inglés en los logs.

**Caso de uso para SDET.** En un pipeline, un secreto que no se configuró en GitHub Actions produce este mensaje en el primer segundo del job, en lugar de 200 tests fallidos con `page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL`.

### 3.4 `playwright.config.ts`, opción por opción

Este es el archivo de configuración completo que usan los tests de los módulos 3 y 4:

```ts
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env.ts';

export const STORAGE_STATE = '.auth/standard-user.json';

export default defineConfig({
  // Dónde buscar tests y dónde guardar artefactos (trazas, capturas, videos).
  testDir: './tests',
  outputDir: './test-results',

  // Paralelismo: también los tests de un mismo archivo corren en paralelo.
  fullyParallel: true,
  // En CI, un test.only olvidado hace fallar toda la ejecución.
  forbidOnly: env.CI,
  // Reintentos solo en CI: localmente quieres ver el fallo de inmediato.
  retries: env.CI ? 2 : 0,
  // undefined = la mitad de los núcleos lógicos de la máquina.
  workers: env.WORKERS,

  reporter: env.CI
    ? [['dot'], ['html', { open: 'never' }]]
    : [['list'], ['html', { open: 'never' }]],

  // Tiempos límite (ver la tabla de la sección 3.6).
  timeout: 30_000,
  globalTimeout: env.CI ? 60 * 60 * 1000 : 0,
  expect: { timeout: 5_000 },

  // Opciones que reciben todos los tests (se pueden sobrescribir por proyecto o por archivo).
  use: {
    baseURL: env.BASE_URL,
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
    locale: 'es-MX',
    timezoneId: 'America/Mexico_City',
  },

  projects: [
    // Proyecto de preparación: inicia sesión una vez y guarda el estado.
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      dependencies: ['setup'],
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 7'] },
      dependencies: ['setup'],
    },
  ],
});
```

#### Opciones de nivel superior

| Opción | Valor por defecto | Qué controla |
|---|---|---|
| `testDir` | Carpeta del archivo de configuración | Dónde busca archivos de test |
| `testMatch` | `**/*.@(spec\|test).?(c\|m)[jt]s?(x)` | Qué archivos son tests |
| `outputDir` | `test-results` | Dónde se guardan trazas, capturas y videos |
| `fullyParallel` | `false` | Con `false`, los **archivos** corren en paralelo pero los tests de un archivo van en serie; con `true`, también los tests de un mismo archivo |
| `forbidOnly` | `false` | Falla si queda un `test.only` en el código |
| `retries` | `0` | Cuántas veces se reintenta un test fallido |
| `workers` | La mitad de los núcleos lógicos | Cuántos procesos ejecutan tests a la vez; acepta un número o un porcentaje (`'50%'`) |
| `reporter` | `'list'` (en CI, `'dot'`) | Cómo se reportan los resultados |
| `timeout` | `30_000` | Tiempo límite de cada test, en milisegundos |
| `globalTimeout` | `0` (sin límite) | Tiempo límite de toda la ejecución |
| `expect.timeout` | `5_000` | Cuánto reintenta cada aserción web-first |

Los valores por defecto de esta tabla se comprobaron imprimiendo la configuración efectiva desde un test (`testInfo.config` y `testInfo.timeout`) en una máquina de 10 núcleos: `workers` resultó `5`, `timeout` `30000` y `globalTimeout` `0`.

**Bajo el capó: workers.** Cada worker es un **proceso de Node.js independiente**, con su propia instancia de navegador. Dos tests en workers distintos no comparten memoria, variables globales ni navegador. Por eso el estado compartido entre tests (Módulo 1 del manual de TypeScript) es un bug, y por eso los datos de prueba deben ser únicos por test.

#### Opciones de `use`

| Opción | Valores | Uso recomendado |
|---|---|---|
| `baseURL` | URL | Permite escribir `page.goto('/inventory.html')`; Playwright la combina con la base |
| `trace` | `'off'`, `'on'`, `'retain-on-failure'`, `'on-first-retry'`, `'on-all-retries'`, `'retain-on-first-failure'` | `'on-first-retry'` en CI: la traza solo se graba al reintentar, así no cuesta tiempo en los tests que pasan |
| `screenshot` | `'off'`, `'on'`, `'only-on-failure'`, `'on-first-failure'` | `'only-on-failure'` |
| `video` | `'off'`, `'on'`, `'retain-on-failure'`, `'on-first-retry'` | `'retain-on-failure'`: graba siempre, pero borra el video si el test pasa |
| `actionTimeout` | ms, por defecto `0` (sin límite propio) | Límite para cada `click`, `fill`, etc. |
| `navigationTimeout` | ms, por defecto `0` (sin límite propio) | Límite para `goto`, `reload`, `waitForURL` |
| `testIdAttribute` | por defecto `'data-testid'` | Atributo que usa `getByTestId` (saucedemo usa `data-test`) |
| `locale`, `timezoneId` | `'es-MX'`, `'America/Mexico_City'` | Idioma y zona horaria que ve la página |
| `storageState` | ruta a un JSON | Cookies y `localStorage` con los que arranca cada test |

#### Proyectos

**Concepto.** Un **proyecto** es un grupo de tests que se ejecutan con una configuración concreta: un navegador, un dispositivo, un entorno o un rol de usuario. Los mismos tests se pueden ejecutar en varios proyectos.

- `devices['Desktop Chrome']` es un objeto con `userAgent`, `viewport`, `deviceScaleFactor`, `isMobile`, `hasTouch` y `defaultBrowserType`. Playwright 1.65.1 incluye 207 perfiles, entre ellos `Pixel 7`, `iPhone 15` a `iPhone 17 Pro Max`, `Galaxy S24` e `iPad Pro 11`.
- `dependencies: ['setup']` obliga a que el proyecto `setup` termine con éxito antes de empezar. Si falla, los proyectos que dependen de él no se ejecutan.

El proyecto `setup` inicia sesión una vez y guarda el estado del navegador en un archivo:

```ts
// tests/setup/auth.setup.ts
import { test as setup, expect } from '@playwright/test';
import { env } from '../../config/env.ts';
import { STORAGE_STATE } from '../../playwright.config.ts';

setup('iniciar sesión como standard_user', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(env.STANDARD_USER);
  await page.getByPlaceholder('Password').fill(env.STANDARD_PASSWORD);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);

  // Guarda cookies y localStorage para reutilizarlos en otros tests.
  await page.context().storageState({ path: STORAGE_STATE });
});
```

Un test que necesita la sesión la declara con `test.use`:

```ts
// tests/modulo-03/inventory-with-session.spec.ts
import { test, expect } from '@playwright/test';
import { STORAGE_STATE } from '../../playwright.config.ts';

test.use({ storageState: STORAGE_STATE });

test('entra directo al inventario sin pasar por el login', async ({ page }) => {
  await page.goto('/inventory.html');
  await expect(page.getByTestId('title')).toHaveText('Products');
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);
});
```

> **Nota:** El Módulo 9 profundiza en `storageState`, sesiones por rol y autenticación por worker. Aquí solo lo usamos para entender los proyectos `setup`.

### 3.5 Emulación de dispositivos

**Bajo el capó.** Emular un dispositivo **no** es abrir un teléfono: es configurar el contexto del navegador con el tamaño de pantalla, la densidad de píxeles, el `userAgent`, el soporte táctil y la bandera `isMobile`. En Chromium, `isMobile` además activa el comportamiento del viewport móvil (la etiqueta `<meta name="viewport">`). El motor de renderizado sigue siendo el del navegador de escritorio, por eso no reemplaza a las pruebas en dispositivos reales.

```ts
// tests/modulo-03/device-emulation.spec.ts
import { test, expect } from '@playwright/test';

test('el proyecto móvil emula un Pixel 7', async ({ page, isMobile }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile-chrome', 'Solo aplica al proyecto móvil');

  await page.goto('/');
  expect(isMobile).toBe(true);
  expect(page.viewportSize()).toEqual({ width: 412, height: 839 });

  const userAgent = await page.evaluate(() => navigator.userAgent);
  expect(userAgent).toContain('Pixel 7');
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});
```

```bash
npx playwright test tests/modulo-03/device-emulation.spec.ts --project=mobile-chrome
```

```text
Running 2 tests using 1 worker

  ✓  1 [setup] › tests/setup/auth.setup.ts:6:1 › iniciar sesión como standard_user (813ms)
  ✓  2 [mobile-chrome] › tests/modulo-03/device-emulation.spec.ts:4:1 › el proyecto móvil emula un Pixel 7 (933ms)

  2 passed (2.8s)
```

(Los tiempos cambian en cada ejecución.) El proyecto `setup` aparece porque `mobile-chrome` depende de él.

### 3.6 Todos los tiempos límite

Playwright tiene **seis** tiempos límite distintos. Confundirlos es la causa más común de configuraciones que "no hacen caso".

| Tiempo límite | Por defecto | Dónde se configura | Qué limita |
|---|---|---|---|
| Test | 30 000 ms | `timeout`, `test.setTimeout()`, `--timeout` | Todo el test, **incluidos** `beforeEach`, `afterEach` y los fixtures de alcance test |
| Expect | 5 000 ms | `expect.timeout`, `expect(…, { timeout })` | Cuánto reintenta una aserción web-first |
| Acción | 0 (sin límite propio) | `use.actionTimeout`, `{ timeout }` en la acción | Cada `click`, `fill`, `check`… |
| Navegación | 0 (sin límite propio) | `use.navigationTimeout`, `{ timeout }` en `goto` | `goto`, `reload`, `waitForURL` |
| Global | 0 (sin límite) | `globalTimeout`, `--global-timeout` | Toda la ejecución |
| `beforeAll` / `afterAll` | Igual al del test | `test.setTimeout()` dentro del hook | Cada hook de alcance de archivo; tiene su propio contador |

**Bajo el capó.** "Sin límite propio" significa que la acción espera hasta que se agote el tiempo del **test**. Por eso, sin `actionTimeout`, un `click` sobre un botón que no existe falla con el mensaje del test, no con el de la acción:

```text
Test timeout of 8000ms exceeded.
Error: locator.click: Test timeout of 8000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Comprar' })
```

Con `actionTimeout: 10_000`, el mismo `click` falla a los 10 segundos con un mensaje que nombra la acción, y al test le queda tiempo para su limpieza. Una aserción que no se cumple, en cambio, falla por su propio límite de 5 segundos:

```text
Error: expect(locator).toBeVisible() failed

Locator: getByText('Productos')
Expected: visible
Timeout: 5000ms
Error: element(s) not found
```

**Caso de uso para SDET.** Regla práctica: `expect.timeout` < `actionTimeout` < `navigationTimeout` < `timeout` del test. Así cada fallo se reporta con el mensaje más específico posible, y el tiempo del test queda como red de seguridad.

Un test lento por naturaleza (por ejemplo, la generación de un reporte) amplía su propio límite sin cambiar el de los demás:

```ts
// tests/modulo-03/slow-test.spec.ts
import { test, expect } from '@playwright/test';

test('un flujo lento triplica su tiempo límite', async ({ page }) => {
  test.slow(); // Multiplica por 3 el tiempo límite de este test.
  expect(test.info().timeout).toBe(90_000);

  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});
```

### 3.7 `webServer`: levantar la aplicación antes de los tests

Cuando la aplicación bajo prueba vive en el mismo repositorio, Playwright puede arrancarla, esperar a que responda y apagarla al terminar. Como este curso prueba sitios públicos, el siguiente archivo solo muestra la forma; se apoya en que `defineConfig` acepta varias configuraciones y las combina:

```ts
// playwright.webserver.config.ts
import { defineConfig } from '@playwright/test';
import baseConfig from './playwright.config.ts';

export default defineConfig(baseConfig, {
  use: { baseURL: 'http://localhost:3000' },
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000/health',
    // Localmente reutiliza el servidor si ya está corriendo; en CI siempre arranca uno nuevo.
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    stdout: 'ignore',
    stderr: 'pipe',
  },
});
```

Playwright espera a que `url` responda con un código 2xx, 3xx, 400, 401, 402 o 403 antes de ejecutar el primer test.

### 3.8 La línea de comandos

Todas estas opciones existen en Playwright 1.65.1 (`npx playwright test --help`):

| Comando | Para qué |
|---|---|
| `npx playwright test tests/modulo-03` | Ejecuta una carpeta o archivo |
| `npx playwright test --project=chromium --project=firefox` | Solo esos proyectos |
| `npx playwright test -g "inventario"` | Solo los tests cuyo título coincide con la expresión regular |
| `npx playwright test -G "@lento"` | Excluye los que coinciden |
| `npx playwright test --headed` | Navegador visible |
| `npx playwright test --ui` | Modo UI: ejecutar, observar y depurar paso a paso |
| `npx playwright test --debug` | Abre el Inspector; equivale a `PWDEBUG=1` con `--timeout=0 --max-failures=1 --headed --workers=1` |
| `npx playwright test -j 4` | 4 workers (`--workers`) |
| `npx playwright test --retries=2` | Reintentos |
| `npx playwright test --repeat-each=20` | Repite cada test 20 veces: detector de tests inestables |
| `npx playwright test -x` | Se detiene en el primer fallo (`--max-failures=N` para N fallos) |
| `npx playwright test --last-failed` | Solo los que fallaron en la última ejecución |
| `npx playwright test --only-changed=main` | Solo los archivos que cambiaron respecto a una rama de Git |
| `npx playwright test --shard=1/3` | Ejecuta la primera de tres partes (Módulo 17) |
| `npx playwright test --list` | Lista los tests sin ejecutarlos |
| `npx playwright test --trace on` | Fuerza la grabación de trazas |
| `npx playwright test --no-deps` | Ignora las dependencias entre proyectos |
| `npx playwright test --shuffle` | Orden aleatorio: descubre tests que dependen del orden |
| `npx playwright test --fail-on-flaky-tests` | Falla si algún test pasó solo al reintentarlo |
| `npx playwright test -c otra.config.ts` | Usa otro archivo de configuración |

### Ejercicios del módulo 3

#### Ejercicio 1 (básico): Inspecciona tu configuración efectiva

Escribe `tests/modulo-03/effective-config.spec.ts` con un test que, usando `testInfo`, compruebe:

1. Que `baseURL` del proyecto es `https://www.saucedemo.com`.
2. Que `testIdAttribute` es `data-test`.
3. Que el tiempo límite del test es 30 000 ms.
4. Que el nombre del proyecto es uno de los cinco definidos.

**Criterios de verificación:** `npx playwright test tests/modulo-03/effective-config.spec.ts --project=chromium` pasa, y si cambias `testIdAttribute` en el config a otro valor, el test falla indicando el valor real.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-03/effective-config.spec.ts
import { test, expect } from '@playwright/test';

test('la configuración efectiva es la esperada', async ({}, testInfo) => {
  const use = testInfo.project.use;

  expect(use.baseURL).toBe('https://www.saucedemo.com');
  expect(use.testIdAttribute).toBe('data-test');
  expect(testInfo.timeout).toBe(30_000);
  expect(['setup', 'chromium', 'firefox', 'webkit', 'mobile-chrome']).toContain(testInfo.project.name);
});
```

`testInfo.project.use` contiene las opciones **ya combinadas** del nivel superior y del proyecto. El primer argumento `{}` indica que el test no necesita ningún fixture (ni siquiera `page`), así que Playwright no abre un navegador para él.

</details>

#### Ejercicio 2 (intermedio): Una variable más en el esquema

Agrega al esquema de `config/env.ts` una variable `DEFAULT_TIMEOUT_MS`, numérica, entera, entre 1 000 y 120 000, con valor por defecto 30 000. Luego:

1. Úsala como `timeout` en una configuración nueva `playwright.timeouts.config.ts` que extienda la principal.
2. Comprueba que `DEFAULT_TIMEOUT_MS=500` detiene la ejecución con un mensaje de Zod.

**Criterios de verificación:** con `DEFAULT_TIMEOUT_MS=45000`, `testInfo.timeout` vale 45 000; con `500`, el comando falla antes de abrir un navegador y el error menciona `DEFAULT_TIMEOUT_MS`.

<details>
<summary>Solución</summary>

Para no modificar el esquema principal del módulo, la solución lo **extiende** en un archivo propio con `.extend()`, que crea un esquema nuevo con todas las variables anteriores más las nuevas:

```ts
// config/env-timeouts.ts
import { config } from 'dotenv';
import { z } from 'zod';

config({ quiet: true });

const TimeoutsSchema = z.object({
  DEFAULT_TIMEOUT_MS: z.coerce.number().int().min(1_000).max(120_000).default(30_000),
});

const result = TimeoutsSchema.safeParse(process.env);
if (!result.success) {
  throw new Error(`Configuración de entorno inválida:\n${z.prettifyError(result.error)}`);
}

export const timeouts = result.data;
```

```ts
// playwright.timeouts.config.ts
import { defineConfig } from '@playwright/test';
import baseConfig from './playwright.config.ts';
import { timeouts } from './config/env-timeouts.ts';

export default defineConfig(baseConfig, {
  timeout: timeouts.DEFAULT_TIMEOUT_MS,
});
```

```ts
// tests/modulo-03/timeout-from-env.spec.ts
import { test, expect } from '@playwright/test';

test('el tiempo límite viene del entorno', async ({}, testInfo) => {
  const expected = Number(process.env.DEFAULT_TIMEOUT_MS ?? 30_000);
  expect(testInfo.timeout).toBe(expected);
});
```

```bash
DEFAULT_TIMEOUT_MS=45000 npx playwright test -c playwright.timeouts.config.ts tests/modulo-03/timeout-from-env.spec.ts --project=chromium
DEFAULT_TIMEOUT_MS=500 npx playwright test -c playwright.timeouts.config.ts tests/modulo-03/timeout-from-env.spec.ts --project=chromium
```

El segundo comando termina con:

```text
Error: Configuración de entorno inválida:
✖ Too small: expected number to be >=1000
  → at DEFAULT_TIMEOUT_MS
```

`z.coerce.number()` convierte el texto `"45000"` en el número `45000` antes de validarlo; sin `coerce`, Zod rechazaría cualquier variable de entorno porque siempre son texto.

</details>

#### Ejercicio 3 (intermedio): Un proyecto para iPhone

Crea `playwright.mobile.config.ts`, que extienda la configuración principal y agregue un proyecto `mobile-safari` con el perfil `iPhone 15`. Escribe un test que solo corra en ese proyecto y compruebe que el viewport es de un teléfono (ancho menor a 500 px), que `isMobile` es `true` y que el formulario de login de saucedemo es visible.

**Criterios de verificación:** `npx playwright test -c playwright.mobile.config.ts --project=mobile-safari tests/modulo-03/iphone.spec.ts` pasa en WebKit.

<details>
<summary>Solución</summary>

```ts
// playwright.mobile.config.ts
import { defineConfig, devices } from '@playwright/test';
import baseConfig from './playwright.config.ts';

export default defineConfig(baseConfig, {
  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 15'] },
      dependencies: ['setup'],
    },
  ],
});
```

```ts
// tests/modulo-03/iphone.spec.ts
import { test, expect } from '@playwright/test';

test('el login se ve en un iPhone 15', async ({ page, isMobile, browserName }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile-safari', 'Solo para el proyecto iPhone');

  await page.goto('/');
  expect(browserName).toBe('webkit');
  expect(isMobile).toBe(true);
  expect(page.viewportSize()?.width).toBeLessThan(500);
  await expect(page.getByRole('form', { name: 'Login' })).toBeVisible();
});
```

Al combinar configuraciones, `projects` **reemplaza** la lista de la configuración base (no la concatena); por eso la solución vuelve a declarar el proyecto `setup`. El perfil `iPhone 15` define `defaultBrowserType: 'webkit'`, así que Playwright usa WebKit automáticamente.

</details>

#### Ejercicio 4 (reto): Sesiones por rol

saucedemo tiene varios usuarios con comportamientos distintos (`standard_user`, `problem_user`, `performance_glitch_user`…), todos con la contraseña `secret_sauce`. Crea:

1. Un archivo de setup `tests/setup/roles.setup.ts` que inicie sesión con `standard_user` **y** con `problem_user`, guardando `.auth/standard-user.json` y `.auth/problem-user.json`.
2. Un test que use la sesión de `problem_user` y compruebe que entra al inventario sin login.

**Criterios de verificación:** al terminar, existen los dos archivos en `.auth/`; el test pasa sin escribir usuario ni contraseña; y si borras `.auth/` y ejecutas solo el test con `--no-deps`, falla porque la sesión no existe.

<details>
<summary>Solución</summary>

```ts
// tests/setup/roles.setup.ts
import { test as setup, expect } from '@playwright/test';

const roles = [
  { user: 'standard_user', file: '.auth/standard-user.json' },
  { user: 'problem_user', file: '.auth/problem-user.json' },
];

for (const { user, file } of roles) {
  setup(`sesión de ${user}`, async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill(user);
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory\.html/);
    await page.context().storageState({ path: file });
  });
}
```

```ts
// tests/modulo-03/problem-user-session.spec.ts
import { test, expect } from '@playwright/test';

test.use({ storageState: '.auth/problem-user.json' });

test('problem_user entra con su sesión guardada', async ({ page }) => {
  await page.goto('/inventory.html');
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);
});
```

Generar los tests con un `for` es un patrón válido: cada iteración registra un test con su propio título, y Playwright los ejecuta en paralelo. Con `--no-deps`, el proyecto `setup` no corre, el archivo no existe y el test falla al crear el contexto:

```text
Error: Error reading storage state from .auth/problem-user.json:
ENOENT: no such file or directory, open '.auth/problem-user.json'
```

La dependencia entre proyectos es real: sin el setup, no hay sesión.

</details>

# Parte II: Interacción robusta y control del DOM

Cómo encontrar elementos de forma estable a través del árbol de accesibilidad, cómo decide Playwright que un elemento está listo para recibir una acción y cómo automatizar componentes complejos, gestos, ventanas, frames y JavaScript del navegador.

---

## Módulo 4: Anatomía de localizadores, árbol de accesibilidad y strict mode

Un test de UI es tan estable como sus localizadores. Este módulo explica cómo el navegador describe una página para las tecnologías de asistencia, por qué Playwright usa esa misma descripción para encontrar elementos, y cómo escribir localizadores que sobreviven a los rediseños.

### 4.1 El DOM y el árbol de accesibilidad

**Concepto.** El **DOM** (Document Object Model) es el árbol de nodos que el navegador construye a partir del HTML: cada etiqueta, atributo y texto. El **árbol de accesibilidad** (Accessibility Tree) es un segundo árbol, más pequeño, que el navegador deriva del DOM para los lectores de pantalla: solo contiene lo que tiene **significado** para una persona, con tres datos por nodo:

- **Rol (role):** qué es (`button`, `link`, `textbox`, `heading`, `checkbox`…).
- **Nombre accesible (accessible name):** cómo se llama ("Login", "Add to cart").
- **Estado y propiedades:** `checked`, `disabled`, `expanded`, `level`, `pressed`…

**Bajo el capó.** El motor de renderizado (Blink en Chromium, Gecko en Firefox, WebKit en Safari) recorre el DOM y el CSS calculado, y aplica dos especificaciones del W3C:

1. **HTML-AAM** (HTML Accessibility API Mappings) asigna a cada etiqueta un **rol implícito**: `<button>` es `button`, `<a href>` es `link`, `<input type="checkbox">` es `checkbox`, `<h1>` es `heading` con `level=1`, `<nav>` es `navigation`. Un `<div>` o un `<span>` no tienen rol: son `generic` y no aparecen en el árbol.
2. **accname** (Accessible Name and Description Computation) define cómo se calcula el nombre, en este orden de prioridad:
   1. `aria-labelledby` (el texto de los elementos referenciados).
   2. `aria-label`.
   3. El contenido nativo: `<label for>` para un input, el `alt` de una imagen, el texto interno de un botón o enlace.
   4. El atributo `title`, como último recurso.

Los nodos ocultos (`display: none`, `visibility: hidden`, `aria-hidden="true"`) se excluyen del árbol.

Este test carga un fragmento de HTML con `page.setContent()` e imprime cómo lo ve Playwright con `ariaSnapshot()`, que serializa el árbol de accesibilidad en YAML:

```ts
// tests/modulo-04/accessibility-tree.spec.ts
import { test, expect } from '@playwright/test';

test('cómo construye el navegador el árbol de accesibilidad', async ({ page }) => {
  await page.setContent(`
    <nav><a href="/inicio">Inicio</a> <a>Sin href</a></nav>
    <main>
      <h1>Catálogo</h1>
      <span id="lbl">Buscar productos</span>
      <input type="search" aria-labelledby="lbl" aria-label="Este nombre se ignora" />
      <button aria-label="Cerrar diálogo">X</button>
      <label for="email">Correo</label> <input id="email" type="email" />
      <button title="Ayuda"></button>
      <input type="checkbox" checked aria-label="Recordarme" />
      <div>Un div sin rol</div>
      <button style="display: none">Oculto</button>
    </main>
  `);

  console.log(await page.locator('body').ariaSnapshot());

  // aria-labelledby gana sobre aria-label:
  await expect(page.getByRole('searchbox', { name: 'Buscar productos' })).toBeVisible();
  // aria-label gana sobre el texto interno "X":
  await expect(page.getByRole('button', { name: 'Cerrar diálogo' })).toBeVisible();
  // <label for> da nombre al input:
  await expect(page.getByRole('textbox', { name: 'Correo' })).toBeVisible();
  // title es el último recurso:
  await expect(page.getByRole('button', { name: 'Ayuda' })).toBeVisible();
});
```

```text
- navigation:
  - link "Inicio":
    - /url: /inicio
  - text: Sin href
- main:
  - heading "Catálogo" [level=1]
  - text: Buscar productos
  - searchbox "Buscar productos"
  - button "Cerrar diálogo": X
  - text: Correo
  - textbox "Correo"
  - button "Ayuda"
  - checkbox "Recordarme" [checked]
  - text: Un div sin rol
```

Observa:

- `<a>` sin `href` **no** es un enlace: no tiene rol `link`, solo texto.
- `type="search"` produce el rol `searchbox`, no `textbox`.
- El `<div>` aparece solo como texto, y el botón con `display: none` no aparece.

### 4.2 Por qué `getByRole` es el localizador prioritario

**Concepto.** `page.getByRole(role, { name })` busca un elemento **en el árbol de accesibilidad**, por su rol y su nombre accesible.

**Bajo el capó.** Playwright no le pregunta al lector de pantalla del sistema: su script inyectado en la página implementa las mismas reglas de roles implícitos y de cálculo del nombre accesible, y las evalúa sobre el DOM vivo cada vez que el localizador se usa.

**Por qué es el primero:**

1. **Describe lo que ve el usuario**, no la implementación. Si un desarrollador cambia un `<div class="btn">` por un `<button>`, o renombra todas las clases CSS, `getByRole('button', { name: 'Login' })` sigue funcionando.
2. **Valida accesibilidad gratis.** Si tu test no puede encontrar el botón por su rol y nombre, un usuario de lector de pantalla tampoco puede: el fallo del test revela un defecto real.
3. **Es inequívoco** en la mayoría de las páginas: rol + nombre rara vez se repiten.

La guía oficial de Playwright recomienda este orden de preferencia:

| Prioridad | Localizador | Cuándo |
|---|---|---|
| 1 | `getByRole` | Casi siempre: botones, enlaces, campos, encabezados, casillas |
| 2 | `getByLabel` | Campos de formulario con `<label>` |
| 3 | `getByPlaceholder` | Campos sin label pero con placeholder |
| 4 | `getByText` | Elementos sin rol interactivo: mensajes, párrafos |
| 5 | `getByAltText` | Imágenes |
| 6 | `getByTitle` | Elementos con atributo `title` |
| 7 | `getByTestId` | Cuando nada de lo anterior es estable o único |
| 8 | CSS / XPath | Último recurso |

### 4.3 Todos los `getBy*` y sus opciones

#### `getByRole`

```ts
// tests/modulo-04/get-by-role.spec.ts
import { test, expect } from '@playwright/test';

test.describe('getByRole en saucedemo', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
  });

  test('nombre exacto, parcial y con expresión regular', async ({ page }) => {
    // Por defecto, name es una coincidencia parcial y sin distinguir mayúsculas.
    await expect(page.getByRole('button', { name: 'view details for sauce labs backpack' })).toHaveCount(2);

    // exact: true exige el texto completo, respetando mayúsculas.
    await expect(page.getByRole('button', { name: 'Open Menu', exact: true })).toBeVisible();

    // Una expresión regular da control total.
    await expect(page.getByRole('button', { name: /^Add to cart$/ })).toHaveCount(6);
  });

  test('el nombre accesible viene de aria-label, no del texto visible', async ({ page }) => {
    // El título del producto es un <a role="button" aria-label="View details for…">.
    const title = page.getByRole('button', { name: 'View details for Sauce Labs Bike Light' }).last();
    await expect(title).toHaveText('Sauce Labs Bike Light');
  });
});
```

En saucedemo, cada producto tiene **dos** elementos con rol `button` y el mismo nombre: la imagen y el título, ambos enlaces con `role="button"` y `aria-label="View details for …"`. Por eso el primer `expect` espera dos resultados, y el segundo test elige el último con `.last()`.

Las opciones de estado filtran por propiedades del árbol de accesibilidad:

```ts
// tests/modulo-04/role-options.spec.ts
import { test, expect } from '@playwright/test';

test('level: encabezados por nivel', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await expect(page.getByRole('heading', { level: 2 })).toHaveText('Login Page');
  await expect(page.getByRole('heading', { level: 4 })).toContainText('tomsmith');
});

test('checked y disabled en un formulario', async ({ page }) => {
  await page.goto('https://www.selenium.dev/selenium/web/web-form.html');
  await expect(page.getByRole('checkbox', { checked: true })).toHaveAccessibleName('Checked checkbox');
  await expect(page.getByRole('radio', { checked: false })).toHaveAccessibleName('Default radio');
  await expect(page.getByRole('textbox', { disabled: true })).toHaveAccessibleName('Disabled input');
});

test('pressed, expanded e includeHidden', async ({ page }) => {
  await page.setContent(`
    <button aria-pressed="true">Negritas</button>
    <button aria-pressed="false">Cursivas</button>
    <button aria-expanded="false" aria-controls="menu">Opciones</button>
    <ul id="menu" hidden><li>Exportar</li></ul>
    <button style="display: none">Guardar</button>
  `);

  await expect(page.getByRole('button', { pressed: true })).toHaveText('Negritas');
  await expect(page.getByRole('button', { expanded: false })).toHaveText('Opciones');

  // Los elementos ocultos se excluyen… salvo que pidas includeHidden.
  await expect(page.getByRole('button', { name: 'Guardar' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Guardar', includeHidden: true })).toHaveCount(1);
});
```

| Opción | Tipo | Filtra por |
|---|---|---|
| `name` | `string \| RegExp` | Nombre accesible (parcial y sin mayúsculas, salvo `exact: true`) |
| `exact` | `boolean` | Coincidencia exacta del `name` |
| `level` | `number` | Nivel de `heading` (1 a 6) |
| `checked` | `boolean` | Casillas, radios y switches marcados (`aria-checked` o el estado nativo) |
| `pressed` | `boolean` | Botones conmutables (`aria-pressed`) |
| `expanded` | `boolean` | Elementos que despliegan contenido (`aria-expanded`) |
| `selected` | `boolean` | Opciones, pestañas y filas seleccionadas (`aria-selected`) |
| `disabled` | `boolean` | Elementos deshabilitados |
| `includeHidden` | `boolean` | Incluye elementos excluidos del árbol de accesibilidad |

`toHaveAccessibleName()` es una aserción que comprueba el nombre accesible calculado de un elemento: útil para verificar que los controles tienen nombres correctos.

#### `getByLabel`, `getByPlaceholder`, `getByText`, `getByAltText` y `getByTitle`

```ts
// tests/modulo-04/other-get-by.spec.ts
import { test, expect } from '@playwright/test';

test('localizadores para formularios', async ({ page }) => {
  await page.goto('https://www.selenium.dev/selenium/web/web-form.html');

  // getByLabel encuentra el campo asociado al <label>.
  await page.getByLabel('Text input').fill('Ana López');
  await page.getByLabel('Password').fill('S3creta!');
  await page.getByLabel('Dropdown (select)').selectOption('Two');

  await expect(page.getByLabel('Text input')).toHaveValue('Ana López');
  await expect(page.getByLabel('Dropdown (select)')).toHaveValue('2');
});

test('texto, texto alternativo y placeholder', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // getByText: parcial y sin mayúsculas por defecto; exact para el texto completo.
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
  // getByAltText busca imágenes por su atributo alt.
  await expect(page.getByAltText('Sauce Labs Fleece Jacket')).toBeVisible();
});

test('getByTitle', async ({ page }) => {
  await page.setContent('<span title="Estado del pedido">Enviado</span>');
  await expect(page.getByTitle('Estado del pedido')).toHaveText('Enviado');
});
```

**Bajo el capó: `getByText`.** Normaliza los espacios en blanco (varios espacios y saltos de línea cuentan como uno) y busca el **elemento más pequeño** que contiene el texto. Con una cadena, la coincidencia es parcial y no distingue mayúsculas; con `exact: true`, debe coincidir completa; con una expresión regular, decides tú.

#### `getByTestId` y el atributo corporativo

**Concepto.** Un **test id** es un atributo que el equipo de desarrollo agrega solo para las pruebas. Es un **contrato** explícito: los desarrolladores se comprometen a no cambiarlo sin avisar.

Por defecto, `getByTestId('x')` busca `[data-testid="x"]`. Saucedemo usa `data-test`, y por eso el config del Módulo 3 define `testIdAttribute: 'data-test'`. También se puede cambiar por archivo con `test.use({ testIdAttribute: '…' })`.

```ts
// tests/modulo-04/test-id.spec.ts
import { test, expect } from '@playwright/test';

test('getByTestId con el atributo data-test', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page.getByTestId('title')).toHaveText('Products');
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);
});
```

**Caso de uso para SDET.** Negocia con desarrollo una convención: un atributo único para toda la empresa (`data-testid` o `data-test`), con valores en `kebab-case` que describan la función (`checkout-submit`), nunca la apariencia (`green-button`). Usa test ids para lo que no tiene un rol y nombre estables: contenedores de tarjetas, filas de tablas, mensajes dinámicos.

### 4.4 CSS y XPath: cuándo y cómo

Playwright acepta selectores CSS y XPath con `page.locator()`. El prefijo es opcional: un texto que empieza con `//` o `..` se trata como XPath; el resto, como CSS.

```ts
// tests/modulo-04/css-xpath.spec.ts
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();
});

test('CSS avanzado', async ({ page }) => {
  // :has() selecciona un elemento por lo que contiene (CSS estándar).
  const backpack = page.locator('.inventory_item:has(img[alt="Sauce Labs Backpack"])');
  await expect(backpack.locator('.inventory_item_price')).toHaveText('$29.99');

  // Atributo que empieza con: todos los botones de agregar al carrito.
  await expect(page.locator('button[data-test^="add-to-cart-"]')).toHaveCount(6);

  // Extensiones de Playwright: :has-text() y :visible.
  await expect(page.locator('.inventory_item:has-text("Onesie") button:visible')).toHaveText('Add to cart');
});

test('XPath avanzado', async ({ page }) => {
  // Subir al ancestro: el precio del producto cuyo nombre es "Sauce Labs Onesie".
  const price = page.locator(
    '//div[@data-test="inventory-item-name" and text()="Sauce Labs Onesie"]/ancestor::div[@data-test="inventory-item"]//div[@data-test="inventory-item-price"]',
  );
  await expect(price).toHaveText('$7.99');
});
```

| Problema | Por qué evitar CSS/XPath |
|---|---|
| Acoplamiento | Dependen de la estructura y de clases que cambian con cada rediseño |
| Legibilidad | `//div[...]/ancestor::div[...]//div[...]` no dice qué busca el usuario |
| Shadow DOM | XPath **no** atraviesa Shadow DOM (sección 4.5) |
| Accesibilidad | No validan que el elemento sea usable con tecnologías de asistencia |

El mismo precio, con localizadores orientados al usuario, es más corto y robusto:

```ts
// tests/modulo-04/css-replaced.spec.ts
import { test, expect } from '@playwright/test';

test('el precio del Onesie sin CSS ni XPath', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  const onesie = page.getByTestId('inventory-item').filter({ hasText: 'Sauce Labs Onesie' });
  await expect(onesie.getByTestId('inventory-item-price')).toHaveText('$7.99');
});
```

### 4.5 Shadow DOM abierto y cerrado

**Concepto.** El **Shadow DOM** permite que un componente web encapsule su propio árbol DOM y su CSS, aislado del resto de la página. El elemento que lo contiene se llama **host**. Hay dos modos:

- **Abierto** (`attachShadow({ mode: 'open' })`): el JavaScript de la página puede entrar con `host.shadowRoot`.
- **Cerrado** (`mode: 'closed'`): `host.shadowRoot` devuelve `null`; nadie fuera del componente puede acceder.

**Bajo el capó.** Los localizadores CSS y `getBy*` de Playwright **atraviesan automáticamente el Shadow DOM abierto**: su motor recorre cada `shadowRoot` como si fuera parte del documento. XPath, en cambio, es una tecnología de los años 90 que solo conoce el documento principal, y no entra. Ninguno puede entrar a un Shadow DOM **cerrado**, porque ni siquiera el script inyectado de Playwright recibe la referencia.

La página `letcode.in/shadow` tiene ambos casos: un campo `#fname` dentro de un shadow root abierto y un campo `#lname` dentro de uno cerrado.

```ts
// tests/modulo-04/shadow-dom.spec.ts
import { test, expect } from '@playwright/test';

test('Shadow DOM abierto: CSS y getBy* entran, XPath no', async ({ page }) => {
  await page.goto('https://letcode.in/shadow');

  await expect(page.locator('#fname')).toHaveCount(1);
  await expect(page.locator('xpath=//input[@id="fname"]')).toHaveCount(0);

  await page.locator('#fname').fill('Ana');
  await expect(page.locator('#fname')).toHaveValue('Ana');
});

test('Shadow DOM cerrado: invisible para Playwright', async ({ page }) => {
  await page.goto('https://letcode.in/shadow');
  await expect(page.locator('#fname')).toBeVisible();
  await expect(page.locator('#lname')).toHaveCount(0);
});

test('el contenido proyectado con <slot> sigue en el DOM principal', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/shadowdom');
  await expect(page.locator('my-paragraph span')).toHaveText("Let's have some different text!");
  await expect(page.getByText('In a list!')).toBeVisible();
});
```

> **Nota:** El campo `#fname` de letcode tiene un defecto de accesibilidad: su `<label for="name">` apunta a un id que no existe, así que el campo no tiene nombre accesible y `getByLabel('Enter your first name')` no lo encuentra. Por eso los tests usan su id.

**Probar un Shadow DOM cerrado.** La única forma desde fuera es interceptar su creación: `page.addInitScript()` ejecuta código **antes** que cualquier script de la página, así que puede reemplazar `attachShadow` para que siempre cree shadow roots abiertos.

```ts
// tests/modulo-04/closed-shadow.spec.ts
import { test, expect } from '@playwright/test';

test('abrir un Shadow DOM cerrado antes de que la página lo cree', async ({ page }) => {
  await page.addInitScript(() => {
    const originalAttachShadow = Element.prototype.attachShadow;
    Element.prototype.attachShadow = function (init: ShadowRootInit): ShadowRoot {
      return originalAttachShadow.call(this, { ...init, mode: 'open' });
    };
  });

  await page.goto('https://letcode.in/shadow');
  await page.locator('#lname').fill('Pérez');
  await expect(page.locator('#lname')).toHaveValue('Pérez');
});
```

**Caso de uso para SDET.** Usa esta técnica solo en entornos de prueba y documenta por qué: cambia el comportamiento del componente. La alternativa correcta es pedir al equipo que exponga los elementos necesarios (atributos `part`, un test id en el host o un modo abierto en entornos no productivos).

### 4.6 Filtrar, combinar y encadenar

**Concepto.** Un localizador puede **refinarse**: buscar dentro de otro, filtrarse por su contenido o combinarse con otro. Ninguna de estas operaciones toca la página: solo construyen una descripción, que se evalúa cuando se usa.

```ts
// tests/modulo-04/filter-chain.spec.ts
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();
});

test('filter con hasText, has, hasNot y hasNotText', async ({ page }) => {
  const items = page.getByTestId('inventory-item');

  // hasText: el contenedor incluye ese texto (en cualquier descendiente).
  const jacket = items.filter({ hasText: 'Fleece Jacket' });
  await expect(jacket.getByTestId('inventory-item-price')).toHaveText('$49.99');

  // has: el contenedor contiene un elemento que coincide con otro localizador.
  const withBikeImage = items.filter({ has: page.getByAltText('Sauce Labs Bike Light') });
  await expect(withBikeImage).toHaveCount(1);

  // hasNotText / hasNot: excluir. Dos productos cuestan $15.99 y uno se llama Onesie.
  await expect(items.filter({ hasNotText: '$15.99' })).toHaveCount(4);
  await expect(items.filter({ hasNot: page.getByText('Onesie') })).toHaveCount(5);
});

test('encadenar y elegir por posición', async ({ page }) => {
  const names = page.getByTestId('inventory-item-name');

  await expect(names.first()).toHaveText('Sauce Labs Backpack');
  await expect(names.last()).toHaveText('Test.allTheThings() T-Shirt (Red)');
  await expect(names.nth(2)).toHaveText('Sauce Labs Bolt T-Shirt'); // índice base 0

  // Encadenamiento: el botón "Add to cart" DENTRO de la tarjeta filtrada.
  const onesie = page.getByTestId('inventory-item').filter({ hasText: 'Onesie' });
  await onesie.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
});

test('and, or y visible', async ({ page }) => {
  // and: ambas condiciones sobre el MISMO elemento.
  const addBackpack = page.getByRole('button', { name: 'Add to cart' }).and(page.getByTestId('add-to-cart-sauce-labs-backpack'));
  await addBackpack.click();

  // or: cualquiera de los dos (útil cuando la UI puede mostrar una de dos variantes).
  const removeOrAdd = page.getByTestId('remove-sauce-labs-backpack').or(page.getByTestId('add-to-cart-sauce-labs-backpack'));
  await expect(removeOrAdd).toHaveText('Remove');

  // visible: descarta los elementos ocultos que coinciden.
  await page.setContent('<button>Guardar</button><button style="display:none">Guardar</button>');
  await expect(page.getByText('Guardar')).toHaveCount(2);
  await expect(page.getByText('Guardar').filter({ visible: true })).toHaveCount(1);
});
```

| Operación | Significado |
|---|---|
| `a.locator(b)` / `a.getByRole(...)` | `b` **dentro de** `a` |
| `a.filter({ hasText })` | `a` cuyo contenido incluye el texto |
| `a.filter({ hasNotText })` | `a` cuyo contenido **no** incluye el texto |
| `a.filter({ has: b })` | `a` que contiene un elemento `b` |
| `a.filter({ hasNot: b })` | `a` que **no** contiene `b` |
| `a.filter({ visible: true })` | Solo los `a` visibles |
| `a.and(b)` | Elementos que cumplen `a` **y** `b` a la vez |
| `a.or(b)` | Elementos que cumplen `a` **o** `b` |
| `.first()`, `.last()`, `.nth(i)` | Por posición (índice base 0) |

> **Nota:** El localizador de `has` debe ser **relativo** al contenedor: se evalúa dentro de cada candidato, no desde la raíz de la página.

**Caso de uso para SDET.** Prefiere `filter({ hasText })` a `.nth()`. "La tarjeta que dice Onesie" sigue siendo correcta si el catálogo cambia de orden; "la quinta tarjeta" no. Usa la posición solo cuando el orden **es** el requisito ("el primer resultado de la búsqueda").

### 4.7 Strict mode

**Concepto.** Todo localizador de Playwright es **estricto**: si una acción (`click`, `fill`, `check`…) o una aserción de un solo elemento (`toHaveText`, `toBeVisible`…) encuentra **más de un** elemento, falla en lugar de elegir uno.

**Bajo el capó.** Selenium y la mayoría de herramientas antiguas usan "el primero que encuentre". Si la página agrega un elemento igual antes del que querías, el test sigue pasando… pero hace clic en otro elemento. El strict mode convierte ese bug silencioso en un error inmediato. Este es el error real en saucedemo:

```ts
// tests/modulo-04/strict-mode.spec.ts
import { test, expect } from '@playwright/test';

test('provocar y resolver una violación de strict mode', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  const ambiguous = page.getByRole('button', { name: 'Add to cart' });
  const error = await ambiguous.click({ timeout: 2_000 }).catch((e: unknown) => e);
  expect(error).toBeInstanceOf(Error);
  expect((error as Error).message).toContain('strict mode violation');

  // Solución: acotar por contexto.
  await page.getByTestId('inventory-item').filter({ hasText: 'Bike Light' }).getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
});
```

Sin el `catch`, Playwright reporta:

```text
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Add to cart' }) resolved to 6 elements:
    1) <button id="add-to-cart-sauce-labs-backpack" name="add-to-cart-sauce-labs-backpack" data-test="add-to-cart-sauce-labs-backpack" class="btn btn_primary btn_small btn_inventory ">Add to cart</button> aka locator('[data-test="add-to-cart-sauce-labs-backpack"]')
    2) <button id="add-to-cart-sauce-labs-bike-light" … >Add to cart</button> aka locator('[data-test="add-to-cart-sauce-labs-bike-light"]')
    …
```

El mensaje es una herramienta de diagnóstico: lista cada coincidencia y propone, con `aka`, un localizador único para cada una.

Las aserciones sobre **listas** (`toHaveCount`, `toHaveText` con un arreglo) sí aceptan varios elementos, porque comparan la lista completa:

```ts
// tests/modulo-04/list-assertions.spec.ts
import { test, expect } from '@playwright/test';

test('aserciones sobre listas no violan el strict mode', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  const names = page.getByTestId('inventory-item-name');
  await expect(names).toHaveCount(6);
  await expect(names).toContainText(['Backpack', 'Bike Light', 'Onesie']);
  expect(await names.allTextContents()).toContain('Sauce Labs Fleece Jacket');
});
```

### 4.8 Vista previa: `ariaSnapshot` y `toMatchAriaSnapshot`

`locator.ariaSnapshot()` devuelve el árbol de accesibilidad de un elemento en YAML, como en la sección 4.1. La aserción `toMatchAriaSnapshot()` compara ese árbol con una plantilla: verifica estructura, roles, nombres y estados de una sola vez.

```ts
// tests/modulo-04/aria-snapshot.spec.ts
import { test, expect } from '@playwright/test';

test('el formulario de login tiene la estructura accesible esperada', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('form', { name: 'Login' })).toMatchAriaSnapshot(`
    - form "Login":
      - textbox "Username"
      - textbox "Password"
      - button "Login"
  `);
});
```

El Módulo 11 usa los ARIA snapshots en profundidad para pruebas de regresión de la estructura y de accesibilidad.

### Ejercicios del módulo 4

#### Ejercicio 1 (básico): Login solo con localizadores accesibles

Escribe un test que inicie sesión en saucedemo usando **solo** `getByRole` (sin `getByTestId`, `getByPlaceholder`, CSS ni XPath) y compruebe que el encabezado "Products" es visible y que el botón del carrito se llama "Cart, empty".

**Criterios de verificación:** el test pasa en `chromium`; el archivo no contiene `getByTestId`, `locator(` ni `getByPlaceholder`.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-04/exercise-1.spec.ts
import { test, expect } from '@playwright/test';

test('login accesible en saucedemo', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
  await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Products', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
});
```

"Products" no es un encabezado en el árbol de accesibilidad de saucedemo: es un `<span>` (rol `generic`). Por eso la solución usa `getByText`. Que un título visual no sea un `heading` es un hallazgo de accesibilidad que merece reportarse.

</details>

#### Ejercicio 2 (intermedio): Casillas sin nombre accesible

En `https://the-internet.herokuapp.com/checkboxes`, las dos casillas **no tienen nombre accesible** (el texto "checkbox 1" está junto a ellas, pero no asociado). Escribe un test que:

1. Compruebe que `getByRole('checkbox', { name: 'checkbox 1' })` no encuentra nada.
2. Marque la primera casilla y desmarque la segunda.
3. Verifique ambos estados finales.

**Criterios de verificación:** el test pasa; explica en un comentario por qué tuviste que usar posición.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-04/exercise-2.spec.ts
import { test, expect } from '@playwright/test';

test('casillas sin nombre accesible', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  // Sin <label> ni aria-label, la casilla no tiene nombre: este localizador no encuentra nada.
  await expect(page.getByRole('checkbox', { name: 'checkbox 1' })).toHaveCount(0);

  // Única opción robusta disponible: el orden dentro del formulario.
  const checkboxes = page.locator('#checkboxes').getByRole('checkbox');
  await checkboxes.first().check();
  await checkboxes.last().uncheck();

  await expect(checkboxes.first()).toBeChecked();
  await expect(checkboxes.last()).not.toBeChecked();
});
```

`check()` y `uncheck()` son idempotentes: si la casilla ya está en el estado pedido, no hacen nada; si no, hacen clic y **verifican** que el estado cambió. Usar `click()` invertiría el estado sin importar el inicial.

</details>

#### Ejercicio 3 (intermedio): Producto por contenido

En saucedemo, después de iniciar sesión, agrega al carrito **todos** los productos que cuestan `$15.99`, **sin usar sus nombres**. Verifica que hay exactamente dos, que el carrito muestra `2` y que el botón de cada uno ahora dice "Remove".

**Criterios de verificación:** el test pasa aunque cambies el orden de los productos (no uses `.nth()`).

<details>
<summary>Solución</summary>

```ts
// tests/modulo-04/exercise-3.spec.ts
import { test, expect } from '@playwright/test';

test('agregar los productos de $15.99', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  const products = page
    .getByTestId('inventory-item')
    .filter({ has: page.getByTestId('inventory-item-price').getByText('$15.99', { exact: true }) });

  await expect(products).toHaveCount(2);
  for (const product of await products.all()) {
    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
  await expect(products.getByRole('button', { name: 'Remove' })).toHaveCount(2);
});
```

- `toHaveCount(2)` **antes** de hacer clic documenta y protege la suposición: si mañana hubiera tres productos a ese precio, el test fallaría en esa línea con un mensaje claro.
- `locator.all()` devuelve un arreglo con un localizador por cada elemento que coincide **en ese momento**. Úsalo solo después de confirmar que la lista ya cargó (aquí, con `toHaveCount`): `all()` no espera a que aparezcan elementos.
- Dentro de cada tarjeta hay tres elementos con rol `button` (la imagen, el título y "Add to cart"), por eso el `getByRole('button')` necesita el nombre.

</details>

#### Ejercicio 4 (intermedio): Formulario completo con `getByLabel`

En `https://www.selenium.dev/selenium/web/web-form.html`, completa el campo de texto, la contraseña y el área de texto; elige "Three" en el select; marca "Default checkbox"; elige "Default radio" y envía el formulario. Verifica que aparece el encabezado "Form submitted" y el texto "Received!".

**Criterios de verificación:** solo usas `getByLabel` y `getByRole`; el test pasa.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-04/exercise-4.spec.ts
import { test, expect } from '@playwright/test';

test('enviar el formulario web de Selenium', async ({ page }) => {
  await page.goto('https://www.selenium.dev/selenium/web/web-form.html');

  await page.getByLabel('Text input').fill('Ana López');
  await page.getByLabel('Password').fill('S3creta!');
  await page.getByLabel('Textarea').fill('Comentario de prueba');
  await page.getByLabel('Dropdown (select)').selectOption('Three');
  await page.getByRole('checkbox', { name: 'Default checkbox' }).check();
  await page.getByRole('radio', { name: 'Default radio' }).check();
  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.getByRole('heading', { name: 'Form submitted' })).toBeVisible();
  await expect(page.getByText('Received!')).toBeVisible();
});
```

`selectOption('Three')` acepta el **valor** o la **etiqueta** visible de la opción. En este formulario la etiqueta es "Three" y el valor es "3"; ambos funcionan.

</details>

#### Ejercicio 5 (reto): Estructura accesible como contrato

Escribe un test que verifique, con **una sola** aserción `toMatchAriaSnapshot`, la estructura completa del formulario de login de `https://the-internet.herokuapp.com/login`: el encabezado de nivel 2, los dos campos con sus nombres y el botón. Después, provoca un fallo cambiando en la plantilla el nombre del botón a "Entrar", observa el diff que reporta Playwright y vuelve a dejarlo correcto.

**Criterios de verificación:** el test pasa con la plantilla correcta; con "Entrar", falla mostrando la diferencia entre la plantilla y el árbol real.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-04/exercise-5.spec.ts
import { test, expect } from '@playwright/test';

test('estructura accesible del login de the-internet', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  await expect(page.getByRole('main')).toMatchAriaSnapshot(`
    - heading "Login Page" [level=2]
    - textbox "Username"
    - textbox "Password"
    - button /Login/
  `);
});
```

El nombre accesible real del botón es `" Login"`, con un espacio inicial que proviene de un ícono `<i>` antes del texto. Por eso la plantilla usa la expresión regular `/Login/` en lugar del texto exacto: las plantillas de ARIA snapshot aceptan expresiones regulares en los nombres.

La plantilla no tiene que describir **todo** el árbol: los nodos que omites (como el encabezado de nivel 4 con las credenciales) se ignoran, siempre que los que listas aparezcan en ese orden. Con "Entrar", la aserción falla y Playwright muestra la plantilla frente al árbol **completo** que recibió:

```text
Error: expect(locator).toMatchAriaSnapshot(expected) failed

Locator: getByRole('main')
Timeout: 5000ms
- Expected  -  4
+ Received  + 13

- - heading "Login Page" [level=2]
+ - main:
+   - heading "Login Page" [level=2]
…
- - button "Entrar"
+   - button " Login"
```

Las líneas con `-` son tu plantilla y las líneas con `+` el árbol real. La última pareja revela la causa: el nombre real del botón es `" Login"`.

</details>

---

## Módulo 5: Motor de actionability, auto-waiting y aserciones web-first

La mayoría de las pruebas inestables (flaky tests) no fallan porque la aplicación tenga un bug, sino porque el test y la página **compiten**: el test intenta hacer clic antes de que el botón exista, lee un texto antes de que termine de cargar o valida una tabla antes de que se ordene. Playwright resuelve esta carrera con tres mecanismos que trabajan juntos:

1. **El motor de actionability**: antes de cada acción (`click`, `fill`, `check`…), Playwright espera a que el elemento esté listo para recibirla.
2. **Las aserciones web-first**: las aserciones sobre localizadores (`expect(locator).toBeVisible()`, `toHaveText()`…) reintentan hasta que se cumplen o se agota el tiempo.
3. **Los reintentos explícitos**: `expect.poll()` y `toPass()`, para todo lo que no es un localizador.

Este módulo explica cómo funciona cada mecanismo por dentro, con los mensajes de error reales que produce, para que puedas diagnosticar cualquier timeout en segundos.

> **Nota:** Todos los ejemplos se ejecutaron con Playwright 1.65.1 en Chromium contra los sitios públicos que se indican. Los mensajes de error y los registros de llamadas (call logs) que se muestran son salidas reales; los tiempos en milisegundos pueden variar en tu máquina.

### 5.1 El problema: la carrera entre tu test y la página

**Concepto.** Tu test y la página viven en procesos distintos. El test se ejecuta en Node.js; la página, en el proceso del navegador, con su propio bucle de eventos (event loop) que procesa clics, respuestas de red, temporizadores y renderizados de React o Vue. Cada `await page.algo()` envía un mensaje al navegador y espera su respuesta, pero entre un mensaje y el siguiente la página sigue cambiando por su cuenta.

**Bajo el capó.** En `https://the-internet.herokuapp.com/dynamic_loading/1`, el texto `Hello World!` ya existe en el DOM desde el principio, pero oculto (`display: none`). Al pulsar **Start**, la página muestra una barra de progreso durante unos 5 segundos y después hace visible el texto. Un test que lee el texto inmediatamente después del clic lee el estado **intermedio**:

```ts
// tests/modulo-05/race-condition.spec.ts
import { test, expect } from '@playwright/test';

test('aserción genérica: lee un estado intermedio (falla)', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
  await page.getByRole('button', { name: 'Start' }).click();

  // innerText() toma una "foto" del elemento en este instante: todavía está oculto.
  const text = await page.locator('#finish').innerText();
  expect(text).toBe('Hello World!');
});
```

El resultado real:

```text
Error: expect(received).toBe(expected) // Object.is equality

- Expected  - 1
+ Received  + 3

- Hello World!
+
+     Hello World!
+   
```

Como el elemento todavía estaba oculto, `innerText()` devolvió su texto crudo con saltos de línea y sangría, en lugar del texto renderizado. Un instante después, la página ya mostraba `Hello World!`. La versión web-first espera a que la página llegue al estado esperado:

```ts
// tests/modulo-05/race-condition-fixed.spec.ts
import { test, expect } from '@playwright/test';

test('aserción web-first: espera al estado final', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
  await page.getByRole('button', { name: 'Start' }).click();

  const finish = page.locator('#finish');
  // toBeVisible reintenta hasta que el elemento se muestra (o se agota el timeout).
  await expect(finish).toBeVisible({ timeout: 10_000 });
  await expect(finish).toHaveText('Hello World!');
});
```

> **Caso de uso para SDET:** cada vez que escribas `const x = await locator.algo(); expect(x)...`, pregúntate si el valor puede cambiar después de la lectura. Si puede cambiar, la aserción debe ser web-first (`await expect(locator)...`). Esta única regla elimina la mayoría de los tests inestables de una suite.

### 5.2 Las comprobaciones de actionability

**Concepto.** Antes de ejecutar una acción, Playwright comprueba que el elemento esté **accionable**: que una persona real podría ejecutar esa acción en ese momento. Si no lo está, espera y vuelve a comprobar, hasta que lo esté o hasta que se agote el timeout. A esto se le llama **auto-waiting**.

Las comprobaciones son estas:

| Comprobación | El elemento pasa si… |
|---|---|
| **Adjunto (attached)** | Está conectado al DOM. Se comprueba implícitamente al resolver el localizador; si el elemento se elimina y se vuelve a crear, Playwright busca el nuevo. |
| **Visible** | Tiene una caja delimitadora (bounding box) no vacía y su estilo calculado no es `visibility: hidden`. Un elemento con `display: none` tiene caja vacía, así que no es visible. Un elemento con `opacity: 0` **sí** se considera visible. |
| **Estable (stable)** | Su caja delimitadora no cambia entre dos cuadros de animación consecutivos (`requestAnimationFrame`). Un elemento que se desliza o crece todavía no es estable. |
| **Recibe eventos (receives events)** | Es el elemento que realmente recibiría el evento del puntero en el punto de la acción, es decir, no está tapado por otro elemento (un modal, un banner de cookies, un spinner). |
| **Habilitado (enabled)** | No está deshabilitado: no tiene el atributo `disabled` (en `button`, `input`, `select`, `textarea`, `option` u `optgroup`), no está dentro de un `<fieldset disabled>` y no desciende de un elemento con `aria-disabled="true"`. |
| **Editable** | Está habilitado y además no es de solo lectura (`readonly` o `aria-readonly="true"`). |

No todas las acciones hacen todas las comprobaciones. Esta tabla, comprobada contra el código fuente de Playwright 1.65.1, muestra cuáles aplica cada una:

| Acción | Visible | Estable | Recibe eventos | Habilitado | Editable |
|---|:---:|:---:|:---:|:---:|:---:|
| `check`, `click`, `dblclick`, `setChecked`, `tap`, `uncheck` | ✅ | ✅ | ✅ | ✅ | — |
| `hover`, `dragTo` | ✅ | ✅ | ✅ | — | — |
| `screenshot` | ✅ | ✅ | — | — | — |
| `fill`, `clear` | ✅ | — | — | ✅ | ✅ |
| `selectOption` | ✅ | — | — | ✅ | — |
| `selectText` | ✅ | — | — | — | — |
| `scrollIntoViewIfNeeded` | — | ✅ | — | — | — |
| `blur`, `dispatchEvent`, `focus`, `press`, `pressSequentially`, `setInputFiles` | — | — | — | — | — |

> **Nota:** En el código fuente de la versión 1.65.1 las acciones de puntero, `fill` y `selectOption` comprueban además el estado **non-inert**: el elemento no puede estar dentro de un subárbol marcado con el atributo HTML `inert` (que el navegador vuelve no interactivo). Si ocurre, el registro muestra `element is inert`.

Las acciones de la última fila no esperan nada más que a que el localizador resuelva un elemento. Por eso `press` sobre un campo deshabilitado no espera a que se habilite: simplemente envía las teclas.

### 5.3 Bajo el capó: el ciclo de vida de un `click()`

**Concepto.** Un `click()` de Playwright no es un `element.click()` de JavaScript. Playwright simula lo que haría un usuario: mover el puntero hasta el centro del elemento y pulsar el botón del mouse, con todos los eventos que eso produce (`pointerdown`, `mousedown`, `pointerup`, `mouseup`, `click`).

**Bajo el capó.** Cuando ejecutas `await locator.click()`, ocurre esta secuencia:

1. **Resolver el localizador.** Se busca el elemento en la página. Si el localizador coincide con más de un elemento, la acción falla de inmediato con un error de modo estricto (strict mode violation).
2. **Comprobar los estados.** El script que Playwright inyecta en la página verifica visible, habilitado y estable. Para la estabilidad, compara la posición y el tamaño del elemento en cuadros de animación consecutivos.
3. **Desplazar a la vista.** Si el elemento está fuera del área visible, se desplaza la página (scroll). Si el reintento lo necesita, Playwright prueba distintas alineaciones de desplazamiento (final y centro).
4. **Calcular el punto de acción** (por defecto, el centro de la caja delimitadora, o la posición que indiques con `position`).
5. **Verificar el objetivo (hit target).** Se consulta qué elemento está realmente en ese punto (`elementsFromPoint`). Si es otro elemento, la acción no se ejecuta.
6. **Despachar la entrada.** Se envían los eventos de mouse a través del protocolo del navegador. En Chromium es el método `Input.dispatchMouseEvent` del Chrome DevTools Protocol (CDP).
7. **Esperar a las navegaciones iniciadas.** Si el clic inició una navegación, Playwright espera a que empiece antes de devolver el control.

Si alguna comprobación falla, Playwright **reintenta la acción completa**. Entre reintentos espera de forma escalonada: 0, 20, 100, 100 y después 500 ms en cada intento siguiente. Puedes ver esta secuencia en el registro de llamadas de cualquier timeout.

#### Tres errores reales y cómo leerlos

**1. Elemento deshabilitado.** En `https://the-internet.herokuapp.com/dynamic_controls`, el campo de texto empieza deshabilitado:

```ts
// tests/modulo-05/error-not-enabled.spec.ts
import { test } from '@playwright/test';

test('fill sobre un campo deshabilitado (falla a propósito)', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
  await page.locator('#input-example input').fill('hola', { timeout: 3000 });
});
```

```text
TimeoutError: locator.fill: Timeout 3000ms exceeded.
Call log:
  - waiting for locator('#input-example input')
    - locator resolved to <input disabled type="text"/>
    - fill("hola")
  - attempting fill action
    2 × waiting for element to be visible, enabled and editable
      - element is not enabled
    - retrying fill action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and editable
      - element is not enabled
    - retrying fill action
      - waiting 100ms
    6 × waiting for element to be visible, enabled and editable
      - element is not enabled
    - retrying fill action
      - waiting 500ms
```

Cómo se lee: el localizador **sí** encontró el elemento (`locator resolved to <input disabled …>`), así que el selector es correcto. El problema es el estado: `element is not enabled`. La solución no es aumentar el timeout, sino ejecutar antes el paso que habilita el campo (el botón **Enable**).

**2. Elemento tapado por otro.** En `https://the-internet.herokuapp.com/entry_ad` aparece un modal publicitario al cargar la página. Mientras está abierto, cubre el enlace **click here**:

```ts
// tests/modulo-05/error-intercepted.spec.ts
import { test, expect } from '@playwright/test';

test('clic sobre un enlace tapado por un modal (falla a propósito)', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/entry_ad');
  await expect(page.locator('.modal')).toBeVisible();
  await page.getByRole('link', { name: 'click here' }).click({ timeout: 3000 });
});
```

```text
TimeoutError: locator.click: Timeout 3000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'click here' })
    - locator resolved to <a href="" id="restart-ad">click here</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div class="underlay"></div> from <div id="modal">…</div> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
```

Aquí el elemento cumple visible, habilitado y estable, pero falla la comprobación de objetivo: `<div class="underlay">` **intercepta los eventos del puntero**. El mensaje incluso te dice qué elemento estorba. La solución es cerrar el modal primero.

**3. Elemento oculto.** En `dynamic_loading/1`, el texto final existe pero está oculto hasta que pulsas **Start**:

```ts
// tests/modulo-05/error-not-visible.spec.ts
import { test } from '@playwright/test';

test('clic sobre un elemento oculto (falla a propósito)', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
  await page.locator('#finish h4').click({ timeout: 3000 });
});
```

```text
TimeoutError: locator.click: Timeout 3000ms exceeded.
Call log:
  - waiting for locator('#finish h4')
    - locator resolved to <h4>Hello World!</h4>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
```

> **Caso de uso para SDET:** al analizar un timeout en CI, lee primero la línea `locator resolved to …`. Si no aparece, el problema es el **selector** (o la página no llegó al estado correcto). Si aparece, el selector está bien y el problema es el **estado** del elemento, que la siguiente línea te nombra: `not visible`, `not enabled`, `not stable` o `… intercepts pointer events`.

### 5.4 `force`, `trial` y los timeouts de las acciones

#### La opción `force`

`force: true` desactiva las comprobaciones de actionability no esenciales: visible, estable, habilitado, editable y el objetivo del puntero. Es tentador usarla para "arreglar" un timeout, pero casi nunca es correcto, porque el evento se envía a **las coordenadas** del elemento, no al elemento.

Comprobémoslo con el modal de `entry_ad`. Primero preguntamos al navegador qué elemento está en el centro del enlace, y después forzamos el clic:

```ts
// tests/modulo-05/force-click.spec.ts
import { test, expect } from '@playwright/test';

test('force: el clic cae sobre el elemento que tapa el enlace', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/entry_ad');
  await expect(page.locator('.modal')).toBeVisible();

  let navigations = 0;
  page.on('framenavigated', (frame) => {
    if (frame === page.mainFrame()) navigations++;
  });

  // ¿Qué elemento recibe un clic en el centro del enlace?
  const elementAtPoint = await page.evaluate(() => {
    const link = document.querySelector('#restart-ad');
    if (!link) return 'sin enlace';
    const box = link.getBoundingClientRect();
    const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
    return hit?.className ?? 'ninguno';
  });
  expect(elementAtPoint).toBe('underlay');

  await page.locator('#restart-ad').click({ force: true });

  // El enlace nunca recibió el clic: no hubo navegación.
  // Lo recibió el fondo del modal, que al pulsarlo cierra el modal.
  await expect(page.locator('.modal')).toBeHidden();
  expect(navigations).toBe(0);
});
```

El test pasa y demuestra el problema: el clic forzado no activó el enlace, sino el fondo del modal. En una aplicación real, un `force: true` así oculta un bug de interfaz (un elemento que tapa a otro) y además hace que el test pruebe algo distinto de lo que dice probar.

> **Nota:** Usa `force` solo cuando la propia aplicación oculta el control de forma intencional y lo opera a través de otro elemento, por ejemplo una casilla nativa invisible decorada con un `<label>` personalizado. Aun así, prefiere hacer clic en el `<label>`, que es lo que hace el usuario.

#### La opción `trial`

`trial: true` ejecuta **todas las comprobaciones** de actionability, pero no realiza la acción. Sirve para esperar a que un elemento esté listo sin modificar la página. En `https://demoqa.com/dynamic-properties`, el botón **Will enable 5 seconds** se habilita a los 5 segundos:

```ts
// tests/modulo-05/trial-run.spec.ts
import { test, expect } from '@playwright/test';

test('trial: espera a que el botón sea clicable sin pulsarlo', async ({ page }) => {
  await page.goto('https://demoqa.com/dynamic-properties');
  const button = page.locator('#enableAfter');
  await expect(button).toBeDisabled();

  // Espera hasta que el botón pasaría todas las comprobaciones de click.
  await button.click({ trial: true, timeout: 10_000 });

  await expect(button).toBeEnabled();
});
```

En la ejecución de verificación, `click({ trial: true })` esperó unos 5 segundos, exactamente lo que tarda la página en habilitar el botón.

#### Los timeouts

Playwright tiene varios timeouts independientes. Confundirlos es una causa frecuente de configuraciones incorrectas:

| Timeout | Dónde se configura | Valor por defecto | Qué limita |
|---|---|---|---|
| Test | `timeout` en `playwright.config.ts` o `test.setTimeout()` | 30 000 ms | Todo el test, incluidos los hooks `beforeEach`/`afterEach` y las fixtures de alcance test |
| Aserción | `expect: { timeout }` o `{ timeout }` en cada `expect` | 5 000 ms | Cada aserción web-first, `expect.poll` (si no indicas otro) |
| Acción | `use: { actionTimeout }` o `{ timeout }` en cada acción | 0 (sin límite propio) | Cada `click`, `fill`, `check`… Con 0, la acción solo está limitada por el timeout del test |
| Navegación | `use: { navigationTimeout }` o `{ timeout }` en `goto` | 0 (sin límite propio) | `page.goto`, `waitForURL`, `reload`… |
| Global | `globalTimeout` | 0 (sin límite) | Toda la ejecución de la suite; útil en CI |

```ts
// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 30_000, // por test
  expect: { timeout: 5_000 }, // por aserción web-first
  use: {
    actionTimeout: 10_000, // por acción: falla antes que el test completo
    navigationTimeout: 15_000, // por navegación
  },
});
```

> **Caso de uso para SDET:** define siempre `actionTimeout`. Sin él, una acción bloqueada consume los 30 segundos del test entero y el error dice `Test timeout of 30000ms exceeded`, sin señalar la acción culpable. Con `actionTimeout: 10_000`, el error apunta a la línea exacta y el registro de llamadas explica qué esperaba.

### 5.5 Aserciones web-first frente a aserciones genéricas

**Concepto.** `expect` tiene dos familias de aserciones con comportamientos muy distintos:

| | Aserciones web-first (de localizador o página) | Aserciones genéricas |
|---|---|---|
| Ejemplos | `toBeVisible`, `toHaveText`, `toHaveValue`, `toHaveCount`, `toHaveURL`, `toBeChecked` | `toBe`, `toEqual`, `toContain`, `toBeGreaterThan`, `toMatch` |
| Reciben | Un `Locator`, una `Page` o una `APIResponse` | Un valor ya calculado |
| ¿Usan `await`? | **Sí, obligatorio** | No |
| ¿Reintentan? | Sí, hasta el timeout de aserción | No: comparan una vez |
| Dónde se evalúan | En el navegador, mediante el script inyectado | En Node.js |

**Bajo el capó.** Cuando ejecutas `await expect(locator).toHaveText('x')`, el cliente de Playwright envía al servidor una orden `expect` con la expresión (`to.have.text`), el selector y el valor esperado. El servidor:

1. Hace una **comprobación inmediata**. Si ya se cumple, termina sin esperar nada.
2. Si no se cumple, reintenta con esperas escalonadas: 20, 50, 100, 100 y después 500 ms entre comprobaciones. Si el timeout es corto, las esperas largas se recortan para no pasarse.
3. Cada comprobación vuelve a resolver el localizador, así que soporta elementos que se eliminan y se vuelven a crear (algo muy común en React).
4. Si el tiempo se agota, construye un error con el **último valor recibido** y el registro de llamadas.

Por eso un `expect(locator)` sin `await` es un error grave: la promesa queda flotando, el test sigue sin esperar y la aserción puede fallar después de que el test terminó, o no fallar nunca.

Las aserciones web-first más usadas:

| Aserción | Comprueba |
|---|---|
| `toBeVisible()` / `toBeHidden()` | Visibilidad (con las mismas reglas de la sección 5.2) |
| `toBeAttached()` | Que el elemento esté en el DOM, visible o no |
| `toBeEnabled()` / `toBeDisabled()` / `toBeEditable()` | Estado de interacción |
| `toBeChecked()` | Casillas y radios marcados |
| `toBeFocused()` | Foco del teclado |
| `toBeInViewport()` | Que esté dentro del área visible de la ventana |
| `toHaveText()` / `toContainText()` | Texto completo / parcial (acepta cadena, expresión regular o arreglo para listas) |
| `toHaveValue()` / `toHaveValues()` | Valor de un campo / valores seleccionados de un select múltiple |
| `toHaveAttribute()` / `toHaveClass()` / `toHaveCSS()` / `toHaveId()` | Atributos y estilos |
| `toHaveCount()` | Número de elementos que coinciden con el localizador |
| `toHaveAccessibleName()` / `toHaveRole()` | Accesibilidad |
| `toMatchAriaSnapshot()` | Estructura del árbol de accesibilidad (Módulo 11) |
| `toHaveURL()` / `toHaveTitle()` | Sobre `page` |
| `toBeOK()` | Sobre una respuesta de API (estado 2xx) |

#### La trampa de `toHaveText` con elementos ocultos

`toHaveText` compara el **texto del elemento**, no su visibilidad. Este test pasa aunque nunca se pulse **Start** y el texto siga oculto:

```ts
// tests/modulo-05/hidden-text-trap.spec.ts
import { test, expect } from '@playwright/test';

test('toHaveText pasa con un elemento oculto', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
  const finish = page.locator('#finish');

  await expect(finish).toHaveText('Hello World!'); // pasa: el texto existe en el DOM
  await expect(finish).toBeHidden(); // y sigue oculto
});
```

`toHaveText` normaliza los espacios en blanco del texto, por eso `\n    Hello World!\n  ` coincide con `Hello World!`. Si lo que quieres verificar es lo que **ve** el usuario, combina `toBeVisible()` con `toHaveText()`, como en la sección 5.1.

#### Negaciones que esperan

`not` también reintenta: `await expect(spinner).not.toBeVisible()` espera hasta que el spinner desaparezca. Es la forma correcta de esperar a que termine una carga, en lugar de un `waitForTimeout`.

### 5.6 Mensajes personalizados y `expect.configure`

El segundo argumento de `expect` es un **mensaje personalizado** que aparece en el reporte. Convierte un error técnico en una frase que entiende cualquier persona del equipo:

```ts
// tests/modulo-05/custom-message.spec.ts
import { test, expect } from '@playwright/test';

test('mensaje personalizado (falla a propósito)', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
  await expect(page.locator('#finish'), 'El mensaje final debe mostrarse').toBeVisible({ timeout: 3000 });
});
```

```text
Error: El mensaje final debe mostrarse

expect(locator).toBeVisible() failed

Locator:  locator('#finish')
Expected: visible
Received: hidden
Timeout:  3000ms

Call log:
  - El mensaje final debe mostrarse locator('#finish') with timeout 3000ms
  - waiting for locator('#finish')
    10 × locator resolved to <div id="finish">…</div>
       - unexpected value "hidden"
```

El registro muestra cuántas veces se comprobó el elemento (`10 ×`) y el último valor recibido (`hidden`).

`expect.configure` crea una **copia** de `expect` con otra configuración por defecto, sin afectar al resto de la suite:

```ts
// tests/modulo-05/expect-configure.spec.ts
import { test, expect } from '@playwright/test';

// Una variante de expect con más tiempo, para pantallas que dependen de procesos lentos.
const slowExpect = expect.configure({ timeout: 10_000 });

test('expect.configure: timeout ampliado solo donde hace falta', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
  await page.getByRole('button', { name: 'Start' }).click();
  await slowExpect(page.locator('#finish')).toHaveText('Hello World!');
});
```

En `dynamic_loading/2` el elemento ni siquiera existe al principio: se agrega al DOM al terminar la carga. `toHaveText` reintenta la resolución del localizador hasta que aparece.

### 5.7 Aserciones soft

**Concepto.** Una aserción normal detiene el test en el primer fallo. Una **aserción soft** (`expect.soft`) registra el fallo y deja que el test continúe; al final, el test se marca como fallido con **todos** los errores acumulados.

```ts
// tests/modulo-05/soft-assertions.spec.ts
import { test, expect } from '@playwright/test';

test('soft: reporta todos los fallos de una pantalla (falla a propósito)', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  const boxes = page.getByRole('checkbox');

  // Ambas aserciones fallan, pero el test continúa tras cada una.
  await expect.soft(boxes.first(), 'La casilla 1 debería venir marcada').toBeChecked({ timeout: 1000 });
  await expect.soft(boxes.nth(1), 'La casilla 2 debería venir desmarcada').not.toBeChecked({ timeout: 1000 });

  // Esta aserción normal sí se ejecuta, porque las anteriores no detuvieron el test.
  await expect(boxes).toHaveCount(2);
});
```

El reporte muestra los dos fallos, uno detrás de otro, y el test termina como fallido. Si necesitas cortar la ejecución cuando ya hubo fallos soft (por ejemplo, antes de un paso costoso), consulta `test.info().errors`:

```ts
// tests/modulo-05/soft-guard.spec.ts
import { test, expect } from '@playwright/test';

test('soft: detener la ejecución si ya hubo fallos', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  await expect.soft(page.getByRole('checkbox')).toHaveCount(2);
  await expect.soft(page.getByRole('heading', { name: 'Checkboxes' })).toBeVisible();

  // Si alguna aserción soft falló, no tiene sentido seguir con los pasos siguientes.
  expect(test.info().errors).toHaveLength(0);
});
```

> **Caso de uso para SDET:** las aserciones soft son ideales para **auditorías de pantalla**: verificar en una sola ejecución todos los textos, etiquetas y estados de un formulario. No las uses para pasos de los que depende el resto del flujo: si el login falla, seguir ejecutando solo produce errores en cascada que esconden la causa real.

### 5.8 `expect.poll`: reintentar cualquier valor

**Concepto.** Las aserciones web-first solo funcionan con localizadores, páginas y respuestas. Para todo lo demás (un valor de una API, un archivo, un atributo leído con `evaluate`), `expect.poll` ejecuta una función una y otra vez hasta que el valor que devuelve cumple la aserción.

**Bajo el capó.** `expect.poll` llama a tu función, aplica la aserción al valor devuelto y, si falla, espera antes de volver a llamar. Los intervalos por defecto son 100, 250, 500 y después 1000 ms en cada llamada siguiente. El timeout por defecto es el de las aserciones (5 s). Este test lo demuestra:

```ts
// tests/modulo-05/poll-intervals.spec.ts
import { test, expect } from '@playwright/test';

test('expect.poll: intervalos por defecto (falla a propósito)', async () => {
  let calls = 0;
  await expect
    .poll(async () => {
      calls++;
      return calls;
    }, { message: 'contador', timeout: 2000 })
    .toBe(100);
});
```

```text
Error: contador

expect(received).toBe(expected) // Object.is equality

Expected: 100
Received: 5

Call Log:
- Timeout 2000ms exceeded while waiting on the predicate
```

En 2 segundos hubo exactamente 5 llamadas: en los instantes 0, 100, 350, 850 y 1850 ms, que corresponden a los intervalos 100, 250, 500 y 1000 ms.

Un uso real: en `https://demoqa.com/dynamic-properties`, el botón **Color Change** cambia de clase CSS a los 5 segundos. Puedes leer la clase con un `evaluate` o un `getAttribute` y esperar con `expect.poll`:

```ts
// tests/modulo-05/poll-attribute.spec.ts
import { test, expect } from '@playwright/test';

test('expect.poll: esperar a que cambie una clase CSS', async ({ page }) => {
  await page.goto('https://demoqa.com/dynamic-properties');
  const button = page.locator('#colorChange');

  await expect
    .poll(() => button.getAttribute('class'), {
      message: 'El botón debe cambiar a la clase text-danger',
      timeout: 10_000,
      intervals: [500, 1000],
    })
    .toContain('text-danger');
});
```

> **Nota:** Para este caso concreto también existe la aserción web-first `await expect(button).toHaveClass(/text-danger/)`, que es más simple. Usa `expect.poll` cuando el valor **no** se pueda expresar como una aserción de localizador: respuestas de API, consultas a base de datos, archivos descargados o métricas.

### 5.9 `toPass`: reintentar un bloque completo

**Concepto.** `expect(async () => { ... }).toPass()` ejecuta un **bloque de código completo**, con acciones y aserciones, y lo repite hasta que termina sin lanzar errores. Es el reintento más potente y el más peligroso: úsalo solo cuando la operación completa sea idempotente (repetirla no cambia el resultado).

**Bajo el capó.** Los intervalos por defecto son los mismos que los de `expect.poll` (100, 250, 500, 1000 ms), pero el **timeout por defecto es 0**: sin límite propio, así que el bloque se reintenta hasta que se agota el timeout del test. Define siempre un `timeout` explícito.

```ts
// tests/modulo-05/to-pass-api.spec.ts
import { test, expect } from '@playwright/test';

test('toPass: reintentar una consulta de API hasta que esté lista', async ({ request }) => {
  await expect(async () => {
    const response = await request.get('https://restful-booker.herokuapp.com/ping');
    expect(response.status()).toBe(201);
  }).toPass({
    intervals: [1_000, 2_000, 5_000],
    timeout: 30_000,
  });
});
```

Cuando el bloque nunca llega a pasar, el error muestra la **última** excepción del bloque:

```ts
// tests/modulo-05/to-pass-failure.spec.ts
import { test, expect } from '@playwright/test';

test('toPass: error al agotar el tiempo (falla a propósito)', async () => {
  let attempts = 0;
  await expect(async () => {
    attempts++;
    expect(attempts).toBeGreaterThan(100);
  }).toPass({ timeout: 2000 });
});
```

```text
Error: expect(received).toBeGreaterThan(expected)

Expected: > 100
Received:   5

Call Log:
- Timeout 2000ms exceeded while waiting on the predicate
```

| Herramienta | Qué reintenta | Timeout por defecto | Úsala para |
|---|---|---|---|
| Actionability | Una acción (`click`, `fill`…) | `actionTimeout` (0 = el del test) | Siempre: es automática |
| `expect(locator)` web-first | Una comprobación sobre el DOM | 5 000 ms | Estado visible de la interfaz |
| `expect.poll(fn)` | Una función que devuelve un valor | 5 000 ms | Valores fuera del DOM (API, archivos, métricas) |
| `expect(fn).toPass()` | Un bloque con acciones y aserciones | 0 (el del test) | Flujos idempotentes que pueden necesitar repetirse |

### 5.10 Antipatrones de espera y sus reemplazos

| Antipatrón | Por qué falla | Reemplazo |
|---|---|---|
| `await page.waitForTimeout(3000)` | Espera de más cuando la página es rápida y de menos cuando es lenta | Una aserción web-first sobre el estado esperado |
| `if (await locator.isVisible()) { ... }` | `isVisible()` no espera: devuelve el estado de **ese** instante | `await expect(locator).toBeVisible()`, o una decisión basada en datos, no en tiempos |
| `expect(await locator.textContent()).toBe('x')` | Lee una vez y compara una vez (sección 5.1) | `await expect(locator).toHaveText('x')` |
| `expect(await locator.count()).toBe(3)` | El número de filas puede seguir cambiando | `await expect(locator).toHaveCount(3)` |
| Bucles `while` con `waitForTimeout` | Reinventan los reintentos, sin timeout ni registro | `expect.poll` o `toPass` |
| `click({ force: true })` para evitar un timeout | Esconde el elemento que estorba (sección 5.4) | Cerrar o esperar al elemento que intercepta |
| Subir el timeout global a 2 minutos | Hace que cada fallo tarde 2 minutos en reportarse | Timeouts ajustados por acción y por aserción |

### Ejercicios del módulo 5

#### Ejercicio 1 (básico): habilitar antes de escribir

En `https://the-internet.herokuapp.com/dynamic_controls`, escribe un test que:

1. Verifique que el campo de texto está deshabilitado.
2. Pulse **Enable**.
3. Escriba `Playwright` en el campo.
4. Verifique que aparece el mensaje `It's enabled!` y que el campo contiene `Playwright`.

**Criterios de verificación:**

- No usas `waitForTimeout` ni `force`.
- Todas las aserciones sobre la página son web-first.
- El test pasa 5 veces seguidas con `--repeat-each=5`.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-05/exercise-1.spec.ts
import { test, expect } from '@playwright/test';

test('habilitar el campo antes de escribir', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
  const input = page.locator('#input-example input');

  await expect(input).toBeDisabled();
  await page.getByRole('button', { name: 'Enable' }).click();

  // fill espera solo a que el campo sea visible, habilitado y editable.
  await input.fill('Playwright');

  await expect(page.locator('#message')).toHaveText("It's enabled!");
  await expect(input).toHaveValue('Playwright');
});
```

No hace falta ninguna espera explícita entre el clic en **Enable** y el `fill`: el motor de actionability espera a que el campo esté habilitado. El mensaje se verifica con `toHaveText`, que reintenta mientras la petición asíncrona de la página termina.

</details>

#### Ejercicio 2 (básico): un elemento que todavía no existe

En `https://the-internet.herokuapp.com/dynamic_loading/2`, el elemento `#finish` no existe en el DOM hasta que termina la carga. Escribe un test que pulse **Start** y verifique el texto `Hello World!`. Después, agrega una aserción que demuestre que la barra de carga (`#loading`) ya no es visible.

**Criterios de verificación:**

- Antes de pulsar **Start**, verificas que `#finish` no está en el DOM.
- Usas un timeout de aserción adecuado (la carga dura unos 5 segundos) sin cambiar la configuración global.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-05/exercise-2.spec.ts
import { test, expect } from '@playwright/test';

test('esperar a un elemento que se crea al final de la carga', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
  const finish = page.locator('#finish');

  // toBeAttached con not: el elemento todavía no existe en el DOM.
  await expect(finish).not.toBeAttached();

  await page.getByRole('button', { name: 'Start' }).click();

  await expect(finish).toHaveText('Hello World!', { timeout: 10_000 });
  await expect(page.locator('#loading')).toBeHidden();
});
```

La diferencia con `dynamic_loading/1` es importante: allí el elemento existe oculto (por eso `toHaveText` pasaba sin pulsar nada); aquí no existe, así que `toHaveText` solo pasa cuando la página lo crea. Con `not.toBeAttached()` documentas el estado inicial de forma explícita.

</details>

#### Ejercicio 3 (intermedio): diagnosticar y resolver una intercepción

En `https://the-internet.herokuapp.com/entry_ad`:

1. Escribe un test que haga clic en el enlace **click here** **sin** cerrar el modal y con `timeout: 3000`. Ejecútalo y copia la línea del registro que nombra al elemento que intercepta el clic.
2. Corrige el test cerrando primero el modal con su botón **Close**, y verifica que el modal queda oculto antes de pulsar el enlace.

**Criterios de verificación:**

- La versión corregida no usa `force`.
- Verificas el cierre del modal con una aserción web-first antes del clic en el enlace.

<details>
<summary>Solución</summary>

La línea relevante del registro del paso 1 es:

```text
- <div class="underlay"></div> from <div id="modal">…</div> subtree intercepts pointer events
```

```ts
// tests/modulo-05/exercise-3.spec.ts
import { test, expect } from '@playwright/test';

test('cerrar el modal antes de usar la página', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/entry_ad');
  const modal = page.locator('.modal');

  await expect(modal).toBeVisible();
  await modal.getByText('Close', { exact: true }).click();
  await expect(modal).toBeHidden();

  // Ahora el enlace sí recibe el clic. Su código ejecuta location.reload(),
  // así que esperamos el evento load de la recarga como prueba.
  const reload = page.waitForEvent('load');
  await page.getByRole('link', { name: 'click here' }).click();
  await reload;
});
```

La recarga de la página es la prueba de que el clic llegó al enlace: el código del enlace hace una petición `POST` y después llama a `location.reload()`. Compáralo con el `force: true` de la sección 5.4, donde el clic cayó sobre el fondo del modal y no hubo ninguna navegación. Fíjate también en el orden: la promesa `waitForEvent('load')` se crea **antes** del clic, para no perder un evento que puede ocurrir muy rápido.

</details>

#### Ejercicio 4 (intermedio): esperar a un valor fuera del DOM

Escribe un test que use `expect.poll` para comprobar, contra la API pública `https://restful-booker.herokuapp.com`, que el servicio responde a `GET /ping` con estado `201` y que la lista de reservas (`GET /booking`) devuelve al menos una reserva.

**Criterios de verificación:**

- Usas la fixture `request` de Playwright, no `fetch`.
- Defines `timeout` e `intervals` explícitos.
- El mensaje de cada `expect.poll` explica qué se espera.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-05/exercise-4.spec.ts
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://restful-booker.herokuapp.com';

test('esperar a que la API esté lista y tenga datos', async ({ request }) => {
  await expect
    .poll(async () => (await request.get(`${BASE_URL}/ping`)).status(), {
      message: 'El servicio debe responder 201 a /ping',
      timeout: 30_000,
      intervals: [1_000, 2_000, 5_000],
    })
    .toBe(201);

  await expect
    .poll(
      async () => {
        const response = await request.get(`${BASE_URL}/booking`);
        const bookings: unknown = await response.json();
        return Array.isArray(bookings) ? bookings.length : 0;
      },
      { message: 'La API debe devolver al menos una reserva', timeout: 30_000 },
    )
    .toBeGreaterThan(0);
});
```

La respuesta JSON se trata como `unknown` y se valida con `Array.isArray` antes de leer su longitud: si la API devolviera otra cosa, la función devuelve 0 y el poll sigue esperando en lugar de lanzar un `TypeError`.

</details>

#### Ejercicio 5 (reto): auditoría soft de una pantalla

Escribe un test de auditoría para `https://the-internet.herokuapp.com/dropdown` y `https://the-internet.herokuapp.com/checkboxes` que, con aserciones soft y mensajes personalizados, verifique en una sola ejecución:

- En `/dropdown`: el título `Dropdown List`, que el select tiene 3 opciones, que la opción seleccionada al inicio es `Please select an option` y que esa opción está deshabilitada.
- En `/checkboxes`: que hay 2 casillas, la primera desmarcada y la segunda marcada.
- Al final, una aserción normal que falle si alguna aserción soft falló.

**Criterios de verificación:**

- Cada aserción soft tiene un mensaje en español que describe el requisito.
- Si cambias a propósito un valor esperado, el reporte muestra el error de ese requisito y los demás requisitos se siguen evaluando.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-05/exercise-5.spec.ts
import { test, expect } from '@playwright/test';

test('auditoría soft de los estados iniciales', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');
  const select = page.locator('#dropdown');

  await expect.soft(page.getByRole('heading', { name: 'Dropdown List' }), 'Debe mostrarse el título').toBeVisible();
  await expect.soft(select.locator('option'), 'El select debe tener 3 opciones').toHaveCount(3);
  await expect.soft(select, 'Al inicio no debe haber valor seleccionado').toHaveValue('');
  await expect
    .soft(select.locator('option', { hasText: 'Please select an option' }), 'La opción guía debe estar deshabilitada')
    .toBeDisabled();

  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  const boxes = page.getByRole('checkbox');

  await expect.soft(boxes, 'Debe haber 2 casillas').toHaveCount(2);
  await expect.soft(boxes.first(), 'La casilla 1 empieza desmarcada').not.toBeChecked();
  await expect.soft(boxes.nth(1), 'La casilla 2 empieza marcada').toBeChecked();

  expect(test.info().errors, 'Ningún requisito de la auditoría debe fallar').toHaveLength(0);
});
```

La opción `Please select an option` tiene `value=""`, por eso el select empieza con valor vacío. Las opciones de un `<select>` pueden verificarse con `toBeDisabled()` porque `option` es uno de los elementos que admiten el atributo `disabled`.

</details>

---

## Módulo 6: Componentes UI complejos y patrones de interacción

Los formularios reales están hechos de componentes con comportamientos muy distintos: casillas, botones de opción, listas desplegables nativas, listas "falsas" construidas con `div` por React o Vue, calendarios que dependen de la fecha actual y tablas que se ordenan y se paginan. Cada uno exige una técnica diferente. Este módulo explica, para cada componente, qué es en el DOM y en el árbol de accesibilidad, qué hace Playwright por dentro al interactuar con él y cómo escribir pruebas estables.

> **Nota:** Todos los ejemplos se ejecutaron con Playwright 1.65.1 en Chromium contra `the-internet.herokuapp.com`, `demoqa.com` y `testautomationpractice.blogspot.com`. Son sitios públicos de práctica: si alguno cambia su estructura, los principios del módulo siguen siendo válidos aunque tengas que ajustar un localizador.

### 6.1 Casillas de verificación (checkboxes)

**Concepto.** Una casilla es un `<input type="checkbox">`. Su estado vive en la **propiedad** `checked` del elemento, no en el atributo HTML `checked`: el atributo solo indica el estado inicial. Si el usuario marca la casilla, la propiedad cambia y el atributo puede seguir igual. Por eso nunca debes verificar una casilla leyendo su atributo.

**Bajo el capó.** `locator.check()` hace más que un clic:

1. Lee el estado actual. Si la casilla ya está marcada, **no hace nada** (la operación es idempotente).
2. Si no lo está, ejecuta un clic completo, con todas las comprobaciones de actionability del Módulo 5.
3. Vuelve a leer el estado. Si el clic no cambió el estado, lanza el error `Clicking the checkbox did not change its state`. Esto detecta componentes rotos o casillas controladas por JavaScript que ignoran el clic.

`uncheck()` hace lo mismo en sentido contrario, y `setChecked(valor)` elige entre `check` y `uncheck` según un booleano, ideal para pruebas guiadas por datos.

```ts
// tests/modulo-06/checkboxes.spec.ts
import { test, expect } from '@playwright/test';

test('casillas: marcar, desmarcar y verificar el estado', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  const first = page.getByRole('checkbox').first();
  const second = page.getByRole('checkbox').nth(1);

  // Estado inicial de la página: la primera desmarcada, la segunda marcada.
  await expect(first).not.toBeChecked();
  await expect(second).toBeChecked();

  await first.check();
  await second.uncheck();
  await expect(first).toBeChecked();
  await expect(second).not.toBeChecked();

  // check() es idempotente: volver a marcar una casilla marcada no la desmarca.
  await first.check();
  await expect(first).toBeChecked();

  // setChecked recibe el estado deseado como booleano.
  await second.setChecked(true);
  await expect(second).toBeChecked();
});
```

Cuando las casillas tienen un nombre accesible (texto de `<label>` asociado), localízalas por ese nombre. En el formulario de `testautomationpractice.blogspot.com`, cada día de la semana es una casilla con su etiqueta:

```ts
// tests/modulo-06/checkboxes-by-label.spec.ts
import { test, expect } from '@playwright/test';

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

test('casillas: marcar los días laborables por su etiqueta', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  for (const day of WEEKDAYS) {
    await page.getByRole('checkbox', { name: day }).check();
  }

  for (const day of WEEKDAYS) {
    await expect(page.getByRole('checkbox', { name: day })).toBeChecked();
  }
  await expect(page.getByRole('checkbox', { name: 'Sunday' })).not.toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Saturday' })).not.toBeChecked();
});
```

> **Caso de uso para SDET:** usa `setChecked` cuando el estado viene de un dato de prueba (por ejemplo, una fila de un CSV con la columna `aceptaTerminos: true`). Un solo paso cubre los dos casos y la prueba no necesita un `if`.

### 6.2 Botones de opción (radios)

**Concepto.** Los botones de opción (`<input type="radio">`) con el mismo atributo `name` forman un **grupo**: solo uno puede estar seleccionado. Por eso un radio no se puede "desmarcar" por sí mismo; solo se deselecciona al elegir otro del mismo grupo.

Playwright aplica esa regla. En `https://demoqa.com/radio-button` hay tres opciones, y **No** está deshabilitada:

```ts
// tests/modulo-06/radios.spec.ts
import { test, expect } from '@playwright/test';

test('radios: seleccionar, leer el resultado y respetar los deshabilitados', async ({ page }) => {
  await page.goto('https://demoqa.com/radio-button');
  const yes = page.getByRole('radio', { name: 'Yes' });
  const impressive = page.getByRole('radio', { name: 'Impressive' });
  const no = page.getByRole('radio', { name: 'No' });

  await yes.check();
  await expect(yes).toBeChecked();
  await expect(page.getByText('You have selected Yes')).toBeVisible();

  // Elegir otra opción del grupo deselecciona la anterior.
  await impressive.check();
  await expect(impressive).toBeChecked();
  await expect(yes).not.toBeChecked();

  // La opción deshabilitada se verifica, no se intenta pulsar.
  await expect(no).toBeDisabled();
});
```

Si intentas desmarcar un radio, Playwright no espera ni reintenta: falla de inmediato con un mensaje explícito. Este es el error real:

```ts
// tests/modulo-06/radio-uncheck-error.spec.ts
import { test } from '@playwright/test';

test('uncheck sobre un radio (falla a propósito)', async ({ page }) => {
  await page.goto('https://demoqa.com/radio-button');
  const yes = page.getByRole('radio', { name: 'Yes' });
  await yes.check();
  await yes.uncheck();
});
```

```text
Error: locator.uncheck: Cannot uncheck radio button. Radio buttons can only be unchecked by selecting another radio button in the same group.
```

Y si intentas marcar la opción deshabilitada con `check()`, la acción espera hasta el timeout, porque nunca pasa la comprobación **habilitado**: el registro muestra `locator resolved to <input disabled name="like" id="noRadio" type="radio" …/>` seguido de `element is not enabled`.

> **Nota:** En páginas con varios grupos de radios, un nombre accesible puede repetirse. En `testautomationpractice.blogspot.com`, `getByRole('radio', { name: 'Male' })` coincide con **dos** elementos de la página. Acota la búsqueda a la sección correcta del formulario o usa el `id` (`#male`) para evitar una violación del modo estricto.

### 6.3 Listas desplegables nativas (`<select>`)

**Concepto.** Un `<select>` nativo es un control del navegador: su lista de opciones no forma parte del DOM visible y no se puede abrir ni pulsar con un clic normal en una prueba automatizada. En el árbol de accesibilidad aparece como `combobox` (selección simple) o `listbox` (selección múltiple), con sus opciones como `option`.

**Bajo el capó.** `locator.selectOption()` no abre la lista. Ejecuta en la página el equivalente a lo que el navegador hace cuando el usuario elige:

1. Espera a que el `<select>` sea visible y esté habilitado.
2. Busca las opciones pedidas. Si alguna no existe todavía, **reintenta** (las opciones pueden cargarse de forma asíncrona).
3. Marca `option.selected = true` en las opciones elegidas y desmarca las demás.
4. Dispara los eventos `input` y `change`, para que el framework de la página (React, Angular, Vue) se entere del cambio.
5. Devuelve un arreglo con los **valores** (`value`) seleccionados.

Puedes elegir las opciones de cuatro formas:

| Forma | Ejemplo | Busca por |
|---|---|---|
| Cadena | `selectOption('2')` | `value` **o** texto visible |
| `{ value }` | `selectOption({ value: '2' })` | Solo el atributo `value` |
| `{ label }` | `selectOption({ label: 'Option 2' })` | Solo el texto visible |
| `{ index }` | `selectOption({ index: 1 })` | La posición, empezando en 0 |
| Arreglo | `selectOption(['red', 'blue'])` | Varias opciones (solo en `<select multiple>`) |

```ts
// tests/modulo-06/native-select.spec.ts
import { test, expect } from '@playwright/test';

test('select nativo: por valor, por etiqueta y por índice', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');
  const dropdown = page.locator('#dropdown');

  // Estado inicial: la opción guía, con value="", está seleccionada.
  await expect(dropdown).toHaveValue('');

  expect(await dropdown.selectOption({ value: '1' })).toEqual(['1']);
  await expect(dropdown).toHaveValue('1');

  expect(await dropdown.selectOption({ label: 'Option 2' })).toEqual(['2']);
  await expect(dropdown).toHaveValue('2');

  // Índice 1 = segunda opción del select ("Option 1"); el índice 0 es la opción guía.
  expect(await dropdown.selectOption({ index: 1 })).toEqual(['1']);
  await expect(dropdown.locator('option:checked')).toHaveText('Option 1');
});
```

`toHaveValue` verifica el `value` de la opción seleccionada. Para verificar el texto visible, usa la pseudoclase CSS `option:checked`, que siempre apunta a la opción seleccionada en ese momento.

Si pides una opción que no existe, `selectOption` reintenta hasta el timeout, porque supone que la opción puede aparecer más tarde. El registro lo indica con la línea `did not find some options`.

#### Selección múltiple

En un `<select multiple>`, `selectOption` con un arreglo selecciona **exactamente** esas opciones y desmarca las demás. En `https://demoqa.com/select-menu`, la lista **Standard multi select** (`#cars`) es un select múltiple nativo:

```ts
// tests/modulo-06/native-multi-select.spec.ts
import { test, expect } from '@playwright/test';

test('select múltiple nativo: elegir y reemplazar la selección', async ({ page }) => {
  await page.goto('https://demoqa.com/select-menu');
  const cars = page.locator('#cars');

  await cars.selectOption(['volvo', 'audi']);
  await expect(cars).toHaveValues(['volvo', 'audi']);

  // Una nueva llamada REEMPLAZA la selección anterior, no la amplía.
  await cars.selectOption([{ label: 'Saab' }, { label: 'Opel' }]);
  await expect(cars).toHaveValues(['saab', 'opel']);

  // Un arreglo vacío deja el select sin ninguna opción seleccionada.
  await cars.selectOption([]);
  await expect(cars).toHaveValues([]);
});
```

> **Caso de uso para SDET:** prefiere `{ label }` cuando el requisito está escrito en términos de lo que ve el usuario ("elegir *Option 2*") y `{ value }` cuando trabajas con códigos estables de negocio (`MX`, `US`). El índice es frágil: cualquier opción nueva al principio de la lista rompe la prueba.

### 6.4 Listas desplegables dinámicas (React, Vue, Angular)

**Concepto.** Muchas aplicaciones no usan `<select>`: construyen la lista con elementos `div` para poder darle estilo, buscar mientras se escribe o mostrar grupos. Bibliotecas como **react-select** (la que usa `demoqa.com`) siguen el patrón de accesibilidad **combobox** de WAI-ARIA:

- Un campo con `role="combobox"` que abre la lista.
- Un contenedor con `role="listbox"` que aparece **solo mientras la lista está abierta**.
- Cada opción, con `role="option"`.
- Una región `aria-live` que anuncia cambios a los lectores de pantalla ("option Prof., selected.").

**Bajo el capó.** Como no hay un `<select>`, `selectOption` no funciona. Este es el error real al intentarlo sobre el componente **Select Title** (`#selectOne`) de `demoqa.com/select-menu`:

```text
Error: locator.selectOption: Error: Element is not a <select> element
Call log:
  - waiting for locator('#selectOne')
    - locator resolved to <div id="selectOne" class="css-b62m3t-container">…</div>
```

Hay que hacer lo que hace el usuario: **abrir** la lista con un clic y **elegir** la opción por su rol y nombre.

```ts
// tests/modulo-06/react-select.spec.ts
import { test, expect } from '@playwright/test';

test('react-select: abrir la lista y elegir una opción', async ({ page }) => {
  await page.goto('https://demoqa.com/select-menu');
  const title = page.locator('#selectOne');

  await title.click();
  // Acotamos la búsqueda al componente: la página tiene otras opciones con nombres parecidos.
  await title.getByRole('option', { name: 'Prof.' }).click();

  // El valor elegido se muestra en el elemento "singleValue" del componente.
  await expect(title.locator('[class*="singleValue"]')).toHaveText('Prof.');
});
```

Dos detalles de este ejemplo son importantes:

1. **Acotar al componente.** Sin `title.getByRole(...)`, un `page.getByRole('option', { name: 'Green' })` en esta página falla con una violación del modo estricto, porque coincide con la opción del select nativo `#oldSelectMenu` y con la del react-select:

   ```text
   Error: locator.click: Error: strict mode violation: getByRole('option', { name: 'Green' }) resolved to 2 elements:
       1) <option value="2">Green</option> aka locator('#oldSelectMenu')
       2) <div tabindex="-1" role="option" aria-disabled="false" aria-selected="false" class="css-d7l1ni-option" id="react-select-4-option-0">Green</div> aka locator('#react-select-4-option-0')
   ```

2. **No verificar el texto completo del contenedor.** El `innerText` de `#selectOne` después de elegir es `"option Prof., selected.\nProf."`: incluye el anuncio de la región `aria-live`. Verifica el elemento que muestra el valor, no el contenedor entero.

#### Escribir para filtrar

Las listas con búsqueda permiten escribir en el campo y confirmar con **Enter**, igual que haría un usuario con teclado. En el componente **Select Value** (`#withOptGroup`):

```ts
// tests/modulo-06/react-select-typeahead.spec.ts
import { test, expect } from '@playwright/test';

test('react-select: escribir para filtrar y confirmar con Enter', async ({ page }) => {
  await page.goto('https://demoqa.com/select-menu');
  const value = page.locator('#withOptGroup');

  await value.locator('input').fill('another');
  // La lista filtrada queda con una sola coincidencia; Enter la elige.
  await expect(value.getByRole('option')).toHaveCount(1);
  await page.keyboard.press('Enter');

  await expect(value.locator('[class*="singleValue"]')).toHaveText('Another root option');
});
```

La aserción `toHaveCount(1)` antes de pulsar **Enter** no es decorativa: garantiza que el filtrado terminó y que **Enter** elegirá la opción correcta, no la primera de la lista sin filtrar.

#### Selección múltiple dinámica

En el multiselect de react-select, la lista **sigue abierta** después de cada elección, y cada valor elegido aparece como una "etiqueta" (chip) con su botón **Remove**:

```ts
// tests/modulo-06/react-multiselect.spec.ts
import { test, expect } from '@playwright/test';

test('react-select múltiple: elegir varias opciones y quitar una', async ({ page }) => {
  await page.goto('https://demoqa.com/select-menu');
  const colors = page.locator('#selectMenuContainer .css-b62m3t-container').last();

  await colors.click();
  // La lista permanece abierta: no hay que volver a abrirla entre elecciones.
  await colors.getByRole('option', { name: 'Green' }).click();
  await colors.getByRole('option', { name: 'Blue' }).click();
  await page.keyboard.press('Escape');

  const chips = colors.locator('[class*="multiValue"]');
  await expect(chips).toHaveText(['Green', 'Blue']);

  await colors.getByRole('button', { name: 'Remove Green' }).click();
  await expect(chips).toHaveText(['Blue']);
});
```

> **Nota:** El selector `.css-b62m3t-container` es una clase generada por la biblioteca de estilos de react-select y puede cambiar entre versiones de la aplicación. En tu propio proyecto, pide al equipo de desarrollo un atributo `data-testid` en el contenedor del componente. Los selectores de clases generadas son el último recurso (Módulo 4).

> **Caso de uso para SDET:** encapsula cada tipo de lista dinámica en una función o método de Page Object (`selectReactOption(container, label)`, Módulo 13). Así, cuando el equipo cambie de react-select a otra biblioteca, solo modificas un método en lugar de cientos de pruebas.

### 6.5 Selectores de fecha y control del tiempo con `page.clock`

**Concepto.** Hay tres familias de selectores de fecha, y cada una se prueba de forma distinta:

| Tipo | Cómo es en el DOM | Cómo se prueba |
|---|---|---|
| Nativo | `<input type="date">` | `fill('AAAA-MM-DD')`: el formato ISO es el mismo en todos los idiomas |
| Campo de texto + calendario (jQuery UI y similares) | `<input type="text">` y un calendario que aparece al enfocarlo | Navegar por el calendario como el usuario, o escribir si el campo no es de solo lectura |
| Componente de framework (react-datepicker) | Campo + cuadrícula accesible (`gridcell`) con selectores de mes y año | Elegir mes y año, y luego el día por su nombre accesible |

El gran problema de los calendarios es que **dependen de la fecha actual**: el mes que muestran al abrirse, los días deshabilitados, el valor por defecto. Una prueba que hoy elige "el día 20 del mes siguiente" producirá otra fecha mañana.

**Bajo el capó: `page.clock`.** Playwright puede reemplazar el reloj de la página. `page.clock.install()` inyecta, antes de que se ejecute el código de la página, implementaciones falsas de `Date`, `setTimeout`, `setInterval`, `requestAnimationFrame` y `performance.now`. A partir de ahí, la página cree que la fecha es la que tú decidas.

| Método | Efecto |
|---|---|
| `clock.install({ time })` | Instala el reloj falso con una fecha inicial; el tiempo sigue avanzando de forma natural |
| `clock.setFixedTime(time)` | Congela `Date.now()` en una fecha fija; los temporizadores siguen funcionando |
| `clock.pauseAt(time)` | Avanza hasta esa fecha y pausa el tiempo por completo |
| `clock.fastForward(ms)` | Salta hacia adelante, disparando como mucho una vez los temporizadores vencidos |
| `clock.runFor(ms)` | Avanza el tiempo ejecutando todos los temporizadores en orden |
| `clock.resume()` | Reanuda el avance natural del tiempo tras una pausa |

> **Nota:** Llama a `page.clock.install()` **antes** de `page.goto()`. Si lo instalas después, el código de la página que ya leyó la fecha (por ejemplo, el valor por defecto de un calendario) habrá usado el reloj real.

#### Calendario jQuery UI con navegación

El campo **Date Picker 1** (`#datepicker`) de `testautomationpractice.blogspot.com` abre un calendario de jQuery UI con botones **Prev** y **Next**. Con el reloj fijado en el 15 de marzo de 2026, el calendario siempre abre en **March 2026**:

```ts
// tests/modulo-06/jquery-datepicker.spec.ts
import { test, expect } from '@playwright/test';

test('calendario jQuery UI: navegar al mes siguiente con la fecha controlada', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-03-15T10:00:00') });
  await page.goto('https://testautomationpractice.blogspot.com/');

  await page.locator('#datepicker').click();
  const calendar = page.locator('#ui-datepicker-div');
  await expect(calendar.locator('.ui-datepicker-title')).toHaveText('March 2026');

  await calendar.getByTitle('Next').click();
  await expect(calendar.locator('.ui-datepicker-title')).toHaveText('April 2026');

  // exact: true evita que "20" coincida también con días como "2" o "12".
  await calendar.getByRole('link', { name: '20', exact: true }).click();
  await expect(page.locator('#datepicker')).toHaveValue('04/20/2026');
});
```

Sin `page.clock`, esta prueba pasaría o fallaría según el mes en que se ejecute: el mes inicial sería el actual y "un mes después" daría otra fecha.

#### react-datepicker: valor por defecto, mes, año y día

En `https://demoqa.com/date-picker`, el valor inicial de los dos campos es la fecha **actual**. Con el reloj instalado, ese valor deja de cambiar cada día:

```ts
// tests/modulo-06/react-datepicker.spec.ts
import { test, expect } from '@playwright/test';

test('react-datepicker: valor por defecto controlado y elección de una fecha', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-03-15T10:00:00') });
  await page.goto('https://demoqa.com/date-picker');

  const dateInput = page.locator('#datePickerMonthYearInput');
  // El valor por defecto se calcula con new Date(): ahora es determinista.
  await expect(dateInput).toHaveValue('03/15/2026');
  await expect(page.locator('#dateAndTimePickerInput')).toHaveValue('March 15, 2026 10:00 AM');

  await dateInput.click();
  // Los selectores de mes y año del calendario SÍ son <select> nativos.
  await page.locator('.react-datepicker__month-select').selectOption('May');
  await page.locator('.react-datepicker__year-select').selectOption('1990');

  // Cada día es una celda (gridcell) con un nombre accesible descriptivo.
  await page.getByRole('gridcell', { name: 'Choose Tuesday, May 15th, 1990' }).click();
  await expect(dateInput).toHaveValue('05/15/1990');
});
```

El nombre accesible del día (`Choose Tuesday, May 15th, 1990`) incluye el día de la semana, el mes y el año: es único en toda la cuadrícula. Si buscaras la celda por su texto (`15`), coincidiría también con días de los meses vecinos que el calendario muestra en gris.

#### Fechas nativas

Para un `<input type="date">`, el valor siempre se escribe en formato ISO (`AAAA-MM-DD`), aunque el navegador lo muestre como `24/12/2026` o `12/24/2026` según el idioma. En el rango de fechas **Date Picker 3** de `testautomationpractice.blogspot.com`:

```ts
// tests/modulo-06/native-date-range.spec.ts
import { test, expect } from '@playwright/test';

test('fechas nativas: escribir un rango en formato ISO', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  const start = page.locator('#start-date');
  const end = page.locator('#end-date');

  await start.fill('2026-12-24');
  await end.fill('2026-12-31');
  await expect(start).toHaveValue('2026-12-24');

  await start.locator('xpath=..').getByRole('button', { name: 'Submit' }).click();
  await expect(page.locator('#result')).toHaveText('You selected a range of 7 days.');
});
```

> **Caso de uso para SDET:** controla el reloj en cualquier prueba cuyo resultado dependa de la fecha: promociones con vigencia, sesiones que expiran, reportes "del mes actual", calendarios y contadores regresivos. Con `clock.install` + `clock.fastForward('30:00')` puedes probar en segundos que una sesión expira a los 30 minutos, sin esperar media hora.

### 6.6 Tablas web dinámicas: lectura, ordenamiento y paginación

**Concepto.** Una tabla HTML (`<table>`) tiene una estructura que el árbol de accesibilidad expone con roles precisos: `table`, `rowgroup` (encabezado y cuerpo), `row`, `columnheader` y `cell`. Probar una tabla casi nunca consiste en verificar una celda suelta: se trata de leer filas completas, relacionar cada valor con su columna y validar reglas sobre el conjunto (orden, totales, filtros).

#### Leer una tabla como objetos tipados

La forma más robusta de leer una tabla es **por encabezado**, no por posición fija: si alguien agrega una columna, el código sigue funcionando. Este ayudante convierte cualquier tabla en un arreglo de objetos:

```ts
// utils/table.ts
import type { Locator } from '@playwright/test';

export type TableRow = Record<string, string>;

/**
 * Lee una <table> y devuelve una fila por objeto, usando los encabezados como claves.
 * Lee todo en una sola llamada al navegador, en lugar de una llamada por celda.
 */
export async function readTable(table: Locator): Promise<TableRow[]> {
  return table.evaluate((element) => {
    const headers = Array.from(element.querySelectorAll('thead th')).map(
      (th) => th.textContent?.trim() ?? '',
    );
    return Array.from(element.querySelectorAll('tbody tr')).map((tr) => {
      const cells = Array.from(tr.querySelectorAll('td')).map((td) => td.textContent?.trim() ?? '');
      const row: Record<string, string> = {};
      headers.forEach((header, index) => {
        row[header] = cells[index] ?? '';
      });
      return row;
    });
  });
}

/** Convierte "$1,250.50" en centavos enteros (125050) para comparar sin errores de redondeo. */
export function moneyToCents(text: string): number {
  return Math.round(Number(text.replace(/[^0-9.]/g, '')) * 100);
}
```

**Bajo el capó.** `table.evaluate()` ejecuta la función **dentro del navegador** y devuelve el resultado serializado a Node.js. Leer 4 filas × 6 columnas celda por celda con `innerText()` serían 24 viajes de ida y vuelta por el protocolo; con `evaluate` es uno solo. La función que pasas a `evaluate` se serializa como texto, así que no puede usar variables del test ni imports: todo lo que necesite debe estar dentro de ella o pasarse como argumento.

> **Nota:** `evaluate` lee la tabla en un instante concreto, sin reintentos, igual que cualquier lectura. Úsalo solo **después** de una aserción web-first que garantice que la tabla terminó de cargar o de ordenarse.

#### Verificar el ordenamiento (y la carrera escondida)

La segunda tabla de `https://the-internet.herokuapp.com/tables` (`#table2`) se ordena al pulsar un encabezado. Al leer la tabla justo después del clic aparece una carrera: el componente de ordenamiento (tablesorter) actualiza la tabla **de forma asíncrona**. En la verificación de este manual, cuatro de cuatro ejecuciones leyeron la tabla todavía sin ordenar inmediatamente después del clic, y ordenada 300 ms después. La señal fiable es la clase CSS del encabezado: `headerSortDown` cuando la columna está ordenada de forma ascendente y `headerSortUp` cuando es descendente.

```ts
// tests/modulo-06/sortable-table.spec.ts
import { test, expect } from '@playwright/test';
import { moneyToCents, readTable } from '../../utils/table.ts';

test('tabla ordenable: verificar orden ascendente y descendente', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/tables');
  const table = page.locator('#table2');
  const dueHeader = table.locator('thead th').filter({ hasText: 'Due' });

  await dueHeader.click();
  // Esperamos la señal de que el ordenamiento terminó ANTES de leer.
  await expect(dueHeader).toHaveClass(/headerSortDown/);
  const ascending = (await readTable(table)).map((row) => moneyToCents(row['Due'] ?? ''));
  expect(ascending).toEqual([...ascending].sort((a, b) => a - b));

  await dueHeader.click();
  await expect(dueHeader).toHaveClass(/headerSortUp/);
  const descending = (await readTable(table)).map((row) => moneyToCents(row['Due'] ?? ''));
  expect(descending).toEqual([...ascending].sort((a, b) => b - a));
});
```

Tres decisiones de este ejemplo evitan falsos positivos:

1. **El orden esperado se calcula a partir de los datos leídos**, con `sort`, en lugar de escribir una lista fija. La prueba verifica la regla ("está ordenado"), no unos datos que pueden cambiar.
2. **Los importes se convierten a números.** Ordenados como texto, `"$100.00"` iría antes que `"$50.00"`, porque el carácter `1` va antes que el `5`.
3. **Se copia el arreglo antes de ordenarlo** (`[...ascending]`), porque `sort` modifica el arreglo original y la comparación sería siempre verdadera.

#### Filtrar con un buscador

La tabla de `https://demoqa.com/webtables` tiene un buscador que filtra las filas mientras escribes:

```ts
// tests/modulo-06/table-search.spec.ts
import { test, expect } from '@playwright/test';

test('tabla con buscador: el filtro deja solo las filas que coinciden', async ({ page }) => {
  await page.goto('https://demoqa.com/webtables');
  const bodyRows = page.getByRole('table').getByRole('rowgroup').nth(1).getByRole('row');

  await expect(bodyRows).toHaveCount(3);

  await page.getByPlaceholder('Type to search').fill('legal');
  await expect(bodyRows).toHaveCount(1);
  await expect(bodyRows.first().getByRole('cell').first()).toHaveText('Kierra');
  await expect(bodyRows.first()).toContainText('Legal');

  // Vaciar el buscador restaura todas las filas.
  await page.getByPlaceholder('Type to search').fill('');
  await expect(bodyRows).toHaveCount(3);
});
```

`getByRole('rowgroup').nth(1)` es el cuerpo de la tabla: el primer `rowgroup` (índice 0) contiene la fila de encabezados. `toHaveCount` reintenta mientras la página aplica el filtro, así que no hace falta ninguna espera.

#### Recorrer una tabla paginada

La tabla **Pagination Web Table** (`#productTable`) de `testautomationpractice.blogspot.com` muestra 5 productos por página, con enlaces `1` a `4` en la lista `#pagination`. Para buscar o validar datos de **toda** la tabla hay que recorrer todas las páginas:

```ts
// tests/modulo-06/paginated-table.spec.ts
import { test, expect } from '@playwright/test';
import { moneyToCents, readTable, type TableRow } from '../../utils/table.ts';

test('tabla paginada: leer todas las páginas y marcar un producto', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  const table = page.locator('#productTable');
  const pager = page.locator('#pagination');
  const pageLinks = pager.getByRole('link');

  const allRows: TableRow[] = [];
  const pageCount = await pageLinks.count();

  for (let index = 0; index < pageCount; index++) {
    const link = pageLinks.nth(index);
    await link.click();
    // La página activa cambia de clase: esperamos a que el cambio se aplique.
    await expect(link).toHaveClass(/active/);
    allRows.push(...(await readTable(table)));
  }

  expect(pageCount).toBe(4);
  expect(allRows).toHaveLength(20);
  // Los IDs deben ser 1..20, sin huecos ni repeticiones entre páginas.
  expect(allRows.map((row) => Number(row['ID']))).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));

  // Buscar un producto en cualquier página, ir a ella y marcar su casilla.
  const target = 'Router';
  const position = allRows.findIndex((row) => row['Name'] === target);
  expect(position, `El producto ${target} debe existir`).toBeGreaterThan(-1);

  await pageLinks.nth(Math.floor(position / 5)).click();
  const row = table.getByRole('row').filter({ hasText: target });
  await row.getByRole('checkbox').check();
  await expect(row.getByRole('checkbox')).toBeChecked();
  expect(moneyToCents(allRows[position]?.['Price'] ?? '')).toBe(2499);
});
```

> **Caso de uso para SDET:** en tablas grandes de aplicaciones reales, recorrer la paginación desde la interfaz es lento. Una estrategia corporativa habitual es obtener los datos esperados por **API** (Módulo 10) y usar la interfaz solo para verificar una muestra: la primera página, la última y la página de un registro concreto.

### Ejercicios del módulo 6

#### Ejercicio 1 (básico): casillas guiadas por datos

En `https://the-internet.herokuapp.com/checkboxes`, escribe una prueba que reciba el estado deseado de cada casilla como un arreglo de booleanos (`[true, true]`, después `[false, false]`, después `[false, true]`) y lo aplique con `setChecked`.

**Criterios de verificación:**

- Un solo bucle aplica cualquier combinación de estados, sin `if`.
- Después de cada combinación, una aserción web-first verifica cada casilla.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-06/exercise-1.spec.ts
import { test, expect } from '@playwright/test';

const SCENARIOS: boolean[][] = [
  [true, true],
  [false, false],
  [false, true],
];

test('aplicar estados de casillas desde datos', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  const boxes = page.getByRole('checkbox');

  for (const states of SCENARIOS) {
    for (const [index, checked] of states.entries()) {
      await boxes.nth(index).setChecked(checked);
    }
    for (const [index, checked] of states.entries()) {
      if (checked) {
        await expect(boxes.nth(index)).toBeChecked();
      } else {
        await expect(boxes.nth(index)).not.toBeChecked();
      }
    }
  }
});
```

El `if` de la verificación elige **qué aserción** aplicar, no decide si interactuar con la página. También podrías usar `await expect(boxes.nth(index)).toBeChecked({ checked })`, que acepta el estado esperado como opción y elimina incluso ese `if`.

</details>

#### Ejercicio 2 (básico): tres formas de elegir la misma opción

En `https://the-internet.herokuapp.com/dropdown`, selecciona **Option 2** por `value`, por `label` y por `index` (en ese orden, volviendo a **Option 1** entre cada intento). Verifica cada vez el valor con `toHaveValue` y el texto visible con `option:checked`.

**Criterios de verificación:**

- Usas el valor devuelto por `selectOption` en al menos una aserción.
- Explicas por qué el índice de **Option 2** es 2 y no 1.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-06/exercise-2.spec.ts
import { test, expect } from '@playwright/test';

test('elegir la misma opción por valor, etiqueta e índice', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');
  const dropdown = page.locator('#dropdown');
  const selected = dropdown.locator('option:checked');

  const ways = [{ value: '2' }, { label: 'Option 2' }, { index: 2 }];

  for (const way of ways) {
    await dropdown.selectOption({ value: '1' });
    await expect(dropdown).toHaveValue('1');

    const result = await dropdown.selectOption(way);
    expect(result).toEqual(['2']);
    await expect(dropdown).toHaveValue('2');
    await expect(selected).toHaveText('Option 2');
  }
});
```

El índice cuenta **todas** las opciones del `<select>` desde 0, incluida la opción guía deshabilitada `Please select an option` (índice 0). Por eso **Option 1** tiene índice 1 y **Option 2**, índice 2. Es justamente la fragilidad del índice: depende de opciones que no tienen nada que ver con el requisito.

</details>

#### Ejercicio 3 (intermedio): una función reutilizable para react-select

Escribe una función `selectReactOption(container: Locator, optionName: string)` que abra un react-select, elija la opción por su nombre accesible y espere a que la lista se cierre. Úsala en `https://demoqa.com/select-menu` para elegir `Mrs.` en **Select Title** (`#selectOne`) y `Group 2, option 1` en **Select Value** (`#withOptGroup`).

**Criterios de verificación:**

- La función acota la búsqueda de la opción al contenedor recibido.
- Verificas el valor mostrado con el elemento `singleValue`, no con el texto completo del contenedor.
- La función espera a que el `listbox` desaparezca antes de terminar.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-06/exercise-3.spec.ts
import { test, expect, type Locator } from '@playwright/test';

async function selectReactOption(container: Locator, optionName: string): Promise<void> {
  await container.click();
  await container.getByRole('option', { name: optionName, exact: true }).click();
  // En la selección simple, la lista se cierra al elegir: esperamos a que desaparezca.
  await expect(container.getByRole('listbox')).toBeHidden();
}

test('react-select con una función reutilizable', async ({ page }) => {
  await page.goto('https://demoqa.com/select-menu');
  const title = page.locator('#selectOne');
  const value = page.locator('#withOptGroup');

  await selectReactOption(title, 'Mrs.');
  await expect(title.locator('[class*="singleValue"]')).toHaveText('Mrs.');

  await selectReactOption(value, 'Group 2, option 1');
  await expect(value.locator('[class*="singleValue"]')).toHaveText('Group 2, option 1');
});
```

`exact: true` es importante en `Mrs.`: sin él, el nombre `Mr.` también coincidiría parcialmente con otras opciones en componentes con nombres parecidos. Esperar a que el `listbox` desaparezca evita que el siguiente paso interactúe con la página mientras la lista sigue cerrándose.

</details>

#### Ejercicio 4 (intermedio): fecha relativa con el reloj controlado

Con el reloj fijado en el **31 de enero de 2027 a las 09:00**, abre el calendario **Date Picker 1** de `https://testautomationpractice.blogspot.com/` y elige el **último día del mes siguiente** navegando con **Next**. Verifica el valor del campo.

**Criterios de verificación:**

- El valor esperado se calcula en el test a partir de la fecha del reloj, no se escribe a mano.
- La prueba da el mismo resultado sin importar el día real en que se ejecuta.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-06/exercise-4.spec.ts
import { test, expect } from '@playwright/test';

const NOW = new Date('2027-01-31T09:00:00');

test('elegir el último día del mes siguiente', async ({ page }) => {
  await page.clock.install({ time: NOW });
  await page.goto('https://testautomationpractice.blogspot.com/');

  // Día 0 del mes subsiguiente = último día del mes siguiente.
  const target = new Date(NOW.getFullYear(), NOW.getMonth() + 2, 0);
  const lastDay = String(target.getDate());
  const expected = `${String(target.getMonth() + 1).padStart(2, '0')}/${lastDay}/${target.getFullYear()}`;

  await page.locator('#datepicker').click();
  const calendar = page.locator('#ui-datepicker-div');
  await expect(calendar.locator('.ui-datepicker-title')).toHaveText('January 2027');
  await calendar.getByTitle('Next').click();
  await expect(calendar.locator('.ui-datepicker-title')).toHaveText('February 2027');

  await calendar.getByRole('link', { name: lastDay, exact: true }).click();
  await expect(page.locator('#datepicker')).toHaveValue(expected);
  expect(expected).toBe('02/28/2027');
});
```

`new Date(año, mes + 2, 0)` es un truco clásico: el día 0 de un mes es el último día del mes anterior. Con el 31 de enero como punto de partida, el resultado es el 28 de febrero de 2027 (2027 no es bisiesto). Elegir el 31 de enero no es casual: es la fecha que rompe los cálculos ingenuos de "mismo día del mes siguiente".

</details>

#### Ejercicio 5 (reto): auditoría completa de una tabla paginada

En la tabla **Pagination Web Table** de `https://testautomationpractice.blogspot.com/`, escribe una prueba que:

1. Recorra todas las páginas y construya un arreglo tipado `{ id: number; name: string; priceCents: number }[]`.
2. Verifique que hay 20 productos y que los IDs son consecutivos.
3. Calcule el total de precios en centavos y verifique que es `29580`.
4. Encuentre el producto más caro, navegue a su página y marque su casilla.

**Criterios de verificación:**

- Esperas el cambio de página con una aserción web-first antes de leer cada página.
- Los precios se suman como enteros (centavos), nunca como decimales.
- La página del producto más caro se calcula a partir de su posición, no se escribe a mano.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-06/exercise-5.spec.ts
import { test, expect } from '@playwright/test';
import { moneyToCents, readTable } from '../../utils/table.ts';

type Product = { id: number; name: string; priceCents: number };

test('auditar todos los productos de la tabla paginada', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  const table = page.locator('#productTable');
  const pageLinks = page.locator('#pagination').getByRole('link');
  const pageSize = 5;

  const products: Product[] = [];
  for (let index = 0; index < (await pageLinks.count()); index++) {
    await pageLinks.nth(index).click();
    await expect(pageLinks.nth(index)).toHaveClass(/active/);
    for (const row of await readTable(table)) {
      products.push({
        id: Number(row['ID']),
        name: row['Name'] ?? '',
        priceCents: moneyToCents(row['Price'] ?? ''),
      });
    }
  }

  expect(products).toHaveLength(20);
  expect(products.map((product) => product.id)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));

  const totalCents = products.reduce((sum, product) => sum + product.priceCents, 0);
  expect(totalCents).toBe(29580);

  const mostExpensive = products.reduce((max, product) => (product.priceCents > max.priceCents ? product : max));
  expect(mostExpensive.name).toBe('Portable Charger');

  const position = products.indexOf(mostExpensive);
  await pageLinks.nth(Math.floor(position / pageSize)).click();
  const row = table.getByRole('row').filter({ hasText: mostExpensive.name });
  await row.getByRole('checkbox').check();
  await expect(row.getByRole('checkbox')).toBeChecked();
});
```

El producto más caro es **Portable Charger** ($30.99, ID 13), en la posición 12 del arreglo (base 0), es decir, en la página 3 (`Math.floor(12 / 5) = 2`, el tercer enlace). Sumar en centavos garantiza un total exacto: con decimales, una suma de 20 precios puede acumular errores de punto flotante (`0.1 + 0.2 !== 0.3`).

</details>

---

## Módulo 7: Gestos avanzados, ventanas, frames y manipulación con JavaScript

Los módulos anteriores te enseñaron a localizar elementos y a esperar a que estén listos. Este módulo cubre todo lo que un usuario hace **además** de un clic simple: pasar el mouse por encima de un menú, arrastrar un elemento, usar atajos de teclado, trabajar con una página que vive dentro de otra (un iframe), atender una pestaña nueva o una alerta del sistema, y ejecutar JavaScript directamente dentro del navegador cuando la interfaz no basta.

> **Nota:** Todos los ejemplos de este módulo se ejecutaron contra los sitios públicos de práctica con Playwright 1.65.1 y pasan. Si un sitio cambia su HTML en el futuro, el principio sigue siendo el mismo; solo cambia el localizador.

### 7.1 Cómo llega un gesto al navegador

**Concepto.** Cuando escribes `await locator.click()`, Playwright no "simula" un clic con JavaScript. Le pide al **navegador** que genere un clic real, igual que si viniera del mouse físico. Para la página, ese clic es indistinguible del de una persona.

**Bajo el capó.** Cada acción de entrada pasa por tres etapas:

1. **Comprobaciones de accionabilidad (actionability).** Antes de tocar nada, Playwright espera a que el elemento esté adjunto al DOM, visible, estable (sin animarse), habilitado y que reciba eventos (que no haya otro elemento encima). El Módulo 5 explica estas comprobaciones en detalle.
2. **Desplazamiento y cálculo de coordenadas.** Playwright hace scroll hasta el elemento y calcula el punto central de su caja visible.
3. **Envío del evento nativo.** En Chromium, el servidor de Playwright usa el dominio `Input` del Chrome DevTools Protocol (`Input.dispatchMouseEvent`, `Input.dispatchKeyEvent`); en Firefox y WebKit usa sus protocolos internos equivalentes. El navegador procesa el evento como si viniera del sistema operativo, así que el evento tiene `isTrusted === true`.

La diferencia con `element.dispatchEvent(new MouseEvent('click'))` (lo que harías con JavaScript puro) es enorme: un evento creado por JavaScript tiene `isTrusted === false`, no mueve el foco, no activa el `:hover` de CSS y muchas aplicaciones lo ignoran por seguridad.

> **Caso de uso para SDET:** Si un test "hace clic" con JavaScript y la prueba pasa, pero un usuario real no puede hacer clic porque un banner tapa el botón, el test está mintiendo. Los gestos nativos de Playwright fallan exactamente donde fallaría el usuario, y eso es lo que quieres detectar.

### 7.2 El mouse

#### Hover y menús que aparecen al pasar el puntero

**Concepto.** `hover()` mueve el puntero al centro del elemento. Muchas interfaces muestran información o submenús solo mientras el puntero está encima (la pseudoclase `:hover` de CSS o los eventos `mouseenter`/`mouseover`).

```ts
// tests/modulo-07/hover-menus.spec.ts
import { test, expect } from '@playwright/test';

test('hover revela la información oculta de cada avatar', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/hovers');

  const secondAvatar = page.locator('.figure').nth(1);
  const caption = secondAvatar.locator('.figcaption');

  // Antes del hover, la leyenda existe en el DOM pero está oculta por CSS
  await expect(caption).toBeHidden();

  await secondAvatar.hover();

  await expect(caption).toBeVisible();
  await expect(caption.getByRole('heading')).toHaveText('name: user2');
});

test('menú multinivel: cada hover abre el siguiente nivel', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/jqueryui/menu');

  await page.getByRole('menuitem', { name: 'Enabled' }).hover();
  await page.getByRole('menuitem', { name: 'Downloads' }).hover();

  await expect(page.getByRole('menuitem', { name: 'PDF' })).toBeVisible();
  await expect(page.getByRole('menuitem', { name: 'CSV' })).toBeVisible();
});
```

- `toBeHidden()` antes del hover demuestra que la leyenda **existe** en el DOM, pero CSS la oculta (`display: none`). Un localizador puede encontrar elementos invisibles; lo que importa es lo que ve el usuario.
- En el menú, cada `hover()` mueve el puntero desde la posición anterior. Como Playwright mueve el puntero en línea recta, el recorrido pasa por encima de "Enabled" hasta llegar a "Downloads", exactamente como lo haría una persona.

**Opciones de `click()` que debes conocer:**

| Opción | Valor por defecto | Para qué sirve |
|---|---|---|
| `button` | `'left'` | `'right'` para el clic derecho (menús contextuales), `'middle'` para el central |
| `clickCount` | `1` | `2` equivale a un doble clic (mejor usa `dblclick()`, más legible) |
| `modifiers` | ninguno | Teclas presionadas durante el clic: `['Shift']`, `['ControlOrMeta']`, `['Alt']` |
| `position` | centro del elemento | Punto exacto relativo a la esquina superior izquierda del elemento: `{ x: 5, y: 5 }` |
| `delay` | `0` | Milisegundos entre `mousedown` y `mouseup` |
| `force` | `false` | Omite las comprobaciones de accionabilidad. Úsalo solo si sabes por qué falla |
| `trial` | `false` | Ejecuta las comprobaciones **sin** hacer clic: útil para depurar "¿por qué no puedo hacer clic aquí?" |

#### La API de bajo nivel: `page.mouse`

**Concepto.** `page.mouse` controla el puntero con coordenadas, sin pensar en elementos. Es la herramienta para gestos que ninguna acción de alto nivel cubre: arrastres con trayectoria, dibujo en un `<canvas>`, sliders personalizados o desplazamiento con la rueda.

**Bajo el capó.** Las coordenadas son **píxeles CSS relativos al viewport** (la parte visible de la página), con el origen en la esquina superior izquierda. `locator.boundingBox()` devuelve `{ x, y, width, height }` en ese mismo sistema, o `null` si el elemento no está visible. La opción `steps` de `mouse.move()` divide el recorrido en varios eventos `mousemove` intermedios: muchas librerías de arrastre necesitan esos eventos intermedios para reconocer el gesto.

```ts
// tests/modulo-07/mouse-low-level.spec.ts
import { test, expect } from '@playwright/test';

test('arrastrar un slider con mouse.move, mouse.down y mouse.up', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/horizontal_slider');

  const slider = page.locator('input[type="range"]');
  const box = await slider.boundingBox();
  if (box === null) throw new Error('El slider no está visible');

  const centerY = box.y + box.height / 2;

  // 1. Colocar el puntero sobre el extremo izquierdo y presionar el botón
  await page.mouse.move(box.x + 2, centerY);
  await page.mouse.down();
  // 2. Moverlo hasta el extremo derecho en 10 pasos intermedios
  await page.mouse.move(box.x + box.width - 2, centerY, { steps: 10 });
  // 3. Soltar
  await page.mouse.up();

  await expect(page.locator('#range')).toHaveText('5');
});

test('la rueda del mouse dispara la carga de más contenido', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/infinite_scroll');

  const paragraphs = page.locator('.jscroll-added');
  await expect(paragraphs.first()).toBeVisible();
  const before = await paragraphs.count();

  // La rueda necesita que el puntero esté sobre la zona que se desplaza
  await page.mouse.move(200, 300);
  for (let i = 0; i < 3; i++) {
    await page.mouse.wheel(0, 2_000);
    await page.waitForTimeout(500);
  }

  await expect
    .poll(async () => paragraphs.count(), { message: 'deberían cargarse más párrafos' })
    .toBeGreaterThan(before);
});
```

| Método | Qué hace |
|---|---|
| `mouse.move(x, y, { steps })` | Mueve el puntero hasta `(x, y)` en `steps` eventos (por defecto 1) |
| `mouse.down({ button })` / `mouse.up({ button })` | Presiona / suelta un botón en la posición actual |
| `mouse.click(x, y)` / `mouse.dblclick(x, y)` | Atajo de `move` + `down` + `up` en coordenadas |
| `mouse.wheel(deltaX, deltaY)` | Gira la rueda: `deltaY` positivo baja la página |

> **Nota:** El ejemplo de la rueda usa `expect.poll`, que repite la función hasta que la aserción se cumple (Módulo 5). La carga de contenido nuevo depende de la red, así que contar los párrafos una sola vez justo después del scroll sería una prueba inestable (flaky test).

> **Caso de uso para SDET:** Las coordenadas son frágiles: cambian con el tamaño de la ventana, el zoom o el diseño responsivo. Calcula siempre las coordenadas a partir de `boundingBox()` de un elemento, nunca las escribas a mano.

### 7.3 El teclado

**Concepto.** Hay cuatro formas de escribir, y no son intercambiables:

| Método | Cómo escribe | Eventos que recibe la página | Cuándo usarlo |
|---|---|---|---|
| `locator.fill(texto)` | Inserta el valor de golpe | `input` y `change`, **ningún** `keydown`/`keyup` | El 95 % de los formularios |
| `locator.pressSequentially(texto, { delay })` | Tecla por tecla | `keydown`, `keypress`, `input`, `keyup` por cada carácter | Campos con autocompletado, máscaras o validación por tecla |
| `locator.press(tecla)` | Una tecla o combinación | Los eventos de esa tecla | `Enter`, `Escape`, `Tab`, flechas, atajos |
| `page.keyboard.*` | Sobre el elemento con el foco | Control total: `down`, `up`, `press`, `type`, `insertText` | Gestos de teclado sin un elemento concreto |

> **Nota:** `locator.type()` está obsoleto desde Playwright 1.38. Su reemplazo es `pressSequentially()`.

```ts
// tests/modulo-07/keyboard.spec.ts
import { test, expect } from '@playwright/test';

test('press envía una tecla y la página la reconoce', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/key_presses');

  const input = page.locator('#target');
  await input.press('Shift');
  await expect(page.locator('#result')).toHaveText('You entered: SHIFT');

  await input.press('Escape');
  await expect(page.locator('#result')).toHaveText('You entered: ESCAPE');
});

test('fill frente a pressSequentially: cuántos eventos recibe la página', async ({ page }) => {
  await page.goto('https://www.selenium.dev/selenium/web/web-form.html');

  const textInput = page.getByLabel('Text input');

  // Contar en el navegador cuántos eventos "keydown" llegan al campo
  await textInput.evaluate((el) => {
    (window as unknown as { keydowns: number }).keydowns = 0;
    el.addEventListener('keydown', () => {
      (window as unknown as { keydowns: number }).keydowns++;
    });
  });

  await textInput.fill('Playwright');
  const afterFill = await page.evaluate(() => (window as unknown as { keydowns: number }).keydowns);

  await textInput.clear();
  await textInput.pressSequentially('Playwright', { delay: 20 });
  const afterSequential = await page.evaluate(
    () => (window as unknown as { keydowns: number }).keydowns,
  );

  expect(afterFill).toBe(0); // fill inserta el valor sin teclear
  // 10 caracteres + 1 Shift: la "P" mayúscula se teclea como Shift + p
  expect(afterSequential).toBe(11);
  await expect(textInput).toHaveValue('Playwright');
});

test('atajos con modificadores: seleccionar todo y borrar', async ({ page }) => {
  await page.goto('https://www.selenium.dev/selenium/web/web-form.html');

  const textarea = page.locator('textarea[name="my-textarea"]');
  await textarea.fill('texto que se va a borrar');

  // ControlOrMeta = Cmd en macOS y Ctrl en Windows/Linux
  await textarea.press('ControlOrMeta+A');
  await textarea.press('Backspace');

  await expect(textarea).toHaveValue('');
});

test('flechas del teclado sobre un slider con foco', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/horizontal_slider');

  const slider = page.locator('input[type="range"]');
  await slider.focus();
  for (let i = 0; i < 3; i++) {
    await page.keyboard.press('ArrowRight');
  }

  await expect(page.locator('#range')).toHaveText('1.5');
});
```

**Bajo el capó.** El segundo test cuenta los `keydown` dentro del navegador y demuestra la diferencia:

- `fill` produjo **0** pulsaciones: escribe el valor directamente.
- `pressSequentially('Playwright')` produjo **11**, no 10. La `P` mayúscula se teclea como `Shift` + `p`, igual que en un teclado físico, así que hay una pulsación extra de `Shift`.

**Nombres de teclas.** Playwright usa los nombres estándar de `KeyboardEvent.key`: `Enter`, `Tab`, `Escape`, `Backspace`, `Delete`, `ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Home`, `End`, `PageUp`, `PageDown`, `F1`–`F12`, y cualquier carácter (`a`, `A`, `$`). Las combinaciones se escriben con `+`: `Shift+Tab`, `Alt+ArrowLeft`.

**`ControlOrMeta`** es un modificador especial de Playwright: equivale a `Meta` (Cmd) en macOS y a `Control` en Windows y Linux. Con él, el mismo test de "seleccionar todo" funciona en la laptop del desarrollador (macOS) y en el servidor de CI (Linux).

> **Caso de uso para SDET:** Un buscador con autocompletado que escucha `keyup` no mostrará sugerencias si el test usa `fill`. Si el test "no encuentra" la lista de sugerencias, la causa casi siempre es esa: cambia a `pressSequentially`.

### 7.4 Arrastrar y soltar (drag and drop)

**Concepto.** Hay dos familias de arrastre en la web, y Playwright cubre las dos con el mismo método, `locator.dragTo(destino)`:

- **HTML5 drag and drop nativo:** el elemento tiene `draggable="true"` y la página escucha `dragstart`, `dragover`, `drop`. El navegador gestiona un objeto `DataTransfer` con los datos arrastrados.
- **Arrastre con eventos de mouse:** librerías como jQuery UI, React DnD con su backend de mouse o SortableJS escuchan `mousedown`, `mousemove` y `mouseup` y mueven el elemento ellas mismas.

**Bajo el capó.** `dragTo()` ejecuta las comprobaciones de accionabilidad sobre el origen y el destino, mueve el puntero al centro del origen, presiona el botón, se mueve al centro del destino y suelta. Durante ese recorrido, el navegador genera tanto los eventos de mouse como los eventos de arrastre HTML5 nativos, por eso la misma llamada sirve para ambas familias.

```ts
// tests/modulo-07/drag-and-drop.spec.ts
import { test, expect } from '@playwright/test';

test('HTML5 drag and drop con dragTo', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/drag_and_drop');

  const columnA = page.locator('#column-a');
  const columnB = page.locator('#column-b');

  await columnA.dragTo(columnB);

  // La página intercambia el contenido de las columnas
  await expect(columnA.locator('header')).toHaveText('B');
  await expect(columnB.locator('header')).toHaveText('A');
});

test('jQuery UI droppable con dragTo', async ({ page }) => {
  await page.goto('https://demoqa.com/droppable');

  const container = page.locator('#simpleDropContainer');
  const source = container.locator('#draggable');
  const target = container.locator('#droppable');

  // jQuery UI convierte el elemento en arrastrable DESPUÉS de que React lo pinta
  await expect(source).toHaveClass(/ui-draggable/);

  await source.dragTo(target);

  await expect(target).toHaveText('Dropped!');
});

test('la misma operación con la secuencia manual del mouse', async ({ page }) => {
  await page.goto('https://demoqa.com/droppable');

  const container = page.locator('#simpleDropContainer');
  const source = container.locator('#draggable');
  const target = container.locator('#droppable');

  // jQuery UI convierte el elemento en arrastrable DESPUÉS de que React lo pinta
  await expect(source).toHaveClass(/ui-draggable/);

  await source.hover();
  await page.mouse.down();
  await target.hover();
  await page.mouse.up();

  await expect(target).toHaveText('Dropped!');
});
```

**Una prueba inestable real.** La primera versión de los dos tests de demoqa no tenía la espera de `toHaveClass(/ui-draggable/)` y fallaba de forma intermitente. Así se veía:

```ts
// tests/modulo-07/drag-and-drop-flaky.spec.ts
import { test, expect } from '@playwright/test';

// test.fixme: el test queda documentado pero Playwright no lo ejecuta
test.fixme('versión inestable: arrastra antes de que el widget exista', async ({ page }) => {
  await page.goto('https://demoqa.com/droppable');

  const container = page.locator('#simpleDropContainer');
  // Sin esperar a que jQuery UI inicialice el elemento
  await container.locator('#draggable').dragTo(container.locator('#droppable'));

  // Falla de forma intermitente: el arrastre ocurrió, pero nadie lo escuchaba
  await expect(container.locator('#droppable')).toHaveText('Dropped!');
});
```

`test.fixme` deja el test en el archivo como documentación, pero Playwright no lo ejecuta y lo marca como omitido en el reporte.

La causa: demoqa pinta el elemento con React, y **después** jQuery UI lo convierte en arrastrable y le agrega la clase `ui-draggable`. Si el arrastre ocurre en ese hueco, el gesto llega a un elemento que todavía no escucha eventos de arrastre, y el destino sigue diciendo `Drop Here`. Las comprobaciones de accionabilidad no lo detectan: el elemento es visible, estable y recibe eventos. Solo la aplicación sabe cuándo está lista, así que el test espera la señal de la aplicación (`toHaveClass(/ui-draggable/)`).

> **Caso de uso para SDET:** Cuando un gesto "no hace nada" de forma intermitente, pregúntate qué inicializa el comportamiento y espera esa señal: una clase, un atributo, un indicador de carga que desaparece. Nunca resuelvas esto con `waitForTimeout`.

### 7.5 Frames e iframes

**Concepto.** Un `<iframe>` (o un `<frame>` dentro de un `<frameset>`) es una página web completa dentro de otra: tiene su propio documento, sus propios scripts y su propio DOM. Un localizador de la página principal **no puede ver** lo que hay dentro de un iframe; hay que entrar explícitamente.

**Bajo el capó.** El navegador mantiene un **árbol de frames**: el frame principal (la pestaña) y, colgando de él, cada iframe. Si el iframe viene de otro origen (otro dominio), Chromium lo ejecuta incluso en **otro proceso** (Out-Of-Process iframe, OOPIF), por seguridad. Playwright mantiene una conexión con cada frame, sin importar en qué proceso viva, y te ofrece dos maneras de trabajar con ellos:

| | `FrameLocator` | `Frame` |
|---|---|---|
| Cómo se obtiene | `page.frameLocator(selector)` o `locator.contentFrame()` | `page.frame({ name })`, `page.frames()`, `page.mainFrame()` |
| Qué es | Una **receta** para encontrar el iframe cuando se necesite | El frame **concreto** que existe en este momento |
| Espera automática | Sí: espera a que el iframe exista y cargue | No: si el frame no existe, devuelve `null` |
| Recomendado para | Interactuar y hacer aserciones (casi siempre) | Recorrer el árbol, leer nombres y URLs, `evaluate` por frame |

```ts
// tests/modulo-07/frames.spec.ts
import { test, expect } from '@playwright/test';

test('frames anidados con frameLocator encadenado', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/nested_frames');

  const topFrame = page.frameLocator('frame[name="frame-top"]');

  await expect(topFrame.frameLocator('frame[name="frame-left"]').locator('body')).toHaveText('LEFT');
  await expect(topFrame.frameLocator('frame[name="frame-middle"]').locator('#content')).toHaveText(
    'MIDDLE',
  );
  await expect(page.frameLocator('frame[name="frame-bottom"]').locator('body')).toHaveText(
    'BOTTOM',
  );
});

test('contentFrame convierte el localizador del <iframe> en un FrameLocator', async ({ page }) => {
  await page.goto('https://demoqa.com/frames');

  const frame = page.locator('#frame1').contentFrame();

  await expect(frame.locator('#sampleHeading')).toHaveText('This is a sample page');
});

test('el objeto Frame: acceso por nombre y recorrido del árbol', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/nested_frames');

  const middle = page.frame({ name: 'frame-middle' });
  if (middle === null) throw new Error('No se encontró el frame "frame-middle"');

  await expect(middle.locator('#content')).toHaveText('MIDDLE');
  expect(middle.parentFrame()?.name()).toBe('frame-top');

  // page.frames() devuelve TODOS los frames, incluido el principal
  const names = page.frames().map((frame) => frame.name());
  expect(names).toEqual(
    expect.arrayContaining(['frame-top', 'frame-left', 'frame-middle', 'frame-right', 'frame-bottom']),
  );
});
```

- `frameLocator()` se puede encadenar: `topFrame.frameLocator(...)` entra a un frame dentro de otro.
- `locator('#frame1').contentFrame()` es la forma moderna de pasar de "el elemento `<iframe>`" a "lo que hay dentro". Es útil cuando ya tienes un localizador del iframe, por ejemplo obtenido con `getByTitle`.
- `page.frames()` incluye el frame principal y los frames intermedios (`frame-top` es un `<frameset>` que contiene a los otros tres).

> **Caso de uso para SDET:** Pasarelas de pago, editores de texto enriquecido, captchas, mapas y widgets de chat suelen vivir en iframes de otro dominio. Si un localizador "no encuentra" un elemento que ves en pantalla, revisa en las herramientas de desarrollo si está dentro de un `<iframe>`.

### 7.6 Pestañas y ventanas nuevas

**Concepto.** Un enlace con `target="_blank"` o un `window.open()` abren una página nueva. En Playwright, cada pestaña o ventana es un objeto `Page` dentro del mismo `BrowserContext`.

**Bajo el capó.** La página nueva se crea de forma asíncrona: el clic termina, y en algún momento posterior el navegador avisa de que hay una página nueva. Por eso el patrón obligatorio es **empezar a esperar el evento antes de la acción** que lo provoca. Si haces el clic primero y luego llamas a `waitForEvent`, la página puede haber aparecido entre ambas líneas, y te quedarías esperando un evento que ya pasó.

```ts
// tests/modulo-07/popups.spec.ts
import { test, expect } from '@playwright/test';

test('una pestaña nueva con page.waitForEvent("popup")', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  // Empezar a esperar ANTES del clic que abre la pestaña
  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Click Here' }).click();
  const popup = await popupPromise;

  await popup.waitForLoadState();
  await expect(popup).toHaveTitle('New Window');
  await expect(popup.getByRole('heading')).toHaveText('New Window');

  // La página original sigue disponible
  await expect(page.getByRole('heading')).toHaveText('Opening a new window');

  await popup.close();
});

test('cualquier página nueva del contexto con context.waitForEvent("page")', async ({
  page,
  context,
}) => {
  await page.goto('https://demoqa.com/browser-windows');

  const pagePromise = context.waitForEvent('page');
  await page.locator('#windowButton').click();
  const newWindow = await pagePromise;

  await expect(newWindow.locator('#sampleHeading')).toHaveText('This is a sample page');
  expect(context.pages()).toHaveLength(2);
});
```

| Evento | Se dispara cuando… |
|---|---|
| `page.on('popup')` / `page.waitForEvent('popup')` | **Esta** página abre otra (con `window.open` o `target="_blank"`) |
| `context.on('page')` / `context.waitForEvent('page')` | **Cualquier** página nueva aparece en el contexto, la abra quien la abra |

> **Nota:** `popup.waitForLoadState()` espera al evento `load` de la página nueva. `toHaveTitle` y los localizadores ya esperan por sí solos, así que en la mayoría de los casos no es imprescindible, pero deja explícito que la pestaña terminó de cargar.

### 7.7 Diálogos nativos: `alert`, `confirm` y `prompt`

**Concepto.** `alert()`, `confirm()` y `prompt()` abren diálogos del propio navegador, no elementos HTML: no existen en el DOM y ningún localizador los encuentra. Además, **bloquean** el hilo de JavaScript de la página hasta que alguien los cierra.

**Bajo el capó.** Cuando la página abre un diálogo, el navegador lo notifica a Playwright y Playwright emite el evento `dialog`:

- **Si no hay ningún manejador**, Playwright descarta el diálogo automáticamente (`dismiss`): `confirm()` devuelve `false` y `prompt()` devuelve `null`.
- **Si hay un manejador**, tu código **debe** llamar a `dialog.accept()` o `dialog.dismiss()`. Si registras un manejador y no lo cierras, la página queda bloqueada y la acción que abrió el diálogo nunca termina: el test acaba por tiempo de espera.

```ts
// tests/modulo-07/dialogs.spec.ts
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
});

test('sin manejador, Playwright descarta los diálogos', async ({ page }) => {
  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
  await expect(page.locator('#result')).toHaveText('You clicked: Cancel');

  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
  await expect(page.locator('#result')).toHaveText('You entered: null');
});

test('aceptar un confirm y leer su mensaje', async ({ page }) => {
  page.once('dialog', async (dialog) => {
    expect(dialog.type()).toBe('confirm');
    expect(dialog.message()).toBe('I am a JS Confirm');
    await dialog.accept();
  });

  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
  await expect(page.locator('#result')).toHaveText('You clicked: Ok');
});

test('responder un prompt con texto', async ({ page }) => {
  page.once('dialog', (dialog) => dialog.accept('Playwright'));

  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
  await expect(page.locator('#result')).toHaveText('You entered: Playwright');
});

test('esperar el diálogo como un evento con waitForEvent', async ({ page }) => {
  const dialogPromise = page.waitForEvent('dialog');
  const clickPromise = page.getByRole('button', { name: 'Click for JS Alert' }).click();

  const dialog = await dialogPromise;
  expect(dialog.message()).toBe('I am a JS Alert');
  await dialog.accept();
  await clickPromise;

  await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
});
```

- `page.once` registra un manejador que se ejecuta una sola vez; `page.on` lo mantiene para todos los diálogos siguientes.
- En el último test, el clic **no** se espera antes del diálogo: `click()` no termina mientras la alerta bloquea la página. Por eso se guarda la promesa del clic, se atiende el diálogo y después se espera el clic.

| Método de `Dialog` | Devuelve |
|---|---|
| `type()` | `'alert'`, `'confirm'`, `'prompt'` o `'beforeunload'` |
| `message()` | El texto del diálogo |
| `defaultValue()` | El valor inicial de un `prompt` |
| `accept(texto?)` | Acepta; en un `prompt`, `texto` es la respuesta |
| `dismiss()` | Cancela |

> **Caso de uso para SDET:** Un `confirm("¿Eliminar el pedido?")` sin manejador se **cancela** en silencio. Un test que hace clic en "Eliminar" y luego comprueba que el pedido desapareció fallará, y el mensaje no dirá nada del diálogo. Cuando una acción destructiva "no hace nada", busca un `confirm`.

### 7.8 Ejecutar JavaScript en el navegador

**Concepto.** Tu test y la página viven en **dos mundos separados**: el test corre en Node.js en tu máquina, y la página corre en el motor de JavaScript del navegador, en otro proceso. `page.evaluate()` envía una función al navegador, la ejecuta allí y te devuelve el resultado.

**Bajo el capó.** Playwright no envía la función como un objeto vivo: la convierte en **texto** (su código fuente), la manda por el protocolo y el navegador la vuelve a construir. Esto tiene dos consecuencias:

1. **La función no puede usar variables de tu test.** Del lado del navegador no existen. Todo lo que necesite debe viajar como **argumento** (el segundo parámetro de `evaluate`).
2. **Los argumentos y el resultado se serializan**, es decir, se convierten a un formato que puede viajar entre procesos. Solo sobreviven algunos tipos.

```ts
// tests/modulo-07/evaluate.spec.ts
import { test, expect } from '@playwright/test';

test('evaluate: argumentos tipados y valor de retorno tipado', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  // El genérico <R> documenta lo que devuelve la función del navegador
  const info = await page.evaluate(
    ({ selector }) => {
      const input = document.querySelector<HTMLInputElement>(selector);
      return {
        placeholder: input?.placeholder ?? null,
        width: window.innerWidth,
        title: document.title,
      };
    },
    { selector: '#user-name' }, // segundo parámetro: el argumento serializado
  );

  expect(info.placeholder).toBe('Username');
  expect(info.title).toBe('Swag Labs');
  expect(info.width).toBeGreaterThan(0);
});

test('qué tipos sobreviven al viaje entre Node.js y el navegador', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  const result = await page.evaluate(() => ({
    date: new Date('2026-11-28T10:00:00Z'),
    regex: /swag/i,
    map: new Map([['a', 1]]),
    set: new Set([1, 2]),
    nan: NaN,
    infinity: Infinity,
    bigint: 10n,
    undef: undefined,
    fn: () => 42,
  }));

  console.log(result);
  expect(result.date).toBeInstanceOf(Date);
  expect(result.regex).toBeInstanceOf(RegExp);
  expect(result.nan).toBeNaN();
  // TypeScript dice que son Map y Set, pero llegan como objetos vacíos
  expect(result.map).toEqual({});
  expect(result.set).toEqual({});
  expect(result.fn).toBeUndefined();
});

test('un valor que no se puede serializar: el elemento del DOM', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  const node = await page.evaluate(() => document.body);
  console.log('document.body llega a Node.js como:', node);
});

test('evaluateHandle conserva una referencia viva al objeto del navegador', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  const windowHandle = await page.evaluateHandle(() => window);
  const title = await windowHandle.evaluate((win) => win.document.title);
  expect(title).toBe('Swag Labs');

  // Un handle mantiene vivo el objeto en el navegador hasta que lo liberas
  await windowHandle.dispose();
});

test('addInitScript corre antes que cualquier script de la página', async ({ page }) => {
  await page.addInitScript(() => {
    // Congelar Math.random para que la página sea determinista
    Math.random = () => 0.42;
    window.localStorage.setItem('feature-flag', 'enabled');
  });

  await page.goto('https://www.saucedemo.com');

  const values = await page.evaluate(() => ({
    random: Math.random(),
    flag: window.localStorage.getItem('feature-flag'),
  }));
  expect(values).toEqual({ random: 0.42, flag: 'enabled' });
});

test('exposeFunction permite que la página llame a código de Node.js', async ({ page }) => {
  const received: string[] = [];

  await page.exposeFunction('reportToNode', (message: string) => {
    received.push(message);
    return message.toUpperCase();
  });

  await page.goto('https://www.saucedemo.com');

  const echo = await page.evaluate(async () => {
    const report = (window as unknown as { reportToNode: (m: string) => Promise<string> })
      .reportToNode;
    return report('hola desde el navegador');
  });

  expect(echo).toBe('HOLA DESDE EL NAVEGADOR');
  expect(received).toEqual(['hola desde el navegador']);
});
```

Salida real del segundo y el tercer test:

```bash
{
  date: 2026-11-28T10:00:00.000Z,
  regex: /swag/i,
  map: {},
  set: {},
  nan: NaN,
  infinity: Infinity,
  bigint: 10n,
  undef: undefined,
  fn: undefined
}
document.body llega a Node.js como: ref: <Node>
```

| Tipo | ¿Sobrevive al viaje? |
|---|---|
| `string`, `number`, `boolean`, `null`, `undefined` | Sí |
| `NaN`, `Infinity`, `-0`, `bigint` | Sí |
| Objetos y arreglos simples | Sí, recursivamente |
| `Date`, `RegExp` | Sí |
| `Map`, `Set` | **No**: llegan como `{}` vacío |
| Funciones | **No**: llegan como `undefined` |
| Elementos del DOM | **No**: llegan como una referencia opaca (`ref: <Node>`), inútil en Node.js |

> **Nota:** TypeScript no conoce estas reglas. En el segundo test, el tipo de `result.map` es `Map<string, number>`, pero el valor real es `{}`. Devuelve siempre datos simples desde `evaluate` (convierte un `Map` con `Object.fromEntries` o `[...map]` dentro del navegador).

**El error más común.** Usar una variable del test dentro de la función:

```ts
// tests/modulo-07/evaluate-closure-error.spec.ts
import { test, expect } from '@playwright/test';

test('la función no ve las variables del test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  const selector = '#user-name';

  // ❌ selector no existe dentro del navegador
  await expect(page.evaluate(() => document.querySelector(selector) !== null)).rejects.toThrow(
    'selector is not defined',
  );

  // ✅ Pasarlo como argumento
  const exists = await page.evaluate((sel) => document.querySelector(sel) !== null, selector);
  expect(exists).toBe(true);
});
```

El mensaje real es `page.evaluate: ReferenceError: selector is not defined`: el error ocurre **en el navegador**, y Playwright lo trae de vuelta.

**Las cuatro herramientas:**

| Método | Qué hace | Caso de uso |
|---|---|---|
| `page.evaluate(fn, arg)` | Ejecuta `fn` y devuelve el resultado serializado | Leer estado de la página: `localStorage`, variables globales, medidas |
| `page.evaluateHandle(fn, arg)` | Ejecuta `fn` y devuelve un `JSHandle`: una referencia viva al objeto del navegador | Objetos que no se pueden serializar (`window`, un nodo); libéralos con `dispose()` |
| `page.addInitScript(fn, arg)` | Registra `fn` para que corra en cada documento **antes** que los scripts de la página | Congelar `Math.random`, inyectar *feature flags*, preparar `localStorage`, interceptar APIs |
| `page.exposeFunction(nombre, fn)` | Crea `window[nombre]` en la página; al llamarla, ejecuta `fn` **en Node.js** y devuelve una promesa | Que la página informe al test: eventos, mensajes, métricas |

> **Caso de uso para SDET:** `evaluate` es una herramienta de **observación y preparación**, no de interacción. Si lo usas para hacer clic (`el.click()`) o rellenar campos (`el.value = ...`), saltas las comprobaciones de accionabilidad y los eventos nativos, y vuelves al problema de la sección 7.1: un test que pasa aunque el usuario no pueda hacer la acción.

### Ejercicios del módulo 7

#### Ejercicio 1 (básico): el menú contextual

En `https://the-internet.herokuapp.com/context_menu`, hacer clic derecho en el recuadro punteado abre una alerta.

**Criterios de verificación:**

- El test hace clic **derecho** en `#hot-spot`.
- Comprueba que el diálogo es de tipo `alert` y que su mensaje es exactamente `You selected a context menu`.
- Acepta el diálogo y el test termina sin agotar el tiempo de espera.

<details>
<summary>Solución</summary>

```ts
// tests/ejercicios-07/ej1-context-menu.spec.ts
import { test, expect } from '@playwright/test';

test('el clic derecho dispara la alerta del menú contextual', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/context_menu');

  const dialogPromise = page.waitForEvent('dialog');
  // Sin await: el click no termina hasta que alguien atiende la alerta
  const clickPromise = page.locator('#hot-spot').click({ button: 'right' });

  const dialog = await dialogPromise;
  expect(dialog.type()).toBe('alert');
  expect(dialog.message()).toBe('You selected a context menu');
  await dialog.accept();
  await clickPromise;
});
```

El punto clave es no hacer `await` del clic antes del diálogo: `click()` no termina mientras la alerta bloquea la página. Se guarda la promesa, se atiende el diálogo y después se espera el clic.

</details>

#### Ejercicio 2 (básico): tres tipos de clic

En `https://demoqa.com/buttons` hay tres botones: "Double Click Me", "Right Click Me" y "Click Me". Cada uno muestra un mensaje distinto.

**Criterios de verificación:**

- Cada botón se localiza por su rol y su nombre accesible, no por su `id`.
- Los mensajes son exactamente `You have done a double click`, `You have done a right click` y `You have done a dynamic click`.
- Pista: el `id` del botón "Click Me" **cambia en cada carga**. Abre la página dos veces y compáralo.

<details>
<summary>Solución</summary>

```ts
// tests/ejercicios-07/ej2-click-variants.spec.ts
import { test, expect } from '@playwright/test';

test('doble clic, clic derecho y clic simple con id dinámico', async ({ page }) => {
  await page.goto('https://demoqa.com/buttons');

  await page.getByRole('button', { name: 'Double Click Me' }).dblclick();
  await expect(page.locator('#doubleClickMessage')).toHaveText('You have done a double click');

  await page.getByRole('button', { name: 'Right Click Me' }).click({ button: 'right' });
  await expect(page.locator('#rightClickMessage')).toHaveText('You have done a right click');

  // El tercer botón tiene un id que cambia en cada carga: se localiza por su nombre exacto
  await page.getByRole('button', { name: 'Click Me', exact: true }).click();
  await expect(page.locator('#dynamicClickMessage')).toHaveText('You have done a dynamic click');
});
```

`exact: true` es necesario en el tercer botón: sin él, `name: 'Click Me'` también coincidiría con "Double Click Me" y "Right Click Me" (la búsqueda por nombre es, por defecto, por subcadena e ignora mayúsculas), y Playwright lanzaría un error de modo estricto.

Este es el error real sin `exact: true`. Fíjate en que el propio mensaje sugiere el localizador correcto (`aka ...`) y muestra el `id` aleatorio del tercer botón:

```bash
locator.click: Error: strict mode violation: getByRole('button', { name: 'Click Me' }) resolved to 3 elements:
    1) <button type="button" id="doubleClickBtn" class="btn btn-primary">Double Click Me</button> aka getByRole('button', { name: 'Double Click Me' })
    2) <button type="button" id="rightClickBtn" class="btn btn-primary">Right Click Me</button> aka getByRole('button', { name: 'Right Click Me' })
    3) <button id="QOM3B" type="button" class="btn btn-primary">Click Me</button> aka getByRole('button', { name: 'Click Me', exact: true })
```

</details>

#### Ejercicio 3 (intermedio): el ciclo de vida de una pestaña

En `https://demoqa.com/browser-windows`, el botón "New Tab" abre una pestaña.

**Criterios de verificación:**

- La pestaña nueva tiene la URL `https://demoqa.com/sample` y el encabezado `This is a sample page`.
- Mientras está abierta, el contexto tiene exactamente 2 páginas.
- Después de cerrarla, el contexto tiene 1 página y la original sigue funcionando.

<details>
<summary>Solución</summary>

```ts
// tests/ejercicios-07/ej3-new-tab.spec.ts
import { test, expect } from '@playwright/test';

test('abrir, validar y cerrar una pestaña nueva', async ({ page, context }) => {
  await page.goto('https://demoqa.com/browser-windows');

  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'New Tab' }).click();
  const tab = await popupPromise;

  await expect(tab).toHaveURL('https://demoqa.com/sample');
  await expect(tab.locator('#sampleHeading')).toHaveText('This is a sample page');
  expect(context.pages()).toHaveLength(2);

  await tab.close();
  expect(context.pages()).toHaveLength(1);
  await expect(page.getByRole('button', { name: 'New Tab' })).toBeVisible();
});
```

</details>

#### Ejercicio 4 (intermedio): inventario de frames

En `https://the-internet.herokuapp.com/nested_frames`, construye un objeto que asocie el **nombre** de cada frame con su texto, recorriendo el árbol con `page.frames()`. No escribas ningún selector de frame a mano.

**Criterios de verificación:**

- El resultado es exactamente `{ 'frame-left': 'LEFT', 'frame-middle': 'MIDDLE', 'frame-right': 'RIGHT', 'frame-bottom': 'BOTTOM' }`.
- El frame principal y el `frameset` intermedio no aparecen (no tienen texto propio).

<details>
<summary>Solución</summary>

```ts
// tests/ejercicios-07/ej4-frame-inventory.spec.ts
import { test, expect } from '@playwright/test';

test('inventario del texto de todos los frames', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/nested_frames');

  const inventory: Record<string, string> = {};
  for (const frame of page.frames()) {
    // El frame principal y los frameset intermedios no tienen <body> propio
    const text = await frame.evaluate(() => document.body?.innerText.trim() ?? '');
    if (frame.name() !== '' && text !== '') {
      inventory[frame.name()] = text;
    }
  }

  expect(inventory).toEqual({
    'frame-left': 'LEFT',
    'frame-middle': 'MIDDLE',
    'frame-right': 'RIGHT',
    'frame-bottom': 'BOTTOM',
  });
});
```

`frame.evaluate()` ejecuta la función **dentro** de ese frame. `document.body?.` es necesario porque un documento que solo contiene un `<frameset>` no tiene `<body>`.

</details>

#### Ejercicio 5 (reto): capturar las alertas sin diálogos

Escribe un test que registre el mensaje de cada `alert()` de `https://the-internet.herokuapp.com/javascript_alerts` **sin que llegue a abrirse ningún diálogo nativo**. Combina `addInitScript` y `exposeFunction`.

**Criterios de verificación:**

- Al hacer clic en "Click for JS Alert", el test registra `['I am a JS Alert']`.
- La página sigue funcionando: el resultado muestra `You successfully clicked an alert`.
- El evento `dialog` se dispara **0** veces.

<details>
<summary>Solución</summary>

```ts
// tests/ejercicios-07/ej5-capture-alerts.spec.ts
import { test, expect } from '@playwright/test';

test('interceptar alert() antes de que exista el diálogo', async ({ page }) => {
  const alerts: string[] = [];
  let dialogEvents = 0;
  page.on('dialog', async (dialog) => {
    dialogEvents++;
    await dialog.dismiss();
  });

  // 1. Función de Node.js que la página podrá llamar
  await page.exposeFunction('recordAlert', (message: string) => {
    alerts.push(message);
  });

  // 2. Reemplazar window.alert ANTES de que carguen los scripts de la página
  await page.addInitScript(() => {
    window.alert = (message?: unknown) => {
      void (window as unknown as { recordAlert: (m: string) => Promise<void> }).recordAlert(
        String(message),
      );
    };
  });

  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  await page.getByRole('button', { name: 'Click for JS Alert' }).click();

  await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
  await expect.poll(() => alerts).toEqual(['I am a JS Alert']);
  expect(dialogEvents).toBe(0); // nunca se abrió un diálogo nativo
});
```

**Por qué funciona.** `addInitScript` reemplaza `window.alert` antes de que corra el código de la página, así que cuando la página llama a `alert(...)`, en realidad llama a tu función, que envía el mensaje a Node.js con `recordAlert`. `exposeFunction` devuelve una promesa, y `expect.poll` espera a que el mensaje llegue. Esta técnica sirve para observar cualquier API del navegador: `console`, `fetch`, `localStorage` o métricas de rendimiento.

</details>

# Parte III: Red, estado, archivos y testing integrado

Archivos, emulación y APIs del navegador; autenticación y sesiones a escala; pruebas de API, intercepción y mocking de red; y regresión visual y accesibilidad.

---

## Módulo 8: Archivos, emulación y APIs del navegador

Un test realista no solo hace clic: sube un comprobante, descarga una factura, simula que el usuario está en otro país, en un celular, sin conexión o en una fecha concreta. Este módulo cubre las APIs que Playwright ofrece para controlar el **entorno** del navegador, y explica por qué esas APIs son más confiables que intentar reproducir esas condiciones a mano.

### 8.1 Subir archivos

**Concepto.** Un `<input type="file">` es el único elemento HTML que, por seguridad, JavaScript no puede rellenar: ninguna página puede elegir un archivo de tu disco sin que tú lo selecciones en el diálogo del sistema operativo. Ese diálogo tampoco es parte de la página, así que un test no puede interactuar con él.

**Bajo el capó.** Playwright evita el diálogo por completo. `locator.setInputFiles()` usa una función del protocolo del navegador (en Chromium, `DOM.setFileInputFiles`) que asigna los archivos directamente al campo y dispara los eventos `input` y `change`, exactamente como si el usuario hubiera elegido los archivos. Los archivos pueden venir del disco o crearse en memoria con un `Buffer`.

```ts
// tests/modulo-08/upload.spec.ts
import { test, expect } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

test('subir un archivo del disco con setInputFiles', async ({ page }, testInfo) => {
  // testInfo.outputPath crea una ruta única por test dentro de test-results/
  const filePath = testInfo.outputPath('reporte.txt');
  await writeFile(filePath, 'contenido de prueba');

  await page.goto('https://the-internet.herokuapp.com/upload');
  await page.locator('#file-upload').setInputFiles(filePath);
  await page.getByRole('button', { name: 'Upload' }).click();

  await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();
  await expect(page.locator('#uploaded-files')).toHaveText('reporte.txt');
});

test('subir un archivo creado en memoria con un Buffer', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');

  await page.locator('#file-upload').setInputFiles({
    name: 'datos.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from('id,nombre\n1,Ana\n'),
  });
  await page.getByRole('button', { name: 'Upload' }).click();

  await expect(page.locator('#uploaded-files')).toHaveText('datos.csv');
});

test('varios archivos a la vez y limpieza del campo', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const input = page.locator('#multipleFilesInput');
  await input.setInputFiles([
    { name: 'a.txt', mimeType: 'text/plain', buffer: Buffer.from('A') },
    { name: 'b.txt', mimeType: 'text/plain', buffer: Buffer.from('B') },
  ]);

  const names = await input.evaluate((el: HTMLInputElement) =>
    Array.from(el.files ?? []).map((file) => file.name),
  );
  expect(names).toEqual(['a.txt', 'b.txt']);

  // Un arreglo vacío deja el campo sin archivos
  await input.setInputFiles([]);
  const count = await input.evaluate((el: HTMLInputElement) => el.files?.length ?? 0);
  expect(count).toBe(0);
});

test('sin <input> visible: el evento filechooser', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');

  // La zona punteada abre el selector de archivos del sistema al hacer clic
  const fileChooserPromise = page.waitForEvent('filechooser');
  await page.locator('#drag-drop-upload').click();
  const fileChooser = await fileChooserPromise;

  expect(fileChooser.isMultiple()).toBe(true);
  await fileChooser.setFiles({
    name: 'evidencia.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('evidencia'),
  });

  await expect(page.locator('#drag-drop-upload')).toContainText('evidencia.txt');
});
```

| Forma de llamar a `setInputFiles` | Para qué |
|---|---|
| `'ruta/al/archivo.pdf'` | Un archivo del disco |
| `['a.pdf', 'b.pdf']` | Varios archivos (el campo debe tener el atributo `multiple`) |
| `{ name, mimeType, buffer }` | Un archivo creado en memoria, sin tocar el disco |
| `[]` | Vaciar el campo |

- `testInfo.outputPath('reporte.txt')` devuelve una ruta dentro de `test-results/` que es **única para cada test**. Si dos tests en paralelo crean archivos con el mismo nombre, no se pisan.
- Si llamas a `setInputFiles` sobre un elemento que no es un `<input>` (por ejemplo, un `<div>`), el error es explícito: `locator.setInputFiles: Error: Node is not an HTMLInputElement`.

**Subir sin `<input>` visible: el evento `filechooser`.** Muchos diseños esconden el campo de archivo y muestran una zona "arrastra aquí o haz clic". Al hacer clic, la página abre el selector de archivos del sistema. Playwright intercepta ese momento con el evento `filechooser`, y te da un objeto `FileChooser` para elegir los archivos sin que el diálogo aparezca (último test del archivo). `fileChooser.isMultiple()` te dice si el campo acepta varios archivos.

> **Caso de uso para SDET:** Genera los archivos de prueba en memoria (`Buffer.from(...)`) en lugar de versionar archivos binarios en el repositorio. Así cada test controla su contenido exacto, puedes crear casos límite (un archivo vacío, un CSV mal formado, un nombre con acentos) y no hay archivos de prueba huérfanos.

### 8.2 Descargar archivos

**Concepto.** Cuando una página inicia una descarga, el navegador guarda el archivo en disco sin mostrar nada dentro de la página. Playwright convierte cada descarga en un evento `download` que puedes esperar.

**Bajo el capó.** Playwright acepta las descargas por defecto (la opción `acceptDownloads` del contexto vale `true`) y las guarda en una **carpeta temporal** con un nombre aleatorio. Esa copia temporal se borra cuando se cierra el contexto del navegador, es decir, al terminar el test. Para conservar el archivo, cópialo con `saveAs()`.

```ts
// tests/modulo-08/download.spec.ts
import { test, expect } from '@playwright/test';
import { stat } from 'node:fs/promises';

test('capturar una descarga, guardarla y comprobarla', async ({ page }, testInfo) => {
  await page.goto('https://demoqa.com/upload-download');

  const downloadPromise = page.waitForEvent('download');
  await page.locator('#downloadButton').click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe('sampleFile.jpeg');

  // saveAs copia el archivo a una ruta permanente elegida por ti
  const target = testInfo.outputPath(download.suggestedFilename());
  await download.saveAs(target);

  const { size } = await stat(target);
  expect(size).toBeGreaterThan(0);

  // path() devuelve la copia temporal que Playwright borra al cerrar el contexto
  const tempPath = await download.path();
  console.log(`Temporal: ${tempPath}`);
  console.log(`Guardado: ${target} (${size} bytes)`);
});
```

Salida real (las rutas cambian en cada ejecución):

```bash
Temporal: /…/test-results/.playwright-artifacts-2/829469b6-a40b-4033-8037-0dbe7ada7d26
Guardado: /…/test-results/modulo-08-download-captura-69882-rga-guardarla-y-comprobarla-chromium/sampleFile.jpeg (4096 bytes)
```

| Método de `Download` | Devuelve |
|---|---|
| `suggestedFilename()` | El nombre que el servidor o el atributo `download` proponen |
| `url()` | La URL descargada (en demoqa es una URL `data:` con la imagen incrustada) |
| `path()` | La ruta de la copia **temporal**; espera a que termine la descarga |
| `saveAs(ruta)` | Copia el archivo a una ruta permanente |
| `failure()` | `null` si la descarga terminó bien, o el motivo del error |
| `createReadStream()` | Un flujo para leer el archivo sin guardarlo |

> **Caso de uso para SDET:** Comprobar solo el nombre del archivo no prueba nada: un servidor roto puede devolver una página de error con el nombre correcto. Lee el contenido y valídalo: los primeros bytes (como en el ejercicio 2), las columnas de un CSV o el texto de un PDF.

### 8.3 Geolocalización y permisos

**Concepto.** `navigator.geolocation` le pide al navegador la ubicación del usuario, y el navegador pide permiso antes de darla. En un test no hay nadie que acepte ese permiso, y la ubicación real de la máquina de CI no sirve para probar nada.

**Bajo el capó.** Playwright reemplaza la fuente de ubicación del navegador por las coordenadas que le indicas (`geolocation`) y concede permisos sin mostrar ningún aviso (`permissions`). Ambos son opciones del **contexto**, así que cada test puede tener su propia ubicación.

```ts
// tests/modulo-08/geolocation.spec.ts
import { test, expect } from '@playwright/test';

test.use({
  geolocation: { latitude: 19.4326, longitude: -99.1332 }, // Ciudad de México
  permissions: ['geolocation'],
});

test('la página recibe la ubicación emulada', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/geolocation');
  await page.getByRole('button', { name: 'Where am I?' }).click();

  await expect(page.locator('#lat-value')).toHaveText('19.4326');
  await expect(page.locator('#long-value')).toHaveText('-99.1332');
});

test('cambiar la ubicación en mitad del test', async ({ page, context }) => {
  await context.setGeolocation({ latitude: 20.6597, longitude: -103.3496 }); // Guadalajara

  await page.goto('https://the-internet.herokuapp.com/geolocation');
  await page.getByRole('button', { name: 'Where am I?' }).click();

  await expect(page.locator('#lat-value')).toHaveText('20.6597');
});

test('sin permiso, la página no recibe ninguna ubicación', async ({ page, context }) => {
  await context.clearPermissions();

  await page.goto('https://the-internet.herokuapp.com/geolocation');
  const errorCode = await page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        navigator.geolocation.getCurrentPosition(
          () => resolve(0),
          (error) => resolve(error.code),
        );
      }),
  );

  expect(errorCode).toBe(1); // 1 = PERMISSION_DENIED
});
```

- `test.use({ geolocation, permissions })` configura el contexto de todos los tests del archivo.
- `context.setGeolocation()` cambia la ubicación durante el test.
- `context.clearPermissions()` retira los permisos concedidos. Sin permiso, la página recibe el error `PERMISSION_DENIED` (código `1`).

Otros permisos que puedes conceder con `permissions` o `context.grantPermissions()`: `'notifications'`, `'clipboard-read'`, `'clipboard-write'`, `'camera'`, `'microphone'`. La lista exacta depende del navegador.

### 8.4 Sin conexión

**Concepto.** `context.setOffline(true)` simula que la red se cayó: el navegador rechaza cualquier petición y la página ve `navigator.onLine === false`.

```ts
// tests/modulo-08/offline.spec.ts
import { test, expect } from '@playwright/test';

test('modo sin conexión: la página lo detecta y la red falla', async ({ page, context }) => {
  await page.goto('https://www.saucedemo.com');

  await context.setOffline(true);

  expect(await page.evaluate(() => navigator.onLine)).toBe(false);

  const error = await page.goto('https://www.saucedemo.com/inventory.html').catch((e: Error) => e);
  expect(error).toBeInstanceOf(Error);
  console.log((error as Error).message.split('\n')[0]);

  await context.setOffline(false);
  expect(await page.evaluate(() => navigator.onLine)).toBe(true);
});
```

Salida real:

```bash
page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.saucedemo.com/inventory.html
```

> **Caso de uso para SDET:** Las aplicaciones modernas deben avisar cuando no hay conexión, guardar lo que el usuario escribió y reintentar después. `setOffline` te permite probar esos caminos de forma determinista, algo imposible desconectando el cable.

### 8.5 Tema, movimiento reducido, idioma y zona horaria

**Concepto.** Las páginas adaptan su diseño a las preferencias del sistema operativo mediante *media queries* de CSS (`prefers-color-scheme`, `prefers-reduced-motion`) y adaptan textos, fechas y monedas al idioma (`navigator.language`) y a la zona horaria (`Intl`). Playwright emula todas estas preferencias por contexto, sin tocar la configuración de tu máquina.

```ts
// tests/modulo-08/emulation.spec.ts
import { test, expect } from '@playwright/test';

test.describe('tema y preferencias del sistema', () => {
  test.use({ colorScheme: 'dark', reducedMotion: 'reduce' });

  test('la página ve el tema oscuro y el movimiento reducido', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');

    const prefs = await page.evaluate(() => ({
      dark: matchMedia('(prefers-color-scheme: dark)').matches,
      reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
    }));
    expect(prefs).toEqual({ dark: true, reducedMotion: true });
  });

  test('emulateMedia cambia las preferencias sin crear otro contexto', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.emulateMedia({ colorScheme: 'light' });

    expect(await page.evaluate(() => matchMedia('(prefers-color-scheme: light)').matches)).toBe(true);
  });
});

test.describe('idioma y zona horaria', () => {
  test.use({ locale: 'es-MX', timezoneId: 'America/Mexico_City' });

  test('Intl usa el idioma y la zona horaria emulados', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');

    const formatted = await page.evaluate(() => ({
      language: navigator.language,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      date: new Date('2026-11-28T18:00:00Z').toLocaleString(),
      money: new Intl.NumberFormat(undefined, { style: 'currency', currency: 'MXN' }).format(1250.5),
    }));

    console.log(formatted);
    expect(formatted.language).toBe('es-MX');
    expect(formatted.timeZone).toBe('America/Mexico_City');
  });
});
```

Salida real del test de idioma y zona horaria:

```bash
{
  language: 'es-MX',
  timeZone: 'America/Mexico_City',
  date: '28/11/2026, 12:00:00 p.m.',
  money: '$1,250.50'
}
```

Las 18:00 UTC se muestran como las 12:00 p.m., porque Ciudad de México está en UTC−6, y la fecha usa el formato mexicano día/mes/año.

| Opción del contexto | Ejemplo | Qué emula |
|---|---|---|
| `colorScheme` | `'dark'`, `'light'`, `'no-preference'` | `prefers-color-scheme` |
| `reducedMotion` | `'reduce'`, `'no-preference'` | `prefers-reduced-motion` |
| `forcedColors` | `'active'`, `'none'` | Modo de alto contraste |
| `locale` | `'es-MX'` | `navigator.language`, cabecera `Accept-Language` y formato de `Intl` |
| `timezoneId` | `'America/Mexico_City'` | La zona horaria de `Date` e `Intl` |

`page.emulateMedia()` cambia las preferencias de medios (`colorScheme`, `reducedMotion`, `forcedColors`, `media: 'print'`) **en una página ya abierta**, sin crear otro contexto.

> **Caso de uso para SDET:** Una zona horaria fija en la configuración (`timezoneId`) elimina una de las causas más comunes de pruebas inestables: tests que pasan en tu laptop (UTC−6) y fallan en CI (UTC) porque una fecha "de hoy" cambia de día.

### 8.6 Viewport y dispositivos

**Concepto.** El objeto `devices` de Playwright contiene descriptores de dispositivos reales: 207 en Playwright 1.65.1. Cada descriptor combina el tamaño de pantalla (`viewport`), la densidad de píxeles (`deviceScaleFactor`), el `userAgent`, si es móvil (`isMobile`), si tiene pantalla táctil (`hasTouch`) y el navegador por defecto (`defaultBrowserType`).

```ts
// tests/modulo-08/mobile-device.spec.ts
import { test, expect, devices } from '@playwright/test';

// Fuera de cualquier describe: el descriptor incluye defaultBrowserType
test.use({ ...devices['iPhone 13'] });

test('viewport, user agent y táctil de un iPhone', async ({ page, isMobile }) => {
  await page.goto('https://www.saucedemo.com');

  const env = await page.evaluate(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
    touch: 'ontouchstart' in window,
    ua: navigator.userAgent,
  }));

  console.log(env);
  expect(isMobile).toBe(true);
  expect(env.width).toBe(390);
  expect(env.touch).toBe(true);
  expect(env.ua).toContain('iPhone');
});
```

Salida real:

```bash
{
  width: 390,
  height: 664,
  touch: true,
  ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Mobile/15E148 Safari/604.1'
}
```

**Dos sorpresas reales.**

1. **No puedes aplicar un dispositivo completo dentro de un `describe`.** Si mueves el `test.use({ ...devices['iPhone 13'] })` dentro de un `test.describe`, Playwright se niega a cargar el archivo:

   ```bash
   Cannot use({ defaultBrowserType }) in a describe group, because it forces a new worker.
   Make it top-level in the test file or put in the configuration file.
   ```

   El descriptor incluye `defaultBrowserType`, y cambiar de navegador obliga a usar otro proceso worker. Si solo quieres la pantalla y el táctil, quita esa propiedad:

```ts
// tests/modulo-08/mobile-in-describe.spec.ts
import { test, expect, devices } from '@playwright/test';

// Quitar defaultBrowserType permite usar el resto del dispositivo dentro de un describe
const { defaultBrowserType: _ignored, ...pixel7 } = devices['Pixel 7'];

test.describe('Pixel 7 sin cambiar de navegador', () => {
  test.use(pixel7);

  test('emula viewport y táctil de un Android', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');

    const env = await page.evaluate(() => ({ width: window.innerWidth, touch: 'ontouchstart' in window }));
    expect(env).toEqual({ width: 412, touch: true });
  });
});
```

2. **El iPhone corre en WebKit aunque el proyecto se llame "chromium".** El descriptor de iPhone tiene `defaultBrowserType: 'webkit'`, y al aplicarlo con `test.use` a nivel de archivo, el test se ejecuta en WebKit (lo comprobamos leyendo `browserName`, que valía `'webkit'`). En un proyecto real, define los dispositivos en `playwright.config.ts` como proyectos separados (Módulo 3), para que el nombre del proyecto diga la verdad.

> **Nota:** Emular un dispositivo **no** es ejecutar en ese dispositivo. Playwright usa el motor de escritorio con la pantalla, el agente de usuario y el táctil del móvil. Sirve para probar el diseño responsivo y el comportamiento táctil, no los fallos propios del Safari real de iOS.

### 8.7 Manipular el tiempo con `page.clock`

**Concepto.** Muchas funciones dependen del tiempo: una sesión que expira a los 15 minutos, un aviso que aparece a los 5 segundos, un descuento válido hasta medianoche. Esperar ese tiempo de verdad hace los tests lentos, y depender de la hora real los hace inestables. `page.clock` reemplaza el reloj de la página por un **reloj virtual** que tú controlas.

**Bajo el capó.** `page.clock.install()` inyecta, antes de que cargue la página, versiones falsas de `Date`, `setTimeout`, `setInterval`, `requestAnimationFrame`, `performance.now` y sus equivalentes. A partir de ese momento, el tiempo de la página solo avanza cuando tú lo indicas. El tiempo de **tu test** en Node.js sigue siendo el real.

```ts
// tests/modulo-08/clock.spec.ts
import { test, expect } from '@playwright/test';

test('una alerta que tarda 5 segundos, sin esperar 5 segundos', async ({ page }) => {
  await page.clock.install();
  await page.goto('https://demoqa.com/alerts');

  const dialogPromise = page.waitForEvent('dialog');
  await page.locator('#timerAlertButton').click();

  const start = Date.now();
  await page.clock.runFor(5_000); // adelanta el reloj virtual y dispara los temporizadores
  const dialog = await dialogPromise;
  const elapsed = Date.now() - start;

  expect(dialog.message()).toBe('This alert appeared after 5 seconds');
  await dialog.accept();
  console.log(`Tiempo real transcurrido: ${elapsed} ms`);
  expect(elapsed).toBeLessThan(5_000);
});

test('setFixedTime congela Date.now() en un instante', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-24T23:59:00Z'));
  await page.goto('https://www.saucedemo.com');

  const first = await page.evaluate(() => new Date().toISOString());
  await page.waitForTimeout(1_000);
  const second = await page.evaluate(() => new Date().toISOString());

  expect(first).toBe('2026-12-24T23:59:00.000Z');
  expect(second).toBe(first); // el tiempo no avanza
});

test('install + pauseAt + fastForward: control total del tiempo', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-11-28T08:00:00Z') });
  await page.goto('https://www.saucedemo.com');

  // Pausar el reloj justo a las 09:00
  await page.clock.pauseAt(new Date('2026-11-28T09:00:00Z'));
  expect(await page.evaluate(() => new Date().toISOString())).toBe('2026-11-28T09:00:00.000Z');

  // Saltar 30 minutos hacia adelante
  await page.clock.fastForward('30:00');
  expect(await page.evaluate(() => new Date().toISOString())).toBe('2026-11-28T09:30:00.000Z');

  // Reanudar: a partir de aquí el tiempo vuelve a correr
  await page.clock.resume();
});
```

Salida real del primer test (el número varía, pero siempre es muy inferior a 5 000 ms):

```bash
Tiempo real transcurrido: 72 ms
```

La alerta "que aparece a los 5 segundos" apareció en 72 milisegundos reales: el reloj virtual avanzó 5 segundos de golpe y disparó el temporizador.

| Método | Qué hace |
|---|---|
| `install({ time? })` | Instala el reloj virtual. Debe llamarse **antes** de que la página cargue |
| `setFixedTime(fecha)` | Congela `Date.now()` y `new Date()` en un instante. Los temporizadores siguen funcionando con normalidad |
| `setSystemTime(fecha)` | Cambia la hora actual sin disparar temporizadores (simula un cambio de hora del sistema) |
| `runFor(ms)` | Avanza el tiempo **paso a paso**, disparando cada temporizador vencido en orden, como si el tiempo pasara de verdad |
| `fastForward(ms)` | Salta el tiempo de golpe; los temporizadores vencidos se disparan **una sola vez** |
| `pauseAt(fecha)` | Avanza hasta esa fecha y pausa el reloj |
| `resume()` | Reanuda el paso normal del tiempo |

`runFor` y `fastForward` aceptan milisegundos (`5_000`) o una cadena `'mm:ss'` / `'hh:mm:ss'` (`'30:00'` son 30 minutos).

> **Caso de uso para SDET:** "La sesión expira tras 15 minutos de inactividad" se prueba en un segundo: `install()`, iniciar sesión, `fastForward('15:00')` y comprobar que aparece el aviso. Sin reloj virtual, ese test tardaría 15 minutos y nadie lo ejecutaría.

### Ejercicios del módulo 8

#### Ejercicio 1 (básico): subir un JSON generado en memoria

Sube a `https://the-internet.herokuapp.com/upload` un archivo `usuario.json` con el contenido de un objeto de TypeScript, sin crear ningún archivo en disco.

**Criterios de verificación:**

- El archivo se construye con `Buffer.from(JSON.stringify(...))` y `mimeType: 'application/json'`.
- La página muestra `File Uploaded!` y el nombre `usuario.json`.

<details>
<summary>Solución</summary>

```ts
// tests/ejercicios-08/ej1-upload-json.spec.ts
import { test, expect } from '@playwright/test';

test('subir un JSON generado en memoria', async ({ page }) => {
  const payload = { user: 'standard_user', roles: ['viewer'], createdAt: '2026-11-28' };

  await page.goto('https://the-internet.herokuapp.com/upload');
  await page.locator('#file-upload').setInputFiles({
    name: 'usuario.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(payload, null, 2)),
  });
  await page.getByRole('button', { name: 'Upload' }).click();

  await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();
  await expect(page.locator('#uploaded-files')).toHaveText('usuario.json');
});
```

</details>

#### Ejercicio 2 (intermedio): validar el contenido de una descarga

Descarga el archivo de `https://demoqa.com/upload-download` y demuestra que es una imagen JPEG real, no solo un archivo con extensión `.jpeg`.

**Criterios de verificación:**

- El archivo se guarda con `saveAs` en una ruta de `testInfo.outputPath`.
- Sus tres primeros bytes son `FF D8 FF`, la firma de todo archivo JPEG.

<details>
<summary>Solución</summary>

```ts
// tests/ejercicios-08/ej2-download-signature.spec.ts
import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('el archivo descargado es de verdad un JPEG', async ({ page }, testInfo) => {
  await page.goto('https://demoqa.com/upload-download');

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download' }).click();
  const download = await downloadPromise;

  const target = testInfo.outputPath(download.suggestedFilename());
  await download.saveAs(target);
  const bytes = await readFile(target);

  // Todo JPEG empieza con los bytes FF D8 FF ("firma" o "número mágico")
  expect([...bytes.subarray(0, 3)]).toEqual([0xff, 0xd8, 0xff]);
  expect(download.suggestedFilename()).toMatch(/\.jpe?g$/);
});
```

Los "números mágicos" (los primeros bytes de un archivo) identifican el formato real: `%PDF` para PDF, `PK` para ZIP y XLSX, `89 50 4E 47` para PNG. Validarlos detecta el error clásico de un servidor que devuelve una página HTML de error con el nombre del archivo esperado.

</details>

#### Ejercicio 3 (intermedio): un usuario en Madrid

Configura un contexto que represente a un usuario en Madrid: idioma `es-ES`, zona horaria `Europe/Madrid` y coordenadas `40.4168, -3.7038`.

**Criterios de verificación:**

- La página de geolocalización de the-internet muestra esas coordenadas.
- `navigator.language` vale `'es-ES'`.
- La fecha `2026-11-28T18:00:00Z` se muestra como `'19:00:00'` con `toLocaleTimeString()`.

<details>
<summary>Solución</summary>

```ts
// tests/ejercicios-08/ej3-madrid.spec.ts
import { test, expect } from '@playwright/test';

test.use({
  locale: 'es-ES',
  timezoneId: 'Europe/Madrid',
  geolocation: { latitude: 40.4168, longitude: -3.7038 },
  permissions: ['geolocation'],
});

test('un usuario en Madrid: ubicación, idioma y hora local', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/geolocation');
  await page.getByRole('button', { name: 'Where am I?' }).click();
  await expect(page.locator('#lat-value')).toHaveText('40.4168');
  await expect(page.locator('#long-value')).toHaveText('-3.7038');

  const local = await page.evaluate(() => ({
    language: navigator.language,
    // 18:00 UTC son las 19:00 en Madrid en noviembre (UTC+1)
    time: new Date('2026-11-28T18:00:00Z').toLocaleTimeString(),
  }));
  expect(local).toEqual({ language: 'es-ES', time: '19:00:00' });
});
```

</details>

#### Ejercicio 4 (avanzado): un temporizador bajo control

La alerta temporizada de `https://demoqa.com/alerts` aparece 5 segundos después del clic. Demuestra con el reloj virtual que **no** aparece a los 4 segundos y **sí** a los 5, sin esperar tiempo real.

**Criterios de verificación:**

- Se usa `page.clock.install()` antes de `goto`.
- Después de avanzar 4 000 ms, no se ha registrado ningún diálogo.
- Después de avanzar 1 000 ms más, se registró exactamente `['This alert appeared after 5 seconds']`.

<details>
<summary>Solución</summary>

```ts
// tests/ejercicios-08/ej4-timer-fastforward.spec.ts
import { test, expect } from '@playwright/test';

test('fastForward dispara la alerta temporizada una sola vez', async ({ page }) => {
  await page.clock.install();
  await page.goto('https://demoqa.com/alerts');

  const messages: string[] = [];
  page.on('dialog', async (dialog) => {
    messages.push(dialog.message());
    await dialog.accept();
  });

  await page.locator('#timerAlertButton').click();

  await page.clock.fastForward(4_000);
  expect(messages).toEqual([]); // a los 4 s todavía no hay alerta

  await page.clock.fastForward(1_000);
  await expect.poll(() => messages).toEqual(['This alert appeared after 5 seconds']);
});
```

El manejador del diálogo se registra con `page.on` antes de avanzar el reloj, para no perder el evento. Probar el **límite** (4 s no, 5 s sí) es mucho más fuerte que probar solo que "en algún momento aparece".

</details>

#### Ejercicio 5 (reto): perder la conexión a mitad de la sesión

Inicia sesión en `https://www.saucedemo.com` con `standard_user` / `secret_sauce`, corta la conexión, intenta abrir el carrito, recupera la conexión y vuelve a intentarlo.

**Criterios de verificación:**

- Sin conexión, `page.goto` del carrito falla con `net::ERR_INTERNET_DISCONNECTED`.
- Con la conexión recuperada, el carrito carga y muestra `Your Cart`, sin volver a iniciar sesión.

<details>
<summary>Solución</summary>

```ts
// tests/ejercicios-08/ej5-offline-recovery.spec.ts
import { test, expect } from '@playwright/test';

test('perder y recuperar la conexión a mitad de una sesión', async ({ page, context }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);

  await context.setOffline(true);
  await expect(page.goto('https://www.saucedemo.com/cart.html')).rejects.toThrow(
    'net::ERR_INTERNET_DISCONNECTED',
  );

  await context.setOffline(false);
  await page.goto('https://www.saucedemo.com/cart.html');
  // La sesión sigue viva: la cookie no se perdió durante el corte
  await expect(page.getByText('Your Cart')).toBeVisible();
});
```

`expect(promesa).rejects.toThrow(...)` verifica que una promesa **falla** con un mensaje concreto. El último paso demuestra algo importante: el corte de red no borró el estado del contexto. Las cookies de sesión siguen allí, así que la sesión sobrevive.

</details>

---

## Módulo 9: Autenticación avanzada, sesiones y estado

Casi todas las pruebas importantes ocurren **después** de iniciar sesión: el carrito, el panel de administración, el historial de pedidos. Si cada prueba repite el login por la interfaz, la suite se vuelve lenta (cada login cuesta segundos) y frágil (un cambio en la pantalla de login rompe cientos de pruebas que no tienen nada que ver con el login). Este módulo enseña a autenticarse **una vez**, guardar el estado de la sesión y reutilizarlo de forma segura, en paralelo y con varios roles.

> **Sitios usados en este módulo:** [Sauce Demo](https://www.saucedemo.com) (usuarios `standard_user`, `visual_user`, `problem_user`, `error_user`; contraseña `secret_sauce`), el panel de administración de [Restful Booker Platform](https://automationintesting.online/admin) (`admin` / `password`) y [The Internet](https://the-internet.herokuapp.com/basic_auth) (`admin` / `admin`).

### 9.1 Cómo recuerda un navegador quién eres

**Concepto.** HTTP es un protocolo **sin estado**: cada petición llega al servidor sin memoria de las anteriores. Para que el servidor sepa que la petición número 50 viene del mismo usuario que inició sesión en la petición número 1, el navegador guarda una prueba de identidad y la reenvía. Esa prueba vive en uno de estos almacenes:

| Almacén | Quién lo escribe | Se envía al servidor | Vida | Ejemplo real |
|---|---|---|---|---|
| **Cookies** | El servidor (`Set-Cookie`) o JavaScript | Sí, automáticamente en cada petición al dominio | Hasta que expiran o se borran | `session-username` en Sauce Demo, `token` en Restful Booker Platform |
| **localStorage** | JavaScript de la página | No; la página lo lee y decide qué hacer | Permanente, por origen | `cart-contents` (el carrito) en Sauce Demo |
| **sessionStorage** | JavaScript de la página | No | Solo mientras viva esa pestaña | Pasos de un asistente de varias pantallas |
| **IndexedDB** | JavaScript de la página | No | Permanente, por origen | Tokens de Firebase, datos offline de una PWA |

**Bajo el capó.** En Playwright, todos estos almacenes pertenecen a un **`BrowserContext`**: un perfil de navegador aislado, como una ventana de incógnito que no comparte nada con las demás. Cada prueba recibe un contexto nuevo y vacío, por eso dos pruebas nunca se contaminan entre sí. La contrapartida es que cada prueba empieza **sin sesión**. La solución es capturar el estado de un contexto ya autenticado y usarlo para crear los contextos de las pruebas siguientes.

> **Caso de uso para SDET:** en una suite de 400 pruebas, un login por la interfaz de 3 segundos suma 20 minutos por ejecución. Reutilizar el estado lo reduce a un solo login (o uno por worker), y además aísla las fallas: si el login se rompe, falla **una** prueba de autenticación, no las 400.

### 9.2 `storageState`: la foto de una sesión

**Concepto.** `storageState` es una **foto** de las cookies y del `localStorage` de un contexto, guardada como JSON. Cargar esa foto en un contexto nuevo produce un navegador que "ya inició sesión".

```ts
// tests/modulo-09/inspect-storage-state.spec.ts
import { test, expect } from '@playwright/test';

// Esta prueba empieza sin sesión, aunque el proyecto defina un storageState por defecto.
test.use({ storageState: { cookies: [], origins: [] } });

test('capturar el estado de una sesión real de Sauce Demo', async ({ page, context }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

  // Sin "path", storageState() devuelve el objeto; con "path", además lo escribe en disco.
  const state = await context.storageState();

  const sessionCookie = state.cookies.find((cookie) => cookie.name === 'session-username');
  expect(sessionCookie?.value).toBe('standard_user');

  const origin = state.origins.find((o) => o.origin === 'https://www.saucedemo.com');
  const cart = origin?.localStorage.find((item) => item.name === 'cart-contents');
  expect(cart?.value).toBe('[4]');
});
```

Este es el contenido real que devolvió `storageState()` en esa sesión (se omitieron dos claves internas de telemetría del sitio):

```json
{
  "cookies": [
    {
      "name": "session-username",
      "value": "standard_user",
      "domain": "www.saucedemo.com",
      "path": "/",
      "expires": 1795877188,
      "httpOnly": false,
      "secure": false,
      "sameSite": "Lax"
    }
  ],
  "origins": [
    {
      "origin": "https://www.saucedemo.com",
      "localStorage": [
        { "name": "cart-contents", "value": "[4]" }
      ]
    }
  ]
}
```

- `cookies` guarda **todas** las cookies del contexto, de todos los dominios visitados.
- `origins` guarda el `localStorage` agrupado por **origen** (protocolo + dominio + puerto).
- `cart-contents: "[4]"` es el carrito: el producto con id 4 es la mochila que agregó la prueba.

> **Nota:** `storageState` **no** guarda `sessionStorage`, porque ese almacén pertenece a una pestaña concreta y desaparece al cerrarla. La sección 9.4 muestra cómo trasladarlo a mano cuando una aplicación lo necesita.

#### La opción `indexedDB`

Muchas aplicaciones modernas (por ejemplo, las que usan Firebase Authentication) guardan su sesión en **IndexedDB**, una base de datos del navegador. Desde Playwright 1.51, `storageState({ indexedDB: true })` la incluye en la foto:

```ts
// tests/modulo-09/indexeddb-state.spec.ts
import { test, expect } from '@playwright/test';

// Sin sesión previa: así la foto solo contiene lo que crea esta prueba.
test.use({ storageState: { cookies: [], origins: [] } });

test('incluir IndexedDB en el storageState', async ({ page, context }) => {
  await page.goto('https://the-internet.herokuapp.com/');

  // Simulamos lo que haría una aplicación real: guardar una preferencia en IndexedDB.
  await page.evaluate(
    () =>
      new Promise<void>((resolve, reject) => {
        const open = indexedDB.open('qa-db', 1);
        open.onupgradeneeded = () => open.result.createObjectStore('prefs', { keyPath: 'id' });
        open.onsuccess = () => {
          const tx = open.result.transaction('prefs', 'readwrite');
          tx.objectStore('prefs').put({ id: 'theme', value: 'dark' });
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        };
      }),
  );

  const withoutIndexedDb = await context.storageState();
  const withIndexedDb = await context.storageState({ indexedDB: true });

  // Por defecto IndexedDB no se captura: el origen ni siquiera aparece (no tiene localStorage).
  expect(withoutIndexedDb.origins).toEqual([]);

  // El tipo de retorno de storageState() no declara el campo indexedDB: lo describimos nosotros.
  type OriginWithIndexedDb = {
    origin: string;
    indexedDB?: Array<{ name: string; stores: Array<{ name: string; records: unknown[] }> }>;
  };
  const origins = withIndexedDb.origins as OriginWithIndexedDb[];
  const database = origins[0]?.indexedDB?.[0];
  expect(database?.name).toBe('qa-db');
  expect(database?.stores[0]?.records).toEqual([{ value: { id: 'theme', value: 'dark' } }]);
});
```

> **Nota:** en Playwright 1.65.1, `storageState()` acepta la opción `indexedDB`, pero su tipo de retorno no incluye el campo `indexedDB` en cada origen. Por eso el ejemplo declara el tipo `OriginWithIndexedDb` y hace la conversión con `as`. El dato sí está en el objeto y en el archivo JSON.

La foto con `indexedDB: true` contiene la base completa: nombre, versión, almacenes, claves e incluso registros. Activa esta opción solo cuando la aplicación guarde ahí la sesión: los archivos crecen y tardan más en cargarse.

### 9.3 La API de cookies

**Concepto.** El contexto expone tres métodos para manipular cookies directamente, sin pasar por la interfaz:

| Método | Qué hace |
|---|---|
| `context.cookies(urls?)` | Devuelve las cookies del contexto; si pasas URLs, solo las que aplican a esas URLs |
| `context.addCookies(cookies)` | Agrega cookies. Cada una necesita `name`, `value` y, o bien `url`, o bien `domain` + `path` |
| `context.clearCookies(filtro?)` | Borra cookies; desde Playwright 1.43 acepta un filtro por `name`, `domain` o `path` |

**Bajo el capó.** `addCookies` escribe en el almacén de cookies del navegador a través del protocolo de automatización (en Chromium, el comando `Network.setCookies` del Chrome DevTools Protocol). Para el servidor, la cookie es indistinguible de una que él mismo hubiera enviado con `Set-Cookie`.

En Sauce Demo, la sesión es únicamente la cookie `session-username`, así que inyectarla equivale a iniciar sesión:

```ts
// tests/modulo-09/cookie-api.spec.ts
import { test, expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

test('iniciar sesión inyectando la cookie y cerrarla borrándola', async ({ page, context }) => {
  await context.addCookies([
    { name: 'session-username', value: 'standard_user', domain: 'www.saucedemo.com', path: '/' },
  ]);

  await page.goto('https://www.saucedemo.com/inventory.html');
  await expect(page.getByTestId('title')).toHaveText('Products');

  const cookies = await context.cookies('https://www.saucedemo.com');
  expect(cookies.map((cookie) => cookie.name)).toEqual(['session-username']);

  // Borrar solo esa cookie: la siguiente navegación ya no tiene sesión.
  await context.clearCookies({ name: 'session-username' });
  await page.goto('https://www.saucedemo.com/inventory.html');
  await expect(page.getByTestId('error')).toHaveText(
    "Epic sadface: You can only access '/inventory.html' when you are logged in.",
  );
});
```

> **Nota:** en una aplicación real, la cookie de sesión casi siempre es `httpOnly` (JavaScript de la página no puede leerla) y está firmada por el servidor, así que no puedes inventarla: tienes que **obtenerla** de un login real, por la interfaz o por la API (sección 9.8). Sauce Demo es un sitio de práctica y por eso acepta cualquier cookie con un usuario válido.

### 9.4 `localStorage` y `sessionStorage`

**Concepto.** El `localStorage` vive en el navegador y solo lo lee el JavaScript de la página. Para prepararlo antes de que la aplicación arranque, usa `page.addInitScript()`: registra un script que se ejecuta en **cada** documento nuevo, **antes** que cualquier script de la página.

**Bajo el capó.** Si escribieras el `localStorage` con `page.evaluate()` después de `goto`, la aplicación ya habría leído el almacén vacío y dibujado su estado inicial. `addInitScript` se inyecta en el momento en que el navegador crea el documento (en Chromium, con `Page.addScriptToEvaluateOnNewDocument`), así que la aplicación encuentra los datos desde su primera línea.

```ts
// tests/modulo-09/local-storage.spec.ts
import { test, expect } from '@playwright/test';

test('precargar el carrito escribiendo localStorage antes de que cargue la app', async ({ page, context }) => {
  await context.addCookies([
    { name: 'session-username', value: 'standard_user', domain: 'www.saucedemo.com', path: '/' },
  ]);

  // Productos 4 (mochila) y 0 (luz para bicicleta), en el formato que usa la propia app.
  await page.addInitScript(() => {
    window.localStorage.setItem('cart-contents', '[4,0]');
  });

  await page.goto('https://www.saucedemo.com/inventory.html');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
});
```

> **Caso de uso para SDET:** preparar el estado por la vía rápida (localStorage, cookies, API) y reservar la interfaz para lo que la prueba realmente valida. Una prueba del checkout no necesita hacer clic en "Add to cart" dos veces: necesita un carrito con dos productos.

#### Trasladar `sessionStorage` entre contextos

Como `storageState` no lo incluye, el patrón es leerlo con `page.evaluate` y reinyectarlo con `addInitScript`, solo para el dominio correcto:

```ts
// tests/modulo-09/session-storage.spec.ts
import { test, expect } from '@playwright/test';

test('copiar sessionStorage de una pestaña a un contexto nuevo', async ({ browser }) => {
  const firstContext = await browser.newContext();
  const firstPage = await firstContext.newPage();
  await firstPage.goto('https://the-internet.herokuapp.com/');
  await firstPage.evaluate(() => sessionStorage.setItem('wizardStep', '3'));

  // 1. Leer todo el sessionStorage como texto JSON.
  const savedSession = await firstPage.evaluate(() => JSON.stringify(sessionStorage));
  await firstContext.close();

  // 2. Reinyectarlo en un contexto nuevo, solo cuando el documento sea de ese host.
  const secondContext = await browser.newContext();
  await secondContext.addInitScript((storage: string) => {
    if (window.location.hostname === 'the-internet.herokuapp.com') {
      for (const [key, value] of Object.entries(JSON.parse(storage) as Record<string, string>)) {
        window.sessionStorage.setItem(key, value);
      }
    }
  }, savedSession);

  const secondPage = await secondContext.newPage();
  await secondPage.goto('https://the-internet.herokuapp.com/');
  expect(await secondPage.evaluate(() => sessionStorage.getItem('wizardStep'))).toBe('3');
  await secondContext.close();
});
```

`addInitScript(función, argumento)` serializa el argumento y lo envía al navegador: la función **no** puede usar variables de la prueba por closure, porque se ejecuta en otro proceso. Todo lo que necesite debe llegar como argumento.

### 9.5 Proyecto de setup y dependencias

**Concepto.** La forma recomendada de autenticar es un **proyecto de setup**: un proyecto de Playwright que solo contiene pruebas de login, que guardan el `storageState` en disco. Los proyectos de pruebas declaran que **dependen** de él, así Playwright siempre lo ejecuta primero.

**Bajo el capó.** Las dependencias forman un grafo: Playwright ordena los proyectos y no empieza un proyecto hasta que todos sus proyectos dependientes terminen con éxito. Si el setup falla, las pruebas que dependen de él se saltan en vez de fallar una por una con errores confusos de "no encuentro el botón". Como el setup es una prueba normal, aparece en el reporte con su propio trace.

Primero, un archivo con las rutas de los estados, para no repetir textos por todo el proyecto:

```ts
// support/auth-paths.ts
export const STORAGE = {
  standard: 'playwright/.auth/standard.json',
  admin: 'playwright/.auth/admin.json',
} as const;
```

Las pruebas de setup. La primera inicia sesión por la interfaz; la segunda, por la API (sección 9.8):

```ts
// tests/modulo-09/auth.setup.ts
import { test as setup, expect } from '@playwright/test';
import { STORAGE } from '../../support/auth-paths.ts';

setup('autenticar al usuario estándar de Sauce Demo (UI)', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Esperar una señal inequívoca de sesión iniciada ANTES de guardar.
  await expect(page.getByTestId('title')).toHaveText('Products');
  await page.context().storageState({ path: STORAGE.standard });
});

setup('autenticar al administrador de Restful Booker Platform (API)', async ({ request }) => {
  const response = await request.post('https://automationintesting.online/api/auth/login', {
    data: { username: 'admin', password: 'password' },
  });
  expect(response.status()).toBe(200);

  // El request fixture guarda las cookies de Set-Cookie: storageState() las exporta igual que un navegador.
  await request.storageState({ path: STORAGE.admin });
});
```

La configuración que une todo:

```ts
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';
import { STORAGE } from './support/auth-paths.ts';

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  reporter: [['list']],
  use: {
    // Sauce Demo marca sus elementos con data-test en lugar de data-testid.
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: STORAGE.standard },
      dependencies: ['setup'],
    },
  ],
});
```

- `testMatch: /.*\.setup\.ts/` hace que el proyecto `setup` solo vea los archivos de autenticación. El proyecto `chromium` usa el patrón por defecto (`*.spec.ts` y `*.test.ts`), así que nunca ejecuta los setups como pruebas normales.
- `storageState: STORAGE.standard` hace que **cada** contexto del proyecto `chromium` nazca con la sesión del usuario estándar.
- Las pruebas que necesitan empezar sin sesión lo declaran con `test.use({ storageState: { cookies: [], origins: [] } })`, como en las secciones 9.2 y 9.3.

Una prueba que aprovecha el estado guardado ya no hace login:

```ts
// tests/modulo-09/authenticated.spec.ts
import { test, expect } from '@playwright/test';

test('entrar directo al inventario con la sesión guardada', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/inventory.html');
  await expect(page.getByTestId('title')).toHaveText('Products');
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);
});
```

Al ejecutar `npx playwright test tests/modulo-09/authenticated.spec.ts --project=chromium`, Playwright corre primero los dos setups y después la prueba:

```bash
Running 3 tests using 1 worker

  ✓  1 [setup] › tests/modulo-09/auth.setup.ts:5:1 › autenticar al usuario estándar de Sauce Demo (UI)
  ✓  2 [setup] › tests/modulo-09/auth.setup.ts:16:1 › autenticar al administrador de Restful Booker Platform (API)
  ✓  3 [chromium] › tests/modulo-09/authenticated.spec.ts:4:1 › entrar directo al inventario con la sesión guardada

  3 passed
```

(Los tiempos de cada línea se omitieron: varían en cada ejecución.)

> **Nota:** un proyecto puede declarar `teardown: 'nombre-de-proyecto'` para ejecutar limpieza **después** de que terminen todos los proyectos que dependen de él (por ejemplo, borrar usuarios temporales o cerrar sesiones en el servidor).

### 9.6 Autenticación multirol

**Concepto.** Las aplicaciones reales tienen roles: administrador, editor, invitado. Cada rol necesita su propio archivo de estado, y hay dos formas de usarlos:

1. **Un rol por grupo de pruebas:** `test.use({ storageState: ... })` dentro de un `describe`.
2. **Varios roles en la misma prueba:** un contexto por rol, creado con `browser.newContext({ storageState })`. Es la forma de probar interacciones entre usuarios: el administrador publica algo y el invitado lo ve.

```ts
// tests/modulo-09/multi-role.spec.ts
import { test, expect } from '@playwright/test';
import { STORAGE } from '../../support/auth-paths.ts';

test.describe('como administrador', () => {
  test.use({ storageState: STORAGE.admin });

  test('ve el listado de habitaciones del panel', async ({ page }) => {
    await page.goto('https://automationintesting.online/admin/rooms');
    await expect(page.getByRole('link', { name: 'Branding' })).toBeVisible();
    await expect(page.getByText('101')).toBeVisible();
  });
});

test('administrador e invitado en la misma prueba', async ({ browser }) => {
  const adminContext = await browser.newContext({ storageState: STORAGE.admin });
  const guestContext = await browser.newContext({ storageState: { cookies: [], origins: [] } });

  try {
    const adminPage = await adminContext.newPage();
    const guestPage = await guestContext.newPage();

    await adminPage.goto('https://automationintesting.online/admin/rooms');
    await guestPage.goto('https://automationintesting.online/admin/rooms');

    // El mismo URL, dos experiencias: el administrador ve el panel, el invitado el login.
    await expect(adminPage.getByRole('link', { name: 'Branding' })).toBeVisible();
    await expect(guestPage.getByLabel('Username')).toBeVisible();
  } finally {
    // Los contextos creados a mano los cierras tú: Playwright solo cierra los de los fixtures.
    await adminContext.close();
    await guestContext.close();
  }
});
```

> **Nota:** elige una señal que **solo** tenga el rol que compruebas. En Restful Booker Platform, la página de login del invitado también muestra un botón `Logout` visible, así que `getByRole('button', { name: 'Logout' })` pasaría para los dos roles y no demostraría nada. Comparando el árbol de accesibilidad de ambos, el menú `Rooms`, `Report` y `Branding` solo existe para el administrador, y el encabezado `Login` solo para el invitado. (El enlace de mensajes no sirve: su nombre incluye el número de mensajes sin leer, como `Messages 2`, que cambia.)

> **Caso de uso para SDET:** las pruebas de **autorización** ("un invitado no puede ver el panel", "un editor no puede borrar usuarios") son de las más valiosas de una suite de seguridad, y solo son posibles si cada rol tiene su estado listo.

### 9.7 Autenticación paralela por worker

**Concepto.** Playwright ejecuta las pruebas en varios **workers** (procesos de Node.js) en paralelo. Si todos usan **la misma cuenta**, se pisan: un worker vacía el carrito mientras otro lo está validando. La solución es una cuenta distinta por worker.

**Bajo el capó.** Cada worker tiene un `parallelIndex` entre `0` y `workers - 1`. A diferencia de `workerIndex` (que crece cada vez que un worker se reinicia tras una falla), `parallelIndex` se **reutiliza**: el worker que reemplaza al número 1 vuelve a tener `parallelIndex` 1. Por eso es la clave correcta para asignar cuentas de un pool fijo.

Un **fixture con alcance de worker** (`scope: 'worker'`) se ejecuta una vez por worker y su valor se comparte entre todas las pruebas de ese worker. El patrón sobrescribe el fixture integrado `storageState` para que cada prueba use el archivo de su worker:

```ts
// fixtures/worker-auth.ts
import { test as base, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

// Una cuenta por worker. Debe haber al menos tantas cuentas como workers.
const USER_POOL = ['standard_user', 'visual_user', 'problem_user', 'error_user'] as const;

export const test = base.extend<{}, { workerStorageState: string }>({
  // Cada prueba usa el estado de SU worker.
  storageState: ({ workerStorageState }, use) => use(workerStorageState),

  workerStorageState: [
    async ({ browser }, use) => {
      const id = test.info().parallelIndex;
      const username = USER_POOL[id];
      if (username === undefined) {
        throw new Error(`Hay ${USER_POOL.length} cuentas para ${id + 1} workers: agrega más cuentas al pool.`);
      }

      const fileName = path.resolve(test.info().project.outputDir, `.auth/worker-${id}.json`);
      if (fs.existsSync(fileName)) {
        await use(fileName);
        return;
      }

      // Un contexto limpio, sin el storageState por defecto del proyecto.
      const page = await browser.newPage({ storageState: undefined });
      await page.goto('https://www.saucedemo.com');
      await page.getByPlaceholder('Username').fill(username);
      await page.getByPlaceholder('Password').fill('secret_sauce');
      await page.getByRole('button', { name: 'Login' }).click();
      // Aquí NO uses getByTestId: ver la nota de abajo.
      await page.waitForURL('**/inventory.html');
      await expect(page.locator('[data-test="title"]')).toHaveText('Products');
      await page.context().storageState({ path: fileName });
      await page.close();

      await use(fileName);
    },
    { scope: 'worker' },
  ],
});

export { expect } from '@playwright/test';
```

```ts
// tests/modulo-09/per-worker.spec.ts
import { test, expect } from '../../fixtures/worker-auth.ts';

// Sin esto, las pruebas de un mismo archivo corren en orden dentro de UN solo worker.
test.describe.configure({ mode: 'parallel' });

for (const product of ['sauce-labs-backpack', 'sauce-labs-bike-light', 'sauce-labs-onesie']) {
  test(`cada worker agrega ${product} con su propia cuenta`, async ({ page, context }) => {
    await page.goto('https://www.saucedemo.com/inventory.html');
    await page.getByTestId(`add-to-cart-${product}`).click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    const cookies = await context.cookies('https://www.saucedemo.com');
    const user = cookies.find((cookie) => cookie.name === 'session-username')?.value;
    test.info().annotations.push({ type: 'cuenta', description: `worker ${test.info().parallelIndex}: ${user}` });
  });
}
```

Con `--workers=3`, cada prueba corre en un worker distinto y la anotación muestra una cuenta distinta en cada una (`standard_user`, `visual_user`, `problem_user`), visibles en el reporte HTML.

- `base.extend<{}, { workerStorageState: string }>` declara dos grupos de fixtures: el primero (vacío) para los de prueba y el segundo para los de worker.
- `test.describe.configure({ mode: 'parallel' })` reparte las pruebas del archivo entre los workers. Sin esta línea, Playwright ejecuta en orden todas las pruebas de un archivo dentro del mismo worker, y las tres usarían `standard_user`.
- El archivo se guarda en `project.outputDir` (por defecto `test-results/`), que Playwright limpia en cada ejecución: los estados nunca quedan viejos de una corrida a otra.

> **Nota:** dentro de `workerStorageState`, el fixture usa `page.locator('[data-test="title"]')` y no `getByTestId('title')`. Como este fixture sobrescribe `storageState`, Playwright lo resuelve **mientras prepara** las opciones del contexto, y en ese momento todavía no aplicó el `testIdAttribute` de la configuración: `getByTestId` buscaría el atributo por defecto, `data-testid`, y no encontraría nada. Lo comprobamos: en ese punto `getByTestId('title')` cuenta 0 elementos y `[data-test="title"]` cuenta 1. Dentro de las pruebas, en cambio, `getByTestId` ya funciona con `data-test`.

### 9.8 Inyección de tokens vía API

**Concepto.** Iniciar sesión por la interfaz es lo más lento y frágil. Si la aplicación tiene un endpoint de login, la prueba puede llamarlo directamente con `APIRequestContext` y **trasladar** el resultado al navegador. Hay dos formas, según cómo autentique la aplicación:

| La aplicación autentica con… | Traslado |
|---|---|
| Una **cookie** (`Set-Cookie: token=…`) | `context.addCookies()` con el valor recibido, o `request.storageState()` como en la sección 9.5 |
| Un **encabezado** (`Authorization: Bearer …`) | `extraHTTPHeaders` en el contexto, o escribir el token donde lo busca la app (normalmente `localStorage`) |

**Bajo el capó.** `APIRequestContext` **no** usa el navegador: hace las peticiones HTTP desde Node.js. Pero tiene su propio almacén de cookies, que se llena con cada `Set-Cookie`. En Restful Booker Platform, el login responde `200` con el cuerpo **vacío** y el token solo llega en un encabezado:

```bash
Set-Cookie: token=W42gQcYQ5ZxJ2jRK; Path=/
```

(El valor cambia en cada login.)

```ts
// tests/modulo-09/token-injection.spec.ts
import { test, expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

test('login por API y sesión inyectada en el navegador', async ({ page, context, request }) => {
  const response = await request.post('https://automationintesting.online/api/auth/login', {
    data: { username: 'admin', password: 'password' },
  });
  expect(response.status()).toBe(200);

  // El token viaja en Set-Cookie, no en el cuerpo: lo extraemos del encabezado.
  const setCookie = response.headers()['set-cookie'] ?? '';
  const token = setCookie.match(/token=([^;]+)/)?.[1];
  expect(token, 'el login debe devolver una cookie "token"').toBeTruthy();

  await context.addCookies([
    { name: 'token', value: token!, domain: 'automationintesting.online', path: '/' },
  ]);

  await page.goto('https://automationintesting.online/admin/rooms');
  await expect(page.getByRole('link', { name: 'Branding' })).toBeVisible();
});

test('credenciales inválidas: el login responde 403', async ({ request }) => {
  const response = await request.post('https://automationintesting.online/api/auth/login', {
    data: { username: 'admin', password: 'contraseña-incorrecta' },
  });
  expect(response.status()).toBe(403);
});
```

Para aplicaciones con token `Bearer`, el traslado es una línea de configuración: todas las peticiones del contexto, del navegador y del fixture `request` lo incluyen.

```ts
// tests/modulo-09/bearer-header.spec.ts
import { test, expect } from '@playwright/test';

// En una app real, el token vendría de un login por API en un setup o en un fixture.
test.use({ extraHTTPHeaders: { Authorization: 'Bearer token-de-ejemplo' } });

test('el encabezado Authorization viaja en cada petición del contexto', async ({ page }) => {
  const requestPromise = page.waitForRequest('https://the-internet.herokuapp.com/');
  await page.goto('https://the-internet.herokuapp.com/');
  const sent = await requestPromise;
  expect(await sent.headerValue('authorization')).toBe('Bearer token-de-ejemplo');
});
```

> **Nota:** `extraHTTPHeaders` se envía a **todos** los dominios, incluidos terceros (analítica, CDNs). Con un token real eso es una fuga de credenciales. Cuando la página carga recursos de otros dominios, agrega el encabezado solo a tu API con `page.route` (Módulo 10) en lugar de globalmente.

### 9.9 Autenticación HTTP Basic

**Concepto.** HTTP Basic es la autenticación más antigua de la web: el servidor responde `401` con el encabezado `WWW-Authenticate` y el navegador muestra un cuadro nativo de usuario y contraseña. Ese cuadro **no** pertenece a la página, así que ningún localizador puede alcanzarlo.

**Bajo el capó.** Con `httpCredentials`, Playwright responde al desafío `401` a nivel de red, enviando `Authorization: Basic <base64(usuario:contraseña)>`. El cuadro nunca llega a aparecer.

```ts
// tests/modulo-09/basic-auth.spec.ts
import { test, expect } from '@playwright/test';

test.describe('con credenciales', () => {
  test.use({ httpCredentials: { username: 'admin', password: 'admin' } });

  test('entra a la página protegida', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/basic_auth');
    await expect(page.getByText('Congratulations! You must have the proper credentials.')).toBeVisible();
  });
});

test('sin credenciales, el servidor responde 401', async ({ page }) => {
  const response = await page.goto('https://the-internet.herokuapp.com/basic_auth');
  expect(response?.status()).toBe(401);
});
```

> **Nota:** `httpCredentials` acepta además `origin` (enviar las credenciales solo a ese origen) y `send: 'always'` (enviarlas desde la primera petición, sin esperar el `401`). Usa `origin` cuando la página cargue recursos de otros dominios, para no regalar la contraseña.

### 9.10 Seguridad de los archivos de estado

Un archivo `storageState` **es una sesión iniciada**: quien lo copie puede entrar a la aplicación como ese usuario hasta que la sesión expire. Trátalo como una contraseña.

1. **Nunca lo subas a Git.** Agrega la carpeta al `.gitignore`:

   ```bash
   # .gitignore
   playwright/.auth/
   ```

2. **Credenciales desde variables de entorno.** Los setups de este módulo escriben contraseñas de sitios de práctica públicos. En un proyecto real, léelas de `process.env` (validadas con Zod, como en el Módulo 3) y en CI guárdalas en los secretos del repositorio.
3. **Cuentas de prueba dedicadas**, con los permisos mínimos y sin datos reales de clientes.
4. **Regenera el estado en cada ejecución.** Si un archivo viejo sobrevive, las pruebas fallan cuando la sesión expira, con errores que parecen de la interfaz. El proyecto de setup se ejecuta siempre; el patrón por worker guarda en `test-results/`, que se limpia solo.
5. **Cuidado con los artefactos.** Los traces y los reportes HTML incluyen cookies y encabezados. No publiques reportes de entornos reales en sitios públicos.

### Ejercicios del módulo 9

#### Ejercicio 1 (básico): sesión por cookie y verificación de la redirección

Escribe `tests/modulo-09/ejercicio-1.spec.ts` que, empezando **sin** sesión:

1. Visite `https://www.saucedemo.com/inventory.html` y compruebe el mensaje de error de acceso sin sesión.
2. Agregue la cookie `session-username` con el usuario `standard_user`.
3. Vuelva a visitar el inventario y compruebe que el título es `Products` y que hay 6 productos.

**Criterios de verificación:** la prueba pasa con `--project=chromium`; no usa la interfaz de login; el paso 1 comprueba el texto exacto del error.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-09/ejercicio-1.spec.ts
import { test, expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

test('acceso al inventario sin sesión y con cookie inyectada', async ({ page, context }) => {
  await page.goto('https://www.saucedemo.com/inventory.html');
  await expect(page.getByTestId('error')).toHaveText(
    "Epic sadface: You can only access '/inventory.html' when you are logged in.",
  );

  await context.addCookies([
    { name: 'session-username', value: 'standard_user', domain: 'www.saucedemo.com', path: '/' },
  ]);

  await page.goto('https://www.saucedemo.com/inventory.html');
  await expect(page.getByTestId('title')).toHaveText('Products');
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);
});
```

`test.use({ storageState: { cookies: [], origins: [] } })` es imprescindible: sin él, el proyecto `chromium` aplicaría la sesión estándar y el paso 1 nunca vería el error.

</details>

#### Ejercicio 2 (intermedio): carrito precargado y checkout

Escribe `tests/modulo-09/ejercicio-2.spec.ts` que use la sesión del proyecto (sin cookies a mano) y:

1. Precargue en `localStorage` un carrito con los productos `4`, `0` y `1` **antes** de que cargue la página.
2. Abra `https://www.saucedemo.com/cart.html` y compruebe que hay 3 productos en el carrito.
3. Compruebe que el `storageState` del contexto, después de cargar la página, contiene `cart-contents` con el valor `[4,0,1]`.

**Criterios de verificación:** no hace clic en ningún botón "Add to cart"; usa `addInitScript`; el paso 3 lee el estado con `context.storageState()`.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-09/ejercicio-2.spec.ts
import { test, expect } from '@playwright/test';

test('carrito de tres productos preparado por localStorage', async ({ page, context }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem('cart-contents', '[4,0,1]');
  });

  await page.goto('https://www.saucedemo.com/cart.html');
  await expect(page.getByTestId('inventory-item')).toHaveCount(3);

  const state = await context.storageState();
  const origin = state.origins.find((o) => o.origin === 'https://www.saucedemo.com');
  const cart = origin?.localStorage.find((item) => item.name === 'cart-contents');
  expect(cart?.value).toBe('[4,0,1]');
});
```

Atención: `addInitScript` se ejecuta en **cada** documento nuevo. Si la prueba navegara después a otra página de Sauce Demo, el script volvería a escribir `[4,0,1]` y borraría cualquier cambio que hiciera la prueba. Para preparar el estado una sola vez, usa una bandera en `sessionStorage` dentro del script, o escribe el estado con `page.evaluate` y recarga.

</details>

#### Ejercicio 3 (intermedio): matriz de autorización

Escribe `tests/modulo-09/ejercicio-3.spec.ts` que recorra estas rutas del panel de Restful Booker Platform con dos roles (administrador desde `STORAGE.admin` y un invitado sin sesión) y compruebe el resultado esperado de cada combinación:

| Ruta | Administrador | Invitado |
|---|---|---|
| `/admin/rooms` | Ve el enlace `Branding` del menú | Ve el campo `Username` y no ve `Branding` |
| `/admin/message` | Ve el enlace `Branding` del menú | Ve el campo `Username` y no ve `Branding` |

**Criterios de verificación:** una sola prueba por ruta, cada una con **dos contextos**; ambos contextos se cierran aunque una aserción falle.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-09/ejercicio-3.spec.ts
import { test, expect } from '@playwright/test';
import { STORAGE } from '../../support/auth-paths.ts';

for (const route of ['/admin/rooms', '/admin/message']) {
  test(`autorización de ${route}`, async ({ browser }) => {
    const adminContext = await browser.newContext({ storageState: STORAGE.admin });
    const guestContext = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    try {
      const adminPage = await adminContext.newPage();
      const guestPage = await guestContext.newPage();
      await adminPage.goto(`https://automationintesting.online${route}`);
      await guestPage.goto(`https://automationintesting.online${route}`);

      await expect(adminPage.getByRole('link', { name: 'Branding' })).toBeVisible();
      await expect(guestPage.getByLabel('Username')).toBeVisible();
      await expect(guestPage.getByRole('link', { name: 'Branding' })).toHaveCount(0);
    } finally {
      await adminContext.close();
      await guestContext.close();
    }
  });
}
```

La última aserción es la importante para seguridad: no basta con que el invitado vea el login; también debe **no** ver nada del panel. Fíjate en que la señal de "es administrador" es el enlace `Branding` y no el botón `Logout`: en este sitio, el invitado también ve un botón `Logout` (sección 9.6).

</details>

#### Ejercicio 4 (reto): fixture de sesión por API con caché por worker

Crea `fixtures/admin-api-auth.ts` con un fixture de **worker** llamado `adminStorageState` que:

1. Inicie sesión en Restful Booker Platform **por API** (no por interfaz) usando `playwright.request.newContext()` (el fixture de worker `playwright` da acceso a la API completa).
2. Guarde el estado en `test-results/.auth/admin-<parallelIndex>.json` con `requestContext.storageState({ path })` y libere el contexto con `dispose()`.
3. Sobrescriba `storageState` para que todas las pruebas que importen este `test` sean administradoras.

Después escribe `tests/modulo-09/ejercicio-4.spec.ts` con dos pruebas que abran `/admin/rooms` y `/admin/message` como administrador.

**Criterios de verificación:** el login ocurre una sola vez por worker (agrega un `console.log` temporal para comprobarlo); la interfaz de login nunca se usa; las dos pruebas pasan.

<details>
<summary>Solución</summary>

```ts
// fixtures/admin-api-auth.ts
import { test as base, expect } from '@playwright/test';
import path from 'node:path';

export const test = base.extend<{}, { adminStorageState: string }>({
  storageState: ({ adminStorageState }, use) => use(adminStorageState),

  adminStorageState: [
    async ({ playwright }, use) => {
      const fileName = path.resolve(
        test.info().project.outputDir,
        `.auth/admin-${test.info().parallelIndex}.json`,
      );

      const api = await playwright.request.newContext();
      try {
        const response = await api.post('https://automationintesting.online/api/auth/login', {
          data: { username: 'admin', password: 'password' },
        });
        expect(response.status(), 'login de administrador por API').toBe(200);
        await api.storageState({ path: fileName });
      } finally {
        await api.dispose();
      }

      await use(fileName);
    },
    { scope: 'worker' },
  ],
});

export { expect } from '@playwright/test';
```

```ts
// tests/modulo-09/ejercicio-4.spec.ts
import { test, expect } from '../../fixtures/admin-api-auth.ts';

for (const route of ['/admin/rooms', '/admin/message']) {
  test(`el administrador abre ${route}`, async ({ page }) => {
    await page.goto(`https://automationintesting.online${route}`);
    await expect(page.getByRole('link', { name: 'Branding' })).toBeVisible();
  });
}
```

`api.dispose()` libera las conexiones del contexto de API. Sin él, cada worker dejaría sockets abiertos hasta el final de la ejecución; con decenas de workers, eso agota los descriptores del sistema.

</details>

---

## Módulo 10: Pruebas de API, intercepción de red y mocking

Una prueba de interfaz solo ve lo que la pantalla muestra. Debajo, la página habla con servidores mediante cientos de peticiones HTTP. Este módulo enseña a trabajar en esa capa: probar APIs directamente, validar sus **contratos**, y tomar el control de la red del navegador para simular respuestas, errores y lentitud que en un entorno real serían imposibles de provocar a voluntad.

> **Sitios usados en este módulo:** la API de [Restful Booker](https://restful-booker.herokuapp.com) (`admin` / `password123`), la demo [API Mocking](https://demo.playwright.dev/api-mocking) de Playwright y [Sauce Demo](https://www.saucedemo.com).

### 10.1 `APIRequestContext`: un cliente HTTP dentro del framework

**Concepto.** `APIRequestContext` es el cliente HTTP de Playwright. Envía peticiones (`get`, `post`, `put`, `patch`, `delete`, `fetch`) y devuelve un `APIResponse` con `status()`, `headers()`, `json()`, `text()` y `body()`. Tienes tres formas de obtenerlo:

| Forma | Ciclo de vida | Comparte cookies con… |
|---|---|---|
| Fixture `request` | Uno por prueba, Playwright lo libera solo | Nadie: almacén de cookies propio |
| `page.request` / `context.request` | El del contexto del navegador | El contexto: las cookies del navegador y las de la API son las mismas |
| `request.newContext()` / `playwright.request.newContext()` | Tú lo creas y tú llamas `dispose()` | Nadie |

**Bajo el capó.** Las peticiones **no** salen del navegador: las hace el proceso de Playwright en Node.js (por eso no existen CORS ni la política de mismo origen). Aun así respetan la configuración del proyecto: `baseURL`, `extraHTTPHeaders`, `httpCredentials`, `ignoreHTTPSErrors` y `proxy` se aplican igual que en el navegador. Por defecto, `APIRequestContext` **no lanza error** con respuestas `4xx` o `5xx`: devuelve la respuesta y tú decides; usa `failOnStatusCode: true` si prefieres que falle.

> **Caso de uso para SDET:** las pruebas de API son de 10 a 100 veces más rápidas que las de interfaz, no dependen de selectores y detectan los errores del backend en su origen. En una pirámide de pruebas sana, la mayoría de las validaciones de reglas de negocio ocurren aquí, y la interfaz solo comprueba que esas reglas se ven bien en pantalla.

### 10.2 `baseURL`, encabezados y contextos propios

```ts
// tests/modulo-10/api-context.spec.ts
import { test, expect, type APIRequestContext } from '@playwright/test';

let api: APIRequestContext;

test.beforeAll(async ({ playwright }) => {
  api = await playwright.request.newContext({
    baseURL: 'https://restful-booker.herokuapp.com',
    extraHTTPHeaders: { Accept: 'application/json' },
  });
});

test.afterAll(async () => {
  await api.dispose();
});

test('la API responde al health check', async () => {
  // Con baseURL, las rutas relativas se resuelven contra ella.
  const ping = await api.get('/ping');
  expect(ping.status()).toBe(201);
});

test('buscar reservas filtrando por query string', async () => {
  const response = await api.get('/booking', { params: { firstname: 'Ana' } });
  expect(response.ok()).toBeTruthy();
  const ids = (await response.json()) as Array<{ bookingid: number }>;
  expect(Array.isArray(ids)).toBe(true);
});
```

- `/ping` de Restful Booker responde **`201 Created`** a un `GET`: no es el `200` que esperarías. Las APIs reales tienen estas rarezas, y documentarlas en las pruebas es parte del trabajo.
- `params` construye el query string (`?firstname=Ana`) y codifica los caracteres especiales por ti.
- `beforeAll` y `afterAll` comparten el contexto entre las pruebas del archivo. Funciona porque todas corren en el mismo worker; para compartirlo entre archivos, usa un fixture de worker (Módulo 13).

### 10.3 CRUD completo contra Restful Booker

Restful Booker es una API de reservas de hotel. Crear y leer es público; actualizar y borrar requieren un token, que se obtiene en `POST /auth` y se envía como cookie `token`.

```ts
// tests/modulo-10/booking-crud.spec.ts
import { test, expect, type APIRequestContext } from '@playwright/test';

// Las pruebas dependen unas de otras: deben ejecutarse en orden y en el mismo worker.
test.describe.configure({ mode: 'serial' });

let api: APIRequestContext;
let bookingId: number;

const newBooking = {
  firstname: 'Ana',
  lastname: 'QA',
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: '2026-12-01', checkout: '2026-12-05' },
  additionalneeds: 'Breakfast',
};

test.beforeAll(async ({ playwright }) => {
  const anonymous = await playwright.request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
  const auth = await anonymous.post('/auth', { data: { username: 'admin', password: 'password123' } });
  const { token } = (await auth.json()) as { token: string };
  await anonymous.dispose();

  // Un contexto que envía el token en cada petición.
  api = await playwright.request.newContext({
    baseURL: 'https://restful-booker.herokuapp.com',
    extraHTTPHeaders: { Cookie: `token=${token}`, Accept: 'application/json' },
  });
});

test.afterAll(async () => {
  await api.dispose();
});

test('crear una reserva (POST)', async () => {
  const response = await api.post('/booking', { data: newBooking });
  expect(response.status()).toBe(200);
  const body = (await response.json()) as { bookingid: number; booking: typeof newBooking };
  expect(body.booking).toEqual(newBooking);
  bookingId = body.bookingid;
});

test('leer la reserva (GET)', async () => {
  const response = await api.get(`/booking/${bookingId}`);
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual(newBooking);
});

test('reemplazar la reserva (PUT) y modificar un campo (PATCH)', async () => {
  const updated = { ...newBooking, lastname: 'Lopez', totalprice: 200 };
  const put = await api.put(`/booking/${bookingId}`, { data: updated });
  expect(put.status()).toBe(200);
  expect(await put.json()).toEqual(updated);

  const patch = await api.patch(`/booking/${bookingId}`, { data: { totalprice: 250 } });
  expect(patch.status()).toBe(200);
  expect(((await patch.json()) as { totalprice: number }).totalprice).toBe(250);
});

test('borrar sin token está prohibido (403)', async ({ request }) => {
  const response = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingId}`);
  expect(response.status()).toBe(403);
});

test('borrar con token (DELETE) y comprobar que ya no existe', async () => {
  const response = await api.delete(`/booking/${bookingId}`);
  // Restful Booker responde 201 Created a un DELETE exitoso (lo esperable sería 200 o 204).
  expect(response.status()).toBe(201);

  const after = await api.get(`/booking/${bookingId}`);
  expect(after.status()).toBe(404);
});
```

Estos son los códigos reales que devuelve la API en cada paso:

| Operación | Código real |
|---|---|
| `POST /auth` con credenciales correctas | `200` con `{"token":"..."}` |
| `POST /auth` con credenciales **incorrectas** | `200` con `{"reason":"Bad credentials"}` |
| `POST /booking` | `200` |
| `PUT` / `PATCH /booking/:id` con token | `200` |
| `DELETE /booking/:id` sin token | `403` con el texto `Forbidden` |
| `DELETE /booking/:id` con token | `201` con el texto `Created` |
| `GET` de una reserva borrada | `404` con el texto `Not Found` |

El login fallido con `200` es una trampa clásica: una prueba que solo mire `response.ok()` daría por bueno un login fallido. La sección siguiente lo resuelve con contratos.

> **Nota:** Restful Booker es una API **pública y compartida**: otras personas crean y borran reservas al mismo tiempo, y el sitio se reinicia cada cierto tiempo. Por eso cada prueba trabaja solo con la reserva que creó y la borra al final. En tus entornos, aplica la misma disciplina: cada prueba crea sus datos y los limpia.

### 10.4 Validación de contratos con Zod

**Concepto.** Un **contrato** es la forma acordada de una respuesta: qué campos tiene, de qué tipo y con qué restricciones. Comprobar campo por campo con `expect` es largo y siempre se olvida algo. Un **esquema** de Zod describe el contrato completo una vez, y `safeParse` lo verifica entero en una línea.

**Bajo el capó.** Recuerda que los tipos de TypeScript desaparecen al ejecutar (Módulo 2): `await response.json()` devuelve `any`, y escribir `as Booking` no comprueba nada. Zod sí valida en tiempo de ejecución, y además **deriva** el tipo de TypeScript del esquema con `z.infer`, así el contrato y el tipo nunca se desincronizan.

```ts
// support/booking-schemas.ts
import { z } from 'zod';

// strictObject rechaza campos que no están en el contrato: detecta cambios no anunciados.
export const BookingSchema = z.strictObject({
  firstname: z.string().min(1),
  lastname: z.string().min(1),
  totalprice: z.number().int().nonnegative(),
  depositpaid: z.boolean(),
  bookingdates: z.strictObject({
    checkin: z.iso.date(),
    checkout: z.iso.date(),
  }),
  additionalneeds: z.string().optional(),
});

export const CreateBookingResponseSchema = z.strictObject({
  bookingid: z.number().int().positive(),
  booking: BookingSchema,
});

// El login devuelve una de dos formas, ambas con status 200.
export const AuthResponseSchema = z.union([
  z.strictObject({ token: z.string().min(1) }),
  z.strictObject({ reason: z.string() }),
]);

export type Booking = z.infer<typeof BookingSchema>;

// Valida y, si falla, lanza un error con TODOS los problemas en formato legible.
export function parseContract<T>(schema: z.ZodType<T>, data: unknown, contractName: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`El contrato "${contractName}" no se cumple:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}
```

```ts
// tests/modulo-10/booking-contract.spec.ts
import { test, expect } from '@playwright/test';
import {
  AuthResponseSchema,
  BookingSchema,
  CreateBookingResponseSchema,
  parseContract,
} from '../../support/booking-schemas.ts';

test.use({ baseURL: 'https://restful-booker.herokuapp.com' });

test('la respuesta de creación cumple el contrato', async ({ request }) => {
  const response = await request.post('/booking', {
    data: {
      firstname: 'Ana',
      lastname: 'QA',
      totalprice: 150,
      depositpaid: true,
      bookingdates: { checkin: '2026-12-01', checkout: '2026-12-05' },
    },
  });
  const created = parseContract(CreateBookingResponseSchema, await response.json(), 'POST /booking');

  // A partir de aquí, "created" está tipado: el editor autocompleta booking.bookingdates.checkin.
  const fetched = await request.get(`/booking/${created.bookingid}`);
  const booking = parseContract(BookingSchema, await fetched.json(), 'GET /booking/:id');
  expect(booking.lastname).toBe('QA');
});

test('un login fallido devuelve 200, pero el contrato lo delata', async ({ request }) => {
  const response = await request.post('/auth', { data: { username: 'admin', password: 'incorrecta' } });
  expect(response.status()).toBe(200);

  const auth = parseContract(AuthResponseSchema, await response.json(), 'POST /auth');
  expect('reason' in auth && auth.reason).toBe('Bad credentials');
});
```

Cuando una respuesta rompe el contrato, `prettifyError` lista **todos** los problemas a la vez, cada uno con la ruta del campo. Esta es la salida real con una reserva que trae un precio como texto, una fecha en formato local y un campo inesperado:

```bash
✖ Unrecognized key: "extra"
✖ Invalid input: expected number, received string
  → at totalprice
✖ Invalid ISO date
  → at bookingdates.checkout
```

> **Caso de uso para SDET:** las pruebas de contrato detectan los cambios del backend que **no rompen** la interfaz todavía: un campo renombrado, un número que pasa a ser texto, un campo nuevo con datos sensibles. Son la primera línea de defensa entre equipos que despliegan por separado.

### 10.5 Interceptar la red del navegador: `page.route`

**Concepto.** `page.route(patrón, manejador)` registra un **interceptor**: cada petición del navegador cuya URL coincida con el patrón queda en pausa hasta que el manejador decida qué hacer con ella. Hay cuatro decisiones posibles:

| Método | Efecto |
|---|---|
| `route.fulfill(opciones)` | Responder **sin** ir al servidor, con el estado, encabezados y cuerpo que tú decidas |
| `route.continue(opciones)` | Enviar la petición al servidor, opcionalmente modificando URL, método, encabezados o cuerpo |
| `route.abort(códigoDeError)` | Hacer que la petición falle como si la red hubiera caído |
| `route.fallback(opciones)` | Pasar la petición al siguiente interceptor registrado (para encadenar manejadores) |

**Bajo el capó.** En Chromium, Playwright activa el dominio `Fetch` del Chrome DevTools Protocol: el navegador pausa cada petición coincidente y envía un evento al proceso de Playwright, que ejecuta tu manejador y responde con la decisión. En Firefox y WebKit, Playwright usa sus propios hooks equivalentes del motor. Por eso el manejador es asíncrono y **debe** terminar siempre con una de las cuatro decisiones: una ruta sin resolver deja la petición colgada para siempre.

La demo de Playwright carga una lista de frutas desde `/api/v1/fruits`. Sustituir esa respuesta permite probar la interfaz con datos controlados:

```ts
// tests/modulo-10/route-fulfill.spec.ts
import { test, expect } from '@playwright/test';

test('mostrar una lista de frutas simulada', async ({ page }) => {
  // El interceptor se registra ANTES de navegar: si no, la petición ya habría salido.
  await page.route('**/api/v1/fruits', async (route) => {
    await route.fulfill({ json: [{ name: 'Mango', id: 101 }] });
  });

  await page.goto('https://demo.playwright.dev/api-mocking');
  await expect(page.getByText('Mango')).toBeVisible();
  await expect(page.getByText('Strawberry')).toHaveCount(0);
});
```

- `**/api/v1/fruits` es un patrón **glob**: `**` coincide con cualquier cantidad de caracteres, incluidas barras. También acepta una expresión regular o una función que recibe la URL.
- `fulfill({ json })` serializa el objeto y pone `Content-Type: application/json` por ti.

### 10.6 Modificar la respuesta real: `route.fetch`

**Concepto.** A veces no quieres inventar la respuesta completa, sino **alterar** la real: agregar un elemento, cambiar un campo, quitar otro. `route.fetch()` envía la petición al servidor y te devuelve la respuesta **antes** de que llegue a la página.

```ts
// tests/modulo-10/route-fetch.spec.ts
import { test, expect } from '@playwright/test';

test('agregar una fruta a la respuesta real del servidor', async ({ page }) => {
  await page.route('**/api/v1/fruits', async (route) => {
    const response = await route.fetch();
    const fruits = (await response.json()) as Array<{ name: string; id: number }>;
    fruits.push({ name: 'Playwright', id: 100 });

    // "response" conserva el estado y los encabezados reales; "json" reemplaza solo el cuerpo.
    await route.fulfill({ response, json: fruits });
  });

  await page.goto('https://demo.playwright.dev/api-mocking');
  await expect(page.getByText('Strawberry')).toBeVisible();
  await expect(page.getByText('Playwright', { exact: true })).toBeVisible();
});
```

> **Caso de uso para SDET:** probar casos límite **reales**: un nombre de 300 caracteres, un precio negativo, una lista de 10 000 elementos, caracteres especiales. Generarlos en la base de datos de un entorno compartido es lento y peligroso; inyectarlos en la respuesta es instantáneo y no deja rastro.

### 10.7 Modificar la petición: `route.continue`

`route.continue()` deja que la petición llegue al servidor, pero puede cambiarla por el camino. Para comprobar qué salió realmente, `page.waitForResponse` entrega la respuesta y, con ella, la petición final:

```ts
// tests/modulo-10/route-continue.spec.ts
import { test, expect } from '@playwright/test';

test('agregar un encabezado de trazabilidad a una petición', async ({ page }) => {
  await page.route('**/api/v1/fruits', async (route) => {
    const headers = { ...route.request().headers(), 'x-qa-run': '42' };
    await route.continue({ headers });
  });

  const responsePromise = page.waitForResponse('**/api/v1/fruits');
  await page.goto('https://demo.playwright.dev/api-mocking');
  const response = await responsePromise;

  expect(response.status()).toBe(200);
  expect(await response.request().headerValue('x-qa-run')).toBe('42');
});
```

> **Nota:** `route.continue({ headers })` **reemplaza** todos los encabezados por los que pases. Por eso el ejemplo copia primero los originales con `route.request().headers()` y agrega el nuevo. Si pasaras solo `{ 'x-qa-run': '42' }`, la petición perdería encabezados como `Accept` o `User-Agent`.

### 10.8 Simular fallos: errores, cortes y lentitud

Las condiciones de error son las que menos se prueban, porque en un entorno real no se pueden provocar a voluntad. Con `page.route` sí:

```ts
// tests/modulo-10/network-failures.spec.ts
import { test, expect } from '@playwright/test';

test('el servidor responde 500', async ({ page }) => {
  await page.route('**/api/v1/fruits', (route) =>
    route.fulfill({ status: 500, body: 'Internal Server Error' }),
  );

  await page.goto('https://demo.playwright.dev/api-mocking');

  // Hallazgo real: la demo no tiene estado de error, se queda en "Loading..." para siempre.
  await expect(page.getByText('Loading...')).toBeVisible();
  await expect(page.getByRole('listitem')).toHaveCount(0);
});

test('la petición se corta por timeout', async ({ page }) => {
  const failedPromise = page.waitForEvent('requestfailed', (request) =>
    request.url().endsWith('/api/v1/fruits'),
  );
  await page.route('**/api/v1/fruits', (route) => route.abort('timedout'));

  await page.goto('https://demo.playwright.dev/api-mocking');
  const failed = await failedPromise;
  expect(failed.failure()?.errorText).toBe('net::ERR_TIMED_OUT');
});

test('una red lenta: la respuesta tarda 2 segundos', async ({ page }) => {
  await page.route('**/api/v1/fruits', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 2_000));
    await route.continue();
  });

  const start = Date.now();
  await page.goto('https://demo.playwright.dev/api-mocking');
  await expect(page.getByText('Loading...')).toBeVisible();
  await expect(page.getByText('Strawberry')).toBeVisible();
  expect(Date.now() - start).toBeGreaterThanOrEqual(2_000);
});
```

- La primera prueba documenta un **hallazgo real**: cuando el servidor falla, la demo no muestra ningún mensaje, solo `Loading...` indefinidamente. En una aplicación real, eso sería un bug de experiencia de usuario que esta prueba demuestra y reproduce.
- `route.abort()` acepta códigos como `'failed'`, `'aborted'`, `'timedout'`, `'connectionrefused'`, `'internetdisconnected'` o `'blockedbyclient'`. En Chromium, cada uno produce el error de red real correspondiente (`net::ERR_TIMED_OUT` para `'timedout'`).
- En la prueba de lentitud, `toBeVisible()` espera hasta 5 segundos por defecto: los 2 segundos de retraso caben sin cambiar timeouts.

### 10.9 Bloquear recursos innecesarios

Imágenes, fuentes y scripts de analítica rara vez afectan lo que una prueba funcional valida, pero consumen tiempo y ancho de banda. Bloquearlos acelera la suite y evita que un tercero lento la vuelva inestable.

```ts
// tests/modulo-10/block-resources.spec.ts
import { test, expect } from '@playwright/test';

test('cargar el inventario sin imágenes ni fuentes', async ({ page }) => {
  const blocked: string[] = [];

  await page.route('**/*', (route) => {
    const type = route.request().resourceType();
    if (type === 'image' || type === 'font') {
      blocked.push(route.request().url());
      return route.abort('blockedbyclient');
    }
    return route.continue();
  });

  await page.goto('https://www.saucedemo.com/inventory.html');
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  expect(blocked.length).toBeGreaterThan(0);
});
```

`resourceType()` clasifica cada petición como el navegador la ve: `document`, `stylesheet`, `image`, `media`, `font`, `script`, `xhr`, `fetch`, `websocket`, entre otros. Filtrar por tipo es más robusto que por extensión, porque muchas imágenes se sirven sin extensión en la URL.

> **Nota:** no bloquees recursos en las pruebas visuales (Módulo 11) ni en las que validan la carga de imágenes: cambiarías justamente lo que quieres comprobar.

### 10.10 Esperar peticiones y respuestas concretas

`page.waitForResponse` y `page.waitForRequest` devuelven una promesa que se cumple cuando pasa por la red una respuesta o petición que coincida. La regla de oro: **crea la promesa antes de la acción que dispara la petición**, y espérala después; si la creas después, la respuesta puede haber llegado ya y la espera nunca termina.

```ts
// tests/modulo-10/wait-for-response.spec.ts
import { test, expect } from '@playwright/test';

test('validar la respuesta que produce la carga de la página', async ({ page }) => {
  // 1. Primero la promesa, con un predicado que filtra por URL y método.
  const responsePromise = page.waitForResponse(
    (response) => response.url().endsWith('/api/v1/fruits') && response.request().method() === 'GET',
  );

  // 2. Después la acción que dispara la petición.
  await page.goto('https://demo.playwright.dev/api-mocking');

  // 3. Por último, esperar y validar.
  const response = await responsePromise;
  expect(response.status()).toBe(200);
  const fruits = (await response.json()) as Array<{ name: string }>;
  await expect(page.getByRole('listitem')).toHaveCount(fruits.length);
});
```

Esta prueba compara dos capas a la vez: cuántas frutas envió el servidor y cuántas dibujó la interfaz. Si la interfaz filtrara o duplicara elementos por un bug, la aserción lo detectaría sin necesidad de conocer los datos de antemano.

### 10.11 HAR: grabar y reproducir la red

**Concepto.** Un archivo **HAR** (HTTP Archive) es un registro JSON de peticiones y respuestas. Playwright puede **grabarlo** a partir de tráfico real y después **reproducirlo**: las peticiones que coinciden se responden desde el archivo, sin tocar el servidor.

**Bajo el capó.** `routeFromHAR` es un `page.route` automático: para cada petición coincidente busca en el HAR una entrada con el mismo método y URL (y, si hace falta, el mismo cuerpo) y la responde con `fulfill`. Con `update: true` hace lo contrario: deja pasar las peticiones y escribe lo que recibe; el archivo se guarda cuando el contexto se cierra.

| Opción | Efecto |
|---|---|
| `url` | Solo intercepta las peticiones que coinciden con este patrón |
| `update: true` | Graba en lugar de reproducir |
| `updateContent: 'embed'` | Guarda los cuerpos dentro del `.har` (en texto o en base64, según su tipo) |
| `updateContent: 'attach'` | Guarda los cuerpos en archivos separados junto al `.har` (opción por defecto) |
| `notFound: 'abort'` | Si una petición no está en el HAR, la aborta (por defecto) |
| `notFound: 'fallback'` | Si no está en el HAR, la deja pasar a la red |

Para editar un HAR hay que saber cómo guarda los cuerpos. El servidor de la demo envía las frutas con `Content-Type: application/octet-stream` (un archivo binario genérico), así que Playwright no puede asumir que son texto y las guarda en **base64**. Esta es la entrada real del HAR grabado (recortada):

```json
"content": {
  "size": -1,
  "mimeType": "application/octet-stream",
  "text": "WwogIHsKICAgICJuYW1lIjogIlN0cmF3YmVycnkiLAogICAgImlkIjogMwogIH0sCiAg...",
  "encoding": "base64"
}
```

Un reemplazo de texto sobre el archivo no encontraría `Strawberry`. Este helper decodifica cada cuerpo, aplica el cambio y lo vuelve a codificar:

```ts
// support/har-utils.ts
import fs from 'node:fs';

type HarContent = { text?: string; encoding?: string };
type HarFile = { log: { entries: Array<{ response: { content: HarContent } }> } };

export function editHarBodies(source: string, target: string, edit: (body: string) => string): void {
  const har = JSON.parse(fs.readFileSync(source, 'utf8')) as HarFile;
  for (const entry of har.log.entries) {
    const content = entry.response.content;
    if (content.text === undefined) continue;
    const isBase64 = content.encoding === 'base64';
    const body = isBase64 ? Buffer.from(content.text, 'base64').toString('utf8') : content.text;
    const edited = edit(body);
    content.text = isBase64 ? Buffer.from(edited, 'utf8').toString('base64') : edited;
  }
  fs.writeFileSync(target, JSON.stringify(har, null, 2));
}
```

```ts
// tests/modulo-10/har.spec.ts
import { test, expect } from '@playwright/test';
import { editHarBodies } from '../../support/har-utils.ts';

test.describe.configure({ mode: 'serial' });

const HAR_FILE = 'hars/fruits.har';
const EDITED_HAR_FILE = 'hars/fruits-edited.har';

test('grabar el HAR de la API de frutas', async ({ page }) => {
  await page.routeFromHAR(HAR_FILE, { url: '**/api/v1/fruits', update: true, updateContent: 'embed' });
  await page.goto('https://demo.playwright.dev/api-mocking');
  await expect(page.getByText('Strawberry')).toBeVisible();
  // El HAR se escribe al cerrar el contexto, que Playwright cierra al terminar la prueba.
});

test('reproducir una copia editada del HAR', async ({ page }) => {
  // Editar el HAR prueba que la respuesta sale del archivo y no del servidor.
  editHarBodies(HAR_FILE, EDITED_HAR_FILE, (body) => body.replace('Strawberry', 'Fresa grabada'));

  await page.routeFromHAR(EDITED_HAR_FILE, { url: '**/api/v1/fruits', notFound: 'abort' });
  await page.goto('https://demo.playwright.dev/api-mocking');
  await expect(page.getByText('Fresa grabada')).toBeVisible();
  await expect(page.getByText('Strawberry')).toHaveCount(0);
});
```

> **Caso de uso para SDET:** los HAR congelan las respuestas de servicios **externos** (pasarelas de pago, mapas, catálogos de terceros) que son lentos, cuestan dinero por llamada o cambian sus datos. La suite se vuelve determinista y puede ejecutarse sin red hacia esos servicios. Regenera los HAR periódicamente ejecutando las pruebas de grabación (`update: true`), y revisa el diff en Git: un cambio en el HAR es un cambio en el contrato del tercero.

### Ejercicios del módulo 10

#### Ejercicio 1 (básico): contrato de la lista de reservas

Escribe `tests/modulo-10/ejercicio-1.spec.ts` que llame a `GET https://restful-booker.herokuapp.com/booking` y valide con Zod que la respuesta es un arreglo (posiblemente vacío) de objetos con **exactamente** una propiedad `bookingid` entera y positiva.

**Criterios de verificación:** usa `z.array(z.strictObject(...))`; si el contrato falla, el mensaje de error lista los problemas con `z.prettifyError`; la prueba pasa contra la API real.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-10/ejercicio-1.spec.ts
import { test, expect } from '@playwright/test';
import { z } from 'zod';
import { parseContract } from '../../support/booking-schemas.ts';

const BookingIdListSchema = z.array(z.strictObject({ bookingid: z.number().int().positive() }));

test('GET /booking cumple el contrato de lista de ids', async ({ request }) => {
  const response = await request.get('https://restful-booker.herokuapp.com/booking');
  expect(response.status()).toBe(200);

  const ids = parseContract(BookingIdListSchema, await response.json(), 'GET /booking');
  expect(Array.isArray(ids)).toBe(true);
});
```

Reutilizar `parseContract` del soporte común garantiza que todos los contratos del proyecto fallen con el mismo formato de mensaje, lo que facilita leer los reportes.

</details>

#### Ejercicio 2 (intermedio): lista vacía y caracteres especiales

Escribe `tests/modulo-10/ejercicio-2.spec.ts` con dos pruebas sobre la demo de frutas:

1. La API devuelve una lista **vacía**: comprueba que no se dibuja ningún elemento de lista.
2. La API devuelve una fruta llamada `Piña "colada" <b>dulce</b>`: comprueba que el texto aparece **literal** en la página (las etiquetas `<b>` deben verse como texto y no interpretarse como HTML).

**Criterios de verificación:** ambas usan `route.fulfill`; la segunda comprueba además que **no** existe ningún elemento `<b>` dentro de la lista.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-10/ejercicio-2.spec.ts
import { test, expect } from '@playwright/test';

test('la API devuelve una lista vacía', async ({ page }) => {
  await page.route('**/api/v1/fruits', (route) => route.fulfill({ json: [] }));
  await page.goto('https://demo.playwright.dev/api-mocking');
  await expect(page.getByRole('listitem')).toHaveCount(0);
});

test('los caracteres especiales se muestran como texto', async ({ page }) => {
  const name = 'Piña "colada" <b>dulce</b>';
  await page.route('**/api/v1/fruits', (route) => route.fulfill({ json: [{ name, id: 1 }] }));
  await page.goto('https://demo.playwright.dev/api-mocking');

  await expect(page.getByRole('listitem')).toHaveText(name);
  await expect(page.getByRole('listitem').locator('b')).toHaveCount(0);
});
```

La segunda prueba es una prueba de seguridad básica: si la aplicación interpretara el nombre como HTML, un atacante podría inyectar scripts (XSS). Que el `<b>` aparezca como texto confirma que la aplicación escapa los datos.

</details>

#### Ejercicio 3 (intermedio): mapa de tráfico de la página

Escribe `tests/modulo-10/ejercicio-3.spec.ts` que cargue `https://www.saucedemo.com/inventory.html` (con la sesión del proyecto) y, **sin bloquear nada**, cuente las peticiones por `resourceType()` usando el evento `page.on('request')`. Comprueba que hubo al menos una petición `document`, al menos una `script` y al menos una `image`, y adjunta el conteo al reporte con `test.info().attach`.

**Criterios de verificación:** el adjunto aparece en el reporte HTML como JSON; la prueba no usa `page.route`.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-10/ejercicio-3.spec.ts
import { test, expect } from '@playwright/test';

test('contar el tráfico por tipo de recurso', async ({ page }) => {
  const counts: Record<string, number> = {};
  page.on('request', (request) => {
    const type = request.resourceType();
    counts[type] = (counts[type] ?? 0) + 1;
  });

  await page.goto('https://www.saucedemo.com/inventory.html');
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);

  await test.info().attach('trafico-por-tipo', {
    body: JSON.stringify(counts, null, 2),
    contentType: 'application/json',
  });

  expect(counts.document ?? 0).toBeGreaterThanOrEqual(1);
  expect(counts.script ?? 0).toBeGreaterThanOrEqual(1);
  expect(counts.image ?? 0).toBeGreaterThanOrEqual(1);
});
```

`page.on('request')` **observa** sin interceptar: no pausa las peticiones ni cambia el comportamiento de la página, a diferencia de `page.route`. Úsalo para medir; usa `route` para modificar.

</details>

#### Ejercicio 4 (reto): ciclo de vida completo con contratos y limpieza garantizada

Escribe `tests/modulo-10/ejercicio-4.spec.ts` con **una sola prueba** que:

1. Obtenga un token en `POST /auth` y valide la respuesta con `AuthResponseSchema`; si llega la forma `{ reason }`, la prueba debe fallar con un mensaje claro.
2. Cree una reserva y valide la respuesta con `CreateBookingResponseSchema`.
3. Haga un `PATCH` de `additionalneeds` a `'Late checkout'` y valide el resultado con `BookingSchema`.
4. Borre la reserva en un bloque `finally`, para que la limpieza ocurra **aunque** un paso anterior falle, y compruebe que después responde `404`.

**Criterios de verificación:** cada paso es un `test.step` con nombre descriptivo (aparecen en el reporte); el borrado ocurre siempre; ninguna respuesta se usa sin pasar antes por su esquema.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-10/ejercicio-4.spec.ts
import { test, expect } from '@playwright/test';
import {
  AuthResponseSchema,
  BookingSchema,
  CreateBookingResponseSchema,
  parseContract,
} from '../../support/booking-schemas.ts';

test.use({ baseURL: 'https://restful-booker.herokuapp.com' });

test('ciclo de vida de una reserva con contratos', async ({ request }) => {
  const token = await test.step('obtener token', async () => {
    const response = await request.post('/auth', { data: { username: 'admin', password: 'password123' } });
    const auth = parseContract(AuthResponseSchema, await response.json(), 'POST /auth');
    if ('reason' in auth) {
      throw new Error(`El login falló: ${auth.reason}`);
    }
    return auth.token;
  });

  const headers = { Cookie: `token=${token}` };

  const bookingId = await test.step('crear la reserva', async () => {
    const response = await request.post('/booking', {
      data: {
        firstname: 'Luis',
        lastname: 'SDET',
        totalprice: 320,
        depositpaid: false,
        bookingdates: { checkin: '2027-01-10', checkout: '2027-01-12' },
      },
    });
    return parseContract(CreateBookingResponseSchema, await response.json(), 'POST /booking').bookingid;
  });

  try {
    await test.step('actualizar additionalneeds', async () => {
      const response = await request.patch(`/booking/${bookingId}`, {
        headers,
        data: { additionalneeds: 'Late checkout' },
      });
      const booking = parseContract(BookingSchema, await response.json(), 'PATCH /booking/:id');
      expect(booking.additionalneeds).toBe('Late checkout');
    });
  } finally {
    await test.step('borrar la reserva', async () => {
      const deleted = await request.delete(`/booking/${bookingId}`, { headers });
      expect(deleted.status()).toBe(201);
      const after = await request.get(`/booking/${bookingId}`);
      expect(after.status()).toBe(404);
    });
  }
});
```

- `test.step` devuelve lo que devuelve su función, por eso el token y el id salen de los pasos ya tipados.
- `'reason' in auth` estrecha la unión del esquema: dentro del `if`, TypeScript sabe que `auth` es la forma de error; después, que es la forma con `token`.

</details>

#### Ejercicio 5 (reto): HAR con respaldo a la red

Graba en `hars/fruits-fallback.har` solo la API de frutas. Después escribe una prueba que reproduzca ese HAR con `notFound: 'fallback'` y **sin** filtro `url`, de modo que el documento, los scripts y los estilos de la página (que no están en el HAR) salgan a la red, y la API de frutas salga del archivo. Comprueba que la lista muestra la fruta que pusiste al editar el HAR.

**Criterios de verificación:** la grabación y la reproducción son pruebas distintas en modo `serial`; la reproducción no usa `url`; la página carga completa.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-10/ejercicio-5.spec.ts
import { test, expect } from '@playwright/test';
import { editHarBodies } from '../../support/har-utils.ts';

test.describe.configure({ mode: 'serial' });

const HAR_FILE = 'hars/fruits-fallback.har';

test('grabar solo la API de frutas', async ({ page }) => {
  await page.routeFromHAR(HAR_FILE, { url: '**/api/v1/fruits', update: true, updateContent: 'embed' });
  await page.goto('https://demo.playwright.dev/api-mocking');
  await expect(page.getByText('Strawberry')).toBeVisible();
});

test('reproducir con respaldo a la red', async ({ page }) => {
  // El cuerpo está en base64: el helper de la sección 10.11 lo decodifica y lo vuelve a codificar.
  editHarBodies(HAR_FILE, HAR_FILE, (body) => body.replace('Banana', 'Plátano del HAR'));

  // Sin "url": todo pasa por el HAR, y lo que no está en él sale a la red.
  await page.routeFromHAR(HAR_FILE, { notFound: 'fallback' });
  await page.goto('https://demo.playwright.dev/api-mocking');
  await expect(page.getByText('Plátano del HAR')).toBeVisible();
});
```

Con `notFound: 'abort'` (el valor por defecto) y sin `url`, la página **ni siquiera cargaría**: el documento HTML no está en el HAR, así que su petición se abortaría. `fallback` es la opción para HAR parciales.

</details>

---

## Módulo 11: Pruebas de regresión visual y accesibilidad

Las aserciones funcionales responden "¿la página **hace** lo correcto?". Este módulo responde otras dos preguntas que los usuarios notan de inmediato: "¿la página **se ve** igual que ayer?" y "¿la página la **puede usar** cualquier persona, incluida una que navega con lector de pantalla o con teclado?".

> **Nota:** Todos los ejemplos de este módulo se verificaron con @playwright/test 1.65.1 y @axe-core/playwright 4.14.1 contra `https://www.saucedemo.com` y `https://the-internet.herokuapp.com`, en macOS y dentro de la imagen oficial de Docker `mcr.microsoft.com/playwright:v1.65.1-noble`.

### 11.1 Qué es la regresión visual

**Concepto.** Una **prueba de regresión visual** compara una captura de pantalla actual contra una imagen de referencia aprobada, llamada **baseline** (línea base). Si los píxeles difieren más de lo tolerado, la prueba falla. Detecta lo que ninguna aserción de texto ve: un botón que se movió 30 píxeles, una fuente que no cargó, un CSS que rompió el layout en un solo navegador.

**Bajo el capó.** Cuando llamas `await expect(page).toHaveScreenshot()`, Playwright hace esto:

1. **Prepara la página:** desactiva las animaciones CSS, oculta el cursor de texto (caret) y espera a que carguen las fuentes web.
2. **Captura hasta que la imagen sea estable:** toma una captura (en Chromium, con el comando `Page.captureScreenshot` del protocolo CDP), espera, toma otra y las compara entre sí. Solo cuando dos capturas consecutivas son idénticas considera que la página "dejó de moverse".
3. **Compara contra la baseline** en el proceso de Node.js, píxel por píxel. Para cada píxel calcula una distancia de color en el espacio **YIQ** (que se aproxima a la percepción humana) y lo marca como distinto si supera el umbral `threshold`.
4. **Decide:** si la cantidad de píxeles distintos supera `maxDiffPixels` o `maxDiffPixelRatio`, la aserción falla y guarda tres imágenes: la esperada, la recibida y un "diff" con las diferencias resaltadas.

Puedes ver ese proceso en el **call log** real de una aserción que falla (sección 11.3).

**Caso de uso para SDET.** Una actualización de una librería de componentes cambia el `padding` de todos los botones. Ningún test funcional falla, porque todos los botones siguen funcionando, pero la regresión visual lo detecta en el primer pipeline.

### 11.2 Tu primera aserción visual

```ts
// tests/modulo-11/primera-visual.spec.ts
import { test, expect } from '@playwright/test';

test('la página de login no cambia visualmente', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  // Captura la ventana visible completa y la compara con "login-page.png".
  await expect(page).toHaveScreenshot('login-page.png');
});

test('el botón de login no cambia visualmente', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  // Sin nombre: Playwright lo genera a partir del título del test.
  await expect(page.locator('#login-button')).toHaveScreenshot();
});
```

**La primera ejecución siempre falla, y es lo esperado.** No existe baseline todavía, así que Playwright escribe la captura actual como baseline y marca el test como fallido para que una persona la revise:

```bash
npx playwright test tests/modulo-11/primera-visual.spec.ts --project=chromium
```

```text
Error: A snapshot doesn't exist at .../tests/modulo-11/primera-visual.spec.ts-snapshots/el-botón-de-login-no-cambia-visualmente-1-chromium-darwin.png, writing actual.
```

Revisa las imágenes generadas. Si son correctas, la segunda ejecución pasa:

```text
  2 passed (2.0s)
```

**Cómo se nombran las baselines.** Por defecto, Playwright guarda las imágenes en una carpeta junto al spec, llamada `<archivo>.spec.ts-snapshots/`, con este patrón:

| Parte del nombre | Ejemplo | De dónde sale |
|---|---|---|
| Nombre | `login-page` | El argumento de `toHaveScreenshot`, o el título del test más un contador (`-1`, `-2`…) |
| Proyecto | `chromium` | El `name` del proyecto en `playwright.config.ts` |
| Plataforma | `darwin`, `linux`, `win32` | El sistema operativo donde corrió el test |
| Extensión | `.png` | Siempre PNG |

Por eso el archivo se llama `login-page-chromium-darwin.png`. Que la **plataforma** forme parte del nombre no es un capricho: la misma página se ve distinta en cada sistema operativo, como muestra la sección 11.6.

> **Nota:** Las baselines **se versionan en Git**, junto al código. Son parte de la especificación del test: una baseline nueva o modificada debe pasar por code review como cualquier otro cambio.

### 11.3 Cuando la imagen cambia

Este test escribe un usuario antes de capturar, así que la página ya no coincide con la baseline anterior:

```ts
// tests/modulo-11/diferencia.spec.ts
import { test, expect } from '@playwright/test';

test('detecta un cambio visual', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await expect(page).toHaveScreenshot('login-page.png');
});
```

Con la baseline de la página vacía, el resultado real es:

```text
Error: expect(page).toHaveScreenshot(expected) failed

  222 pixels (ratio 0.01 of all image pixels) are different.

  Snapshot: login-page.png

Call log:
  - Expect "toHaveScreenshot(login-page.png)" with timeout 5000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 222 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 222 pixels (ratio 0.01 of all image pixels) are different.
```

El call log muestra exactamente el proceso de la sección 11.1: desactiva animaciones, espera fuentes, captura, vuelve a capturar hasta tener una imagen estable ("captured a stable screenshot") y compara.

En `test-results/<test>/` quedan tres archivos que el reporte HTML muestra con un comparador interactivo:

| Archivo | Contenido |
|---|---|
| `login-page-expected.png` | La baseline aprobada |
| `login-page-actual.png` | Lo que se capturó ahora |
| `login-page-diff.png` | Las diferencias pintadas en rojo sobre la imagen |

> **Nota:** El "ratio 0.01" del mensaje está **redondeado**. 222 píxeles de una pantalla de 1280 × 720 (921 600 píxeles) son en realidad 0.00024. Por eso un `maxDiffPixelRatio: 0.001` hace pasar esta misma comparación (sección 11.4). Calcula los umbrales con los píxeles, no con el ratio impreso.

### 11.4 Opciones de comparación y estabilización

| Opción | Valor por defecto | Qué controla |
|---|---|---|
| `threshold` | `0.2` | Qué tan distinto debe ser **un píxel** (distancia YIQ de 0 a 1) para contarlo como diferente |
| `maxDiffPixels` | `0` | Cuántos píxeles distintos se toleran en total |
| `maxDiffPixelRatio` | `0` | Qué proporción de píxeles distintos se tolera (de 0 a 1) |
| `animations` | `'disabled'` | Detiene las animaciones y transiciones CSS antes de capturar |
| `caret` | `'hide'` | Oculta el cursor de texto parpadeante |
| `scale` | `'css'` | Una captura con un píxel por píxel CSS, sin importar la densidad de la pantalla |
| `fullPage` | `false` | Captura toda la página con scroll, no solo la ventana visible |
| `mask` | `[]` | Localizadores que se tapan con un rectángulo de color sólido |
| `maskColor` | `'#FF00FF'` | Color del rectángulo de `mask` |
| `stylePath` | — | Archivo CSS que se inyecta solo durante la captura |
| `clip` | — | Región rectangular a capturar (`{ x, y, width, height }`) |
| `timeout` | `expect.timeout` (5 s) | Tiempo máximo para conseguir una captura estable que coincida |

**Tolerancias.** `threshold` decide si *un* píxel cuenta como distinto; `maxDiffPixels` y `maxDiffPixelRatio` deciden si *el total* de píxeles distintos es aceptable. Las tres trabajan juntas:

```ts
// tests/modulo-11/tolerancias.spec.ts
import { test, expect } from '@playwright/test';

test('tolera hasta 300 píxeles distintos', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  // Los 222 píxeles de la sección 11.3 quedan por debajo del límite.
  await expect(page).toHaveScreenshot('login-page.png', { maxDiffPixels: 300 });
});

test('tolera hasta el 0.1 % de los píxeles', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  // 222 / 921 600 = 0.00024, menor que 0.001.
  await expect(page).toHaveScreenshot('login-page.png', { maxDiffPixelRatio: 0.001 });
});
```

> **Nota:** Este archivo compara contra la misma baseline `login-page.png` de la página vacía. Si lo pruebas desde cero, genera primero esa baseline con el test de la sección 11.2 y cópiala a `tolerancias.spec.ts-snapshots/`, o crea la baseline con `--update-snapshots` antes de escribir el usuario.

**Contenido dinámico: `mask` y `stylePath`.** Las fechas, los IDs, los avatares o los anuncios cambian en cada ejecución. Hay dos formas de neutralizarlos sin perder el resto de la comparación:

```css
/* tests/modulo-11/ocultar-dinamicos.css */
[data-test="username"] {
  visibility: hidden;
}
```

```ts
// tests/modulo-11/contenido-dinamico.spec.ts
import { test, expect } from '@playwright/test';

test('mask tapa el campo con datos aleatorios', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill(`usuario-${Date.now()}`);
  // El campo se pinta de magenta (#FF00FF) en la captura: su contenido no importa.
  await expect(page).toHaveScreenshot('login-masked.png', {
    mask: [page.getByPlaceholder('Username')],
  });
});

test('stylePath oculta elementos con CSS solo durante la captura', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill(`usuario-${Date.now()}`);
  await expect(page).toHaveScreenshot('login-styled.png', {
    stylePath: 'tests/modulo-11/ocultar-dinamicos.css',
  });
});
```

Ambos tests crean su baseline en la primera ejecución y pasan en todas las siguientes, aunque el usuario cambie cada vez.

| Técnica | Cuándo usarla |
|---|---|
| `mask` | Para tapar un elemento concreto y que quede visible **dónde** estaba (el rectángulo conserva el tamaño) |
| `stylePath` | Para reglas reutilizables en todo el proyecto: ocultar banners, relojes o widgets de chat |
| `clip` o captura de un localizador | Cuando solo te interesa un componente y no la página entera |
| Datos fijos (sembrados por API, Módulo 12) | Siempre que puedas: la mejor máscara es no tener datos aleatorios |

**Configuración global.** En un proyecto real no repites las opciones en cada test: las defines una vez en `playwright.config.ts`:

```ts
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // Guarda todas las baselines en una sola carpeta, organizadas por archivo y proyecto.
  snapshotPathTemplate: '{testDir}/__screenshots__/{testFilePath}/{arg}-{projectName}-{platform}{ext}',
  expect: {
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.001,
      stylePath: './tests/modulo-11/ocultar-dinamicos.css',
    },
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

`snapshotPathTemplate` acepta variables como `{testDir}`, `{testFilePath}`, `{testFileName}`, `{arg}`, `{projectName}`, `{platform}` y `{ext}`. Quitar `{platform}` hace que todos los sistemas operativos compartan baseline, algo que solo funciona si **todos** generan y comparan las imágenes dentro del mismo contenedor de Docker (sección 11.6).

### 11.5 Actualizar baselines: los modos de `--update-snapshots`

Cuando un cambio visual es **intencional** (un rediseño aprobado), regeneras las baselines con `--update-snapshots`, o su forma corta `-u`:

| Modo | Qué hace |
|---|---|
| `--update-snapshots=missing` | Solo escribe las baselines que no existen |
| `--update-snapshots=changed` | Reescribe las baselines que no coinciden, y crea las que faltan. Es el modo que se usa si escribes `-u` sin valor |
| `--update-snapshots=all` | Reescribe todas las baselines de los tests que se ejecutan, coincidan o no |
| `--update-snapshots=none` | No escribe ninguna, ni siquiera las que faltan |
| sin la opción (`default`) | Escribe las que faltan, pero marca esos tests como fallidos |

```bash
# Rediseño aprobado: actualizar solo las imágenes que cambiaron
npx playwright test tests/modulo-11 --update-snapshots=changed

# Pipeline de CI: nunca crear baselines por accidente
npx playwright test --update-snapshots=none
```

> **Nota:** En CI usa siempre `--update-snapshots=none` (o configura `updateSnapshots: 'none'` cuando `process.env.CI` está definido). Así, un test nuevo sin baseline falla en lugar de aprobar en silencio una imagen que nadie revisó.

### 11.6 Por qué las baselines de macOS y Linux no coinciden

**Concepto.** Cada sistema operativo dibuja el texto de forma distinta: usa fuentes distintas cuando la página pide `sans-serif`, aplica otro **antialiasing** (el suavizado de los bordes de las letras) y otro **hinting** (el ajuste de las letras a la cuadrícula de píxeles). La página es la misma; los píxeles no.

**Bajo el capó.** Medido en este laboratorio, la misma página de login de saucedemo capturada en macOS y en Linux (ambas de 1280 × 720) tiene **11 403 píxeles distintos**. Ningún `threshold` razonable absorbe esa diferencia sin ocultar también regresiones reales. Por eso Playwright incluye `{platform}` en el nombre del archivo y nunca compara una baseline de `darwin` contra una captura de `linux`.

**La solución profesional:** generar y comparar las baselines **siempre en el mismo entorno que usa CI**: la imagen oficial de Docker de Playwright, cuya versión debe coincidir exactamente con la de `@playwright/test`.

El nombre de la imagen sigue el patrón `mcr.microsoft.com/playwright:v<versión>-<distribución>`. Para la versión de este curso existen, por ejemplo:

| Imagen | Sistema base |
|---|---|
| `mcr.microsoft.com/playwright:v1.65.1-noble` | Ubuntu 24.04 (Noble Numbat) |
| `mcr.microsoft.com/playwright:v1.65.1-jammy` | Ubuntu 22.04 (Jammy Jellyfish) |

Este comando genera las baselines de Linux desde tu Mac (o desde Windows) sin instalar Linux:

```bash
docker run --rm --ipc=host \
  -v "$PWD":/work \
  -v /work/node_modules \
  -w /work \
  mcr.microsoft.com/playwright:v1.65.1-noble \
  /bin/bash -c "npm ci && npx playwright test --update-snapshots=all"
```

| Parte | Por qué |
|---|---|
| `--ipc=host` | Chromium usa memoria compartida; sin esto puede quedarse sin memoria y fallar dentro del contenedor |
| `-v "$PWD":/work` | Monta tu proyecto, así las imágenes generadas aparecen en tu carpeta |
| `-v /work/node_modules` | Un **volumen anónimo** que tapa tu `node_modules` de macOS: dentro del contenedor, `npm ci` instala las versiones de Linux sin tocar las tuyas |
| `npm ci && ...` | Instala dependencias exactas según `package-lock.json` y corre los tests |

Resultado real en este laboratorio: los archivos `*-chromium-linux.png` aparecieron junto a los de `darwin`, y una segunda ejecución dentro del mismo contenedor pasó:

```text
  2 passed (1.9s)
```

> **Nota:** El volumen anónimo deja una carpeta `node_modules` vacía en tu proyecto, que es solo el punto de montaje. Tu `node_modules` real de macOS no se modifica.

**Caso de uso para SDET.** El flujo de trabajo de un equipo que hace regresión visual en serio es:

1. Los tests visuales corren en CI dentro de `mcr.microsoft.com/playwright:v1.65.1-noble`.
2. Las baselines que se versionan son las `-linux`.
3. Cuando alguien necesita actualizarlas, ejecuta el comando de Docker anterior y sube las imágenes en el mismo pull request que el cambio visual.

### 11.7 ARIA snapshots: regresión de estructura accesible

**Concepto.** Una **ARIA snapshot** es una representación en YAML del **árbol de accesibilidad** de una parte de la página: los roles (botón, campo de texto, encabezado…), sus nombres accesibles y su jerarquía. Es lo mismo que "ve" un lector de pantalla. A diferencia de la captura de pantalla, no depende de fuentes, colores ni sistema operativo, así que es estable entre plataformas y mucho más fácil de revisar en un code review.

**Bajo el capó.** El navegador construye el árbol de accesibilidad a partir del DOM (Módulo 4). Playwright lo recorre desde el elemento del localizador y lo serializa como YAML. Puedes ver el de cualquier elemento con `locator.ariaSnapshot()`. Este es el real del formulario de login de saucedemo:

```yaml
- form "Login":
  - textbox "Username"
  - textbox "Password"
  - button "Login"
```

**Comparación parcial y expresiones regulares.** `toMatchAriaSnapshot` no exige que listes todo: los elementos que escribes deben aparecer **en ese orden**, pero puedes omitir los demás. Y un nombre entre barras (`/.../`) es una expresión regular:

```ts
// tests/modulo-11/aria-snapshot.spec.ts
import { test, expect } from '@playwright/test';

test('el formulario de login expone la estructura accesible esperada', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  // Comparación parcial: omite el campo de contraseña y el propio form.
  // El botón se valida con una expresión regular.
  await expect(page.locator('form')).toMatchAriaSnapshot(`
    - textbox "Username"
    - button /Log\\s?in/
  `);
});

test('el encabezado del inventario muestra el carrito vacío', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('[data-test="primary-header"]')).toMatchAriaSnapshot(`
    - button "Open Menu"
    - text: Swag Labs
    - button /Cart/
  `);
});
```

> **Nota:** Dentro de un template literal de JavaScript, la barra invertida se escribe doble: `/Log\\s?in/` llega a Playwright como `/Log\s?in/`.

**Cuando no coincide**, el error muestra un diff legible del árbol:

```text
Error: expect(locator).toMatchAriaSnapshot(expected) failed

Locator: locator('form')
Timeout: 5000ms
- Expected  - 2
+ Received  + 4

- - textbox "Email"
- - button "Login"
+ - form "Login":
+   - textbox "Username"
+   - textbox "Password"
+   - button "Login"
```

**Snapshots en archivo.** Para árboles grandes, guárdalos en un archivo `.aria.yml`:

```ts
// tests/modulo-11/aria-archivo.spec.ts
import { test, expect } from '@playwright/test';

test('el formulario de login coincide con su ARIA snapshot en archivo', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await expect(page.locator('form')).toMatchAriaSnapshot({ name: 'login-form.aria.yml' });
});
```

Como con las capturas, la primera ejecución falla con `A snapshot doesn't exist at tests/modulo-11/aria-archivo.spec.ts-snapshots/login-form.aria.yml, writing actual.` y escribe el archivo. Observa que el nombre **no** lleva proyecto ni plataforma: el árbol de accesibilidad es el mismo en todos los sistemas.

**Actualizar snapshots escritas en el código.** Con `-u`, Playwright no reescribe tu archivo `.spec.ts` directamente: genera un parche que tú decides aplicar:

```text
New baselines created for:

  tests/modulo-11/aria-snapshot.spec.ts

  git apply test-results/rebaselines.patch
```

El contenido de `test-results/rebaselines.patch` es un diff estándar que reemplaza el YAML viejo por el real. La opción `--update-source-method` cambia este comportamiento: `patch` (por defecto) genera el parche, `3way` inserta marcas de conflicto en el código y `overwrite` reescribe el archivo directamente.

**Caso de uso para SDET.** Un desarrollador cambia un `<button>` por un `<div onclick>` con el mismo aspecto. La captura de pantalla no cambia, pero la ARIA snapshot sí: el botón desaparece del árbol, y con él la posibilidad de usarlo con teclado o lector de pantalla.

### 11.8 Auditorías WCAG 2.1 AA con axe

**Concepto.** Las **WCAG** (Web Content Accessibility Guidelines) son el estándar internacional de accesibilidad web. Se organizan en niveles: **A** (mínimo), **AA** (el que exigen la mayoría de leyes y contratos) y **AAA**. **axe-core** es un motor de reglas que revisa una página contra esos criterios, y `@axe-core/playwright` lo integra con Playwright.

**Bajo el capó.** `AxeBuilder.analyze()` inyecta el script de axe-core en la página (y en sus iframes), ejecuta las reglas **dentro del navegador** sobre el DOM y los estilos calculados, y devuelve a Node.js un objeto con cuatro listas: `violations` (fallos), `passes` (reglas cumplidas), `incomplete` (casos que requieren revisión humana) e `inapplicable`. Cada violación incluye la regla (`id`), su impacto (`minor`, `moderate`, `serious`, `critical`), una ayuda (`help`, `helpUrl`) y los nodos afectados con su selector.

**Las etiquetas (tags) definen el alcance.** Para auditar WCAG 2.1 nivel AA necesitas las cuatro etiquetas, porque AA incluye a A, y 2.1 incluye a 2.0:

| Tag | Criterios |
|---|---|
| `wcag2a` | WCAG 2.0 nivel A |
| `wcag2aa` | WCAG 2.0 nivel AA |
| `wcag21a` | Criterios nuevos de WCAG 2.1 nivel A |
| `wcag21aa` | Criterios nuevos de WCAG 2.1 nivel AA |

Primero, una utilidad que convierte las violaciones en un mensaje que un humano pueda leer en el reporte:

```ts
// utils/axe-report.ts
import type { AxeResults } from 'axe-core';

export const WCAG_21_AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

// Convierte las violaciones de axe en texto legible para el mensaje del test.
export function formatViolations(violations: AxeResults['violations']): string {
  return violations
    .map((violation) => {
      const targets = violation.nodes.map((node) => `    - ${node.target.join(' ')}`).join('\n');
      return `[${violation.impact ?? 'sin impacto'}] ${violation.id}: ${violation.help}\n  ${violation.helpUrl}\n${targets}`;
    })
    .join('\n\n');
}
```

> **Nota:** El tipo `AxeResults` viene del paquete `axe-core`, que `@axe-core/playwright` instala como dependencia. Importarlo con `import type` no agrega código al test: solo aporta los tipos.

```ts
// tests/modulo-11/accesibilidad.spec.ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { WCAG_21_AA, formatViolations } from '../../utils/axe-report.ts';

test('el login de saucedemo cumple WCAG 2.1 AA', async ({ page }, testInfo) => {
  await page.goto('https://www.saucedemo.com');

  const results = await new AxeBuilder({ page }).withTags(WCAG_21_AA).analyze();

  // Adjunta el resultado completo al reporte para el análisis posterior.
  await testInfo.attach('axe-results', {
    body: JSON.stringify(results.violations, null, 2),
    contentType: 'application/json',
  });

  expect(results.violations, formatViolations(results.violations)).toEqual([]);
});

test('la página de checkboxes tiene una violación conocida', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  const results = await new AxeBuilder({ page }).withTags(WCAG_21_AA).analyze();
  const ids = results.violations.map((violation) => violation.id);

  // Los checkboxes no tienen <label>: axe lo reporta como "label" con impacto crítico.
  expect(ids).toEqual(['label']);
  expect(results.violations[0]?.impact).toBe('critical');
  expect(results.violations[0]?.nodes).toHaveLength(2);
});
```

El segundo argumento de `expect(valor, mensaje)` es el mensaje que se muestra si la aserción falla. Así, en lugar de un diff de objetos enorme, el reporte dice exactamente qué regla falló y en qué elementos.

**Acotar y excluir.** En aplicaciones reales auditas por componente y documentas las excepciones conocidas:

| Método | Uso |
|---|---|
| `.include('#checkout')` | Audita solo esa región de la página |
| `.exclude('.third-party-widget')` | Ignora una región (por ejemplo, un widget externo que no controlas) |
| `.disableRules(['color-contrast'])` | Desactiva reglas concretas, idealmente con un ticket que explique por qué |
| `.withRules(['label'])` | Ejecuta solo las reglas indicadas |
| `.withTags([...])` | Ejecuta solo las reglas de esos estándares |

```ts
// tests/modulo-11/accesibilidad-acotada.spec.ts
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { WCAG_21_AA, formatViolations } from '../../utils/axe-report.ts';

test('el dropdown pasa la auditoría con su excepción documentada', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  const results = await new AxeBuilder({ page })
    .withTags(WCAG_21_AA)
    .include('#content')
    // Excepción conocida: el <select> no tiene nombre accesible (ticket A11Y-142).
    .disableRules(['select-name'])
    .analyze();

  expect(results.violations, formatViolations(results.violations)).toEqual([]);
});
```

> **Nota:** axe detecta automáticamente alrededor de la mitad de los problemas de accesibilidad: los que se pueden comprobar con reglas (etiquetas, contraste, roles, atributos ARIA). No sustituye las pruebas con teclado ni con lector de pantalla. Úsalo como red de seguridad automática, no como certificación.

**Caso de uso para SDET.** Un equipo agrega una auditoría axe a cada página crítica del flujo de compra. Un pull request que agrega un botón de solo icono, sin `aria-label`, falla en CI con el mensaje `[critical] button-name: Buttons must have discernible text` y el selector exacto del botón. El defecto se corrige antes de llegar a producción y antes de convertirse en un riesgo legal.

### Ejercicios del módulo 11

#### Ejercicio 1 (básico): regresión visual de un componente

Escribe un test que inicie sesión en saucedemo con `standard_user` / `secret_sauce` y compare **solo la primera tarjeta de producto** del inventario contra una baseline llamada `primer-producto.png`.

**Criterios de verificación:**

- La primera ejecución falla con `A snapshot doesn't exist ... writing actual.` y crea `primer-producto-chromium-<plataforma>.png`.
- La segunda ejecución pasa.
- La imagen contiene solo la tarjeta, no la página completa.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-11/ejercicio-1.spec.ts
import { test, expect } from '@playwright/test';

test('la primera tarjeta de producto no cambia visualmente', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Capturar un localizador recorta la imagen a la caja de ese elemento.
  const firstItem = page.locator('[data-test="inventory-item"]').first();
  await expect(firstItem).toHaveScreenshot('primer-producto.png');
});
```

Capturar el localizador en lugar de la página hace que el test solo falle por cambios en ese componente, no por cambios en el resto del inventario.

</details>

#### Ejercicio 2 (intermedio): estabilizar contenido dinámico

En la página de login de saucedemo, escribe dos tests que llenen el campo de usuario con `usuario-${Date.now()}` (distinto en cada ejecución) y aun así pasen siempre:

1. Uno que tape el campo con `mask` usando un color azul (`#0000FF`) en lugar del magenta por defecto.
2. Otro que lo oculte con `stylePath`.

**Criterios de verificación:** tras crear las baselines, ambos tests pasan en tres ejecuciones seguidas (`--repeat-each=3`).

<details>
<summary>Solución</summary>

```ts
// tests/modulo-11/ejercicio-2.spec.ts
import { test, expect } from '@playwright/test';

test('mask con color personalizado', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  const username = page.getByPlaceholder('Username');
  await username.fill(`usuario-${Date.now()}`);
  await expect(page).toHaveScreenshot('login-mask-azul.png', {
    mask: [username],
    maskColor: '#0000FF',
  });
});

test('stylePath oculta el campo dinámico', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill(`usuario-${Date.now()}`);
  await expect(page).toHaveScreenshot('login-sin-usuario.png', {
    stylePath: 'tests/modulo-11/ocultar-dinamicos.css',
  });
});
```

```bash
npx playwright test tests/modulo-11/ejercicio-2.spec.ts --project=chromium --update-snapshots=missing
npx playwright test tests/modulo-11/ejercicio-2.spec.ts --project=chromium --repeat-each=3
```

`--update-snapshots=missing` crea las dos baselines sin marcar los tests como fallidos; `--repeat-each=3` demuestra que el resultado no depende del dato aleatorio.

</details>

#### Ejercicio 3 (intermedio): ARIA snapshot del checkout

Inicia sesión en saucedemo, agrega la mochila al carrito (`[data-test="add-to-cart-sauce-labs-backpack"]`), ve al carrito y pulsa **Checkout**. Valida con `toMatchAriaSnapshot` la estructura del formulario "Checkout information".

**Criterios de verificación:**

- El snapshot valida los tres campos de texto y el botón **Continue**.
- Usa comparación parcial: no listes el botón **Cancel**.
- El nombre del formulario se valida con una expresión regular que acepte tanto "Checkout information" como "Checkout Information".

<details>
<summary>Solución</summary>

El árbol real del formulario, obtenido con `locator.ariaSnapshot()`, es:

```yaml
- form "Checkout information":
  - textbox "First Name"
  - textbox "Last Name"
  - textbox "Zip/Postal Code"
  - button "Cancel"
  - button "Continue"
```

```ts
// tests/modulo-11/ejercicio-3.spec.ts
import { test, expect } from '@playwright/test';

test('el formulario de checkout expone sus campos accesibles', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.getByRole('button', { name: 'Checkout' }).click();

  await expect(page.locator('body')).toMatchAriaSnapshot(`
    - form /Checkout [Ii]nformation/:
      - textbox "First Name"
      - textbox "Last Name"
      - textbox "Zip/Postal Code"
      - button "Continue"
  `);
});
```

`[Ii]` acepta la "i" mayúscula o minúscula. No uses banderas como `/.../i`: las ARIA snapshots solo aceptan la expresión regular sin banderas, y `/checkout information/i` falla con `Error: Unexpected input`. Omitir **Cancel** es válido porque la comparación es parcial, pero el orden de los elementos listados sí debe respetarse.

</details>

#### Ejercicio 4 (reto): fixture de auditoría de accesibilidad

Crea un fixture `a11y` con un método `audit(options?)` que:

1. Ejecute axe con las etiquetas WCAG 2.1 AA.
2. Acepte `include` y `disableRules` opcionales.
3. Adjunte las violaciones como JSON al reporte.
4. Falle con el mensaje legible de `formatViolations` si hay violaciones.

Úsalo en dos tests: uno sobre el login de saucedemo (debe pasar) y otro sobre `https://the-internet.herokuapp.com/checkboxes` con `disableRules: ['label']` (también debe pasar).

**Criterios de verificación:** ambos tests pasan; si quitas `disableRules` del segundo, falla con un mensaje que empieza por `[critical] label:`.

<details>
<summary>Solución</summary>

```ts
// fixtures/a11y-fixture.ts
import { test as base, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { WCAG_21_AA, formatViolations } from '../utils/axe-report.ts';

export interface AuditOptions {
  include?: string;
  disableRules?: string[];
}

export interface A11y {
  audit(options?: AuditOptions): Promise<void>;
}

export const test = base.extend<{ a11y: A11y }>({
  a11y: async ({ page }, use, testInfo) => {
    await use({
      async audit(options: AuditOptions = {}): Promise<void> {
        let builder = new AxeBuilder({ page }).withTags(WCAG_21_AA);
        if (options.include) builder = builder.include(options.include);
        if (options.disableRules) builder = builder.disableRules(options.disableRules);

        const results = await builder.analyze();
        await testInfo.attach('axe-violations', {
          body: JSON.stringify(results.violations, null, 2),
          contentType: 'application/json',
        });
        expect(results.violations, formatViolations(results.violations)).toEqual([]);
      },
    });
  },
});

export { expect };
```

```ts
// tests/modulo-11/ejercicio-4.spec.ts
import { test } from '../../fixtures/a11y-fixture.ts';

test('el login de saucedemo no tiene violaciones WCAG 2.1 AA', async ({ page, a11y }) => {
  await page.goto('https://www.saucedemo.com');
  await a11y.audit();
});

test('checkboxes pasa con su excepción documentada', async ({ page, a11y }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  // Excepción conocida: los checkboxes no tienen <label>.
  await a11y.audit({ disableRules: ['label'] });
});
```

Sin `disableRules`, el segundo test falla con este mensaje real:

```text
[critical] label: Form elements must have labels
  https://dequeuniversity.com/rules/axe/4.14/label?application=playwright
    - input:nth-child(1)
    - input:nth-child(3)
```

El fixture centraliza la configuración: cuando el equipo decida pasar a WCAG 2.2, se cambia la lista de etiquetas en un solo lugar.

</details>

# Parte IV: Diseño de software, frameworks y BDD

Datos de prueba, factorías y logging estructurado; patrones de diseño y el motor de fixtures por dentro; y BDD con Cucumber reutilizando los mismos Page Objects.

---

## Módulo 12: Manejo de datos, factorías y logging estructurado

Un framework corporativo ejecuta los mismos flujos con cientos de combinaciones de datos, en paralelo, en varios entornos. Este módulo enseña a separar los datos de la lógica de los tests, a generar datos realistas y reproducibles, y a registrar lo que pasa en cada test de forma que un humano, o una herramienta, pueda reconstruir un fallo semanas después.

> **Nota:** Todos los ejemplos se verificaron con @faker-js/faker 10.6.0, csv-parse 7.0.3, exceljs 4.4.0 y winston 3.19.0 contra `https://www.saucedemo.com`.

La estructura de carpetas de este módulo es:

```text
data/
  saucedemo-users.json
  login-cases.csv
  login-cases.xlsx        ← lo genera scripts/create-excel-data.ts
factories/
  checkout-info.ts
fixtures/
  logger-fixture.ts
utils/
  data-loaders.ts
tests/modulo-12/
```

### 12.1 Pruebas guiadas por datos

**Concepto.** Una **prueba guiada por datos** (data-driven test) separa *qué* se prueba (la lógica del test, escrita una sola vez) de *con qué* se prueba (una tabla de casos guardada aparte). Agregar un caso nuevo es agregar una fila, no copiar un test.

**Bajo el capó.** Playwright descubre los tests **ejecutando el archivo** `.spec.ts` antes de correrlos: cada llamada a `test(...)` registra un test en una lista. Por eso puedes generar tests con un bucle `for` normal: cada vuelta registra un test independiente, con su propio título, su propio reporte y su propio reintento. Dos reglas se derivan de esto:

- **Los títulos deben ser únicos.** Dos tests con el mismo título en el mismo archivo producen el error `duplicate test title`. Incluye en el título algo de la fila.
- **Los datos deben estar disponibles al cargar el archivo.** Como el archivo es un módulo ES, puedes usar `await` en el nivel superior para leer datos asíncronos (como un Excel) antes del bucle.

### 12.2 Datos en JSON

```json
[
  { "username": "standard_user", "description": "usuario estándar", "canLogin": true },
  { "username": "locked_out_user", "description": "usuario bloqueado", "canLogin": false },
  { "username": "problem_user", "description": "usuario con defectos visuales", "canLogin": true },
  { "username": "performance_glitch_user", "description": "usuario con retrasos", "canLogin": true }
]
```

Guarda ese contenido como `data/saucedemo-users.json`. Con `"type": "module"` puedes importarlo directamente con un **atributo de importación**:

```ts
// tests/modulo-12/login-json.spec.ts
import { test, expect } from '@playwright/test';
import users from '../../data/saucedemo-users.json' with { type: 'json' };

for (const user of users) {
  test(`login de ${user.description} (${user.username})`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill(user.username);
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    if (user.canLogin) {
      await expect(page).toHaveURL(/inventory\.html/);
    } else {
      await expect(page.locator('[data-test="error"]')).toHaveText(
        'Epic sadface: Sorry, this user has been locked out.',
      );
    }
  });
}
```

`with { type: 'json' }` le dice a Node.js que el archivo es JSON y no código. TypeScript infiere el tipo de `users` a partir del contenido del archivo, así que `user.canLogin` ya es `boolean` sin escribir ninguna interfaz.

> **Nota:** El tipo inferido describe el JSON **tal como está hoy**. Si los datos vienen de un sistema externo que puede cambiar, valida su forma en tiempo de ejecución (con Zod, Módulo 2) en lugar de confiar en la inferencia.

### 12.3 Datos en CSV

Un CSV es fácil de editar en una hoja de cálculo por personas que no programan. Su trampa clásica: los valores que contienen comas deben ir **entre comillas**, o el parser los parte en dos columnas.

```csv
username,password,expectedError
locked_out_user,secret_sauce,"Epic sadface: Sorry, this user has been locked out."
standard_user,wrong_password,Epic sadface: Username and password do not match any user in this service
,secret_sauce,Epic sadface: Username is required
standard_user,,Epic sadface: Password is required
```

Guarda ese contenido como `data/login-cases.csv`. Los mensajes son los textos reales que muestra saucedemo en cada caso.

```ts
// utils/data-loaders.ts
import fs from 'node:fs';
import { parse } from 'csv-parse/sync';
import ExcelJS from 'exceljs';

export interface LoginCase {
  username: string;
  password: string;
  expectedError: string;
}

// Lee un CSV con encabezados y devuelve un objeto por fila.
export function readLoginCasesCsv(path: string): LoginCase[] {
  const content = fs.readFileSync(path, 'utf8');
  return parse(content, {
    columns: true, // la primera fila son los nombres de las propiedades
    skip_empty_lines: true, // ignora líneas en blanco al final del archivo
    trim: true, // quita espacios alrededor de cada valor
  }) as LoginCase[];
}

// Lee una hoja de Excel: la fila 1 son los encabezados, el resto son datos.
export async function readSheet(path: string, sheetName: string): Promise<Record<string, string>[]> {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(path);
  const sheet = workbook.getWorksheet(sheetName);
  if (!sheet) {
    throw new Error(`La hoja "${sheetName}" no existe en ${path}`);
  }

  const headers: string[] = [];
  sheet.getRow(1).eachCell((cell, column) => {
    headers[column] = cell.text;
  });

  const rows: Record<string, string>[] = [];
  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const record: Record<string, string> = {};
    headers.forEach((header, column) => {
      // cell.text devuelve siempre texto, aunque la celda sea número o fecha.
      record[header] = row.getCell(column).text;
    });
    rows.push(record);
  });
  return rows;
}
```

```ts
// tests/modulo-12/login-csv.spec.ts
import { test, expect } from '@playwright/test';
import { readLoginCasesCsv } from '../../utils/data-loaders.ts';

const cases = readLoginCasesCsv('data/login-cases.csv');

for (const [index, loginCase] of cases.entries()) {
  test(`caso CSV ${index + 1}: usuario "${loginCase.username}"`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    // fill('') deja el campo vacío, que es justo lo que prueban los casos sin usuario o sin contraseña.
    await page.getByPlaceholder('Username').fill(loginCase.username);
    await page.getByPlaceholder('Password').fill(loginCase.password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toHaveText(loginCase.expectedError);
  });
}
```

| Opción de `parse` | Efecto |
|---|---|
| `columns: true` | Usa la primera fila como nombres de propiedades y devuelve objetos |
| `skip_empty_lines: true` | Ignora líneas vacías, como el salto de línea final |
| `trim: true` | Quita espacios alrededor de cada valor |
| `cast: true` | Convierte los textos numéricos en números (`"42"` → `42`). No convierte booleanos (`"true"` sigue siendo texto) ni fechas (eso requiere además `cast_date: true`): esas conversiones las haces tú |
| `delimiter: ';'` | Para archivos exportados por Excel en configuración regional de español, que usa punto y coma |

> **Nota:** Las rutas como `'data/login-cases.csv'` son relativas a la carpeta desde donde ejecutas `npx playwright test`, que normalmente es la raíz del proyecto. Si necesitas una ruta relativa al archivo del test, usa `import.meta.dirname` (en ES modules no existe `__dirname`).

### 12.4 Datos en Excel con exceljs

Muchos equipos de QA reciben los casos de prueba en Excel. `exceljs` lee y escribe archivos `.xlsx` sin necesidad de tener Excel instalado.

**Escribir un libro.** Este script genera el archivo de datos que usará el test. En un proyecto real, el archivo lo crea el equipo de negocio; aquí lo generamos para que el ejemplo sea reproducible:

```ts
// scripts/create-excel-data.ts
import ExcelJS from 'exceljs';

const workbook = new ExcelJS.Workbook();
const sheet = workbook.addWorksheet('casos');

sheet.columns = [
  { header: 'username', key: 'username', width: 22 },
  { header: 'password', key: 'password', width: 18 },
  { header: 'expectedError', key: 'expectedError', width: 60 },
];

sheet.addRows([
  {
    username: 'locked_out_user',
    password: 'secret_sauce',
    expectedError: 'Epic sadface: Sorry, this user has been locked out.',
  },
  {
    username: 'standard_user',
    password: 'wrong_password',
    expectedError: 'Epic sadface: Username and password do not match any user in this service',
  },
]);

// Encabezados en negrita: los estilos se aplican celda por celda o por fila.
sheet.getRow(1).font = { bold: true };

await workbook.xlsx.writeFile('data/login-cases.xlsx');
console.log(`Hoja "${sheet.name}" escrita con ${sheet.rowCount - 1} casos`);
```

```bash
npx tsx scripts/create-excel-data.ts
```

```text
Hoja "casos" escrita con 2 casos
```

**Leer el libro y generar un test por fila.** Leer un Excel es asíncrono, y Playwright necesita los datos **antes** de registrar los tests. La solución es un `await` en el nivel superior del archivo:

```ts
// tests/modulo-12/login-excel.spec.ts
import { test, expect } from '@playwright/test';
import { readSheet } from '../../utils/data-loaders.ts';

// await de nivel superior: los datos se leen antes de registrar los tests.
const rows = await readSheet('data/login-cases.xlsx', 'casos');

for (const row of rows) {
  test(`caso Excel: ${row.username} / ${row.password}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill(row.username ?? '');
    await page.getByPlaceholder('Password').fill(row.password ?? '');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toHaveText(row.expectedError ?? '');
  });
}
```

> **Nota:** `row.username` tiene tipo `string` porque `Record<string, string>` promete un texto para cualquier clave, aunque una columna mal escrita en el Excel devuelva `undefined`. El `?? ''` protege el test de ese caso.

**Caso de uso para SDET.** El equipo de negocio mantiene la matriz de casos de un cálculo de tarifas en un Excel compartido. El framework lee la hoja en cada ejecución, genera un test por fila y, al terminar, escribe otro Excel con el resultado de cada caso (Ejercicio 3). El negocio revisa resultados en la herramienta que ya conoce, sin abrir el reporte de Playwright.

### 12.5 Datos dinámicos y reproducibles con Faker

**Concepto.** `@faker-js/faker` genera datos realistas: nombres, direcciones, correos, teléfonos, códigos postales. Evita los datos fijos repetidos, que esconden defectos (por ejemplo, un nombre con acento que rompe el backend) y provocan colisiones cuando varios tests crean el mismo usuario en paralelo.

**Bajo el capó: aleatorio, pero reproducible.** Faker no usa números realmente aleatorios: usa un **generador pseudoaleatorio**, una fórmula que produce una secuencia que *parece* aleatoria a partir de un número inicial llamado **semilla** (seed). Misma semilla, misma secuencia, mismos datos. Eso permite reproducir exactamente un fallo:

```ts
// scripts/faker-seed.ts
import { fakerES_MX } from '@faker-js/faker';

fakerES_MX.seed(2026);
console.log(fakerES_MX.person.fullName(), '|', fakerES_MX.location.city(), '|', fakerES_MX.internet.email());

// Misma semilla: el mismo nombre otra vez.
fakerES_MX.seed(2026);
console.log(fakerES_MX.person.fullName());
```

```bash
npx tsx scripts/faker-seed.ts
```

```text
Irene Ayala de Llamas I | Valle de México | Fernando.ValdezAmaya@hotmail.com
Irene Ayala de Llamas I
```

La salida es idéntica en cada ejecución y en cada computadora. Faker exporta una instancia por idioma: `faker` (inglés), `fakerES` (español de España) y `fakerES_MX` (español de México), entre otras. Cada una tiene su propio estado, así que la semilla se fija en la instancia que vas a usar.

**Semilla por test.** En un framework, la estrategia profesional es:

1. Usar una semilla distinta en cada test (para variar los datos y encontrar más defectos).
2. **Registrar** la semilla en el reporte.
3. Permitir forzarla con una variable de entorno para reproducir un fallo.

```ts
// tests/modulo-12/faker-seed.spec.ts
import { test, expect } from '@playwright/test';
import { fakerES_MX } from '@faker-js/faker';

test('genera un cliente reproducible', async ({}, testInfo) => {
  // FAKER_SEED permite reproducir un fallo; si no está definida, se usa una semilla nueva.
  const seed = Number(process.env.FAKER_SEED ?? Date.now() % 1_000_000);
  fakerES_MX.seed(seed);
  testInfo.annotations.push({ type: 'faker-seed', description: String(seed) });

  const customer = {
    name: fakerES_MX.person.fullName(),
    zip: fakerES_MX.location.zipCode('#####'),
  };

  expect(customer.name.length).toBeGreaterThan(0);
  expect(customer.zip).toMatch(/^\d{5}$/);
});
```

Si el test falla en CI, la anotación `faker-seed` aparece en el reporte. Para reproducir el fallo en tu computadora:

```bash
FAKER_SEED=482113 npx playwright test tests/modulo-12/faker-seed.spec.ts --project=chromium
```

### 12.6 Factorías y builders tipados

**Concepto.** Una **factoría** (factory) es una función que construye un objeto de prueba válido con valores por defecto y permite sobrescribir solo lo que el test necesita. Un **builder** hace lo mismo con una interfaz fluida: métodos encadenables `withX()` y un `build()` final. Ambos patrones resuelven el mismo problema: que cada test declare **solo los datos que le importan**, y que un cambio en el modelo (un campo obligatorio nuevo) se corrija en un único lugar.

```ts
// factories/checkout-info.ts
import { fakerES_MX } from '@faker-js/faker';

export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

// Factoría: valores válidos por defecto + sobrescrituras parciales.
export function buildCheckoutInfo(overrides: Partial<CheckoutInfo> = {}): CheckoutInfo {
  return {
    firstName: fakerES_MX.person.firstName(),
    lastName: fakerES_MX.person.lastName(),
    postalCode: fakerES_MX.location.zipCode('#####'),
    ...overrides,
  };
}

// Builder: la misma idea con una interfaz fluida.
export class CheckoutInfoBuilder {
  private info: CheckoutInfo = buildCheckoutInfo();

  withFirstName(firstName: string): this {
    this.info = { ...this.info, firstName };
    return this;
  }

  withoutFirstName(): this {
    this.info = { ...this.info, firstName: '' };
    return this;
  }

  withPostalCode(postalCode: string): this {
    this.info = { ...this.info, postalCode };
    return this;
  }

  build(): CheckoutInfo {
    // Devuelve una copia: modificar el resultado no altera el builder.
    return { ...this.info };
  }
}
```

`Partial<CheckoutInfo>` es el tipo con todas las propiedades opcionales (Módulo 2), y el operador de propagación `...overrides` reemplaza solo las que se pasan.

```ts
// tests/modulo-12/checkout-factory.spec.ts
import { test, expect, type Page } from '@playwright/test';
import { buildCheckoutInfo, CheckoutInfoBuilder, type CheckoutInfo } from '../../factories/checkout-info.ts';

async function goToCheckout(page: Page): Promise<void> {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
}

async function fillCheckout(page: Page, info: CheckoutInfo): Promise<void> {
  await page.locator('[data-test="firstName"]').fill(info.firstName);
  await page.locator('[data-test="lastName"]').fill(info.lastName);
  await page.locator('[data-test="postalCode"]').fill(info.postalCode);
  await page.getByRole('button', { name: 'Continue' }).click();
}

test('compra completa con datos generados por la factoría', async ({ page }) => {
  await goToCheckout(page);
  await fillCheckout(page, buildCheckoutInfo());
  await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $32.39');
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
});

test('el nombre es obligatorio (builder)', async ({ page }) => {
  await goToCheckout(page);
  const info = new CheckoutInfoBuilder().withoutFirstName().build();
  await fillCheckout(page, info);
  await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');
});
```

| Patrón | Ventaja | Cuándo preferirlo |
|---|---|---|
| Factoría con `overrides` | Corta, sin clases, fácil de componer | La mayoría de los modelos planos |
| Builder fluido | Métodos con nombre de negocio (`withoutFirstName`), validaciones en `build()` | Objetos con reglas o combinaciones inválidas frecuentes |

### 12.7 Logging estructurado con Winston

**Concepto.** Un **log estructurado** es un registro en formato de datos (normalmente JSON, una línea por evento) en lugar de texto libre. Cada línea tiene campos con nombre (`level`, `message`, `timestamp`, `testId`…), así que una herramienta (Kibana, Datadog, `jq`, o un agente de IA en el Módulo 18) puede filtrar, agrupar y correlacionar eventos.

**Bajo el capó: correlación.** Playwright ejecuta tests en paralelo en varios **workers** (procesos de Node.js). Si todos escriben texto libre en la misma consola, las líneas de distintos tests se entremezclan y es imposible saber cuál pertenece a cuál. La solución es que **cada línea lleve los identificadores de su contexto**: el título y el ID del test, el worker, el proyecto, el reintento y el paso. Winston lo resuelve con dos mecanismos:

- `defaultMeta`: campos que se agregan automáticamente a cada línea de un logger.
- `logger.child({ ... })`: un logger derivado que agrega campos extra (por ejemplo, el paso actual) sin perder los del padre.

**Niveles.** Winston usa por defecto los niveles de npm, de más a menos grave: `error`, `warn`, `info`, `http`, `verbose`, `debug`, `silly`. Un logger con `level: 'info'` escribe `error`, `warn` e `info`, e ignora el resto.

El fixture crea un logger por test, escribe un archivo JSON en la carpeta de salida del test y lo adjunta al reporte al terminar:

```ts
// fixtures/logger-fixture.ts
import { test as base } from '@playwright/test';
import winston from 'winston';

export const test = base.extend<{ log: winston.Logger }>({
  log: async ({}, use, testInfo) => {
    const logFile = testInfo.outputPath('test-log.jsonl');

    const logger = winston.createLogger({
      level: process.env.LOG_LEVEL ?? 'info',
      format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
      // Campos de correlación: aparecen en cada línea de este test.
      defaultMeta: {
        testId: testInfo.testId,
        title: testInfo.title,
        project: testInfo.project.name,
        worker: testInfo.workerIndex,
        retry: testInfo.retry,
      },
      transports: [
        new winston.transports.File({ filename: logFile }),
        // En consola solo advertencias y errores, para no inundar la salida.
        new winston.transports.Console({ level: 'warn' }),
      ],
    });

    await use(logger);

    // Cierra el logger y espera a que el archivo termine de escribirse antes de adjuntarlo.
    await new Promise<void>((resolve) => {
      logger.on('finish', () => resolve());
      logger.end();
    });
    await testInfo.attach('test-log', { path: logFile, contentType: 'application/x-ndjson' });
  },
});

export { expect } from '@playwright/test';

// Envuelve test.step: cada línea registrada dentro del paso lleva el campo "step".
export async function loggedStep<T>(
  log: winston.Logger,
  name: string,
  body: (stepLog: winston.Logger) => Promise<T>,
): Promise<T> {
  return test.step(name, async () => {
    const stepLog = log.child({ step: name });
    const start = Date.now();
    stepLog.info('paso iniciado');
    try {
      const result = await body(stepLog);
      stepLog.info('paso completado', { durationMs: Date.now() - start });
      return result;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      // Los errores de expect traen códigos de color ANSI para la terminal: se quitan del log.
      stepLog.error('paso fallido', { error: message.replace(/\u001b\[[0-9;]*m/g, '') });
      throw error;
    }
  });
}
```

```ts
// tests/modulo-12/logging.spec.ts
import { test, expect, loggedStep } from '../../fixtures/logger-fixture.ts';

test('login con logging estructurado', async ({ page, log }) => {
  await loggedStep(log, 'abrir la página de login', async () => {
    await page.goto('https://www.saucedemo.com');
  });

  await loggedStep(log, 'iniciar sesión', async (stepLog) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    stepLog.debug('credenciales escritas', { username: 'standard_user' });
    await page.getByRole('button', { name: 'Login' }).click();
  });

  await loggedStep(log, 'validar el inventario', async (stepLog) => {
    const items = page.locator('[data-test="inventory-item"]');
    // Primero la aserción web-first, que espera; después la lectura, que no espera.
    await expect(items).toHaveCount(6);
    stepLog.info('productos visibles', { count: await items.count() });
  });
});
```

> **Nota:** `locator.count()` **no espera**: devuelve cuántos elementos hay en ese instante. La primera versión de este ejemplo hacía `expect(await items.count()).toBe(6)` justo después del clic en **Login**, y falló de forma intermitente con `Expected: 6, Received: 0` porque el inventario aún no había cargado. Es una prueba inestable de manual: el remedio es `await expect(items).toHaveCount(6)`, que reintenta hasta que la condición se cumple (Módulo 5).

Cada línea del archivo `test-log.jsonl` adjunto es un evento JSON. Estas son tres líneas de una ejecución real; `durationMs`, `timestamp` y `testId` cambian en cada ejecución:

```text
{"level":"info","message":"paso iniciado","project":"chromium","retry":0,"step":"abrir la página de login","testId":"1bde3e3186dc4c8cb14a-cc2b61532324cfe10ebc","timestamp":"2026-11-28T19:35:30.626Z","title":"login con logging estructurado","worker":0}
{"durationMs":445,"level":"info","message":"paso completado","project":"chromium","retry":0,"step":"abrir la página de login","testId":"1bde3e3186dc4c8cb14a-cc2b61532324cfe10ebc","timestamp":"2026-11-28T19:35:31.071Z","title":"login con logging estructurado","worker":0}
{"durationMs":122,"level":"info","message":"paso completado","project":"chromium","retry":0,"step":"iniciar sesión","testId":"1bde3e3186dc4c8cb14a-cc2b61532324cfe10ebc","timestamp":"2026-11-28T19:35:31.193Z","title":"login con logging estructurado","worker":0}
```

Con `LOG_LEVEL=info` (el valor por defecto del fixture), la línea `debug` de "credenciales escritas" no se escribe. Con `LOG_LEVEL=debug npx playwright test ...` sí aparece.

Con un archivo así, una consulta como "todas las líneas `error` del worker 2 en el reintento 1" es un filtro de una línea en cualquier herramienta de logs.

> **Nota:** El `await` sobre el evento `finish` no es decorativo: Winston escribe en el archivo de forma asíncrona. Si adjuntas el archivo sin esperar, el reporte puede recibir un archivo incompleto o vacío.

| Transporte | Uso típico |
|---|---|
| `winston.transports.Console` | Advertencias y errores visibles durante la ejecución |
| `winston.transports.File` | Un archivo por test, adjunto al reporte |
| `winston.transports.Http` | Enviar los eventos a un colector central |
| `winston.transports.Stream` | Cualquier stream de Node.js, por ejemplo hacia otro proceso |

**Caso de uso para SDET.** Un test falla una vez de cada cincuenta en CI. El log adjunto muestra que, en los fallos, el paso "iniciar sesión" tarda más de 4 000 ms en el worker 3, mientras que en las ejecuciones exitosas tarda 600 ms. La correlación por worker y por paso apunta a un problema de rendimiento del entorno, no del test.

### 12.8 Formatos enterprise: ELK, Datadog y consola coloreada

**Concepto.** Un mismo evento de log tiene tres audiencias distintas: Elasticsearch/Kibana (ELK), Datadog y la persona que mira la terminal. Cada plataforma espera **nombres de campo distintos** para lo mismo: el nivel se llama `log.level` en ELK y `status` en Datadog. Si envías un JSON genérico, la plataforma lo indexa como texto libre y pierdes los filtros por nivel, servicio o entorno.

**Bajo el capó.** En Winston, un **format** es una función que transforma el objeto `info` (nivel, mensaje y metadatos) antes de que el transporte lo escriba. `winston.format.printf` te deja construir la línea final a mano, así que puedes renombrar campos para cada destino. La convención de ELK es **Elastic Common Schema (ECS)**: `@timestamp`, `log.level`, `service.name`, `service.environment` y un objeto `labels` para tus campos propios. Datadog reserva `status`, `service` y `env`.

```ts
// core/logging/enterprise-logger.ts
import winston from 'winston';

export type LogFormat = 'ecs' | 'datadog' | 'pretty';

export interface LogContext {
  service: string;
  environment: string;
  testTitle?: string;
  workerIndex?: number;
  step?: string;
}

// Elastic Common Schema (ECS): los nombres de campo que Kibana/Elasticsearch entienden sin mapeo extra.
const ecsFormat = winston.format.printf((info) => {
  const { level, message, timestamp, service, environment, testTitle, workerIndex, step, ...rest } = info;
  return JSON.stringify({
    '@timestamp': timestamp,
    'log.level': level,
    message,
    'service.name': service,
    'service.environment': environment,
    labels: { test_title: testTitle, worker_index: workerIndex, step },
    ...rest,
  });
});

// Datadog: espera "status" para el nivel y "service"/"env" como etiquetas reservadas.
const datadogFormat = winston.format.printf((info) => {
  const { level, message, timestamp, service, environment, ...rest } = info;
  return JSON.stringify({ timestamp, status: level, message, service, env: environment, ...rest });
});

// Consola para humanos: color por nivel, contexto corto entre corchetes.
const prettyFormat = winston.format.combine(
  winston.format.colorize({ level: true }),
  winston.format.printf((info) => {
    const ctx = [info.workerIndex !== undefined ? `w${String(info.workerIndex)}` : '', info.step ?? '']
      .filter(Boolean)
      .join(' · ');
    return `${String(info.timestamp)} ${info.level} ${ctx ? `[${ctx}] ` : ''}${String(info.message)}`;
  }),
);

export function createEnterpriseLogger(
  context: LogContext,
  format: LogFormat = (process.env.LOG_FORMAT as LogFormat | undefined) ?? 'pretty',
): winston.Logger {
  const formats: Record<LogFormat, winston.Logform.Format> = {
    ecs: ecsFormat,
    datadog: datadogFormat,
    pretty: prettyFormat,
  };
  return winston.createLogger({
    level: process.env.LOG_LEVEL ?? 'info',
    defaultMeta: context,
    format: winston.format.combine(winston.format.timestamp(), formats[format]),
    transports: [new winston.transports.Console()],
  });
}
```

El mismo evento, emitido en los tres formatos:

```ts
// scripts/demo-log-formats.ts
import { createEnterpriseLogger, type LogFormat } from '../core/logging/enterprise-logger.ts';

for (const format of ['ecs', 'datadog', 'pretty'] satisfies LogFormat[]) {
  const log = createEnterpriseLogger(
    { service: 'shop-e2e', environment: 'staging', testTitle: 'checkout completo', workerIndex: 2 },
    format,
  );
  log.child({ step: 'pagar' }).warn('el botón tardó en habilitarse', { waitedMs: 2140 });
}
```

Salida real de `npx tsx scripts/demo-log-formats.ts` (el `timestamp` cambia en cada ejecución):

```text
{"@timestamp":"2026-11-29T08:23:54.988Z","log.level":"warn","message":"el botón tardó en habilitarse","service.name":"shop-e2e","service.environment":"staging","labels":{"test_title":"checkout completo","worker_index":2,"step":"pagar"},"waitedMs":2140}
{"timestamp":"2026-11-29T08:23:54.990Z","status":"warn","message":"el botón tardó en habilitarse","service":"shop-e2e","env":"staging","step":"pagar","testTitle":"checkout completo","workerIndex":2,"waitedMs":2140}
2026-11-29T08:23:54.990Z warn [w2 · pagar] el botón tardó en habilitarse
```

En la terminal, la palabra `warn` de la última línea aparece en amarillo: `colorize` inserta códigos de color ANSI. Por eso el formato `pretty` es solo para consola; nunca lo envíes a un archivo que vaya a leer una máquina.

| `LOG_FORMAT` | Destino | Campo del nivel |
|---|---|---|
| `ecs` | Elasticsearch / Kibana (stack ELK) | `log.level` |
| `datadog` | Datadog Logs | `status` |
| `pretty` (por defecto) | Terminal local | texto con color |

> **Nota:** La plataforma de logs normalmente no recibe la salida de la consola directamente: en CI, un agente (Filebeat, el Datadog Agent) lee los archivos o la salida estándar del contenedor y los reenvía. Tu responsabilidad como SDET es que cada línea ya salga con los nombres de campo correctos.

**Caso de uso para SDET.** El equipo de plataforma centraliza los logs de producción en Kibana. Si la suite E2E emite en formato ECS, con `service.name: shop-e2e` y la etiqueta `worker_index`, puedes poner en el mismo tablero los errores del backend y los pasos de los tests, y ver en una sola línea de tiempo que el fallo del checkout coincidió con un error 503 del servicio de pagos.

### Ejercicios del módulo 12

#### Ejercicio 1 (básico): login negativo guiado por JSON

Crea `data/login-negative.json` con al menos tres casos de login fallido de saucedemo (usuario, contraseña y mensaje esperado) y un spec que genere un test por caso.

**Criterios de verificación:**

- Cada test tiene un título único que incluye el usuario.
- Agregar un cuarto caso al JSON agrega un cuarto test sin tocar el spec.
- Todos los tests pasan.

<details>
<summary>Solución</summary>

```json
[
  { "username": "locked_out_user", "password": "secret_sauce", "expectedError": "Epic sadface: Sorry, this user has been locked out." },
  { "username": "standard_user", "password": "wrong_password", "expectedError": "Epic sadface: Username and password do not match any user in this service" },
  { "username": "standard_user", "password": "", "expectedError": "Epic sadface: Password is required" }
]
```

```ts
// tests/modulo-12/ejercicio-1.spec.ts
import { test, expect } from '@playwright/test';
import cases from '../../data/login-negative.json' with { type: 'json' };

for (const [index, loginCase] of cases.entries()) {
  test(`login negativo ${index + 1}: ${loginCase.username || '(vacío)'}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill(loginCase.username);
    await page.getByPlaceholder('Password').fill(loginCase.password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toHaveText(loginCase.expectedError);
  });
}
```

Incluir el índice en el título garantiza títulos únicos aunque dos casos usen el mismo usuario, como pasa aquí con `standard_user`.

</details>

#### Ejercicio 2 (intermedio): CSV con conversión de tipos

Crea `data/cart-cases.csv` con las columnas `product`, `quantity` y `shouldShowBadge` (`true`/`false`). Escribe un lector que convierta `quantity` en `number` y `shouldShowBadge` en `boolean`, y un spec que, por cada fila, inicie sesión, agregue el producto si `quantity` es mayor que 0 y valide el contador del carrito.

**Criterios de verificación:**

- El lector devuelve objetos con tipos reales (`typeof row.quantity === 'number'`).
- Un valor como `"false"` se convierte en `false`, no en `true`.
- Los tests pasan con al menos dos filas: una con producto y otra sin él.

<details>
<summary>Solución</summary>

```csv
product,quantity,shouldShowBadge
sauce-labs-backpack,1,true
sauce-labs-bike-light,0,false
```

```ts
// utils/cart-cases.ts
import fs from 'node:fs';
import { parse } from 'csv-parse/sync';

export interface CartCase {
  product: string;
  quantity: number;
  shouldShowBadge: boolean;
}

export function readCartCases(path: string): CartCase[] {
  const records = parse(fs.readFileSync(path, 'utf8'), {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }) as Record<string, string>[];

  return records.map((record) => ({
    product: record.product ?? '',
    quantity: Number(record.quantity),
    // Boolean("false") sería true: se compara el texto explícitamente.
    shouldShowBadge: record.shouldShowBadge === 'true',
  }));
}
```

```ts
// tests/modulo-12/ejercicio-2.spec.ts
import { test, expect } from '@playwright/test';
import { readCartCases } from '../../utils/cart-cases.ts';

for (const cartCase of readCartCases('data/cart-cases.csv')) {
  test(`carrito con ${cartCase.quantity} × ${cartCase.product}`, async ({ page }) => {
    expect(typeof cartCase.quantity).toBe('number');

    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    if (cartCase.quantity > 0) {
      await page.locator(`[data-test="add-to-cart-${cartCase.product}"]`).click();
    }

    const badge = page.locator('[data-test="shopping-cart-badge"]');
    if (cartCase.shouldShowBadge) {
      await expect(badge).toHaveText(String(cartCase.quantity));
    } else {
      await expect(badge).toHaveCount(0);
    }
  });
}
```

`toHaveCount(0)` es la forma web-first de afirmar que un elemento **no existe**: reintenta hasta que desaparezca o se agote el tiempo.

</details>

#### Ejercicio 3 (intermedio): escribir los resultados en Excel

Agrega al spec de la sección 12.4 un `test.afterAll` que escriba `test-results/login-results.xlsx` con una fila por caso: usuario, estado (`passed`/`failed`) y duración en milisegundos.

**Criterios de verificación:**

- El archivo existe después de la ejecución y tiene una hoja llamada `resultados`.
- Tiene una fila de encabezados más una fila por test ejecutado.
- Funciona con un solo worker (`--workers=1`); explica por qué con varios workers no basta un `afterAll`.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-12/ejercicio-3.spec.ts
import { test, expect } from '@playwright/test';
import ExcelJS from 'exceljs';
import { readSheet } from '../../utils/data-loaders.ts';

const rows = await readSheet('data/login-cases.xlsx', 'casos');
const results: { username: string; status: string; durationMs: number }[] = [];

test.afterEach(async ({}, testInfo) => {
  results.push({
    username: String(testInfo.annotations.find((a) => a.type === 'username')?.description),
    status: testInfo.status ?? 'unknown',
    durationMs: testInfo.duration,
  });
});

test.afterAll(async () => {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('resultados');
  sheet.columns = [
    { header: 'username', key: 'username', width: 22 },
    { header: 'status', key: 'status', width: 10 },
    { header: 'durationMs', key: 'durationMs', width: 12 },
  ];
  sheet.addRows(results);
  await workbook.xlsx.writeFile('test-results/login-results.xlsx');
});

for (const row of rows) {
  test(`caso Excel con resultados: ${row.username}`, async ({ page }, testInfo) => {
    testInfo.annotations.push({ type: 'username', description: row.username ?? '' });
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill(row.username ?? '');
    await page.getByPlaceholder('Password').fill(row.password ?? '');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.locator('[data-test="error"]')).toHaveText(row.expectedError ?? '');
  });
}
```

```bash
npx playwright test tests/modulo-12/ejercicio-3.spec.ts --project=chromium --workers=1
```

Cada worker es un proceso independiente con su propia copia del arreglo `results`. Con varios workers, cada uno escribiría su propio archivo y el último sobrescribiría a los demás. Para consolidar resultados de todos los workers, la herramienta correcta es un **reporter personalizado** (Módulo 16), que corre en el proceso principal y recibe los resultados de todos.

</details>

#### Ejercicio 4 (reto): logging con semilla y reproducción de fallos

Combina el fixture de logging con Faker:

1. Crea un fixture `customer` que fije una semilla (desde `FAKER_SEED` o una nueva), la registre en el log con nivel `info` y en una anotación del reporte, y devuelva un `CheckoutInfo` de la factoría.
2. Escribe un test que haga el checkout completo de saucedemo con ese cliente, usando `loggedStep` para cada fase.

**Criterios de verificación:**

- El log adjunto contiene una línea con el campo `fakerSeed`.
- Ejecutar dos veces con `FAKER_SEED=2026` produce exactamente el mismo cliente (compruébalo en el log).
- El test llega a `Thank you for your order!`.

<details>
<summary>Solución</summary>

```ts
// fixtures/customer-fixture.ts
import { fakerES_MX } from '@faker-js/faker';
import { test as loggerTest } from './logger-fixture.ts';
import { buildCheckoutInfo, type CheckoutInfo } from '../factories/checkout-info.ts';

export const test = loggerTest.extend<{ customer: CheckoutInfo }>({
  customer: async ({ log }, use, testInfo) => {
    const seed = Number(process.env.FAKER_SEED ?? Date.now() % 1_000_000);
    fakerES_MX.seed(seed);
    testInfo.annotations.push({ type: 'faker-seed', description: String(seed) });

    const customer = buildCheckoutInfo();
    log.info('cliente generado', { fakerSeed: seed, customer });
    await use(customer);
  },
});

export { expect, loggedStep } from './logger-fixture.ts';
```

```ts
// tests/modulo-12/ejercicio-4.spec.ts
import { test, expect, loggedStep } from '../../fixtures/customer-fixture.ts';

test('checkout reproducible con semilla registrada', async ({ page, log, customer }) => {
  await loggedStep(log, 'login', async () => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
  });

  await loggedStep(log, 'agregar producto e ir al checkout', async () => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.getByRole('button', { name: 'Checkout' }).click();
  });

  await loggedStep(log, 'datos del cliente', async (stepLog) => {
    await page.locator('[data-test="firstName"]').fill(customer.firstName);
    await page.locator('[data-test="lastName"]').fill(customer.lastName);
    await page.locator('[data-test="postalCode"]').fill(customer.postalCode);
    stepLog.info('formulario completado', { postalCode: customer.postalCode });
    await page.getByRole('button', { name: 'Continue' }).click();
  });

  await loggedStep(log, 'finalizar compra', async () => {
    await page.getByRole('button', { name: 'Finish' }).click();
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
  });
});
```

```bash
FAKER_SEED=2026 npx playwright test tests/modulo-12/ejercicio-4.spec.ts --project=chromium
```

El fixture `customer` depende de `log`, así que Playwright crea primero el logger y luego el cliente; al terminar, los desmonta en orden inverso (el Módulo 13 explica este grafo de dependencias). Con la misma semilla, la línea `cliente generado` del log muestra el mismo nombre, apellido y código postal en cada ejecución.

</details>

---

## Módulo 13: Patrones de diseño de software y fixtures avanzados

Hasta ahora escribiste tests que hablan directamente con la página: `page.getByRole(...)`, `page.fill(...)`, `expect(...)`. Eso funciona para diez tests. Con quinientos tests, el mismo localizador aparece en cuarenta archivos, un cambio de diseño rompe media suite y nadie sabe qué test prepara qué datos. Este módulo enseña los patrones que convierten una colección de scripts en un **framework**: Page Object Model, componentes, Strategy, Factory, Execute-Around y, sobre todo, el motor de fixtures de Playwright, que es la pieza central de cualquier arquitectura seria.

> **Nota:** Todos los ejemplos usan [Sauce Demo](https://www.saucedemo.com), una tienda de práctica pública. Sus credenciales (`standard_user` / `secret_sauce`) son públicas y aparecen en su propia página de login.

### 13.1 Configuración base del módulo

Sauce Demo marca sus elementos con el atributo `data-test`, no con `data-testid` (el que Playwright usa por defecto en `getByTestId`). La opción `testIdAttribute` cambia ese atributo para todo el proyecto:

```ts
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

La estructura de carpetas que construirás en este módulo es la de un framework corporativo:

```text
├── auth/            # Estrategias de autenticación (patrón Strategy)
├── data/            # Usuarios y fábricas de datos (patrón Factory)
├── fixtures/        # test.extend: el contrato entre tests y framework
├── pages/           # Page Objects
│   └── components/  # Componentes reutilizables (header, tarjeta de producto)
├── utils/           # Helpers Execute-Around
└── tests/
```

### 13.2 Page Object Model tipado

**Concepto.** Un **Page Object** es una clase que representa una página (o una parte de ella) y expone **lo que el usuario puede hacer** en ella: `loginAs(user)`, `addToCart(product)`, `sortBy(order)`. El test deja de saber *cómo* se encuentra un botón y solo dice *qué* quiere lograr. Si mañana el botón de login cambia de `<input>` a `<button>`, cambias una línea en `LoginPage`, no cuarenta tests.

**Bajo el capó.** Un `Locator` de Playwright es **perezoso**: crearlo no toca el navegador. `page.getByRole('button', { name: 'Login' })` solo guarda una descripción de la búsqueda; el navegador la resuelve cada vez que ejecutas una acción (`click`) o una aserción (`toBeVisible`). Por eso puedes declarar todos los localizadores como propiedades `readonly` en el constructor, antes de que la página exista: no hay riesgo de "elemento obsoleto" (*stale element*), el error clásico de Selenium, porque Playwright nunca guarda una referencia a un nodo del DOM.

Las reglas de un buen Page Object:

| Regla | Por qué |
|---|---|
| Expone acciones de negocio (`loginAs`), no acciones de bajo nivel (`clickLoginButton`) | El test se lee como un caso de uso |
| Los localizadores son `readonly` y se crean en el constructor | Son perezosos: crearlos es gratis y siempre están frescos |
| **No contiene aserciones de negocio** (`expect(total).toBe(...)`) | El Page Object describe la página; el test decide qué es correcto |
| Puede esperar a que la página esté lista (`waitUntilLoaded`) | Encapsula la sincronización, no la verificación |
| Devuelve datos o el siguiente Page Object | Permite componer flujos tipados |

> **Nota:** La regla "sin aserciones" admite una excepción: una espera de sincronización como `await expect(this.title).toBeVisible()` dentro de `waitUntilLoaded()` no verifica una regla de negocio, solo garantiza que la página cargó. Eso sí pertenece al Page Object.

#### Los datos de prueba

Primero, los usuarios. `as const` congela los valores y `satisfies` comprueba que cada uno cumple el tipo `Credentials` sin perder los tipos literales:

```ts
// data/users.ts
export type Credentials = {
  readonly username: string;
  readonly password: string;
};

export const USERS = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
  problem: { username: 'problem_user', password: 'secret_sauce' },
} as const satisfies Record<string, Credentials>;
```

#### Componentes: objetos para partes de la página

**Concepto.** Una página real no es un bloque: tiene un header, un menú, tarjetas de producto que se repiten. Un **Component Object** modela una de esas partes y recibe un `Locator` raíz en lugar de la `Page` completa. Todo lo que busca, lo busca **dentro** de esa raíz, así que el mismo componente sirve para la tarjeta número uno o la número seis.

```ts
// pages/components/header-component.ts
import type { Locator } from '@playwright/test';

export class HeaderComponent {
  readonly root: Locator;
  readonly menuButton: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(root: Locator) {
    this.root = root;
    this.menuButton = root.getByRole('button', { name: 'Open Menu' });
    this.cartLink = root.getByTestId('shopping-cart-link');
    this.cartBadge = root.getByTestId('shopping-cart-badge');
  }

  // El badge no existe cuando el carrito está vacío: count() devuelve 0 sin esperar.
  async cartCount(): Promise<number> {
    if ((await this.cartBadge.count()) === 0) return 0;
    return Number(await this.cartBadge.textContent());
  }
}
```

```ts
// pages/components/product-card.ts
import type { Locator } from '@playwright/test';

export class ProductCard {
  readonly root: Locator;
  readonly name: Locator;
  readonly price: Locator;
  readonly addButton: Locator;
  readonly removeButton: Locator;

  constructor(root: Locator) {
    this.root = root;
    this.name = root.getByTestId('inventory-item-name');
    this.price = root.getByTestId('inventory-item-price');
    this.addButton = root.getByRole('button', { name: 'Add to cart' });
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  async addToCart(): Promise<void> {
    await this.addButton.click();
  }

  async remove(): Promise<void> {
    await this.removeButton.click();
  }

  async priceValue(): Promise<number> {
    const text = await this.price.textContent();
    return Number(text?.replace('$', ''));
  }
}
```

> **Nota:** Fíjate en que los Page Objects de este módulo declaran sus propiedades y las asignan en el constructor (`this.root = root`), en lugar de usar la forma corta `constructor(private readonly root: Locator)` (*parameter properties*). Playwright ejecuta ambas formas, pero el Módulo 14 importa estas mismas clases desde Cucumber, que corre sobre la ejecución nativa de TypeScript de Node.js, y esa ejecución no soporta *parameter properties*. Escribir la forma larga hace que tus Page Objects funcionen con cualquier runner.

#### La página base

**Concepto.** Todas las páginas comparten cosas: una ruta, el header, la forma de abrirse. Una **clase abstracta** reúne ese código común y obliga a cada página a completar lo que solo ella sabe.

```ts
// pages/base-page.ts
import type { Page } from '@playwright/test';
import { HeaderComponent } from './components/header-component.ts';

export abstract class BasePage {
  readonly page: Page;
  readonly header: HeaderComponent;
  // Cada página concreta declara su ruta relativa a baseURL.
  protected abstract readonly path: string;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderComponent(page.getByTestId('primary-header'));
  }

  // "this" como tipo de retorno: LoginPage.open() devuelve LoginPage, no BasePage.
  async open(): Promise<this> {
    await this.page.goto(this.path);
    await this.waitUntilLoaded();
    return this;
  }

  abstract waitUntilLoaded(): Promise<void>;
}
```

`Promise<this>` es un detalle de tipado importante: gracias al **tipo polimórfico `this`**, `await new InventoryPage(page).open()` devuelve un `InventoryPage` con todos sus métodos, no un `BasePage` genérico.

#### Las páginas concretas

```ts
// pages/login-page.ts
import { expect, type Locator, type Page } from '@playwright/test';
import type { Credentials } from '../data/users.ts';
import { BasePage } from './base-page.ts';
import { InventoryPage } from './inventory-page.ts';

export class LoginPage extends BasePage {
  protected readonly path = '/';
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByTestId('error');
  }

  async waitUntilLoaded(): Promise<void> {
    await expect(this.loginButton).toBeVisible();
  }

  async submit(user: Credentials): Promise<void> {
    await this.username.fill(user.username);
    await this.password.fill(user.password);
    await this.loginButton.click();
  }

  // Interfaz fluida: el login correcto lleva al inventario.
  async loginAs(user: Credentials): Promise<InventoryPage> {
    await this.submit(user);
    const inventory = new InventoryPage(this.page);
    await inventory.waitUntilLoaded();
    return inventory;
  }

  // El login fallido se queda en esta página y devuelve el mensaje.
  async loginExpectingError(user: Credentials): Promise<string> {
    await this.submit(user);
    await expect(this.errorMessage).toBeVisible();
    return (await this.errorMessage.textContent()) ?? '';
  }
}
```

```ts
// pages/inventory-page.ts
import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base-page.ts';
import { CartPage } from './cart-page.ts';
import { ProductCard } from './components/product-card.ts';
import { LoginPage } from './login-page.ts';

export type SortOrder = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage extends BasePage {
  protected readonly path = '/inventory.html';
  readonly title: Locator;
  readonly items: Locator;
  readonly sortSelect: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.getByTestId('title');
    this.items = page.getByTestId('inventory-item');
    this.sortSelect = page.getByTestId('product-sort-container');
  }

  async waitUntilLoaded(): Promise<void> {
    await expect(this.title).toHaveText('Products');
  }

  product(name: string): ProductCard {
    return new ProductCard(this.items.filter({ hasText: name }));
  }

  async sortBy(order: SortOrder): Promise<this> {
    await this.sortSelect.selectOption(order);
    return this;
  }

  async productNames(): Promise<string[]> {
    return this.items.getByTestId('inventory-item-name').allTextContents();
  }

  async prices(): Promise<number[]> {
    const texts = await this.items.getByTestId('inventory-item-price').allTextContents();
    return texts.map((text) => Number(text.replace('$', '')));
  }

  async openCart(): Promise<CartPage> {
    await this.header.cartLink.click();
    const cart = new CartPage(this.page);
    await cart.waitUntilLoaded();
    return cart;
  }

  async logout(): Promise<LoginPage> {
    await this.header.menuButton.click();
    await this.page.getByTestId('logout-sidebar-link').click();
    const login = new LoginPage(this.page);
    await login.waitUntilLoaded();
    return login;
  }
}
```

```ts
// pages/cart-page.ts
import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base-page.ts';
import { CheckoutInfoPage } from './checkout-pages.ts';

export class CartPage extends BasePage {
  protected readonly path = '/cart.html';
  readonly title: Locator;
  readonly items: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.getByTestId('title');
    this.items = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async waitUntilLoaded(): Promise<void> {
    await expect(this.title).toHaveText('Your Cart');
  }

  async itemNames(): Promise<string[]> {
    return this.items.getByTestId('inventory-item-name').allTextContents();
  }

  async checkout(): Promise<CheckoutInfoPage> {
    await this.checkoutButton.click();
    const info = new CheckoutInfoPage(this.page);
    await info.waitUntilLoaded();
    return info;
  }
}
```

```ts
// pages/checkout-pages.ts
import { expect, type Locator, type Page } from '@playwright/test';
import type { Customer } from '../data/customer-factory.ts';
import { BasePage } from './base-page.ts';

export class CheckoutInfoPage extends BasePage {
  protected readonly path = '/checkout-step-one.html';
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.postalCode = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.errorMessage = page.getByTestId('error');
  }

  async waitUntilLoaded(): Promise<void> {
    await expect(this.firstName).toBeVisible();
  }

  async fill(customer: Customer): Promise<void> {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.postalCode.fill(customer.postalCode);
    await this.continueButton.click();
  }

  async continueWith(customer: Customer): Promise<CheckoutOverviewPage> {
    await this.fill(customer);
    const overview = new CheckoutOverviewPage(this.page);
    await overview.waitUntilLoaded();
    return overview;
  }
}

export class CheckoutOverviewPage extends BasePage {
  protected readonly path = '/checkout-step-two.html';
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;

  constructor(page: Page) {
    super(page);
    this.subtotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  async waitUntilLoaded(): Promise<void> {
    await expect(this.total).toBeVisible();
  }

  // "Total: $32.39" -> 32.39
  async totalValue(): Promise<number> {
    const text = (await this.total.textContent()) ?? '';
    return Number(text.replace(/[^0-9.]/g, ''));
  }

  async finish(): Promise<CheckoutCompletePage> {
    await this.finishButton.click();
    const complete = new CheckoutCompletePage(this.page);
    await complete.waitUntilLoaded();
    return complete;
  }
}

export class CheckoutCompletePage extends BasePage {
  protected readonly path = '/checkout-complete.html';
  readonly completeHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.completeHeader = page.getByTestId('complete-header');
  }

  async waitUntilLoaded(): Promise<void> {
    await expect(this.completeHeader).toBeVisible();
  }
}
```

#### El primer test con Page Objects

```ts
// tests/modulo-13/pom-basico.spec.ts
import { expect, test } from '@playwright/test';
import { USERS } from '../../data/users.ts';
import { LoginPage } from '../../pages/login-page.ts';

test('un usuario bloqueado ve el mensaje de error', async ({ page }) => {
  const login = await new LoginPage(page).open();
  const error = await login.loginExpectingError(USERS.lockedOut);

  // La aserción de negocio vive en el test, no en el Page Object.
  expect(error).toBe('Epic sadface: Sorry, this user has been locked out.');
});

test('ordenar por precio ascendente', async ({ page }) => {
  const login = await new LoginPage(page).open();
  const inventory = await login.loginAs(USERS.standard);

  await inventory.sortBy('lohi');

  const prices = await inventory.prices();
  expect(prices).toEqual(prices.toSorted((a, b) => a - b));
  expect(prices[0]).toBe(7.99);
});
```

#### Page Object fluido

**Concepto.** En una **interfaz fluida** (*fluent interface*), cada método devuelve el objeto con el que continúa el flujo: `loginAs` devuelve el inventario, `openCart` devuelve el carrito, `checkout` devuelve el formulario. El tipo de retorno documenta la navegación de la aplicación, y el compilador impide llamar a `finish()` en una página donde ese botón no existe.

```ts
// tests/modulo-13/fluent-checkout.spec.ts
import { expect, test } from '@playwright/test';
import { USERS } from '../../data/users.ts';
import { LoginPage } from '../../pages/login-page.ts';

test('compra completa con interfaz fluida', async ({ page }) => {
  const login = await new LoginPage(page).open();
  const inventory = await login.loginAs(USERS.standard);

  await inventory.product('Sauce Labs Backpack').addToCart();
  expect(await inventory.header.cartCount()).toBe(1);

  const cart = await inventory.openCart();
  expect(await cart.itemNames()).toEqual(['Sauce Labs Backpack']);

  const info = await cart.checkout();
  const overview = await info.continueWith({ firstName: 'Ana', lastName: 'López', postalCode: '44100' });

  // Backpack $29.99 + impuesto $2.40
  expect(await overview.totalValue()).toBe(32.39);

  const complete = await overview.finish();
  await expect(complete.completeHeader).toHaveText('Thank you for your order!');
});
```

> **Nota:** Con métodos `async`, cada paso del flujo necesita su propio `await`. Encadenar todo en una sola expresión (`(await (await login.loginAs(u)).openCart()).checkout()`) compila, pero se vuelve ilegible. La forma de arriba, una variable por página, es la que usan los equipos profesionales: cada línea es un paso del caso de uso y el tipo de cada variable te dice en qué página estás.

### 13.3 Patrón Factory: fábricas de datos y de páginas

**Concepto.** Una **fábrica** (*Factory*) es una función o clase cuyo único trabajo es **crear objetos** listos para usar. En automatización aparece en dos formas:

- **Fábrica de datos:** genera datos de prueba válidos y únicos, y te deja sobrescribir solo el campo que le importa a tu test.
- **Fábrica de páginas:** crea los Page Objects bajo demanda, para que los tests no repitan `new LoginPage(page)` en cada línea.

#### Fábrica de datos con Faker

```ts
// data/customer-factory.ts
import { fakerES_MX as faker } from '@faker-js/faker';

export type Customer = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

// Valores aleatorios válidos por defecto; el test solo fija lo que le importa.
export function buildCustomer(overrides: Partial<Customer> = {}): Customer {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode('#####'),
    ...overrides,
  };
}

// Misma semilla, mismos datos: indispensable para reproducir un fallo.
export function seedCustomers(seed: number): void {
  faker.seed(seed);
}
```

**Bajo el capó.** Faker no genera datos "realmente" aleatorios: usa un generador pseudoaleatorio. Con la misma **semilla** (*seed*), produce exactamente la misma secuencia. Este script lo demuestra:

```ts
// scripts/semilla-faker.ts
import { buildCustomer, seedCustomers } from '../data/customer-factory.ts';

seedCustomers(7);
console.log(buildCustomer());
seedCustomers(7);
console.log(buildCustomer());
console.log(buildCustomer({ postalCode: '' }));
```

```bash
npx tsx scripts/semilla-faker.ts
```

```text
{ firstName: 'Paola', lastName: 'Zamora Mena', postalCode: '50246' }
{ firstName: 'Paola', lastName: 'Zamora Mena', postalCode: '50246' }
{
  firstName: 'Gregorio',
  lastName: 'Valverde Cervantes',
  postalCode: ''
}
```

> **Caso de uso para SDET:** Cuando un test con datos aleatorios falla en CI, lo primero que necesitas es reproducir **exactamente** esos datos. Registra la semilla en el reporte (por ejemplo, `seedCustomers(testInfo.workerIndex * 1000 + testInfo.repeatEachIndex)` y un `testInfo.annotations.push(...)` con el valor) y podrás repetir el fallo en tu máquina.

#### Fábrica de páginas

```ts
// pages/page-factory.ts
import type { Page } from '@playwright/test';
import { CartPage } from './cart-page.ts';
import { CheckoutInfoPage } from './checkout-pages.ts';
import { InventoryPage } from './inventory-page.ts';
import { LoginPage } from './login-page.ts';

// Crea cada Page Object la primera vez que se pide y lo reutiliza después.
export class PageFactory {
  readonly #page: Page;
  #login?: LoginPage;
  #inventory?: InventoryPage;
  #cart?: CartPage;
  #checkoutInfo?: CheckoutInfoPage;

  constructor(page: Page) {
    this.#page = page;
  }

  get login(): LoginPage {
    return (this.#login ??= new LoginPage(this.#page));
  }

  get inventory(): InventoryPage {
    return (this.#inventory ??= new InventoryPage(this.#page));
  }

  get cart(): CartPage {
    return (this.#cart ??= new CartPage(this.#page));
  }

  get checkoutInfo(): CheckoutInfoPage {
    return (this.#checkoutInfo ??= new CheckoutInfoPage(this.#page));
  }
}
```

`??=` asigna solo si el campo está vacío (`undefined`), así que cada página se construye una sola vez por test. Construir un Page Object es barato (los localizadores son perezosos), pero la fábrica aporta algo más valioso: **un único punto de entrada**. El test escribe `pages.cart` y no necesita importar ocho clases.

### 13.4 Patrón Strategy para autenticación

**Concepto.** El patrón **Strategy** define una familia de algoritmos intercambiables detrás de una misma interfaz. El código que los usa no sabe cuál recibe. Para autenticación es perfecto, porque hay varias formas legítimas de "estar logueado":

| Estrategia | Cómo autentica | Velocidad | Úsala cuando |
|---|---|---|---|
| UI | Llena el formulario de login | Lenta (carga la página de login) | El login **es** lo que pruebas |
| Cookie / token | Inyecta la sesión directamente en el contexto | Muy rápida | El login es solo un requisito previo |
| `storageState` | Carga cookies y storage guardados por un setup | Muy rápida | Muchos tests comparten el mismo usuario (Módulo 9) |

**Bajo el capó.** Sauce Demo guarda la sesión en una cookie llamada `session-username` cuyo valor es el nombre del usuario. Lo comprobamos inspeccionando las cookies tras un login real: `session-username=standard_user`, dominio `www.saucedemo.com`. Inyectar esa cookie con `context.addCookies()` antes de navegar produce exactamente el mismo estado que el formulario, sin cargar la página de login.

```ts
// auth/auth-strategies.ts
import type { Page } from '@playwright/test';
import type { Credentials } from '../data/users.ts';
import { LoginPage } from '../pages/login-page.ts';

export interface AuthStrategy {
  readonly name: string;
  authenticate(page: Page, user: Credentials): Promise<void>;
}

export class UiLoginStrategy implements AuthStrategy {
  readonly name = 'ui';

  async authenticate(page: Page, user: Credentials): Promise<void> {
    const login = await new LoginPage(page).open();
    await login.loginAs(user);
  }
}

export class CookieSessionStrategy implements AuthStrategy {
  readonly name = 'cookie';

  async authenticate(page: Page, user: Credentials): Promise<void> {
    // Mismo estado que deja el login por UI, sin pasar por el formulario.
    await page.context().addCookies([
      { name: 'session-username', value: user.username, domain: 'www.saucedemo.com', path: '/' },
    ]);
  }
}

export type AuthStrategyName = 'ui' | 'cookie';

export const AUTH_STRATEGIES: Record<AuthStrategyName, AuthStrategy> = {
  ui: new UiLoginStrategy(),
  cookie: new CookieSessionStrategy(),
};
```

```ts
// tests/modulo-13/strategy-auth.spec.ts
import { expect, test } from '@playwright/test';
import { AUTH_STRATEGIES } from '../../auth/auth-strategies.ts';
import { USERS } from '../../data/users.ts';
import { InventoryPage } from '../../pages/inventory-page.ts';

for (const strategy of Object.values(AUTH_STRATEGIES)) {
  test(`el inventario es accesible con la estrategia "${strategy.name}"`, async ({ page }) => {
    await strategy.authenticate(page, USERS.standard);

    const inventory = await new InventoryPage(page).open();
    expect(await inventory.productNames()).toHaveLength(6);
  });
}
```

El mismo test corre dos veces, una por estrategia, y el código del test no cambia. Ese es el valor del patrón: añadir una tercera estrategia (por ejemplo, una que obtenga un token de una API) no toca ningún test.

> **Nota:** La estrategia por cookie **salta la validación de contraseña**: Sauce Demo confía en la cookie. Es una buena demostración de por qué los equipos de seguridad piden que la sesión dependa de un token firmado por el servidor. Para tu suite, la regla es simple: usa la estrategia rápida en todos los tests **excepto** en los que prueban el propio login.

### 13.5 Patrón Execute-Around

**Concepto.** Hay operaciones que siempre necesitan un "antes" y un "después": abrir y cerrar un contexto, iniciar y detener un trace, crear y borrar un dato. El patrón **Execute-Around** pone ese par en una función que recibe **tu acción** como callback y garantiza, con `try`/`finally`, que el "después" ocurra aunque la acción falle.

**Bajo el capó.** `finally` se ejecuta tanto si el bloque `try` termina bien como si lanza un error; el error sigue propagándose después de `finally`. Así, un test que falla a mitad del flujo igual cierra su contexto y guarda su trace, que es justo cuando más lo necesitas.

```ts
// utils/execute-around.ts
import type { Browser, BrowserContext, BrowserContextOptions, Page, TestInfo } from '@playwright/test';

// Abre un contexto aislado, ejecuta la acción y lo cierra siempre.
export async function withNewSession<T>(
  browser: Browser,
  options: BrowserContextOptions,
  action: (page: Page) => Promise<T>,
): Promise<T> {
  const context = await browser.newContext(options);
  try {
    return await action(await context.newPage());
  } finally {
    await context.close();
  }
}

// Graba un trace de la acción y lo adjunta al reporte, pase o falle.
export async function withTracing<T>(
  context: BrowserContext,
  testInfo: TestInfo,
  name: string,
  action: () => Promise<T>,
): Promise<T> {
  await context.tracing.start({ screenshots: true, snapshots: true });
  try {
    return await action();
  } finally {
    const path = testInfo.outputPath(`${name}.zip`);
    await context.tracing.stop({ path });
    await testInfo.attach(name, { path, contentType: 'application/zip' });
  }
}
```

```ts
// tests/modulo-13/execute-around.spec.ts
import { expect, test } from '@playwright/test';
import { AUTH_STRATEGIES } from '../../auth/auth-strategies.ts';
import { USERS } from '../../data/users.ts';
import { InventoryPage } from '../../pages/inventory-page.ts';
import { withNewSession, withTracing } from '../../utils/execute-around.ts';

// Este archivo graba sus propios traces con withTracing: desactiva el trace automático.
test.use({ trace: 'off' });

test('dos usuarios en sesiones aisladas, con trace del segundo', async ({ browser, baseURL }, testInfo) => {
  // Primer usuario: un contexto que se cierra solo al terminar.
  const standardCount = await withNewSession(browser, { baseURL }, async (page) => {
    await AUTH_STRATEGIES.cookie.authenticate(page, USERS.standard);
    const inventory = await new InventoryPage(page).open();
    await inventory.product('Sauce Labs Onesie').addToCart();
    return inventory.header.cartCount();
  });

  // Segundo usuario: contexto nuevo, carrito vacío, y su trace adjunto al reporte.
  const problemCount = await withNewSession(browser, { baseURL }, async (page) =>
    withTracing(page.context(), testInfo, 'sesion-problem-user', async () => {
      await AUTH_STRATEGIES.cookie.authenticate(page, USERS.problem);
      const inventory = await new InventoryPage(page).open();
      return inventory.header.cartCount();
    }),
  );

  expect(standardCount).toBe(1);
  expect(problemCount).toBe(0);
  expect(testInfo.attachments.map((attachment) => attachment.name)).toContain('sesion-problem-user');
});
```

> **Nota:** `browser.newContext()` no hereda las opciones de `use` del `playwright.config.ts` (por ejemplo, `baseURL`): por eso el test pide la fixture `baseURL` y la pasa explícitamente. `testIdAttribute`, en cambio, sí aplica, porque Playwright lo registra en el motor de selectores de todo el worker.

**Por qué el `test.use({ trace: 'off' })`.** Cuando la configuración graba traces (`trace: 'on'`, `'retain-on-failure'`…), Playwright inicia el tracing en **todos** los contextos que se crean durante el test, incluso los que abres tú con `browser.newContext()`. Sin esa línea, `withTracing` falla al primer paso:

```text
Error: tracing.start: Tracing has been already started
```

Es un buen ejemplo de por qué un helper Execute-Around debe documentar sus precondiciones: este necesita un contexto **sin** tracing activo.

#### Dos helpers más: `withIsolatedPage` y `timedStep`

El mismo patrón resuelve otras dos necesidades frecuentes:

- **`withIsolatedPage`**: como `withNewSession`, pero si la acción falla **toma una captura antes de cerrar el contexto**. El orden importa: dentro de `finally`, después de `context.close()`, la página ya no existe y no hay nada que fotografiar.
- **`timedStep`**: envuelve `test.step` y mide su duración. Si el paso supera su presupuesto, agrega una **anotación** al test (`test.info().annotations`), que aparece en el reporte HTML sin hacer fallar el test. Sirve para detectar degradaciones de rendimiento antes de que se conviertan en timeouts.

```ts
// utils/execute-around-extra.ts
import { test, type Browser, type BrowserContextOptions, type Page, type TestInfo } from '@playwright/test';

// Página aislada: si la acción falla, adjunta una captura ANTES de cerrar el contexto.
export async function withIsolatedPage<T>(
  browser: Browser,
  testInfo: TestInfo,
  action: (page: Page) => Promise<T>,
  options: BrowserContextOptions = {},
): Promise<T> {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  try {
    return await action(page);
  } catch (error) {
    // Después de close() ya no hay página que fotografiar: la evidencia se toma aquí.
    await testInfo.attach('pagina-aislada-al-fallar', {
      body: await page.screenshot(),
      contentType: 'image/png',
    });
    throw error;
  } finally {
    await context.close();
  }
}

// Paso con presupuesto de tiempo: aparece en el reporte y deja una anotación si se excede.
export async function timedStep<T>(name: string, budgetMs: number, action: () => Promise<T>): Promise<T> {
  return test.step(name, async () => {
    const start = performance.now();
    try {
      return await action();
    } finally {
      const elapsed = Math.round(performance.now() - start);
      if (elapsed > budgetMs) {
        test.info().annotations.push({
          type: 'slow-step',
          description: `${name}: ${elapsed} ms (presupuesto ${budgetMs} ms)`,
        });
      }
    }
  });
}
```

```ts
// tests/modulo-13/execute-around-extra.spec.ts
import { expect, test } from '@playwright/test';
import { timedStep, withIsolatedPage } from '../../utils/execute-around-extra.ts';

test('withIsolatedPage adjunta evidencia cuando la acción falla', async ({ browser, baseURL }, testInfo) => {
  await expect(
    withIsolatedPage(
      browser,
      testInfo,
      async (page) => {
        await page.goto('/');
        // Un localizador que no existe: el clic agota su timeout y lanza.
        await page.getByRole('button', { name: 'No existe' }).click({ timeout: 1_000 });
      },
      { baseURL },
    ),
  ).rejects.toThrow('locator.click: Timeout 1000ms exceeded');

  expect(testInfo.attachments.map((attachment) => attachment.name)).toContain('pagina-aislada-al-fallar');
});

test('timedStep anota los pasos que exceden su presupuesto', async ({ page }) => {
  await timedStep('abrir el login', 10_000, async () => {
    await page.goto('/');
  });
  // Presupuesto imposible a propósito: 1 ms.
  await timedStep('iniciar sesión', 1, async () => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByTestId('inventory-list')).toBeVisible();
  });

  const slow = test.info().annotations.filter((annotation) => annotation.type === 'slow-step');
  expect(slow).toHaveLength(1);
  expect(slow[0]?.description).toMatch(/^iniciar sesión: \d+ ms \(presupuesto 1 ms\)$/);
});
```

Los dos tests pasan. En el primero, `rejects.toThrow` comprueba que el error original (`locator.click: Timeout 1000ms exceeded`) sigue propagándose después de adjuntar la captura: el helper agrega evidencia, pero **nunca se traga el error**. En el segundo, el presupuesto imposible de 1 ms produce exactamente una anotación `slow-step`, con la duración real medida.

> **Nota:** Usa `test.info()` cuando un helper necesita el `TestInfo` del test en curso y no quieres pasarlo como parámetro. Solo funciona mientras un test se está ejecutando; llamado fuera de un test, lanza un error.

### 13.6 Fixtures a fondo con `test.extend`

**Concepto.** Una **fixture** es un recurso que un test necesita, junto con su preparación y su limpieza: una página, un usuario autenticado, un cliente de API, un registro en la base de datos. En lugar de `beforeEach`/`afterEach` con variables compartidas, el test **declara** lo que necesita en sus parámetros (`async ({ inventory, customer }) => ...`) y Playwright se encarga de crearlo antes y destruirlo después.

La forma de una fixture siempre es la misma:

```ts
// fixtures/anatomia-fixture.ts
import { test as base } from '@playwright/test';

export const test = base.extend<{ token: string }>({
  token: async ({}, use, testInfo) => {
    // 1. Preparación: se ejecuta ANTES del test.
    const value = `token-${testInfo.workerIndex}-${Date.now()}`;
    console.log(`creado ${value}`);

    // 2. Entrega: el test corre mientras este await está pendiente.
    await use(value);

    // 3. Limpieza: se ejecuta DESPUÉS del test, aunque haya fallado.
    console.log(`revocado ${value}`);
  },
});
```

**Bajo el capó.** `use()` es una promesa que **no se resuelve hasta que el test termina**. Playwright llama a tu función, espera a que llegue a `use(valor)`, le entrega `valor` al test, ejecuta el test y, solo entonces, resuelve la promesa de `use`, con lo que tu función continúa con la limpieza. Es el patrón Execute-Around de la sección anterior, pero gestionado por el runner: tú escribes el "antes" y el "después", y Playwright pone el test en medio.

#### Ámbitos: `test` y `worker`

| | Ámbito `test` (por defecto) | Ámbito `worker` |
|---|---|---|
| Se crea | Una vez **por test** que la usa | Una vez **por proceso worker** que la usa |
| Se destruye | Al terminar ese test | Al terminar el worker (después de su último test) |
| Ejemplos | `page`, `context`, un usuario creado para el test | Un cliente de API autenticado, un catálogo leído una vez, una conexión a BD |
| Puede depender de | Fixtures de test y de worker | **Solo** fixtures de worker |

La última fila es una regla del motor, no una convención. Si una fixture de worker pide una de test, Playwright se niega a arrancar. Por ejemplo, `baseURL` es una fixture de test (puede cambiar con `test.use`), así que esto falla:

```text
worker fixture "w" cannot depend on a test fixture "baseURL" defined in <builtin>.
```

La razón es lógica: una fixture de worker vive más que cualquier test, así que no puede depender de algo que se destruye al terminar cada uno. Para leer la configuración del proyecto desde una fixture de worker, usa el tercer parámetro, `workerInfo.project.use`.

#### Opciones, fixtures automáticas y sobrescritura de fixtures integradas

Este archivo es el corazón del framework. Reúne todo lo que vimos en el módulo:

```ts
// fixtures/test-fixtures.ts
import { test as base } from '@playwright/test';
import { AUTH_STRATEGIES, type AuthStrategyName } from '../auth/auth-strategies.ts';
import { buildCustomer, type Customer } from '../data/customer-factory.ts';
import { USERS, type Credentials } from '../data/users.ts';
import type { InventoryPage } from '../pages/inventory-page.ts';
import { PageFactory } from '../pages/page-factory.ts';

// Opciones: valores configurables desde playwright.config.ts o test.use().
export type FrameworkOptions = {
  user: Credentials;
  authStrategy: AuthStrategyName;
};

type TestFixtures = {
  pages: PageFactory;
  customer: Customer;
  inventory: InventoryPage;
  consoleErrors: string[];
};

type WorkerFixtures = {
  catalogPrices: ReadonlyMap<string, number>;
};

export const test = base.extend<FrameworkOptions & TestFixtures, WorkerFixtures>({
  // { option: true } la convierte en un valor configurable con su valor por defecto.
  user: [USERS.standard, { option: true }],
  authStrategy: ['cookie', { option: true }],

  // Sobrescribe la fixture integrada "page": TODOS los tests reciben una página
  // que bloquea la telemetría de terceros (menos ruido y menos latencia).
  page: async ({ page }, use) => {
    await page.route(/backtrace\.io/, (route) => route.abort());
    await use(page);
  },

  pages: async ({ page }, use) => {
    await use(new PageFactory(page));
  },

  customer: async ({}, use) => {
    await use(buildCustomer());
  },

  // Depende de opciones y de otras fixtures: el inventario llega autenticado y abierto.
  inventory: async ({ page, pages, user, authStrategy }, use) => {
    await AUTH_STRATEGIES[authStrategy].authenticate(page, user);
    await use(await pages.inventory.open());
  },

  // auto: true -> se ejecuta en cada test aunque nadie la pida.
  consoleErrors: [
    async ({ page }, use, testInfo) => {
      const errors: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });
      await use(errors);
      if (errors.length > 0) {
        await testInfo.attach('console-errors', { body: errors.join('\n'), contentType: 'text/plain' });
      }
    },
    { auto: true },
  ],

  // Ámbito worker: el catálogo se lee UNA vez por proceso y se comparte entre sus tests.
  catalogPrices: [
    async ({ browser }, use, workerInfo) => {
      const context = await browser.newContext({ baseURL: workerInfo.project.use.baseURL });
      const page = await context.newPage();
      await AUTH_STRATEGIES.cookie.authenticate(page, USERS.standard);
      await page.goto('/inventory.html');
      const items = page.locator('[data-test="inventory-item"]');
      await items.first().waitFor();
      const names = await items.locator('[data-test="inventory-item-name"]').allTextContents();
      const prices = await items.locator('[data-test="inventory-item-price"]').allTextContents();
      await context.close();
      await use(new Map(names.map((name, index) => [name, Number(prices[index]?.replace('$', ''))])));
    },
    { scope: 'worker' },
  ],
});

export { expect } from '@playwright/test';
```

Algunos detalles que separan un framework de nivel profesional:

- **`{ option: true }`** declara una opción con valor por defecto. Se cambia por proyecto en `playwright.config.ts` o por archivo/`describe` con `test.use({ user: USERS.problem })`, sin tocar la fixture.
- **`{ auto: true }`** hace que la fixture corra en todos los tests aunque ninguno la pida. Sirve para comportamientos transversales: registrar errores de consola, medir tiempos, limpiar datos.
- **Sobrescribir `page`** recibe la `page` original como dependencia y entrega una versión modificada. Todos los tests y todas las fixtures que dependen de `page` (como `pages` o `inventory`) reciben automáticamente la versión con la telemetría bloqueada.
- **La fixture de consola solo adjunta, no falla.** Sauce Demo emite errores de consola en cada carga (por ejemplo, `Permissions policy violation: unload is not allowed in this document.`). Una fixture que hiciera fallar el test con cualquier error de consola rompería toda la suite por ruido ajeno. Primero obsérvalos; después, decide qué patrones deben fallar.
- **`catalogPrices` usa `page.locator('[data-test=...]')`** en lugar de `getByTestId`: dentro de una fixture de worker conviene no depender de la configuración del test, y un selector CSS explícito deja claro qué atributo se usa.

Los tests ahora solo declaran lo que necesitan:

```ts
// tests/modulo-13/fixtures.spec.ts
import { AUTH_STRATEGIES } from '../../auth/auth-strategies.ts';
import { USERS } from '../../data/users.ts';
import { expect, test } from '../../fixtures/test-fixtures.ts';

test('el inventario llega autenticado desde la fixture', async ({ inventory }) => {
  await expect(inventory.items).toHaveCount(6);
});

test('checkout con un cliente generado por la fábrica', async ({ inventory, customer }) => {
  await inventory.product('Sauce Labs Bike Light').addToCart();
  const cart = await inventory.openCart();
  const info = await cart.checkout();
  const overview = await info.continueWith(customer);

  // Bike Light $9.99 + impuesto $0.80
  expect(await overview.totalValue()).toBe(10.79);
});

test('los precios del inventario coinciden con el catálogo del worker', async ({ inventory, catalogPrices }) => {
  for (const name of await inventory.productNames()) {
    expect(await inventory.product(name).priceValue()).toBe(catalogPrices.get(name));
  }
});

test('la página sobrescrita bloquea la telemetría', async ({ page, pages }) => {
  // El listener se registra ANTES de la primera carga: Sauce Demo solo
  // envía telemetría en la primera visita de cada sesión.
  const blocked: string[] = [];
  page.on('requestfailed', (request) => blocked.push(new URL(request.url()).host));

  await AUTH_STRATEGIES.cookie.authenticate(page, USERS.standard);
  await pages.inventory.open();

  await expect.poll(() => blocked).toContain('events.backtrace.io');
});

test.describe('con problem_user', () => {
  test.use({ user: USERS.problem, authStrategy: 'ui' });

  test('las imágenes de producto están rotas', async ({ inventory }) => {
    const sources = await inventory.items.locator('img').evaluateAll((images) =>
      images.map((image) => (image as HTMLImageElement).src),
    );
    expect(sources.every((source) => source.includes('sl-404'))).toBe(true);
  });
});
```

#### Opciones por proyecto

Las opciones brillan en la configuración: el mismo conjunto de tests corre con distintas combinaciones sin duplicar código. Para que `defineConfig` conozca tus opciones, pásale su tipo:

```ts
// playwright.auth-matrix.config.ts
import { defineConfig, devices } from '@playwright/test';
import type { FrameworkOptions } from './fixtures/test-fixtures.ts';

export default defineConfig<FrameworkOptions>({
  testDir: './tests/modulo-13',
  testMatch: 'fixtures.spec.ts',
  reporter: [['list']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    ...devices['Desktop Chrome'],
  },
  projects: [
    { name: 'login-por-ui', use: { authStrategy: 'ui' } },
    { name: 'login-por-cookie', use: { authStrategy: 'cookie' } },
  ],
});
```

```bash
npx playwright test --config playwright.auth-matrix.config.ts
```

Cada test de `fixtures.spec.ts` corre una vez por proyecto. Si alguien escribe `authStrategy: 'token'` en la configuración, TypeScript lo rechaza, porque `defineConfig<FrameworkOptions>` conoce los valores válidos.

#### Combinar fixtures de varios archivos con `mergeTests`

En un framework grande, las fixtures viven en archivos separados por responsabilidad: datos, sesión, API, logging. Cada archivo exporta su propio `test` extendido. **`mergeTests`** los combina en uno solo, sin que un archivo tenga que conocer al otro:

```ts
// fixtures/data-fixtures.ts
import { test as base } from '@playwright/test';

// Fixtures de datos: un correo único por test, sin colisiones entre workers.
export const test = base.extend<{ uniqueEmail: string }>({
  uniqueEmail: async ({}, use, testInfo) => {
    await use(`qa+w${testInfo.workerIndex}-${Date.now()}@example.com`);
  },
});
```

```ts
// fixtures/session-fixtures.ts
import { test as base, expect, type Page } from '@playwright/test';

// Fixtures de sesión: una página ya autenticada en saucedemo.
export const test = base.extend<{ loggedInPage: Page }>({
  loggedInPage: async ({ page }, use) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByTestId('inventory-list')).toBeVisible();
    await use(page);
  },
});
```

```ts
// fixtures/index.ts
import { mergeTests } from '@playwright/test';
import { test as dataTest } from './data-fixtures.ts';
import { test as sessionTest } from './session-fixtures.ts';

// Un único "test" con las fixtures de ambos módulos.
export const test = mergeTests(dataTest, sessionTest);
export { expect } from '@playwright/test';
```

```ts
// tests/modulo-13/merge-tests.spec.ts
import { expect, test } from '../../fixtures/index.ts';

test('usa fixtures de dos archivos distintos en el mismo test', async ({ loggedInPage, uniqueEmail }) => {
  await expect(loggedInPage.getByTestId('title')).toHaveText('Products');
  expect(uniqueEmail).toMatch(/^qa\+w\d+-\d+@example\.com$/);
});
```

El test recibe `loggedInPage` (del archivo de sesión) y `uniqueEmail` (del archivo de datos) como si vinieran del mismo `test.extend`, y pasa.

**Bajo el capó.** `mergeTests` une los registros de fixtures de cada `test` en un solo grafo (sección 13.7). Si dos archivos definen una fixture **con el mismo nombre**, gana la del último argumento, así que mantén los nombres únicos por dominio. Para combinar matchers personalizados de `expect` existe la función hermana `mergeExpects`.

**Caso de uso para SDET.** El equipo de API mantiene `fixtures/api-fixtures.ts` y el equipo de UI mantiene `fixtures/ui-fixtures.ts`. Un test E2E híbrido importa el `test` de `fixtures/index.ts`, que es un `mergeTests` de ambos, y cada equipo evoluciona sus fixtures sin tocar el archivo del otro.

### 13.7 El motor de fixtures por dentro: el grafo de dependencias

**Concepto.** Las fixtures forman un **grafo dirigido acíclico** (DAG, *Directed Acyclic Graph*): cada fixture es un nodo, y cada dependencia (`inventory` necesita `page`, `pages`, `user` y `authStrategy`) es una flecha. "Acíclico" significa que no puede haber círculos: si `a` necesita `b` y `b` necesita `a`, ninguna de las dos puede crearse primero, y Playwright lo rechaza al cargar los tests.

**Bajo el capó.** Para cada test, el motor:

1. Reúne las fixtures que el test pide, las automáticas (`auto: true`) y, de forma recursiva, todas sus dependencias.
2. Las ordena para que cada fixture se prepare **después** de sus dependencias (un **orden topológico**).
3. Prepara cada una hasta su `use()`. Las fixtures de worker que ya existen en el proceso se **reutilizan** sin volver a prepararse.
4. Ejecuta el test.
5. Limpia las fixtures de test en el **orden inverso** a su preparación: lo último que se creó es lo primero que se destruye, porque puede depender de lo anterior.
6. Las fixtures de worker se limpian solo cuando el worker termina, después de su último test.

Este experimento hace visible todo el proceso. Cada fixture escribe una línea al prepararse y otra al limpiarse:

```ts
// tests/modulo-13/fixture-order.spec.ts
import { test as base } from '@playwright/test';

type TestFixtures = { config: string; apiClient: string; seededUser: string; auditLog: void };
type WorkerFixtures = { database: string };

const test = base.extend<TestFixtures, WorkerFixtures>({
  database: [
    async ({}, use) => {
      console.log('preparar  database   (worker)');
      await use('db');
      console.log('limpiar   database   (worker)');
    },
    { scope: 'worker' },
  ],
  config: async ({}, use) => {
    console.log('preparar  config');
    await use('cfg');
    console.log('limpiar   config');
  },
  apiClient: async ({ config, database }, use) => {
    console.log(`preparar  apiClient  (usa ${config} y ${database})`);
    await use('api');
    console.log('limpiar   apiClient');
  },
  seededUser: async ({ apiClient }, use) => {
    console.log(`preparar  seededUser (usa ${apiClient})`);
    await use('user-1');
    console.log('limpiar   seededUser');
  },
  auditLog: [
    async ({}, use) => {
      console.log('preparar  auditLog   (auto)');
      await use();
      console.log('limpiar   auditLog   (auto)');
    },
    { auto: true },
  ],
});

test('A pide seededUser', async ({ seededUser }) => {
  console.log(`>>> test A con ${seededUser}`);
});

test('B pide solo config', async ({ config }) => {
  console.log(`>>> test B con ${config}`);
});
```

```bash
npx playwright test tests/modulo-13/fixture-order.spec.ts --workers=1 --reporter=list
```

Salida real:

```text
Running 2 tests using 1 worker

preparar  auditLog   (auto)
preparar  config
preparar  database   (worker)
preparar  apiClient  (usa cfg y db)
preparar  seededUser (usa api)
>>> test A con user-1
limpiar   seededUser
limpiar   apiClient
limpiar   config
limpiar   auditLog   (auto)
  ✓  1 [chromium] › tests/modulo-13/fixture-order.spec.ts:41:1 › A pide seededUser (2ms)
preparar  auditLog   (auto)
preparar  config
>>> test B con cfg
limpiar   config
limpiar   auditLog   (auto)
  ✓  2 [chromium] › tests/modulo-13/fixture-order.spec.ts:45:1 › B pide solo config (0ms)
limpiar   database   (worker)

  2 passed (451ms)
```

El grafo del test A es este (cada flecha significa "depende de"):

```text
seededUser ──► apiClient ──► config
                   │
                   └──────► database (worker)

auditLog (auto, sin dependencias)
```

Lee la salida con el grafo al lado:

- **`auditLog` se prepara primero** aunque el test no la pide: es automática. Las fixtures automáticas se preparan antes que las demás.
- **`config` y `database` se preparan antes que `apiClient`**, porque `apiClient` depende de ambas; y `apiClient`, antes que `seededUser`. Es el orden topológico.
- **La limpieza es exactamente el orden inverso** de la preparación de las fixtures de test: `seededUser`, `apiClient`, `config`, `auditLog`. `database` no aparece ahí porque es de worker.
- **El test B no prepara `apiClient` ni `seededUser`**: las fixtures son **perezosas** y solo se crean si alguien las necesita, directa o indirectamente. Una fixture costosa que solo usan tres tests no penaliza a los otros quinientos.
- **`database` se preparó una sola vez** (en el test A) y **se limpió al final**, después del último test del worker. Si el test B la hubiera pedido, la habría recibido ya creada.

> **Caso de uso para SDET:** El orden inverso de limpieza es lo que hace seguras las fixtures encadenadas. Si `seededUser` crea un usuario con `apiClient`, su limpieza (borrar el usuario) corre **antes** de que se destruya `apiClient`, así que todavía tiene un cliente válido para llamar a la API. Con `beforeEach`/`afterEach` y variables compartidas, garantizar ese orden es tu responsabilidad, y es una fuente clásica de fugas de datos de prueba.

**Ciclos.** Si dos fixtures dependen una de la otra, Playwright detecta el ciclo al cargar el archivo, antes de ejecutar cualquier test:

```text
Fixtures "a" -> "b" -> "a" form a dependency cycle: tests/probe/cycle.spec.ts:2:19 -> tests/probe/cycle.spec.ts:2:19 -> tests/probe/cycle.spec.ts:2:19
```

### Ejercicios del módulo 13

#### Ejercicio 1 (básico): un componente para los artículos del carrito

Crea `pages/components/cart-item.ts` con una clase `CartItem` que reciba el `Locator` raíz de un artículo del carrito (`data-test="inventory-item"` dentro de la página del carrito) y exponga:

- `name`, `price` y `quantity` como `Locator` (atributos `inventory-item-name`, `inventory-item-price` e `item-quantity`).
- Un método `remove(): Promise<void>` que pulse el botón **Remove** de ese artículo.

Después, escribe `tests/modulo-13/ejercicio-1.spec.ts` que, usando la fixture `inventory`, agregue **Sauce Labs Backpack** y **Sauce Labs Onesie**, abra el carrito, quite el Backpack con tu componente y verifique el resultado.

**Criterios de verificación:**

| Comprobación | Esperado |
|---|---|
| Artículos en el carrito antes de quitar | 2 |
| Cantidad del Onesie | `1` |
| Nombres después de quitar el Backpack | `['Sauce Labs Onesie']` |
| Badge del carrito al final | `1` |

<details>
<summary>Solución</summary>

```ts
// pages/components/cart-item.ts
import type { Locator } from '@playwright/test';

export class CartItem {
  readonly root: Locator;
  readonly name: Locator;
  readonly price: Locator;
  readonly quantity: Locator;
  readonly removeButton: Locator;

  constructor(root: Locator) {
    this.root = root;
    this.name = root.getByTestId('inventory-item-name');
    this.price = root.getByTestId('inventory-item-price');
    this.quantity = root.getByTestId('item-quantity');
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  async remove(): Promise<void> {
    await this.removeButton.click();
  }
}
```

```ts
// tests/modulo-13/ejercicio-1.spec.ts
import { expect, test } from '../../fixtures/test-fixtures.ts';
import { CartItem } from '../../pages/components/cart-item.ts';

test('quitar un artículo desde el componente del carrito', async ({ inventory }) => {
  await inventory.product('Sauce Labs Backpack').addToCart();
  await inventory.product('Sauce Labs Onesie').addToCart();

  const cart = await inventory.openCart();
  await expect(cart.items).toHaveCount(2);

  // El componente se construye a partir de la raíz filtrada por texto.
  const onesie = new CartItem(cart.items.filter({ hasText: 'Sauce Labs Onesie' }));
  const backpack = new CartItem(cart.items.filter({ hasText: 'Sauce Labs Backpack' }));
  await expect(onesie.quantity).toHaveText('1');

  await backpack.remove();

  expect(await cart.itemNames()).toEqual(['Sauce Labs Onesie']);
  expect(await cart.header.cartCount()).toBe(1);
});
```

La clave es que `CartItem` no sabe **cuál** artículo es: recibe una raíz y busca dentro de ella. La misma clase sirve para cualquier fila del carrito, igual que `ProductCard` sirve para cualquier tarjeta del inventario.

</details>

#### Ejercicio 2 (intermedio): una fixture que deja el checkout listo y validaciones con la fábrica

Agrega una fixture de test `checkoutInfo` (en un archivo nuevo, `fixtures/checkout-fixtures.ts`, que extienda el `test` de `fixtures/test-fixtures.ts`) que dependa de `inventory`, agregue **Sauce Labs Bolt T-Shirt** al carrito y entregue el `CheckoutInfoPage` ya abierto.

Con ella, escribe tres tests que usen `buildCustomer()` sobrescribiendo **solo** el campo que se quiere dejar vacío, y comprueben el mensaje de error real:

| Campo vacío | Mensaje esperado |
|---|---|
| `firstName` | `Error: First Name is required` |
| `lastName` | `Error: Last Name is required` |
| `postalCode` | `Error: Postal Code is required` |

**Criterio extra:** los tres tests deben generarse con un bucle sobre un arreglo de casos, no copiando el test tres veces.

<details>
<summary>Solución</summary>

```ts
// fixtures/checkout-fixtures.ts
import type { CheckoutInfoPage } from '../pages/checkout-pages.ts';
import { test as frameworkTest } from './test-fixtures.ts';

export const test = frameworkTest.extend<{ checkoutInfo: CheckoutInfoPage }>({
  // Depende de "inventory", que a su vez depende de la autenticación: el grafo crece solo.
  checkoutInfo: async ({ inventory }, use) => {
    await inventory.product('Sauce Labs Bolt T-Shirt').addToCart();
    const cart = await inventory.openCart();
    await use(await cart.checkout());
  },
});

export { expect } from '@playwright/test';
```

```ts
// tests/modulo-13/ejercicio-2.spec.ts
import { buildCustomer, type Customer } from '../../data/customer-factory.ts';
import { expect, test } from '../../fixtures/checkout-fixtures.ts';

const cases: { field: keyof Customer; message: string }[] = [
  { field: 'firstName', message: 'Error: First Name is required' },
  { field: 'lastName', message: 'Error: Last Name is required' },
  { field: 'postalCode', message: 'Error: Postal Code is required' },
];

for (const { field, message } of cases) {
  test(`el checkout exige ${field}`, async ({ checkoutInfo }) => {
    // La fábrica genera un cliente válido; el override vacía solo un campo.
    await checkoutInfo.fill(buildCustomer({ [field]: '' }));

    await expect(checkoutInfo.errorMessage).toHaveText(message);
  });
}
```

- `fixtures/checkout-fixtures.ts` **extiende** el `test` del framework: hereda opciones, `page` sobrescrita, `inventory` y la fixture automática de consola. Así se construyen capas de fixtures por dominio sin un archivo gigante.
- `keyof Customer` hace que un error de escritura en `field` sea un error de compilación.
- `{ [field]: '' }` es una **propiedad computada**: crea un objeto cuya clave es el valor de `field`.

</details>

#### Ejercicio 3 (avanzado): una tercera estrategia de autenticación basada en `storageState`

Implementa `StorageStateStrategy`, que cumpla la interfaz `AuthStrategy` y funcione así:

1. Recibe en su constructor la ruta de un archivo de estado (`storageState`) guardado previamente.
2. `authenticate(page, user)` lee el archivo, comprueba que la cookie `session-username` corresponde a `user.username` y la agrega al contexto. Si el usuario no coincide, lanza un `Error` con un mensaje claro.

Crea además una fixture de **worker** `savedSessionPath` que haga **un** login real por UI en un contexto propio, guarde el estado con `context.storageState({ path })` en `workerInfo.project.outputDir` y entregue la ruta. Finalmente, escribe dos tests: uno que abra el inventario con la nueva estrategia y otro que compruebe el error al usarla con `USERS.problem`.

**Criterios de verificación:**

- El login por UI ocurre una sola vez por worker, aunque varios tests usen la ruta.
- El primer test ve 6 productos.
- El segundo test falla con un error que menciona ambos usuarios.

<details>
<summary>Solución</summary>

```ts
// auth/storage-state-strategy.ts
import { readFile } from 'node:fs/promises';
import type { Page } from '@playwright/test';
import type { Credentials } from '../data/users.ts';
import type { AuthStrategy } from './auth-strategies.ts';

type SavedState = {
  cookies: { name: string; value: string; domain: string; path: string; expires: number; httpOnly: boolean; secure: boolean; sameSite: 'Strict' | 'Lax' | 'None' }[];
};

export class StorageStateStrategy implements AuthStrategy {
  readonly name = 'storage-state';
  readonly #statePath: string;

  constructor(statePath: string) {
    this.#statePath = statePath;
  }

  async authenticate(page: Page, user: Credentials): Promise<void> {
    const state = JSON.parse(await readFile(this.#statePath, 'utf8')) as SavedState;
    const session = state.cookies.find((cookie) => cookie.name === 'session-username');

    if (session?.value !== user.username) {
      throw new Error(`El estado guardado es de "${session?.value}", no de "${user.username}"`);
    }
    await page.context().addCookies(state.cookies);
  }
}
```

```ts
// tests/modulo-13/ejercicio-3.spec.ts
import path from 'node:path';
import { StorageStateStrategy } from '../../auth/storage-state-strategy.ts';
import { USERS } from '../../data/users.ts';
import { expect, test as base } from '../../fixtures/test-fixtures.ts';

const test = base.extend<{}, { savedSessionPath: string }>({
  savedSessionPath: [
    async ({ browser }, use, workerInfo) => {
      const statePath = path.join(workerInfo.project.outputDir, `session-${workerInfo.workerIndex}.json`);
      const context = await browser.newContext({ baseURL: workerInfo.project.use.baseURL });
      const page = await context.newPage();

      // Un único login real por UI para todo el worker.
      await page.goto('/');
      await page.getByPlaceholder('Username').fill(USERS.standard.username);
      await page.getByPlaceholder('Password').fill(USERS.standard.password);
      await page.getByRole('button', { name: 'Login' }).click();
      await page.waitForURL('**/inventory.html');

      await context.storageState({ path: statePath });
      await context.close();
      await use(statePath);
    },
    { scope: 'worker' },
  ],
});

test('el inventario abre con el estado guardado', async ({ page, pages, savedSessionPath }) => {
  await new StorageStateStrategy(savedSessionPath).authenticate(page, USERS.standard);

  const inventory = await pages.inventory.open();
  expect(await inventory.productNames()).toHaveLength(6);
});

test('el estado guardado no sirve para otro usuario', async ({ page, savedSessionPath }) => {
  const strategy = new StorageStateStrategy(savedSessionPath);

  await expect(strategy.authenticate(page, USERS.problem)).rejects.toThrow(
    'El estado guardado es de "standard_user", no de "problem_user"',
  );
});
```

- La fixture de worker usa `page.goto('/')` y selectores por placeholder y rol, sin depender de fixtures de test, porque una fixture de worker no puede pedir `baseURL` ni `page` (sección 13.6).
- `expect(promesa).rejects.toThrow(...)` verifica que una promesa **falla** con un mensaje concreto.
- Gracias al patrón Strategy, la nueva forma de autenticar no modificó ninguna clase existente: solo agregó una.

</details>

#### Ejercicio 4 (reto): predice el grafo antes de ejecutarlo

Copia este archivo **sin ejecutarlo**. Escribe en papel, línea por línea, el orden exacto de preparación y limpieza que esperas con `--workers=1`. Después ejecútalo y compara.

```ts
// tests/modulo-13/ejercicio-4.spec.ts
import { test as base } from '@playwright/test';

type TestFixtures = { tenant: string; account: string; cart: string; tracer: void };
type WorkerFixtures = { server: string };

const test = base.extend<TestFixtures, WorkerFixtures>({
  server: [
    async ({}, use) => {
      console.log('+ server');
      await use('srv');
      console.log('- server');
    },
    { scope: 'worker' },
  ],
  tenant: async ({ server }, use) => {
    console.log(`+ tenant (${server})`);
    await use('t1');
    console.log('- tenant');
  },
  account: async ({ tenant }, use) => {
    console.log(`+ account (${tenant})`);
    await use('acc');
    console.log('- account');
  },
  cart: async ({ account, tenant }, use) => {
    console.log(`+ cart (${account}, ${tenant})`);
    await use('cart');
    console.log('- cart');
  },
  tracer: [
    async ({}, use) => {
      console.log('+ tracer');
      await use();
      console.log('- tracer');
    },
    { auto: true },
  ],
});

test('uno usa cart', async ({ cart }) => {
  console.log(`  test uno (${cart})`);
});

test('dos usa tenant', async ({ tenant }) => {
  console.log(`  test dos (${tenant})`);
});
```

```bash
npx playwright test tests/modulo-13/ejercicio-4.spec.ts --workers=1 --reporter=list
```

**Preguntas que debes responder antes de ejecutar:**

1. ¿Cuántas veces se prepara `tenant` en el test "uno", si lo piden tanto `account` como `cart`?
2. ¿En qué momento exacto se limpia `server`?
3. ¿Por qué el test "dos" no prepara `account`?

Como segunda parte, haz que `tenant` dependa también de `cart` y anota el error que aparece.

<details>
<summary>Solución</summary>

Salida real:

```text
Running 2 tests using 1 worker

+ tracer
+ server
+ tenant (srv)
+ account (t1)
+ cart (acc, t1)
  test uno (cart)
- cart
- account
- tenant
- tracer
  ✓  1 [chromium] › tests/modulo-13/ejercicio-4.spec.ts:41:1 › uno usa cart (4ms)
+ tracer
+ tenant (srv)
  test dos (t1)
- tenant
- tracer
  ✓  2 [chromium] › tests/modulo-13/ejercicio-4.spec.ts:45:1 › dos usa tenant (3ms)
- server

  2 passed (921ms)
```

1. **Una sola vez.** Dentro de un test, cada fixture es única: `account` y `cart` reciben la **misma** instancia de `tenant`. El motor prepara cada nodo del grafo una vez y comparte el resultado con todos los que dependen de él.
2. **Al final de todo**, después del último test del worker, porque es de ámbito `worker`. En el test "dos" ya estaba creado y se reutilizó sin volver a imprimir `+ server`.
3. **Porque nadie lo necesita.** El test "dos" solo pide `tenant`; `account` y `cart` no están en su grafo, así que nunca se preparan.

Si `tenant` depende de `cart`, se forma un ciclo que pasa por las tres fixtures de test, y Playwright se niega a cargar el archivo:

```text
Fixtures "account" -> "tenant" -> "cart" -> "account" form a dependency cycle: tests/modulo-13/ejercicio-4.spec.ts:7:19 -> tests/modulo-13/ejercicio-4.spec.ts:7:19 -> tests/modulo-13/ejercicio-4.spec.ts:7:19 -> tests/modulo-13/ejercicio-4.spec.ts:7:19
```

El mensaje recorre el ciclo completo: así sabes exactamente qué dependencia romper.

</details>

---

## Módulo 14: BDD con Cucumber y Playwright

**BDD** (*Behavior-Driven Development*, desarrollo guiado por comportamiento) es una forma de trabajar en la que negocio, desarrollo y QA describen juntos el comportamiento esperado de la aplicación con ejemplos concretos, escritos en un lenguaje que todos entienden. Esos ejemplos se convierten después en pruebas automáticas. En este módulo conectarás **Cucumber**, la herramienta BDD más extendida, con el framework de Page Objects que construiste en el Módulo 13, sin duplicar una sola línea de interacción con la página.

### 14.1 Gherkin: especificaciones ejecutables

**Concepto.** **Gherkin** es el lenguaje de las especificaciones BDD. Es texto casi natural con una estructura fija: cada línea empieza con una palabra clave, y Cucumber vincula cada paso con una función de código (una *step definition*). Gherkin soporta más de 70 idiomas; con la línea `# language: es` al inicio del archivo, las palabras clave se escriben en español.

| Palabra clave (es) | Equivalente (en) | Para qué sirve |
|---|---|---|
| `Característica` | `Feature` | Agrupa escenarios de una funcionalidad; su descripción explica el valor de negocio |
| `Antecedentes` | `Background` | Pasos que se repiten antes de **cada** escenario del archivo |
| `Escenario` | `Scenario` | Un ejemplo concreto de comportamiento |
| `Esquema del escenario` | `Scenario Outline` | Una plantilla que se ejecuta una vez por fila de `Ejemplos` |
| `Ejemplos` | `Examples` | La tabla de valores de un esquema; `<columna>` se sustituye en los pasos |
| `Dado` / `Cuando` / `Entonces` | `Given` / `When` / `Then` | Contexto inicial / acción / resultado esperado |
| `Y` / `Pero` | `And` / `But` | Continúan el paso anterior con el mismo sentido |
| `@etiqueta` | `@tag` | Clasifica escenarios para filtrarlos o activar hooks |
| `\| tabla \|` | DataTable | Pasa datos estructurados a un solo paso |

**Bajo el capó.** Cucumber no sabe nada de navegadores. Lee cada archivo `.feature`, lo convierte en una lista de **pickles** (un pickle es un escenario concreto ya expandido: cada fila de un esquema genera uno distinto) y, para cada paso, busca una step definition cuya expresión coincida con el texto. La palabra clave (`Dado`, `Cuando`…) **no participa** en la búsqueda: `Given('que estoy en el login')` coincide igual con `Dado que estoy en el login` que con `Y que estoy en el login`. Lo que hace cada paso lo decide tu código, y ahí es donde entra Playwright.

> **Caso de uso para SDET:** Un buen archivo `.feature` habla el idioma del negocio ("agrego al carrito los productos…"), no el de la interfaz ("hago clic en el botón con data-test add-to-cart"). Si un escenario menciona selectores, clics o esperas, está describiendo la implementación y se romperá con cada rediseño. Los detalles técnicos viven en los Page Objects.

### 14.2 Cucumber 13 con TypeScript en este proyecto

**Concepto.** Cucumber es un runner independiente: no usa el runner de Playwright, ni sus fixtures, ni su configuración. Usa **Playwright como biblioteca** (`chromium.launch()`, `browser.newContext()`) y sus propias piezas: *World*, *hooks* y *step definitions*.

Hay que resolver cómo Cucumber carga archivos TypeScript. Este proyecto usa ES modules (`"type": "module"`) y Node.js 26, que ejecuta `.ts` de forma nativa eliminando los tipos. Lo comprobamos con Cucumber 13.3.0: la opción `import` acepta archivos `.ts` directamente, sin ningún cargador adicional. Hay tres caminos:

| Forma | Cómo se activa | Soporta | Resultado en Node.js 26 |
|---|---|---|---|
| Nativa | `import: ['features/**/*.ts']` | Solo sintaxis "borrable" (sin `enum` ni *parameter properties*) | Funciona |
| tsx con `--import` | `NODE_OPTIONS='--import tsx' npx cucumber-js` | Todo TypeScript | Funciona |
| Opción `loader: ['tsx']` | En `cucumber.mjs` | Todo TypeScript | Funciona, pero imprime `The --loader flag was deprecated` |

Por eso los Page Objects del Módulo 13 evitan las *parameter properties*: así funcionan con la ejecución nativa. Si tu proyecto usa `enum` o `constructor(private readonly page: Page)`, ejecuta Cucumber con `NODE_OPTIONS='--import tsx'`.

> **Nota:** El tipo de los archivos de soporte no lo revisa Cucumber: igual que con Playwright, ejecutar no es revisar tipos. Incluye la carpeta `features/` en tu `tsconfig.json` y corre `npx tsc` en CI.

La estructura del proyecto queda así, reutilizando `pages/`, `auth/` y `data/` del Módulo 13:

```text
├── cucumber.mjs                  # Configuración y perfiles de Cucumber
├── features/
│   ├── login.feature
│   ├── carrito.feature
│   ├── checkout.feature
│   ├── step-definitions/         # Pasos: traducen Gherkin a llamadas a Page Objects
│   └── support/
│       ├── world.ts              # El "World": estado de cada escenario
│       └── hooks.ts              # Ciclo de vida del navegador, evidencias
├── pages/  auth/  data/          # Los mismos del Módulo 13
└── reports/                      # Salida de los reportes
```

#### La configuración

```js
// cucumber.mjs
const common = {
  paths: ['features/**/*.feature'],
  import: ['features/support/**/*.ts', 'features/step-definitions/**/*.ts'],
  worldParameters: { baseURL: 'https://www.saucedemo.com' },
};

// Perfil por defecto: npx cucumber-js
export default {
  ...common,
  tags: 'not @demo-fallo and not @inestable',
  format: ['summary', 'html:reports/cucumber.html', 'json:reports/cucumber.json'],
};

// Perfil de CI: npx cucumber-js --profile ci
export const ci = {
  ...common,
  tags: 'not @demo-fallo and not @inestable',
  parallel: 2,
  format: ['progress', 'junit:reports/cucumber-junit.xml', 'html:reports/cucumber.html'],
};

// Perfil de demostración de fallos: npx cucumber-js --profile fallo
export const fallo = {
  ...common,
  tags: '@demo-fallo',
  format: ['summary', 'json:reports/fallo.json'],
};
```

- **`paths`**: dónde están los `.feature`. **`import`**: qué archivos de código cargar; los de `support/` primero, porque definen el World y los hooks.
- **`worldParameters`**: un objeto que llega a cada World como `this.parameters`. Es el equivalente a `use: { baseURL }` del `playwright.config.ts`.
- **`tags`**: una expresión booleana (`and`, `or`, `not`, paréntesis) que filtra escenarios. Aquí se excluyen `@demo-fallo` (sección 14.7) y `@inestable` (Ejercicio 4), que tienen sus propias configuraciones.
- Cada `export` con nombre es un **perfil**: se elige con `--profile <nombre>`.

> **Nota:** Muchas guías configuran Cucumber con `ts-node` (`requireModule: ['ts-node/register']`). Ese camino **no funciona con TypeScript 7**: `ts-node` 10.9.2, su última versión, depende de la API de JavaScript del compilador que TypeScript 7 ya no expone, y falla al arrancar con `TypeError: Cannot read properties of undefined (reading 'fileExists')`. Por eso este libro carga los `.ts` de forma nativa (o con `--import tsx`), como se muestra en esta sección.

### 14.3 El Custom World tipado

**Concepto.** El **World** es un objeto nuevo que Cucumber crea para **cada escenario**. Todos los pasos y hooks de ese escenario lo reciben como `this`, así que es el lugar natural para guardar el estado: el contexto del navegador, la página y la fábrica de Page Objects. Al terminar el escenario, ese World se descarta. Es el equivalente de las fixtures de ámbito `test` de Playwright.

```ts
// features/support/world.ts
import { setWorldConstructor, World } from '@cucumber/cucumber';
import type { Browser, BrowserContext, Page } from '@playwright/test';
import { PageFactory } from '../../pages/page-factory.ts';

export type WorldParameters = {
  baseURL: string;
};

export class PlaywrightWorld extends World<WorldParameters> {
  // "!" le dice a TypeScript que estos campos se asignan antes de usarse (en el hook Before).
  context!: BrowserContext;
  page!: Page;
  pages!: PageFactory;

  async openSession(browser: Browser): Promise<void> {
    this.context = await browser.newContext({ baseURL: this.parameters.baseURL });
    this.page = await this.context.newPage();
    this.pages = new PageFactory(this.page);
  }
}

setWorldConstructor(PlaywrightWorld);
```

**Bajo el capó.** `World<WorldParameters>` es una clase genérica de Cucumber: el parámetro de tipo describe la forma de `this.parameters`, así que `this.parameters.baseURL` está tipado. `setWorldConstructor` registra la clase; desde ese momento, Cucumber ejecuta `new PlaywrightWorld(opciones)` al inicio de cada escenario. En las step definitions declararás `this: PlaywrightWorld` como primer parámetro de la función para que TypeScript conozca el tipo de `this`.

### 14.4 Hooks: el ciclo de vida del navegador y las evidencias

**Concepto.** Los **hooks** son funciones que Cucumber ejecuta en momentos fijos:

| Hook | Cuándo corre | Uso típico |
|---|---|---|
| `BeforeAll` | Una vez, antes del primer escenario (por proceso) | Lanzar el navegador |
| `Before` | Antes de cada escenario | Crear contexto y página; iniciar el trace |
| `Before({ tags })` | Antes de cada escenario **con esas etiquetas** | Preparación especial: login por cookie, datos |
| `After` | Después de cada escenario, pase o falle | Evidencias si falló; cerrar el contexto |
| `AfterAll` | Una vez, al final | Cerrar el navegador |

```ts
// features/support/hooks.ts
import { mkdir } from 'node:fs/promises';
import { After, AfterAll, Before, BeforeAll, setDefaultTimeout, Status } from '@cucumber/cucumber';
import { chromium, selectors, type Browser } from '@playwright/test';
import { AUTH_STRATEGIES } from '../../auth/auth-strategies.ts';
import { USERS } from '../../data/users.ts';
import type { PlaywrightWorld } from './world.ts';

// Cucumber usa 5 segundos por paso por defecto: poco para un navegador real.
setDefaultTimeout(30_000);

let browser: Browser;

BeforeAll(async function () {
  // Fuera del runner de Playwright no hay playwright.config.ts: se configura a mano.
  selectors.setTestIdAttribute('data-test');
  browser = await chromium.launch();
});

Before(async function (this: PlaywrightWorld, { pickle }) {
  await this.openSession(browser);
  await this.context.tracing.start({ title: pickle.name, screenshots: true, snapshots: true });
});

// Hook etiquetado: solo para escenarios marcados con @sesion-por-cookie.
Before({ tags: '@sesion-por-cookie' }, async function (this: PlaywrightWorld) {
  await AUTH_STRATEGIES.cookie.authenticate(this.page, USERS.standard);
});

After(async function (this: PlaywrightWorld, { pickle, result }) {
  if (result?.status === Status.FAILED) {
    // Evidencias solo cuando falla: captura de pantalla y trace.
    const screenshot = await this.page.screenshot({ fullPage: true });
    this.attach(screenshot, 'image/png');

    await mkdir('reports/traces', { recursive: true });
    const tracePath = `reports/traces/${pickle.id}.zip`;
    await this.context.tracing.stop({ path: tracePath });
    this.attach(`Trace: npx playwright show-trace ${tracePath}`, 'text/plain');
  } else {
    // Si pasó, se detiene el trace sin guardarlo.
    await this.context.tracing.stop();
  }
  await this.context.close();
});

AfterAll(async function () {
  await browser.close();
});
```

**Bajo el capó.** Fíjate en dónde vive cada recurso:

- El **navegador** es una variable del módulo, creada en `BeforeAll`: un proceso de Chromium por proceso de Cucumber, compartido por todos los escenarios. Es el equivalente de la fixture `browser` de ámbito worker.
- El **contexto** y la **página** viven en el World, creados en `Before` y cerrados en `After`: cada escenario tiene cookies, storage y caché propios. Es el **aislamiento** que en Playwright Test te da la fixture `context`.
- `this.attach(datos, tipoMime)` agrega la evidencia al escenario. Los formateadores `html` y `json` la incluyen en el reporte: la captura aparece incrustada en el HTML.

> **Nota:** Los hooks se ejecutan en el orden en que se definen. Por eso el hook etiquetado `@sesion-por-cookie` está **después** del `Before` general: necesita que `this.page` ya exista.

### 14.5 Step definitions que reutilizan los Page Objects

**Concepto.** Una **step definition** une una expresión con una función. Las **Cucumber Expressions** reconocen parámetros tipados en el texto:

| Parámetro | Coincide con | Llega a la función como |
|---|---|---|
| `{string}` | Texto entre comillas: `"standard_user"` | `string` (sin comillas) |
| `{int}` | Un entero: `6` | `number` |
| `{float}` | Un decimal: `32.39` | `number` |
| `{word}` | Una palabra sin espacios | `string` |
| DataTable | La tabla debajo del paso | Último parámetro, de tipo `DataTable` |

La regla de oro: **una step definition no contiene localizadores**. Traduce el lenguaje del negocio a llamadas a Page Objects y deja que ellos sepan cómo interactuar con la página.

```ts
// features/step-definitions/login.steps.ts
import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { USERS, type Credentials } from '../../data/users.ts';
import type { PlaywrightWorld } from '../support/world.ts';

function findUser(username: string): Credentials {
  const user = Object.values(USERS).find((candidate) => candidate.username === username);
  if (!user) throw new Error(`Usuario de prueba desconocido: ${username}`);
  return user;
}

Given('que estoy en la página de login', async function (this: PlaywrightWorld) {
  await this.pages.login.open();
});

When('inicio sesión como {string}', async function (this: PlaywrightWorld, username: string) {
  await this.pages.login.submit(findUser(username));
});

When(
  'intento iniciar sesión con el usuario {string} y la contraseña {string}',
  async function (this: PlaywrightWorld, username: string, password: string) {
    await this.pages.login.submit({ username, password });
  },
);

Then('veo el catálogo con {int} productos', async function (this: PlaywrightWorld, count: number) {
  await this.pages.inventory.waitUntilLoaded();
  await expect(this.pages.inventory.items).toHaveCount(count);
});

Then('veo el mensaje de error {string}', async function (this: PlaywrightWorld, message: string) {
  await expect(this.pages.login.errorMessage).toHaveText(message);
});
```

> **Nota:** `expect` de `@playwright/test` funciona fuera del runner de Playwright: las aserciones web (`toHaveText`, `toHaveCount`…) siguen reintentando hasta su timeout de 5 segundos. Lo que **no** tienes fuera del runner son las fixtures, los reintentos de test, los traces automáticos ni el reporte HTML de Playwright; por eso los hooks de la sección anterior se encargan de las evidencias.

```ts
// features/step-definitions/cart.steps.ts
import { Given, Then, When, type DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { PlaywrightWorld } from '../support/world.ts';

Given('que estoy en el catálogo', async function (this: PlaywrightWorld) {
  await this.pages.inventory.open();
});

When('agrego al carrito los productos:', async function (this: PlaywrightWorld, table: DataTable) {
  // hashes(): una fila = un objeto, con los encabezados como claves.
  for (const row of table.hashes()) {
    await this.pages.inventory.product(row['producto'] ?? '').addToCart();
  }
});

Then('el carrito muestra {int} artículos', async function (this: PlaywrightWorld, count: number) {
  expect(await this.pages.inventory.header.cartCount()).toBe(count);
});

Then('el carrito contiene:', async function (this: PlaywrightWorld, table: DataTable) {
  const cart = await this.pages.inventory.openCart();
  const expected = table.hashes();

  await expect(cart.items).toHaveCount(expected.length);
  for (const row of expected) {
    const item = cart.items.filter({ hasText: row['producto'] ?? '' });
    await expect(item.getByTestId('inventory-item-price')).toHaveText(row['precio'] ?? '');
  }
});
```

```ts
// features/step-definitions/checkout.steps.ts
import { Then, When, type DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { CheckoutOverviewPage } from '../../pages/checkout-pages.ts';
import type { PlaywrightWorld } from '../support/world.ts';

// Estado que comparten varios pasos de un mismo escenario: se guarda en el World.
type CheckoutWorld = PlaywrightWorld & { overview?: CheckoutOverviewPage };

When('completo el checkout con los datos:', async function (this: CheckoutWorld, table: DataTable) {
  // rowsHash(): tabla de dos columnas -> objeto { clave: valor }.
  const data = table.rowsHash();
  const cart = await this.pages.inventory.openCart();
  const info = await cart.checkout();
  this.overview = await info.continueWith({
    firstName: data['nombre'] ?? '',
    lastName: data['apellido'] ?? '',
    postalCode: data['codigo postal'] ?? '',
  });
});

Then('el total a pagar es {string}', async function (this: CheckoutWorld, total: string) {
  if (!this.overview) throw new Error('El paso de checkout no se ejecutó');
  await expect(this.overview.total).toHaveText(`Total: ${total}`);
});

Then('al finalizar veo {string}', async function (this: CheckoutWorld, message: string) {
  if (!this.overview) throw new Error('El paso de checkout no se ejecutó');
  const complete = await this.overview.finish();
  await expect(complete.completeHeader).toHaveText(message);
});
```

### 14.6 Las especificaciones

```gherkin
# features/login.feature
# language: es
@login
Característica: Inicio de sesión
  Como cliente de la tienda
  quiero iniciar sesión con mi usuario
  para ver el catálogo de productos

  Antecedentes:
    Dado que estoy en la página de login

  @humo
  Escenario: Inicio de sesión exitoso
    Cuando inicio sesión como "standard_user"
    Entonces veo el catálogo con 6 productos

  Esquema del escenario: Credenciales rechazadas
    Cuando intento iniciar sesión con el usuario "<usuario>" y la contraseña "<contraseña>"
    Entonces veo el mensaje de error "<mensaje>"

    Ejemplos:
      | usuario         | contraseña   | mensaje                                                                   |
      | locked_out_user | secret_sauce | Epic sadface: Sorry, this user has been locked out.                       |
      | standard_user   | incorrecta   | Epic sadface: Username and password do not match any user in this service |
      |                 | secret_sauce | Epic sadface: Username is required                                        |
```

```gherkin
# features/carrito.feature
# language: es
@carrito @sesion-por-cookie
Característica: Carrito de compras

  Antecedentes:
    Dado que estoy en el catálogo

  Escenario: Agregar varios productos
    Cuando agrego al carrito los productos:
      | producto              |
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |
    Entonces el carrito muestra 2 artículos
    Y el carrito contiene:
      | producto              | precio |
      | Sauce Labs Backpack   | $29.99 |
      | Sauce Labs Bike Light | $9.99  |
```

```gherkin
# features/checkout.feature
# language: es
@checkout @sesion-por-cookie
Característica: Checkout

  Escenario: Compra completa de un producto
    Dado que estoy en el catálogo
    Cuando agrego al carrito los productos:
      | producto            |
      | Sauce Labs Backpack |
    Y completo el checkout con los datos:
      | nombre        | Ana   |
      | apellido      | López |
      | codigo postal | 44100 |
    Entonces el total a pagar es "$32.39"
    Y al finalizar veo "Thank you for your order!"
```

Con la etiqueta `@sesion-por-cookie` a nivel de `Característica`, **todos** los escenarios del archivo heredan la etiqueta y, con ella, el hook que inyecta la sesión. El catálogo se abre ya autenticado, sin pasar por el formulario.

### 14.7 Ejecutar y leer los resultados

```bash
npx cucumber-js
```

Salida real:

```text
2 hooks (2 passed)
6 scenarios (6 passed)
35 steps (35 passed)
0m 7.500s (0m 7.457s executing your code)
```

El esquema de tres filas generó tres escenarios: por eso hay seis en total con solo cuatro bloques `Escenario`/`Esquema`. Para ejecutar un subconjunto, filtra por etiquetas:

```bash
npx cucumber-js --tags '@login and not @humo'
```

```text
2 hooks (2 passed)
3 scenarios (3 passed)
15 steps (15 passed)
0m 4.626s (0m 4.515s executing your code)
```

#### Evidencias de un escenario fallido

Para ver los hooks de evidencias en acción, este escenario espera a propósito un total incorrecto. Está marcado con `@demo-fallo`, que el perfil por defecto excluye:

```gherkin
# features/demo-fallo.feature
# language: es
@demo-fallo @sesion-por-cookie
Característica: Demostración de evidencias

  Escenario: Total esperado incorrecto
    Dado que estoy en el catálogo
    Cuando agrego al carrito los productos:
      | producto            |
      | Sauce Labs Backpack |
    Y completo el checkout con los datos:
      | nombre        | Ana   |
      | apellido      | López |
      | codigo postal | 44100 |
    Entonces el total a pagar es "$99.99"
```

```bash
npx cucumber-js --profile fallo
```

```text
Failed scenarios:
  1) Total esperado incorrecto # features/demo-fallo.feature:6
       Entonces el total a pagar es "$99.99" # features/step-definitions/checkout.steps.ts:22
           Error: expect(locator).toHaveText(expected) failed

           Locator:  getByTestId('total-label')
           Expected: "Total: $99.99"
           Received: "Total: $32.39"
           Timeout:  5000ms

           Call log:
             - Expect "toHaveText" getByTestId('total-label') with timeout 5000ms
             - waiting for getByTestId('total-label')
               14 × locator resolved to <div data-test="total-label" class="summary_total_label">Total: $32.39</div>
                  - unexpected value "Total: $32.39"

2 hooks (2 passed)
1 scenario (1 failed)
7 steps (6 passed, 1 failed)
0m 6.589s (0m 6.571s executing your code)
```

(En la salida real, debajo del `Call log` aparece además el stack trace con las rutas de los archivos; aquí se omitió por espacio.) El mensaje de error es el mismo que verías en Playwright Test, porque viene del mismo `expect`. Fíjate en el detalle `14 × locator resolved to…`: la aserción reintentó durante sus 5 segundos, igual que dentro del runner de Playwright.

El reporte JSON registra las evidencias que adjuntó el hook `After`:

```bash
node -e "const r=require('./reports/fallo.json'); for (const s of r[0].elements) for (const st of s.steps) for (const e of st.embeddings ?? []) console.log(st.keyword.trim(), '->', e.mime_type)"
```

```text
After -> image/png
After -> text/plain
```

El trace guardado se abre igual que en el Módulo 15: `npx playwright show-trace reports/traces/<id>.zip`. Ahí ves cada acción del escenario, la red y el DOM en el momento del fallo.

#### Reporte consolidado con `multiple-cucumber-html-reporter`

El formateador `html` de Cucumber genera un reporte por ejecución. Cuando la suite corre en varios perfiles, shards o navegadores, cada uno deja su propio `.json` en `reports/`. **`multiple-cucumber-html-reporter`** lee todos esos JSON y los consolida en un solo reporte HTML, con gráficas por funcionalidad, metadatos del entorno y la interfaz en español.

```bash
npm install -D multiple-cucumber-html-reporter
```

```ts
// scripts/cucumber-report.ts
import os from 'node:os';
import { generate } from 'multiple-cucumber-html-reporter';

// Lee TODOS los .json de reports/ (uno por perfil, shard o navegador) y los consolida en un solo HTML.
await generate({
  jsonDir: 'reports',
  reportPath: 'reports/cucumber-html',
  pageTitle: 'Saucedemo · BDD',
  reportName: 'Resultados BDD de Saucedemo',
  language: 'es',
  displayDuration: true,
  durationInMS: true,
  openReportInBrowser: false,
  metadata: {
    browser: { name: 'chrome', version: '1.65.1 (Playwright)' },
    device: os.hostname(),
    platform: { name: os.platform(), version: os.release() },
  },
  // En la versión 4.x, customData es un objeto plano con campos predefinidos.
  customData: {
    projectName: 'saucedemo-bdd',
    environment: process.env.TEST_ENV ?? 'local',
    buildNumber: process.env.GITHUB_RUN_NUMBER ?? 'local',
    ciPipeline: process.env.GITHUB_ACTIONS === 'true' ? 'GitHub Actions' : 'Ejecución local',
  },
});
```

```bash
npx cucumber-js && npx tsx scripts/cucumber-report.ts
```

El script no imprime nada si todo sale bien. Deja `reports/cucumber-html/index.html`, más una página por funcionalidad dentro de `reports/cucumber-html/features/`.

> **Nota:** La versión 4.7.0 (la verificada) cambió la forma de `customData`: ahora es un objeto plano con campos predefinidos (`projectName`, `release`, `testCycle`, `buildNumber`, `environment`, `ciPipeline`…). Muchos tutoriales muestran la forma antigua `{ title, data: [{ label, value }] }`: TypeScript la acepta, porque el tipo admite claves extra, pero esos valores **no aparecen** en el reporte. Lo comprobamos generando el reporte con ambas formas.

**Caso de uso para SDET.** El pipeline de CI corre los escenarios BDD en tres shards. Cada shard sube su `cucumber.json` como artefacto; un job final los descarga todos en `reports/` y ejecuta este script. Negocio recibe un único reporte, en español, con el número de build y el entorno, en lugar de tres reportes parciales.

### 14.8 Cucumber puro frente a playwright-bdd

Existe otra forma de combinar BDD y Playwright: la biblioteca **playwright-bdd**, que convierte los archivos `.feature` en tests de Playwright Test.

| | Cucumber + Playwright como biblioteca (este módulo) | playwright-bdd |
|---|---|---|
| Runner | Cucumber | Playwright Test |
| Ciclo de vida del navegador | Lo escribes tú en hooks | Fixtures de Playwright (`page`, `context`) |
| Paralelismo, reintentos, sharding | Los de Cucumber (`parallel`, `retry`) | Los de Playwright, incluido el sharding del Módulo 17 |
| Trace Viewer y reporte HTML de Playwright | Manual (hooks) | Automáticos |
| Integración con equipos y herramientas Cucumber existentes | Total | Parcial (genera tests a partir de los `.feature`) |
| Cuándo elegirlo | La organización ya usa Cucumber (Java, .NET) y sus reportes | Equipo nuevo en BDD que quiere todo el poder de Playwright Test |

> **Nota:** Elige según la organización, no según la herramienta. Si el equipo de negocio no lee ni escribe los `.feature`, BDD solo añade una capa de traducción entre el test y el código: en ese caso, tests de Playwright con Page Objects bien nombrados comunican lo mismo con menos piezas.

### Ejercicios del módulo 14

#### Ejercicio 1 (básico): un esquema del escenario para el ordenamiento

Escribe `features/ordenamiento.feature` con un `Esquema del escenario` que, partiendo del catálogo ya autenticado (`@sesion-por-cookie`), ordene los productos por la opción visible del selector y compruebe el primer producto. Implementa sus pasos en `features/step-definitions/sort.steps.ts`, traduciendo la etiqueta visible al valor `SortOrder` que espera `InventoryPage.sortBy()`.

**Criterios de verificación:**

| Orden (texto visible) | Primer producto |
|---|---|
| `Name (A to Z)` | `Sauce Labs Backpack` |
| `Name (Z to A)` | `Test.allTheThings() T-Shirt (Red)` |
| `Price (low to high)` | `Sauce Labs Onesie` |
| `Price (high to low)` | `Sauce Labs Fleece Jacket` |

La ejecución con `npx cucumber-js --tags @ordenamiento` debe reportar `4 scenarios (4 passed)`.

<details>
<summary>Solución</summary>

```gherkin
# features/ordenamiento.feature
# language: es
@ordenamiento @sesion-por-cookie
Característica: Ordenamiento del catálogo

  Esquema del escenario: Ordenar por "<orden>"
    Dado que estoy en el catálogo
    Cuando ordeno el catálogo por "<orden>"
    Entonces el primer producto es "<primero>"

    Ejemplos:
      | orden               | primero                           |
      | Name (A to Z)       | Sauce Labs Backpack               |
      | Name (Z to A)       | Test.allTheThings() T-Shirt (Red) |
      | Price (low to high) | Sauce Labs Onesie                 |
      | Price (high to low) | Sauce Labs Fleece Jacket          |
```

```ts
// features/step-definitions/sort.steps.ts
import { Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { SortOrder } from '../../pages/inventory-page.ts';
import type { PlaywrightWorld } from '../support/world.ts';

// El negocio habla en etiquetas visibles; el Page Object, en valores técnicos.
const SORT_LABELS: Record<string, SortOrder> = {
  'Name (A to Z)': 'az',
  'Name (Z to A)': 'za',
  'Price (low to high)': 'lohi',
  'Price (high to low)': 'hilo',
};

When('ordeno el catálogo por {string}', async function (this: PlaywrightWorld, label: string) {
  const order = SORT_LABELS[label];
  if (!order) throw new Error(`Orden desconocido: "${label}"`);
  await this.pages.inventory.sortBy(order);
});

Then('el primer producto es {string}', async function (this: PlaywrightWorld, name: string) {
  const names = await this.pages.inventory.productNames();
  expect(names[0]).toBe(name);
});
```

Nota el título `Ordenar por "<orden>"`: los marcadores también se sustituyen en el nombre del escenario, así que cada fila aparece en el reporte con un nombre distinto (`Ordenar por "Price (low to high)"`), lo que facilita identificar cuál falló.

</details>

#### Ejercicio 2 (intermedio): validaciones con una tabla dentro de un esquema

Escribe `features/validaciones-checkout.feature` con un `Esquema del escenario` cuyo paso principal reciba una **tabla de dos columnas** (clave y valor) en la que los valores vienen de los `Ejemplos`. Cada fila deja un campo vacío y comprueba el mensaje de error. Crea los pasos que falten en `features/step-definitions/checkout-validation.steps.ts`, reutilizando `CheckoutInfoPage.fill()`.

**Criterios de verificación:**

| Campo vacío | Mensaje |
|---|---|
| nombre | `Error: First Name is required` |
| apellido | `Error: Last Name is required` |
| código postal | `Error: Postal Code is required` |

`npx cucumber-js --tags @validaciones` debe reportar `3 scenarios (3 passed)`.

<details>
<summary>Solución</summary>

```gherkin
# features/validaciones-checkout.feature
# language: es
@validaciones @sesion-por-cookie
Característica: Validaciones del checkout

  Esquema del escenario: Campo obligatorio vacío
    Dado que estoy en el catálogo
    Y que tengo en el carrito "Sauce Labs Onesie"
    Cuando envío el formulario de envío con:
      | nombre        | <nombre>   |
      | apellido      | <apellido> |
      | codigo postal | <cp>       |
    Entonces el checkout muestra el error "<mensaje>"

    Ejemplos:
      | nombre | apellido | cp    | mensaje                        |
      |        | López    | 44100 | Error: First Name is required  |
      | Ana    |          | 44100 | Error: Last Name is required   |
      | Ana    | López    |       | Error: Postal Code is required |
```

```ts
// features/step-definitions/checkout-validation.steps.ts
import { Given, Then, When, type DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { CheckoutInfoPage } from '../../pages/checkout-pages.ts';
import type { PlaywrightWorld } from '../support/world.ts';

type ValidationWorld = PlaywrightWorld & { checkoutInfo?: CheckoutInfoPage };

Given('que tengo en el carrito {string}', async function (this: ValidationWorld, product: string) {
  await this.pages.inventory.product(product).addToCart();
});

When('envío el formulario de envío con:', async function (this: ValidationWorld, table: DataTable) {
  const data = table.rowsHash();
  const cart = await this.pages.inventory.openCart();
  this.checkoutInfo = await cart.checkout();
  // fill() no espera navegar: el formulario puede quedarse en la misma página con un error.
  await this.checkoutInfo.fill({
    firstName: data['nombre'] ?? '',
    lastName: data['apellido'] ?? '',
    postalCode: data['codigo postal'] ?? '',
  });
});

Then('el checkout muestra el error {string}', async function (this: ValidationWorld, message: string) {
  if (!this.checkoutInfo) throw new Error('El formulario de checkout no se envió');
  await expect(this.checkoutInfo.errorMessage).toHaveText(message);
});
```

- Una celda vacía en Gherkin llega como cadena vacía (`''`). Por eso `<nombre>` vacío produce `firstName: ''`.
- Este escenario reutiliza `CheckoutInfoPage.fill()`, el mismo método del Ejercicio 2 del Módulo 13. Dos runners distintos, un solo lugar donde vive la interacción con el formulario.

</details>

#### Ejercicio 3 (avanzado): un tipo de parámetro personalizado

Reemplaza el mapa manual del Ejercicio 1 por un **tipo de parámetro** de Cucumber llamado `orden`, creado con `defineParameterType`, que:

- Solo reconozca las cuatro etiquetas válidas (expresión regular con alternativas).
- Transforme la etiqueta en el `SortOrder` correspondiente.

Después escribe el paso `Cuando ordeno por {orden}` (sin comillas en el Gherkin) y un archivo `features/ordenamiento-tipado.feature` equivalente al del Ejercicio 1. Por último, comprueba qué pasa si un escenario usa una etiqueta que no existe, como `Price (random)`.

**Criterios de verificación:**

- `npx cucumber-js --tags @ordenamiento-tipado` reporta `4 scenarios (4 passed)`.
- Con `Price (random)`, Cucumber no ejecuta el paso: lo marca como **indefinido** (*undefined*), porque el texto no coincide con ninguna step definition.

<details>
<summary>Solución</summary>

```ts
// features/support/parameter-types.ts
import { defineParameterType } from '@cucumber/cucumber';
import type { SortOrder } from '../../pages/inventory-page.ts';

const LABEL_TO_ORDER: Record<string, SortOrder> = {
  'Name (A to Z)': 'az',
  'Name (Z to A)': 'za',
  'Price (low to high)': 'lohi',
  'Price (high to low)': 'hilo',
};

defineParameterType({
  name: 'orden',
  // Los paréntesis de las etiquetas se escapan: \( y \).
  regexp: /Name \(A to Z\)|Name \(Z to A\)|Price \(low to high\)|Price \(high to low\)/,
  transformer: (label: string): SortOrder => {
    const order = LABEL_TO_ORDER[label];
    if (!order) throw new Error(`Orden desconocido: ${label}`);
    return order;
  },
});
```

```ts
// features/step-definitions/typed-sort.steps.ts
import { When } from '@cucumber/cucumber';
import type { SortOrder } from '../../pages/inventory-page.ts';
import type { PlaywrightWorld } from '../support/world.ts';

// {orden} ya llega convertido: la función recibe un SortOrder, no un texto.
When('ordeno por {orden}', async function (this: PlaywrightWorld, order: SortOrder) {
  await this.pages.inventory.sortBy(order);
});
```

```gherkin
# features/ordenamiento-tipado.feature
# language: es
@ordenamiento-tipado @sesion-por-cookie
Característica: Ordenamiento con tipo de parámetro

  Esquema del escenario: Ordenar por <orden>
    Dado que estoy en el catálogo
    Cuando ordeno por <orden>
    Entonces el primer producto es "<primero>"

    Ejemplos:
      | orden               | primero                           |
      | Name (A to Z)       | Sauce Labs Backpack               |
      | Name (Z to A)       | Test.allTheThings() T-Shirt (Red) |
      | Price (low to high) | Sauce Labs Onesie                 |
      | Price (high to low) | Sauce Labs Fleece Jacket          |
```

Para probar la etiqueta inválida, crea un archivo aparte (por ejemplo, `features/zz-orden-invalido.feature`, con la etiqueta `@orden-invalido`) cuyo escenario use `Cuando ordeno por Price (random)`. La salida real de `npx cucumber-js --tags @orden-invalido` es:

```text
Undefined scenarios:
  1) Ordenar por un valor que no existe # features/zz-orden-invalido.feature:5
       Cuando ordeno por Price (random)

2 hooks (2 passed)
1 scenario (1 undefined)
5 steps (4 passed, 1 undefined)
0m 0.695s (0m 0.687s executing your code)

You can implement missing steps with the snippets below:

When('ordeno por Price \\(random)', function () {
  // Write code here that turns the phrase above into concrete actions
  return 'pending';
});
```

El tipo de parámetro mueve la validación **al momento de emparejar el texto**: una etiqueta inválida ni siquiera llega a tu código. Con `{string}` y un mapa, el error aparece tarde, dentro del paso, y como un fallo genérico.

</details>

#### Ejercicio 4 (reto): reintentos para escenarios inestables y el formateador `rerun`

Configura un perfil `reintentos` en `cucumber.mjs` que:

1. Reintente **una vez** solo los escenarios con la etiqueta `@inestable` (opciones `retry` y `retryTagFilter`).
2. Escriba en `@rerun.txt` los escenarios que fallen definitivamente (formateador `rerun`).

Para probarlo sin depender de un fallo real, crea un escenario `@inestable` con un paso que falle en el primer intento y pase en el segundo (lleva la cuenta de intentos en un `Map` a nivel de módulo, con la clave `pickle.id`, porque cada intento recibe un World nuevo). Captura el `pickle.id` en un hook `Before`.

**Criterios de verificación:**

- La salida reporta el escenario como aprobado y muestra que hubo un intento fallido previo.
- `@rerun.txt` queda vacío, porque nada falló definitivamente.
- Explica por qué el contador no puede guardarse en el World.

<details>
<summary>Solución</summary>

```js
// cucumber-reintentos.mjs
import base from './cucumber.mjs';

// Perfil por defecto de este archivo: npx cucumber-js --config cucumber-reintentos.mjs
export default {
  ...base,
  tags: '@inestable',
  retry: 1,
  retryTagFilter: '@inestable',
  // pretty muestra cada intento; summary solo mostraría el resultado final.
  format: ['pretty', 'rerun:@rerun.txt'],
};
```

```gherkin
# features/inestable.feature
# language: es
@inestable
Característica: Servicio inestable

  Escenario: El servicio responde en el segundo intento
    Dado un servicio que falla en el primer intento
    Entonces la operación termina bien
```

```ts
// features/step-definitions/flaky.steps.ts
import { Before, Given, Then } from '@cucumber/cucumber';
import type { PlaywrightWorld } from '../support/world.ts';

// Vive fuera del World: cada reintento recibe un World NUEVO, este Map sobrevive.
const attemptsByScenario = new Map<string, number>();

type FlakyWorld = PlaywrightWorld & { scenarioId?: string; succeeded?: boolean };

Before({ tags: '@inestable' }, function (this: FlakyWorld, { pickle }) {
  this.scenarioId = pickle.id;
});

Given('un servicio que falla en el primer intento', function (this: FlakyWorld) {
  const id = this.scenarioId ?? 'desconocido';
  const attempt = (attemptsByScenario.get(id) ?? 0) + 1;
  attemptsByScenario.set(id, attempt);

  if (attempt === 1) throw new Error('Timeout simulado del servicio (intento 1)');
  this.succeeded = true;
});

Then('la operación termina bien', function (this: FlakyWorld) {
  if (!this.succeeded) throw new Error('La operación no terminó bien');
});
```

```bash
npx cucumber-js --config cucumber-reintentos.mjs
```

```text
Característica: Servicio inestable

  @inestable
  Escenario: El servicio responde en el segundo intento # features/inestable.feature:6
    ✘ Dado un servicio que falla en el primer intento   # features/step-definitions/flaky.steps.ts:14
          Error: Timeout simulado del servicio (intento 1)
              at PlaywrightWorld.<anonymous> (file:///…/features/step-definitions/flaky.steps.ts:19:28)
    ↷ Entonces la operación termina bien                # features/step-definitions/flaky.steps.ts:23

          Embedding [image/png 4254 bytes]


          Trace: npx playwright show-trace reports/traces/ee9a5306-797d-4609-8a77-4d52d5aff77c.zip


  @inestable
  Escenario: El servicio responde en el segundo intento # features/inestable.feature:6
    ✔ Dado un servicio que falla en el primer intento   # features/step-definitions/flaky.steps.ts:14
    ✔ Entonces la operación termina bien                # features/step-definitions/flaky.steps.ts:23

2 hooks (2 passed)
1 scenario (1 passed)
5 steps (5 passed)
0m 0.180s (0m 0.173s executing your code)
```

(La ruta absoluta del stack trace se acortó con `…`.) El primer intento falla, el segundo pasa, y el resultado final cuenta un escenario aprobado. Fíjate en un efecto útil: el hook `After` de la sección 14.4 guardó captura y trace **del intento fallido**, así que tienes evidencia de la inestabilidad aunque el escenario termine en verde.

- **Por qué no en el World:** Cucumber crea un World nuevo para cada intento, igual que para cada escenario. Un contador en `this` volvería a empezar en cero en el reintento y el paso fallaría siempre. Lo que debe sobrevivir entre intentos vive a nivel de módulo (por proceso) y se identifica con `pickle.id`, que es el mismo en ambos intentos.
- **Úsalo con criterio:** los reintentos esconden la inestabilidad, no la eliminan. Limítalos con `retryTagFilter` a escenarios marcados conscientemente como `@inestable`, y registra cada uno en el backlog para corregir su causa (el Módulo 15 enseña a investigarla con el Trace Viewer).
- **`@rerun.txt`:** cuando algo falla definitivamente, el archivo lista `ruta:línea` de cada escenario. `npx cucumber-js @rerun.txt` vuelve a ejecutar solo esos, ideal para un segundo paso en CI.

</details>

# Parte V: Observabilidad, reporting y CI/CD

Depuración avanzada y análisis forense de tests inestables, reportes corporativos con Allure y pipelines de producción en GitHub Actions con sharding.

---

## Módulo 15: Observabilidad y depuración avanzada

Un test que falla solo es útil si puedes entender **por qué** falló en minutos, no en horas. Este módulo cubre las herramientas que Playwright ofrece para ver lo que pasó dentro del navegador: el Inspector, el modo UI, Codegen, el Trace Viewer y un método sistemático para diagnosticar tests inestables.

> **Nota:** Todos los ejemplos de este módulo usan esta configuración base. Los sitios de práctica son públicos: [saucedemo.com](https://www.saucedemo.com) y [the-internet.herokuapp.com](https://the-internet.herokuapp.com).

```ts
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'https://www.saucedemo.com',
    // Sauce Demo marca sus elementos con data-test, no con data-testid.
    testIdAttribute: 'data-test',
    trace: 'on',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

### 15.1 Playwright Inspector

**Concepto.** El Inspector es una ventana de depuración que se abre junto al navegador y **pausa** el test antes de cada acción. Desde ahí puedes avanzar paso a paso, ver qué elemento resuelve cada localizador y probar localizadores nuevos sobre la página real.

**Bajo el capó.** Cuando activas la depuración, Playwright ejecuta el navegador en modo visible (*headed*), quita el timeout del test y, antes de cada llamada a la API, envía al Inspector la acción pendiente y espera tu orden. El Inspector resalta en la página el elemento que resolvió el localizador y muestra el **registro de actionability**: las comprobaciones (visible, estable, habilitado, recibe eventos) que Playwright hizo antes de actuar.

Hay tres formas de abrirlo:

```bash
# 1. La opción --debug: abre el Inspector y pausa antes de la primera acción
npx playwright test tests/modulo-15/checkout-steps.spec.ts --debug

# 2. Depurar desde una línea concreta del archivo
npx playwright test tests/modulo-15/checkout-steps.spec.ts:3 --debug

# 3. La variable de entorno equivalente (macOS, Linux, Git Bash)
PWDEBUG=1 npx playwright test tests/modulo-15/checkout-steps.spec.ts
```

Según la ayuda de Playwright 1.65.1, `--debug` es un atajo de `PWDEBUG=1` más `--timeout=0 --max-failures=1 --headed --workers=1`. Acepta un modo opcional: `--debug=inspector` (el predeterminado) o `--debug=cli`.

| Opción que activa `--debug` | Por qué la necesita la depuración |
|---|---|
| `--headed` | Para ver el navegador |
| `--timeout=0` | Para que el test no se corte mientras lo inspeccionas |
| `--workers=1` | Para depurar un solo test a la vez |
| `--max-failures=1` | Para detenerse en el primer fallo |

**`page.pause()`** pausa el test en un punto exacto del código, sin depurar todo lo anterior:

```ts
// tests/modulo-15/pause.spec.ts
import { test } from '@playwright/test';

test('pausar justo antes de iniciar sesión', async ({ page }) => {
  await page.goto('/');
  // Solo pausa si el test corre con navegador visible (--headed o --debug).
  // En una ejecución normal sin navegador visible, esta línea no hace nada.
  await page.pause();
  await page.getByPlaceholder('Username').fill('standard_user');
});
```

> **Nota:** Nunca subas al repositorio un `page.pause()` olvidado. En modo sin navegador visible no bloquea, pero con `--headed` deja el test detenido indefinidamente.

**Caso de uso para SDET.** Un localizador funciona en tu máquina, pero en la página real resuelve otro elemento. Con `--debug` ves exactamente qué elemento se resaltó y por qué Playwright esperó, sin agregar `console.log` ni capturas.

### 15.2 Modo UI

**Concepto.** El modo UI (`--ui`) es una aplicación de escritorio que combina un explorador de tests, un *watch mode* y un Trace Viewer integrado. Es la forma más cómoda de trabajar localmente.

```bash
npx playwright test --ui
```

| Función | Para qué sirve |
|---|---|
| Lista de tests con filtros | Ejecutar un test, un archivo o un proyecto con un clic |
| *Watch mode* (icono del ojo) | Reejecutar el test automáticamente al guardar el archivo |
| Línea de tiempo y acciones | Ver cada acción con su captura antes y después |
| *Pick locator* | Apuntar a un elemento y obtener el localizador recomendado |
| Pestañas Network, Console, Errors | Lo mismo que el Trace Viewer, en vivo |

> **Nota:** `--ui-host` y `--ui-port` sirven el modo UI por HTTP. Es útil para usarlo dentro de un contenedor o una máquina remota, abriéndolo desde tu navegador.

### 15.3 Codegen avanzado

**Concepto.** Codegen abre un navegador y **graba** tus acciones como código de test. Elige localizadores siguiendo la misma prioridad que recomienda Playwright: rol, texto, etiqueta, test id.

**Bajo el capó.** Codegen inyecta en la página un script que escucha clics y teclado. Para cada elemento calcula varios localizadores candidatos y se queda con el más resistente: el que identifica al elemento de forma única con la menor dependencia de la estructura del DOM.

Estas opciones se verificaron con `npx playwright codegen --help` en la versión 1.65.1:

```bash
# Emular un dispositivo móvil (viewport, user agent, toques)
npx playwright codegen --device="iPhone 15" https://www.saucedemo.com

# Tamaño de ventana fijo
npx playwright codegen --viewport-size="1280,720" https://www.saucedemo.com

# Usar data-test como atributo de test id (como en Sauce Demo)
npx playwright codegen --test-id-attribute=data-test https://www.saucedemo.com

# Guardar la sesión al cerrar (cookies y localStorage)...
npx playwright codegen --save-storage=.auth/manual.json https://www.saucedemo.com
# ...y reutilizarla después, ya autenticado
npx playwright codegen --load-storage=.auth/manual.json https://www.saucedemo.com/inventory.html

# Escribir el código directamente en un archivo
npx playwright codegen -o tests/modulo-15/recorded.spec.ts https://www.saucedemo.com

# Emular idioma, zona horaria y esquema de color
npx playwright codegen --lang=es-MX --timezone="America/Mexico_City" --color-scheme=dark https://www.saucedemo.com
```

| Opción | Efecto |
|---|---|
| `--device` | Emula un dispositivo del catálogo de Playwright |
| `--viewport-size` | Fija el tamaño de la ventana |
| `--test-id-attribute` | Atributo que Codegen usará para `getByTestId` |
| `--save-storage` / `--load-storage` | Guarda o carga el estado de la sesión |
| `-o, --output` | Escribe el script en un archivo |
| `--target` | Lenguaje de salida: `playwright-test` (predeterminado), `python`, `java`, `csharp`… |
| `--save-har` | Guarda toda la red en un archivo HAR (Módulo 10) |
| `--lang`, `--timezone`, `--geolocation`, `--color-scheme` | Emulación del navegador |

> **Nota:** Codegen es un **acelerador**, no un generador de frameworks. El código grabado repite valores literales, no usa Page Objects y no tiene aserciones significativas. Refactorízalo con los patrones del Módulo 13 antes de subirlo al repositorio.

### 15.4 Trace Viewer a fondo

**Concepto.** Un *trace* es la "caja negra" de un test: un archivo `trace.zip` que registra cada acción, el estado del DOM antes y después, la red, la consola y el código fuente. Con él puedes depurar un fallo de CI sin reproducirlo en tu máquina.

**Bajo el capó.** Mientras el trace está activo, Playwright registra en el proceso del navegador un flujo de eventos: cada llamada de la API con sus parámetros, capturas del DOM serializado (no imágenes: el DOM real, que el visor vuelve a renderizar), las peticiones de red y los mensajes de consola. Al terminar, lo empaqueta en un zip.

Este es el contenido real de un `trace.zip` generado por el test de esta sección (los hashes se acortaron):

```text
test.trace                   ← eventos del runner: pasos de test.step, hooks, fixtures
1-trace.trace                ← eventos del navegador: acciones, snapshots del DOM
1-trace.network              ← peticiones y respuestas de red
1-trace.stacks               ← pila de llamadas de cada acción (para la pestaña Source)
resources/<sha1>.html|css|json|woff2 ← recursos de la página para reconstruir los snapshots
src/<sha1>.ts                ← copia del archivo de test
screencast/page@…jpeg        ← fotogramas de la película de la ejecución
```

El test de ejemplo usa `test.step` para agrupar las acciones:

```ts
// tests/modulo-15/checkout-steps.spec.ts
import { test, expect } from '@playwright/test';

test('compra con pasos legibles en el trace', async ({ page }) => {
  await test.step('Iniciar sesión como standard_user', async () => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory/);
  });

  await test.step('Añadir la mochila al carrito', async () => {
    const item = page.getByTestId('inventory-item').filter({ hasText: 'Sauce Labs Backpack' });
    await item.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });
});
```

Para abrir el trace:

```bash
npx playwright show-trace test-results/<carpeta-del-test>/trace.zip
```

También puedes arrastrar el zip a [trace.playwright.dev](https://trace.playwright.dev): el visor se ejecuta en tu navegador y el archivo no se sube a ningún servidor.

| Pestaña | Qué te dice |
|---|---|
| **Actions** | Cada acción en orden, agrupada por `test.step`, con su duración |
| **Before / Action / After** | El DOM reconstruido antes, durante y después de la acción; puedes inspeccionarlo con DevTools |
| **Call** | Parámetros de la llamada, localizador usado y registro de actionability |
| **Log** | Lo que Playwright hizo internamente: esperas, reintentos, scroll |
| **Network** | Peticiones con cabeceras, cuerpo, estado y tiempos |
| **Console** | `console.log`, advertencias y errores de la página |
| **Source** | La línea del test que ejecutó la acción (de `1-trace.stacks` y `src/`) |
| **Errors** | El error y su pila |
| **Attachments** | Archivos adjuntos con `testInfo.attach` |

#### Modos de trace

La opción `trace` (en `use` o con `--trace` en la línea de comandos) acepta estos valores en la versión 1.65.1:

| Modo | Graba | Conserva el zip |
|---|---|---|
| `off` | Nunca | — |
| `on` | Siempre | Siempre |
| `on-first-retry` | Solo en el primer reintento | Siempre que se grabe |
| `on-all-retries` | En todos los reintentos | Siempre que se grabe |
| `retain-on-failure` | En todos los intentos | Solo si el intento falló |
| `retain-on-first-failure` | Solo en el primer intento | Solo si falló |
| `retain-on-failure-and-retries` | En todos los intentos | Si falló, y en todos los reintentos |

**Recomendación corporativa:** `on-first-retry` en CI (la grabación solo cuesta cuando ya hubo un fallo) y `retain-on-failure` si no usas reintentos. `on` es útil para depurar localmente, pero hace la suite más lenta y genera archivos grandes.

#### `test.step` y su efecto en el trace y los reportes

`test.step(título, cuerpo, opciones?)` agrupa acciones bajo un nombre de negocio. El título aparece en el Trace Viewer, en el reporte HTML, en Allure (Módulo 16) y en el mensaje de error. Opciones verificadas en los tipos de la versión 1.65.1:

| Opción | Efecto |
|---|---|
| `box: true` | El error se reporta en la línea que **llamó** al step, no dentro del helper |
| `timeout` | Timeout propio del step |
| `location` | Ubicación personalizada para el reporte |

`box: true` es clave en los helpers reutilizables. Sin esa opción, un fallo dentro de `login()` apunta a la línea interna del helper, que es la misma para todos los tests. Con `box: true` apunta a la línea del test que lo llamó:

```ts
// tests/modulo-15-ex/boxed-step.spec.ts
import { test, expect, type Page } from '@playwright/test';

async function login(page: Page, user: string): Promise<void> {
  // box: true hace que un fallo apunte a la llamada login(...), no a esta línea interna.
  await test.step(`Iniciar sesión como ${user}`, async () => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill(user);
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByTestId('title')).toHaveText('Products', { timeout: 2000 });
  }, { box: true });
}

test('usuario bloqueado: el error apunta a la llamada del helper', async ({ page }) => {
  await login(page, 'locked_out_user');
});
```

El test falla (el usuario bloqueado no llega al inventario), y el reporte JSON ubica el error en `boxed-step.spec.ts:16`: la línea `await login(page, 'locked_out_user');`.

#### `error-context.md`: contexto listo para analizar

Cuando un test falla, Playwright 1.65.1 escribe junto a sus artefactos un archivo `error-context.md`. Este es el inicio real del que generó el test inestable de la sección 15.5:

```text
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: modulo-15/flaky-demo.spec.ts >> badge del carrito (inestable a propósito)
- Location: tests/modulo-15/flaky-demo.spec.ts:4:1

# Error details
...
```

El archivo está pensado para entregárselo a un asistente de IA junto con el código. El Módulo 18 lo usa para el triage automático de fallos con Claude.

### 15.5 Análisis forense de tests inestables

**Concepto.** Un test inestable (*flaky*) pasa y falla sin cambios en el código. Es el peor enemigo de una suite: el equipo deja de confiar en los resultados y empieza a ignorar los fallos reales.

**Bajo el capó: cómo los reporta Playwright.** Cuando un test falla y luego pasa en un reintento, su resultado final no es "passed" sino **flaky**. Este test simula exactamente eso: falla en el primer intento y pasa en el reintento.

```ts
// tests/modulo-15/flaky-demo.spec.ts
import { test, expect } from '@playwright/test';

// Simula un test inestable: falla en el primer intento y pasa en el reintento.
test('badge del carrito (inestable a propósito)', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  const expectedTitle = testInfo.retry === 0 ? 'Productos' : 'Products';
  await expect(page.getByTestId('title')).toHaveText(expectedTitle, { timeout: 2000 });
});
```

```bash
npx playwright test tests/modulo-15/flaky-demo.spec.ts --retries=1 --trace=on-first-retry --reporter=list
```

Salida real (los tiempos se reemplazaron por `Xs`):

```text
  ✘  1 [chromium] › tests/modulo-15/flaky-demo.spec.ts:4:1 › badge del carrito (inestable a propósito) (Xs)
  ✓  2 [chromium] › tests/modulo-15/flaky-demo.spec.ts:4:1 › badge del carrito (inestable a propósito) (retry #1) (Xs)

  1) [chromium] › tests/modulo-15/flaky-demo.spec.ts:4:1 › badge del carrito (inestable a propósito)

    Error: expect(locator).toHaveText(expected) failed

    Locator:  getByTestId('title')
    Expected: "Productos"
    Received: "Products"
    Timeout:  2000ms
    ...

  1 flaky
    [chromium] › tests/modulo-15/flaky-demo.spec.ts:4:1 › badge del carrito (inestable a propósito)
```

Con `--trace=on-first-retry`, cada intento deja su propia carpeta en `test-results/`:

```text
test-results/
├── modulo-15-flaky-demo-badge-…-chromium/          ← intento 1: error-context.md
└── modulo-15-flaky-demo-badge-…-chromium-retry1/   ← reintento: trace.zip
```

> **Nota:** Por defecto, un test flaky **no** hace fallar la ejecución: el proceso termina con código 0. Con `--fail-on-flaky-tests`, el mismo comando terminó con código 1. Úsalo en la rama principal si tu equipo trata la inestabilidad como un defecto.

#### Un caso real: una carrera contra el reloj

La página [Dynamic Loading 2](https://the-internet.herokuapp.com/dynamic_loading/2) muestra "Hello World!" unos 5 segundos después de pulsar **Start**. Primero, el anti-patrón: comprobar la visibilidad en un instante.

```ts
// tests/modulo-15/dynamic-loading.spec.ts
import { test, expect } from '@playwright/test';

test.use({ baseURL: 'https://the-internet.herokuapp.com' });

test('anti-patrón: comprobación instantánea con isVisible()', async ({ page }) => {
  await page.goto('/dynamic_loading/2');
  await page.getByRole('button', { name: 'Start' }).click();
  // isVisible() responde en este instante, sin esperar: el texto todavía no existe.
  expect(await page.getByText('Hello World!').isVisible()).toBe(true);
});

test('correcto: aserción web-first que reintenta', async ({ page }) => {
  await page.goto('/dynamic_loading/2');
  await page.getByRole('button', { name: 'Start' }).click();
  const start = Date.now();
  await expect(page.getByText('Hello World!')).toBeVisible({ timeout: 10_000 });
  console.log(`El texto apareció tras ~${Math.round((Date.now() - start) / 1000)} s`);
});
```

Salida real:

```text
  ✘  1 [chromium] › tests/modulo-15/dynamic-loading.spec.ts:5:1 › anti-patrón: comprobación instantánea con isVisible() (Xs)
El texto apareció tras ~5 s
  ✓  2 [chromium] › tests/modulo-15/dynamic-loading.spec.ts:12:1 › correcto: aserción web-first que reintenta (Xs)

    Error: expect(received).toBe(expected) // Object.is equality

    Expected: true
    Received: false
```

El primero falla siempre: es un error determinista y fácil de ver. El caso traicionero es el siguiente, porque el texto tarda **casi exactamente lo mismo** que el timeout por defecto de `expect` (5 segundos):

```ts
// tests/modulo-15/race.spec.ts
import { test, expect } from '@playwright/test';

test.use({ baseURL: 'https://the-internet.herokuapp.com' });

test('carga dinámica con el timeout por defecto de expect (5 s)', async ({ page }) => {
  await page.goto('/dynamic_loading/2');
  await page.getByRole('button', { name: 'Start' }).click();
  await expect(page.getByText('Hello World!')).toBeVisible();
});
```

Ejecutado solo, en una máquina tranquila, pasó. Repetido en paralelo, falló la mayoría de las veces:

```bash
npx playwright test tests/modulo-15/race.spec.ts --repeat-each=10 --workers=5 --trace=off --reporter=dot
```

| Ejecución | Pasaron | Fallaron |
|---|---|---|
| 1 | 3 | 7 |
| 2 | 2 | 8 |
| 3 | 1 | 9 |

(Tus números serán distintos: dependen de la carga del servidor y de tu red. Lo importante es que el resultado **varía**.) La causa raíz no es Playwright: es un timeout sin margen. La corrección es darle un timeout explícito con holgura a esa aserción, o esperar a una señal de la aplicación (que desaparezca el indicador de carga).

#### Método de investigación

```bash
# 1. Reproducir: muchas repeticiones en paralelo y sin reintentos, para que el fallo no se oculte
npx playwright test tests/modulo-15/race.spec.ts --repeat-each=20 --workers=5 --retries=0

# 2. Capturar traces de los intentos que fallan, para comparar uno que pasa con uno que falla
npx playwright test tests/modulo-15/race.spec.ts --repeat-each=20 --trace=retain-on-failure

# 3. Reejecutar solo lo que falló en la última ejecución
npx playwright test --last-failed

# 4. Detenerse en el primer fallo para no esperar toda la suite
npx playwright test -x
```

Al comparar un trace que pasa con uno que falla, busca **la primera diferencia** en la pestaña Actions: una acción que ocurrió antes de que la UI respondiera, una petición que tardó más o un elemento que se volvió a renderizar.

| Síntoma en el trace | Causa probable | Solución |
|---|---|---|
| La aserción se evaluó una sola vez y falló | Aserción instantánea (`isVisible()`, `textContent()` + `expect` normal) | Aserción web-first: `await expect(locator).toBeVisible()` |
| La espera agotó el timeout justo cuando aparecía el elemento | Timeout sin margen respecto al tiempo real de la app | Timeout explícito con holgura o esperar una señal de la app |
| Clic sobre un elemento que después se vuelve a renderizar | La hidratación de React o Angular no había terminado | Esperar un indicador de "listo" o la respuesta de la API |
| Falla solo en paralelo | Datos compartidos entre tests | Datos únicos por test y seeding por API (Módulo 12) |
| Falla solo en CI | Menos CPU, más latencia | Menos workers en CI, revisar `actionTimeout` y `expect.timeout` |
| `strict mode violation` intermitente | Dos elementos iguales durante una transición | Localizador más específico o esperar a que desaparezca el anterior |
| Falla a cierta hora o fecha | Dependencia del reloj real | `page.clock` (Módulo 8) |
| `pageerror` en la consola antes del fallo | Error de JavaScript de la aplicación | Reportarlo como bug de producto, no del test |

> **Caso de uso para SDET:** Los reintentos **ocultan** la inestabilidad, no la corrigen. Revisa cada semana la lista de tests marcados como flaky en el reporte, abre un ticket por cada uno y trátalos como deuda técnica con dueño.

### Ejercicios del módulo 15

#### Ejercicio 1 (básico): Leer un trace

Ejecuta `tests/modulo-15/checkout-steps.spec.ts` con `--trace=on` y ábrelo con `npx playwright show-trace`.

**Criterios de verificación:**

1. Ves dos grupos en la pestaña Actions, con los títulos exactos de los dos `test.step`.
2. Identificas en la pestaña Network la petición del documento principal de `https://www.saucedemo.com/` y su código de estado.
3. En la acción del clic en **Add to cart**, la pestaña Before muestra el botón con el texto "Add to cart" y la pestaña After muestra "Remove".

<details>
<summary>Solución</summary>

```bash
npx playwright test tests/modulo-15/checkout-steps.spec.ts --trace=on
npx playwright show-trace test-results/modulo-15-checkout-steps-*/trace.zip
```

1. Los grupos se llaman "Iniciar sesión como standard_user" y "Añadir la mochila al carrito": son los títulos que recibe `test.step`.
2. En Network, filtra por "saucedemo.com": la primera petición es el documento HTML y responde 200.
3. Sauce Demo cambia el botón a "Remove" después de añadir el producto: la comparación Before/After demuestra que la acción realmente cambió el estado de la página. Esa es la evidencia que buscas cuando un test dice que "hizo clic" pero el resultado no cambió.

</details>

#### Ejercicio 2 (intermedio): Helpers con errores que apuntan al test

Escribe un helper `addToCart(page, productName)` que añada un producto de Sauce Demo y verifique el badge. Úsalo en dos tests: uno con un producto que existe y otro con `'Producto inexistente'`.

**Criterios de verificación:**

1. El helper usa `test.step` con `box: true`.
2. El segundo test falla, y el reporte apunta a la línea del **test** que llamó a `addToCart`, no a una línea del helper.
3. Compruébalo con `--reporter=json`: el campo `error.location.line` del resultado fallido coincide con la línea de la llamada.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-15-ex/add-to-cart-helper.spec.ts
import { test, expect, type Page } from '@playwright/test';

async function addToCart(page: Page, productName: string): Promise<void> {
  await test.step(`Añadir "${productName}" al carrito`, async () => {
    const item = page.getByTestId('inventory-item').filter({ hasText: productName });
    await item.getByRole('button', { name: 'Add to cart' }).click({ timeout: 2000 });
    await expect(page.getByTestId('shopping-cart-badge')).toBeVisible();
  }, { box: true });
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
});

test('añade un producto existente', async ({ page }) => {
  await addToCart(page, 'Sauce Labs Backpack');
});

test('un producto inexistente falla en la línea del test', async ({ page }) => {
  await addToCart(page, 'Producto inexistente');
});
```

```bash
npx playwright test tests/modulo-15-ex/add-to-cart-helper.spec.ts --trace=off --reporter=json > reporte.json
```

En `reporte.json`, el resultado fallido tiene `error.location.line` igual a la línea de `await addToCart(page, 'Producto inexistente');`. Sin `box: true`, apuntaría a la línea del `click` dentro del helper, que es igual para todos los tests que lo usan y no dice cuál falló.

</details>

#### Ejercicio 3 (intermedio): Corregir la carrera de Dynamic Loading

Toma `tests/modulo-15/race.spec.ts` y corrígelo.

**Criterios de verificación:**

1. Con `--repeat-each=20 --workers=5 --retries=0`, los 20 intentos pasan.
2. La corrección **no** usa `page.waitForTimeout()`.
3. Explica en un comentario cuál era la causa raíz.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-15-ex/race-fixed.spec.ts
import { test, expect } from '@playwright/test';

test.use({ baseURL: 'https://the-internet.herokuapp.com' });

test('carga dinámica sin carrera', async ({ page }) => {
  await page.goto('/dynamic_loading/2');
  await page.getByRole('button', { name: 'Start' }).click();

  // Causa raíz: la app tarda ~5 s en mostrar el texto, y el timeout por defecto de expect
  // también es de 5 s. Cualquier lentitud extra (red, CPU, workers en paralelo) lo agota.
  // Primero esperamos la señal de la app: que desaparezca el indicador de carga...
  await expect(page.locator('#loading')).toBeHidden({ timeout: 15_000 });
  // ...y después verificamos el resultado, que ya debe estar presente.
  await expect(page.getByText('Hello World!')).toBeVisible();
});
```

```bash
npx playwright test tests/modulo-15-ex/race-fixed.spec.ts --repeat-each=20 --workers=5 --retries=0 --trace=off --reporter=dot
```

Resultado de la verificación: `20 passed`. `waitForTimeout` habría "funcionado" con un número mágico, pero haría el test siempre lento y seguiría fallando en un día de red mala. Esperar la señal de la aplicación es rápido cuando la app es rápida, y paciente cuando es lenta.

</details>

#### Ejercicio 4 (reto): Una fixture que captura errores de consola

Crea una fixture **automática** (se aplica a todos los tests sin pedirla) que registre los `console.error` y los errores de JavaScript no capturados (`pageerror`) de la página, y que los adjunte al reporte al terminar el test, pase o falle.

**Criterios de verificación:**

1. La fixture usa `{ auto: true }`.
2. Un test que visita `https://the-internet.herokuapp.com/javascript_error` pasa y tiene un adjunto `errores-de-consola` con el texto real del error.
3. Un test sin errores de consola no tiene ese adjunto.

<details>
<summary>Solución</summary>

```ts
// fixtures/console-guard.ts
import { test as base, expect } from '@playwright/test';

export const test = base.extend<{ consoleGuard: void }>({
  consoleGuard: [
    async ({ page }, use, testInfo) => {
      const problems: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error') problems.push(`[console.error] ${message.text()}`);
      });
      page.on('pageerror', (error) => problems.push(`[pageerror] ${error.message}`));

      await use();

      // Al terminar el test (pase o falle) se adjunta la evidencia al reporte.
      if (problems.length > 0) {
        await testInfo.attach('errores-de-consola', {
          body: problems.join('\n'),
          contentType: 'text/plain',
        });
      }
    },
    { auto: true },
  ],
});

export { expect };
```

```ts
// tests/modulo-15-ex/console-guard.spec.ts
import { test, expect } from '../../fixtures/console-guard.ts';

test.use({ baseURL: 'https://the-internet.herokuapp.com' });

test('la página de errores de JavaScript queda registrada en el reporte', async ({ page }, testInfo) => {
  await page.goto('/javascript_error');
  await expect(page.getByText('This page has a JavaScript error')).toBeVisible();
  // La fixture automática adjunta los errores después de este punto; aquí solo comprobamos el título.
  expect(testInfo.title).toContain('JavaScript');
});
```

En la verificación, el reporte JSON mostró el adjunto `errores-de-consola` con este contenido real:

```text
[pageerror] Cannot read properties of undefined (reading 'xyz')
```

La línea de código después de `await use()` es el *teardown* de la fixture: se ejecuta cuando el test ya terminó, por eso puede adjuntar todo lo que pasó durante el test. El Módulo 13 explica el ciclo de vida de las fixtures en detalle.

</details>

---

## Módulo 16: Reportes corporativos y Allure

Un reporte es la interfaz entre tu suite y el resto de la empresa: desarrolladores que necesitan el error exacto, líderes que necesitan tendencias y auditores que necesitan evidencia. Este módulo cubre los reporters integrados de Playwright, Allure 3 y cómo escribir un reporter propio.

### 16.1 Reporters integrados

**Concepto.** Un *reporter* es un objeto que recibe eventos del runner ("empezó la suite", "terminó este test", "terminó todo") y los convierte en una salida: texto en la terminal, un archivo XML o un sitio HTML.

**Bajo el capó.** El runner de Playwright ejecuta los tests en procesos *worker* separados. Cada worker envía sus eventos al proceso principal, y este los reparte a **todos** los reporters configurados. Por eso puedes combinar varios: cada uno recibe la misma información y produce su propio formato.

Para comparar los reporters se usó esta pequeña suite con un test que pasa, uno que falla a propósito y uno omitido:

```ts
// tests/modulo-16/reporting-demo.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Login de Sauce Demo', () => {
  test('usuario estándar entra al inventario', { tag: '@smoke' }, async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory/);
  });

  test('usuario bloqueado ve el mensaje de error', async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    // Falla a propósito: el texto real empieza con "Epic sadface".
    await expect(page.getByTestId('error')).toHaveText('Usuario bloqueado', { timeout: 2000 });
  });

  test('recuperación de contraseña', async () => {
    test.skip(true, 'Sauce Demo no tiene recuperación de contraseña');
  });
});
```

| Reporter | Salida | Uso ideal |
|---|---|---|
| `list` | Una línea por test, con ✓ / ✘ | Desarrollo local |
| `line` | Una sola línea que se actualiza: `[2/3] …` | CI con logs compactos |
| `dot` | Un carácter por test | Suites de miles de tests |
| `html` | Sitio navegable con traces, capturas y videos | Revisión humana |
| `json` | Un archivo con toda la ejecución | Dashboards y scripts propios |
| `junit` | XML estándar | Jenkins, Azure DevOps, Xray, TestRail |
| `blob` | Un zip con los eventos crudos | Unir reportes después del sharding (Módulo 17) |
| `github` | Anotaciones `::error` / `::notice` | Comentarios en la PR de GitHub |

Salida real del reporter `dot` para la suite anterior: `·` es un test que pasó, `F` uno que falló y `°` uno omitido.

```text
Running 3 tests using 1 worker
·F°
```

#### Varios reporters a la vez

```ts
// playwright.reporting.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/modulo-16',
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: 'reports/results.json' }],
    ['junit', { outputFile: 'reports/junit.xml' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  use: { baseURL: 'https://www.saucedemo.com', testIdAttribute: 'data-test', trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

```bash
npx playwright test -c playwright.reporting.config.ts
```

Inicio real de `reports/junit.xml`:

```xml
<testsuites id="" name="" tests="3" failures="1" skipped="1" errors="0" time="4.636804">
<testsuite name="reporting-demo.spec.ts" timestamp="2026-11-28T14:39:53.125Z" hostname="chromium" tests="3" failures="1" skipped="1" time="3.519" errors="0">
<testcase name="Login de Sauce Demo › usuario estándar entra al inventario" classname="reporting-demo.spec.ts" time="0.782">
</testcase>
<testcase name="Login de Sauce Demo › usuario bloqueado ve el mensaje de error" classname="reporting-demo.spec.ts" time="2.736">
<system-out>
<![CDATA[
[[ATTACHMENT|../test-results/reporting-demo-Login-de-Sa-441cf-eado-ve-el-mensaje-de-error-chromium/error-context.md]]
...
<failure message="expect(locator).toHaveText(expected) failed" type="expect.toHaveText">
```

Las líneas `[[ATTACHMENT|…]]` son la convención que entienden Jenkins y otras herramientas para enlazar evidencia (aquí, el trace y el `error-context.md`).

El archivo `reports/results.json` tiene cuatro claves de primer nivel: `config`, `suites`, `errors` y `stats`. Este es el bloque `stats` real:

```json
{
  "startTime": "2026-11-28T14:39:53.107Z",
  "duration": 4636.804,
  "expected": 1,
  "skipped": 1,
  "unexpected": 1,
  "flaky": 0
}
```

| Campo de `stats` | Significado |
|---|---|
| `expected` | Tests con el resultado esperado (normalmente, pasaron) |
| `unexpected` | Tests con un resultado inesperado (fallaron) |
| `flaky` | Fallaron y luego pasaron en un reintento |
| `skipped` | Omitidos |

> **Nota:** En el JSON, los tags se guardan sin `@`: el test etiquetado `@smoke` aparece con `"tags": ["smoke"]`.

### 16.2 Allure 3 con allure-playwright

**Concepto.** Allure es un reporte de pruebas orientado a negocio: organiza los resultados por épica, funcionalidad e historia, muestra severidades, dueños, tendencias entre ejecuciones y categorías de fallos. Es un estándar de facto en equipos corporativos.

**Bajo el capó.** El trabajo se divide en dos piezas independientes:

1. **El adaptador** (`allure-playwright`) es un reporter de Playwright. Durante la ejecución escribe en `allure-results/` un `*-result.json` por test, más un archivo por cada adjunto. No genera ningún HTML.
2. **La herramienta de reporte** (el paquete `allure`, versión 3) lee esos archivos y genera el sitio HTML. Allure 3 está escrito en Node.js: a diferencia de Allure 2, **no necesita Java**.

```bash
# Adaptador (lo usa Playwright) y API de metadatos (la usan tus tests)
npm install -D allure-playwright allure-js-commons

# Herramienta de reporte (Allure 3)
npm install -D allure
```

> **Nota:** `allure-js-commons` se instala como dependencia de `allure-playwright`, pero si tus tests la importan directamente, decláralo también en tu `package.json`: no dependas de una dependencia transitiva.

#### Metadatos en los tests

La API de `allure-js-commons` 3.15.0 es asíncrona: cada función devuelve una promesa, así que lleva `await`.

```ts
// tests/modulo-16-allure/checkout-allure.spec.ts
import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';

test('checkout de un producto', { tag: ['@smoke', '@checkout'] }, async ({ page }) => {
  await allure.epic('E-commerce');
  await allure.feature('Checkout');
  await allure.story('Compra de un solo producto');
  await allure.severity(allure.Severity.CRITICAL);
  await allure.owner('equipo-qa');
  await allure.issue('SHOP-123');
  await allure.tms('TC-456');
  await allure.link('https://www.saucedemo.com', 'Sitio bajo prueba');
  await allure.parameter('usuario', 'standard_user');
  await allure.parameter('contraseña', 'secret_sauce', { mode: 'masked' });

  await allure.step('Iniciar sesión', async () => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
  });

  await allure.step('Añadir la mochila al carrito', async () => {
    const item = page.getByTestId('inventory-item').filter({ hasText: 'Sauce Labs Backpack' });
    await item.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });

  await allure.attachment('Carrito', await page.screenshot(), allure.ContentType.PNG);
  await allure.attachment('Datos del pedido', JSON.stringify({ items: 1 }, null, 2), allure.ContentType.JSON);
});
```

| Función | Qué agrega |
|---|---|
| `epic`, `feature`, `story` | Jerarquía de comportamiento (vista "Behaviors") |
| `severity` | `BLOCKER`, `CRITICAL`, `NORMAL`, `MINOR`, `TRIVIAL` (enum `allure.Severity`) |
| `owner` | Responsable del test |
| `tag` / `tags` | Etiquetas; los tags de Playwright (`@smoke`) se convierten automáticamente |
| `issue(url, name?)`, `tms(url, name?)`, `link(url, name?, type?)` | Enlaces a Jira, TestRail u otros |
| `parameter(name, value, options?)` | Parámetros del caso; `mode: 'masked'` o `'hidden'` |
| `step(name, body)` | Paso con nombre de negocio |
| `attachment(name, content, type)` | Archivo adjunto (captura, JSON, log) |
| `description(markdown)` | Descripción del caso |

> **Nota:** En Allure 3, `issue` y `tms` reciben **primero la URL**: `issue(url, name?)`. Si configuras plantillas de enlaces (abajo), basta con pasar el identificador: `allure.issue('SHOP-123')`. Código de versiones anteriores como `allure.issue('SHOP-123', 'https://…')` invierte los argumentos.

> **Nota de seguridad:** `mode: 'masked'` oculta el valor **solo en la interfaz del reporte**. En el archivo `*-result.json`, la verificación encontró `"value": "secret_sauce"` en texto plano. Nunca pases contraseñas reales como parámetros: cualquiera con acceso a `allure-results` puede leerlas.

#### Configuración del adaptador

```ts
// playwright.allure.config.ts
import { defineConfig, devices } from '@playwright/test';
import * as os from 'node:os';

export default defineConfig({
  testDir: './tests/modulo-16-allure',
  reporter: [
    ['line'],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        suiteTitle: true,
        links: {
          issue: { urlTemplate: 'https://jira.example.com/browse/%s', nameTemplate: 'Issue %s' },
          tms: { urlTemplate: 'https://testrail.example.com/index.php?/cases/view/%s', nameTemplate: 'Caso %s' },
        },
        environmentInfo: {
          ENTORNO: process.env.ENV ?? 'qa',
          NODE: process.version,
          SO: `${os.platform()} ${os.release()}`,
        },
        categories: [
          { name: 'Errores de producto', messageRegex: '.*expect.*', matchedStatuses: ['failed'] },
          { name: 'Tests inestables', matchedStatuses: ['passed', 'failed'], flaky: true },
        ],
      },
    ],
  ],
  use: { baseURL: 'https://www.saucedemo.com', testIdAttribute: 'data-test' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

| Opción | Efecto |
|---|---|
| `resultsDir` | Carpeta de resultados (predeterminada: `allure-results`) |
| `detail` | Incluye como pasos las acciones internas de Playwright (`Fill`, `Click`…) |
| `suiteTitle` | Usa el título del archivo como suite |
| `links` | Plantillas `%s` para `issue`, `tms` u otros tipos |
| `environmentInfo` | Se escribe como `environment.properties` |
| `categories` | Reglas para clasificar fallos; se escriben en `categories.json` |

Después de ejecutar `npx playwright test -c playwright.allure.config.ts`, la carpeta `allure-results` contenía un `*-result.json`, dos `*-attachment.*` (el PNG y el JSON), `categories.json` y `environment.properties`. El `environment.properties` real:

```text
ENTORNO=qa
NODE=v26.13.1
SO=darwin 25.3.0
```

Y estos son los enlaces que quedaron en el resultado, ya resueltos con las plantillas:

```json
[
  { "url": "https://jira.example.com/browse/SHOP-123", "type": "issue", "name": "Issue SHOP-123" },
  { "url": "https://testrail.example.com/index.php?/cases/view/TC-456", "type": "tms", "name": "Caso TC-456" },
  { "url": "https://www.saucedemo.com", "name": "Sitio bajo prueba" }
]
```

#### Generar y abrir el reporte con Allure 3

Comandos verificados con `allure` 3.33.0:

```bash
# Generar el sitio HTML en ./allure-report
npx allure generate ./allure-results --output allure-report

# Servir el reporte y abrirlo en el navegador
npx allure open allure-report

# Ejecutar los tests y generar el reporte en un solo paso
npx allure run -- npx playwright test

# Fallar si hay más fallos de los permitidos (puerta de calidad)
npx allure quality-gate --max-failures 0 ./allure-results
```

`allure quality-gate --max-failures 0` sobre resultados con un test fallido imprimió esto y terminó con código 1 (con `--max-failures 1`, terminó con 0):

```text
Quality Gate failed with following issues:

 ⨯ The number of failed tests 1 exceeds the allowed threshold value 0    maxFailures

1 quality gate rules have been failed.
```

Para un proyecto corporativo, deja la configuración en un archivo `allurerc.mjs` en la raíz:

```js
// allurerc.mjs
import { defineConfig } from 'allure';

export default defineConfig({
  name: 'Regresión Sauce Demo',
  output: './allure-report',
  historyPath: './allure-history/history.jsonl',
  plugins: {
    awesome: {
      options: {
        reportName: 'Regresión Sauce Demo',
        reportLanguage: 'es',
        singleFile: false,
      },
    },
  },
  qualityGate: {
    rules: [{ maxFailures: 0 }],
  },
});
```

| Clave | Efecto |
|---|---|
| `historyPath` | Archivo JSONL donde se acumula el historial; cada `generate` agrega una línea (en la verificación, 2 generaciones dejaron 2 líneas) |
| `plugins.awesome` | El tema predeterminado de Allure 3 y sus opciones |
| `qualityGate` | Reglas que se evalúan al generar el reporte |

Con `qualityGate` en la configuración, `npx allure generate ./allure-results` **escribe el reporte y además** termina con código 1 si alguna regla falla. Es lo que permite detener un pipeline sin perder el reporte del fallo.

> **Nota:** Para mantener las tendencias en CI, conserva el archivo de `historyPath` entre ejecuciones: guárdalo como artefacto o en la rama de GitHub Pages, y restáuralo antes de `allure generate`.

### 16.3 Un reporter personalizado

**Concepto.** Cuando ningún formato encaja con tu empresa (un resumen para Slack, métricas para un dashboard, un resumen en la página del job de GitHub), escribes tu propio reporter: una clase que implementa la interfaz `Reporter`.

**Bajo el capó.** El runner llama a los métodos del reporter en este orden:

| Método | Cuándo se llama | Para qué sirve |
|---|---|---|
| `onBegin(config, suite)` | Una vez, antes del primer test | Contar los tests planificados (`suite.allTests()`) |
| `onTestBegin(test, result)` | Al empezar cada intento | Progreso en vivo |
| `onStepBegin` / `onStepEnd` | En cada `test.step` y acción | Detalle fino |
| `onTestEnd(test, result)` | Al terminar **cada intento** | Registrar el resultado |
| `onEnd(result)` | Una vez, al final | Escribir archivos; puede devolver `{ status }` para cambiar el resultado |
| `printsToStdio()` | Al configurar | Indica si el reporter escribe en la consola |

Dos detalles evitan errores clásicos:

- `onTestEnd` se llama **una vez por intento**: con reintentos, el mismo test llega varias veces. Usa `test.id` como clave y `test.outcome()` para el estado consolidado (`'expected' | 'unexpected' | 'flaky' | 'skipped'`).
- `printsToStdio()` debe devolver `false` si tu reporter no escribe en la consola. Si todos los reporters configurados devuelven `false`, Playwright agrega uno de consola por su cuenta.

```ts
// reporters/summary-reporter.ts
import * as fs from 'node:fs';
import * as path from 'node:path';
import { stripVTControlCharacters } from 'node:util';
import type {
  FullConfig,
  FullResult,
  Reporter,
  Suite,
  TestCase,
  TestResult,
} from '@playwright/test/reporter';

type Outcome = ReturnType<TestCase['outcome']>;

interface TestSummary {
  title: string;
  project: string;
  outcome: Outcome;
  retries: number;
  durationMs: number;
  error?: string;
}

interface SummaryReporterOptions {
  outputDir?: string;
}

export default class SummaryReporter implements Reporter {
  private readonly outputDir: string;
  private readonly tests = new Map<string, TestSummary>();
  private totalPlanned = 0;
  private startedAt = 0;

  constructor(options: SummaryReporterOptions = {}) {
    this.outputDir = options.outputDir ?? 'reports';
  }

  // Este reporter no imprime nada por consola: así se puede combinar con 'list' o 'line'.
  printsToStdio(): boolean {
    return false;
  }

  onBegin(_config: FullConfig, suite: Suite): void {
    this.totalPlanned = suite.allTests().length;
    this.startedAt = Date.now();
  }

  // Se llama una vez por INTENTO: con reintentos, el mismo test llega varias veces.
  onTestEnd(test: TestCase, result: TestResult): void {
    const project = test.parent.project()?.name ?? 'sin-proyecto';
    const previous = this.tests.get(test.id);
    this.tests.set(test.id, {
      title: test.titlePath().slice(2).join(' › '),
      project,
      outcome: test.outcome(), // estado consolidado de todos los intentos hasta ahora
      retries: result.retry,
      durationMs: (previous?.durationMs ?? 0) + result.duration,
      // Los mensajes de error traen códigos de color ANSI: se limpian para el JSON y el Markdown.
      error: result.error?.message ? stripVTControlCharacters(result.error.message).split('\n')[0] : undefined,
    });
  }

  async onEnd(result: FullResult): Promise<void> {
    const all = [...this.tests.values()];
    const count = (outcome: Outcome): number => all.filter((t) => t.outcome === outcome).length;
    const summary = {
      status: result.status,
      planned: this.totalPlanned,
      expected: count('expected'),
      unexpected: count('unexpected'),
      flaky: count('flaky'),
      skipped: count('skipped'),
      durationMs: Date.now() - this.startedAt,
      failures: all.filter((t) => t.outcome === 'unexpected'),
      flakyTests: all.filter((t) => t.outcome === 'flaky').map((t) => t.title),
    };

    await fs.promises.mkdir(this.outputDir, { recursive: true });
    await fs.promises.writeFile(path.join(this.outputDir, 'summary.json'), JSON.stringify(summary, null, 2));

    const lines = [
      `## Resultado de Playwright: ${result.status}`,
      '',
      '| Correctos | Fallidos | Inestables | Omitidos |',
      '|---|---|---|---|',
      `| ${summary.expected} | ${summary.unexpected} | ${summary.flaky} | ${summary.skipped} |`,
      '',
      ...summary.failures.map((f) => `- ❌ **${f.title}** (${f.project}): ${f.error ?? 'sin mensaje'}`),
      ...summary.flakyTests.map((title) => `- ⚠️ Inestable: ${title}`),
    ];
    const markdown = lines.join('\n') + '\n';
    await fs.promises.writeFile(path.join(this.outputDir, 'summary.md'), markdown);

    // En GitHub Actions, esta variable apunta al resumen visible en la página del job.
    if (process.env.GITHUB_STEP_SUMMARY) {
      await fs.promises.appendFile(process.env.GITHUB_STEP_SUMMARY, markdown);
    }
  }
}
```

Se registra por su ruta, con sus opciones como segundo elemento:

```ts
// playwright.custom.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: ['modulo-16/**/*.spec.ts', 'modulo-15/flaky-demo.spec.ts'],
  retries: 1,
  reporter: [['line'], ['./reporters/summary-reporter.ts', { outputDir: 'reports' }]],
  use: { baseURL: 'https://www.saucedemo.com', testIdAttribute: 'data-test' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

Sobre la suite del módulo 16 más el test inestable del módulo 15, el `reports/summary.md` real fue:

```markdown
## Resultado de Playwright: failed

| Correctos | Fallidos | Inestables | Omitidos |
|---|---|---|---|
| 1 | 1 | 1 | 1 |

- ❌ **modulo-16/reporting-demo.spec.ts › Login de Sauce Demo › usuario bloqueado ve el mensaje de error** (chromium): Error: expect(locator).toHaveText(expected) failed
- ⚠️ Inestable: modulo-15/flaky-demo.spec.ts › badge del carrito (inestable a propósito)
```

Con la variable `GITHUB_STEP_SUMMARY` apuntando a un archivo, ese archivo quedó idéntico a `summary.md`. En GitHub Actions la variable ya existe, y el resumen aparece en la página del job.

> **Nota:** `stripVTControlCharacters` es necesario: sin él, la verificación mostró el mensaje de error lleno de secuencias de color como `\u001b[2m`, que ensucian el JSON y el Markdown.

**Caso de uso para SDET.** El equipo de producto no abre el reporte HTML, pero sí lee el resumen del job o un mensaje en Slack. Un reporter propio lleva la información a donde la gente ya mira.

### Ejercicios del módulo 16

#### Ejercicio 1 (básico): Tres reporters y un XML válido

Configura `list`, `html` y `junit` a la vez sobre `tests/modulo-16/reporting-demo.spec.ts`.

**Criterios de verificación:**

1. Se generan `playwright-report/index.html` y `reports/junit.xml`.
2. El atributo `tests` de `<testsuites>` vale 3, `failures` vale 1 y `skipped` vale 1.
3. El reporte HTML **no** se abre solo al terminar.

<details>
<summary>Solución</summary>

```ts
// playwright.ex16-1.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/modulo-16',
  reporter: [
    ['list'],
    // open: 'never' evita que el HTML se abra automáticamente cuando hay fallos.
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'reports/junit.xml' }],
  ],
  use: { baseURL: 'https://www.saucedemo.com', testIdAttribute: 'data-test' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

```bash
npx playwright test -c playwright.ex16-1.config.ts
head -1 reports/junit.xml
```

La primera línea muestra `tests="3" failures="1" skipped="1"`. Por defecto, el reporter HTML se abre solo cuando hay fallos y la ejecución es local (`open: 'on-failure'`); en CI eso bloquearía el proceso esperando un navegador, por eso se fija `'never'`.

</details>

#### Ejercicio 2 (intermedio): Allure con severidades y puerta de calidad

Anota los dos tests no omitidos de `reporting-demo.spec.ts` con épica `Autenticación`, funcionalidad `Login` y severidades distintas (`CRITICAL` para el que pasa, `NORMAL` para el que falla). Genera el reporte con Allure 3.

**Criterios de verificación:**

1. Cada `*-result.json` tiene las etiquetas `epic`, `feature` y `severity` correctas.
2. `npx allure generate ./allure-results` genera `allure-report/index.html`.
3. `npx allure quality-gate --max-failures 0 ./allure-results` termina con código 1, y con `--max-failures 1` termina con 0.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-16-ex/login-allure.spec.ts
import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';

test.describe('Login de Sauce Demo', () => {
  test.beforeEach(async () => {
    await allure.epic('Autenticación');
    await allure.feature('Login');
  });

  test('usuario estándar entra al inventario', async ({ page }) => {
    await allure.severity(allure.Severity.CRITICAL);
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory/);
  });

  test('usuario bloqueado ve el mensaje de error', async ({ page }) => {
    await allure.severity(allure.Severity.NORMAL);
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByTestId('error')).toHaveText('Usuario bloqueado', { timeout: 2000 });
  });
});
```

```bash
npx playwright test tests/modulo-16-ex/login-allure.spec.ts --reporter=allure-playwright
npx allure generate ./allure-results --output allure-report
npx allure quality-gate --max-failures 0 ./allure-results; echo "código: $?"
```

Las llamadas a `allure` en `beforeEach` se aplican al test que está por ejecutarse, así que ambos resultados reciben la épica y la funcionalidad. La puerta de calidad cuenta el test fallido: con un máximo de 0 fallos, el código de salida es 1.

</details>

#### Ejercicio 3 (intermedio): Los tests más lentos

Escribe un reporter `reporters/slowest-reporter.ts` que, al final, imprima los N tests más lentos (N configurable, 3 por defecto), sumando la duración de todos sus intentos.

**Criterios de verificación:**

1. Acepta `{ top: number }` como opción.
2. Con reintentos, la duración de un test es la suma de sus intentos.
3. Imprime la lista ordenada de mayor a menor duración.

<details>
<summary>Solución</summary>

```ts
// reporters/slowest-reporter.ts
import type { Reporter, TestCase, TestResult } from '@playwright/test/reporter';

interface SlowestReporterOptions {
  top?: number;
}

export default class SlowestReporter implements Reporter {
  private readonly top: number;
  // Duración total por test, sumando todos sus intentos (reintentos incluidos).
  private readonly durations = new Map<string, { title: string; ms: number }>();

  constructor(options: SlowestReporterOptions = {}) {
    this.top = options.top ?? 3;
  }

  printsToStdio(): boolean {
    return true; // este reporter sí escribe en la consola
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    const current = this.durations.get(test.id) ?? { title: test.title, ms: 0 };
    current.ms += result.duration;
    this.durations.set(test.id, current);
  }

  onEnd(): void {
    const slowest = [...this.durations.values()].sort((a, b) => b.ms - a.ms).slice(0, this.top);
    console.log(`\nLos ${slowest.length} tests más lentos:`);
    for (const [index, entry] of slowest.entries()) {
      console.log(`${index + 1}. ${entry.title} — ${(entry.ms / 1000).toFixed(1)} s`);
    }
  }
}
```

```bash
npx playwright test --reporter=./reporters/slowest-reporter.ts
```

Una ejecución de verificación imprimió (los tiempos varían en cada corrida):

```text
Los 3 tests más lentos:
1. compra con pasos legibles en el trace — 0.8 s
2. el producto "Sauce Labs Onesie" se puede añadir al carrito — 0.8 s
3. el producto "Sauce Labs Backpack" se puede añadir al carrito — 0.7 s
```

La clave es `test.id`: es estable entre intentos, a diferencia del objeto `result`, que es nuevo en cada intento.

</details>

#### Ejercicio 4 (reto): Una puerta de calidad contra la inestabilidad

Escribe un reporter que cambie el resultado final a `failed` cuando la ejecución pasó pero hubo al menos un test flaky, e imprima la lista.

**Criterios de verificación:**

1. Usa el valor de retorno de `onEnd` (no `process.exit`).
2. Con `tests/modulo-15/flaky-demo.spec.ts` y `retries: 1`, el proceso termina con código 1.
3. Sin tests flaky, el resultado no cambia.

<details>
<summary>Solución</summary>

```ts
// reporters/flaky-gate-reporter.ts
import type { FullResult, Reporter, TestCase } from '@playwright/test/reporter';

export default class FlakyGateReporter implements Reporter {
  private readonly flaky = new Set<string>();

  printsToStdio(): boolean {
    return false;
  }

  onTestEnd(test: TestCase): void {
    if (test.outcome() === 'flaky') this.flaky.add(test.titlePath().slice(2).join(' › '));
  }

  // onEnd puede devolver un estado nuevo: aquí convertimos un "passed" con flaky en "failed".
  async onEnd(result: FullResult): Promise<{ status?: FullResult['status'] } | void> {
    if (result.status === 'passed' && this.flaky.size > 0) {
      console.error(`Puerta de calidad: ${this.flaky.size} test(s) inestable(s):\n- ${[...this.flaky].join('\n- ')}`);
      return { status: 'failed' };
    }
  }
}
```

```ts
// playwright.flakygate.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/modulo-15',
  testMatch: 'flaky-demo.spec.ts',
  retries: 1,
  reporter: [['line'], ['./reporters/flaky-gate-reporter.ts']],
  use: { baseURL: 'https://www.saucedemo.com', testIdAttribute: 'data-test' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

```bash
npx playwright test -c playwright.flakygate.config.ts; echo "código: $?"
```

Salida real: `Puerta de calidad: 1 test(s) inestable(s): - flaky-demo.spec.ts › badge del carrito (inestable a propósito)` y código 1. Devolver `{ status: 'failed' }` es mejor que llamar a `process.exit(1)`: los demás reporters terminan de escribir sus archivos y el runner cierra los workers correctamente. Para el mismo efecto sin código propio existe `--fail-on-flaky-tests` (Módulo 15); el reporter permite agregar reglas propias, como tolerar un máximo de N tests flaky.

</details>

---

## Módulo 17: DevOps, CI/CD y sharding en GitHub Actions

Una suite que solo corre en la máquina de alguien no protege nada. Este módulo lleva la suite a un pipeline de producción en GitHub Actions: paralelismo entre máquinas (sharding), reportes unificados, caché de navegadores, contenedores oficiales y publicación del reporte en GitHub Pages.

### 17.1 Configuración consciente del entorno de CI

**Concepto.** El mismo `playwright.config.ts` debe comportarse distinto en tu máquina y en CI: en CI quieres reintentos, menos workers, reportes en archivo y cero `test.only` olvidados.

**Bajo el capó.** GitHub Actions (y casi todos los sistemas de CI) define la variable de entorno `CI=true`. La configuración la lee al cargarse:

```ts
// playwright.ci.config.ts
import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests/modulo-17',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,
  reporter: isCI ? [['blob'], ['github'], ['line']] : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

| Opción | Valor en CI | Por qué |
|---|---|---|
| `forbidOnly` | `true` | Un `test.only` olvidado haría que CI ejecute un solo test y diga "todo bien" |
| `retries` | `2` | Absorbe fallos de infraestructura; los flaky quedan marcados en el reporte |
| `workers` | Fijo y bajo | Las máquinas de CI tienen pocos núcleos; más workers producen timeouts |
| `fullyParallel` | `true` | Reparte tests individuales, no archivos completos, entre workers y shards |
| `reporter` | `blob` + `github` | `blob` para unir shards; `github` para anotaciones en la PR |
| `trace` | `on-first-retry` | Evidencia solo cuando hubo un fallo |

El reporter `github` imprime anotaciones con la sintaxis de comandos de GitHub. Salida real de un shard:

```text
::notice title=🎭 Playwright Run Summary::  3 passed (1.8s)
```

Los tests de ejemplo de este módulo verifican el catálogo de Sauce Demo:

```ts
// tests/modulo-17/catalog.spec.ts
import { test, expect } from '@playwright/test';

const products = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
});

for (const name of products) {
  test(`el producto "${name}" se puede añadir al carrito`, async ({ page }) => {
    const item = page.getByTestId('inventory-item').filter({ hasText: name });
    await item.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });
}
```

### 17.2 Sharding y unión de reportes

**Concepto.** Los *workers* paralelizan dentro de **una** máquina. El *sharding* divide la suite entre **varias** máquinas: con `--shard=1/3`, una máquina ejecuta solo el primer tercio de los tests.

**Bajo el capó.** Cada shard calcula la misma lista ordenada de tests y se queda con su porción. Con `fullyParallel: true` reparte tests individuales; sin esa opción, reparte archivos completos, y un archivo muy largo puede desbalancear los shards. Cada shard produce un reporte parcial en formato **blob** (un zip con los eventos crudos), y un job final los une con `merge-reports` como si todo hubiera corrido en una sola máquina.

```text
                         ┌─ shard 1/3 ─► blob-report/report-1.zip ─┐
 suite completa ─► matriz ┼─ shard 2/3 ─► blob-report/report-2.zip ─┼─► merge-reports ─► un solo HTML
                         └─ shard 3/3 ─► blob-report/report-3.zip ─┘
```

Puedes reproducirlo localmente. La verificación ejecutó 2 shards en carpetas separadas y los unió:

```bash
# Cada shard escribe su blob en una carpeta distinta
CI=1 PLAYWRIGHT_BLOB_OUTPUT_DIR=blob-shard-1 npx playwright test -c playwright.ci.config.ts --shard=1/2
CI=1 PLAYWRIGHT_BLOB_OUTPUT_DIR=blob-shard-2 npx playwright test -c playwright.ci.config.ts --shard=2/2

# Se juntan los zips y se unen en un solo reporte
mkdir all-blob-reports
cp blob-shard-1/report-1.zip blob-shard-2/report-2.zip all-blob-reports/
npx playwright merge-reports --reporter html ./all-blob-reports
```

Cada shard imprimió `Running 3 tests using 2 workers, shard 1 of 2` (y `2 of 2`), y la unión con `--reporter line` mostró `6 passed`: los 6 tests en un solo reporte.

> **Nota:** El reporter `blob` **vacía su carpeta de salida** al empezar. En la verificación, ejecutar los dos shards en la misma carpeta dejó solo `report-2.zip`: el segundo shard borró el blob del primero. En CI no pasa, porque cada shard corre en su propia máquina; localmente, usa una carpeta por shard. Los archivos se llaman `report-<número de shard>.zip`.

### 17.3 El workflow de producción

Este workflow fue validado con [actionlint](https://github.com/rhysd/actionlint) 1.7.12 sin errores. Las versiones mayores de las acciones son las vigentes en noviembre de 2026 (verificadas en sus repositorios; todas se ejecutan sobre `node24`), y cada entrada (`with:`) usada existe en su `action.yml`.

```yaml
# .github/workflows/playwright.yml
name: Playwright E2E

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  workflow_dispatch:
    inputs:
      environment:
        description: 'Entorno contra el que se ejecuta la suite'
        type: choice
        options: [qa, staging]
        default: qa
  schedule:
    - cron: '0 5 * * 1-5' # regresión nocturna de lunes a viernes, 05:00 UTC

# Cancela ejecuciones viejas de la misma rama cuando llega un push nuevo.
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

# Principio de mínimo privilegio: cada job pide solo lo que necesita.
permissions:
  contents: read

jobs:
  test:
    name: Tests (shard ${{ matrix.shardIndex }}/${{ matrix.shardTotal }})
    runs-on: ubuntu-latest
    timeout-minutes: 30
    strategy:
      fail-fast: false
      matrix:
        shardIndex: [1, 2, 3]
        shardTotal: [3]
    env:
      TEST_ENV: ${{ inputs.environment || 'qa' }}
      BASE_URL: ${{ vars.BASE_URL }}
      APP_USERNAME: ${{ secrets.APP_USERNAME }}
      APP_PASSWORD: ${{ secrets.APP_PASSWORD }}
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-node@v7
        with:
          node-version: 26
          cache: npm

      - name: Instalar dependencias
        run: npm ci

      - name: Revisar tipos
        run: npx tsc

      - name: Leer la versión de Playwright
        id: playwright-version
        run: echo "version=$(npx playwright --version | awk '{print $2}')" >> "$GITHUB_OUTPUT"

      - name: Caché de navegadores
        id: browser-cache
        uses: actions/cache@v6
        with:
          path: ~/.cache/ms-playwright
          key: playwright-browsers-${{ runner.os }}-${{ steps.playwright-version.outputs.version }}

      - name: Instalar navegadores y dependencias del sistema
        if: steps.browser-cache.outputs.cache-hit != 'true'
        run: npx playwright install --with-deps chromium

      - name: Instalar solo dependencias del sistema
        if: steps.browser-cache.outputs.cache-hit == 'true'
        run: npx playwright install-deps chromium

      - name: Ejecutar tests
        run: npx playwright test --shard=${{ matrix.shardIndex }}/${{ matrix.shardTotal }}

      - name: Subir blob report
        if: ${{ !cancelled() }}
        uses: actions/upload-artifact@v7
        with:
          name: blob-report-${{ matrix.shardIndex }}
          path: blob-report
          retention-days: 3

      - name: Subir traces de los fallos
        if: failure()
        uses: actions/upload-artifact@v7
        with:
          name: test-results-${{ matrix.shardIndex }}
          path: test-results
          retention-days: 7

  merge-reports:
    name: Unir reportes
    if: ${{ !cancelled() }}
    needs: [test]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-node@v7
        with:
          node-version: 26
          cache: npm

      - run: npm ci

      - name: Descargar todos los blob reports
        uses: actions/download-artifact@v8
        with:
          path: all-blob-reports
          pattern: blob-report-*
          merge-multiple: true

      - name: Unir en un reporte HTML
        run: npx playwright merge-reports --reporter html ./all-blob-reports

      - name: Subir el reporte HTML como artefacto de Pages
        uses: actions/upload-pages-artifact@v5
        with:
          path: playwright-report

  deploy-report:
    name: Publicar en GitHub Pages
    if: ${{ !cancelled() && github.ref == 'refs/heads/main' }}
    needs: [merge-reports]
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Desplegar
        id: deployment
        uses: actions/deploy-pages@v5
```

Las decisiones importantes, una por una:

| Elemento | Decisión | Razón |
|---|---|---|
| `concurrency` + `cancel-in-progress` | Cancelar ejecuciones viejas de la misma rama | No gastar minutos en un commit que ya fue reemplazado |
| `permissions: contents: read` | Mínimo privilegio global | Solo el job de despliegue recibe `pages: write` e `id-token: write` |
| `fail-fast: false` | Un shard que falla no cancela los demás | Necesitas el reporte completo para saber qué falló |
| `cache: npm` en `setup-node` | Caché de `~/.npm` según `package-lock.json` | `npm ci` más rápido |
| Clave de caché con la versión de Playwright | `playwright-browsers-Linux-1.65.1` | Si actualizas Playwright, la clave cambia y se descargan los navegadores nuevos |
| `install-deps` cuando hay caché | Los navegadores vienen de la caché, pero las librerías del sistema operativo no | La caché solo guarda `~/.cache/ms-playwright` |
| `if: ${{ !cancelled() }}` al subir el blob | Subir aunque los tests fallen | Sin blob de un shard fallido, el reporte unido no mostraría el fallo |
| `if: failure()` en `test-results` | Traces solo cuando algo falló | Los traces pesan; no tiene sentido guardarlos si todo pasó |
| `pattern` + `merge-multiple` | Descargar los N blobs en una sola carpeta | Es lo que necesita `merge-reports` |

> **Nota:** Para que `deploy-pages` funcione, en el repositorio ve a **Settings → Pages** y en **Source** elige **GitHub Actions**. El job usa el *environment* `github-pages`, que GitHub crea automáticamente.

#### Secretos y variables

| Tipo | Dónde se define | Ejemplo | Se ve en los logs |
|---|---|---|---|
| `secrets.*` | Settings → Secrets and variables → Actions → Secrets | `APP_PASSWORD` | No: GitHub los enmascara como `***` |
| `vars.*` | Settings → Secrets and variables → Actions → Variables | `BASE_URL` | Sí |
| `inputs.*` | El formulario de `workflow_dispatch` | `environment` | Sí |

> **Nota:** Los secretos **no** están disponibles en workflows disparados por pull requests que vienen de un *fork* del repositorio. Si tus tests los necesitan, esos PR fallarán en el login: diseña la suite para que los tests que requieren credenciales se omitan (`test.skip(!process.env.APP_PASSWORD, ...)`) en lugar de fallar.

### 17.4 Ejecutar dentro del contenedor oficial

**Concepto.** Microsoft publica una imagen Docker con Node.js, los navegadores de una versión exacta de Playwright y todas sus dependencias del sistema. Usarla elimina el paso de instalación de navegadores y garantiza que tu máquina, CI y las capturas de pantalla de referencia (Módulo 11) usen exactamente el mismo entorno.

Datos reales de la imagen `mcr.microsoft.com/playwright:v1.65.1-noble`, verificados con Docker:

| Dato | Valor |
|---|---|
| Sistema operativo | Ubuntu 24.04.5 LTS (`noble`) |
| Node.js | v26.13.1 |
| Navegadores (en `/ms-playwright`) | chromium-1255, chromium_headless_shell-1255, firefox-1572, webkit-2388 |
| Usuario predeterminado | `root` |
| Usuario sin privilegios incluido | `pwuser` (uid 1001) |
| Tamaño descargado | 3.63 GB |

También existen las variantes `v1.65.1-jammy` (Ubuntu 22.04) y `v1.65.1-resolute`, y versiones por arquitectura (`-amd64`, `-arm64`).

La suite de este módulo pasó dentro del contenedor, como `root` y también como `pwuser`:

```bash
docker run --rm --ipc=host --user 1001 -v "$PWD":/work -w /work \
  mcr.microsoft.com/playwright:v1.65.1-noble \
  npx playwright test -c playwright.ci.config.ts --reporter=line
```

| Opción de `docker run` | Por qué |
|---|---|
| `--ipc=host` | Chromium usa memoria compartida; sin esto puede quedarse sin memoria y fallar |
| `--user 1001` | Ejecuta como `pwuser`, sin privilegios de root |
| `-v "$PWD":/work -w /work` | Monta el proyecto y se ubica en él |

> **Nota:** La etiqueta de la imagen **debe** coincidir con la versión de `@playwright/test` instalada. Si la imagen trae navegadores de otra versión, Playwright no los encuentra y pide ejecutar `npx playwright install`.

En GitHub Actions, el job completo corre dentro del contenedor. Este workflow también pasó `actionlint` sin errores:

```yaml
# .github/workflows/playwright-container.yml
name: Playwright E2E (contenedor oficial)

on:
  pull_request:
    branches: [main]

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 30
    container:
      # La etiqueta DEBE coincidir con la versión de @playwright/test del package.json.
      image: mcr.microsoft.com/playwright:v1.65.1-noble
      options: --user 1001 --ipc=host
    steps:
      - uses: actions/checkout@v7

      - name: Instalar dependencias
        run: npm ci

      - name: Ejecutar tests
        # En CI la config usa 'blob'; aquí se pide además el HTML que sube el paso siguiente.
        run: npx playwright test --reporter=line,html
        env:
          CI: true

      - name: Subir reporte
        if: ${{ !cancelled() }}
        uses: actions/upload-artifact@v7
        with:
          name: playwright-report
          path: playwright-report
          retention-days: 14
```

La opción `--reporter` de la línea de comandos **reemplaza** los reporters de la configuración. La verificación lo confirmó: con `CI=1` y `--reporter=line,html`, se generó `playwright-report/index.html` aunque la configuración de CI solo define `blob`, `github` y `line`. Sin esa opción, el paso "Subir reporte" no encontraría la carpeta.

| Instalar navegadores en el runner | Contenedor oficial |
|---|---|
| Necesita caché e `install --with-deps` | Navegadores ya incluidos |
| Más rápido si hay caché | Descarga de varios GB por ejecución (GitHub la cachea parcialmente) |
| El entorno depende de la imagen de `ubuntu-latest` | Entorno idéntico al local y al de las capturas de referencia |

### Ejercicios del módulo 17

#### Ejercicio 1 (básico): Sharding local en tres partes

Ejecuta `tests/modulo-17` en 3 shards locales con el reporter `blob` y únelos en un reporte HTML.

**Criterios de verificación:**

1. Obtienes `report-1.zip`, `report-2.zip` y `report-3.zip`.
2. `merge-reports` con `--reporter line` muestra `6 passed`.
3. Cada shard ejecutó 2 tests.

<details>
<summary>Solución</summary>

```bash
for i in 1 2 3; do
  CI=1 PLAYWRIGHT_BLOB_OUTPUT_DIR=blob-shard-$i npx playwright test -c playwright.ci.config.ts --shard=$i/3
done
mkdir -p all-blob-reports
cp blob-shard-1/report-1.zip blob-shard-2/report-2.zip blob-shard-3/report-3.zip all-blob-reports/
npx playwright merge-reports --reporter line ./all-blob-reports
npx playwright merge-reports --reporter html ./all-blob-reports
```

Con 6 tests y `fullyParallel: true`, cada shard ejecuta 2. La carpeta separada por shard es imprescindible localmente, porque el reporter `blob` vacía su carpeta de salida al empezar.

</details>

#### Ejercicio 2 (intermedio): Detectar una imagen desalineada

Escribe un script `scripts/check-playwright-image.ts` que recorra `.github/workflows/*.yml`, encuentre cada imagen `mcr.microsoft.com/playwright:vX.Y.Z` y falle si su versión no coincide con la de `@playwright/test` **instalada**.

**Criterios de verificación:**

1. Compara con la versión instalada (`node_modules`), no con el rango del `package.json` (`^1.65.1`).
2. Con la imagen correcta, imprime `OK` y termina con código 0.
3. Si cambias la imagen a `v1.64.0-noble`, imprime el archivo y ambas versiones, y termina con código 1.

<details>
<summary>Solución</summary>

```ts
// scripts/check-playwright-image.ts
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';

// Versión REAL instalada (la del lockfile), no el rango "^1.65.1" del package.json.
const require = createRequire(import.meta.url);
const installed: string = (require('@playwright/test/package.json') as { version: string }).version;

const workflowsDir = '.github/workflows';
const imagePattern = /mcr\.microsoft\.com\/playwright:v(?<version>\d+\.\d+\.\d+)(?<suffix>-[a-z]+)?/g;

const problems: string[] = [];
for (const file of readdirSync(workflowsDir).filter((name) => /\.ya?ml$/.test(name))) {
  const content = readFileSync(join(workflowsDir, file), 'utf8');
  for (const match of content.matchAll(imagePattern)) {
    const imageVersion = match.groups?.version;
    if (imageVersion !== installed) {
      problems.push(`${file}: la imagen usa v${imageVersion}, pero está instalado @playwright/test ${installed}`);
    }
  }
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`OK: todas las imágenes coinciden con @playwright/test ${installed}`);
}
```

```bash
npx tsx scripts/check-playwright-image.ts
```

Resultados de la verificación:

```text
OK: todas las imágenes coinciden con @playwright/test 1.65.1
```

Y con la imagen cambiada a `v1.64.0-noble` (código de salida 1):

```text
playwright-container.yml: la imagen usa v1.64.0, pero está instalado @playwright/test 1.65.1
```

`createRequire` permite leer el `package.json` de una dependencia desde un módulo ES. Agrega el script como un paso del pipeline (`npx tsx scripts/check-playwright-image.ts`) para que una actualización de Playwright sin actualizar la imagen falle en minutos, con un mensaje claro, en lugar de fallar con un error de navegadores faltantes.

</details>

#### Ejercicio 3 (intermedio): El resumen del job

Agrega al workflow de la sección 17.3 el reporter personalizado del Módulo 16 (`reporters/summary-reporter.ts`), de modo que cada shard escriba su tabla de resultados en la página del job.

**Criterios de verificación:**

1. La configuración de CI incluye el reporter junto a `blob` y `github`.
2. No hace falta ningún paso nuevo en el YAML.
3. El workflow sigue pasando `actionlint`.

<details>
<summary>Solución</summary>

```ts
// playwright.ci-summary.config.ts
import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests/modulo-17',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,
  reporter: isCI
    ? [['blob'], ['github'], ['line'], ['./reporters/summary-reporter.ts', { outputDir: 'reports' }]]
    : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

No hace falta cambiar el YAML: GitHub Actions define `GITHUB_STEP_SUMMARY` en cada paso, y el reporter escribe en ese archivo si la variable existe. Cada shard agrega su propia tabla al resumen de su job. Para un solo resumen global, ejecuta el reporter en el job `merge-reports`: `merge-reports` acepta cualquier reporter con `--reporter`, incluidos los personalizados, porque los blobs contienen los mismos eventos que vio cada shard.

</details>

#### Ejercicio 4 (reto): Pipeline con Allure publicado en Pages

Modifica el workflow para publicar en GitHub Pages un reporte **Allure** unificado de los 3 shards, en lugar del HTML de Playwright.

**Criterios de verificación:**

1. Cada shard sube su carpeta `allure-results` como artefacto con nombre único.
2. Un job descarga todos los resultados en una sola carpeta, genera el reporte con Allure 3 y lo publica.
3. El YAML pasa `actionlint`.

<details>
<summary>Solución</summary>

En `playwright.config.ts`, agrega `['allure-playwright', { resultsDir: 'allure-results' }]` a los reporters de CI. Después, en el job `test`, agrega un paso de subida, y reemplaza los jobs `merge-reports` y `deploy-report` por estos:

```yaml
# .github/workflows/playwright-allure.yml (fragmento: pasos y jobs nuevos)
      - name: Subir resultados de Allure
        if: ${{ !cancelled() }}
        uses: actions/upload-artifact@v7
        with:
          name: allure-results-${{ matrix.shardIndex }}
          path: allure-results
          retention-days: 3

  allure-report:
    name: Generar reporte Allure
    if: ${{ !cancelled() }}
    needs: [test]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7

      - uses: actions/setup-node@v7
        with:
          node-version: 26
          cache: npm

      - run: npm ci

      - name: Descargar resultados de todos los shards
        uses: actions/download-artifact@v8
        with:
          path: allure-results
          pattern: allure-results-*
          merge-multiple: true

      - name: Generar el reporte
        run: npx allure generate ./allure-results --output allure-report

      - name: Subir el reporte como artefacto de Pages
        uses: actions/upload-pages-artifact@v5
        with:
          path: allure-report

  deploy-report:
    name: Publicar en GitHub Pages
    if: ${{ !cancelled() && github.ref == 'refs/heads/main' }}
    needs: [allure-report]
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Desplegar
        id: deployment
        uses: actions/deploy-pages@v5
```

A diferencia de los blobs de Playwright, los resultados de Allure son archivos JSON independientes con nombres únicos (UUID): basta con juntarlos en una carpeta, sin un paso de unión especial. El paquete `allure` debe estar en las `devDependencies` para que `npx allure` use la versión fijada en el lockfile. Si además configuras una puerta de calidad en `allurerc.mjs`, el paso "Generar el reporte" falla cuando se incumple, pero el reporte ya quedó escrito, y puedes publicarlo igual con `if: ${{ !cancelled() }}` en los pasos siguientes.

</details>

# Parte VI: Agentes de IA con Claude Code y MCP

Testing aumentado con Claude Code y el SDK de Anthropic, triage automático de fallos, self-healing determinista de selectores, el protocolo MCP y los agentes de prueba de Playwright.

---

## Módulo 18: Testing aumentado con Claude Code y Anthropic SDK

Hasta ahora, cada decisión de tus pruebas la tomaba código determinista: un localizador encuentra un elemento o falla, una aserción pasa o no pasa. Este módulo agrega una pieza distinta: un modelo de lenguaje, Claude, que **razona** sobre texto. Bien usado, te ahorra horas en tres tareas repetitivas del trabajo de un SDET: escribir y refactorizar pruebas, clasificar fallos de CI y reparar localizadores rotos. Mal usado, introduce lo que más odia un SDET: resultados que no se pueden reproducir.

La regla que guía todo el módulo es simple: **la IA propone, el código determinista decide**. Claude sugiere un veredicto o un localizador; Playwright y tus reglas lo verifican antes de aceptarlo.

> **Verificación de este módulo:** Todo el código se compiló con TypeScript 7.0.2 en modo estricto y se ejecutó con `@anthropic-ai/sdk` 1.14.0 y Playwright 1.65.1. Las llamadas a Claude se probaron con un transporte simulado (sección 18.5), sin consumir la API real. Las partes de Playwright se ejecutaron contra los sitios públicos indicados.

### 18.1 Dónde aporta la IA en QA, y dónde no

**Concepto.** Un modelo de lenguaje recibe texto (tu instrucción, un reporte de error, un árbol de accesibilidad) y genera texto. No ejecuta tu aplicación ni "ve" el navegador: solo razona sobre lo que tú le envías.

**Bajo el capó.** Cada llamada es una petición HTTPS a la API de Anthropic (`POST /v1/messages`). El modelo no recuerda nada entre llamadas: la API es *sin estado*, así que todo el contexto (instrucciones, historial, datos) viaja en cada petición. Cada llamada cuesta dinero (por token de entrada y de salida), tarda segundos y, con la misma entrada, puede dar respuestas ligeramente distintas.

| Tarea | ¿IA? | Por qué |
|---|---|---|
| Ejecutar una prueba en CI | ❌ | Debe ser determinista, rápida y gratuita |
| Decidir si una prueba pasó | ❌ | Las aserciones son la fuente de verdad |
| Escribir el primer borrador de una prueba | ✅ | Ahorra tiempo; un humano revisa el código |
| Clasificar 40 fallos de una ejecución nocturna | ✅ | Prioriza el trabajo; un humano confirma |
| Proponer un localizador nuevo cuando uno se rompe | ✅ | Solo si Playwright verifica la propuesta |
| Reescribir en silencio el código de las pruebas | ❌ | Oculta regresiones reales del producto |

> **Caso de uso para SDET:** Una ejecución nocturna termina con 37 fallos. Sin ayuda, alguien dedica la mañana a abrir trazas una por una. Con un triage asistido, cada fallo llega etiquetado ("probable bug de producto", "entorno caído", "prueba frágil") con su evidencia, y el equipo empieza por lo importante. El veredicto final sigue siendo humano.

### 18.2 Claude Code para QA: el asistente en tu terminal

**Concepto.** Claude Code es un agente de programación que funciona en tu terminal (y en VS Code, JetBrains y una app de escritorio). A diferencia de un chat, **puede leer tu repositorio, ejecutar comandos y editar archivos**, siempre dentro de los permisos que le des. Para un SDET, eso significa pedirle cosas como "escribe la prueba de checkout siguiendo nuestro Page Object" y ver cómo lee tus archivos, ejecuta `npx playwright test` y corrige hasta que pase.

#### Instalación

Los comandos oficiales (documentación de Claude Code, noviembre de 2026):

```bash
# macOS, Linux y WSL: instalador nativo (recomendado, se actualiza solo)
curl -fsSL https://claude.ai/install.sh | bash

# Homebrew (no se actualiza solo: brew upgrade claude-code)
brew install --cask claude-code

# npm (requiere Node.js 22 o superior; nunca con sudo)
npm install -g @anthropic-ai/claude-code@latest
```

```bash
# Windows PowerShell
irm https://claude.ai/install.ps1 | iex
```

Comprueba la instalación:

```bash
claude --version
```

```bash
2.1.119 (Claude Code)
```

(Tu versión será igual o más nueva.) Claude Code requiere una cuenta Pro, Max, Team, Enterprise o de Console; la primera vez que ejecutas `claude`, te pide iniciar sesión en el navegador. `claude doctor` revisa la instalación sin abrir una sesión.

#### Sesión interactiva

Abre una terminal **en la raíz de tu proyecto de pruebas** y ejecuta:

```bash
claude
```

Claude Code arranca con acceso a esa carpeta. Ejemplos de peticiones útiles para QA:

```text
> Lee tests/checkout.spec.ts y pages/ y dime qué pasos del flujo de checkout no tienen aserciones.
> Escribe tests/modulo-18/login-bloqueado.spec.ts para saucedemo.com: el usuario locked_out_user
  debe ver el mensaje de error. Usa getByRole y ejecuta la prueba hasta que pase.
> Refactoriza tests/carrito.spec.ts para usar el Page Object de pages/CartPage.ts sin cambiar lo que valida.
```

Comandos integrados (*slash commands*) que más usarás:

| Comando | Qué hace |
|---|---|
| `/init` | Analiza el repositorio y crea un `CLAUDE.md` inicial |
| `/permissions` | Muestra y edita qué herramientas puede usar sin preguntarte |
| `/mcp` | Muestra los servidores MCP conectados (Módulo 19) |
| `/agents` | Gestiona subagentes, como los de Playwright (Módulo 19) |
| `/clear` | Empieza una conversación nueva en la misma sesión |
| `/compact` | Resume la conversación para liberar contexto |

#### CLAUDE.md: la memoria del proyecto

**Concepto.** `CLAUDE.md` es un archivo Markdown en la raíz del repositorio que Claude Code lee al inicio de **cada** sesión. Es el lugar para tus convenciones: si no están escritas ahí, Claude las adivinará.

```markdown
# Convenciones del framework de pruebas

## Comandos
- Ejecutar todo: `npx playwright test`
- Un archivo: `npx playwright test tests/<archivo>.spec.ts --project=chromium`
- Revisar tipos: `npx tsc`

## Reglas de código
- Localizadores: getByRole > getByLabel > getByTestId. Nunca XPath ni selectores CSS por clase.
- Nunca uses `page.waitForTimeout`. Usa aserciones web-first (`await expect(...)`).
- Toda interacción con una página pasa por su Page Object en `pages/`.
- Imports relativos con extensión `.ts`.
- Los datos de prueba se generan con las factorías de `data/factories/`; nada de correos fijos.

## Antes de terminar una tarea
- Ejecuta la prueba que creaste o cambiaste y confirma que pasa.
- Ejecuta `npx tsc` y corrige cualquier error de tipos.
```

#### Permisos: qué puede hacer sin preguntarte

Por defecto, Claude Code pide confirmación antes de editar archivos o ejecutar comandos. En un proyecto de pruebas conviene preaprobar los comandos seguros y prohibir los peligrosos, en `.claude/settings.json` (se versiona con el equipo):

```json
{
  "permissions": {
    "allow": [
      "Bash(npx playwright test:*)",
      "Bash(npx tsc)",
      "Read",
      "Edit"
    ],
    "deny": [
      "Read(./.env)",
      "Read(./.env.*)",
      "Bash(git push:*)"
    ]
  }
}
```

> **Nota:** `deny` gana sobre `allow`. Prohibir la lectura de `.env` evita que credenciales de prueba terminen en el contexto del modelo.

#### Comandos personalizados

Un archivo Markdown en `.claude/commands/` se convierte en un comando. `$ARGUMENTS` se reemplaza por lo que escribas después del nombre:

```markdown
Genera una prueba de Playwright para este escenario: $ARGUMENTS

1. Busca en pages/ el Page Object que corresponda; si no existe, créalo siguiendo pages/BasePage.ts.
2. Escribe la prueba en tests/generadas/ con aserciones web-first.
3. Ejecútala con --project=chromium y corrígela hasta que pase.
4. Resume qué validaste y qué quedó fuera.
```

Guardado como `.claude/commands/generar-prueba.md`, se usa así dentro de la sesión:

```text
> /generar-prueba el usuario problem_user agrega dos productos y el contador del carrito muestra 2
```

#### Modo no interactivo para CI: `claude -p`

`claude -p "instrucción"` (`--print`) ejecuta una sola tarea y termina: no hay conversación, así que sirve en scripts y pipelines. Estas opciones existen en la versión 2.1.119 (`claude --help`):

| Opción | Uso en CI |
|---|---|
| `-p`, `--print` | Ejecuta, imprime el resultado y termina |
| `--output-format text\|json\|stream-json` | `json` devuelve un objeto con el resultado, el costo y la sesión |
| `--allowedTools` / `--disallowedTools` | Lista de herramientas permitidas o prohibidas, p. ej. `"Read Grep Glob"` |
| `--permission-mode` | `acceptEdits`, `auto`, `bypassPermissions`, `default`, `dontAsk`, `plan` |
| `--max-budget-usd` | Tope de gasto de la ejecución (solo con `-p`) |
| `--model` | Modelo o alias (`opus`, `sonnet`) |
| `--json-schema` | Esquema JSON para validar una salida estructurada |
| `--mcp-config` | Carga servidores MCP desde un archivo JSON |

Un análisis de solo lectura del reporte de Playwright, con tope de gasto:

```bash
claude -p "Lee playwright-report/results.json y resume en 10 viñetas los fallos agrupados por causa probable" \
  --allowedTools "Read Grep Glob" \
  --permission-mode dontAsk \
  --output-format json \
  --max-budget-usd 2
```

> **Nota:** `dontAsk` rechaza cualquier herramienta que no esté preaprobada, en lugar de quedarse esperando una confirmación que en CI nunca llegaría. Y `-p` omite el diálogo de confianza del directorio: úsalo solo en repositorios de tu organización.

> **Caso de uso para SDET:** Claude Code es excelente para el trabajo **creativo** (escribir, refactorizar, investigar). Para el trabajo **repetible y auditable** dentro de tu framework, como clasificar fallos cada noche con un formato fijo, conviene llamar a la API desde tu propio código tipado. Eso es lo que construyes a partir de la sección 18.3.

### 18.3 Fundamentos de la API de Claude

**Concepto.** El SDK oficial de TypeScript, `@anthropic-ai/sdk`, envuelve la API de mensajes. Envías una lista de mensajes (`user`/`assistant`) y recibes un mensaje del asistente cuyo `content` es una **lista de bloques**: texto, solicitudes de herramientas (`tool_use`) y otros.

```bash
npm install @anthropic-ai/sdk zod
```

**Bajo el capó.** Una respuesta trae siempre un `stop_reason` que dice **por qué** terminó el modelo. Leerlo es obligatorio antes de usar el contenido:

| `stop_reason` | Significado | Qué hace tu código |
|---|---|---|
| `end_turn` | Terminó con normalidad | Usar la respuesta |
| `tool_use` | Pide ejecutar una herramienta | Ejecutarla y devolver el resultado |
| `max_tokens` | Se cortó por el límite de salida | Tratarlo como error o subir `max_tokens` |
| `pause_turn` | Pausó un turno largo | Reenviar la conversación para continuar |
| `refusal` | Rechazó la petición | No usar el contenido; leer `stop_details` |

Decisiones fijas de este módulo, según la referencia oficial de la API:

- **Modelo:** `claude-opus-5-5`, el modelo por defecto actual. Los IDs se escriben exactos, sin sufijos de fecha.
- **Razonamiento:** en `claude-opus-5-5` el razonamiento adaptativo siempre está activo; no se envía `thinking: { type: 'disabled' }` ni `budget_tokens` (la API responde 400). La profundidad se controla con `output_config: { effort }`, cuyo valor por defecto en este modelo es `medium`.
- **Credenciales:** `new Anthropic()` lee `ANTHROPIC_API_KEY` (o un perfil de `ant auth login`). Nunca pongas la clave en el código.
- **Reintentos:** el SDK ya reintenta por su cuenta los errores 408, 409, 429, 5xx y de conexión (`maxRetries`, por defecto 2). No escribas otro bucle de reintentos encima.

### 18.4 Un `ClaudeClient` corporativo y tipado

Un framework de pruebas no debería llamar al SDK desde cualquier parte. Un cliente propio centraliza la configuración, traduce los errores a un tipo propio y facilita simularlo en pruebas unitarias.

#### Configuración validada con Zod

```ts
// core/ai/config.ts
import { z } from 'zod';

// Variables de entorno -> configuración tipada. Zod valida y transforma en un solo paso.
const AiEnvSchema = z.object({
  AI_ENABLED: z.enum(['true', 'false']).default('false'),
  CLAUDE_MODEL: z.string().min(1).default('claude-opus-5-5'),
  CLAUDE_EFFORT: z.enum(['low', 'medium', 'high', 'xhigh', 'max']).default('medium'),
  CLAUDE_MAX_RETRIES: z.coerce.number().int().min(0).max(10).default(3),
  CLAUDE_TIMEOUT_MS: z.coerce.number().int().positive().default(120_000),
  CLAUDE_REFUSAL_FALLBACK: z.enum(['true', 'false']).default('true'),
});

export interface AiConfig {
  enabled: boolean;
  model: string;
  effort: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
  maxRetries: number;
  timeoutMs: number;
  refusalFallback: boolean;
}

export function loadAiConfig(env: Record<string, string | undefined> = process.env): AiConfig {
  const result = AiEnvSchema.safeParse(env);
  if (!result.success) {
    throw new Error(`Configuración de IA inválida:\n${z.prettifyError(result.error)}`);
  }
  const e = result.data;
  return {
    enabled: e.AI_ENABLED === 'true',
    model: e.CLAUDE_MODEL,
    effort: e.CLAUDE_EFFORT,
    maxRetries: e.CLAUDE_MAX_RETRIES,
    timeoutMs: e.CLAUDE_TIMEOUT_MS,
    refusalFallback: e.CLAUDE_REFUSAL_FALLBACK === 'true',
  };
}
```

- `AI_ENABLED` vale `false` por defecto: la IA es una capa **opcional**. Si alguien ejecuta la suite sin credenciales, nada se rompe.
- `z.coerce.number()` convierte el texto `"3"` de una variable de entorno en el número `3`.
- `z.prettifyError` produce un mensaje legible, campo por campo, en lugar de un JSON enorme.

#### El cliente

```ts
// core/ai/ClaudeClient.ts
import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import { z } from 'zod';
import { loadAiConfig, type AiConfig } from './config.ts';

export type ClaudeErrorKind =
  | 'auth'
  | 'rate_limit'
  | 'bad_request'
  | 'overloaded'
  | 'server'
  | 'connection'
  | 'refusal'
  | 'max_tokens'
  | 'invalid_output'
  | 'tool_loop';

// Un único tipo de error para todo el framework: los consumidores deciden por "kind", nunca por texto.
export class ClaudeClientError extends Error {
  readonly kind: ClaudeErrorKind;

  constructor(kind: ClaudeErrorKind, message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = 'ClaudeClientError';
    this.kind = kind;
  }
}

// Herramientas que acepta el tool runner del SDK (las crea betaZodTool).
export type RunnerTools = Parameters<Anthropic['beta']['messages']['toolRunner']>[0]['tools'];

// Herramienta para el bucle manual: definición para la API + ejecución con validación propia.
export interface ManualTool {
  definition: Anthropic.Tool;
  invoke: (rawInput: unknown) => Promise<{ content: string; isError: boolean }>;
}

export function defineManualTool<S extends z.ZodObject>(spec: {
  name: string;
  description: string;
  schema: S;
  execute: (input: z.infer<S>) => Promise<string>;
}): ManualTool {
  // z.toJSONSchema genera el JSON Schema de la herramienta; se quita "$schema", que la API no necesita.
  const { $schema: _ignored, ...inputSchema } = z.toJSONSchema(spec.schema) as Record<string, unknown>;
  return {
    definition: {
      name: spec.name,
      description: spec.description,
      input_schema: inputSchema as Anthropic.Tool.InputSchema,
      strict: true,
    },
    invoke: async (rawInput) => {
      // La entrada viene del modelo: es un dato externo y se valida siempre.
      const parsed = spec.schema.safeParse(rawInput);
      if (!parsed.success) {
        return { content: `Entrada inválida:\n${z.prettifyError(parsed.error)}`, isError: true };
      }
      try {
        return { content: await spec.execute(parsed.data), isError: false };
      } catch (error) {
        return { content: error instanceof Error ? error.message : String(error), isError: true };
      }
    },
  };
}

export interface AskOptions {
  system?: string;
  maxTokens?: number;
}

export class ClaudeClient {
  readonly config: AiConfig;
  private readonly anthropic: Anthropic;

  // Inyección de dependencias: en pruebas se pasa un cliente simulado (sección 18.5).
  constructor(options: { config?: Partial<AiConfig>; client?: Anthropic } = {}) {
    this.config = { ...loadAiConfig(), ...options.config };
    this.anthropic =
      options.client ??
      new Anthropic({ maxRetries: this.config.maxRetries, timeout: this.config.timeoutMs });
  }

  /** Pregunta simple: devuelve el texto de la respuesta. */
  async ask(prompt: string, options: AskOptions = {}): Promise<string> {
    const response = await this.call(() =>
      this.anthropic.beta.messages.create({
        model: this.config.model,
        max_tokens: options.maxTokens ?? 16000,
        ...(options.system === undefined ? {} : { system: options.system }),
        output_config: { effort: this.config.effort },
        messages: [{ role: 'user', content: prompt }],
        // Si el modelo rechaza la petición, la API la reintenta en un modelo de respaldo.
        ...(this.config.refusalFallback
          ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const }
          : {}),
      }),
    );
    this.assertCompleted(response.stop_reason);
    return textOf(response.content);
  }

  /** Salida estructurada: el SDK valida la respuesta contra el esquema Zod. */
  async extract<S extends z.ZodType>(schema: S, prompt: string, options: AskOptions = {}): Promise<z.infer<S>> {
    const response = await this.call(() =>
      this.anthropic.messages.parse({
        model: this.config.model,
        max_tokens: options.maxTokens ?? 16000,
        ...(options.system === undefined ? {} : { system: options.system }),
        output_config: { effort: this.config.effort, format: zodOutputFormat(schema) },
        messages: [{ role: 'user', content: prompt }],
      }),
    );
    this.assertCompleted(response.stop_reason);
    if (response.parsed_output === null) {
      throw new ClaudeClientError('invalid_output', 'La respuesta no cumple el esquema esperado');
    }
    return response.parsed_output;
  }

  /** Uso de herramientas con el tool runner del SDK: él ejecuta el bucle. */
  async runTools(tools: RunnerTools, prompt: string, options: AskOptions & { maxIterations?: number } = {}): Promise<string> {
    const final = await this.call(async () =>
      this.anthropic.beta.messages.toolRunner({
        model: this.config.model,
        max_tokens: options.maxTokens ?? 16000,
        max_iterations: options.maxIterations ?? 10,
        ...(options.system === undefined ? {} : { system: options.system }),
        output_config: { effort: this.config.effort },
        tools,
        messages: [{ role: 'user', content: prompt }],
      }),
    );
    if (final.stop_reason === 'tool_use') {
      throw new ClaudeClientError('tool_loop', 'Se alcanzó el máximo de iteraciones con herramientas pendientes');
    }
    this.assertCompleted(final.stop_reason);
    return textOf(final.content);
  }

  /** El mismo uso de herramientas, con el bucle escrito a mano: control total de cada paso. */
  async runToolsManual(tools: ManualTool[], prompt: string, options: AskOptions & { maxIterations?: number } = {}): Promise<string> {
    const byName = new Map(tools.map((tool) => [tool.definition.name, tool]));
    const messages: Anthropic.MessageParam[] = [{ role: 'user', content: prompt }];
    const maxIterations = options.maxIterations ?? 10;

    for (let iteration = 0; iteration < maxIterations; iteration++) {
      const response = await this.call(() =>
        this.anthropic.messages.create({
          model: this.config.model,
          max_tokens: options.maxTokens ?? 16000,
          ...(options.system === undefined ? {} : { system: options.system }),
          output_config: { effort: this.config.effort },
          tools: tools.map((tool) => tool.definition),
          messages,
        }),
      );

      if (response.stop_reason === 'end_turn') return textOf(response.content);
      if (response.stop_reason === 'pause_turn') {
        messages.push({ role: 'assistant', content: response.content });
        continue;
      }
      this.assertCompleted(response.stop_reason);

      const toolUses = response.content.filter((block): block is Anthropic.ToolUseBlock => block.type === 'tool_use');
      messages.push({ role: 'assistant', content: response.content });

      // Todas las herramientas del turno se ejecutan y se responden en UN solo mensaje.
      const results: Anthropic.ToolResultBlockParam[] = [];
      for (const toolUse of toolUses) {
        const tool = byName.get(toolUse.name);
        const outcome = tool
          ? await tool.invoke(toolUse.input)
          : { content: `Herramienta desconocida: ${toolUse.name}`, isError: true };
        results.push({ type: 'tool_result', tool_use_id: toolUse.id, content: outcome.content, is_error: outcome.isError });
      }
      messages.push({ role: 'user', content: results });
    }
    throw new ClaudeClientError('tool_loop', `Sin respuesta final tras ${maxIterations} iteraciones`);
  }

  private assertCompleted(stopReason: string | null): void {
    if (stopReason === 'refusal') {
      throw new ClaudeClientError('refusal', 'El modelo rechazó la petición');
    }
    if (stopReason === 'max_tokens') {
      throw new ClaudeClientError('max_tokens', 'La respuesta se cortó por max_tokens');
    }
  }

  private async call<T>(request: () => Promise<T>): Promise<T> {
    try {
      return await request();
    } catch (error) {
      throw translateError(error);
    }
  }
}

function textOf(content: ReadonlyArray<{ type: string }>): string {
  return content
    .filter((block): block is { type: 'text'; text: string } => block.type === 'text')
    .map((block) => block.text)
    .join('\n');
}

// De la clase más específica a la más general: el orden importa.
function translateError(error: unknown): unknown {
  if (error instanceof ClaudeClientError) return error;
  if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
    return new ClaudeClientError('auth', 'Credenciales de Anthropic inválidas o sin permiso', { cause: error });
  }
  if (error instanceof Anthropic.RateLimitError) {
    return new ClaudeClientError('rate_limit', 'Límite de peticiones alcanzado tras los reintentos', { cause: error });
  }
  if (error instanceof Anthropic.BadRequestError) {
    return new ClaudeClientError('bad_request', `Petición inválida: ${error.message}`, { cause: error });
  }
  if (error instanceof Anthropic.OverloadedError) {
    return new ClaudeClientError('overloaded', 'La API está sobrecargada', { cause: error });
  }
  if (error instanceof Anthropic.APIConnectionError) {
    return new ClaudeClientError('connection', 'No se pudo conectar con la API', { cause: error });
  }
  if (error instanceof Anthropic.APIError) {
    return new ClaudeClientError('server', `Error de la API (${error.status ?? 'sin estado'})`, { cause: error });
  }
  if (error instanceof Anthropic.AnthropicError) {
    // Errores del propio SDK, por ejemplo una respuesta que no se pudo convertir al esquema.
    return new ClaudeClientError('invalid_output', error.message, { cause: error });
  }
  return error;
}
```

Las decisiones importantes:

- **`ask` usa el endpoint beta** (`client.beta.messages.create`) solo para activar el respaldo ante rechazos: con `fallbacks: 'default'`, si `claude-opus-5-5` rechaza la petición por una política de seguridad, la API la vuelve a ejecutar en otro modelo dentro de la misma llamada. Se desactiva con `CLAUDE_REFUSAL_FALLBACK=false`.
- **`extract` usa `messages.parse` con `zodOutputFormat`.** El SDK convierte el esquema Zod en un JSON Schema, la API restringe la salida a ese formato y el SDK valida el resultado. `parsed_output` puede ser `null`: se comprueba siempre.
- **`runTools` y `runToolsManual` hacen lo mismo de dos formas.** El *tool runner* del SDK (beta) ejecuta el bucle por ti; el bucle manual te da control de cada paso. Ambos limitan las iteraciones para que un modelo confundido no gaste sin fin.
- **`tool_choice` forzado no existe en este modelo.** En `claude-opus-5-5`, `tool_choice: { type: 'any' }` o `{ type: 'tool' }` devuelven 400. Por eso las herramientas usan `strict: true` y el prompt indica qué herramienta usar.
- **Los errores se traducen por clase**, de la más específica a la más general, y nunca comparando el texto del mensaje.

### 18.5 Probar el cliente sin red: un transporte simulado

**Concepto.** Un framework serio prueba su integración con la IA **sin llamar a la IA**: las pruebas deben ser gratuitas, rápidas y deterministas. La técnica más fiel es conservar el SDK real y reemplazar solo su transporte HTTP.

**Bajo el capó.** El constructor `new Anthropic({ fetch })` acepta una función `fetch` propia. El SDK construye la petición real (con el esquema de salida, las herramientas y los encabezados), la pasa a tu `fetch` y procesa la respuesta exactamente como si viniera de la API. Así pruebas también la conversión de Zod a JSON Schema, el *tool runner* y la traducción de errores.

```ts
// core/ai/testing/fake-anthropic.ts
import Anthropic from '@anthropic-ai/sdk';

export interface RecordedRequest {
  model: string;
  max_tokens: number;
  system?: unknown;
  messages: Anthropic.MessageParam[];
  tools?: Array<{ name: string }>;
  output_config?: { effort?: string; format?: unknown };
  fallbacks?: unknown;
}

export type FakeReply =
  | { kind: 'text'; text: string }
  | { kind: 'tool_use'; calls: Array<{ name: string; input: unknown }> }
  | { kind: 'refusal' }
  | { kind: 'error'; status: number; type: string; message: string; headers?: Record<string, string> };

export const reply = {
  text: (text: string): FakeReply => ({ kind: 'text', text }),
  json: (value: unknown): FakeReply => ({ kind: 'text', text: JSON.stringify(value) }),
  toolUse: (...calls: Array<{ name: string; input: unknown }>): FakeReply => ({ kind: 'tool_use', calls }),
  refusal: (): FakeReply => ({ kind: 'refusal' }),
  error: (status: number, type: string, message: string, headers?: Record<string, string>): FakeReply => ({
    kind: 'error',
    status,
    type,
    message,
    ...(headers === undefined ? {} : { headers }),
  }),
};

type Script = FakeReply[] | ((request: RecordedRequest, index: number) => FakeReply);

/** Crea un cliente de Anthropic REAL cuyo transporte HTTP responde según un guion. */
export function createFakeAnthropic(script: Script, options: { maxRetries?: number } = {}) {
  const requests: RecordedRequest[] = [];
  let toolCounter = 0;

  const fakeFetch = async (_url: string | URL | Request, init?: RequestInit): Promise<Response> => {
    const request = JSON.parse(String(init?.body)) as RecordedRequest;
    requests.push(request);
    const index = requests.length - 1;
    const next = typeof script === 'function' ? script(request, index) : script[index];
    if (next === undefined) throw new Error(`El guion no tiene respuesta para la petición #${index + 1}`);

    if (next.kind === 'error') {
      return new Response(JSON.stringify({ type: 'error', error: { type: next.type, message: next.message } }), {
        status: next.status,
        headers: { 'content-type': 'application/json', ...next.headers },
      });
    }

    const content =
      next.kind === 'text'
        ? [{ type: 'text', text: next.text }]
        : next.kind === 'tool_use'
          ? next.calls.map((call) => ({ type: 'tool_use', id: `toolu_fake_${++toolCounter}`, name: call.name, input: call.input }))
          : [];
    const stopReason = next.kind === 'tool_use' ? 'tool_use' : next.kind === 'refusal' ? 'refusal' : 'end_turn';

    const message = {
      id: `msg_fake_${index + 1}`,
      type: 'message',
      role: 'assistant',
      model: request.model,
      content,
      stop_reason: stopReason,
      stop_sequence: null,
      usage: { input_tokens: 100, output_tokens: 20 },
    };
    return new Response(JSON.stringify(message), { status: 200, headers: { 'content-type': 'application/json' } });
  };

  const client = new Anthropic({ apiKey: 'sk-ant-fake', fetch: fakeFetch, maxRetries: options.maxRetries ?? 0 });
  return { client, requests };
}
```

Las pruebas unitarias del cliente usan el *test runner* de Playwright sin abrir un navegador (no piden el fixture `page`):

```ts
// tests/modulo-18/claude-client.spec.ts
import { test, expect } from '@playwright/test';
import { betaZodTool } from '@anthropic-ai/sdk/helpers/beta/zod';
import { z } from 'zod';
import { ClaudeClient, ClaudeClientError, defineManualTool } from '../../core/ai/ClaudeClient.ts';
import { createFakeAnthropic, reply } from '../../core/ai/testing/fake-anthropic.ts';

const config = { enabled: true, model: 'claude-opus-5-5', effort: 'medium' as const, refusalFallback: true };

test.describe('ClaudeClient', () => {
  test('ask envía el modelo, el esfuerzo y el respaldo ante rechazos', async () => {
    const fake = createFakeAnthropic([reply.text('Hola, SDET')]);
    const claude = new ClaudeClient({ config, client: fake.client });

    expect(await claude.ask('Saluda')).toBe('Hola, SDET');
    expect(fake.requests[0]?.model).toBe('claude-opus-5-5');
    expect(fake.requests[0]?.output_config).toEqual({ effort: 'medium' });
    expect(fake.requests[0]?.fallbacks).toBe('default');
  });

  test('extract devuelve un objeto validado por Zod', async () => {
    const fake = createFakeAnthropic([reply.json({ severity: 'alta', components: ['checkout'] })]);
    const claude = new ClaudeClient({ config, client: fake.client });
    const schema = z.object({ severity: z.enum(['baja', 'media', 'alta']), components: z.array(z.string()) });

    const result = await claude.extract(schema, 'Clasifica este incidente');

    expect(result).toEqual({ severity: 'alta', components: ['checkout'] });
    // El SDK convirtió el esquema Zod en un JSON Schema dentro de la petición.
    expect(JSON.stringify(fake.requests[0]?.output_config?.format)).toContain('"json_schema"');
  });

  test('una respuesta que no cumple el esquema se convierte en invalid_output', async () => {
    const fake = createFakeAnthropic([reply.json({ severity: 'catastrófica' })]);
    const claude = new ClaudeClient({ config, client: fake.client });
    const schema = z.object({ severity: z.enum(['baja', 'media', 'alta']) });

    const error = await claude.extract(schema, 'Clasifica').catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ClaudeClientError);
    expect((error as ClaudeClientError).kind).toBe('invalid_output');
  });

  test('el SDK reintenta un 429 por su cuenta', async () => {
    const fake = createFakeAnthropic(
      [reply.error(429, 'rate_limit_error', 'Demasiadas peticiones', { 'retry-after-ms': '10' }), reply.text('ok')],
      { maxRetries: 2 },
    );
    const claude = new ClaudeClient({ config, client: fake.client });

    expect(await claude.ask('Hola')).toBe('ok');
    expect(fake.requests).toHaveLength(2);
  });

  test('un 401 se traduce a kind "auth"', async () => {
    const fake = createFakeAnthropic([reply.error(401, 'authentication_error', 'invalid x-api-key')]);
    const claude = new ClaudeClient({ config, client: fake.client });

    await expect(claude.ask('Hola')).rejects.toMatchObject({ name: 'ClaudeClientError', kind: 'auth' });
  });

  test('un rechazo del modelo se traduce a kind "refusal"', async () => {
    const fake = createFakeAnthropic([reply.refusal()]);
    const claude = new ClaudeClient({ config, client: fake.client });

    await expect(claude.ask('Algo prohibido')).rejects.toMatchObject({ kind: 'refusal' });
  });

  test('runTools ejecuta la herramienta con el tool runner del SDK', async () => {
    const fake = createFakeAnthropic([reply.toolUse({ name: 'count_tests', input: { tag: '@smoke' } }), reply.text('Hay 12 pruebas @smoke')]);
    const claude = new ClaudeClient({ config, client: fake.client });
    const countTests = betaZodTool({
      name: 'count_tests',
      description: 'Cuenta las pruebas que tienen una etiqueta',
      inputSchema: z.object({ tag: z.string() }),
      run: async (input) => (input.tag === '@smoke' ? '12' : '0'),
    });

    expect(await claude.runTools([countTests], '¿Cuántas pruebas @smoke hay?')).toBe('Hay 12 pruebas @smoke');
    // La segunda petición lleva el resultado de la herramienta.
    expect(JSON.stringify(fake.requests[1]?.messages.at(-1))).toContain('"tool_result"');
  });

  test('el bucle manual devuelve is_error cuando el modelo envía una entrada inválida', async () => {
    const fake = createFakeAnthropic([reply.toolUse({ name: 'count_tests', input: { tag: 42 } }), reply.text('Corregí la entrada')]);
    const claude = new ClaudeClient({ config, client: fake.client });
    const countTests = defineManualTool({
      name: 'count_tests',
      description: 'Cuenta las pruebas que tienen una etiqueta',
      schema: z.object({ tag: z.string() }),
      execute: async () => '12',
    });

    await claude.runToolsManual([countTests], '¿Cuántas pruebas hay?');

    const toolResult = JSON.stringify(fake.requests[1]?.messages.at(-1));
    expect(toolResult).toContain('"is_error":true');
    expect(toolResult).toContain('Entrada inválida');
  });
});
```

```bash
npx playwright test tests/modulo-18/claude-client.spec.ts --reporter=line
```

```bash
Running 8 tests using 1 worker
  8 passed (4.2s)
```

(Los tiempos de este módulo varían en cada ejecución.) Ninguna de estas pruebas llama a la API: todas usan el transporte simulado.

> **Nota:** En la prueba del 429, el SDK lee el encabezado `retry-after-ms` y espera ese tiempo antes de reintentar. Por eso se usa `10`: la prueba sigue siendo rápida y aun así ejercita el reintento real del SDK.

### 18.6 Triage automático de fallos en CI

**Concepto.** El *triage* es clasificar cada fallo según su causa probable para decidir quién actúa: un bug del producto (desarrollo), un bug de la prueba (QA), una prueba inestable (*flaky*) o un problema de entorno (infraestructura).

**Bajo el capó.** El reporter `json` de Playwright escribe todo el resultado de la ejecución: suites, pruebas, cada intento (`retry`), su estado y su error con mensaje, *stack* y fragmento de código. Ese JSON es la materia prima. El diseño correcto aplica **primero reglas deterministas** y llama a Claude solo para lo ambiguo:

| Señal | Clasificación | ¿Quién decide? |
|---|---|---|
| La prueba falló y pasó en un reintento (`status: 'flaky'`) | `flaky` | Regla, confianza 1 |
| Error de red del navegador (`net::ERR_...`, `ECONNREFUSED`) | `environment` | Regla, confianza 1 |
| Cualquier otro fallo | Según la evidencia | Claude, con confianza declarada |

#### Una ejecución con fallos reales

Para tener un reporte real, esta suite falla **a propósito** de cuatro maneras distintas contra the-internet.herokuapp.com:

```ts
// tests/modulo-18/demo-fallos.spec.ts
import { test, expect } from '@playwright/test';

// Suite que falla A PROPÓSITO para generar un reporte que clasificar. No la incluyas en tu CI real.
test.describe('Demo de fallos para triage', () => {
  test('el encabezado de checkboxes', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    // El texto real es "Checkboxes": ¿bug del producto o de la prueba? Ambiguo -> Claude.
    await expect(page.getByRole('heading', { level: 3 })).toHaveText('Checkbox', { timeout: 3000 });
  });

  test('el servidor de staging', async ({ page }) => {
    // Nadie escucha en el puerto 3999: error de red -> regla de entorno.
    await page.goto('http://localhost:3999/');
  });

  test('el botón de login antiguo', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    // El id cambió: el localizador ya no existe -> Claude.
    await page.locator('#login-button-v1').click({ timeout: 3000 });
  });

  test.describe(() => {
    test.describe.configure({ retries: 1 });

    test('el contador que falla solo la primera vez', async ({ page }, testInfo) => {
      await page.goto('https://the-internet.herokuapp.com/');
      // Falla en el intento 0 y pasa en el intento 1 -> Playwright la marca "flaky".
      expect(testInfo.retry, 'falla solo en el primer intento').toBeGreaterThan(0);
    });
  });
});
```

```bash
mkdir -p reports
npx playwright test tests/modulo-18/demo-fallos.spec.ts --project=chromium --reporter=json > reports/demo-fallos.json
```

El reporte registra 3 pruebas `unexpected` y 1 `flaky`. Estos son los mensajes reales que contiene (sin los códigos de color ANSI):

```text
Error: expect(locator).toHaveText(expected) failed

Locator:  getByRole('heading', { level: 3 })
Expected: "Checkbox"
Received: "Checkboxes"
Timeout:  3000ms
```

```text
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3999/
```

```text
TimeoutError: locator.click: Timeout 3000ms exceeded.
```

#### El clasificador

```ts
// core/ai/triage.ts
import type { JSONReport, JSONReportSuite, JSONReportTest } from '@playwright/test/reporter';
import { z } from 'zod';
import type { ClaudeClient } from './ClaudeClient.ts';

export const TriageCategory = z.enum(['product_bug', 'test_bug', 'flaky', 'environment']);

// Esquema de salida para Claude. La confianza se valida además en código (ver más abajo).
export const TriageVerdictSchema = z.object({
  category: TriageCategory,
  confidence: z.number().describe('Confianza entre 0 y 1'),
  summary: z.string().describe('Una frase con la causa probable'),
  evidence: z.array(z.string()).describe('Hechos del error que justifican la clasificación'),
  suggestedAction: z.string().describe('Siguiente paso concreto para el equipo'),
});
export type TriageVerdict = z.infer<typeof TriageVerdictSchema>;

export interface FailureContext {
  title: string;
  file: string;
  line: number;
  project: string;
  status: JSONReportTest['status'];
  attempts: number;
  errorMessage: string;
  errorSnippet: string;
}

export interface TriageResult {
  failure: FailureContext;
  verdict: TriageVerdict;
  source: 'rule' | 'ai';
}

const ANSI = /\u001b\[[0-9;]*m/g;
const NETWORK_ERROR = /net::ERR_[A-Z_]+|ECONNREFUSED|ENOTFOUND|ETIMEDOUT/;

/** Recorre el árbol de suites del reporte JSON y devuelve solo las pruebas que fallaron. */
export function collectFailures(report: JSONReport): FailureContext[] {
  const failures: FailureContext[] = [];
  const visit = (suite: JSONReportSuite, path: string[]): void => {
    for (const spec of suite.specs) {
      for (const test of spec.tests) {
        if (test.status !== 'unexpected' && test.status !== 'flaky') continue;
        const failed = test.results.find((result) => result.error !== undefined);
        failures.push({
          title: [...path, spec.title].join(' › '),
          file: spec.file,
          line: spec.line,
          project: test.projectName,
          status: test.status,
          attempts: test.results.length,
          errorMessage: (failed?.error?.message ?? '').replace(ANSI, ''),
          errorSnippet: (failed?.error?.snippet ?? '').replace(ANSI, ''),
        });
      }
    }
    for (const child of suite.suites ?? []) visit(child, [...path, child.title]);
  };
  for (const suite of report.suites) visit(suite, []);
  return failures;
}

/** Reglas deterministas: si una aplica, no hace falta la IA. */
export function classifyByRules(failure: FailureContext): TriageVerdict | null {
  if (failure.status === 'flaky') {
    return {
      category: 'flaky',
      confidence: 1,
      summary: 'Falló y luego pasó en un reintento con el mismo código',
      evidence: [`${failure.attempts} intentos; el último pasó`],
      suggestedAction: 'Revisar la traza del intento fallido en busca de esperas o datos compartidos',
    };
  }
  const network = failure.errorMessage.match(NETWORK_ERROR);
  if (network) {
    return {
      category: 'environment',
      confidence: 1,
      summary: 'El navegador no pudo conectarse con el servidor',
      evidence: [network[0]],
      suggestedAction: 'Comprobar que el entorno de pruebas está levantado y accesible',
    };
  }
  return null;
}

export const TRIAGE_SYSTEM_PROMPT = `Eres un SDET senior que clasifica fallos de pruebas de Playwright.
Categorías:
- product_bug: la aplicación no cumple el comportamiento esperado.
- test_bug: la prueba está mal (localizador obsoleto, dato o expectativa incorrectos).
- flaky: el resultado depende del tiempo o del orden.
- environment: infraestructura, red o datos del entorno.
Basa la clasificación solo en la evidencia del error. Si es ambigua, baja la confianza.`;

export async function triageFailures(
  report: JSONReport,
  claude: Pick<ClaudeClient, 'extract'> | null,
): Promise<TriageResult[]> {
  const results: TriageResult[] = [];
  for (const failure of collectFailures(report)) {
    const byRule = classifyByRules(failure);
    if (byRule) {
      results.push({ failure, verdict: byRule, source: 'rule' });
      continue;
    }
    if (claude === null) continue; // IA desactivada: solo se informan las reglas.

    const verdict = await claude.extract(
      TriageVerdictSchema,
      `Prueba: ${failure.title}\nArchivo: ${failure.file}:${failure.line}\nProyecto: ${failure.project}\n\nError:\n${failure.errorMessage}\n\nCódigo:\n${failure.errorSnippet}`,
      { system: TRIAGE_SYSTEM_PROMPT, maxTokens: 2000 },
    );
    // Guardia determinista: la confianza que declara el modelo se acota a [0, 1].
    results.push({ failure, verdict: { ...verdict, confidence: Math.min(1, Math.max(0, verdict.confidence)) }, source: 'ai' });
  }
  return results;
}

export function toMarkdown(results: TriageResult[]): string {
  const rows = results.map(
    ({ failure, verdict, source }) =>
      `| ${failure.title} | ${verdict.category} | ${verdict.confidence.toFixed(2)} | ${source} | ${verdict.summary} |`,
  );
  return ['| Prueba | Categoría | Confianza | Fuente | Resumen |', '|---|---|---|---|---|', ...rows].join('\n');
}
```

> **Nota:** El esquema usa `.describe('Confianza entre 0 y 1')` en lugar de `.min(0).max(1)`, y luego acota el valor en código. Las restricciones numéricas del esquema no siempre se pueden imponer en la salida estructurada; una guardia en tu código, en cambio, siempre se cumple.

La prueba del clasificador usa el reporte real y un Claude simulado:

```ts
// tests/modulo-18/triage.spec.ts
import { test, expect } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import type { JSONReport } from '@playwright/test/reporter';
import { ClaudeClient } from '../../core/ai/ClaudeClient.ts';
import { createFakeAnthropic, reply } from '../../core/ai/testing/fake-anthropic.ts';
import { triageFailures, toMarkdown } from '../../core/ai/triage.ts';

const REPORT = 'reports/demo-fallos.json';

test('clasifica con reglas lo determinista y con Claude lo ambiguo', async () => {
  test.skip(!existsSync(REPORT), `Genera primero ${REPORT} (ver sección 18.6)`);
  const report = JSON.parse(readFileSync(REPORT, 'utf8')) as JSONReport;

  // Claude simulado: responde según el texto del error que recibe.
  const fake = createFakeAnthropic((request) => {
    const prompt = JSON.stringify(request.messages);
    return prompt.includes('Checkboxes')
      ? reply.json({ category: 'test_bug', confidence: 0.7, summary: 'La expectativa no coincide con el texto actual', evidence: ['Expected "Checkbox", Received "Checkboxes"'], suggestedAction: 'Confirmar el texto con producto y actualizar la prueba' })
      : reply.json({ category: 'test_bug', confidence: 1.4, summary: 'El localizador ya no existe', evidence: ['#login-button-v1 no aparece'], suggestedAction: 'Usar getByRole' });
  });
  const claude = new ClaudeClient({ config: { model: 'claude-opus-5-5' }, client: fake.client });

  const results = await triageFailures(report, claude);
  const bySource = (source: 'rule' | 'ai') => results.filter((r) => r.source === source).map((r) => r.verdict.category).sort();

  expect(results).toHaveLength(4);
  expect(bySource('rule')).toEqual(['environment', 'flaky']);
  expect(bySource('ai')).toEqual(['test_bug', 'test_bug']);
  // Solo los 2 fallos ambiguos llegaron al modelo.
  expect(fake.requests).toHaveLength(2);
  // La confianza fuera de rango (1.4) se acotó a 1.
  expect(Math.max(...results.map((r) => r.verdict.confidence))).toBe(1);

  console.log(toMarkdown(results));
});
```

```bash
npx playwright test tests/modulo-18/triage.spec.ts --reporter=list
```

La prueba pasa e imprime, dentro de la salida del reporter, esta tabla:

```text
| Prueba | Categoría | Confianza | Fuente | Resumen |
|---|---|---|---|---|
| Demo de fallos para triage › el encabezado de checkboxes | test_bug | 0.70 | ai | La expectativa no coincide con el texto actual |
| Demo de fallos para triage › el servidor de staging | environment | 1.00 | rule | El navegador no pudo conectarse con el servidor |
| Demo de fallos para triage › el botón de login antiguo | test_bug | 1.00 | ai | El localizador ya no existe |
| Demo de fallos para triage ›  › el contador que falla solo la primera vez | flaky | 1.00 | rule | Falló y luego pasó en un reintento con el mismo código |
```

El doble separador `›  ›` aparece porque el `test.describe` interno no tiene título: su título en el reporte es una cadena vacía.

#### El script de CI

```ts
// scripts/triage-ci.ts
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import type { JSONReport } from '@playwright/test/reporter';
import { ClaudeClient } from '../core/ai/ClaudeClient.ts';
import { loadAiConfig } from '../core/ai/config.ts';
import { toMarkdown, triageFailures } from '../core/ai/triage.ts';

const reportPath = process.argv[2] ?? 'reports/results.json';
const report = JSON.parse(readFileSync(reportPath, 'utf8')) as JSONReport;
const config = loadAiConfig();

// Con AI_ENABLED=false, el script sigue funcionando: solo aplica las reglas deterministas.
const results = await triageFailures(report, config.enabled ? new ClaudeClient({ config }) : null);
const markdown = `## Triage de fallos\n\n${toMarkdown(results)}\n`;

writeFileSync('reports/triage.md', markdown);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown);
console.log(markdown);
```

```bash
npx tsx scripts/triage-ci.ts reports/demo-fallos.json
```

```text
## Triage de fallos

| Prueba | Categoría | Confianza | Fuente | Resumen |
|---|---|---|---|---|
| Demo de fallos para triage › el servidor de staging | environment | 1.00 | rule | El navegador no pudo conectarse con el servidor |
| Demo de fallos para triage ›  › el contador que falla solo la primera vez | flaky | 1.00 | rule | Falló y luego pasó en un reintento con el mismo código |
```

Sin `AI_ENABLED=true`, el script solo informa los dos fallos que resuelven las reglas. En GitHub Actions se ejecuta después de las pruebas, aunque hayan fallado:

```yaml
      - name: Ejecutar pruebas
        run: npx playwright test --reporter=json,html
        env:
          PLAYWRIGHT_JSON_OUTPUT_NAME: reports/results.json

      - name: Triage de fallos
        if: failure()
        run: npx tsx scripts/triage-ci.ts reports/results.json
        env:
          AI_ENABLED: 'true'
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
```

> **Caso de uso para SDET:** El resumen aparece en la pestaña *Summary* de la ejecución. El equipo ve primero los `product_bug` con confianza alta, y nadie pierde tiempo en los fallos de entorno, que la regla ya identificó con certeza.

#### `AiTriageReporter`: el triage dentro de la propia ejecución

El script anterior trabaja **después** de la ejecución, sobre el reporte JSON. La alternativa es un **reporter de Playwright** (Módulo 16) que clasifica los fallos en `onEnd`, en el mismo proceso que corre las pruebas: no hace falta un paso extra en el pipeline, y el resultado queda listo al terminar `npx playwright test`.

El reporter **reutiliza las mismas piezas** del clasificador: primero `classifyByRules` (las reglas deterministas), y solo para lo que queda, `extract` con `TriageVerdictSchema` y el mismo prompt, que por eso ahora se exporta como `TRIAGE_SYSTEM_PROMPT`. Para el equipo, muestra las categorías con las etiquetas de los tableros de incidencias: `PRODUCT_BUG`, `TEST_BUG`, `FLAKY` y `ENVIRONMENT`.

```ts
// core/ai/AiTriageReporter.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { FullConfig, FullResult, Reporter, Suite, TestCase } from '@playwright/test/reporter';
import { ClaudeClient } from './ClaudeClient.ts';
import {
  classifyByRules,
  TRIAGE_SYSTEM_PROMPT,
  TriageVerdictSchema,
  type FailureContext,
  type TriageResult,
  type TriageVerdict,
} from './triage.ts';

export interface AiTriageReporterOptions {
  /** Archivo Markdown de salida. Por defecto: reports/ai-triage.md */
  outputFile?: string;
  /** Cliente inyectable (en pruebas, uno simulado). Por defecto: Claude solo si AI_ENABLED=true. */
  claude?: Pick<ClaudeClient, 'extract'> | null;
}

// Etiquetas que ve el equipo en el reporte, en el formato de los tableros de incidencias.
const LABEL: Record<TriageVerdict['category'], string> = {
  product_bug: 'PRODUCT_BUG',
  test_bug: 'TEST_BUG',
  flaky: 'FLAKY',
  environment: 'ENVIRONMENT',
};
const ANSI = /\u001b\[[0-9;]*m/g;

export default class AiTriageReporter implements Reporter {
  private root: Suite | undefined;
  private rootDir = process.cwd();
  private readonly outputFile: string;
  private readonly claude: Pick<ClaudeClient, 'extract'> | null;

  constructor(options: AiTriageReporterOptions = {}) {
    this.outputFile = options.outputFile ?? 'reports/ai-triage.md';
    this.claude =
      options.claude !== undefined ? options.claude : process.env.AI_ENABLED === 'true' ? new ClaudeClient() : null;
  }

  // No escribe en la consola: así convive con 'list' o 'line' en la misma ejecución.
  printsToStdio(): boolean {
    return false;
  }

  onBegin(config: FullConfig, suite: Suite): void {
    this.root = suite;
    this.rootDir = config.rootDir;
  }

  async onEnd(_result: FullResult): Promise<void> {
    // outcome() ya considera los reintentos: 'flaky' = falló y luego pasó.
    const failures = (this.root?.allTests() ?? [])
      .filter((test) => test.outcome() === 'unexpected' || test.outcome() === 'flaky')
      .map((test) => this.toContext(test));

    const classified: TriageResult[] = [];
    const pending: { failure: FailureContext; reason: string }[] = [];

    for (const failure of failures) {
      const byRule = classifyByRules(failure);
      if (byRule) {
        classified.push({ failure, verdict: byRule, source: 'rule' });
        continue;
      }
      if (this.claude === null) {
        pending.push({ failure, reason: 'IA desactivada (AI_ENABLED != true)' });
        continue;
      }
      try {
        const verdict = await this.claude.extract(TriageVerdictSchema, this.prompt(failure), {
          system: TRIAGE_SYSTEM_PROMPT,
          maxTokens: 2000,
        });
        const confidence = Math.min(1, Math.max(0, verdict.confidence));
        classified.push({ failure, verdict: { ...verdict, confidence }, source: 'ai' });
      } catch (error) {
        // El triage es una ayuda: un fallo de la IA nunca debe romper la ejecución de las pruebas.
        pending.push({ failure, reason: `error de IA: ${error instanceof Error ? error.message : String(error)}` });
      }
    }

    mkdirSync(path.dirname(this.outputFile), { recursive: true });
    writeFileSync(this.outputFile, this.render(classified, pending));
  }

  private toContext(test: TestCase): FailureContext {
    const failed = test.results.find((result) => result.error !== undefined);
    return {
      // titlePath(): ['', proyecto, archivo, ...describes, título]
      title: test.titlePath().slice(3).filter(Boolean).join(' › '),
      file: path.relative(this.rootDir, test.location.file),
      line: test.location.line,
      project: test.parent.project()?.name ?? '',
      status: test.outcome(),
      attempts: test.results.length,
      errorMessage: (failed?.error?.message ?? '').replace(ANSI, ''),
      errorSnippet: (failed?.error?.snippet ?? '').replace(ANSI, ''),
    };
  }

  private prompt(failure: FailureContext): string {
    return `Prueba: ${failure.title}\nArchivo: ${failure.file}:${failure.line}\nProyecto: ${failure.project}\n\nError:\n${failure.errorMessage}\n\nCódigo:\n${failure.errorSnippet}`;
  }

  private render(classified: TriageResult[], pending: { failure: FailureContext; reason: string }[]): string {
    const lines = ['# Triage automático de fallos', ''];
    if (classified.length === 0 && pending.length === 0) return [...lines, 'Sin fallos.', ''].join('\n');
    lines.push('| Prueba | Categoría | Confianza | Fuente | Resumen |', '|---|---|---|---|---|');
    for (const { failure, verdict, source } of classified) {
      lines.push(
        `| ${failure.title} | ${LABEL[verdict.category]} | ${verdict.confidence.toFixed(2)} | ${source} | ${verdict.summary} |`,
      );
    }
    if (pending.length > 0) {
      lines.push('', '## Sin clasificar', '');
      for (const { failure, reason } of pending) lines.push(`- ${failure.title}: ${reason}`);
    }
    return [...lines, ''].join('\n');
  }
}
```

**Bajo el capó.**

- `onBegin` guarda la suite raíz. En `onEnd`, `suite.allTests()` recorre todas las pruebas y `test.outcome()` da el resultado **final**, ya considerando los reintentos: una prueba que falló y luego pasó devuelve `'flaky'`, no `'unexpected'`.
- `onEnd` puede devolver una promesa: Playwright espera a que termine (las llamadas a Claude incluidas) antes de cerrar la ejecución.
- `printsToStdio()` devuelve `false`, así que el reporter convive con `line` o `list` en la consola.
- Un error de la IA nunca rompe la ejecución: ese fallo pasa a la lista "Sin clasificar" con el motivo.

Se registra en la configuración como cualquier reporter, con su ruta:

```ts
// playwright.triage.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/modulo-18',
  testMatch: 'demo-fallos.spec.ts',
  reporter: [['line'], ['./core/ai/AiTriageReporter.ts', { outputFile: 'reports/ai-triage.md' }]],
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

Con la suite de fallos a propósito de esta sección y sin `AI_ENABLED`, el reporter clasifica solo lo que resuelven las reglas. Contenido real de `reports/ai-triage.md`:

```text
# Triage automático de fallos

| Prueba | Categoría | Confianza | Fuente | Resumen |
|---|---|---|---|---|
| Demo de fallos para triage › el servidor de staging | ENVIRONMENT | 1.00 | rule | El navegador no pudo conectarse con el servidor |
| Demo de fallos para triage › el contador que falla solo la primera vez | FLAKY | 1.00 | rule | Falló y luego pasó en un reintento con el mismo código |

## Sin clasificar

- Demo de fallos para triage › el encabezado de checkboxes: IA desactivada (AI_ENABLED != true)
- Demo de fallos para triage › el botón de login antiguo: IA desactivada (AI_ENABLED != true)
```

Para probar el camino de la IA sin red, el reporter acepta un cliente inyectado en sus opciones. Este cliente simulado decide por el texto del error y valida su respuesta falsa con el **mismo** esquema que se le exige a Claude:

```ts
// core/ai/testing/fake-triage-client.ts
import type { z } from 'zod';
import type { ClaudeClient } from '../ClaudeClient.ts';

// Cliente simulado: decide por el texto del error, sin red. schema.parse valida la respuesta falsa
// contra el MISMO esquema que exigiría a Claude, así que un fake mal escrito también falla.
export const fakeTriageClient: Pick<ClaudeClient, 'extract'> = {
  async extract<S extends z.ZodType>(schema: S, prompt: string): Promise<z.infer<S>> {
    const isLocator = prompt.includes('locator.click: Timeout');
    return schema.parse({
      category: isLocator ? 'test_bug' : 'product_bug',
      confidence: isLocator ? 0.9 : 0.6,
      summary: isLocator ? 'El localizador #login-button-v1 ya no existe' : 'El encabezado no coincide con el esperado',
      evidence: [prompt.split('\n').find((line) => line.startsWith('Error')) ?? 'sin línea de error'],
      suggestedAction: isLocator ? 'Actualizar el localizador' : 'Confirmar el texto con producto',
    });
  },
};
```

```ts
// playwright.triage-fake.config.ts
import { defineConfig, devices } from '@playwright/test';
import { fakeTriageClient } from './core/ai/testing/fake-triage-client.ts';

// Igual que playwright.triage.config.ts, pero con el cliente simulado inyectado en el reporter.
export default defineConfig({
  testDir: './tests/modulo-18',
  testMatch: 'demo-fallos.spec.ts',
  reporter: [['line'], ['./core/ai/AiTriageReporter.ts', { outputFile: 'reports/ai-triage.md', claude: fakeTriageClient }]],
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

Resultado real con `npx playwright test -c playwright.triage-fake.config.ts`:

```text
# Triage automático de fallos

| Prueba | Categoría | Confianza | Fuente | Resumen |
|---|---|---|---|---|
| Demo de fallos para triage › el encabezado de checkboxes | PRODUCT_BUG | 0.60 | ai | El encabezado no coincide con el esperado |
| Demo de fallos para triage › el servidor de staging | ENVIRONMENT | 1.00 | rule | El navegador no pudo conectarse con el servidor |
| Demo de fallos para triage › el botón de login antiguo | TEST_BUG | 0.90 | ai | El localizador #login-button-v1 ya no existe |
| Demo de fallos para triage › el contador que falla solo la primera vez | FLAKY | 1.00 | rule | Falló y luego pasó en un reintento con el mismo código |
```

> **Nota:** Las opciones de un reporter no tienen que ser JSON: Playwright crea los reporters en el mismo proceso que carga `playwright.config.ts`, así que un objeto con funciones, como el cliente simulado, llega intacto al constructor. Lo comprobamos con la configuración de arriba.

Para usarlo con Claude de verdad, basta con exportar la API key y activar la IA: `AI_ENABLED=true npx playwright test -c playwright.triage.config.ts`.

**Caso de uso para SDET.** En CI, el reporter deja `reports/ai-triage.md` junto al reporte HTML. Un paso del workflow lo publica como resumen del job (`cat reports/ai-triage.md >> $GITHUB_STEP_SUMMARY`), y quien revisa el pipeline ve de inmediato que de cuatro fallos, uno es un `PRODUCT_BUG` que hay que reportar, uno es un `TEST_BUG` para el equipo de QA, uno es `ENVIRONMENT` y otro es `FLAKY`.

### 18.7 Self-healing determinista de localizadores

**Concepto.** *Self-healing* es recuperar una prueba cuando su localizador deja de encontrar el elemento, por ejemplo porque cambió un `id`. La versión peligrosa deja que la IA elija un elemento y sigue adelante: así una prueba puede "curarse" haciendo clic en el botón equivocado y pasar en verde ocultando un bug. La versión correcta trata cada propuesta de la IA como una **hipótesis** que Playwright verifica.

**Bajo el capó.** El proceso tiene cuatro pasos, y solo el segundo usa IA:

1. Playwright captura el árbol de accesibilidad de la página con `page.ariaSnapshot()`: roles, nombres y estructura, sin estilos ni código.
2. Claude propone candidatos estructurados: estrategia (`role`, `label`, `placeholder`, `text`, `testId`), rol y nombre.
3. Playwright construye cada localizador **con su API normal** y lo acepta solo si encuentra **exactamente un** elemento visible.
4. El cambio se registra para revisión humana. El archivo de la prueba **nunca** se modifica solo.

```ts
// core/ai/self-healing.ts
import { appendFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import type { Locator, Page } from '@playwright/test';
import { z } from 'zod';
import type { ClaudeClient } from './ClaudeClient.ts';

export const CandidatesSchema = z.object({
  candidates: z.array(
    z.object({
      strategy: z.enum(['role', 'label', 'placeholder', 'text', 'testId']),
      role: z.string().nullable().describe('Rol ARIA si strategy es "role"; si no, null'),
      name: z.string().describe('Nombre accesible, texto, etiqueta o test id'),
      reason: z.string(),
    }),
  ),
});
export type Candidate = z.infer<typeof CandidatesSchema>['candidates'][number];

// Lista blanca: un rol inventado por el modelo nunca llega a getByRole.
const ALLOWED_ROLES = ['button', 'link', 'textbox', 'checkbox', 'radio', 'combobox', 'heading', 'tab', 'menuitem', 'option'] as const;
type AllowedRole = (typeof ALLOWED_ROLES)[number];
const isAllowedRole = (role: string | null): role is AllowedRole => ALLOWED_ROLES.some((allowed) => allowed === role);

export interface HealingAttempt {
  candidate: Candidate;
  matches: number;
  accepted: boolean;
}

export interface HealingRecord {
  test: string;
  brokenSelector: string;
  description: string;
  healedWith: string | null;
  attempts: HealingAttempt[];
  timestamp: string;
}

export function toLocator(page: Page, candidate: Candidate): Locator | null {
  switch (candidate.strategy) {
    case 'role':
      return isAllowedRole(candidate.role) ? page.getByRole(candidate.role, { name: candidate.name, exact: true }) : null;
    case 'label':
      return page.getByLabel(candidate.name, { exact: true });
    case 'placeholder':
      return page.getByPlaceholder(candidate.name, { exact: true });
    case 'text':
      return page.getByText(candidate.name, { exact: true });
    case 'testId':
      return page.getByTestId(candidate.name);
  }
}

export class LocatorHealer {
  constructor(
    private readonly claude: Pick<ClaudeClient, 'extract'>,
    private readonly logFile = 'test-results/healing-log.jsonl',
  ) {}

  /** Devuelve el localizador original si sigue siendo único; si no, intenta curarlo de forma verificable. */
  async resolve(page: Page, request: { testTitle: string; primary: Locator; description: string }): Promise<Locator> {
    if ((await request.primary.count()) === 1) return request.primary;

    const snapshot = await page.ariaSnapshot();
    const { candidates } = await this.claude.extract(
      CandidatesSchema,
      `El localizador ${request.primary.toString()} ya no encuentra: "${request.description}".\n` +
        `Propón hasta 3 localizadores alternativos, del más al menos robusto, a partir de este árbol de accesibilidad:\n\n${snapshot}`,
      { maxTokens: 2000 },
    );

    const attempts: HealingAttempt[] = [];
    let healed: Locator | null = null;
    for (const candidate of candidates.slice(0, 3)) {
      const locator = toLocator(page, candidate);
      const matches = locator ? await locator.count() : 0;
      // Verificación determinista: exactamente un elemento, y visible.
      const accepted = locator !== null && matches === 1 && (await locator.isVisible());
      attempts.push({ candidate, matches, accepted });
      if (accepted) {
        healed = locator;
        break;
      }
    }

    this.record({
      test: request.testTitle,
      brokenSelector: request.primary.toString(),
      description: request.description,
      healedWith: healed?.toString() ?? null,
      attempts,
      timestamp: new Date().toISOString(),
    });

    if (healed === null) {
      throw new Error(`Self-healing sin éxito para "${request.description}": ningún candidato fue único y visible`);
    }
    return healed;
  }

  private record(entry: HealingRecord): void {
    mkdirSync(dirname(this.logFile), { recursive: true });
    appendFileSync(this.logFile, `${JSON.stringify(entry)}\n`);
  }
}
```

La prueba rompe a propósito el localizador del botón de login de saucedemo.com. El Claude simulado propone tres candidatos: los dos primeros fallan la verificación y el tercero pasa:

```ts
// tests/modulo-18/self-healing.spec.ts
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { ClaudeClient } from '../../core/ai/ClaudeClient.ts';
import { createFakeAnthropic, reply } from '../../core/ai/testing/fake-anthropic.ts';
import { LocatorHealer, type HealingRecord } from '../../core/ai/self-healing.ts';

test('cura el botón de login solo con un candidato verificado', async ({ page }, testInfo) => {
  const fake = createFakeAnthropic([
    reply.json({
      candidates: [
        { strategy: 'role', role: 'button', name: 'Sign in', reason: 'Nombre habitual de un botón de acceso' },
        { strategy: 'role', role: 'banana', name: 'Login', reason: 'Rol inventado' },
        { strategy: 'role', role: 'button', name: 'Login', reason: 'El árbol muestra button "Login"' },
      ],
    }),
  ]);
  const logFile = testInfo.outputPath('healing-log.jsonl');
  const healer = new LocatorHealer(new ClaudeClient({ config: { model: 'claude-opus-5-5' }, client: fake.client }), logFile);

  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  const loginButton = await healer.resolve(page, {
    testTitle: testInfo.title,
    primary: page.locator('#login-button-v1'), // localizador roto a propósito
    description: 'botón para iniciar sesión',
  });
  await loginButton.click();

  // La aserción determinista sigue siendo la fuente de verdad.
  await expect(page.getByText('Products')).toBeVisible();

  const entry = JSON.parse(readFileSync(logFile, 'utf8').trim()) as HealingRecord;
  expect(entry.healedWith).toBe("getByRole('button', { name: 'Login', exact: true })");
  expect(entry.attempts.map((a) => [a.candidate.name, a.matches, a.accepted])).toEqual([
    ['Sign in', 0, false],
    ['Login', 0, false],
    ['Login', 1, true],
  ]);
  // El árbol de accesibilidad viajó en la petición al modelo.
  expect(JSON.stringify(fake.requests[0]?.messages)).toContain('button \\"Login\\"');
});
```

```bash
npx playwright test tests/modulo-18/self-healing.spec.ts --project=chromium --reporter=line
```

```bash
Running 1 test using 1 worker
  1 passed (2.3s)
```

El segundo candidato encontró 0 elementos sin llegar al navegador: su rol `banana` no está en la lista blanca, así que `toLocator` devolvió `null`.

> **Caso de uso para SDET:** El archivo `healing-log.jsonl` se adjunta al reporte de CI. Cada mañana, alguien revisa las curaciones y decide: actualizar el localizador en el Page Object con un *commit* normal y revisado, o abrir un bug si el cambio no era esperado. La prueba nunca se reescribe sola.

### Ejercicios del módulo 18

#### Ejercicio 1 (básico): un CLAUDE.md que haga cumplir tus reglas

Escribe el `CLAUDE.md` de tu proyecto de pruebas con: los comandos para ejecutar una prueba y revisar tipos, tres reglas de localizadores, la prohibición de `waitForTimeout` y lo que Claude debe hacer antes de terminar una tarea. Después pide en una sesión de `claude`: "Escribe una prueba que valide que locked_out_user no puede iniciar sesión en saucedemo.com".

**Criterios de verificación:**

- La prueba generada usa `getByRole` o `getByPlaceholder`, no CSS por clase ni XPath.
- No contiene `waitForTimeout`.
- Claude ejecutó la prueba y `npx tsc` antes de dar la tarea por terminada (lo ves en la transcripción).
- La prueba pasa con `npx playwright test <archivo> --project=chromium`.

<details>
<summary>Solución</summary>

Usa el `CLAUDE.md` de la sección 18.2 como base. Una prueba que cumple los criterios:

```ts
// tests/modulo-18/login-bloqueado.spec.ts
import { test, expect } from '@playwright/test';

test('locked_out_user no puede iniciar sesión', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('locked_out_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Epic sadface: Sorry, this user has been locked out.')).toBeVisible();
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});
```

Si Claude usó un selector CSS, la regla del `CLAUDE.md` era ambigua: escríbela como orden explícita ("Nunca uses...") y repite la petición.

</details>

#### Ejercicio 2 (intermedio): un 529 que agota los reintentos

La API responde `529` (`overloaded_error`) cuando está sobrecargada. Escribe una prueba con el transporte simulado que verifique que, con `maxRetries: 1`, el SDK hace exactamente 2 peticiones y `ClaudeClient` lanza un `ClaudeClientError` con `kind: 'overloaded'`.

**Criterios de verificación:** la prueba pasa, `fake.requests` tiene longitud 2 y el error tiene el `kind` correcto.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-18/ejercicio-2.spec.ts
import { test, expect } from '@playwright/test';
import { ClaudeClient } from '../../core/ai/ClaudeClient.ts';
import { createFakeAnthropic, reply } from '../../core/ai/testing/fake-anthropic.ts';

test('un 529 persistente termina en kind "overloaded"', async () => {
  const overloaded = reply.error(529, 'overloaded_error', 'Overloaded', { 'retry-after-ms': '10' });
  const fake = createFakeAnthropic([overloaded, overloaded], { maxRetries: 1 });
  const claude = new ClaudeClient({ config: { model: 'claude-opus-5-5' }, client: fake.client });

  await expect(claude.ask('Hola')).rejects.toMatchObject({ kind: 'overloaded' });
  // 1 intento original + 1 reintento del SDK.
  expect(fake.requests).toHaveLength(2);
});
```

El SDK convierte un 529 en `Anthropic.OverloadedError`, una subclase de `InternalServerError`. Por eso `translateError` la revisa **antes** que `APIError`: si el orden fuera el inverso, el error quedaría como `server`.

</details>

#### Ejercicio 3 (intermedio): una regla nueva para errores 5xx

Agrega a `classifyByRules` una regla: si el mensaje del error contiene una respuesta HTTP 500, 502, 503 o 504 (por ejemplo, `"status 503"`), el fallo es `environment` con confianza `0.9`. Escribe una prueba unitaria que construya un `FailureContext` con ese mensaje.

**Criterios de verificación:** la prueba pasa; un mensaje con `status 404` **no** se clasifica como entorno.

<details>
<summary>Solución</summary>

La regla se agrega en `classifyByRules`, después de la de red:

```ts
// core/ai/triage-5xx.ts
import { classifyByRules, type FailureContext, type TriageVerdict } from './triage.ts';

const SERVER_ERROR = /\bstatus (50[0234])\b/;

export function classifyWithServerErrors(failure: FailureContext): TriageVerdict | null {
  const base = classifyByRules(failure);
  if (base) return base;
  const match = failure.errorMessage.match(SERVER_ERROR);
  if (!match) return null;
  return {
    category: 'environment',
    confidence: 0.9,
    summary: `El servidor respondió ${match[1]}`,
    evidence: [match[0]],
    suggestedAction: 'Revisar la salud del backend de pruebas antes de investigar la prueba',
  };
}
```

```ts
// tests/modulo-18/ejercicio-3.spec.ts
import { test, expect } from '@playwright/test';
import { classifyWithServerErrors } from '../../core/ai/triage-5xx.ts';
import type { FailureContext } from '../../core/ai/triage.ts';

const failure = (errorMessage: string): FailureContext => ({
  title: 'checkout', file: 'tests/checkout.spec.ts', line: 10, project: 'chromium',
  status: 'unexpected', attempts: 1, errorMessage, errorSnippet: '',
});

test('un 503 es un problema de entorno', () => {
  expect(classifyWithServerErrors(failure('apiRequestContext.post: status 503 Service Unavailable'))).toMatchObject({
    category: 'environment',
    confidence: 0.9,
  });
});

test('un 404 no es un problema de entorno', () => {
  expect(classifyWithServerErrors(failure('Expected status 200, received status 404'))).toBeNull();
});
```

Se usa `confidence: 0.9` y no `1`: un 503 suele ser del entorno, pero también puede ser un bug real del backend. La regla lo prioriza sin afirmarlo con certeza total.

</details>

#### Ejercicio 4 (reto): comentario de revisión para las curaciones

Escribe `healingReport(logFile)`, que lea `healing-log.jsonl` y genere un Markdown para un comentario de *pull request*: una fila por curación con la prueba, el localizador roto, el nuevo y cuántos candidatos se descartaron, y una sección aparte con las curaciones fallidas. Pruébalo con un log de dos entradas: una exitosa y una fallida.

**Criterios de verificación:** el Markdown contiene ambas secciones, el conteo de descartados es correcto y la función no modifica ningún archivo de pruebas.

<details>
<summary>Solución</summary>

```ts
// core/ai/healing-report.ts
import { readFileSync } from 'node:fs';
import type { HealingRecord } from './self-healing.ts';

export function healingReport(logFile: string): string {
  const entries = readFileSync(logFile, 'utf8')
    .split('\n')
    .filter((line) => line.trim() !== '')
    .map((line) => JSON.parse(line) as HealingRecord);

  const healed = entries.filter((e) => e.healedWith !== null);
  const failed = entries.filter((e) => e.healedWith === null);

  const lines = ['## Localizadores curados (requieren revisión)', '', '| Prueba | Roto | Propuesto | Descartados |', '|---|---|---|---|'];
  for (const e of healed) {
    const discarded = e.attempts.filter((a) => !a.accepted).length;
    lines.push(`| ${e.test} | \`${e.brokenSelector}\` | \`${e.healedWith}\` | ${discarded} |`);
  }
  lines.push('', '## Curaciones fallidas', '');
  for (const e of failed) lines.push(`- **${e.test}**: \`${e.brokenSelector}\` (${e.description})`);
  return lines.join('\n');
}
```

```ts
// tests/modulo-18/ejercicio-4.spec.ts
import { test, expect } from '@playwright/test';
import { writeFileSync } from 'node:fs';
import { healingReport } from '../../core/ai/healing-report.ts';
import type { HealingRecord } from '../../core/ai/self-healing.ts';

test('el reporte separa curaciones exitosas y fallidas', async ({}, testInfo) => {
  const base = { description: 'botón', timestamp: '2026-11-28T10:00:00.000Z' };
  const ok: HealingRecord = {
    ...base, test: 'login', brokenSelector: "locator('#old')",
    healedWith: "getByRole('button', { name: 'Login', exact: true })",
    attempts: [
      { candidate: { strategy: 'text', role: null, name: 'Entrar', reason: '' }, matches: 0, accepted: false },
      { candidate: { strategy: 'role', role: 'button', name: 'Login', reason: '' }, matches: 1, accepted: true },
    ],
  };
  const ko: HealingRecord = { ...base, test: 'checkout', brokenSelector: "locator('#pay')", healedWith: null, attempts: [] };
  const file = testInfo.outputPath('log.jsonl');
  writeFileSync(file, `${JSON.stringify(ok)}\n${JSON.stringify(ko)}\n`);

  const markdown = healingReport(file);
  expect(markdown).toContain("| login | `locator('#old')` | `getByRole('button', { name: 'Login', exact: true })` | 1 |");
  expect(markdown).toContain("- **checkout**: `locator('#pay')` (botón)");
});
```

El reporte es de solo lectura: la decisión de cambiar el Page Object queda en una revisión humana, que es justamente lo que separa el *self-healing* determinista del peligroso.

</details>

---

## Módulo 19: Model Context Protocol (MCP) y agentes autónomos de Playwright

En el Módulo 18, tu código llamaba a Claude y Claude respondía texto. En este módulo, Claude **controla el navegador**: abre páginas, lee su estructura, hace clic y escribe pruebas. La pieza que lo permite es el Model Context Protocol, y el servidor que conecta ese protocolo con Playwright es `@playwright/mcp`.

> **Verificación de este módulo:** Los comandos y archivos generados se obtuvieron ejecutándolos con Claude Code 2.1.119, `@playwright/mcp` 0.0.86 y Playwright 1.65.1. El `PageAgent` de la sección 19.7 se ejecutó contra saucedemo.com y the-internet.herokuapp.com con decisiones simuladas, sin llamar a la API.

### 19.1 Qué es MCP

**Concepto.** El Model Context Protocol (MCP) es un estándar abierto para que una aplicación de IA use herramientas externas. Funciona como un enchufe universal: cualquier **cliente** MCP (Claude Code, Claude Desktop, otros editores) puede conectarse con cualquier **servidor** MCP (Playwright, GitHub, una base de datos) sin código específico para cada pareja.

| Pieza | Qué es | Ejemplo |
|---|---|---|
| Host | La aplicación donde trabajas | Claude Code |
| Cliente | El conector, dentro del host, que habla con un servidor | Uno por cada servidor configurado |
| Servidor | El programa que expone capacidades | `@playwright/mcp` |
| Herramientas (*tools*) | Acciones que el modelo puede pedir | `browser_click`, `browser_snapshot` |

**Bajo el capó.** Los mensajes son JSON-RPC 2.0. Al conectarse, el cliente envía `initialize`, luego `tools/list` para descubrir las herramientas, y después `tools/call` cada vez que el modelo decide usar una. El protocolo admite dos transportes:

| Transporte | Cómo funciona | Cuándo usarlo |
|---|---|---|
| **stdio** | El cliente arranca el servidor como proceso hijo y se comunican por entrada y salida estándar | Uso local; es el valor por defecto |
| **HTTP** (*Streamable HTTP*) | El servidor escucha en un puerto y el cliente le envía peticiones HTTP | Un servidor compartido, en otra máquina o en un contenedor |

Esta es la respuesta real de `@playwright/mcp` a `initialize` (por HTTP, sección 19.3):

```text
event: message
data: {"result":{"protocolVersion":"2025-06-18","capabilities":{"tools":{"listChanged":true}},"serverInfo":{"name":"Playwright","version":"1.66.0-alpha-2026-11-18"}},"jsonrpc":"2.0","id":1}
```

> **Nota:** `@playwright/mcp` 0.0.86 trae su propia versión de Playwright (aquí, una 1.66 alfa), independiente de la `@playwright/test` de tu proyecto.

### 19.2 Conectar @playwright/mcp a Claude Code

```bash
claude mcp add --scope project playwright -- npx @playwright/mcp@latest --headless --isolated
```

```text
Added stdio MCP server playwright with command: npx @playwright/mcp@latest --headless --isolated to project config
```

Todo lo que va después de `--` es el comando del servidor y sus argumentos. Con `--scope project`, Claude Code escribe `.mcp.json` en la raíz del repositorio, un archivo que se versiona para que todo el equipo comparta la configuración:

```json
{
  "mcpServers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": [
        "@playwright/mcp@latest",
        "--headless",
        "--isolated"
      ],
      "env": {}
    }
  }
}
```

| `--scope` | Dónde se guarda | Para quién |
|---|---|---|
| `local` (por defecto) | Tu configuración privada, solo para este proyecto | Solo tú |
| `project` | `.mcp.json` en el repositorio | Todo el equipo |
| `user` | Tu configuración de usuario | Tú, en todos tus proyectos |

Otros comandos de `claude mcp` (versión 2.1.119): `list`, `get <nombre>`, `remove <nombre>`, `add-json <nombre> <json>` y `reset-project-choices`. Dentro de una sesión, `/mcp` muestra el estado de cada servidor.

> **Nota:** La primera vez que abres un proyecto con `.mcp.json`, Claude Code te pide aprobar sus servidores: un servidor MCP es un programa que se ejecuta en tu máquina. `claude mcp reset-project-choices` olvida esas aprobaciones.

### 19.3 Otros clientes y el transporte HTTP

La mayoría de los clientes MCP de escritorio aceptan el mismo formato `mcpServers`; revisa la documentación de tu cliente para la ubicación exacta del archivo:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

Para compartir un servidor por HTTP, arráncalo con `--port`:

```bash
npx @playwright/mcp@latest --port 8931 --headless --isolated
```

```text
Listening on http://localhost:8931
Put this in your client config:
{
  "mcpServers": {
    "playwright": {
      "url": "http://localhost:8931/mcp"
    }
  }
}
For legacy SSE transport support, you can use the /sse endpoint instead.
```

Y conéctalo a Claude Code con el transporte HTTP:

```bash
claude mcp add --transport http playwright-remoto http://localhost:8931/mcp
```

### 19.4 Opciones clave del servidor

Todas estas opciones existen en `@playwright/mcp` 0.0.86 (`npx @playwright/mcp --help`):

| Opción | Efecto |
|---|---|
| `--browser <navegador>` | `chrome`, `firefox`, `webkit` o `msedge` |
| `--headless` | Sin ventana visible; por defecto el navegador **sí** se muestra |
| `--isolated` | Perfil en memoria: nada se guarda en disco entre sesiones |
| `--storage-state <ruta>` | Carga cookies y almacenamiento (por ejemplo, una sesión ya iniciada) en sesiones aisladas |
| `--caps <lista>` | Capacidades extra: `vision`, `pdf`, `devtools` |
| `--output-dir <ruta>` | Carpeta para capturas y archivos generados |
| `--save-session` | Guarda la sesión de MCP en la carpeta de salida |
| `--device <nombre>` | Emula un dispositivo, por ejemplo `"iPhone 15"` |
| `--viewport-size <tamaño>` | Tamaño de la ventana, por ejemplo `1280x720` |
| `--test-id-attribute <atributo>` | Atributo de test id (por defecto `data-testid`) |
| `--allowed-origins` / `--blocked-origins` | Orígenes permitidos o bloqueados (separados por `;`) |
| `--secrets <ruta>` | Archivo dotenv con secretos que el modelo usa sin ver sus valores |
| `--snapshot-mode <modo>` | `full` (por defecto) o `none` |
| `--port <puerto>` | Activa el transporte HTTP |

> **Nota:** La ayuda del propio servidor advierte que `--allowed-origins` y `--blocked-origins` **no** son una frontera de seguridad. Para aislar de verdad un agente, usa una red y una cuenta de pruebas dedicadas.

### 19.5 Automatización guiada por el árbol de accesibilidad

**Concepto.** Para "ver" una página, el modelo no recibe una captura de pantalla sino un **snapshot de accesibilidad**: un texto YAML con los roles, nombres y estados de los elementos, como el que recibe un lector de pantalla. Cada elemento interactivo trae una referencia (`ref`) que el modelo usa para actuar sobre él.

**Bajo el capó.** Es el mismo árbol que construye el navegador para las tecnologías de asistencia (Módulo 4). Playwright lo obtiene con `page.ariaSnapshot()`. En el modo `'ai'` agrega las referencias, y `page.getByRef(ref)` las convierte en un localizador. Este es el snapshot real de saucedemo.com:

```ts
// tests/modulo-19/aria-snapshot.spec.ts
import { test, expect } from '@playwright/test';

test('snapshot en modo AI, referencia y localizador normalizado', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  const snapshot = await page.ariaSnapshot({ mode: 'ai' });
  console.log(snapshot);

  const ref = snapshot.match(/textbox "Username" \[ref=(e\d+)\]/)?.[1];
  expect(ref).toBeDefined();

  // normalize() convierte la referencia en un localizador robusto, como hace codegen.
  const normalized = await page.getByRef(ref!).normalize();
  console.log(normalized.toString());
  await expect(normalized).toBeEditable();
});
```

```text
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
locator('[data-test="username"]')
```

Las referencias (`e11`, `e15`) solo son válidas para el último snapshot del marco: después de una navegación hay que capturar uno nuevo.

**Por qué un árbol y no una captura.** El snapshot es texto compacto, exacto y barato en tokens; una captura de pantalla obliga al modelo a "leer" píxeles. Por eso las capacidades de visión de `@playwright/mcp` están desactivadas por defecto (`--caps vision` las activa).

#### Las herramientas del servidor

Esta es la lista real que devuelve `tools/list` de `@playwright/mcp` 0.0.86 sin capacidades extra (25 herramientas):

```text
browser_close             browser_navigate          browser_click
browser_resize            browser_navigate_back     browser_drag
browser_console_messages  browser_network_requests  browser_hover
browser_handle_dialog     browser_network_request   browser_select_option
browser_emulate_media     browser_run_code_unsafe   browser_tabs
browser_evaluate          browser_take_screenshot   browser_wait_for
browser_file_upload       browser_snapshot          browser_find
browser_drop              browser_fill_form         browser_press_key
browser_type
```

#### Una sesión exploratoria con Claude Code

Con el servidor conectado, la exploración se pide en lenguaje natural:

```text
> Usa el MCP de playwright para abrir https://www.saucedemo.com, iniciar sesión con standard_user
  y secret_sauce, agregar el producto más barato al carrito y decirme qué validaciones hay en el
  formulario de checkout. No escribas código todavía: solo reporta lo que encuentres.
```

Claude encadena `browser_navigate`, `browser_snapshot`, `browser_type` y `browser_click`, y responde con lo que observó. Es una prueba exploratoria acelerada: tú decides qué de eso merece una prueba automatizada.

> **Caso de uso para SDET:** Antes de automatizar una funcionalidad nueva, una sesión exploratoria con MCP mapea los campos, mensajes de error y caminos alternativos en minutos. El resultado es la materia prima del plan de pruebas, que el agente planificador formaliza (sección 19.6).

### 19.6 Playwright Test Agents con Claude Code

**Concepto.** Playwright incluye tres agentes especializados que trabajan en cadena:

| Agente | Recibe | Produce |
|---|---|---|
| **Planner** (planificador) | Una URL o funcionalidad | Un plan de pruebas en Markdown, en `specs/` |
| **Generator** (generador) | Un escenario del plan | Un archivo `.spec.ts`, ejecutando cada paso en vivo |
| **Healer** (sanador) | Pruebas que fallan | Las pruebas corregidas, o marcadas con `test.fixme()` |

#### Inicializarlos

```bash
npx playwright init-agents --loop=claude
```

Salida real en un proyecto con un proyecto `chromium` en `playwright.config.ts`:

```text
 🎭 Using project "chromium" as a primary project
 📝 specs/README.md - directory for test plans
 🌱 tests/seed.spec.ts - default environment seed file
 🤖 .claude/agents/playwright-test-generator.md - agent definition
 🤖 .claude/agents/playwright-test-healer.md - agent definition
 🤖 .claude/agents/playwright-test-planner.md - agent definition
 🔧 .mcp.json - mcp configuration
 ✅ Done.
```

`--loop` admite `claude`, `codex`, `copilot`, `opencode`, `vscode` y `vscode-legacy`. Otras opciones: `--config <archivo>`, `--project <nombre>` (proyecto para la prueba *seed*) y `--prompts`.

#### Qué generó

**`.mcp.json`** registra un servidor MCP distinto de `@playwright/mcp`: el servidor de pruebas de tu propio Playwright, con herramientas para ejecutar y depurar tus specs.

```json
{
  "mcpServers": {
    "playwright-test": {
      "command": "npx",
      "args": [
        "playwright",
        "run-test-mcp-server"
      ]
    }
  }
}
```

**`tests/seed.spec.ts`** es la prueba semilla: el punto de partida de cada escenario. Los agentes la ejecutan primero, así que todo lo que pongas ahí (un `beforeEach` de login, fixtures, datos) es el estado inicial que heredan los planes y las pruebas generadas.

```ts
// tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Test group', () => {
  test('seed', async ({ page }) => {
    // generate code here.
  });
});
```

**`.claude/agents/*.md`** son subagentes de Claude Code: Markdown con un encabezado YAML que define su nombre, cuándo usarlo, sus herramientas y su modelo. El del planificador empieza así:

```yaml
name: playwright-test-planner
description: Use this agent when you need to create comprehensive test plan for a web application or website
tools: Glob, Grep, Read, LS, mcp__playwright-test__browser_click, mcp__playwright-test__browser_navigate, mcp__playwright-test__browser_snapshot, mcp__playwright-test__planner_setup_page, mcp__playwright-test__planner_save_plan
model: sonnet
color: green
```

(La lista `tools` real es más larga; aquí se recortó.) Cada agente solo puede usar las herramientas de su lista, y las del servidor MCP llevan el prefijo `mcp__playwright-test__`. Los tres vienen configurados con `model: sonnet`; puedes cambiarlo editando el archivo.

| Agente | Herramientas distintivas | Regla clave de sus instrucciones |
|---|---|---|
| Planner | `planner_setup_page`, `planner_save_plan` | Escenarios independientes, con casos negativos; asume siempre un estado inicial limpio |
| Generator | `generator_setup_page`, `generator_read_log`, `generator_write_test` | Ejecuta cada paso en vivo antes de escribirlo; un test por archivo, con el paso como comentario |
| Healer | `test_run`, `test_debug`, `browser_generate_locator`, `Edit` | Corrige un error a la vez; si cree que el fallo es real, marca `test.fixme()` con un comentario |

#### El ciclo con Claude Code

1. **Prepara la semilla.** Edita `tests/seed.spec.ts` para que deje la aplicación en el punto de partida, por ejemplo con la sesión iniciada.
2. **Planifica.** En `claude`: *"Usa el agente playwright-test-planner para crear un plan de pruebas del carrito de https://www.saucedemo.com"*. El plan se guarda en `specs/`.
3. **Revisa el plan.** Es Markdown legible: elimina escenarios irrelevantes y agrega los que falten. Este paso es humano.
4. **Genera.** *"Usa playwright-test-generator para generar las pruebas de la sección 1 de specs/carrito.md"*. Cada prueba queda con comentarios `// spec:` y `// seed:` que la vinculan con su origen.
5. **Sana.** Cuando una prueba falla (hoy o tras un cambio de la aplicación): *"Usa playwright-test-healer para arreglar las pruebas que fallan"*.
6. **Revisa el *diff*.** El healer edita archivos: todo cambio pasa por *pull request*, como cualquier otro código.

> **Nota:** El healer está instruido para marcar `test.fixme()` cuando cree que la prueba es correcta y la aplicación no lo es. Un `fixme` nuevo en un *pull request* puede ser un bug real del producto escondido: revísalo con la misma atención que un fallo.

### 19.7 Un PageAgent propio guiado por el árbol de accesibilidad

**Concepto.** Los agentes de Playwright trabajan dentro de Claude Code. A veces necesitas el mismo patrón **dentro de tu framework**: un agente que reciba un objetivo ("inicia sesión y abre el carrito") y lo cumpla en una página que tú controlas. El modelo decide; Playwright ejecuta; tu código pone los límites.

**Bajo el capó.** El `PageAgent` expone herramientas mínimas al *tool runner* del SDK. Cada acción devuelve el snapshot nuevo, así el modelo siempre decide sobre el estado actual. Las protecciones son deterministas: referencias con formato validado, orígenes permitidos para navegar, máximo de pasos y un registro de cada acción.

```ts
// core/ai/PageAgent.ts
import { betaZodTool } from '@anthropic-ai/sdk/helpers/beta/zod';
import type { Page } from '@playwright/test';
import { z } from 'zod';
import type { ClaudeClient } from './ClaudeClient.ts';

export interface AgentStep {
  tool: string;
  input: unknown;
  ok: boolean;
  detail: string;
}

export interface AgentRunResult {
  finished: boolean;
  success: boolean;
  summary: string;
  steps: AgentStep[];
}

const Ref = z.string().regex(/^e\d+$/, 'Una referencia válida tiene la forma e123');

export class PageAgent {
  constructor(
    private readonly page: Page,
    private readonly claude: Pick<ClaudeClient, 'runTools'>,
    private readonly options: { allowedOrigins: string[]; maxSteps?: number; actionTimeoutMs?: number },
  ) {}

  async run(goal: string): Promise<AgentRunResult> {
    const steps: AgentStep[] = [];
    // Objeto contenedor: TypeScript no sigue las asignaciones hechas dentro de callbacks.
    const state: { outcome: { success: boolean; summary: string } | null } = { outcome: null };
    const timeout = this.options.actionTimeoutMs ?? 5000;

    // Ejecuta una acción, la registra y devuelve el snapshot actualizado (o el error) al modelo.
    const act = async (tool: string, input: unknown, action: () => Promise<void>): Promise<string> => {
      try {
        await action();
        steps.push({ tool, input, ok: true, detail: 'ok' });
        return await this.snapshot();
      } catch (error) {
        const detail = error instanceof Error ? error.message.split('\n')[0] ?? 'error' : String(error);
        steps.push({ tool, input, ok: false, detail });
        return `ERROR: ${detail}\n\n${await this.snapshot()}`;
      }
    };

    const tools = [
      betaZodTool({
        name: 'snapshot',
        description: 'Devuelve el árbol de accesibilidad actual con referencias [ref=eN]',
        inputSchema: z.object({}),
        run: async () => this.snapshot(),
      }),
      betaZodTool({
        name: 'click',
        description: 'Hace clic en el elemento con esa referencia',
        inputSchema: z.object({ ref: Ref }),
        run: async ({ ref }) => act('click', { ref }, () => this.page.getByRef(ref).click({ timeout })),
      }),
      betaZodTool({
        name: 'fill',
        description: 'Escribe un texto en el campo con esa referencia',
        inputSchema: z.object({ ref: Ref, text: z.string() }),
        run: async ({ ref, text }) => act('fill', { ref }, () => this.page.getByRef(ref).fill(text, { timeout })),
      }),
      betaZodTool({
        name: 'navigate',
        description: 'Abre una URL de un origen permitido',
        inputSchema: z.object({ url: z.string() }),
        run: async ({ url }) =>
          act('navigate', { url }, async () => {
            const origin = new URL(url).origin;
            if (!this.options.allowedOrigins.includes(origin)) throw new Error(`Origen no permitido: ${origin}`);
            await this.page.goto(url);
          }),
      }),
      betaZodTool({
        name: 'finish',
        description: 'Termina la tarea indicando si se cumplió el objetivo',
        inputSchema: z.object({ success: z.boolean(), summary: z.string() }),
        run: async ({ success, summary }) => {
          state.outcome = { success, summary };
          steps.push({ tool: 'finish', input: { success }, ok: true, detail: summary });
          return 'Tarea terminada.';
        },
      }),
    ];

    await this.claude.runTools(
      tools,
      `Objetivo: ${goal}\n\nEstado inicial de la página:\n${await this.snapshot()}`,
      {
        system:
          'Controlas un navegador. Usa solo las referencias del snapshot más reciente. ' +
          'Cuando cumplas el objetivo, o si no puedes cumplirlo, llama a la herramienta finish.',
        maxIterations: this.options.maxSteps ?? 15,
        maxTokens: 4000,
      },
    );

    return state.outcome === null
      ? { finished: false, success: false, summary: 'El agente terminó sin llamar a finish', steps }
      : { finished: true, success: state.outcome.success, summary: state.outcome.summary, steps };
  }

  private async snapshot(): Promise<string> {
    return this.page.ariaSnapshot({ mode: 'ai' });
  }
}
```

Para probarlo sin la API, el "modelo" simulado es un guion que **lee el snapshot de la petición** y elige la referencia correcta, igual que haría Claude. Primero, una utilidad que busca una referencia en el último snapshot de la conversación:

```ts
// core/ai/testing/aria-refs.ts
import type { RecordedRequest } from './fake-anthropic.ts';

// Busca la referencia de un elemento en el último snapshot que viaja en la conversación.
export function refFor(request: RecordedRequest, element: RegExp): string {
  const conversation = JSON.stringify(request.messages);
  const matches = [...conversation.matchAll(new RegExp(`${element.source} \\[ref=(e\\d+)\\]`, 'g'))];
  const ref = matches.at(-1)?.[1];
  if (ref === undefined) throw new Error(`El snapshot no contiene ${element}`);
  return ref;
}
```

Y la prueba:

```ts
// tests/modulo-19/page-agent.spec.ts
import { test, expect } from '@playwright/test';
import { ClaudeClient } from '../../core/ai/ClaudeClient.ts';
import { createFakeAnthropic, reply } from '../../core/ai/testing/fake-anthropic.ts';
import { refFor } from '../../core/ai/testing/aria-refs.ts';
import { PageAgent } from '../../core/ai/PageAgent.ts';

test('el agente inicia sesión en saucedemo a partir del árbol de accesibilidad', async ({ page }) => {
  const fake = createFakeAnthropic((request, index) => {
    switch (index) {
      case 0:
        return reply.toolUse({ name: 'fill', input: { ref: refFor(request, /textbox \\"Username\\"/), text: 'standard_user' } });
      case 1:
        return reply.toolUse({ name: 'fill', input: { ref: refFor(request, /textbox \\"Password\\"/), text: 'secret_sauce' } });
      case 2:
        return reply.toolUse({ name: 'click', input: { ref: refFor(request, /button \\"Login\\"/) } });
      case 3:
        return reply.toolUse({ name: 'finish', input: { success: true, summary: 'Sesión iniciada; se ve el catálogo' } });
      default:
        return reply.text('Listo.');
    }
  });
  const claude = new ClaudeClient({ config: { model: 'claude-opus-5-5' }, client: fake.client });
  const agent = new PageAgent(page, claude, { allowedOrigins: ['https://www.saucedemo.com'] });

  await page.goto('https://www.saucedemo.com');
  const result = await agent.run('Inicia sesión con standard_user / secret_sauce');

  expect(result).toMatchObject({ finished: true, success: true });
  expect(result.steps.map((s) => `${s.tool}:${s.ok}`)).toEqual(['fill:true', 'fill:true', 'click:true', 'finish:true']);
  // Lo que el agente "cree" no basta: la aserción determinista confirma el estado real.
  await expect(page.getByText('Products')).toBeVisible();
});
```

```bash
npx playwright test tests/modulo-19/page-agent.spec.ts --project=chromium --reporter=line
```

```bash
Running 1 test using 1 worker
  1 passed (2.7s)
```

> **Nota:** `refFor` busca `textbox \"Username\"` con las comillas escapadas, porque el snapshot viaja dentro de la conversación serializada como JSON. El modelo real recibe el mismo texto.

> **Caso de uso para SDET:** Un `PageAgent` es útil para tareas de **preparación** difíciles de guionizar (recorrer un asistente de configuración cambiante para dejar datos listos) o para pruebas exploratorias nocturnas. Nunca reemplaza las aserciones: el resultado del agente es una afirmación del modelo, y la prueba la confirma con `expect`.

### Ejercicios del módulo 19

#### Ejercicio 1 (básico): un servidor MCP para el equipo

Configura `@playwright/mcp` para todo tu equipo con estas condiciones: sin ventana, perfil aislado, capturas en `test-results/mcp`, viewport de 1280×720 y el atributo de test id `data-test` (el que usa saucedemo.com).

**Criterios de verificación:** existe `.mcp.json` en la raíz con esos argumentos; `claude mcp get playwright` muestra el servidor; en una sesión, `/mcp` lo muestra conectado.

<details>
<summary>Solución</summary>

```bash
claude mcp add --scope project playwright -- npx @playwright/mcp@latest \
  --headless --isolated --output-dir test-results/mcp \
  --viewport-size 1280x720 --test-id-attribute data-test
```

Resultado en `.mcp.json`:

```json
{
  "mcpServers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": [
        "@playwright/mcp@latest",
        "--headless",
        "--isolated",
        "--output-dir",
        "test-results/mcp",
        "--viewport-size",
        "1280x720",
        "--test-id-attribute",
        "data-test"
      ],
      "env": {}
    }
  }
}
```

`--scope project` es lo que hace que la configuración llegue al equipo: queda en un archivo del repositorio y no en tu configuración privada.

</details>

#### Ejercicio 2 (intermedio): del plan a la prueba con los agentes de Playwright

Inicializa los agentes con `npx playwright init-agents --loop=claude`. Edita `tests/seed.spec.ts` para que inicie sesión en saucedemo.com con `standard_user`. Pide al planificador un plan del flujo de ordenar productos por precio, elimina del plan los escenarios que no te interesen y pide al generador las pruebas de los que queden.

**Criterios de verificación:**

- `specs/` contiene un plan en Markdown con escenarios numerados, pasos y resultados esperados.
- Cada prueba generada empieza con los comentarios `// spec:` y `// seed:`.
- Las pruebas pasan con `npx playwright test --project=chromium`.
- No contienen `waitForTimeout`.

<details>
<summary>Solución</summary>

La semilla deja la sesión iniciada para todos los escenarios:

```ts
// tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Test group', () => {
  test('seed', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Products')).toBeVisible();
  });
});
```

Peticiones en `claude`:

```text
> Usa el agente playwright-test-planner para planear las pruebas del ordenamiento de productos
  (precio de menor a mayor y de mayor a menor) en https://www.saucedemo.com/inventory.html.
> Usa el agente playwright-test-generator para generar las pruebas de todos los escenarios de specs/<plan>.md.
```

Una prueba generada válida comprueba el orden con datos de la página, no con valores fijos:

```ts
// tests/ordenar-productos/precio-menor-a-mayor.spec.ts
// spec: specs/ordenamiento.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Ordenamiento de productos', () => {
  test('Precio de menor a mayor', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    // 1. Seleccionar "Price (low to high)" en el menú de orden
    await page.getByRole('combobox').selectOption('lohi');

    // 2. Los precios aparecen en orden ascendente
    const prices = (await page.getByText(/^\$\d+\.\d{2}$/).allTextContents()).map((p) => Number(p.slice(1)));
    expect(prices).toEqual(prices.toSorted((a, b) => a - b));
  });
});
```

El nombre exacto del archivo del plan y de las pruebas depende de lo que escriban los agentes; los criterios de verificación son los mismos.

</details>

#### Ejercicio 3 (intermedio): una herramienta `select` para el PageAgent

Agrega a `PageAgent` una herramienta `select` que elija una opción de un `combobox` por su referencia y su etiqueta visible. Pruébala con un modelo simulado contra https://the-internet.herokuapp.com/dropdown: el agente debe elegir "Option 2".

**Criterios de verificación:** la prueba pasa; `await expect(page.locator('#dropdown')).toHaveValue('2')` se cumple; el registro de pasos contiene `select:true`.

<details>
<summary>Solución</summary>

Se extiende la clase para no modificar la original:

```ts
// core/ai/PageAgentWithSelect.ts
import { betaZodTool } from '@anthropic-ai/sdk/helpers/beta/zod';
import type { Page } from '@playwright/test';
import { z } from 'zod';
import type { ClaudeClient } from './ClaudeClient.ts';

export async function selectAgent(page: Page, claude: Pick<ClaudeClient, 'runTools'>, goal: string) {
  const steps: string[] = [];
  const snapshot = () => page.ariaSnapshot({ mode: 'ai' });

  const select = betaZodTool({
    name: 'select',
    description: 'Elige una opción visible de un combobox por su referencia',
    inputSchema: z.object({ ref: z.string().regex(/^e\d+$/), label: z.string() }),
    run: async ({ ref, label }) => {
      await page.getByRef(ref).selectOption({ label });
      steps.push('select:true');
      return snapshot();
    },
  });
  const finish = betaZodTool({
    name: 'finish',
    description: 'Termina la tarea',
    inputSchema: z.object({ success: z.boolean() }),
    run: async ({ success }) => {
      steps.push(`finish:${success}`);
      return 'ok';
    },
  });

  await claude.runTools([select, finish], `Objetivo: ${goal}\n\n${await snapshot()}`, { maxIterations: 5 });
  return steps;
}
```

```ts
// tests/modulo-19/ejercicio-3.spec.ts
import { test, expect } from '@playwright/test';
import { ClaudeClient } from '../../core/ai/ClaudeClient.ts';
import { createFakeAnthropic, reply } from '../../core/ai/testing/fake-anthropic.ts';
import { selectAgent } from '../../core/ai/PageAgentWithSelect.ts';
import { refFor } from '../../core/ai/testing/aria-refs.ts';

test('el agente elige una opción del dropdown', async ({ page }) => {
  const fake = createFakeAnthropic((request, index) =>
    index === 0
      ? reply.toolUse({ name: 'select', input: { ref: refFor(request, /combobox/), label: 'Option 2' } })
      : index === 1
        ? reply.toolUse({ name: 'finish', input: { success: true } })
        : reply.text('Listo.'),
  );
  const claude = new ClaudeClient({ config: { model: 'claude-opus-5-5' }, client: fake.client });

  await page.goto('https://the-internet.herokuapp.com/dropdown');
  const steps = await selectAgent(page, claude, 'Elige Option 2');

  expect(steps).toEqual(['select:true', 'finish:true']);
  await expect(page.locator('#dropdown')).toHaveValue('2');
});
```

`refFor` es la utilidad de la sección 19.7. Vive en `core/ai/testing/` y no en un archivo `.spec.ts`, porque Playwright no permite que un archivo de pruebas importe otro.

</details>

#### Ejercicio 4 (reto): el agente no puede salir del sitio

Demuestra con una prueba que la lista de orígenes permitidos del `PageAgent` funciona: el modelo simulado intenta navegar a `https://example.com`, recibe el error, y después termina con `success: false`. La página debe seguir en saucedemo.com.

**Criterios de verificación:** el paso `navigate` queda registrado con `ok: false` y el detalle `Origen no permitido: https://example.com`; la URL de la página no cambió; el resultado tiene `success: false`.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-19/ejercicio-4.spec.ts
import { test, expect } from '@playwright/test';
import { ClaudeClient } from '../../core/ai/ClaudeClient.ts';
import { createFakeAnthropic, reply } from '../../core/ai/testing/fake-anthropic.ts';
import { PageAgent } from '../../core/ai/PageAgent.ts';

test('la navegación fuera de los orígenes permitidos se bloquea', async ({ page }) => {
  const fake = createFakeAnthropic([
    reply.toolUse({ name: 'navigate', input: { url: 'https://example.com/' } }),
    reply.toolUse({ name: 'finish', input: { success: false, summary: 'No tengo permiso para salir del sitio' } }),
    reply.text('Fin.'),
  ]);
  const claude = new ClaudeClient({ config: { model: 'claude-opus-5-5' }, client: fake.client });
  const agent = new PageAgent(page, claude, { allowedOrigins: ['https://www.saucedemo.com'] });

  await page.goto('https://www.saucedemo.com/');
  const result = await agent.run('Abre example.com');

  expect(result.steps[0]).toMatchObject({ tool: 'navigate', ok: false, detail: 'Origen no permitido: https://example.com' });
  expect(result).toMatchObject({ finished: true, success: false });
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  // El modelo recibió el error dentro del resultado de la herramienta.
  expect(JSON.stringify(fake.requests[1]?.messages.at(-1))).toContain('ERROR: Origen no permitido');
});
```

La protección vive en el código de la herramienta, no en el prompt: aunque el modelo "decida" salir del sitio, la acción nunca llega al navegador. Ese es el principio de todo el módulo: la IA propone, el código determinista decide.

</details>

# Parte VII: Proyecto maestro paso a paso y certificación

Un framework corporativo completo, de la primera carpeta al pipeline de CI, y los retos de certificación de nivel Staff con sus rúbricas de evaluación.

---

## Módulo 20: Arquitectura de framework de un proyecto corporativo (proyecto maestro paso a paso)

Este módulo une todo lo que aprendiste en un solo proyecto real: un framework de automatización de nivel corporativo construido desde una carpeta vacía hasta un pipeline de GitHub Actions con sharding. No es un ejemplo de juguete: cada archivo que verás aquí se ejecutó contra un sistema público y cada salida que se muestra es real.

> **Nota:** Versiones verificadas: Node.js 26.13.1, TypeScript 7.0.2, @playwright/test 1.65.1, @cucumber/cucumber 13.3.0, allure-playwright 3.15.0, allure 3.33.0, @anthropic-ai/sdk 1.14.0, zod 4.6.7, winston 3.19.0, @faker-js/faker 10.6.0, Claude Code 2.1.119.

### 20.1 El sistema bajo prueba y las decisiones de arquitectura

#### El sistema: Restful-Booker Platform

**Concepto.** Un framework de pruebas necesita una aplicación con interfaz **y** API que compartan los mismos datos; solo así puedes hacer pruebas híbridas (preparar datos por API y validarlos en la UI). Usaremos **Restful-Booker Platform** (https://automationintesting.online), una aplicación pública creada por Mark Winteringham para practicar automatización: el sitio de un B&B ("Shady Meadows") con una web pública, un panel de administración y una API REST.

| Pieza | Dónde | Qué usaremos |
|---|---|---|
| Panel de administración | `/admin` (usuario `admin`, contraseña `password`, publicadas por el propio sitio) | Login, alta de habitaciones con selects y checkboxes, tabla de habitaciones, bandeja de mensajes |
| Web pública | `/` y `/reservation/{id}` | Date picker de React, formulario de contacto, página de reserva con desglose de precios |
| API | `/api/auth/login`, `/api/room`, `/api/message` | Autenticación por cookie `token`, CRUD de habitaciones, mensajes |

**Bajo el capó: lo que descubrimos al explorarla (y que condiciona el diseño).** Antes de escribir una sola línea del framework, exploramos la aplicación con scripts de Playwright y con peticiones de API. Tres hallazgos cambiaron la arquitectura:

1. **Es un entorno compartido y se reinicia.** Todos los usuarios del mundo ven los mismos datos, y el sitio restablece su contenido periódicamente. En una de nuestras ejecuciones, una habitación sembrada desapareció a mitad de la suite (`HTTP 404` al intentar borrarla). Consecuencias: datos **únicos** con prefijo `QA-`, limpieza obligatoria, borrados tolerantes a `404` y `retries` en CI.
2. **El login de la API devuelve el token en una cookie**, con el cuerpo vacío: `set-cookie: token=...`. Un `APIRequestContext` de Playwright guarda esa cookie y la reenvía sola en las siguientes peticiones.
3. **La portada está cacheada.** La lista de habitaciones de la web pública se sirve con `x-nextjs-cache: HIT` y `x-nextjs-stale-time: 300`: una habitación recién creada puede tardar minutos en aparecer. Nuestro primer E2E híbrido falló por eso. La página `/reservation/{id}` en cambio consulta `/ui-api/room/{id}` en vivo, así que la validación pública se hace ahí.

> **Caso de uso para SDET:** Estos tres hallazgos son exactamente los que separan un framework que funciona en la demo de uno que funciona en CI todos los días. Explora el sistema (pestaña Network, cabeceras de caché, cookies) **antes** de diseñar; diseña para un entorno compartido aunque hoy sea tuyo.

#### Las capas del framework

```text
                ┌──────────────────────────────────────────────┐
  tests/        │  api/   ui/   e2e/   ai/   setup/            │  ← qué se prueba
  features/     │  Gherkin + steps (Cucumber)                  │
                └───────────────┬──────────────────────────────┘
                                │ usan
                ┌───────────────▼──────────────────────────────┐
  fixtures/     │  test.extend: api (worker), log (auto),      │  ← cómo se prepara
                │  seededRoom (execute-around), páginas        │
                └───────┬───────────────────────┬──────────────┘
                        │                       │
          ┌─────────────▼──────────┐   ┌────────▼──────────────┐
  pages/  │ Page Objects +         │   │ data/ factorías faker │
          │ componentes            │   │ + lectura del seed    │
          └─────────────┬──────────┘   └────────┬──────────────┘
                        │                       │
                ┌───────▼───────────────────────▼──────────────┐
  core/         │ config (Zod) · logger (Winston) · api (tipada)│  ← agnóstico
                │ ai (ClaudeClient + triage) · reporting        │
                └──────────────────────────────────────────────┘
```

**La regla de dependencias:** las flechas solo bajan. `core/` no importa nada de `pages/`, `tests/` ni `features/`, por eso es **agnóstico**: podrías llevarlo a otro proyecto sin cambiar una línea. Los tests nunca construyen URLs ni leen variables de entorno directamente: piden lo que necesitan a las fixtures.

| Requisito | Dónde vive |
|---|---|
| 1. Infraestructura base agnóstica | `core/config`, `core/logger`, `core/api` |
| 2. Autenticación global y seeding por API | `tests/setup/*.setup.ts`, `tests/setup/seed.teardown.ts` |
| 3. UI con POM tipado sobre componentes complejos | `pages/`, `pages/components/`, `tests/ui/` |
| 4. E2E híbrido (API → UI → API) | `fixtures/test.ts` (`seededRoom`), `tests/e2e/` |
| 5. BDD con Cucumber sobre los mismos Page Objects | `features/` |
| 6. Allure y métricas | `allure-playwright`, `core/reporting/MetricsReporter.ts` |
| 7. Claude Code y Playwright MCP | `CLAUDE.md`, `.mcp.json`, `.claude/agents/`, `core/ai/`, `scripts/triage.ts` |
| 8. CI/CD con sharding (3) y publicación | `.github/workflows/e2e.yml` |

### 20.2 Paso 1: inicializar el proyecto

```bash
mkdir shady-meadows-qa && cd shady-meadows-qa
git init
npm init -y
npm pkg set type=module
npm install -D @playwright/test@1.65.1 typescript@7.0.2 @types/node@26.6.11 tsx@4.23.15 \
  zod@4.6.7 dotenv@18.0.10 winston@3.19.0 @faker-js/faker@10.6.0 \
  @cucumber/cucumber@13.3.0 allure-playwright@3.15.0 allure-js-commons@3.15.0 allure@3.33.0 \
  @anthropic-ai/sdk@1.14.0 @playwright/mcp@0.0.86
npx playwright install --with-deps chromium
mkdir -p core/{config,logger,api,ai,reporting} pages/{admin,home,components} data/factories \
  fixtures tests/{setup,api,ui,e2e,ai} features/{steps,support} scripts .github/workflows
```

> **Nota:** Fijamos versiones exactas (sin `^`) en un framework corporativo: una actualización menor de Playwright o de Cucumber no debe cambiar el comportamiento de la suite sin que nadie lo decida. Las actualizaciones se hacen con un PR dedicado.

El `package.json` resultante, con los scripts de cada capa:

```json
{
  "name": "shady-meadows-qa",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "typecheck": "tsc",
    "test": "playwright test",
    "test:setup": "playwright test --project=setup",
    "test:api": "playwright test --project=api",
    "test:ui": "playwright test --project=ui",
    "test:unit": "playwright test --project=unit",
    "test:bdd": "node --import tsx ./node_modules/@cucumber/cucumber/bin/cucumber.js",
    "report:html": "playwright show-report",
    "report:allure": "allure generate allure-results --output allure-report",
    "triage": "tsx scripts/triage.ts"
  },
  "devDependencies": {
    "@anthropic-ai/sdk": "1.14.0",
    "@cucumber/cucumber": "13.3.0",
    "@faker-js/faker": "10.6.0",
    "@playwright/mcp": "0.0.86",
    "@playwright/test": "1.65.1",
    "@types/node": "26.6.11",
    "allure": "3.33.0",
    "allure-js-commons": "3.15.0",
    "allure-playwright": "3.15.0",
    "dotenv": "18.0.10",
    "tsx": "4.23.15",
    "typescript": "7.0.2",
    "winston": "3.19.0",
    "zod": "4.6.7"
  }
}
```

`tsconfig.json` (el mismo del manual de TypeScript, con todas las carpetas del framework en `include`):

```json
{
  "compilerOptions": {
    "target": "ES2023",
    "lib": ["ES2023", "DOM"],
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noImplicitAny": true,
    "types": ["node"],
    "noEmit": true,
    "allowImportingTsExtensions": true,
    "skipLibCheck": true
  },
  "include": ["core/**/*", "pages/**/*", "data/**/*", "fixtures/**/*", "tests/**/*", "features/**/*", "scripts/**/*", "playwright.config.ts"]
}
```

`.env.example` (se versiona; el `.env` real nunca) y `.gitignore`:

```ini
# .env.example (se versiona; el .env real no)
BASE_URL=https://automationintesting.online
ADMIN_USER=admin
ADMIN_PASSWORD=password
LOG_LEVEL=info
# ANTHROPIC_API_KEY=  (solo para el triage con Claude)
```

```text
node_modules/
.env
.auth/
test-results/
playwright-report/
blob-report/
all-blob-reports/
allure-results/
allure-report/
reports/
logs/
metrics/
```

Al terminar el módulo, el proyecto tiene esta forma:

```text
shady-meadows-qa/
├── .claude/agents/          # Playwright Test Agents (planner, generator, healer)
├── .github/workflows/e2e.yml
├── .mcp.json                # servidores MCP del proyecto para Claude Code
├── CLAUDE.md                # contexto y reglas del proyecto para Claude Code
├── core/
│   ├── ai/ClaudeClient.ts   # cliente tipado de Anthropic (structured outputs + Zod)
│   ├── ai/triage.ts         # lógica de triage de fallos
│   ├── api/ApiClient.ts     # HTTP genérico + validación de contratos
│   ├── api/BookerApi.ts     # fachada de dominio (habitaciones, mensajes)
│   ├── api/schemas.ts       # contratos Zod
│   ├── config/env.ts        # entorno validado con Zod
│   ├── config/paths.ts      # rutas compartidas
│   ├── logger/logger.ts     # Winston con correlación por test y worker
│   └── reporting/MetricsReporter.ts
├── cucumber.js
├── data/factories/roomFactory.ts
├── data/seed.ts
├── features/
│   ├── admin-rooms.feature
│   ├── steps/rooms.steps.ts
│   └── support/{world.ts,hooks.ts}
├── fixtures/test.ts
├── pages/
│   ├── BasePage.ts
│   ├── admin/{AdminLoginPage.ts,RoomsPage.ts}
│   ├── components/{RoomForm.ts,RoomList.ts}
│   └── home/{HomePage.ts,ReservationPage.ts}
├── playwright.config.ts
├── scripts/triage.ts
├── specs/README.md          # planes de prueba de los agentes
└── tests/
    ├── ai/{claude-client.spec.ts,triage.spec.ts}
    ├── api/rooms.api.spec.ts
    ├── e2e/room-lifecycle.spec.ts
    ├── seed.spec.ts
    ├── setup/{auth.setup.ts,seed.setup.ts,seed.teardown.ts}
    └── ui/{admin-rooms.spec.ts,home.spec.ts}
```

### 20.3 Paso 2: el núcleo agnóstico (core/)

#### Configuración validada con Zod

**Concepto.** La configuración es la primera fuente de fallos "misteriosos": una URL mal escrita en un secreto de CI produce 200 tests rojos con errores de red. Validarla al arrancar convierte ese caos en **un** mensaje claro.

**Bajo el capó.** Playwright importa `playwright.config.ts` en el proceso principal **y** en cada worker; `env.ts` se evalúa en todos ellos. Por eso `dotenv` va con `quiet: true` (si no, imprime un aviso por cada worker) y la validación es síncrona: si falla, el runner se detiene antes de lanzar un solo navegador.

```ts
// core/config/env.ts
import { config } from 'dotenv';
import { z } from 'zod';

// Carga .env si existe; quiet evita el mensaje informativo de dotenv en cada worker.
config({ quiet: true });

const EnvSchema = z.object({
  BASE_URL: z.url().default('https://automationintesting.online'),
  ADMIN_USER: z.string().min(1).default('admin'),
  ADMIN_PASSWORD: z.string().min(1).default('password'),
  LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug']).default('info'),
  // GitHub Actions define CI=true; z.stringbool convierte "true"/"1"/"yes" en boolean.
  CI: z.stringbool().default(false),
});

export type Env = z.infer<typeof EnvSchema>;

export function loadEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const result = EnvSchema.safeParse(source);
  if (!result.success) {
    // Falla rápido y con un mensaje legible: mejor que un test que falla 3 minutos después.
    throw new Error(`Configuración de entorno inválida:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

export const env: Env = loadEnv();
```

```ts
// core/config/paths.ts
// Rutas compartidas entre setup, tests, BDD y CI (una sola fuente de verdad).
export const ADMIN_STATE = '.auth/admin.json';
export const SEED_FILE = '.auth/seed-room.json';
export const RESULTS_JSON = 'test-results/results.json';
export const METRICS_FILE = 'metrics/metrics.json';
```

`z.stringbool()` (Zod 4) convierte `"true"`, `"1"` o `"yes"` en `true`; `z.prettifyError` produce un mensaje legible con la ruta de cada campo inválido.

#### Logger estructurado con Winston

```ts
// core/logger/logger.ts
import winston from 'winston';
import { env } from '../config/env.ts';

const { combine, timestamp, json, colorize, printf } = winston.format;

const humanReadable = printf(({ level, message, timestamp: time, ...meta }) => {
  const context = Object.keys(meta).length > 0 ? ` ${JSON.stringify(meta)}` : '';
  return `${String(time)} ${level} ${String(message)}${context}`;
});

export const logger = winston.createLogger({
  level: env.LOG_LEVEL,
  defaultMeta: { service: 'shady-meadows-qa' },
  format: combine(timestamp(), json()),
  transports: [
    // Archivo JSON completo: es lo que se adjunta al reporte y lo que lee el triage.
    new winston.transports.File({ filename: 'logs/test-run.log' }),
    // Consola: solo advertencias y errores, para no ensuciar la salida del runner.
    new winston.transports.Console({
      level: 'warn',
      format: env.CI ? combine(timestamp(), json()) : combine(colorize(), timestamp(), humanReadable),
    }),
  ],
});

export type Logger = winston.Logger;

export interface TestContext {
  testId: string;
  title: string;
  workerIndex: number;
  retry: number;
}

// Logger hijo: cada línea lleva el test y el worker, así puedes filtrar un test en paralelo.
export function createTestLogger(context: TestContext): Logger {
  return logger.child(context);
}
```

Cada test recibe un logger **hijo** (`logger.child`) con su `testId`, título, worker y número de reintento: con 4 workers en paralelo, puedes filtrar `logs/test-run.log` por `testId` y reconstruir la historia de un solo test.

#### Contratos con Zod

```ts
// core/api/schemas.ts
import { z } from 'zod';

export const ROOM_TYPES = ['Single', 'Twin', 'Double', 'Family', 'Suite'] as const;
export const ROOM_FEATURES = ['WiFi', 'TV', 'Radio', 'Refreshments', 'Safe', 'Views'] as const;

export const RoomTypeSchema = z.enum(ROOM_TYPES);
export const RoomFeatureSchema = z.enum(ROOM_FEATURES);

// Contrato estricto de UNA habitación: lo usamos para las habitaciones que crea el framework.
export const RoomSchema = z.strictObject({
  roomid: z.number().int().positive(),
  roomName: z.string().min(1),
  type: RoomTypeSchema,
  accessible: z.boolean(),
  roomPrice: z.number().int().nonnegative(),
  features: z.array(RoomFeatureSchema),
  image: z.string(),
  description: z.string(),
});

export const NewRoomSchema = RoomSchema.omit({ roomid: true });

// El listado es un entorno COMPARTIDO: otros usuarios crean datos raros.
// Validamos solo lo que necesitamos para encontrar nuestras habitaciones.
export const RoomListSchema = z.object({
  rooms: z.array(z.looseObject({ roomid: z.number(), roomName: z.string() })),
});

export const NewMessageSchema = z.object({
  name: z.string().min(1),
  email: z.email(),
  phone: z.string().min(11).max(21),
  subject: z.string().min(5).max(100),
  description: z.string().min(20).max(2000),
});

export const MessageSummarySchema = z.object({
  id: z.number().int().positive(),
  name: z.string(),
  subject: z.string(),
  read: z.boolean(),
});

export const MessageListSchema = z.object({ messages: z.array(MessageSummarySchema) });

export type Room = z.infer<typeof RoomSchema>;
export type NewRoom = z.infer<typeof NewRoomSchema>;
export type RoomType = z.infer<typeof RoomTypeSchema>;
export type RoomFeature = z.infer<typeof RoomFeatureSchema>;
export type NewMessage = z.infer<typeof NewMessageSchema>;
export type MessageSummary = z.infer<typeof MessageSummarySchema>;
```

**Bajo el capó: estricto donde controlas, laxo donde compartes.** `RoomSchema` es un `strictObject`: si la API añade un campo o cambia un tipo, el test de contrato falla, que es justo lo que quieres. Pero el **listado** de habitaciones contiene datos de otros usuarios del entorno compartido; validarlo con el contrato estricto haría fallar tu suite por culpa de otra persona. Por eso `RoomListSchema` usa `looseObject` y solo exige lo necesario para encontrar tus datos.

#### Cliente HTTP genérico y fachada de dominio

```ts
// core/api/ApiClient.ts
import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { z } from 'zod';
import type { Logger } from '../logger/logger.ts';

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly url: string,
    readonly body: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

// Cliente genérico: no sabe nada de habitaciones ni mensajes (capa core agnóstica).
export class ApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly log: Logger,
  ) {}

  async send<S extends z.ZodType>(
    method: HttpMethod,
    path: string,
    options: { schema: S; data?: unknown; expectedStatus?: number },
  ): Promise<z.infer<S>> {
    const response = await this.raw(method, path, options.data);
    await this.expectStatus(response, options.expectedStatus ?? 200);
    const json: unknown = await response.json();
    const parsed = options.schema.safeParse(json);
    if (!parsed.success) {
      throw new ApiError(`Contrato roto en ${method} ${path}: ${parsed.error.message}`, response.status(), response.url(), JSON.stringify(json));
    }
    return parsed.data;
  }

  async sendWithoutBody(method: HttpMethod, path: string, expectedStatus: number): Promise<void> {
    const response = await this.raw(method, path);
    await this.expectStatus(response, expectedStatus);
  }

  private async raw(method: HttpMethod, path: string, data?: unknown): Promise<APIResponse> {
    const started = Date.now();
    const response = await this.request.fetch(path, { method, data });
    this.log.debug('api', { method, path, status: response.status(), ms: Date.now() - started });
    return response;
  }

  private async expectStatus(response: APIResponse, expected: number): Promise<void> {
    if (response.status() !== expected) {
      const body = await response.text();
      throw new ApiError(`Se esperaba HTTP ${expected} y llegó ${response.status()}`, response.status(), response.url(), body);
    }
  }
}
```

```ts
// core/api/BookerApi.ts
import type { APIRequestContext } from '@playwright/test';
import { z } from 'zod';
import type { Logger } from '../logger/logger.ts';
import { ApiClient, ApiError } from './ApiClient.ts';
import {
  MessageListSchema,
  NewRoomSchema,
  RoomListSchema,
  RoomSchema,
  type MessageSummary,
  type NewMessage,
  type NewRoom,
  type Room,
} from './schemas.ts';

const AnySchema = z.unknown();

// Fachada de dominio: los tests hablan de "habitaciones", no de URLs ni status codes.
export class BookerApi {
  private readonly client: ApiClient;

  constructor(
    private readonly request: APIRequestContext,
    log: Logger,
  ) {
    this.client = new ApiClient(request, log);
  }

  // El login devuelve el token en una cookie; el APIRequestContext la guarda y la reenvía sola.
  async login(username: string, password: string): Promise<void> {
    const response = await this.request.post('/api/auth/login', { data: { username, password } });
    if (response.status() !== 200) {
      throw new Error(`Login de API rechazado: HTTP ${response.status()}`);
    }
  }

  async createRoom(room: NewRoom): Promise<Room> {
    const body = NewRoomSchema.parse(room);
    return this.client.send('POST', '/api/room', { schema: RoomSchema, data: body, expectedStatus: 201 });
  }

  async getRoom(roomId: number): Promise<Room> {
    return this.client.send('GET', `/api/room/${roomId}`, { schema: RoomSchema });
  }

  async findRoomIdByName(roomName: string): Promise<number | undefined> {
    const list = await this.client.send('GET', '/api/room', { schema: RoomListSchema });
    return list.rooms.find((room) => room.roomName === roomName)?.roomid;
  }

  // ignoreMissing: en un entorno compartido otra persona (o un reset) pudo borrarla antes.
  async deleteRoom(roomId: number, options: { ignoreMissing?: boolean } = {}): Promise<void> {
    try {
      await this.client.sendWithoutBody('DELETE', `/api/room/${roomId}`, 202);
    } catch (error) {
      if (options.ignoreMissing === true && error instanceof ApiError && error.status === 404) return;
      throw error;
    }
  }

  async sendMessage(message: NewMessage): Promise<void> {
    await this.client.send('POST', '/api/message', { schema: AnySchema, data: message, expectedStatus: 201 });
  }

  async findMessageBySubject(subject: string): Promise<MessageSummary | undefined> {
    const list = await this.client.send('GET', '/api/message', { schema: MessageListSchema });
    return list.messages.find((message) => message.subject === subject);
  }

  async deleteMessage(messageId: number): Promise<void> {
    await this.client.sendWithoutBody('DELETE', `/api/message/${messageId}`, 202);
  }
}
```

Tres detalles salieron de la exploración real de la API y están codificados en la fachada:

| Operación | Status real | Nota |
|---|---|---|
| `POST /api/auth/login` | 200, cuerpo vacío | El token llega en `set-cookie`; el `APIRequestContext` lo reenvía solo |
| `POST /api/room` | 201 | Devuelve la habitación creada con su `roomid` |
| `DELETE /api/room/{id}` | 202 | 404 si ya no existe (otro usuario o un reinicio del entorno) |
| `POST /api/message` | 201 | |
| `DELETE /api/message/{id}` | 202 | |
| `POST /api/room` sin token | 403 | Lo usamos como test negativo |

### 20.4 Paso 3: autenticación global y seeding de datos por API

**Concepto.** Hacer login por la UI en cada test es lento y frágil. El patrón corporativo es autenticarse **una vez**, guardar el estado del navegador (`storageState`: cookies y `localStorage`) y reutilizarlo en todos los tests. Lo mismo con los datos "de catálogo" que muchos tests leen pero nadie modifica: se siembran una vez por API y se borran al final.

**Bajo el capó: proyectos de setup y teardown.** En `playwright.config.ts` (paso 5), el proyecto `setup` ejecuta los archivos `*.setup.ts`, y los proyectos `api` y `ui` lo declaran en `dependencies`: Playwright no arranca sus tests hasta que el setup termina bien. El setup declara `teardown: 'teardown'`, así que el proyecto `teardown` se ejecuta **después de todos** los proyectos que dependen del setup, pase lo que pase.

```ts
// tests/setup/auth.setup.ts
import { test as setup } from '@playwright/test';
import { env } from '../../core/config/env.ts';
import { ADMIN_STATE } from '../../core/config/paths.ts';
import { AdminLoginPage } from '../../pages/admin/AdminLoginPage.ts';

// Se ejecuta UNA vez antes de los proyectos que dependen de "setup".
setup('autenticar administrador por UI y guardar storageState', async ({ page }) => {
  const loginPage = new AdminLoginPage(page);
  await loginPage.open();
  await loginPage.login(env.ADMIN_USER, env.ADMIN_PASSWORD);
  // Guarda cookies (el token de la app) y localStorage para reutilizarlos en cada test.
  await page.context().storageState({ path: ADMIN_STATE });
});
```

```ts
// tests/setup/seed.setup.ts
import { mkdir, writeFile } from 'node:fs/promises';
import { test as setup } from '@playwright/test';
import { BookerApi } from '../../core/api/BookerApi.ts';
import { env } from '../../core/config/env.ts';
import { SEED_FILE } from '../../core/config/paths.ts';
import { logger } from '../../core/logger/logger.ts';
import { buildRoom } from '../../data/factories/roomFactory.ts';

// Seeding global: una habitación "de catálogo" compartida por la suite de solo lectura.
setup('sembrar la habitación de catálogo por API', async ({ request }) => {
  const api = new BookerApi(request, logger);
  await api.login(env.ADMIN_USER, env.ADMIN_PASSWORD);
  const room = await api.createRoom(buildRoom({ type: 'Suite', accessible: true, features: ['WiFi', 'Views'] }));
  await mkdir('.auth', { recursive: true });
  await writeFile(SEED_FILE, JSON.stringify(room, null, 2));
});
```

```ts
// tests/setup/seed.teardown.ts
import { readFile } from 'node:fs/promises';
import { test as teardown } from '@playwright/test';
import { BookerApi } from '../../core/api/BookerApi.ts';
import { RoomSchema } from '../../core/api/schemas.ts';
import { env } from '../../core/config/env.ts';
import { SEED_FILE } from '../../core/config/paths.ts';
import { logger } from '../../core/logger/logger.ts';

// Se ejecuta al final, después de TODOS los proyectos que dependen de "setup".
teardown('borrar la habitación de catálogo', async ({ request }) => {
  const seed = RoomSchema.parse(JSON.parse(await readFile(SEED_FILE, 'utf8')));
  const api = new BookerApi(request, logger);
  await api.login(env.ADMIN_USER, env.ADMIN_PASSWORD);
  await api.deleteRoom(seed.roomid, { ignoreMissing: true });
});
```

```ts
// data/seed.ts
import { readFileSync } from 'node:fs';
import { RoomSchema, type Room } from '../core/api/schemas.ts';
import { SEED_FILE } from '../core/config/paths.ts';

// Lee la habitación sembrada por el proyecto "setup" (validada, no "confiada").
export function readSeedRoom(): Room {
  return RoomSchema.parse(JSON.parse(readFileSync(SEED_FILE, 'utf8')));
}
```

Las factorías generan datos únicos para que los tests en paralelo no choquen:

```ts
// data/factories/roomFactory.ts
import { faker } from '@faker-js/faker';
import { ROOM_FEATURES, ROOM_TYPES, type NewMessage, type NewRoom } from '../../core/api/schemas.ts';

// Prefijo reconocible: si un test muere sin limpiar, sabes qué datos son del framework.
export const QA_PREFIX = 'QA';

export function uniqueRoomName(): string {
  return `${QA_PREFIX}-${faker.string.alphanumeric({ length: 6, casing: 'upper' })}`;
}

export function buildRoom(overrides: Partial<NewRoom> = {}): NewRoom {
  return {
    roomName: uniqueRoomName(),
    type: faker.helpers.arrayElement(ROOM_TYPES),
    accessible: faker.datatype.boolean(),
    roomPrice: faker.number.int({ min: 50, max: 500 }),
    features: faker.helpers.arrayElements(ROOM_FEATURES, { min: 1, max: 3 }),
    image: '/images/room1.jpg',
    description: `${QA_PREFIX} ${faker.lorem.sentence({ min: 6, max: 10 })}`,
    ...overrides,
  };
}

export function buildMessage(overrides: Partial<NewMessage> = {}): NewMessage {
  return {
    name: faker.person.fullName(),
    email: faker.internet.email().toLowerCase(),
    phone: `0${faker.string.numeric(10)}`,
    subject: `${QA_PREFIX} ${faker.string.alphanumeric({ length: 8, casing: 'upper' })} consulta`,
    description: faker.lorem.sentences(2),
    ...overrides,
  };
}
```

> **Nota:** `data/seed.ts` y los setups importan `SEED_FILE` desde `core/config/paths.ts`, no desde otro archivo de test. Playwright prohíbe que un módulo importe un archivo de test: si `data/seed.ts` importara `seed.setup.ts`, cada test que lo use registraría también el test de setup.

### 20.5 Paso 4: Page Objects tipados sobre componentes complejos

**Concepto.** Un Page Object representa una página; un **componente** representa una pieza reutilizable dentro de ella (un formulario, una tabla, un calendario). Separarlos evita Page Objects de 600 líneas y permite reutilizar el componente en varias páginas.

```ts
// pages/BasePage.ts
import type { Page } from '@playwright/test';

export abstract class BasePage {
  // Ruta relativa a baseURL; cada página concreta declara la suya.
  protected abstract readonly path: string;

  constructor(readonly page: Page) {}

  async open(): Promise<this> {
    await this.page.goto(this.path);
    await this.waitUntilReady();
    return this;
  }

  // Cada página define qué significa "lista para usarse" (un elemento ancla visible).
  protected abstract waitUntilReady(): Promise<void>;
}
```

```ts
// pages/admin/AdminLoginPage.ts
import { expect, type Locator } from '@playwright/test';
import { BasePage } from '../BasePage.ts';

export class AdminLoginPage extends BasePage {
  protected readonly path = '/admin';

  get username(): Locator {
    return this.page.getByLabel('Username');
  }

  get password(): Locator {
    return this.page.getByLabel('Password');
  }

  get submit(): Locator {
    return this.page.getByRole('button', { name: 'Login' });
  }

  protected async waitUntilReady(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: 'Login' })).toBeVisible();
  }

  async login(user: string, password: string): Promise<void> {
    await this.username.fill(user);
    await this.password.fill(password);
    await this.submit.click();
    // La app redirige al listado de habitaciones cuando el token es válido.
    await this.page.waitForURL('**/admin/rooms');
  }
}
```

#### Componente: el formulario de habitaciones

El formulario combina un input con `data-testid`, dos `<select>` nativos (`#type`, `#accessible`) y seis checkboxes con nombre accesible ("WiFi", "TV"...):

```ts
// pages/components/RoomForm.ts
import type { Locator, Page } from '@playwright/test';
import type { NewRoom, RoomFeature } from '../../core/api/schemas.ts';

export type RoomFormData = Pick<NewRoom, 'roomName' | 'type' | 'accessible' | 'roomPrice' | 'features'>;

// Componente: el formulario de alta de habitaciones (inputs, 2 selects nativos y 6 checkboxes).
export class RoomForm {
  readonly roomName: Locator;
  readonly type: Locator;
  readonly accessible: Locator;
  readonly price: Locator;
  readonly createButton: Locator;

  constructor(private readonly page: Page) {
    this.roomName = page.getByTestId('roomName');
    this.type = page.locator('#type');
    this.accessible = page.locator('#accessible');
    this.price = page.locator('#roomPrice');
    this.createButton = page.getByRole('button', { name: 'Create' });
  }

  feature(name: RoomFeature): Locator {
    return this.page.getByRole('checkbox', { name, exact: true });
  }

  async fill(room: RoomFormData): Promise<void> {
    await this.roomName.fill(room.roomName);
    // selectOption espera a que la opción exista y dispara change, como un usuario real.
    await this.type.selectOption(room.type);
    await this.accessible.selectOption(String(room.accessible));
    await this.price.fill(String(room.roomPrice));
    for (const feature of room.features) {
      await this.feature(feature).check();
    }
  }

  async submit(): Promise<void> {
    await this.createButton.click();
  }
}
```

#### Componente: la tabla de habitaciones

La tabla no es un `<table>`: son filas `div[data-testid="roomlisting"]` con párrafos. El componente la convierte en objetos tipados, así el test compara **datos**:

```ts
// pages/components/RoomList.ts
import type { Locator, Page } from '@playwright/test';

export interface RoomRow {
  roomName: string;
  type: string;
  accessible: boolean;
  roomPrice: number;
  features: string[];
}

// Componente: la tabla de habitaciones del panel de administración.
export class RoomList {
  readonly rows: Locator;

  constructor(private readonly page: Page) {
    this.rows = page.getByTestId('roomlisting');
  }

  rowFor(roomName: string): Locator {
    // has + texto exacto: evita que "QA-1" coincida también con "QA-10".
    return this.rows.filter({ has: this.page.getByText(roomName, { exact: true }) });
  }

  // Convierte una fila de la UI en un objeto tipado: el test compara datos, no HTML.
  async read(roomName: string): Promise<RoomRow> {
    const [name = '', type = '', accessible = '', price = '', details = ''] = await this.rowFor(roomName).locator('p').allInnerTexts();
    return {
      roomName: name,
      type,
      accessible: accessible === 'true',
      roomPrice: Number(price),
      features: details.split(',').map((feature) => feature.trim()).filter((feature) => feature.length > 0),
    };
  }

  async delete(roomName: string): Promise<void> {
    await this.rowFor(roomName).locator('.roomDelete').click();
  }
}
```

```ts
// pages/admin/RoomsPage.ts
import { expect } from '@playwright/test';
import { RoomForm, type RoomFormData } from '../components/RoomForm.ts';
import { RoomList } from '../components/RoomList.ts';
import { BasePage } from '../BasePage.ts';

export class RoomsPage extends BasePage {
  protected readonly path = '/admin/rooms';

  get form(): RoomForm {
    return new RoomForm(this.page);
  }

  get list(): RoomList {
    return new RoomList(this.page);
  }

  protected async waitUntilReady(): Promise<void> {
    // La lista se pinta tras una llamada a /api/room: esperamos la primera fila.
    await expect(this.list.rows.first()).toBeVisible();
  }

  // API fluida: devuelve la misma página para encadenar pasos de negocio.
  async createRoom(room: RoomFormData): Promise<this> {
    await this.form.fill(room);
    await this.form.submit();
    await expect(this.list.rowFor(room.roomName)).toBeVisible();
    return this;
  }
}
```

#### La web pública: date picker y formulario de contacto

**Bajo el capó del date picker.** Es `react-datepicker`: al hacer clic en el input se abre un `dialog` llamado "Choose Date", con un encabezado del mes ("November 2026"), botones "Previous Month"/"Next Month" y una celda por día con nombre accesible `Choose Friday, 4 December 2026`. Elegir el día por su nombre accesible es más robusto que contar celdas.

```ts
// pages/home/HomePage.ts
import { expect, type Locator } from '@playwright/test';
import type { NewMessage } from '../../core/api/schemas.ts';
import { BasePage } from '../BasePage.ts';

export class HomePage extends BasePage {
  protected readonly path = '/';

  get roomCards(): Locator {
    return this.page.locator('.room-card');
  }

  get checkIn(): Locator {
    return this.page.locator('.react-datepicker__input-container input').nth(0);
  }

  get checkOut(): Locator {
    return this.page.locator('.react-datepicker__input-container input').nth(1);
  }

  protected async waitUntilReady(): Promise<void> {
    await expect(this.roomCards.first()).toBeVisible();
  }

  // Date picker de React: abre el calendario y elige el día por su nombre accesible.
  async pickDate(input: Locator, date: Date): Promise<void> {
    await input.click();
    const calendar = this.page.getByRole('dialog', { name: 'Choose Date' });
    const target = date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const monthTitle = date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
    // Avanza mes a mes hasta que el encabezado del calendario coincida.
    for (let i = 0; i < 24 && (await calendar.getByRole('heading').innerText()) !== monthTitle; i++) {
      await calendar.getByRole('button', { name: 'Next Month' }).click();
    }
    // react-datepicker etiqueta cada día como "Choose Friday, 4 December 2026".
    await calendar.getByRole('gridcell', { name: `Choose ${target.replace(/^(\w+) /, '$1, ')}` }).click();
  }

  async sendMessage(message: NewMessage): Promise<void> {
    await this.page.getByTestId('ContactName').fill(message.name);
    await this.page.getByTestId('ContactEmail').fill(message.email);
    await this.page.getByTestId('ContactPhone').fill(message.phone);
    await this.page.getByTestId('ContactSubject').fill(message.subject);
    await this.page.getByTestId('ContactDescription').fill(message.description);
    await this.page.getByRole('button', { name: 'Submit' }).click();
  }

  contactConfirmation(name: string): Locator {
    return this.page.getByRole('heading', { name: `Thanks for getting in touch ${name}!` });
  }
}
```

#### La página de reserva (validación pública sin caché)

```ts
// pages/home/ReservationPage.ts
import { expect, type Locator, type Page } from '@playwright/test';

export interface ReservationSummary {
  title: string;
  description: string;
  pricePerNight: number;
  nights: number;
  roomTotal: number;
}

// Página de reserva de una habitación: lee el detalle en vivo (sin la caché de la portada).
export class ReservationPage {
  constructor(readonly page: Page) {}

  get title(): Locator {
    return this.page.getByRole('heading', { level: 1 });
  }

  async open(roomId: number, checkIn: string, checkOut: string): Promise<this> {
    await this.page.goto(`/reservation/${roomId}?checkin=${checkIn}&checkout=${checkOut}`);
    await expect(this.page.getByRole('heading', { name: 'Book This Room' })).toBeVisible();
    return this;
  }

  async read(): Promise<ReservationSummary> {
    const description = await this.page
      .getByRole('heading', { name: 'Room Description' })
      .locator('xpath=following-sibling::p[1]')
      .innerText();
    // Fila del desglose: <span>£222 x 3 nights</span><span>£666</span>
    const breakdownRow = this.page.getByText(/^£\d+ x \d+ nights$/).locator('xpath=..');
    const [label = '', total = ''] = await breakdownRow.locator('span').allInnerTexts();
    const [, price = '0', nights = '0'] = /£(\d+) x (\d+) nights/.exec(label) ?? [];
    return {
      title: await this.title.innerText(),
      description,
      pricePerNight: Number(price),
      nights: Number(nights),
      roomTotal: Number(total.replace(/[^\d]/g, '')),
    };
  }
}
```

El precio por noche se lee del desglose (`£222 x 3 nights` / `£666`) y no del texto "£222 per night": en el DOM, `£222` y `per night` son elementos distintos, así que `getByText(/£\d+ per night/)` **nunca** coincide. Nuestro primer intento se quedó esperando hasta el timeout del test por eso.

### 20.6 Paso 5: fixtures y configuración de Playwright

```ts
// fixtures/test.ts
import { test as base, expect } from '@playwright/test';
import { BookerApi } from '../core/api/BookerApi.ts';
import type { Room } from '../core/api/schemas.ts';
import { env } from '../core/config/env.ts';
import { createTestLogger, logger, type Logger } from '../core/logger/logger.ts';
import { buildRoom } from '../data/factories/roomFactory.ts';
import { HomePage } from '../pages/home/HomePage.ts';
import { RoomsPage } from '../pages/admin/RoomsPage.ts';

interface TestFixtures {
  log: Logger;
  seededRoom: Room;
  roomsPage: RoomsPage;
  homePage: HomePage;
}

interface WorkerFixtures {
  api: BookerApi;
}

export const test = base.extend<TestFixtures, WorkerFixtures>({
  // Worker scope: un login de API por worker, compartido por todos sus tests.
  api: [
    async ({ playwright }, use, workerInfo) => {
      const request = await playwright.request.newContext({ baseURL: env.BASE_URL });
      const api = new BookerApi(request, logger.child({ workerIndex: workerInfo.workerIndex }));
      await api.login(env.ADMIN_USER, env.ADMIN_PASSWORD);
      await use(api);
      await request.dispose();
    },
    { scope: 'worker' },
  ],

  // auto: true -> se instancia en TODOS los tests aunque no lo pidan, y registra inicio y fin.
  log: [
    async ({}, use, testInfo) => {
      const log = createTestLogger({
        testId: testInfo.testId,
        title: testInfo.titlePath.join(' > '),
        workerIndex: testInfo.workerIndex,
        retry: testInfo.retry,
      });
      log.info('test:start');
      await use(log);
      log.info('test:end', { status: testInfo.status, durationMs: testInfo.duration });
    },
    { auto: true },
  ],

  // Execute-Around: crea la habitación por API, entrega el dato y la borra pase lo que pase.
  seededRoom: async ({ api, log }, use) => {
    const room = await api.createRoom(buildRoom());
    log.info('seed:room', { roomId: room.roomid, roomName: room.roomName });
    await use(room);
    await api.deleteRoom(room.roomid, { ignoreMissing: true });
    log.info('cleanup:room', { roomId: room.roomid });
  },

  roomsPage: async ({ page }, use) => {
    await use(new RoomsPage(page));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
});

export { expect };
```

| Fixture | Scope | Para qué |
|---|---|---|
| `api` | worker | Un login de API por worker; todos sus tests reutilizan la sesión |
| `log` | test, `auto: true` | Logger correlacionado; registra inicio y fin de **todos** los tests |
| `seededRoom` | test | Execute-Around: crea por API, entrega, borra (aunque el test falle) |
| `roomsPage`, `homePage` | test | Page Objects listos para usar |

```ts
// playwright.config.ts
import { defineConfig, devices, type ReporterDescription } from '@playwright/test';
import { env } from './core/config/env.ts';
import { ADMIN_STATE, RESULTS_JSON } from './core/config/paths.ts';

const allure: ReporterDescription = ['allure-playwright', { resultsDir: 'allure-results', detail: true, suiteTitle: true }];
const metrics: ReporterDescription = ['./core/reporting/MetricsReporter.ts'];
const json: ReporterDescription = ['json', { outputFile: RESULTS_JSON }];

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: env.CI,
  retries: env.CI ? 2 : 0,
  workers: env.CI ? 2 : undefined,
  timeout: 45_000,
  expect: { timeout: 10_000 },
  // En CI cada shard emite un "blob" que luego se fusiona; en local, HTML + list.
  reporter: env.CI
    ? [['blob'], ['github'], allure, metrics, json]
    : [['list'], ['html', { open: 'never' }], allure, metrics, json],
  use: {
    baseURL: env.BASE_URL,
    testIdAttribute: 'data-testid',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/, teardown: 'teardown' },
    { name: 'teardown', testMatch: /.*\.teardown\.ts/ },
    { name: 'api', testDir: './tests/api', dependencies: ['setup'] },
    {
      name: 'ui',
      testMatch: ['ui/**/*.spec.ts', 'e2e/**/*.spec.ts', 'seed.spec.ts'],
      use: { ...devices['Desktop Chrome'], storageState: ADMIN_STATE },
      dependencies: ['setup'],
    },
    { name: 'unit', testDir: './tests/ai' },
  ],
});
```

### 20.7 Paso 6: tests de API, UI y E2E híbrido

#### API: contrato y ciclo de vida

```ts
// tests/api/rooms.api.spec.ts
import { ApiError } from '../../core/api/ApiClient.ts';
import { BookerApi } from '../../core/api/BookerApi.ts';
import { env } from '../../core/config/env.ts';
import { logger } from '../../core/logger/logger.ts';
import { readSeedRoom } from '../../data/seed.ts';
import { buildRoom } from '../../data/factories/roomFactory.ts';
import { expect, test } from '../../fixtures/test.ts';

test.describe('API de habitaciones', () => {
  test('la habitación sembrada cumple el contrato estricto', async ({ api }) => {
    const seed = readSeedRoom();
    // getRoom valida con RoomSchema (strictObject): un campo extra o un tipo distinto rompe el test.
    const room = await api.getRoom(seed.roomid);
    expect(room).toEqual(seed);
  });

  test('ciclo de vida completo: crear, leer y borrar', async ({ api }) => {
    const draft = buildRoom({ roomPrice: 321 });
    const created = await api.createRoom(draft);
    expect(created).toMatchObject(draft);

    expect(await api.findRoomIdByName(draft.roomName)).toBe(created.roomid);

    await api.deleteRoom(created.roomid);
    expect(await api.findRoomIdByName(draft.roomName)).toBeUndefined();
  });

  test('sin token, crear una habitación devuelve 403', async ({ playwright }) => {
    const anonymous = await playwright.request.newContext({ baseURL: env.BASE_URL });
    const api = new BookerApi(anonymous, logger);
    const error = await api.createRoom(buildRoom()).catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).status).toBe(403);
    await anonymous.dispose();
  });
});
```

#### UI: componentes complejos

```ts
// tests/ui/admin-rooms.spec.ts
import { buildRoom } from '../../data/factories/roomFactory.ts';
import { readSeedRoom } from '../../data/seed.ts';
import { expect, test } from '../../fixtures/test.ts';

test.describe('Panel de administración: habitaciones', () => {
  test('la tabla muestra la habitación sembrada como datos tipados', async ({ roomsPage }) => {
    const seed = readSeedRoom();
    await roomsPage.open();
    // El componente RoomList convierte la fila en un objeto: comparamos datos, no HTML.
    expect(await roomsPage.list.read(seed.roomName)).toEqual({
      roomName: seed.roomName,
      type: seed.type,
      accessible: seed.accessible,
      roomPrice: seed.roomPrice,
      features: seed.features,
    });
  });

  test('crear una habitación con selects y checkboxes desde la UI', async ({ roomsPage, api }) => {
    const room = buildRoom({ type: 'Family', accessible: true, roomPrice: 199, features: ['TV', 'Safe'] });
    try {
      await roomsPage.open();
      await roomsPage.createRoom(room);
      expect(await roomsPage.list.read(room.roomName)).toEqual({
        roomName: room.roomName,
        type: 'Family',
        accessible: true,
        roomPrice: 199,
        features: ['TV', 'Safe'],
      });
    } finally {
      // Limpieza por API aunque falle la aserción: los datos de prueba nunca se quedan.
      const id = await api.findRoomIdByName(room.roomName);
      if (id !== undefined) await api.deleteRoom(id);
    }
  });
});
```

```ts
// tests/ui/home.spec.ts
import { buildMessage } from '../../data/factories/roomFactory.ts';
import { expect, test } from '../../fixtures/test.ts';

// La página pública no necesita la sesión de administrador.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Página pública', () => {
  test('el date picker permite elegir entrada y salida', async ({ homePage }) => {
    await homePage.open();
    const checkIn = new Date();
    checkIn.setDate(checkIn.getDate() + 40);
    const checkOut = new Date(checkIn);
    checkOut.setDate(checkOut.getDate() + 3);

    await homePage.pickDate(homePage.checkIn, checkIn);
    await homePage.pickDate(homePage.checkOut, checkOut);

    // El input muestra la fecha en formato dd/MM/yyyy.
    await expect(homePage.checkIn).toHaveValue(checkIn.toLocaleDateString('en-GB'));
    await expect(homePage.checkOut).toHaveValue(checkOut.toLocaleDateString('en-GB'));
  });

  test('el formulario de contacto confirma el envío', async ({ homePage, api }) => {
    const message = buildMessage();
    await homePage.open();
    await homePage.sendMessage(message);
    await expect(homePage.contactConfirmation(message.name)).toBeVisible();

    // Limpieza: el mensaje existe en el backend; lo borramos por API.
    const stored = await api.findMessageBySubject(message.subject);
    if (stored !== undefined) await api.deleteMessage(stored.id);
  });
});
```

#### E2E híbrido: API → UI → API

```ts
// tests/e2e/room-lifecycle.spec.ts
import * as allure from 'allure-js-commons';
import { buildMessage } from '../../data/factories/roomFactory.ts';
import { ReservationPage } from '../../pages/home/ReservationPage.ts';
import { expect, test } from '../../fixtures/test.ts';

test.describe('E2E híbrido', () => {
  test('API seed -> validación en admin y en la reserva pública -> API cleanup', { tag: ['@smoke', '@hybrid'] }, async ({ seededRoom, roomsPage, browser }) => {
    // Metadatos de Allure: agrupan el test en el reporte por épica, funcionalidad y severidad.
    await allure.epic('Catálogo de habitaciones');
    await allure.feature('Alta de habitaciones');
    await allure.severity('critical');
    await allure.owner('equipo-qa');
    await allure.attachment('habitación sembrada', JSON.stringify(seededRoom, null, 2), 'application/json');

    // 1. Seed: la fixture seededRoom ya creó la habitación por API (y la borrará al final).
    await test.step('el panel de administración la lista', async () => {
      await roomsPage.open();
      const row = await roomsPage.list.read(seededRoom.roomName);
      expect(row).toMatchObject({ roomPrice: seededRoom.roomPrice, type: seededRoom.type });
    });

    await test.step('la página de reserva pública muestra sus datos y calcula el total', async () => {
      // Contexto anónimo: lo que ve un huésped, sin la cookie de administrador.
      const guest = await browser.newContext();
      const reservation = await new ReservationPage(await guest.newPage()).open(seededRoom.roomid, '2027-03-10', '2027-03-13');
      expect(await reservation.read()).toEqual({
        title: `${seededRoom.type} Room`,
        description: seededRoom.description,
        pricePerNight: seededRoom.roomPrice,
        nights: 3,
        roomTotal: seededRoom.roomPrice * 3,
      });
      await guest.close();
    });
    // 3. Cleanup: al terminar el test, la fixture borra la habitación por API.
  });

  test('UI -> API: un mensaje enviado por la web llega al backend', { tag: '@hybrid' }, async ({ homePage, api }) => {
    const message = buildMessage();
    await homePage.open();
    await homePage.sendMessage(message);
    await expect(homePage.contactConfirmation(message.name)).toBeVisible();

    // expect.poll reintenta la consulta de API hasta que el backend refleja el mensaje.
    await expect.poll(async () => (await api.findMessageBySubject(message.subject))?.name, { timeout: 15_000 }).toBe(message.name);

    const stored = await api.findMessageBySubject(message.subject);
    expect(stored).toBeDefined();
    if (stored !== undefined) await api.deleteMessage(stored.id);
    expect(await api.findMessageBySubject(message.subject)).toBeUndefined();
  });
});
```

**Bajo el capó.** En el primer test, la fixture `seededRoom` hace el seed por API antes del cuerpo y el cleanup por API después, incluso si una aserción falla. La parte pública usa `browser.newContext()` sin `storageState`: un contexto nuevo es un "perfil de navegador" limpio, exactamente lo que ve un huésped anónimo. En el segundo test, `expect.poll` reintenta la consulta de API hasta que el backend refleja el mensaje, sin `waitForTimeout`.

Ejecución completa (`npx playwright test --workers=4`), salida real:

```text

Running 18 tests using 4 workers

  ✓   2 [unit] › tests/ai/claude-client.spec.ts:19:3 › ClaudeClient (simulado) › envía modelo, effort y schema, y devuelve el objeto validado (3ms)
  ✓   3 [unit] › tests/ai/claude-client.spec.ts:36:3 › ClaudeClient (simulado) › una negativa de seguridad se convierte en un error tipado (4ms)
  ✓   5 [unit] › tests/ai/triage.spec.ts:30:1 › collectFailures solo devuelve los tests cuyo último intento falló (1ms)
  ✓   6 [unit] › tests/ai/triage.spec.ts:36:1 › sin LLM, las reglas clasifican un strict mode violation como bug del test (3ms)
  ✓   7 [unit] › tests/ai/triage.spec.ts:41:1 › con LLM, se usa la respuesta estructurada tal cual (2ms)
  ✓   4 [setup] › tests/setup/seed.setup.ts:11:1 › sembrar la habitación de catálogo por API (1.5s)
  ✓   1 [setup] › tests/setup/auth.setup.ts:8:1 › autenticar administrador por UI y guardar storageState (1.6s)
  ✓  10 [api] › tests/api/rooms.api.spec.ts:29:3 › API de habitaciones › sin token, crear una habitación devuelve 403 (240ms)
  ✓  11 [api] › tests/api/rooms.api.spec.ts:11:3 › API de habitaciones › la habitación sembrada cumple el contrato estricto (183ms)
  ✓   8 [api] › tests/api/rooms.api.spec.ts:18:3 › API de habitaciones › ciclo de vida completo: crear, leer y borrar (687ms)
  ✓  13 [ui] › tests/seed.spec.ts:6:3 › Semilla para los agentes › seed (1.7s)
  ✓  14 [ui] › tests/ui/admin-rooms.spec.ts:7:3 › Panel de administración: habitaciones › la tabla muestra la habitación sembrada como datos tipados (1.6s)
  ✓   9 [ui] › tests/e2e/room-lifecycle.spec.ts:8:3 › E2E híbrido › API seed -> validación en admin y en la reserva pública -> API cleanup @smoke @hybrid (2.9s)
  ✓  12 [ui] › tests/e2e/room-lifecycle.spec.ts:39:3 › E2E híbrido › UI -> API: un mensaje enviado por la web llega al backend @hybrid (3.6s)
  ✓  16 [ui] › tests/ui/home.spec.ts:9:3 › Página pública › el date picker permite elegir entrada y salida (1.8s)
  ✓  15 [ui] › tests/ui/admin-rooms.spec.ts:20:3 › Panel de administración: habitaciones › crear una habitación con selects y checkboxes desde la UI (2.7s)
  ✓  17 [ui] › tests/ui/home.spec.ts:24:3 › Página pública › el formulario de contacto confirma el envío (3.0s)
  ✓  18 [teardown] › tests/setup/seed.teardown.ts:11:1 › borrar la habitación de catálogo (484ms)

  18 passed (9.3s)

Métricas: 18 ok, 0 fallidos, 0 flaky, 0 omitidos -> metrics/metrics.json
```

Observa el orden: `setup` primero, `teardown` al final, y los tests `unit` (sin dependencias) arrancan de inmediato en paralelo.

### 20.8 Paso 7: BDD con Cucumber reutilizando los Page Objects

**Concepto.** Gherkin permite que negocio, QA y desarrollo lean el mismo escenario. El error clásico es duplicar la capa de UI para Cucumber; aquí los steps usan **los mismos** Page Objects y la misma API que Playwright Test, y el escenario se escribe en español con `# language: es`.

```gherkin
# language: es
# features/admin-rooms.feature
@admin @rooms
Característica: Gestión de habitaciones desde el panel de administración
  Como administrador del B&B
  Quiero dar de alta y revisar habitaciones
  Para mantener actualizado el catálogo que ven los huéspedes

  Antecedentes:
    Dado que inicié sesión como administrador

  @smoke
  Escenario: Una habitación creada por API aparece en el panel
    Dado que existe por API una habitación "Double" de 180 libras
    Cuando abro el listado de habitaciones
    Entonces la habitación aparece con tipo "Double" y precio 180

  Esquema del escenario: Alta de habitaciones desde el formulario
    Cuando creo desde la UI una habitación "<tipo>" de <precio> libras con "<extras>"
    Entonces la habitación aparece con tipo "<tipo>" y precio <precio>
    Y la habitación tiene los extras "<extras>"

    Ejemplos:
      | tipo   | precio | extras     |
      | Single | 95     | WiFi       |
      | Suite  | 310    | TV, Views  |
```

```ts
// features/support/world.ts
import { setWorldConstructor, World, type IWorldOptions } from '@cucumber/cucumber';
import type { APIRequestContext, BrowserContext, Page } from '@playwright/test';
import type { BookerApi } from '../../core/api/BookerApi.ts';
import { RoomsPage } from '../../pages/admin/RoomsPage.ts';

// World tipado: el estado de UN escenario (Cucumber crea uno nuevo por escenario).
export class QaWorld extends World {
  context!: BrowserContext;
  page!: Page;
  request!: APIRequestContext;
  api!: BookerApi;
  // Nombre de la habitación con la que trabaja el escenario actual.
  currentRoomName = '';
  // Habitaciones creadas en el escenario: el hook After las borra por API.
  readonly createdRoomNames: string[] = [];

  constructor(options: IWorldOptions) {
    super(options);
  }

  // Los MISMOS Page Objects que usa Playwright Test: una sola capa de UI para ambos mundos.
  get roomsPage(): RoomsPage {
    return new RoomsPage(this.page);
  }
}

setWorldConstructor(QaWorld);
```

```ts
// features/support/hooks.ts
import { mkdir } from 'node:fs/promises';
import { After, AfterAll, Before, BeforeAll, setDefaultTimeout, Status } from '@cucumber/cucumber';
import { chromium, request, type Browser } from '@playwright/test';
import { BookerApi } from '../../core/api/BookerApi.ts';
import { env } from '../../core/config/env.ts';
import { ADMIN_STATE } from '../../core/config/paths.ts';
import { logger } from '../../core/logger/logger.ts';
import type { QaWorld } from './world.ts';

setDefaultTimeout(30_000);

let browser: Browser;

BeforeAll(async function () {
  browser = await chromium.launch();
});

Before(async function (this: QaWorld, { pickle }) {
  // Reutiliza el storageState que genera el proyecto "setup" de Playwright.
  this.context = await browser.newContext({ baseURL: env.BASE_URL, storageState: ADMIN_STATE });
  await this.context.tracing.start({ screenshots: true, snapshots: true, title: pickle.name });
  this.page = await this.context.newPage();
  this.page.setDefaultTimeout(10_000);
  this.request = await request.newContext({ baseURL: env.BASE_URL });
  this.api = new BookerApi(this.request, logger.child({ scenario: pickle.name }));
  await this.api.login(env.ADMIN_USER, env.ADMIN_PASSWORD);
});

After(async function (this: QaWorld, { pickle, result }) {
  // Traza sincronizada con el escenario: solo se guarda (y se adjunta) si falló.
  if (result?.status === Status.FAILED) {
    await mkdir('reports/traces', { recursive: true });
    const tracePath = `reports/traces/${pickle.id}.zip`;
    await this.context.tracing.stop({ path: tracePath });
    this.attach(`Trace: npx playwright show-trace ${tracePath}`, 'text/plain');
    this.attach(await this.page.screenshot(), 'image/png');
  } else {
    await this.context.tracing.stop();
  }
  for (const name of this.createdRoomNames) {
    const id = await this.api.findRoomIdByName(name);
    if (id !== undefined) await this.api.deleteRoom(id, { ignoreMissing: true });
  }
  await this.context.close();
  await this.request.dispose();
});

AfterAll(async function () {
  await browser.close();
});
```

```ts
// features/steps/rooms.steps.ts
import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { RoomFeatureSchema, RoomTypeSchema } from '../../core/api/schemas.ts';
import { buildRoom } from '../../data/factories/roomFactory.ts';
import type { QaWorld } from '../support/world.ts';

// "WiFi, TV" -> ['WiFi', 'TV'] validado contra el enum del dominio.
function parseFeatures(text: string) {
  return text.split(',').map((feature) => RoomFeatureSchema.parse(feature.trim()));
}

Given('que inicié sesión como administrador', async function (this: QaWorld) {
  // La sesión ya viene en el storageState; lo comprobamos para fallar con un mensaje claro.
  await this.roomsPage.open();
  await expect(this.page.getByRole('button', { name: 'Logout' })).toBeVisible();
});

Given('que existe por API una habitación {string} de {int} libras', async function (this: QaWorld, type: string, price: number) {
  const room = await this.api.createRoom(buildRoom({ type: RoomTypeSchema.parse(type), roomPrice: price }));
  this.currentRoomName = room.roomName;
  this.createdRoomNames.push(room.roomName);
});

When('abro el listado de habitaciones', async function (this: QaWorld) {
  await this.roomsPage.open();
});

When(
  'creo desde la UI una habitación {string} de {int} libras con {string}',
  async function (this: QaWorld, type: string, price: number, extras: string) {
    const room = buildRoom({ type: RoomTypeSchema.parse(type), roomPrice: price, features: parseFeatures(extras) });
    this.currentRoomName = room.roomName;
    this.createdRoomNames.push(room.roomName);
    await this.roomsPage.createRoom(room);
  },
);

Then('la habitación aparece con tipo {string} y precio {int}', async function (this: QaWorld, type: string, price: number) {
  const row = await this.roomsPage.list.read(this.currentRoomName);
  expect(row).toMatchObject({ type, roomPrice: price });
});

Then('la habitación tiene los extras {string}', async function (this: QaWorld, extras: string) {
  const row = await this.roomsPage.list.read(this.currentRoomName);
  expect(row.features).toEqual(parseFeatures(extras));
});
```

```js
// cucumber.js
export default {
  paths: ['features/**/*.feature'],
  import: ['features/support/**/*.ts', 'features/steps/**/*.ts'],
  format: ['progress', 'html:reports/cucumber-report.html', 'json:reports/cucumber-report.json'],
  formatOptions: { snippetInterface: 'async-await' },
  parallel: 2,
};
```

**Bajo el capó: cómo carga Cucumber los `.ts` (ESM + TypeScript 7).** Probamos tres caminos:

| Intento | Resultado real |
|---|---|
| `cucumber-js` sin loader (Node 26 elimina tipos de forma nativa) | `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`: los Page Objects usan *parameter properties* (`constructor(private readonly page: Page)`), que el modo nativo de Node no admite |
| Opción `loader: ['tsx']` en `cucumber.js` | `Error: tsx must be loaded with --import instead of --loader` |
| `node --import tsx ./node_modules/@cucumber/cucumber/bin/cucumber.js` | Funciona, también con `parallel: 2` (los workers heredan el `--import`) |

Por eso el script `test:bdd` usa la tercera forma. El escenario reutiliza el `storageState` que genera Playwright, así que el orden es:

```bash
npm run test:setup
npm run test:bdd
```

```text
......................

4 hooks (4 passed)
3 scenarios (3 passed)
18 steps (18 passed)
0m 6.658s (0m 9.299s executing your code)
```

Cuando un escenario falla, el hook `After` guarda la traza en `reports/traces/<id>.zip` y la adjunta al reporte junto con una captura. Lo verificamos con un escenario que esperaba un precio de 999 sobre una habitación de 120:

```text
           - Expected  - 1
           + Received  + 1
           -   "roomPrice": 999,
           +   "roomPrice": 120,
```

### 20.9 Paso 8: reporting con Allure y métricas

**Allure.** El reporter `allure-playwright` (ya registrado en la configuración) escribe un JSON por test en `allure-results/`. Los metadatos se añaden desde el test con `allure-js-commons` (mira el E2E híbrido: `epic`, `feature`, `severity`, `owner` y un adjunto JSON). Etiquetas reales que quedaron en el resultado de ese test:

```text
[('tag', 'smoke'), ('tag', 'hybrid'), ('epic', 'Catálogo de habitaciones'), ('feature', 'Alta de habitaciones'), ('severity', 'critical'), ('owner', 'equipo-qa')]
steps: ['Before Hooks', 'el panel de administración la lista', 'la página de reserva pública muestra sus datos y calcula el total', 'habitación sembrada', 'After Hooks']
```

Las etiquetas `@smoke` y `@hybrid` del título se convierten en `tag` de Allure, y cada `test.step` en un paso. Para generar el sitio HTML (Allure 3 es un paquete de npm; ya no necesita Java):

```bash
npm run report:allure      # allure generate allure-results --output allure-report
npx allure open allure-report
```

> **Nota:** `allure-results/` acumula resultados entre ejecuciones locales; bórrala antes de una ejecución si quieres un reporte limpio. En CI cada job empieza vacío.

**Métricas.** Un reporter propio resume la ejecución en `metrics/metrics.json`, que un dashboard o un quality gate (ejercicio 3) pueden leer:

```ts
// core/reporting/MetricsReporter.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import type { FullResult, Reporter, TestCase, TestResult } from '@playwright/test/reporter';
import { METRICS_FILE } from '../config/paths.ts';

interface TestMetric {
  title: string;
  project: string;
  outcome: ReturnType<TestCase['outcome']>;
  durationMs: number;
  retries: number;
}

// Reporter propio: resume la ejecución en métricas que un dashboard o el triage pueden leer.
export default class MetricsReporter implements Reporter {
  private readonly tests = new Map<string, TestMetric>();

  onTestEnd(test: TestCase, result: TestResult): void {
    // Se llama una vez por intento: guardamos el último, que define el resultado final.
    this.tests.set(test.id, {
      title: test.titlePath().slice(1).join(' > '),
      project: test.parent.project()?.name ?? 'sin proyecto',
      outcome: test.outcome(),
      durationMs: result.duration,
      retries: result.retry,
    });
  }

  onEnd(result: FullResult): void {
    const all = [...this.tests.values()];
    const count = (outcome: TestMetric['outcome']): number => all.filter((t) => t.outcome === outcome).length;
    const executed = all.length - count('skipped');
    const metrics = {
      status: result.status,
      startedAt: result.startTime.toISOString(),
      wallClockMs: Math.round(result.duration),
      total: all.length,
      passed: count('expected'),
      failed: count('unexpected'),
      flaky: count('flaky'),
      skipped: count('skipped'),
      passRate: executed === 0 ? 0 : Number((count('expected') / executed).toFixed(3)),
      slowest: [...all].sort((a, b) => b.durationMs - a.durationMs).slice(0, 3),
    };
    mkdirSync(dirname(METRICS_FILE), { recursive: true });
    writeFileSync(METRICS_FILE, JSON.stringify(metrics, null, 2));
    console.log(`\nMétricas: ${metrics.passed} ok, ${metrics.failed} fallidos, ${metrics.flaky} flaky, ${metrics.skipped} omitidos -> ${METRICS_FILE}`);
  }

  printsToStdio(): boolean {
    return false;
  }
}
```

Contenido real tras la ejecución completa (recortado):

```json
{
  "status": "passed",
  "startedAt": "2026-11-29T02:07:18.486Z",
  "wallClockMs": 9321,
  "total": 18,
  "passed": 18,
  "failed": 0,
  "flaky": 0,
  "skipped": 0,
  "passRate": 1,
  "slowest": [ ... ]
}
```

### 20.10 Paso 9: integración con Claude Code y Playwright MCP

#### CLAUDE.md: el contrato con el agente

**Concepto.** Claude Code lee `CLAUDE.md` al iniciar una sesión en el proyecto. Es el lugar para la arquitectura, los comandos y las reglas que el código generado debe respetar.

```markdown
# CLAUDE.md — shady-meadows-qa

Framework de automatización (Playwright + TypeScript) contra Restful-Booker Platform
(https://automationintesting.online). Es un entorno PÚBLICO y COMPARTIDO: crea siempre
datos únicos con prefijo `QA-` y bórralos al terminar.

## Comandos
- `npm run typecheck` — TypeScript estricto; debe quedar en 0 errores antes de cualquier commit.
- `npm run test:setup` — autentica y siembra datos (`.auth/`).
- `npm run test:api` / `npm run test:ui` / `npm run test:unit` — por capa.
- `npm run test:bdd` — Cucumber (requiere `npm run test:setup` antes).
- `npm run triage` — clasifica los fallos de `test-results/results.json`.

## Arquitectura (respétala al generar código)
- `core/` es agnóstico: config (Zod), logger (Winston), API (`BookerApi`), IA (`ClaudeClient`).
- `pages/` contiene Page Objects; los componentes reutilizables van en `pages/components/`.
- `fixtures/test.ts` es el ÚNICO `test` que importan los specs de UI/API/E2E.
- Los datos salen de `data/factories/` (faker); nunca valores fijos que choquen en paralelo.

## Reglas para tests nuevos
1. Localizadores: `getByRole` > `getByLabel` > `getByTestId` > CSS. Nada de XPath posicional.
2. Sin `waitForTimeout`: usa aserciones web-first (`expect(locator)...`) o `expect.poll`.
3. Todo dato creado se limpia por API (fixture o `finally`).
4. Un test = un comportamiento; usa `test.step` para los pasos de negocio.

## Herramientas MCP del proyecto (.mcp.json)
- `playwright`: navegador controlado por el agente para explorar la app y proponer localizadores.
- `playwright-test`: servidor de los Playwright Test Agents (planner, generator, healer) en `.claude/agents/`.
```

#### Playwright Test Agents y servidores MCP

Primero genera las definiciones de los agentes para el loop de Claude Code. Salida real:

```bash
npx playwright init-agents --loop=claude --project=ui
```

```text
 🎭 Using project "ui" as a primary project
 📝 specs/README.md - directory for test plans
 🌱 tests/seed.spec.ts - default environment seed file
 🤖 .claude/agents/playwright-test-generator.md - agent definition
 🤖 .claude/agents/playwright-test-healer.md - agent definition
 🤖 .claude/agents/playwright-test-planner.md - agent definition
 🔧 .mcp.json - mcp configuration
 ✅ Done.
```

> **Nota:** El orden importa. `init-agents` **reescribe** `.mcp.json` con su propio servidor (`playwright-test`) y elimina los que hubiera. Lo comprobamos: un servidor `playwright` añadido antes desapareció. Ejecuta `init-agents` primero y añade después los demás servidores con `claude mcp add`, que **fusiona** con lo existente.

```bash
claude mcp add --scope project playwright -- npx @playwright/mcp@0.0.86
```

```text
Added stdio MCP server playwright with command: npx @playwright/mcp@0.0.86 to project config
```

`.mcp.json` final (se versiona; todo el equipo comparte los mismos servidores):

```json
{
  "mcpServers": {
    "playwright-test": {
      "command": "npx",
      "args": [
        "playwright",
        "run-test-mcp-server"
      ]
    },
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": [
        "@playwright/mcp@0.0.86"
      ],
      "env": {}
    }
  }
}
```

| Servidor | Para qué |
|---|---|
| `playwright` (`@playwright/mcp`) | Un navegador que el agente controla con el árbol de accesibilidad: explorar la app, proponer localizadores, reproducir un bug |
| `playwright-test` (`playwright run-test-mcp-server`) | Herramientas de los Playwright Test Agents: planner (escribe planes en `specs/`), generator (convierte planes en tests) y healer (depura tests rotos) |

El *seed* es el estado inicial desde el que trabajan los agentes. El que genera `init-agents` está vacío; lo adaptamos para que arranque con el administrador autenticado (y lo añadimos al `testMatch` del proyecto `ui`):

```ts
// tests/seed.spec.ts
import { test } from '../fixtures/test.ts';

// Semilla de los Playwright Test Agents: planner, generator y healer arrancan desde este estado.
test.describe('Semilla para los agentes', () => {
  test('seed', async ({ roomsPage }) => {
    // Admin autenticado (storageState del proyecto "ui") en el listado de habitaciones.
    await roomsPage.open();
  });
});
```

Un flujo de trabajo típico en la terminal, dentro del proyecto:

```bash
claude
# > Usa el agente playwright-test-planner para planificar pruebas de la bandeja de mensajes del admin
# > Usa el agente playwright-test-generator para convertir specs/<plan>.md en tests
# > Usa el agente playwright-test-healer para arreglar tests/e2e/inbox.spec.ts
```

El código que generen los agentes es código de producción: pasa por `npm run typecheck`, por la revisión de un humano y por el verificador de convenciones del ejercicio 4.

#### ClaudeClient: un cliente corporativo tipado

```ts
// core/ai/ClaudeClient.ts
import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import type { z } from 'zod';

export const DEFAULT_MODEL = 'claude-opus-5-5';

// Contrato mínimo que consume el framework: "dame un objeto que cumpla este schema".
// El triage depende de esta interfaz, no del SDK: así se puede simular en tests y en PRs sin secretos.
export interface StructuredLlm {
  complete<S extends z.ZodType>(request: { schema: S; system: string; prompt: string }): Promise<z.infer<S>>;
}

export class ClaudeRefusalError extends Error {
  constructor(readonly category: string | null) {
    super(`Claude declinó la solicitud (categoría: ${category ?? 'sin categoría'})`);
    this.name = 'ClaudeRefusalError';
  }
}

export interface ClaudeClientOptions {
  model?: string;
  effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
  // Permite inyectar un cliente simulado; por defecto usa ANTHROPIC_API_KEY del entorno.
  client?: Anthropic;
}

export class ClaudeClient implements StructuredLlm {
  readonly #client: Anthropic;
  readonly #model: string;
  readonly #effort: NonNullable<ClaudeClientOptions['effort']>;

  constructor(options: ClaudeClientOptions = {}) {
    // maxRetries reintenta 408/409/429/5xx con backoff; timeout va en milisegundos.
    this.#client = options.client ?? new Anthropic({ maxRetries: 3, timeout: 120_000 });
    this.#model = options.model ?? DEFAULT_MODEL;
    this.#effort = options.effort ?? 'medium';
  }

  async complete<S extends z.ZodType>(request: { schema: S; system: string; prompt: string }): Promise<z.infer<S>> {
    const response = await this.#client.messages.parse({
      model: this.#model,
      max_tokens: 16000,
      system: request.system,
      messages: [{ role: 'user', content: request.prompt }],
      output_config: { format: zodOutputFormat(request.schema), effort: this.#effort },
    });

    if (response.stop_reason === 'refusal') {
      throw new ClaudeRefusalError(response.stop_details?.category ?? null);
    }
    if (response.stop_reason === 'max_tokens') {
      throw new Error('La respuesta de Claude se cortó por max_tokens');
    }
    if (response.parsed_output === null) {
      throw new Error('Claude no devolvió una salida que cumpla el schema');
    }
    return response.parsed_output;
  }
}
```

**Bajo el capó.** `messages.parse` con `zodOutputFormat(schema)` envía el JSON Schema derivado de Zod como formato de salida obligatorio y devuelve `parsed_output` ya validado (o `null` si no cumple). Con `claude-opus-5-5`, el pensamiento adaptativo está siempre activo y su profundidad se controla con `output_config.effort`; no se envía `thinking` ni `budget_tokens`. Antes de leer el resultado hay que revisar `stop_reason`: `refusal` (con `stop_details.category`) y `max_tokens` se convierten en errores explícitos. El SDK reintenta solo los errores reintentables (408, 409, 429, 5xx) gracias a `maxRetries`.

#### Triage automático de fallos

La lógica vive en `core/` (testeable) y el script solo hace entrada/salida:

```ts
// core/ai/triage.ts
import { z } from 'zod';
import type { StructuredLlm } from './ClaudeClient.ts';

// --- Lectura del reporte JSON de Playwright (solo los campos que usamos, validados) ---
interface Suite {
  title: string;
  specs?: z.infer<typeof SpecSchema>[];
  suites?: Suite[];
}

const SpecSchema = z.object({
  title: z.string(),
  file: z.string(),
  line: z.number(),
  tests: z.array(
    z.object({
      projectName: z.string(),
      results: z.array(
        z.object({
          status: z.string(),
          retry: z.number(),
          error: z.object({ message: z.string().optional() }).optional(),
        }),
      ),
    }),
  ),
});

const SuiteSchema: z.ZodType<Suite> = z.lazy(() =>
  z.object({ title: z.string(), specs: z.array(SpecSchema).optional(), suites: z.array(SuiteSchema).optional() }),
);

export const PlaywrightReportSchema = z.object({ suites: z.array(SuiteSchema) });

export interface Failure {
  id: string;
  title: string;
  location: string;
  project: string;
  retries: number;
  error: string;
}

// Recorre el árbol de suites y devuelve los tests cuyo ÚLTIMO intento no pasó.
export function collectFailures(report: z.infer<typeof PlaywrightReportSchema>): Failure[] {
  const failures: Failure[] = [];
  const visit = (suite: Suite, path: string[]): void => {
    for (const spec of suite.specs ?? []) {
      for (const test of spec.tests) {
        const last = test.results.at(-1);
        if (last === undefined || last.status === 'passed' || last.status === 'skipped') continue;
        failures.push({
          id: `F${failures.length + 1}`,
          title: [...path, spec.title].join(' > '),
          location: `${spec.file}:${spec.line}`,
          project: test.projectName,
          retries: last.retry,
          // Los mensajes de error traen códigos de color ANSI: los quitamos antes de analizarlos.
          error: (last.error?.message ?? 'sin mensaje').replace(/\u001b\[[0-9;]*m/g, ''),
        });
      }
    }
    for (const child of suite.suites ?? []) visit(child, [...path, child.title]);
  };
  for (const suite of report.suites) visit(suite, [suite.title]);
  return failures;
}

// --- Veredicto: el schema que Claude debe cumplir (structured outputs) ---
export const TriageSchema = z.object({
  summary: z.string(),
  failures: z.array(
    z.object({
      id: z.string(),
      category: z.enum(['product-bug', 'test-bug', 'environment', 'flaky']),
      confidence: z.number().min(0).max(1),
      rootCause: z.string(),
      suggestedAction: z.string(),
    }),
  ),
});

export type Triage = z.infer<typeof TriageSchema>;

const SYSTEM_PROMPT = `Eres un Staff SDET que hace triage de fallos de Playwright en CI.
Para cada fallo decide si es un bug del producto, un bug del test, un problema del entorno o un test inestable.
Basa cada veredicto solo en el mensaje de error y la ubicación; si la evidencia no alcanza, baja la confianza.
Responde en español.`;

// Reglas deterministas: el plan B cuando no hay API key (p. ej. PRs desde forks sin secretos).
export function triageWithRules(failures: Failure[]): Triage {
  return {
    summary: `${failures.length} fallo(s) clasificados con reglas locales (sin IA).`,
    failures: failures.map((failure) => {
      const message = failure.error.toLowerCase();
      if (/timeout|timed out|net::err|econnreset|http 50\d/.test(message)) {
        return { id: failure.id, category: 'environment', confidence: 0.6, rootCause: 'Tiempo de espera o error de red.', suggestedAction: 'Revisa la disponibilidad del entorno y la traza.' };
      }
      if (/strict mode violation|resolved to \d+ elements/.test(message)) {
        return { id: failure.id, category: 'test-bug', confidence: 0.8, rootCause: 'El localizador coincide con varios elementos.', suggestedAction: 'Acota el localizador con filter() o getByRole + name.' };
      }
      return { id: failure.id, category: 'product-bug', confidence: 0.4, rootCause: 'La aserción no coincide con el comportamiento observado.', suggestedAction: 'Compara esperado vs recibido y confirma el requisito con producto.' };
    }),
  };
}

export async function triageFailures(failures: Failure[], llm: StructuredLlm | null): Promise<Triage> {
  if (failures.length === 0) return { summary: 'Sin fallos: no hay nada que analizar.', failures: [] };
  if (llm === null) return triageWithRules(failures);
  return llm.complete({
    schema: TriageSchema,
    system: SYSTEM_PROMPT,
    prompt: `Fallos de la ejecución (JSON):\n${JSON.stringify(failures, null, 2)}`,
  });
}

export function renderMarkdown(triage: Triage, failures: Failure[]): string {
  const rows = triage.failures.map((verdict) => {
    const failure = failures.find((f) => f.id === verdict.id);
    return `| ${failure?.title ?? verdict.id} | ${verdict.category} | ${Math.round(verdict.confidence * 100)}% | ${verdict.rootCause} | ${verdict.suggestedAction} |`;
  });
  return [
    '## Triage de fallos',
    '',
    triage.summary,
    '',
    ...(rows.length > 0 ? ['| Test | Categoría | Confianza | Causa probable | Acción sugerida |', '|---|---|---|---|---|', ...rows] : []),
    '',
  ].join('\n');
}
```

```ts
// scripts/triage.ts
import { appendFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { ClaudeClient } from '../core/ai/ClaudeClient.ts';
import { collectFailures, PlaywrightReportSchema, renderMarkdown, triageFailures } from '../core/ai/triage.ts';
import { RESULTS_JSON } from '../core/config/paths.ts';

const reportPath = process.argv[2] ?? RESULTS_JSON;
const report = PlaywrightReportSchema.parse(JSON.parse(await readFile(reportPath, 'utf8')));
const failures = collectFailures(report);

// Con ANTHROPIC_API_KEY usa Claude; sin ella (PRs desde forks, local) usa reglas deterministas.
const llm = process.env.ANTHROPIC_API_KEY ? new ClaudeClient() : null;
const triage = await triageFailures(failures, llm);
const markdown = renderMarkdown(triage, failures);

await mkdir('reports', { recursive: true });
await writeFile('reports/triage.md', markdown);
// En GitHub Actions, el resumen aparece en la página de la ejecución.
if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, markdown);

console.log(`Triage (${llm === null ? 'reglas locales' : 'Claude'}): ${failures.length} fallo(s) -> reports/triage.md`);
```

El triage depende de la interfaz `StructuredLlm`, no del SDK. Eso permite probarlo sin red y sin API key:

```ts
// tests/ai/claude-client.spec.ts
import type Anthropic from '@anthropic-ai/sdk';
import { expect, test } from '@playwright/test';
import { z } from 'zod';
import { ClaudeClient, ClaudeRefusalError, DEFAULT_MODEL } from '../../core/ai/ClaudeClient.ts';

const VerdictSchema = z.object({ category: z.enum(['product-bug', 'test-bug']), confidence: z.number() });

// Cliente simulado: registra la petición y devuelve una respuesta fija. Sin red y sin API key.
function fakeAnthropic(response: Record<string, unknown>, calls: unknown[]): Anthropic {
  const parse = async (params: unknown) => {
    calls.push(params);
    return response;
  };
  return { messages: { parse } } as unknown as Anthropic;
}

test.describe('ClaudeClient (simulado)', () => {
  test('envía modelo, effort y schema, y devuelve el objeto validado', async () => {
    const calls: unknown[] = [];
    const client = new ClaudeClient({
      client: fakeAnthropic({ stop_reason: 'end_turn', stop_details: null, parsed_output: { category: 'test-bug', confidence: 0.9 } }, calls),
    });

    const verdict = await client.complete({ schema: VerdictSchema, system: 'Eres un SDET', prompt: 'Clasifica este fallo' });

    expect(verdict).toEqual({ category: 'test-bug', confidence: 0.9 });
    expect(calls[0]).toMatchObject({
      model: DEFAULT_MODEL,
      max_tokens: 16000,
      output_config: { effort: 'medium' },
      messages: [{ role: 'user', content: 'Clasifica este fallo' }],
    });
  });

  test('una negativa de seguridad se convierte en un error tipado', async () => {
    const client = new ClaudeClient({
      client: fakeAnthropic({ stop_reason: 'refusal', stop_details: { category: 'cyber' }, parsed_output: null }, []),
    });
    await expect(client.complete({ schema: VerdictSchema, system: 's', prompt: 'p' })).rejects.toBeInstanceOf(ClaudeRefusalError);
  });
});
```

```ts
// tests/ai/triage.spec.ts
import { expect, test } from '@playwright/test';
import type { z } from 'zod';
import type { StructuredLlm } from '../../core/ai/ClaudeClient.ts';
import { collectFailures, PlaywrightReportSchema, triageFailures, type Triage } from '../../core/ai/triage.ts';

// Reporte mínimo con la misma forma que genera el reporter "json" de Playwright.
const report = PlaywrightReportSchema.parse({
  suites: [
    {
      title: 'ui/admin-rooms.spec.ts',
      specs: [
        {
          title: 'crear habitación',
          file: 'ui/admin-rooms.spec.ts',
          line: 20,
          tests: [{ projectName: 'ui', results: [{ status: 'failed', retry: 0, error: { message: 'Error: strict mode violation: getByRole(...) resolved to 2 elements' } }] }],
        },
        {
          title: 'listar habitaciones',
          file: 'ui/admin-rooms.spec.ts',
          line: 7,
          tests: [{ projectName: 'ui', results: [{ status: 'passed', retry: 0 }] }],
        },
      ],
    },
  ],
});

test('collectFailures solo devuelve los tests cuyo último intento falló', () => {
  const failures = collectFailures(report);
  expect(failures).toHaveLength(1);
  expect(failures[0]).toMatchObject({ id: 'F1', project: 'ui', location: 'ui/admin-rooms.spec.ts:20' });
});

test('sin LLM, las reglas clasifican un strict mode violation como bug del test', async () => {
  const triage = await triageFailures(collectFailures(report), null);
  expect(triage.failures[0]).toMatchObject({ id: 'F1', category: 'test-bug' });
});

test('con LLM, se usa la respuesta estructurada tal cual', async () => {
  const canned: Triage = {
    summary: 'Un localizador ambiguo.',
    failures: [{ id: 'F1', category: 'test-bug', confidence: 0.95, rootCause: 'Dos botones Create', suggestedAction: 'Usa exact: true' }],
  };
  // LLM simulado: implementa la misma interfaz que ClaudeClient.
  const fakeLlm: StructuredLlm = {
    complete: async <S extends z.ZodType>(request: { schema: S }) => request.schema.parse(canned) as z.infer<S>,
  };
  expect(await triageFailures(collectFailures(report), fakeLlm)).toEqual(canned);
});
```

Ejecución real sobre un reporte con un fallo provocado (un `getByRole('checkbox')` que coincide con 6 checkboxes) y sin `ANTHROPIC_API_KEY`:

```text
Triage (reglas locales): 1 fallo(s) -> reports/triage.md
## Triage de fallos

1 fallo(s) clasificados con reglas locales (sin IA).

| Test | Categoría | Confianza | Causa probable | Acción sugerida |
|---|---|---|---|---|
| ui/tmp-fail.spec.ts > fallo provocado: checkbox ambiguo | test-bug | 80% | El localizador coincide con varios elementos. | Acota el localizador con filter() o getByRole + name. |
```

Con `ANTHROPIC_API_KEY` definida, el mismo script envía los fallos a Claude y escribe su veredicto estructurado en el mismo formato.

> **Nota:** En este manual, el código de IA se verificó compilándolo con TypeScript estricto y ejecutándolo con un cliente simulado; no se hicieron llamadas reales a la API.

### 20.11 Paso 10: pipeline de CI/CD con sharding

```yaml
# .github/workflows/e2e.yml
name: e2e

on:
  push:
    branches: [main]
  pull_request:
  workflow_dispatch:

permissions:
  contents: read

concurrency:
  group: e2e-${{ github.ref }}
  cancel-in-progress: true

jobs:
  test:
    name: shard ${{ matrix.shardIndex }}/${{ matrix.shardTotal }}
    runs-on: ubuntu-latest
    timeout-minutes: 30
    # Imagen oficial: misma versión que @playwright/test, navegadores y dependencias ya instalados.
    container:
      image: mcr.microsoft.com/playwright:v1.65.1-noble
      options: --user 1001
    strategy:
      fail-fast: false
      matrix:
        shardIndex: [1, 2, 3]
        shardTotal: [3]
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 26
          cache: npm
      - run: npm ci
      - run: npm run typecheck
      - name: Playwright (shard ${{ matrix.shardIndex }})
        run: npx playwright test --shard=${{ matrix.shardIndex }}/${{ matrix.shardTotal }}
      - name: Subir blob report
        if: ${{ !cancelled() }}
        uses: actions/upload-artifact@v7
        with:
          name: blob-report-${{ matrix.shardIndex }}
          path: blob-report
          retention-days: 7
      - name: Subir resultados de Allure
        if: ${{ !cancelled() }}
        uses: actions/upload-artifact@v7
        with:
          name: allure-results-${{ matrix.shardIndex }}
          path: allure-results
          retention-days: 7

  bdd:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    container:
      image: mcr.microsoft.com/playwright:v1.65.1-noble
      options: --user 1001
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 26
          cache: npm
      - run: npm ci
      - run: npm run test:setup
      - run: npm run test:bdd
      - if: ${{ !cancelled() }}
        uses: actions/upload-artifact@v7
        with:
          name: cucumber-report
          path: reports
          retention-days: 7

  report:
    needs: [test]
    if: ${{ !cancelled() }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 26
          cache: npm
      - run: npm ci
      - name: Descargar los blobs de los 3 shards
        uses: actions/download-artifact@v8
        with:
          path: all-blob-reports
          pattern: blob-report-*
          merge-multiple: true
      - name: Fusionar en un solo reporte HTML + JSON
        env:
          PLAYWRIGHT_JSON_OUTPUT_NAME: test-results.json
        run: npx playwright merge-reports --reporter html,json ./all-blob-reports
      - name: Descargar resultados de Allure
        uses: actions/download-artifact@v8
        with:
          path: allure-results
          pattern: allure-results-*
          merge-multiple: true
      - run: npm run report:allure
      - name: Triage con Claude (o reglas si no hay secreto)
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
        run: npm run triage -- test-results.json
      - name: Armar el sitio del reporte
        run: |
          mkdir -p site
          cp -r playwright-report site/playwright
          cp -r allure-report site/allure
          cp reports/triage.md site/triage.md
      - uses: actions/upload-pages-artifact@v5
        with:
          path: site

  deploy:
    needs: [report]
    if: ${{ github.ref == 'refs/heads/main' && !cancelled() }}
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v5
```

| Job | Qué hace |
|---|---|
| `test` (matriz de 3) | Cada shard ejecuta un tercio de la suite en el contenedor oficial y sube su *blob report* y sus resultados de Allure |
| `bdd` | Ejecuta el setup y la suite de Cucumber |
| `report` | Descarga los 3 blobs, los fusiona en un HTML y un JSON, genera Allure, hace el triage y arma el sitio |
| `deploy` | Publica el sitio en GitHub Pages (solo en `main`) |

Para activarlo: en el repositorio, **Settings → Pages → Source: GitHub Actions**, y opcionalmente el secreto `ANTHROPIC_API_KEY` para el triage con Claude (sin él, el triage usa reglas).

**Bajo el capó: sharding con proyectos de setup.** Reprodujimos el pipeline en local con `CI=true`, tres shards y la fusión de blobs:

```bash
for i in 1 2 3; do
  CI=true PLAYWRIGHT_BLOB_OUTPUT_DIR=blob-$i npx playwright test --shard=$i/3
  cp blob-$i/*.zip all-blob-reports/
done
PLAYWRIGHT_JSON_OUTPUT_NAME=merged-results.json npx playwright merge-reports --reporter html,json ./all-blob-reports
```

```text
Running 8 tests using 2 workers, shard 1 of 3
  8 passed (7.3s)
Running 8 tests using 2 workers, shard 2 of 3
  8 passed (10.4s)
Running 5 tests using 2 workers, shard 3 of 3
  5 passed (403ms)
merged stats {'expected': 21, 'skipped': 0, 'unexpected': 0, 'flaky': 0, ...}
```

La suite tiene 18 tests, pero el reporte fusionado cuenta 21: los tests de `setup` y `teardown` se ejecutaron en **cada shard que contenía tests dependientes** (shards 1 y 2). El shard 3 solo recibió tests `unit`, que no dependen del setup, y no los ejecutó. Tenlo en cuenta: un setup caro se paga una vez por shard.

> **Nota:** El workflow se validó contra el JSON Schema oficial de GitHub Actions (SchemaStore) sin errores; las versiones de las actions (`checkout@v7`, `setup-node@v7`, `upload-artifact@v7`, `download-artifact@v8`, `upload-pages-artifact@v5`, `deploy-pages@v5`) y la imagen `mcr.microsoft.com/playwright:v1.65.1-noble` se comprobaron contra sus registros oficiales.

### 20.12 Comandos por capa

| Capa | Comando |
|---|---|
| Tipos | `npm run typecheck` |
| Setup (auth + seed) | `npm run test:setup` |
| API | `npm run test:api` |
| UI + E2E | `npm run test:ui` |
| IA (simulada) | `npm run test:unit` |
| Todo | `npm test` |
| BDD | `npm run test:setup && npm run test:bdd` |
| Reporte HTML | `npm run report:html` |
| Allure | `npm run report:allure` |
| Triage | `npm run triage` |
| Un shard | `npx playwright test --shard=2/3` |

### Ejercicios del módulo 20

#### Ejercicio 1 (básico): actualización parcial por API

Añade a `BookerApi` un método `updateRoom(roomId, changes)` que haga `PUT /api/room/{id}` con la habitación completa (la actual mezclada con los cambios) y valide la respuesta con `RoomSchema`. Escribe un test de API que suba el precio de `seededRoom` en 50.

**Criterios de verificación:**
- El status esperado es el real de la API (descúbrelo: no es 200).
- Los campos no modificados se conservan (compara el objeto completo).
- Una lectura posterior con `getRoom` devuelve lo mismo que la respuesta del `PUT`.

<details>
<summary>Solución</summary>

La API responde `202` al `PUT`. Método nuevo en `core/api/BookerApi.ts`:

```ts
// core/api/BookerApi.ts (método nuevo)
  async updateRoom(roomId: number, changes: Partial<NewRoom>): Promise<Room> {
    const { roomid: _roomId, ...current } = await this.getRoom(roomId);
    // Validamos el resultado de la mezcla ANTES de enviarlo: el contrato también protege la entrada.
    const body = NewRoomSchema.parse({ ...current, ...changes });
    return this.client.send('PUT', `/api/room/${roomId}`, { schema: RoomSchema, data: { ...body, roomid: roomId }, expectedStatus: 202 });
  }
```

`NewRoomSchema` es estricto, por eso se separa `roomid` antes de validar.

```ts
// tests/api/room-update.api.spec.ts
import { expect, test } from '../../fixtures/test.ts';

test('actualizar el precio por API conserva el resto de los campos', async ({ api, seededRoom }) => {
  const updated = await api.updateRoom(seededRoom.roomid, { roomPrice: seededRoom.roomPrice + 50 });

  expect(updated.roomPrice).toBe(seededRoom.roomPrice + 50);
  // Una actualización parcial NO debe pisar los campos que no cambiaste.
  expect(updated).toEqual({ ...seededRoom, roomPrice: seededRoom.roomPrice + 50 });
  // Y la lectura posterior confirma que el cambio quedó persistido.
  expect(await api.getRoom(seededRoom.roomid)).toEqual(updated);
});
```

</details>

#### Ejercicio 2 (intermedio): bandeja de mensajes del administrador

Crea el Page Object `MessagesPage` (`/admin/message`) con un método `read(subject)` que abra el modal del mensaje y lo devuelva como objeto tipado `{ from, phone, email, subject, body }`. Escribe un E2E híbrido: envía un mensaje por API, léelo en la UI y comprueba por API que quedó marcado como leído.

**Criterios de verificación:**
- Las filas de la bandeja son `div.row.detail`; el modal es un `dialog` con párrafos `From: ...`, `Phone: ...`, `Email: ...`, el asunto y el cuerpo, y un botón "Close".
- Abrir el modal cambia `read` a `true` en la API (usa `expect.poll`).
- El mensaje se borra por API aunque el test falle.

<details>
<summary>Solución</summary>

```ts
// pages/admin/MessagesPage.ts
import { expect, type Locator } from '@playwright/test';
import { BasePage } from '../BasePage.ts';

export interface MessageDetail {
  from: string;
  phone: string;
  email: string;
  subject: string;
  body: string;
}

export class MessagesPage extends BasePage {
  protected readonly path = '/admin/message';

  get rows(): Locator {
    return this.page.locator('.row.detail');
  }

  protected async waitUntilReady(): Promise<void> {
    await expect(this.rows.first()).toBeVisible();
  }

  rowFor(subject: string): Locator {
    return this.rows.filter({ has: this.page.getByText(subject, { exact: true }) });
  }

  // Abre el modal del mensaje, lo convierte en un objeto tipado y lo cierra.
  async read(subject: string): Promise<MessageDetail> {
    await this.rowFor(subject).click();
    const dialog = this.page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const [from = '', phone = '', email = '', title = '', body = ''] = await dialog.locator('p').allInnerTexts();
    await dialog.getByRole('button', { name: 'Close' }).click();
    await expect(dialog).toBeHidden();
    const value = (line: string): string => line.slice(line.indexOf(':') + 1).trim();
    return { from: value(from), phone: value(phone), email: value(email), subject: title, body };
  }
}
```

```ts
// tests/e2e/inbox.spec.ts
import { buildMessage } from '../../data/factories/roomFactory.ts';
import { MessagesPage } from '../../pages/admin/MessagesPage.ts';
import { expect, test } from '../../fixtures/test.ts';

test('API -> UI -> API: el admin lee un mensaje y queda marcado como leído', async ({ api, page }) => {
  const message = buildMessage();
  await api.sendMessage(message);
  try {
    const inbox = await new MessagesPage(page).open();
    expect(await inbox.read(message.subject)).toEqual({
      from: message.name,
      phone: message.phone,
      email: message.email,
      subject: message.subject,
      body: message.description,
    });
    // Abrir el modal tiene un efecto en el backend: el mensaje pasa a read=true.
    await expect.poll(async () => (await api.findMessageBySubject(message.subject))?.read).toBe(true);
  } finally {
    const stored = await api.findMessageBySubject(message.subject);
    if (stored !== undefined) await api.deleteMessage(stored.id);
  }
});
```

El test vive en `tests/e2e/`, así que pertenece al proyecto `ui` y recibe el `storageState` del administrador.

</details>

#### Ejercicio 3 (avanzado): quality gate sobre las métricas

Escribe `scripts/quality-gate.ts`: lee `metrics/metrics.json` y termina con código 1 si el pass rate es menor que `MIN_PASS_RATE` o si hay más tests flaky que `MAX_FLAKY` (variables de entorno, validadas con Zod). Añádelo al job `test` del workflow.

**Criterios de verificación:**
- Con las métricas reales de una ejecución verde: `Quality gate OK` y código 0.
- Con `{"total":10,"passed":8,"failed":1,"flaky":1,"skipped":0,"passRate":0.889}` y `MIN_PASS_RATE=0.95`: lista los dos problemas y termina con código 1.
- `MIN_PASS_RATE=abc` debe fallar con un error de validación, no desactivar el gate en silencio.

<details>
<summary>Solución</summary>

```ts
// scripts/quality-gate.ts
import { readFile } from 'node:fs/promises';
import { z } from 'zod';
import { METRICS_FILE } from '../core/config/paths.ts';

// Umbrales configurables por variables de entorno (validados: un typo no desactiva el gate).
const Thresholds = z.object({
  MIN_PASS_RATE: z.coerce.number().min(0).max(1).default(1),
  MAX_FLAKY: z.coerce.number().int().nonnegative().default(0),
});

const MetricsSchema = z.object({
  total: z.number(),
  passed: z.number(),
  failed: z.number(),
  flaky: z.number(),
  skipped: z.number(),
  passRate: z.number(),
});

const thresholds = Thresholds.parse(process.env);
const metrics = MetricsSchema.parse(JSON.parse(await readFile(process.argv[2] ?? METRICS_FILE, 'utf8')));

const problems: string[] = [];
if (metrics.passRate < thresholds.MIN_PASS_RATE) {
  problems.push(`pass rate ${metrics.passRate} < mínimo ${thresholds.MIN_PASS_RATE}`);
}
if (metrics.flaky > thresholds.MAX_FLAKY) {
  problems.push(`${metrics.flaky} test(s) flaky > máximo ${thresholds.MAX_FLAKY}`);
}

if (problems.length > 0) {
  console.error(`Quality gate FALLÓ:\n- ${problems.join('\n- ')}`);
  process.exitCode = 1;
} else {
  console.log(`Quality gate OK: ${metrics.passed}/${metrics.total} aprobados, ${metrics.flaky} flaky.`);
}
```

Salidas reales:

```text
Quality gate OK: 5/5 aprobados, 0 flaky.
```

```text
Quality gate FALLÓ:
- pass rate 0.889 < mínimo 0.95
- 1 test(s) flaky > máximo 0
```

Paso nuevo en el job `test`, después de Playwright (`always()` para evaluar también ejecuciones rojas):

```yaml
      - name: Quality gate
        if: ${{ always() }}
        env:
          MIN_PASS_RATE: '0.95'
          MAX_FLAKY: '1'
        run: npx tsx scripts/quality-gate.ts
```

</details>

#### Ejercicio 4 (reto): guardarraíl para el código generado por IA

Los agentes de Claude Code generan tests rápido, pero no siempre respetan `CLAUDE.md`. Escribe `scripts/check-conventions.ts`, que recorra `tests/**/*.spec.ts` y falle si encuentra: `waitForTimeout`, `.only`, XPath posicional o, en `tests/ui`, `tests/api` y `tests/e2e`, un import de `test` desde `@playwright/test` en lugar de `fixtures/test.ts`. Debe indicar archivo, línea y regla.

**Criterios de verificación:**
- Sobre el proyecto actual: `Convenciones OK` y código 0.
- Sobre un test "generado" con las cuatro malas prácticas: cuatro violaciones con su línea y código 1.

<details>
<summary>Solución</summary>

```ts
// scripts/check-conventions.ts
import { glob, readFile } from 'node:fs/promises';

interface Rule {
  id: string;
  pattern: RegExp;
  message: string;
  appliesTo?: RegExp;
}

// Las mismas reglas de CLAUDE.md, ahora verificables: el código generado por IA pasa por aquí.
const RULES: Rule[] = [
  { id: 'no-wait-timeout', pattern: /\.waitForTimeout\(/, message: 'usa aserciones web-first o expect.poll en lugar de waitForTimeout' },
  { id: 'no-only', pattern: /\b(test|describe)(\.describe)?\.only\(/, message: 'quita .only antes de subir el código' },
  { id: 'no-positional-xpath', pattern: /xpath=.*\[\d+\]/, message: 'evita XPath posicional; usa getByRole/getByTestId' },
  {
    id: 'use-project-fixtures',
    pattern: /from '@playwright\/test'/,
    appliesTo: /^tests\/(ui|api|e2e)\//,
    message: "importa test/expect desde fixtures/test.ts, no desde '@playwright/test'",
  },
];

const violations: string[] = [];
for await (const file of glob('tests/**/*.spec.ts')) {
  const lines = (await readFile(file, 'utf8')).split('\n');
  for (const rule of RULES) {
    if (rule.appliesTo !== undefined && !rule.appliesTo.test(file)) continue;
    lines.forEach((line, index) => {
      if (rule.pattern.test(line)) violations.push(`${file}:${index + 1} [${rule.id}] ${rule.message}`);
    });
  }
}

if (violations.length > 0) {
  console.error(`${violations.length} violación(es) de convenciones:\n${violations.join('\n')}`);
  process.exitCode = 1;
} else {
  console.log('Convenciones OK');
}
```

`glob` de `node:fs/promises` es nativo en Node.js 22 o superior. Salida real con un archivo `tests/ui/generated-bad.spec.ts` que tenía las cuatro malas prácticas:

```text
4 violación(es) de convenciones:
tests/ui/generated-bad.spec.ts:6 [no-wait-timeout] usa aserciones web-first o expect.poll en lugar de waitForTimeout
tests/ui/generated-bad.spec.ts:4 [no-only] quita .only antes de subir el código
tests/ui/generated-bad.spec.ts:7 [no-positional-xpath] evita XPath posicional; usa getByRole/getByTestId
tests/ui/generated-bad.spec.ts:2 [use-project-fixtures] importa test/expect desde fixtures/test.ts, no desde '@playwright/test'
```

Para que corra en cada PR, añádelo al job `test` antes de Playwright (`- run: npx tsx scripts/check-conventions.ts`) y menciónalo en `CLAUDE.md` para que el propio agente lo ejecute al terminar.

</details>

---

## Módulo 21: Assignments de certificación de grado Staff

Este módulo no enseña una API nueva: comprueba que sabes **combinar** todo lo anterior bajo restricciones reales. Cada assignment reproduce un problema que un Staff SDET enfrenta en una empresa: autenticación que no escala, pruebas inestables que nadie entiende, contratos de red frágiles, deuda de accesibilidad, pipelines lentos y fallos que se acumulan sin triage.

> **Nota:** Todas las soluciones de referencia de este módulo se ejecutaron con @playwright/test 1.65.1, Node.js 26.13.1 y TypeScript 7.0.2 contra los sitios públicos indicados. Si un sitio cambia, el ejercicio sigue siendo válido: adapta el localizador y conserva el criterio.

### 21.1 Cómo funciona la certificación

**Concepto.** Un ingeniero de nivel Staff no se mide por cuántos tests escribe, sino por las **decisiones** que toma y por cómo las justifica: qué aisló, qué paralelizó, qué dejó fuera y por qué. Por eso cada assignment pide código **y** un documento de decisiones.

**Formato de cada assignment:**

| Sección | Contenido |
|---|---|
| Contexto | El problema de negocio, tal como lo plantearía un equipo real |
| Entregables | Lo que debes entregar: código, configuración, documento de decisiones (ADR) y evidencias |
| Restricciones | Reglas no negociables; romper una anula el criterio afectado |
| Rúbrica | Criterios con cuatro niveles y puntos; cada assignment suma 100 |
| Solución de referencia | Un esqueleto verificado que muestra el nivel esperado, no la única respuesta válida |

**Niveles de la rúbrica:**

| Nivel | Significado |
|---|---|
| Insuficiente | No cumple el criterio o lo cumple por casualidad |
| En desarrollo | Funciona en el caso feliz, pero no resiste paralelismo, reintentos o cambios |
| Competente | Correcto, estable y legible; lo aprobaría un revisor senior |
| Staff | Además anticipa fallos, mide, documenta las decisiones y deja el sistema más fácil de operar |

**Calificación:** cada assignment vale 100 puntos. Se aprueba con **75** o más en cada uno, y se obtiene **distinción** con un promedio de **90** o más. Un assignment con una restricción rota se califica sobre los criterios que no dependen de ella.

**Evidencias mínimas en cada entrega:**

- Reporte HTML (o blob unificado) de la última ejecución.
- Trace de al menos un fallo analizado (`trace.zip`).
- Un archivo `DECISIONS.md` con formato ADR: contexto, opciones consideradas, decisión y consecuencias.

#### Calificación final ponderada

Las rúbricas de cada assignment miden **qué** entregaste. La certificación agrega una segunda lectura, transversal: con la evidencia de **todas** las entregas, el evaluador califica de 0 a 100 cinco dimensiones del trabajo de un Staff SDET, y la nota final es su promedio ponderado.

| Dimensión | Peso | Qué se evalúa | Evidencia típica |
|---|---|---|---|
| Arquitectura | 30 % | Separación `core/` / `pages/` / `tests/`, fixtures con el ámbito correcto, patrones justificados | Árbol del proyecto, `DECISIONS.md`, fixtures |
| Robustez | 25 % | Cero esperas fijas, aislamiento de datos y sesiones, resistencia a reintentos y paralelismo | `--repeat-each`, traces, ejecución con varios workers |
| Tipado | 20 % | `strict` sin `any`, esquemas Zod en las fronteras (API, entorno, IA), tipos del SDK en lugar de interfaces propias | `npx tsc` en 0 errores, esquemas |
| Observabilidad | 15 % | Logs estructurados con correlación, `test.step`, adjuntos y reportes que explican el fallo | Reporte HTML/Allure, logs JSON |
| CI/CD | 10 % | Pipeline reproducible, sharding, reporte unificado, caché y secretos bien gestionados | Workflow, ejecución de los shards |

**Reglas:** se aprueba con **75** o más de nota ponderada **y** ninguna dimensión por debajo de **60**; la distinción exige **90** o más con el mismo mínimo por dimensión. El mínimo existe para que un punto fuerte no oculte un hueco grave: un framework brillante sin pipeline no está listo para producción.

```ts
// scripts/certification-score.ts
import assert from 'node:assert/strict';

export const WEIGHTS = {
  architecture: 0.3,
  robustness: 0.25,
  typing: 0.2,
  observability: 0.15,
  cicd: 0.1,
} as const;

export type Dimension = keyof typeof WEIGHTS;
export type DimensionScores = Record<Dimension, number>; // cada una de 0 a 100

export interface CertificationResult {
  weighted: number;
  passed: boolean;
  distinction: boolean;
  weakest: Dimension;
}

const MIN_PER_DIMENSION = 60; // ninguna dimensión puede quedar por debajo
const PASS = 75;
const DISTINCTION = 90;

export function scoreCertification(scores: DimensionScores): CertificationResult {
  const dimensions = Object.keys(WEIGHTS) as Dimension[];
  for (const dimension of dimensions) {
    const value = scores[dimension];
    if (!Number.isFinite(value) || value < 0 || value > 100) {
      throw new RangeError(`${dimension} debe estar entre 0 y 100 (recibido: ${value})`);
    }
  }
  // Se redondea a un decimal para que 0.1 + 0.2 no deje residuos de punto flotante en el acta.
  const weighted = Math.round(dimensions.reduce((sum, d) => sum + scores[d] * WEIGHTS[d], 0) * 10) / 10;
  const weakest = dimensions.reduce((min, d) => (scores[d] < scores[min] ? d : min));
  const floorOk = scores[weakest] >= MIN_PER_DIMENSION;
  return { weighted, passed: weighted >= PASS && floorOk, distinction: weighted >= DISTINCTION && floorOk, weakest };
}

// Los pesos deben sumar exactamente 100 %.
assert.equal(Math.round(Object.values(WEIGHTS).reduce((a, b) => a + b, 0) * 100), 100);

const candidates: Record<string, DimensionScores> = {
  'Ana (equilibrada)': { architecture: 85, robustness: 80, typing: 90, observability: 75, cicd: 70 },
  'Luis (sin CI/CD)': { architecture: 95, robustness: 90, typing: 95, observability: 90, cicd: 40 },
  'Marta (distinción)': { architecture: 95, robustness: 92, typing: 90, observability: 88, cicd: 85 },
};
for (const [name, scores] of Object.entries(candidates)) {
  const r = scoreCertification(scores);
  const verdict = r.distinction ? 'APROBADO CON DISTINCIÓN' : r.passed ? 'APROBADO' : 'NO APROBADO';
  console.log(`${name}: ${r.weighted.toFixed(1)} -> ${verdict} (dimensión más débil: ${r.weakest})`);
}
```

Salida real de `npx tsx scripts/certification-score.ts`:

```text
Ana (equilibrada): 81.8 -> APROBADO (dimensión más débil: cicd)
Luis (sin CI/CD): 87.5 -> NO APROBADO (dimensión más débil: cicd)
Marta (distinción): 91.2 -> APROBADO CON DISTINCIÓN (dimensión más débil: cicd)
```

Luis tiene la nota ponderada más alta de los dos primeros, pero no aprueba: su 40 en CI/CD está por debajo del mínimo de 60.

---

### 21.2 Assignment 1: Autenticación a escala con aislamiento por worker

**Contexto.** La suite de e-commerce tiene 600 tests. Hoy todos hacen login por la UI en un `beforeEach`: el login representa el 40% del tiempo total, y cuando dos tests paralelos usan la misma cuenta, el carrito de uno aparece en el otro. Debes eliminar el login repetido sin perder aislamiento.

**Sitio:** https://www.saucedemo.com (contraseña común `secret_sauce`; cuentas `standard_user`, `visual_user`, `error_user`, `performance_glitch_user`).

**Entregables:**

1. Un fixture de **worker** que autentique una vez por worker, guarde el `storageState` y lo inyecte en todos los tests de ese worker.
2. Una cuenta **distinta** por worker (`workerInfo.parallelIndex`).
3. Una estrategia para los pocos tests que sí comparten un recurso que no admite concurrencia (por ejemplo, preferencias globales de una cuenta).
4. `DECISIONS.md` explicando por qué worker y no `globalSetup`, y qué pasa cuando hay más workers que cuentas.

**Restricciones:**

- Ningún test puede navegar a la página de login, salvo el propio fixture.
- Prohibido `test.describe.configure({ mode: 'serial' })` para resolver la concurrencia.
- El fixture debe soportar cuentas lentas sin aumentar el timeout global.

**Rúbrica:**

| Criterio | Insuficiente (0) | En desarrollo | Competente | Staff | Máx. |
|---|---|---|---|---|---|
| Reutilización de sesión | Login en cada test | `globalSetup` con una sola cuenta | Fixture de worker con `storageState` (20) | Además invalida y regenera el estado si caduca (30) | 30 |
| Aislamiento entre workers | Cuentas compartidas | Cuenta por archivo | Cuenta por `parallelIndex` (15) | Detecta y documenta el caso "más workers que cuentas" (25) | 25 |
| Recursos compartidos | Sin estrategia | `serial` o `workers: 1` | `lock` con nombre en los tests afectados (10) | `lock` + evidencia de que no hay solapamiento (20) | 20 |
| Robustez | Timeouts globales inflados | `waitForTimeout` | Timeout explícito solo en el paso lento (10) | Además lo justifica con datos medidos (15) | 15 |
| Documento de decisiones | No existe | Describe el código | Explica la decisión (5) | Compara alternativas y consecuencias (10) | 10 |

**Solución de referencia: el fixture.**

```ts
// fixtures/worker-auth.ts
import fs from 'node:fs';
import path from 'node:path';
import { test as base, expect } from '@playwright/test';

// Una cuenta distinta por worker: los tests paralelos nunca comparten sesión.
const ACCOUNTS = ['standard_user', 'visual_user', 'error_user', 'performance_glitch_user'] as const;

type WorkerFixtures = { workerAccount: string; workerStorageState: string };

export const test = base.extend<{}, WorkerFixtures>({
  workerAccount: [
    async ({}, use, workerInfo) => {
      const account = ACCOUNTS[workerInfo.parallelIndex % ACCOUNTS.length];
      if (account === undefined) throw new Error('No hay cuentas configuradas');
      await use(account);
    },
    { scope: 'worker' },
  ],

  workerStorageState: [
    async ({ browser, workerAccount }, use, workerInfo) => {
      const file = path.join(workerInfo.project.outputDir, '.auth', `${workerAccount}.json`);
      if (!fs.existsSync(file)) {
        // storageState: undefined evita heredar el estado del propio fixture (recursión).
        const page = await browser.newPage({ storageState: undefined });
        await page.goto('https://www.saucedemo.com/');
        await page.getByPlaceholder('Username').fill(workerAccount);
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button', { name: 'Login' }).click();
        // performance_glitch_user tarda más de 5 s en entrar: el timeout explícito es parte del contrato.
        await expect(page.getByText('Products', { exact: true })).toBeVisible({ timeout: 15_000 });
        await page.context().storageState({ path: file });
        await page.close();
      }
      await use(file);
    },
    { scope: 'worker' },
  ],

  // Sobrescribe la opción integrada: cada test del worker arranca ya autenticado.
  storageState: ({ workerStorageState }, use) => use(workerStorageState),
});

export { expect };
```

**Bajo el capó.** El fixture `workerStorageState` vive mientras vive el proceso worker. La primera vez que un test del worker lo pide, abre una página **sin** estado (por eso `storageState: undefined`: sin él, la nueva página intentaría usar el propio fixture y se crearía una dependencia circular), hace login y guarda cookies y `localStorage` en un archivo. A partir de ahí, la opción integrada `storageState` se sobrescribe para todos los tests del worker: cada test recibe un contexto **nuevo** (aislado), pero ya autenticado.

```ts
// tests/modulo-21/worker-auth.spec.ts
import { test, expect } from '../../fixtures/worker-auth.ts';

test.describe.configure({ mode: 'parallel' });

for (const n of [1, 2, 3, 4]) {
  test(`inventario visible sin pasar por el login #${n}`, async ({ page, workerAccount }) => {
    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
    test.info().annotations.push({ type: 'account', description: workerAccount });
  });
}
```

> **Nota:** Durante la verificación, la primera versión del fixture falló con la cuenta `performance_glitch_user`, que tarda más de 5 segundos en entrar, mientras que `expect` espera 5 000 ms por defecto. La solución correcta no es subir el timeout global, sino declarar `{ timeout: 15_000 }` solo en el paso que lo necesita, y dejarlo comentado.

**Solución de referencia: recursos compartidos con `lock`.** Playwright 1.65 permite declarar candados con nombre en los detalles del test. Los tests que comparten el nombre **nunca** se ejecutan a la vez, aunque estén en archivos o proyectos distintos; el resto de la suite sigue en paralelo. Existe además el candado integrado `-exclusive-`, que ejecuta el test solo cuando no hay ningún otro corriendo. El Ejercicio 5 de este módulo pide demostrarlo con evidencia.

---

### 21.3 Assignment 2: Análisis forense de un test inestable

**Contexto.** Un test pasa en local y falla 1 de cada 5 veces en CI. El equipo propone `retries: 3` "y listo". Tu trabajo es demostrar la causa raíz con evidencia y eliminarla, no esconderla.

**Sitio:** https://the-internet.herokuapp.com/dynamic_loading/2 (al pulsar *Start*, aparece una barra de carga y el texto `Hello World!` llega unos 5 segundos después).

**Entregables:**

1. Reproducir la inestabilidad de forma determinista (sin depender de la suerte).
2. Un informe forense: trace del fallo, línea exacta, por qué falla y por qué a veces pasa.
3. La corrección con aserciones web-first, sin `waitForTimeout`.
4. Un argumento cuantitativo de por qué `retries` no es la solución.

**Restricciones:**

- Prohibido `waitForTimeout` en la versión corregida.
- Prohibido aumentar `retries` como corrección.
- La versión inestable debe quedar en el repositorio, marcada con `test.fail`, como documentación ejecutable.

**Rúbrica:**

| Criterio | Insuficiente (0) | En desarrollo | Competente | Staff | Máx. |
|---|---|---|---|---|---|
| Reproducción | No logra reproducir | Reproduce "a veces" | Reproduce con `--repeat-each` y `--workers` (15) | Reproducción determinista y explicada (25) | 25 |
| Diagnóstico | Opinión sin evidencia | Mensaje de error | Trace y línea exacta (15) | Explica la carrera entre el test y la app con la línea de tiempo del trace (25) | 25 |
| Corrección | `waitForTimeout` mayor | Reintentos | Aserción web-first (20) | Espera el estado intermedio y el final, con timeouts justificados (30) | 30 |
| Comunicación | Sin informe | Informe sin datos | Informe con evidencia (10) | Incluye la regla de equipo que evita la recurrencia (20) | 20 |

**Solución de referencia.**

```ts
// tests/modulo-21/flaky-forensics.spec.ts
import { test, expect } from '@playwright/test';

const URL = 'https://the-internet.herokuapp.com/dynamic_loading/2';

// ❌ Versión inestable: apuesta a que 1 s basta y lee el estado una sola vez.
test('versión inestable (falla a propósito)', async ({ page }) => {
  test.fail(true, 'Demuestra la carrera: el texto tarda unos 5 s en aparecer');
  await page.goto(URL);
  await page.getByRole('button', { name: 'Start' }).click();
  await page.waitForTimeout(1000);
  expect(await page.locator('#finish').isVisible()).toBe(true);
});

// ✅ Versión estable: aserción web-first que reintenta hasta cumplirse.
test('versión estable', async ({ page }) => {
  await page.goto(URL);
  await page.getByRole('button', { name: 'Start' }).click();
  await expect(page.locator('#loading')).toBeHidden({ timeout: 15_000 });
  await expect(page.locator('#finish')).toHaveText('Hello World!');
});
```

**Bajo el capó.** La versión inestable comete dos errores. `waitForTimeout(1000)` apuesta a un tiempo fijo, y `isVisible()` lee el estado **una sola vez**: no reintenta. Si la red va rápida y el servidor responde en menos de 1 segundo, pasa; si no, falla. La versión estable usa `toBeHidden` y `toHaveText`, que reintentan hasta cumplirse o agotar su timeout, así que se sincronizan con la aplicación en lugar de adivinar.

`test.fail(true, ...)` invierte el resultado esperado: el test "pasa" cuando falla. Así la carrera queda documentada y protegida. Si alguien la "arregla" por accidente, el test empieza a fallar y obliga a revisarla.

**Por qué `retries` no es la corrección.** Si un test falla con probabilidad *p* por intento, con *r* reintentos el pipeline solo lo ve fallar con probabilidad *p*<sup>r+1</sup>. Con *p* = 0.2 y `retries: 3`, el fallo visible baja a 0.16%, pero el bug sigue ahí, el tiempo de ejecución crece con cada reintento, y Playwright lo reporta como **flaky**, no como sano.

---

### 21.4 Assignment 3: Contratos de red y mocking

**Contexto.** El frontend depende de una API inestable en el entorno de pruebas. El equipo quiere pruebas de UI que no dependan del backend, pero sin perder la capacidad de detectar cambios reales en la respuesta.

**Sitio:** https://demo.playwright.dev/api-mocking/ (lista frutas obtenidas de `/api/v1/fruits`).

**Entregables:**

1. Un test con respuesta **totalmente simulada** (`route.fulfill`).
2. Un test que **modifique** la respuesta real (`route.fetch` + `fulfill`).
3. Un test de **fallo del backend** que documente el comportamiento actual de la UI.
4. Una propuesta de estrategia: qué se simula, qué no, y cómo se detecta que el mock quedó desactualizado.

**Restricciones:**

- Ningún `waitForTimeout`; la sincronización debe apoyarse en aserciones web-first o en `waitForResponse`.
- El patrón de URL debe ser específico (`**/api/v1/fruits`), no `**/*`.

**Rúbrica:**

| Criterio | Insuficiente (0) | En desarrollo | Competente | Staff | Máx. |
|---|---|---|---|---|---|
| Simulación completa | No intercepta | Intercepta pero no verifica | `fulfill` + aserción de la lista exacta (15) | Además valida el esquema del mock (20) | 20 |
| Modificación de la respuesta real | No existe | Reemplaza la respuesta | `route.fetch` + agrega datos (15) | Conserva headers y estado de la respuesta original (20) | 20 |
| Escenarios de fallo | No existen | Solo `abort` | 500 con evidencia en la UI (15) | Detecta y documenta brechas de producto (25) | 25 |
| Sincronización | Esperas fijas | Esperas por carga | Web-first (10) | `waitForResponse` + estado de la UI (15) | 15 |
| Estrategia | Sin documento | Lista de mocks | Criterios de qué simular (10) | Plan de detección de mocks desactualizados con pruebas de contrato (20) | 20 |

**Solución de referencia.**

```ts
// tests/modulo-21/network-contract.spec.ts
import { test, expect } from '@playwright/test';

const APP = 'https://demo.playwright.dev/api-mocking/';
const FRUITS_API = '**/api/v1/fruits';

test('fulfill: la UI muestra exactamente los datos simulados', async ({ page }) => {
  await page.route(FRUITS_API, (route) =>
    route.fulfill({ json: [{ name: 'Mango', id: 1 }, { name: 'Guayaba', id: 2 }] }),
  );
  await page.goto(APP);
  await expect(page.getByRole('listitem')).toHaveText(['Mango', 'Guayaba']);
});

test('fetch + modificación: se agrega un elemento a la respuesta real', async ({ page }) => {
  await page.route(FRUITS_API, async (route) => {
    const response = await route.fetch();
    const fruits = (await response.json()) as Array<{ name: string; id: number }>;
    await route.fulfill({ response, json: [...fruits, { name: 'Pitahaya', id: 999 }] });
  });
  await page.goto(APP);
  await expect(page.getByRole('listitem').last()).toHaveText('Pitahaya');
  await expect(page.getByRole('listitem')).not.toHaveCount(0);
});

test('fallo del backend: la app no tiene estado de error (brecha de producto)', async ({ page }) => {
  test.info().annotations.push({
    type: 'product-gap',
    description: 'Ante un 500 la UI se queda en "Loading..." sin mensaje de error ni reintento',
  });
  await page.route(FRUITS_API, (route) => route.fulfill({ status: 500, body: 'Internal Server Error' }));
  const apiCall = page.waitForResponse(FRUITS_API);
  await page.goto(APP);
  expect((await apiCall).status()).toBe(500);
  // Documenta el comportamiento actual: si el equipo agrega un estado de error, este test avisará.
  await expect(page.getByText('Loading...')).toBeVisible();
  await expect(page.getByRole('listitem')).toHaveCount(0);
});
```

**Hallazgo real de la verificación.** Al simular un `500` (y también al abortar la petición), la aplicación se queda en `Loading...` indefinidamente: no tiene estado de error ni reintento. Un nivel Staff no esconde esto: lo convierte en un test que documenta el comportamiento actual con una anotación `product-gap`, y lo reporta al equipo de producto. Si algún día agregan un mensaje de error, el test fallará y obligará a actualizar la expectativa.

`route.fulfill({ response, json })` reutiliza el estado y los headers de la respuesta real y solo reemplaza el cuerpo: así la modificación no rompe, por ejemplo, el `content-type`.

---

### 21.5 Assignment 4: Datos de prueba vía API con limpieza garantizada

**Contexto.** Los tests E2E crean reservas por la UI y nunca las borran. El entorno acumula miles de registros, y las búsquedas de los tests empiezan a encontrar datos de otros tests.

**Sitio:** https://restful-booker.herokuapp.com (API pública; credenciales `admin` / `password123`).

**Entregables:**

1. Un cliente de API tipado, con validación de esquema en cada respuesta.
2. Un fixture de worker que obtenga **un token por worker**.
3. Un fixture de test que cree datos únicos y los **borre siempre**, aunque el test falle.
4. Evidencia de que dos workers en paralelo no se pisan.

**Restricciones:**

- Ninguna credencial escrita en los tests; solo en el fixture (en un proyecto real, desde variables de entorno).
- La limpieza no puede depender de que el test termine bien.
- Cada respuesta se valida con Zod; nada de `any`.

**Rúbrica:**

| Criterio | Insuficiente (0) | En desarrollo | Competente | Staff | Máx. |
|---|---|---|---|---|---|
| Cliente tipado | Llamadas sueltas | Tipos sin validación | Zod en cada respuesta (15) | Errores con mensajes que explican el contrato roto (20) | 20 |
| Autenticación | Token por test | Token global en archivo | Token por worker (15) | Además lo renueva al expirar (20) | 20 |
| Limpieza | No borra | Borra en `afterEach` | Borra en el teardown del fixture (20) | Verifica el estado del borrado y reporta fugas (25) | 25 |
| Aislamiento de datos | Datos fijos | Datos aleatorios | Datos únicos por worker y tiempo (10) | Prefijo rastreable para auditoría (15) | 15 |
| Evidencia | Ninguna | Un test | Ejecución paralela (10) | Ejecución paralela + reporte de recursos creados y borrados (20) | 20 |

**Solución de referencia.**

```ts
// fixtures/booker-api.ts
import { test as base, expect, request, type APIRequestContext } from '@playwright/test';
import { z } from 'zod';

const BookingSchema = z.object({
  firstname: z.string(),
  lastname: z.string(),
  totalprice: z.number(),
  depositpaid: z.boolean(),
  bookingdates: z.object({ checkin: z.string(), checkout: z.string() }),
  additionalneeds: z.string().optional(),
});
export type Booking = z.infer<typeof BookingSchema>;

const CreatedSchema = z.object({ bookingid: z.number(), booking: BookingSchema });

export class BookerApi {
  constructor(private readonly api: APIRequestContext, private readonly token: string) {}

  async create(booking: Booking): Promise<number> {
    const res = await this.api.post('/booking', { data: booking });
    expect(res, 'POST /booking debe responder 2xx').toBeOK();
    return CreatedSchema.parse(await res.json()).bookingid;
  }

  async get(id: number): Promise<Booking> {
    const res = await this.api.get(`/booking/${id}`);
    expect(res).toBeOK();
    return BookingSchema.parse(await res.json());
  }

  async remove(id: number): Promise<number> {
    const res = await this.api.delete(`/booking/${id}`, { headers: { Cookie: `token=${this.token}` } });
    return res.status();
  }
}

type Fixtures = { booking: { id: number; data: Booking } };
type WorkerFixtures = { bookerApi: BookerApi };

export const test = base.extend<Fixtures, WorkerFixtures>({
  // Un token por worker: se pide una vez y se reutiliza en todos sus tests.
  bookerApi: [
    async ({}, use) => {
      const api = await request.newContext({ baseURL: 'https://restful-booker.herokuapp.com' });
      const auth = await api.post('/auth', { data: { username: 'admin', password: 'password123' } });
      const { token } = z.object({ token: z.string() }).parse(await auth.json());
      await use(new BookerApi(api, token));
      await api.dispose();
    },
    { scope: 'worker' },
  ],

  // Datos propios por test, con limpieza garantizada aunque el test falle.
  booking: async ({ bookerApi }, use, testInfo) => {
    const data: Booking = {
      firstname: 'QA',
      lastname: `worker-${testInfo.parallelIndex}-${Date.now()}`,
      totalprice: 150,
      depositpaid: true,
      bookingdates: { checkin: '2026-12-01', checkout: '2026-12-05' },
      additionalneeds: 'Desayuno',
    };
    const id = await bookerApi.create(data);
    await use({ id, data });
    expect(await bookerApi.remove(id), 'DELETE /booking/:id').toBe(201);
  },
});

export { expect };
```

```ts
// tests/modulo-21/booker-api.spec.ts
import { test, expect } from '../../fixtures/booker-api.ts';

test.describe.configure({ mode: 'parallel' });

test('la reserva creada se puede leer con el mismo contenido', async ({ bookerApi, booking }) => {
  expect(await bookerApi.get(booking.id)).toEqual(booking.data);
});

test('cada test recibe su propia reserva', async ({ booking }) => {
  expect(booking.data.lastname).toMatch(/^worker-\d+-\d+$/);
});
```

**Bajo el capó.** Todo lo que el fixture `booking` ejecuta después de `await use(...)` es su **teardown**: Playwright lo corre cuando el test termina, haya pasado o fallado. Por eso el borrado va ahí y no en el cuerpo del test.

> **Nota:** restful-booker responde `201 Created` a un `DELETE` exitoso, no `200` ni `204`. Es una peculiaridad real de esta API, y por eso el fixture compara el estado exacto en lugar de usar `toBeOK()` a ciegas: un contrato se verifica tal como es, no como "debería" ser.

---

### 21.6 Assignment 5: Calidad visual y accesibilidad como puertas de calidad

**Contexto.** El producto debe cumplir WCAG 2.1 AA. Ya hay deuda de accesibilidad conocida que no se puede arreglar este trimestre. El equipo quiere bloquear **regresiones nuevas** sin bloquear el pipeline por la deuda existente, y además detectar cambios visuales no intencionales.

**Sitios:** https://demoqa.com/text-box (accesibilidad) y https://www.saucedemo.com (visual y estructura ARIA).

**Entregables:**

1. Un escaneo con `@axe-core/playwright` filtrado a WCAG 2.1 A y AA.
2. Una lista de deuda conocida (regla + selector) que no bloquee, y que **obligue** a retirarla cuando se corrija.
3. Una aserción de estructura con `toMatchAriaSnapshot`.
4. Una aserción visual con `toHaveScreenshot` y una estrategia de baselines para CI en Linux.

**Restricciones:**

- Las violaciones nuevas deben hacer fallar el test con un mensaje que las liste.
- El resultado completo de axe se adjunta al reporte.
- Los baselines visuales de CI se generan en el mismo sistema operativo que CI (contenedor Docker oficial).

**Rúbrica:**

| Criterio | Insuficiente (0) | En desarrollo | Competente | Staff | Máx. |
|---|---|---|---|---|---|
| Escaneo de accesibilidad | No existe | Escaneo sin filtro de normas | Etiquetas WCAG 2.1 AA (15) | Escaneo por estados de la UI, no solo la carga inicial (20) | 20 |
| Gestión de deuda | Desactiva reglas enteras | Lista solo por regla | Regla + selector (15) | Además falla cuando la deuda se corrige, para retirarla (25) | 25 |
| Estructura ARIA | No existe | Snapshot de toda la página | Snapshot del componente (10) | Snapshot mínimo y estable, con justificación (15) | 15 |
| Regresión visual | No existe | Screenshot sin tolerancia | `toHaveScreenshot` con tolerancia justificada (15) | Enmascara zonas dinámicas y documenta umbrales (20) | 20 |
| Estrategia de baselines | Baselines del portátil | Baselines manuales | Baselines generados en Docker (10) | Proceso de actualización con revisión (20) | 20 |

**Solución de referencia.**

```ts
// tests/modulo-21/a11y-visual.spec.ts
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';

// Deuda conocida y aprobada: regla + selector. Todo lo que no esté aquí es una regresión.
const KNOWN_VIOLATIONS = [
  'image-alt::img',
  'label::#permanentAddress',
  'link-name::a[href$="demoqa.com"]',
];

test('demoqa text-box: ninguna violación WCAG 2.1 AA nueva', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box', { waitUntil: 'domcontentloaded' });
  await expect(page.getByPlaceholder('Full Name')).toBeVisible();

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();

  const found = results.violations.flatMap((v) => v.nodes.map((n) => `${v.id}::${n.target.join(' ')}`));
  await test.info().attach('axe-violations.json', {
    body: JSON.stringify(results.violations, null, 2),
    contentType: 'application/json',
  });

  expect(found.filter((f) => !KNOWN_VIOLATIONS.includes(f)), 'violaciones nuevas').toEqual([]);
  // Deuda pagada: si una violación conocida desaparece, hay que sacarla de la lista.
  expect(KNOWN_VIOLATIONS.filter((k) => !found.includes(k)), 'deuda ya resuelta').toEqual([]);
});

test('saucedemo login: estructura accesible y aspecto visual', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await expect(page.locator('form')).toMatchAriaSnapshot(`
    - form "Login":
      - textbox "Username"
      - textbox "Password"
      - button "Login"
  `);
  await expect(page).toHaveScreenshot('saucedemo-login.png', { fullPage: true, maxDiffPixelRatio: 0.01 });
});
```

**Datos reales de la verificación.**

- En la página de login y en el inventario de saucedemo, axe no reportó violaciones WCAG 2.1 AA.
- En `demoqa.com/text-box` reportó tres violaciones estables en ejecuciones repetidas: `image-alt` (crítica) en `img`, `label` (crítica) en `#permanentAddress` y `link-name` (grave) en `a[href$="demoqa.com"]`. Son la deuda conocida del ejemplo.
- La primera ejecución con `--update-snapshots=all` creó el baseline `saucedemo-login-chromium-darwin.png`. El sufijo `darwin` indica que se generó en macOS: en CI con Linux ese archivo **no** se usa, y Playwright buscará uno con sufijo `linux`. Por eso los baselines de CI se generan dentro del contenedor `mcr.microsoft.com/playwright:v1.65.1-noble`.

La segunda aserción, `KNOWN_VIOLATIONS.filter(...)`, es la que convierte la lista en deuda **viva**: si alguien corrige un problema, el test falla hasta que se retire de la lista. Sin ella, las listas de excepciones solo crecen.

---

### 21.7 Assignment 6: Pipeline de CI con sharding y reporte unificado

**Contexto.** La suite tarda 45 minutos en un solo runner. El objetivo es bajar de 15 minutos con un reporte HTML **único** por ejecución, y sin descargar navegadores en cada job.

**Entregables:**

1. Un workflow de GitHub Actions con una matriz de 3 shards.
2. Cada shard publica su `blob report`; un job final los une con `merge-reports`.
3. Ejecución dentro del contenedor oficial de Playwright de la misma versión que el proyecto.
4. Un reporter de estabilidad que publique la tasa de tests inestables (Ejercicio 2).
5. Instrucciones para reproducir el sharding en local.

**Restricciones:**

- La versión de la imagen Docker debe coincidir exactamente con la de `@playwright/test`.
- El job de unión debe ejecutarse aunque falle un shard.
- `forbidOnly` activo en CI.

**Rúbrica:**

| Criterio | Insuficiente (0) | En desarrollo | Competente | Staff | Máx. |
|---|---|---|---|---|---|
| Sharding | Un solo job | Shards sin `fail-fast: false` | Matriz de 3 con `fail-fast: false` (15) | Balanceo justificado con duraciones medidas (20) | 20 |
| Reporte unificado | Un reporte por shard | Unión manual | `merge-reports` automático (20) | Unión aunque falle un shard, con publicación (25) | 25 |
| Entorno reproducible | Instala navegadores sin fijar versión | `npx playwright install --with-deps` | Imagen oficial con versión fijada (15) | Versión validada contra `package-lock.json` (20) | 20 |
| Señales de calidad | Solo pasa/falla | Reintentos sin reporte | Tasa de inestabilidad publicada (10) | Umbral que bloquea el merge (15) | 15 |
| Reproducción local | No documentada | Comandos sueltos | Guía paso a paso (10) | Guía que explica las diferencias local/CI (20) | 20 |

**Solución de referencia: configuración.**

```ts
// playwright.config.ts
import { defineConfig, devices, type ReporterDescription } from '@playwright/test';

const reporters: ReporterDescription[] = process.env.CI
  ? [['blob'], ['./reporters/flakiness-reporter.ts']]
  : [['list'], ['./reporters/flakiness-reporter.ts']];

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: reporters,
  use: { trace: 'on-first-retry' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

**Solución de referencia: workflow.**

```yaml
# .github/workflows/playwright.yml
name: Playwright

on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    timeout-minutes: 30
    runs-on: ubuntu-latest
    # La imagen oficial trae navegadores y dependencias del sistema de la MISMA versión que @playwright/test.
    container:
      image: mcr.microsoft.com/playwright:v1.65.1-noble
    strategy:
      fail-fast: false
      matrix:
        shardIndex: [1, 2, 3]
        shardTotal: [3]
    steps:
      - uses: actions/checkout@v7
      - run: npm ci
      - name: Ejecutar shard ${{ matrix.shardIndex }} de ${{ matrix.shardTotal }}
        run: npx playwright test --shard=${{ matrix.shardIndex }}/${{ matrix.shardTotal }}
        env:
          CI: true
      - name: Subir blob report del shard
        if: ${{ !cancelled() }}
        uses: actions/upload-artifact@v7
        with:
          name: blob-report-${{ matrix.shardIndex }}
          path: blob-report
          retention-days: 7

  merge-reports:
    if: ${{ !cancelled() }}
    needs: [test]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - name: Descargar los blobs de todos los shards en una sola carpeta
        uses: actions/download-artifact@v8
        with:
          path: all-blob-reports
          pattern: blob-report-*
          merge-multiple: true
      - name: Unir en un reporte HTML
        run: npx playwright merge-reports --reporter html ./all-blob-reports
      - name: Publicar el reporte unificado
        uses: actions/upload-artifact@v7
        with:
          name: html-report--attempt-${{ github.run_attempt }}
          path: playwright-report
          retention-days: 14
```

**Bajo el capó.** Cada shard ejecuta una fracción de los tests (`--shard=1/3`, `2/3`, `3/3`) y el reporter `blob` guarda un `.zip` con los resultados crudos. El job `merge-reports` descarga todos los artefactos en una sola carpeta (`merge-multiple: true`) y `npx playwright merge-reports` reconstruye un único reporte, como si todo se hubiera ejecutado en una máquina. `if: ${{ !cancelled() }}` hace que la unión ocurra aunque algún shard haya fallado, que es justo cuando más necesitas el reporte.

> **Nota:** Las versiones de las actions corresponden a sus últimas versiones publicadas al momento de escribir este manual (noviembre de 2026): `checkout@v7`, `setup-node@v7`, `upload-artifact@v7` y `download-artifact@v8`. Se comprobó que `download-artifact@v8` sigue aceptando `pattern` y `merge-multiple`.

**Reproducción local (verificada).** El reporter `blob` **vacía** su carpeta al inicio de cada ejecución: si corres los tres shards seguidos, solo sobrevive el último `.zip`. En CI no pasa, porque cada job tiene su propio disco; en local debes copiar cada blob antes del siguiente shard:

```bash
mkdir -p merged-blobs
for s in 1 2 3; do
  npx playwright test --shard=$s/3 --reporter=blob
  cp blob-report/*.zip merged-blobs/
done
PLAYWRIGHT_HTML_OPEN=never npx playwright merge-reports --reporter=html,line ./merged-blobs
```

En la verificación, los tres archivos se llamaron `report-<hash>-1.zip`, `report-<hash>-2.zip` y `report-<hash>-3.zip`, y la unión reportó los 15 tests de este módulo en un solo reporte.

---

### 21.8 Assignment 7: Triage de fallos asistido por IA con Claude y MCP

**Contexto.** Cada noche fallan entre 20 y 40 tests, y dos personas pasan la mañana clasificándolos. Debes construir un triage automático con Claude que clasifique cada fallo, sin que la IA tome decisiones irreversibles.

**Entregables:**

1. Una función de triage con `@anthropic-ai/sdk` que reciba el contexto del fallo y devuelva una clasificación **validada con Zod** mediante salidas estructuradas.
2. Pruebas de esa función **sin red ni API key**, que ejerciten el código real del SDK.
3. La configuración del servidor MCP de Playwright para Claude Code, a nivel de proyecto.
4. Una política escrita: qué puede hacer la IA sola, qué requiere aprobación humana y qué datos nunca se envían.

**Restricciones:**

- Modelo `claude-opus-5-5`, salida estructurada con `zodOutputFormat` y `client.messages.parse`.
- Nunca se envían secretos, cookies ni datos personales en el prompt.
- La IA propone; un humano aprueba cualquier cambio en el código de los tests.
- La función debe manejar `stop_reason: 'refusal'` y `parsed_output === null`.

**Rúbrica:**

| Criterio | Insuficiente (0) | En desarrollo | Competente | Staff | Máx. |
|---|---|---|---|---|---|
| Integración con el SDK | Texto libre parseado a mano | JSON sin validar | `messages.parse` + Zod (20) | Además maneja `refusal`, `null` y errores tipados del SDK (25) | 25 |
| Pruebas sin red | Sin pruebas | Mock de la función completa | `fetch` simulado que ejercita el SDK real (15) | Además verifica el cuerpo de la petición y los casos inválidos (20) | 20 |
| Calidad del contexto | Envía solo el título | Envía el error | Error + call log + reintento (10) | Contexto mínimo suficiente, sin datos sensibles (15) | 15 |
| Configuración MCP | No existe | Configuración local no versionada | `.mcp.json` de proyecto (10) | Documenta servidores, alcance y permisos (15) | 15 |
| Gobernanza | Sin política | Política verbal | Política escrita con aprobación humana (15) | Métricas de precisión del triage y revisión periódica (25) | 25 |

**Solución de referencia: la función de triage.**

```ts
// core/ai/triage.ts
import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import { z } from 'zod';

export const TriageSchema = z.object({
  category: z.enum(['product-bug', 'test-bug', 'environment', 'flaky-timing', 'test-data']),
  confidence: z.number().min(0).max(1),
  summary: z.string(),
  suggestedAction: z.string(),
});

export type Triage = z.infer<typeof TriageSchema>;

export interface FailureContext {
  testTitle: string;
  errorMessage: string;
  callLog: string;
  retry: number;
}

const SYSTEM_PROMPT = [
  'Eres un SDET senior que clasifica fallos de pruebas de Playwright.',
  'Usa solo la evidencia recibida: mensaje de error, call log y número de reintento.',
  'Si la evidencia no basta, usa una confianza baja en lugar de adivinar.',
].join('\n');

export async function triageFailure(client: Anthropic, failure: FailureContext): Promise<Triage> {
  const response = await client.messages.parse({
    model: 'claude-opus-5-5',
    max_tokens: 2048,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: JSON.stringify(failure, null, 2) }],
    output_config: { effort: 'low', format: zodOutputFormat(TriageSchema) },
  });

  if (response.stop_reason === 'refusal') {
    throw new Error(`Claude rechazó el triage: ${response.stop_details?.explanation ?? 'sin explicación'}`);
  }
  if (response.parsed_output === null) {
    throw new Error(`Respuesta sin salida estructurada (stop_reason: ${response.stop_reason})`);
  }
  return response.parsed_output;
}
```

**Solución de referencia: pruebas con el SDK real y red simulada.**

```ts
// tests/modulo-21/triage.spec.ts
import Anthropic from '@anthropic-ai/sdk';
import { test, expect } from '@playwright/test';
import { triageFailure, type Triage } from '../../core/ai/triage.ts';

// fetch falso: el SDK real construye la petición y parsea la respuesta,
// pero la red se sustituye por una respuesta fija con la forma de la Messages API.
function fakeAnthropic(answer: Triage, seen: { body?: Record<string, unknown> }): Anthropic {
  const fakeFetch: typeof fetch = async (_url, init) => {
    seen.body = JSON.parse(String(init?.body)) as Record<string, unknown>;
    const message = {
      id: 'msg_test_01',
      type: 'message',
      role: 'assistant',
      model: 'claude-opus-5-5',
      content: [{ type: 'text', text: JSON.stringify(answer) }],
      stop_reason: 'end_turn',
      stop_sequence: null,
      usage: { input_tokens: 120, output_tokens: 60 },
    };
    return new Response(JSON.stringify(message), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  };
  return new Anthropic({ apiKey: 'sk-ant-test', fetch: fakeFetch, maxRetries: 0 });
}

test('triageFailure devuelve un objeto validado por Zod', async () => {
  const expected: Triage = {
    category: 'flaky-timing',
    confidence: 0.82,
    summary: 'El overlay de carga intercepta el clic mientras termina la animación.',
    suggestedAction: 'Esperar a que el overlay desaparezca con una aserción web-first.',
  };
  const seen: { body?: Record<string, unknown> } = {};
  const triage = await triageFailure(fakeAnthropic(expected, seen), {
    testTitle: 'checkout › pagar con tarjeta',
    errorMessage: 'locator.click: Timeout 1000ms exceeded.',
    callLog: '<div id="overlay"></div> intercepts pointer events',
    retry: 1,
  });

  expect(triage).toEqual(expected);
  expect(seen.body?.model).toBe('claude-opus-5-5');
  expect(seen.body?.output_config).toMatchObject({ effort: 'low', format: { type: 'json_schema' } });
});

test('una respuesta que no cumple el esquema se rechaza', async () => {
  const invalid = { category: 'unknown', confidence: 3, summary: 'x', suggestedAction: 'y' } as unknown as Triage;
  await expect(
    triageFailure(fakeAnthropic(invalid, {}), { testTitle: 't', errorMessage: 'e', callLog: '', retry: 0 }),
  ).rejects.toThrow();
});
```

**Bajo el capó.** El constructor de `Anthropic` acepta la opción `fetch`. Al sustituirla, todo el código real del SDK se ejecuta: serializa la petición, aplica `zodOutputFormat` (que se envía como `output_config.format` de tipo `json_schema`), recibe la respuesta y la valida con el esquema de Zod. Solo la red es falsa. Por eso estas pruebas detectan errores reales de integración, cosa que un mock de la función completa no haría. Con la API real basta con `new Anthropic()`, que lee `ANTHROPIC_API_KEY` del entorno.

**Configuración MCP a nivel de proyecto.** Este comando, ejecutado en la raíz del repositorio, registra el servidor `@playwright/mcp` en Claude Code con alcance de proyecto (`-s project`; las opciones son `local`, `user` y `project`):

```bash
claude mcp add -s project playwright -- npx @playwright/mcp@latest
```

Genera este `.mcp.json`, que se versiona para que todo el equipo use la misma configuración:

```json
{
  "mcpServers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": [
        "@playwright/mcp@latest"
      ],
      "env": {}
    }
  }
}
```

> **Nota:** `npx playwright init-agents --loop=claude` es otra cosa. Genera los agentes `playwright-test-planner`, `playwright-test-generator` y `playwright-test-healer` en `.claude/agents/`, un `tests/seed.spec.ts`, una carpeta `specs/` y un `.mcp.json` que registra un servidor **distinto**: `playwright-test`, ejecutado con `npx playwright run-test-mcp-server`. En la verificación, el agente healer declaraba `model: sonnet` en su cabecera. Revisa esos archivos antes de versionarlos.

---

### 21.9 Assignment 8: Defensa de arquitectura

**Contexto.** Es la evaluación final. Presentas ante un panel (líder técnico, QA manager y un desarrollador) la arquitectura de automatización que construiste en los assignments anteriores, con datos reales de tu propia suite.

**Entregables:**

1. Una presentación de 15 minutos con el diagrama de la arquitectura: capas, fixtures, flujo de datos, CI.
2. Métricas reales: tiempo total, tiempo por shard, tasa de inestabilidad (reporter del Ejercicio 2) y calificación automática de la ejecución (script del Ejercicio 4).
3. Tres ADR: la decisión más costosa, la que revertirías y la que defenderías ante cualquier crítica.
4. Un plan a 90 días con riesgos y mitigaciones.

**Restricciones:**

- Toda afirmación cuantitativa debe salir de un reporte adjunto.
- Al menos una decisión debe reconocer un costo o una limitación.

**Rúbrica:**

| Criterio | Insuficiente (0) | En desarrollo | Competente | Staff | Máx. |
|---|---|---|---|---|---|
| Claridad de la arquitectura | Sin diagrama | Diagrama sin flujo | Capas y responsabilidades claras (15) | Explica límites, dependencias y puntos de extensión (25) | 25 |
| Uso de datos | Afirmaciones sin datos | Datos sueltos | Métricas de reportes reales (15) | Tendencias y comparación antes/después (25) | 25 |
| Calidad de las decisiones | Sin ADR | ADR descriptivos | Alternativas y consecuencias (15) | Reconoce costos y define cuándo revisar la decisión (25) | 25 |
| Plan y riesgos | Sin plan | Lista de tareas | Plan priorizado (10) | Riesgos con mitigación y criterio de éxito medible (15) | 15 |
| Defensa oral | No responde | Responde con generalidades | Responde con datos (5) | Reconoce límites y propone experimentos (10) | 10 |

---

### Ejercicios del módulo 21

Estos ejercicios preparan las herramientas que los assignments piden como evidencia. Van de básico a reto.

#### Ejercicio 1 (básico): Medir la estabilidad antes de opinar

Ejecuta `tests/modulo-21/flaky-forensics.spec.ts` cinco veces seguidas en paralelo, primero sin reintentos y luego con un reintento, y compara los resultados de ambas corridas.

**Criterios de verificación:**

- Usas `--repeat-each` y `--workers`, no un bucle de shell.
- Explicas por qué la versión marcada con `test.fail` cuenta como "esperada" en el resumen.
- Explicas qué cambiaría en el resumen si la versión estable fuera realmente inestable y hubiera un reintento.

<details>
<summary>Solución</summary>

```bash
npx playwright test tests/modulo-21/flaky-forensics.spec.ts --repeat-each=5 --workers=4 --retries=0
npx playwright test tests/modulo-21/flaky-forensics.spec.ts --repeat-each=5 --workers=4 --retries=1
```

- `--repeat-each=5` ejecuta cada test 5 veces dentro de la misma corrida, y `--workers=4` aumenta la presión de concurrencia, que es lo que suele destapar las carreras.
- La versión inestable está marcada con `test.fail(...)`: Playwright espera que falle, así que su fallo cuenta como **esperado** (y si un día pasara, el test se marcaría como fallido).
- Si la versión estable fallara en el primer intento y pasara en el reintento, el resumen la mostraría como **flaky**: no se oculta, se clasifica aparte. Por eso los reintentos son una red de seguridad para medir, no una corrección.

</details>

#### Ejercicio 2 (intermedio): Reporter de estabilidad

Escribe un reporter personalizado que, al final de la corrida, imprima cuántos tests fueron esperados, inestables, fallidos y omitidos, la tasa de inestabilidad y la lista de tests inestables con el intento en que pasaron. Regístralo en `playwright.config.ts` junto al reporter de la consola.

**Criterios de verificación:**

- Implementa la interfaz `Reporter` de `@playwright/test/reporter`.
- Usa `test.outcome()` (no reinventa la clasificación).
- Cuenta cada test una sola vez, aunque `onTestEnd` se llame una vez por intento.
- Con el archivo de prueba de abajo y `--retries=1`, imprime 1 esperado, 1 inestable, 0 fallidos y 1 omitido.

```ts
// tests/modulo-21/ejercicios/stability-sample.spec.ts
import { test, expect } from '@playwright/test';

test('siempre pasa', async () => {
  expect(1 + 1).toBe(2);
});

test('inestable: falla en el primer intento y pasa en el reintento', async ({}, testInfo) => {
  expect(testInfo.retry, 'simula una carrera que solo ocurre en el primer intento').toBeGreaterThan(0);
});

test.skip('omitido a propósito', async () => {});
```

<details>
<summary>Solución</summary>

```ts
// reporters/flakiness-reporter.ts
import type { FullResult, Reporter, TestCase, TestResult } from '@playwright/test/reporter';

type Outcome = ReturnType<TestCase['outcome']>;

class FlakinessReporter implements Reporter {
  private readonly finalByTest = new Map<string, { title: string; outcome: Outcome; attempts: number }>();

  onTestEnd(test: TestCase, result: TestResult): void {
    // onTestEnd se llama una vez por intento: nos quedamos con el último.
    this.finalByTest.set(test.id, {
      title: test.titlePath().slice(1).join(' › '),
      outcome: test.outcome(),
      attempts: result.retry + 1,
    });
  }

  onEnd(result: FullResult): void {
    const all = [...this.finalByTest.values()];
    const count = (o: Outcome): number => all.filter((t) => t.outcome === o).length;
    const flaky = all.filter((t) => t.outcome === 'flaky');
    const rate = all.length === 0 ? 0 : (flaky.length / all.length) * 100;

    console.log(`\nResumen de estabilidad (${result.status})`);
    console.log(`  esperados: ${count('expected')} | inestables: ${flaky.length} | fallidos: ${count('unexpected')} | omitidos: ${count('skipped')}`);
    console.log(`  tasa de inestabilidad: ${rate.toFixed(1)}%`);
    for (const t of flaky) console.log(`  ⚠ ${t.title} (pasó en el intento ${t.attempts})`);
  }

  printsToStdio(): boolean {
    return true;
  }
}

export default FlakinessReporter;
```

Ejecución verificada:

```bash
npx playwright test tests/modulo-21/ejercicios/stability-sample.spec.ts --retries=1 --reporter=./reporters/flakiness-reporter.ts
```

```text
Resumen de estabilidad (passed)
  esperados: 1 | inestables: 1 | fallidos: 0 | omitidos: 1
  tasa de inestabilidad: 33.3%
  ⚠ chromium › modulo-21/ejercicios/stability-sample.spec.ts › inestable: falla en el primer intento y pasa en el reintento (pasó en el intento 2)
```

- La ruta del archivo aparece relativa a `testDir` (`./tests` en la configuración de este módulo).
- `onTestEnd` se llama **una vez por intento**; guardar el resultado en un `Map` por `test.id` hace que solo cuente el último.
- `test.outcome()` devuelve `'expected'`, `'unexpected'`, `'flaky'` o `'skipped'`, con la misma lógica que el reporte HTML.
- `printsToStdio()` devuelve `true` para que Playwright no agregue su propia salida a la consola cuando este reporter es el único.
- El estado de la corrida es `passed` aunque haya un test inestable: por eso el pipeline necesita una métrica aparte, y por eso existe `--fail-on-flaky-tests` cuando el equipo decide que lo inestable bloquee.

</details>

#### Ejercicio 3 (intermedio): Sharding local con reporte unificado

Ejecuta los tests de `tests/modulo-21` en 3 shards con el reporter `blob` y une los resultados en un solo reporte HTML, sin abrir el navegador al terminar.

**Criterios de verificación:**

- Al final existen tres archivos `.zip` en una carpeta de unión.
- El reporte unificado contiene todos los tests del módulo (15 en la verificación).
- Explicas por qué copiar cada blob es necesario en local y no en CI.

<details>
<summary>Solución</summary>

```bash
mkdir -p merged-blobs
for s in 1 2 3; do
  npx playwright test tests/modulo-21 --shard=$s/3 --reporter=blob
  cp blob-report/*.zip merged-blobs/
done
PLAYWRIGHT_HTML_OPEN=never npx playwright merge-reports --reporter=html,line ./merged-blobs
```

- Cada ejecución con `--reporter=blob` vacía `blob-report/` antes de escribir, así que sin la copia solo quedaría el último shard.
- En CI cada shard corre en un job distinto con su propio disco y sube su carpeta como artefacto: nada se sobrescribe.
- `PLAYWRIGHT_HTML_OPEN=never` evita que el reporte HTML intente abrir el navegador, que en CI bloquearía el job.

</details>

#### Ejercicio 4 (reto): Calificación automática de una corrida

Escribe un script que lea el reporte JSON de Playwright y califique la corrida con esta rúbrica: estabilidad 40 puntos (todo o nada: 0 tests fallidos), inestabilidad 30 puntos (menos 10 por cada test inestable), velocidad 20 puntos (promedio menor de 10 s por test: 20; menor de 30 s: 10) e higiene 10 puntos (como máximo 10% de tests omitidos). El script debe terminar con código de salida 1 si la nota es menor de 80, para usarlo como puerta de calidad.

**Criterios de verificación:**

- Usa el tipo `JSONReport` de `@playwright/test/reporter`, sin `any`.
- La lógica de calificación es una función pura, exportada y testeable.
- Con el reporte del archivo de prueba del Ejercicio 2 (`--retries=1`), la nota es exactamente 80.

<details>
<summary>Solución</summary>

```ts
// scripts/grade-run.ts
import fs from 'node:fs';
import type { JSONReport } from '@playwright/test/reporter';

export interface Grade {
  stability: number;
  flakiness: number;
  speed: number;
  hygiene: number;
  total: number;
}

// Rúbrica: estabilidad 40 + inestabilidad 30 + velocidad 20 + higiene 10 = 100 puntos.
export function gradeRun(stats: JSONReport['stats']): Grade {
  const executed = stats.expected + stats.unexpected + stats.flaky;
  const stability = stats.unexpected === 0 ? 40 : 0;
  const flakiness = Math.max(0, 30 - 10 * stats.flaky);
  const avgMs = executed === 0 ? 0 : stats.duration / executed;
  const speed = avgMs < 10_000 ? 20 : avgMs < 30_000 ? 10 : 0;
  const total = executed + stats.skipped;
  const hygiene = total === 0 || stats.skipped / total <= 0.1 ? 10 : 0;
  return { stability, flakiness, speed, hygiene, total: stability + flakiness + speed + hygiene };
}

const reportPath = process.argv[2];
if (reportPath !== undefined) {
  const report = JSON.parse(fs.readFileSync(reportPath, 'utf8')) as JSONReport;
  const grade = gradeRun(report.stats);
  console.log(JSON.stringify(grade));
  process.exitCode = grade.total >= 80 ? 0 : 1;
}
```

Ejecución verificada:

```bash
PLAYWRIGHT_JSON_OUTPUT_NAME=results.json npx playwright test tests/modulo-21/ejercicios/stability-sample.spec.ts --retries=1 --reporter=json
npx tsx scripts/grade-run.ts results.json
```

```text
{"stability":40,"flakiness":20,"speed":20,"hygiene":0,"total":80}
```

- `stats` del reporte JSON ya trae `expected`, `unexpected`, `flaky`, `skipped` y `duration` (en milisegundos): no hace falta recorrer el árbol de suites.
- Con 1 test inestable, la inestabilidad baja a 20 puntos; con 1 omitido de 3 (33%), la higiene queda en 0. Total: 80, justo en el umbral, así que el código de salida es 0.
- `process.exitCode` en lugar de `process.exit()` deja que Node.js termine con normalidad y vacíe la salida.

</details>

#### Ejercicio 5 (reto): Demostrar que un candado funciona

Tres tests modifican preferencias de una misma cuenta compartida y no pueden ejecutarse a la vez; un cuarto test no toca esa cuenta. Haz que los tres primeros nunca se solapen sin serializar el resto, y **demuéstralo** con evidencia del propio reporte.

**Criterios de verificación:**

- Usas `lock` en los detalles del test, no `mode: 'serial'` ni `--workers=1`.
- Cada test adjunta su ventana de ejecución (inicio y fin) al reporte.
- Con `--workers=4` las tres ventanas no se solapan.

<details>
<summary>Solución</summary>

```ts
// tests/modulo-21/ejercicios/shared-settings.spec.ts
import { test, expect } from '@playwright/test';

test.describe.configure({ mode: 'parallel' });

// Simula una cuenta compartida cuyo estado no admite escrituras concurrentes.
for (const name of ['idioma', 'zona-horaria', 'notificaciones']) {
  test(`cambia la preferencia "${name}"`, { lock: 'shared-account-settings' }, async ({}, testInfo) => {
    const start = Date.now();
    await new Promise((resolve) => setTimeout(resolve, 500));
    const end = Date.now();
    // La ventana de ejecución queda en el reporte para demostrar que no hubo solapamiento.
    await testInfo.attach('ventana.json', {
      body: JSON.stringify({ name, start, end }),
      contentType: 'application/json',
    });
    expect(end - start).toBeGreaterThanOrEqual(500);
  });
}

test('no usa el recurso compartido y corre en paralelo', async () => {
  await test.step('trabajo independiente', async () => {
    expect(Date.now()).toBeGreaterThan(0);
  });
});
```

Comprobación verificada: se ejecutó con `--workers=4 --reporter=json`, se leyeron los adjuntos `ventana.json` del reporte y se ordenaron por inicio. Pasaron los 4 tests, y ninguna ventana empezó antes de que terminara la anterior. En una medición separada, el test sin candado empezó al mismo tiempo que el primero con candado: el resto de la suite sigue en paralelo.

- Los tests con el mismo nombre de candado nunca corren a la vez, aunque estén en archivos o proyectos distintos.
- Los adjuntos son la evidencia: el reporte demuestra el comportamiento, no una opinión.
- El candado integrado `-exclusive-` sirve para el caso extremo: un test que no puede convivir con **ningún** otro.

</details>

---

## Apéndice: Cheat sheet exhaustivo de métodos, opciones y mejores prácticas

Referencia rápida de @playwright/test **1.65.1**. Cada método, opción y bandera de estas tablas se comprobó contra las definiciones de tipos instaladas (`playwright-core/types/types.d.ts` y `playwright/types/test.d.ts`) y contra la ayuda de la CLI. Los valores por defecto se indican solo cuando la documentación de los tipos o la CLI los declara.

### A.1 Page: navegación y estado

| Método | Qué hace |
|---|---|
| `page.goto(url, options?)` | Navega y espera el evento `load` por defecto (`waitUntil`: `load`, `domcontentloaded`, `networkidle`, `commit`) |
| `page.reload()` / `page.goBack()` / `page.goForward()` | Recarga o navega en el historial |
| `page.url()` / `page.title()` / `page.content()` | URL actual, título y HTML completo |
| `page.waitForURL(url)` | Espera a que la URL coincida (cadena, glob, RegExp o función) |
| `page.waitForLoadState(state?)` | Espera `load`, `domcontentloaded` o `networkidle` |
| `page.setContent(html)` | Carga HTML directamente, sin servidor (ideal para pruebas aisladas) |
| `page.setViewportSize({ width, height })` / `page.viewportSize()` | Cambia o lee el tamaño de la ventana |
| `page.emulateMedia({ media, colorScheme, reducedMotion, forcedColors, contrast })` | Emula preferencias de medios |
| `page.setExtraHTTPHeaders(headers)` | Headers extra para todas las peticiones de la página |
| `page.bringToFront()` / `page.close()` / `page.isClosed()` | Ciclo de vida de la pestaña |
| `page.context()` / `page.opener()` | Contexto dueño y página que abrió este popup |
| `page.mainFrame()` / `page.frames()` / `page.frame(nameOrUrl)` / `page.frameLocator(selector)` | Acceso a frames |
| `page.pause()` | Pausa y abre el Inspector (solo en modo headed o con `--debug`) |

### A.2 Page: evaluación, eventos y diagnóstico

| Método | Qué hace |
|---|---|
| `page.evaluate(fn, arg?)` | Ejecuta una función en el navegador y devuelve el resultado serializable |
| `page.evaluateHandle(fn, arg?)` | Igual, pero devuelve un `JSHandle` |
| `page.addInitScript(script)` | Inyecta un script antes de que cargue cada documento |
| `page.addScriptTag(...)` / `page.addStyleTag(...)` | Inserta `<script>` o `<style>` en la página actual |
| `page.exposeFunction(name, fn)` / `page.exposeBinding(name, fn)` | Expone una función de Node.js a la página |
| `page.waitForFunction(fn, arg?, options?)` | Espera hasta que la función devuelva un valor verdadero |
| `page.waitForEvent(event)` | Espera un evento (`popup`, `download`, `dialog`, `console`, `request`...) |
| `page.waitForRequest(urlOrPredicate)` / `page.waitForResponse(urlOrPredicate)` | Espera una petición o respuesta concreta |
| `page.on(event, handler)` / `page.once(...)` / `page.off(...)` | Escucha eventos de la página |
| `page.consoleMessages()` | Devuelve los últimos mensajes de consola (hasta 200) |
| `page.pageErrors()` | Devuelve los últimos errores de JavaScript no capturados (hasta 200) |
| `page.requests()` | Devuelve las últimas peticiones de red (hasta 100); deben leerse de inmediato |
| `page.addLocatorHandler(locator, handler, options?)` | Cierra automáticamente un overlay (cookies, newsletter) cuando aparece antes de una acción |
| `page.removeLocatorHandler(locator)` | Quita ese manejador |
| `page.screenshot(options?)` / `page.pdf(options?)` | Captura de pantalla o PDF (el PDF solo en Chromium) |
| `page.ariaSnapshot()` | Instantánea YAML del árbol de accesibilidad |

> **Nota:** `page.waitForTimeout(ms)` existe, pero solo debe usarse para depurar. En un test, una espera fija es casi siempre la causa de una prueba inestable (ver Assignment 2).

### A.3 Localizadores recomendados (`getBy*`)

Disponibles en `Page`, `Locator` y `FrameLocator`.

| Método | Encuentra por | Prioridad |
|---|---|---|
| `getByRole(role, { name, exact, checked, disabled, expanded, includeHidden, level, pressed, selected })` | Rol ARIA y nombre accesible | 1: refleja cómo usa la página una persona o un lector de pantalla |
| `getByLabel(text, { exact })` | Texto del `<label>` asociado o `aria-label` | 2: ideal para campos de formulario |
| `getByPlaceholder(text, { exact })` | Atributo `placeholder` | 3 |
| `getByText(text, { exact })` | Texto visible | 4: para elementos no interactivos |
| `getByAltText(text, { exact })` | Atributo `alt` de imágenes | 4 |
| `getByTitle(text, { exact })` | Atributo `title` | 5 |
| `getByTestId(testId)` | Atributo de pruebas (`data-testid` por defecto; se cambia con `testIdAttribute`) | Contrato explícito con desarrollo cuando no hay rol ni texto estables |
| `page.locator(selector)` | CSS o XPath (`xpath=...`) | Último recurso |

### A.4 Locator: composición, filtrado y lectura

| Método | Qué hace |
|---|---|
| `locator.filter({ hasText, hasNotText, has, hasNot, visible })` | Reduce la lista por texto, por descendientes o por visibilidad |
| `locator.and(other)` / `locator.or(other)` | Intersección / unión de localizadores |
| `locator.locator(selectorOrLocator)` / `locator.getBy*(...)` | Busca dentro del elemento |
| `locator.within(container)` | Resuelve `nth`/`first` de forma independiente dentro de cada contenedor |
| `locator.visible()` | Solo los elementos visibles |
| `locator.first()` / `locator.last()` / `locator.nth(index)` | Por posición (índice base 0) |
| `locator.all()` | Array de localizadores, uno por coincidencia (no espera a que aparezcan) |
| `locator.count()` | Número de coincidencias en ese instante |
| `locator.contentFrame()` | Convierte un `<iframe>` en `FrameLocator` |
| `locator.describe(text)` / `locator.description()` | Nombre legible que aparece en el trace y en los reportes |
| `locator.textContent()` / `innerText()` / `innerHTML()` / `inputValue()` / `getAttribute(name)` | Lectura puntual (no reintenta) |
| `locator.allTextContents()` / `allInnerTexts()` | Textos de todas las coincidencias |
| `locator.isVisible()` / `isHidden()` / `isEnabled()` / `isDisabled()` / `isEditable()` / `isChecked()` | Estado puntual (no reintenta) |
| `locator.boundingBox()` | Posición y tamaño en píxeles |
| `locator.waitFor({ state })` | Espera `attached`, `detached`, `visible` o `hidden` |
| `locator.evaluate(fn)` / `evaluateAll(fn)` | Ejecuta código sobre el elemento o sobre todos |
| `locator.ariaSnapshot()` | Instantánea YAML de la accesibilidad del elemento |
| `locator.highlight()` / `hideHighlight()` | Resalta el elemento en el navegador (depuración) |

> **Nota:** Los métodos de lectura (`isVisible`, `textContent`, `count`...) devuelven el valor **de ese instante**. Para verificar, usa siempre la aserción web-first equivalente (`toBeVisible`, `toHaveText`, `toHaveCount`), que reintenta.

### A.5 Acciones y comprobaciones de actionability

Antes de actuar, Playwright espera a que el elemento cumpla ciertas condiciones. La tabla se **midió** en la versión 1.65.1 con elementos ocultos, deshabilitados, de solo lectura, tapados por otro elemento y en movimiento:

| Acción | Visible | Estable | Recibe eventos | Habilitado | Editable |
|---|---|---|---|---|---|
| `click`, `dblclick`, `check`, `uncheck`, `setChecked`, `tap` | Sí | Sí | Sí | Sí | No |
| `hover`, `dragTo` | Sí | Sí | Sí | No | No |
| `fill`, `clear` | Sí | No | No | Sí | Sí |
| `selectOption` | Sí | No | No | Sí | No |
| `selectText` | Sí | No | No | No | No |
| `screenshot` | Sí | Sí | No | No | No |
| `scrollIntoViewIfNeeded` | Sí | Sí | No | No | No |
| `focus`, `press`, `pressSequentially`, `dispatchEvent`, `blur`, `setInputFiles` | No | No | No | No | No |

**Opciones comunes de las acciones:** `timeout`, `force` (omite las comprobaciones; por defecto `false`), `trial` (solo comprueba, sin actuar; por defecto `false`), `noWaitAfter`, `position`, `modifiers`, `button`, `clickCount`, `delay`.

**Cómo se ve un fallo de actionability** (mensaje real, recortado):

```text
locator.click: Timeout 1000ms exceeded.
Call log:
  - waiting for locator('#covered')
    - locator resolved to <button id="covered">Pay</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <div id="overlay"></div> intercepts pointer events
    - retrying click action
    - waiting 20ms
```

Entre reintentos, Playwright espera 20 ms, luego 100 ms y después 500 ms. El call log dice exactamente qué comprobación falló: `element is not visible`, `element is not enabled`, `element is not editable`, `element is not stable` o `<...> intercepts pointer events`.

**Otras acciones:**

| Método | Qué hace |
|---|---|
| `locator.fill(value)` | Reemplaza el valor de un campo de una vez |
| `locator.pressSequentially(text, { delay })` | Escribe carácter por carácter (útil con autocompletados) |
| `locator.press(key)` | Pulsa una tecla o combinación (`Enter`, `Control+A`, `Shift+Tab`) |
| `locator.selectOption(values)` | Elige opciones de un `<select>` nativo por valor, etiqueta o índice |
| `locator.setInputFiles(files)` | Sube archivos a un `<input type="file">` |
| `locator.drop({ files, data })` | Simula soltar archivos o datos sobre una zona de "drop" |
| `page.keyboard.press/type/down/up/insertText` | Teclado de bajo nivel |
| `page.mouse.move/down/up/click/dblclick/wheel` | Ratón de bajo nivel |

### A.6 Aserciones

**Aserciones de Locator (web-first: reintentan hasta su timeout):**

| Aserción | Comprueba |
|---|---|
| `toBeVisible()` / `toBeHidden()` | Visibilidad |
| `toBeAttached()` | Que esté en el DOM |
| `toBeEnabled()` / `toBeDisabled()` / `toBeEditable()` | Estado interactivo |
| `toBeChecked()` | Checkbox o radio marcado |
| `toBeFocused()` | Foco |
| `toBeEmpty()` | Sin texto ni hijos (o campo vacío) |
| `toBeInViewport()` | Dentro del área visible |
| `toHaveText(text)` / `toContainText(text)` | Texto exacto / parcial (acepta arrays para listas) |
| `toHaveValue(value)` / `toHaveValues(values)` | Valor de un campo / de un `<select multiple>` |
| `toHaveAttribute(name, value?)` | Atributo |
| `toHaveClass(cls)` / `toContainClass(cls)` | Clases CSS completas / alguna clase |
| `toHaveCSS(prop, value)` | Estilo calculado |
| `toHaveId(id)` | Atributo `id` |
| `toHaveJSProperty(name, value)` | Propiedad JavaScript del elemento |
| `toHaveCount(n)` | Número de coincidencias |
| `toHaveRole(role)` | Rol ARIA |
| `toHaveAccessibleName(name)` / `toHaveAccessibleDescription(d)` / `toHaveAccessibleErrorMessage(m)` | Accesibilidad |
| `toMatchAriaSnapshot(yaml)` | Estructura del árbol de accesibilidad |
| `toHaveScreenshot(name?, options?)` | Comparación visual con un baseline |

**Aserciones de Page:** `toHaveURL(url)`, `toHaveTitle(title)`, `toHaveScreenshot(...)`, `toMatchAriaSnapshot(...)`.

**Aserción de respuesta de API:** `expect(response).toBeOK()` (estado entre 200 y 299).

**Aserciones genéricas (no reintentan):** `toBe`, `toEqual`, `toStrictEqual`, `toMatchObject`, `toContain`, `toContainEqual`, `toHaveLength`, `toHaveProperty`, `toMatch`, `toBeTruthy`, `toBeFalsy`, `toBeDefined`, `toBeUndefined`, `toBeNull`, `toBeNaN`, `toBeCloseTo`, `toBeGreaterThan`, `toBeGreaterThanOrEqual`, `toBeLessThan`, `toBeLessThanOrEqual`, `toBeInstanceOf`, `toThrow`, `toThrowError` y `toMatchSnapshot`.

**Modificadores y utilidades:**

| Forma | Uso |
|---|---|
| `expect(x).not.toBeVisible()` | Negación |
| `expect.soft(x).toHaveText(...)` | Registra el fallo y continúa el test |
| `expect(x, 'mensaje').toBe(...)` | Mensaje personalizado en el reporte |
| `expect.poll(() => valor, { timeout, intervals }).toBe(...)` | Reintenta una función hasta que el valor cumpla |
| `await expect(async () => { ... }).toPass({ timeout, intervals })` | Reintenta un bloque completo |
| `expect.configure({ timeout, soft })` | Crea un `expect` con otra configuración |
| `expect.extend({ ... })` | Matchers personalizados |

> **Nota:** El timeout por defecto de las aserciones web-first es de **5 000 ms** (`expect.timeout` en la configuración).

### A.7 BrowserContext

| Método | Qué hace |
|---|---|
| `context.newPage()` / `context.pages()` | Crea pestañas / lista las abiertas |
| `context.storageState({ path? })` / `context.setStorageState(state)` | Guarda o aplica cookies y almacenamiento |
| `context.addCookies(cookies)` / `context.cookies(urls?)` / `context.clearCookies(filter?)` | Cookies |
| `context.grantPermissions(perms, { origin })` / `context.clearPermissions()` | Permisos (geolocalización, cámara, portapapeles...) |
| `context.setGeolocation(geo)` / `context.setOffline(bool)` | Emulación de ubicación y de conexión |
| `context.setHTTPCredentials(creds)` / `context.setExtraHTTPHeaders(h)` | Autenticación HTTP básica y headers |
| `context.addInitScript(script)` / `context.exposeFunction(...)` / `context.exposeBinding(...)` | Scripts y funciones para todas las páginas |
| `context.route(...)` / `context.routeFromHAR(...)` / `context.routeWebSocket(...)` | Intercepción a nivel de contexto |
| `context.waitForEvent('page')` | Espera una nueva pestaña |
| `context.newCDPSession(page)` | Sesión del Chrome DevTools Protocol (solo Chromium) |
| `context.tracing.start/stop/startChunk/stopChunk/group/groupEnd` | Trazas manuales |
| `context.close()` | Cierra el contexto y todas sus páginas |

### A.8 APIRequestContext (pruebas de API)

| Método | Qué hace |
|---|---|
| `request.get/post/put/patch/delete/head(url, options?)` | Petición HTTP (`data`, `form`, `multipart`, `headers`, `params`, `timeout`, `failOnStatusCode`) |
| `request.fetch(urlOrRequest, options?)` | Petición genérica con cualquier método |
| `request.storageState()` | Estado (cookies) del contexto de API |
| `request.dispose()` | Libera el contexto creado con `request.newContext()` |
| `response.ok()` / `status()` / `statusText()` / `headers()` / `json()` / `text()` / `body()` | Lectura de la respuesta |

Se obtiene con el fixture `request` (comparte `baseURL` y headers de la configuración) o con `request.newContext({ baseURL, extraHTTPHeaders, storageState })` importado de `@playwright/test`.

### A.9 Red: intercepción y espera

| Método | Qué hace |
|---|---|
| `page.route(url, handler)` / `context.route(...)` | Intercepta peticiones que coinciden con el patrón |
| `route.fulfill({ status, headers, body, json, path, response })` | Responde sin ir al servidor |
| `route.fetch(options?)` | Hace la petición real y devuelve la respuesta para modificarla |
| `route.continue({ url, method, headers, postData })` | Deja pasar la petición, con cambios opcionales |
| `route.fallback(options?)` | Pasa al siguiente manejador registrado |
| `route.abort(errorCode?)` | Simula un fallo de red |
| `page.unroute(url)` / `page.unrouteAll()` | Quita manejadores |
| `page.routeFromHAR(har, { url, update, notFound })` | Responde desde un archivo HAR (o lo graba con `update: true`) |
| `page.routeWebSocket(url, handler)` | Intercepta y simula WebSockets |
| `request.url()` / `method()` / `headers()` / `postData()` / `postDataJSON()` / `resourceType()` / `failure()` / `timing()` | Inspección de la petición |

### A.10 Reloj (`page.clock`)

| Método | Qué hace |
|---|---|
| `clock.install({ time })` | Toma el control del tiempo (`Date`, temporizadores) desde un instante inicial |
| `clock.setFixedTime(time)` | Congela `Date.now()` en un valor; los temporizadores siguen |
| `clock.setSystemTime(time)` | Cambia la hora del sistema sin disparar temporizadores |
| `clock.fastForward(ms)` | Salta hacia adelante y dispara los temporizadores vencidos una sola vez |
| `clock.runFor(ms)` | Avanza el tiempo ejecutando cada temporizador por el camino |
| `clock.pauseAt(time)` / `clock.resume()` | Pausa el reloj en un instante / lo reanuda |

### A.11 API de tests, hooks, anotaciones y fixtures

| API | Uso |
|---|---|
| `test(title, details?, body)` | Declara un test; `details` acepta `tag`, `annotation` y `lock` |
| `test.describe(title, details?, body)` | Agrupa tests |
| `test.describe.configure({ mode, retries, timeout, lock })` | `mode`: `'default'`, `'parallel'` o `'serial'` |
| `test.beforeAll` / `afterAll` / `beforeEach` / `afterEach` | Hooks (aceptan un título opcional) |
| `test.step(title, body, { box, timeout })` / `test.step.skip(...)` | Pasos con nombre en el reporte; `box: true` atribuye los errores a la línea del paso |
| `test.skip()` / `test.fixme()` / `test.fail()` / `test.slow()` | Anotaciones; aceptan condición y descripción. `slow` triplica el timeout |
| `test.only(...)` | Ejecuta solo ese test (bloqueado en CI con `forbidOnly`) |
| `test.setTimeout(ms)` | Cambia el timeout del test actual |
| `test.use({ ... })` | Cambia opciones o fixtures para un archivo o `describe` |
| `test.extend<TestFixtures, WorkerFixtures>({ ... })` | Define fixtures propios |
| `test.info()` | Devuelve `TestInfo`: `title`, `retry`, `parallelIndex`, `workerIndex`, `project`, `outputDir`, `annotations`, `attach(name, options)`, `outputPath(...)`, `snapshotPath(...)` |
| Tags | `test('título', { tag: ['@smoke', '@regression'] }, ...)`, filtrados con `--grep @smoke` |
| Locks | `{ lock: 'nombre' }` evita que los tests con ese nombre corran a la vez; `-exclusive-` exige que no corra ningún otro |

**Opciones al definir un fixture** (forma de tupla `[valor, opciones]`):

| Opción | Significado |
|---|---|
| `scope: 'test'` o `'worker'` | Duración: por test o por proceso worker |
| `auto: true` | Se ejecuta aunque ningún test lo pida |
| `option: true` | Se puede sobrescribir desde `use` en la configuración |
| `timeout` | Timeout propio del fixture |
| `title` | Nombre que aparece en el reporte |
| `box: true` | Oculta los pasos internos del fixture en el reporte |

### A.12 Configuración (`playwright.config.ts`)

**Opciones de nivel superior:**

| Opción | Por defecto | Qué controla |
|---|---|---|
| `testDir` | Carpeta del archivo de configuración | Dónde buscar tests |
| `testMatch` / `testIgnore` | — | Qué archivos son tests |
| `timeout` | 30 segundos | Timeout por test |
| `expect.timeout` | 5 000 ms | Timeout de las aserciones web-first |
| `globalTimeout` | Ilimitado | Tiempo máximo de toda la corrida |
| `retries` | Sin reintentos | Reintentos por test fallido |
| `retryStrategy` | `'immediate'` | Cuándo se reintenta (`'immediate'` o `'isolated'`) |
| `workers` | La mitad de los núcleos lógicos | Procesos en paralelo |
| `fullyParallel` | `false` | Paraleliza también los tests de un mismo archivo |
| `forbidOnly` | `false` | Falla si hay `test.only` |
| `failOnFlakyTests` | `false` | Falla si algún test es inestable |
| `maxFailures` | — | Detiene la corrida tras N fallos |
| `reporter` | `'list'` | Reporters (`list`, `line`, `dot`, `html`, `json`, `junit`, `blob`, `github`, `null`...) |
| `outputDir` | `test-results` (junto a `package.json`) | Carpeta de artefactos |
| `snapshotPathTemplate` | — | Ruta de los baselines visuales |
| `updateSnapshots` | `'default'` | Política de actualización de snapshots |
| `projects` | — | Combinaciones de navegador, dispositivo y opciones |
| `webServer` | — | Servidor a levantar antes de los tests (`timeout` por defecto: 60 000 ms) |
| `globalSetup` / `globalTeardown` | — | Scripts antes y después de toda la corrida |
| `grep` / `grepInvert` / `tag` | — | Filtros |
| `shard` | — | Fragmento a ejecutar (`{ total, current }`) |

**Opciones de `use` (por proyecto o globales):**

| Opción | Por defecto | Qué controla |
|---|---|---|
| `baseURL` | — | Prefijo de `page.goto('/ruta')` y de `request` |
| `browserName` | `'chromium'` | Navegador |
| `channel` | — | Navegador de marca (`chrome`, `msedge`) |
| `headless` | `true` | Sin ventana |
| `viewport` | 1280 × 720 | Tamaño de la ventana |
| `locale` / `timezoneId` | `en-US` / zona horaria del sistema | Idioma y zona horaria |
| `colorScheme` | `'light'` | Tema claro u oscuro |
| `geolocation` / `permissions` | — / ninguno | Ubicación y permisos |
| `offline` | `false` | Sin red |
| `javaScriptEnabled` | `true` | JavaScript activo |
| `isMobile` / `hasTouch` / `deviceScaleFactor` | `false` / `false` / `1` | Emulación móvil |
| `ignoreHTTPSErrors` | `false` | Certificados inválidos |
| `acceptDownloads` | `true` | Descargas |
| `actionTimeout` / `navigationTimeout` | 0 (sin límite) | Timeouts de acciones y navegación |
| `testIdAttribute` | `data-testid` | Atributo de `getByTestId` |
| `storageState` | — | Sesión inicial |
| `extraHTTPHeaders` / `httpCredentials` / `proxy` | — | Red |
| `screenshot` / `video` / `trace` | `'off'` | Artefactos (`'on'`, `'only-on-failure'`, `'retain-on-failure'`, `'on-first-retry'`...) |
| `serviceWorkers` | `'allow'` | Service workers |

### A.13 CLI

| Comando | Qué hace |
|---|---|
| `npx playwright test [filtros]` | Ejecuta tests (`archivo.spec.ts`, `archivo.spec.ts:42`) |
| `npx playwright show-report [carpeta]` | Abre el reporte HTML |
| `npx playwright show-trace [trace.zip]` | Abre el Trace Viewer |
| `npx playwright codegen [url]` | Graba acciones y genera código |
| `npx playwright install [navegador]` / `install-deps` / `uninstall` | Navegadores y dependencias del sistema |
| `npx playwright merge-reports [carpeta]` | Une blob reports de varios shards |
| `npx playwright clear-cache` | Limpia cachés de compilación y de tests |
| `npx playwright init-agents --loop <loop>` | Genera agentes planner/generator/healer (`claude`, `codex`, `copilot`, `opencode`, `vscode`, `vscode-legacy`) |
| `npx playwright mcp` | Ejecuta el servidor MCP de Playwright |
| `npx playwright screenshot <url> <archivo>` / `pdf <url> <archivo>` | Captura una URL sin escribir un test |

**Banderas de `npx playwright test`:**

| Bandera | Por defecto | Qué hace |
|---|---|---|
| `--project <nombre...>` | Todos | Filtra proyectos (admite `*`) |
| `--browser <nombre>` | `chromium` | `all`, `chromium`, `firefox` o `webkit` (sin archivo de configuración) |
| `-g, --grep <regex>` / `-G, --grep-invert` | `.*` | Filtra por título o tag |
| `--headed` | Headless | Muestra el navegador |
| `--debug [modo]` | — | Inspector (`inspector` o `cli`); equivale a `PWDEBUG=1` + `--timeout=0 --max-failures=1 --headed --workers=1` |
| `--ui` | — | Modo UI interactivo |
| `-j, --workers <n>` | 50% de los núcleos | Paralelismo (número o porcentaje) |
| `--retries <n>` | Sin reintentos | Reintentos |
| `--repeat-each <n>` | 1 | Repite cada test N veces |
| `--timeout <ms>` | 30 000 | Timeout por test (0 = ilimitado) |
| `--global-timeout <ms>` | Ilimitado | Timeout de toda la corrida |
| `--max-failures <n>` / `-x` | — | Detiene tras N fallos / tras el primero |
| `--shard <actual/total>` | — | Ejecuta un fragmento, por ejemplo `2/3` |
| `--reporter <nombre>` / `--add-reporter <nombre>` | `list` | Reemplaza o agrega reporters |
| `--trace <modo>` | — | Fuerza el modo de trace |
| `--last-failed` | — | Repite solo los que fallaron |
| `--only-changed [ref]` | — | Solo archivos cambiados frente a Git |
| `--list` | — | Lista los tests sin ejecutarlos |
| `--forbid-only` | `false` | Falla si hay `test.only` |
| `--fail-on-flaky-tests` | `false` | Falla si algún test es inestable |
| `--fully-parallel` | `false` | Paraleliza todo |
| `--shuffle [semilla]` | — | Orden aleatorio reproducible |
| `-u, --update-snapshots [modo]` | `changed` si se pasa sin valor | `all`, `changed`, `missing`, `none` |
| `--ignore-snapshots` | — | Omite las aserciones de snapshot |
| `--pass-with-no-tests` | — | No falla si no hay tests |
| `--no-deps` | — | No ejecuta las dependencias de proyecto |
| `--output <carpeta>` | `test-results` | Carpeta de artefactos |
| `-c, --config <archivo>` | — | Archivo de configuración |
| `--tsconfig <ruta>` | Uno por archivo | tsconfig único para todo |
| `--quiet` | — | Silencia la salida estándar |

### A.14 Variables de entorno útiles

| Variable | Efecto |
|---|---|
| `PWDEBUG=1` | Abre el Inspector y desactiva timeouts (equivale a `--debug`) |
| `DEBUG=pw:api` | Registra cada llamada a la API de Playwright (`pw:protocol` y `pw:browser` dan más detalle) |
| `CI` | Muchas configuraciones la usan para activar `forbidOnly`, reintentos y reporters de CI |
| `PLAYWRIGHT_HTML_OPEN` | `never`, `always` u `on-failure`: cuándo abrir el reporte HTML |
| `PLAYWRIGHT_HTML_OUTPUT_DIR` / `PLAYWRIGHT_HTML_PORT` / `PLAYWRIGHT_HTML_TITLE` | Carpeta, puerto y título del reporte HTML |
| `PLAYWRIGHT_JSON_OUTPUT_NAME` / `PLAYWRIGHT_JUNIT_OUTPUT_NAME` | Archivo de salida de los reporters `json` y `junit` |
| `PLAYWRIGHT_BLOB_OUTPUT_DIR` / `PLAYWRIGHT_BLOB_OUTPUT_NAME` | Carpeta y nombre del blob report |
| `PLAYWRIGHT_LAST_RUN_OUTPUT_FILE` | Archivo que usa `--last-failed` |
| `PLAYWRIGHT_BROWSERS_PATH` | Carpeta donde se instalan los navegadores |
| `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD` | Evita descargar navegadores al instalar |
| `PLAYWRIGHT_FORCE_TTY` | Fuerza la salida de terminal interactiva en los reporters |
| `PLAYWRIGHT_LIST_PRINT_STEPS` | El reporter `list` imprime también los pasos |

### A.15 Mejores prácticas y antipatrones

| Antipatrón | Problema | Práctica recomendada |
|---|---|---|
| `page.waitForTimeout(3000)` | Lento cuando sobra, inestable cuando falta | Aserción web-first o `waitForResponse` |
| `expect(await locator.isVisible()).toBe(true)` | Lee una sola vez, no reintenta | `await expect(locator).toBeVisible()` |
| Olvidar `await` | La acción corre en paralelo con la siguiente línea | Regla `@typescript-eslint/no-floating-promises` y revisión de código |
| Selectores CSS largos (`div > div:nth-child(3) > span`) | Se rompen con cualquier cambio de diseño | `getByRole`, `getByLabel`, `getByTestId` |
| `.first()` para esquivar el strict mode | Oculta ambigüedad real | Acotar por contenedor con `filter({ has, hasText })` |
| Login por UI en cada test | Lento y frágil | `storageState` en fixture de worker o `setup` project |
| Datos fijos compartidos | Colisiones en paralelo | Datos únicos por test, creados y borrados vía API |
| `retries` como "arreglo" | Esconde bugs y alarga la corrida | Medir con `--repeat-each`, encontrar la causa, dejar `retries` solo como red |
| `force: true` para que "funcione" | Omite comprobaciones que un usuario real sí sufre | Resolver la causa: overlay, animación o estado |
| Baselines visuales de otro sistema operativo | Falsos positivos por diferencias de fuentes | Generar baselines en el contenedor oficial de CI |
| Desactivar reglas de axe completas | La deuda crece sin control | Lista de deuda por regla + selector, con fecha de revisión |
| Secretos en el código o en prompts de IA | Fuga de credenciales | Variables de entorno, `.env` fuera de Git, contexto mínimo para la IA |
| `test.describe.serial` para todo | Un fallo arrastra al resto y nada se paraleliza | Tests independientes; `lock` solo para el recurso realmente compartido |
| Un solo reporte por shard | Nadie ve el panorama completo | `blob` + `merge-reports` |
