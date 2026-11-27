# TypeScript para SDETs: El curso definitivo

Un manual de TypeScript profundo y práctico para ingenieros de QA manual que dan el salto a la automatización de pruebas con Playwright. No supone experiencia previa en programación: TypeScript es tu primer lenguaje, y no vas a aprender JavaScript por separado.

## Cómo usar este manual

- **Avanza en orden.** Cada módulo se construye sobre el anterior.
- **Escribe tú mismo cada ejemplo.** Copiar y pegar enseña menos que escribir y equivocarte.
- **Ejecuta cada ejemplo.** Cada bloque `ts` es independiente. El comentario de la primera línea te indica el nombre del archivo que debes usar.
- **Termina los ejercicios antes de ver las soluciones.** Cada solución está dentro de un bloque desplegable.

> **Nota:** Los archivos de configuración y los comandos de terminal usan bloques `json` y `bash`, porque no son TypeScript.

> **Nota sobre el idioma:** Todo el código de este manual está en español: variables, funciones, tipos, comentarios y textos. Las palabras reservadas del lenguaje (`const`, `function`, `class`…) y los nombres de las funciones integradas (`console.log`, `toUpperCase`…) no se pueden traducir, así que se quedan en inglés. Los errores del compilador se muestran en español, tal como los imprime `npx tsc --locale es`. Los errores que imprime Node.js al ejecutar el código solo existen en inglés.

## Contenido

- [Módulo 0: Entorno de desarrollo, herramientas y ejecución sin compilación manual](#módulo-0-entorno-de-desarrollo-herramientas-y-ejecución-sin-compilación-manual)
- [Módulo 1: Fundamentos del lenguaje, memoria y motor de ejecución](#módulo-1-fundamentos-del-lenguaje-memoria-y-motor-de-ejecución)
- [Módulo 2: Dominio de cadenas de texto y expresiones regulares](#módulo-2-dominio-de-cadenas-de-texto-y-expresiones-regulares)
- [Módulo 3: Arreglos, colecciones, tuplas y métodos funcionales](#módulo-3-arreglos-colecciones-tuplas-y-métodos-funcionales)
- [Módulo 4: Modelado de datos, funciones avanzadas y POO en TypeScript](#módulo-4-modelado-de-datos-funciones-avanzadas-y-poo-en-typescript)
- [Módulo 5: Asincronía, concurrencia y manejo robusto de errores](#módulo-5-asincronía-concurrencia-y-manejo-robusto-de-errores)
- [Módulo 6: El sistema de tipos intermedio](#módulo-6-el-sistema-de-tipos-intermedio)
- [Módulo 7: Manipulación y metaprogramación a nivel de tipos](#módulo-7-manipulación-y-metaprogramación-a-nivel-de-tipos)
- [Módulo 8: Arquitectura, compilador y técnicas de nivel experto](#módulo-8-arquitectura-compilador-y-técnicas-de-nivel-experto)

---

## Módulo 0: Entorno de desarrollo, herramientas y ejecución sin compilación manual

Antes de escribir una sola línea de TypeScript, necesitas un entorno que funcione. Este módulo arma la misma configuración que usa un equipo profesional de automatización: un proyecto reproducible, una forma rápida de ejecutar código, un verificador de tipos estricto y un editor que detecta errores mientras escribes.

> **Versiones verificadas:** Cada comando y cada mensaje de error de este módulo se probó en macOS con Node.js 26.13.1, npm 11.20.0, TypeScript 7.0.2 y tsx 4.23.15 (noviembre de 2026).

### 0.1 Instalación del ecosistema

#### Qué es Node.js

**Concepto.** El procesador de una computadora no entiende TypeScript ni JavaScript. Solo entiende instrucciones de máquina. **Node.js** es un programa que lee JavaScript y lo convierte en instrucciones que tu máquina puede ejecutar. Piénsalo como un intérprete en una conferencia: tú hablas JavaScript y el intérprete se lo traduce al procesador en tiempo real.

**Por dentro.** Node.js contiene el **motor V8** (el mismo motor que lleva Google Chrome) más herramientas adicionales que un navegador no necesita, como leer archivos, abrir conexiones de red y ejecutar programas. El Módulo 1 explica V8 a fondo.

**Por qué le importa a un SDET.** Playwright en sí es un programa de Node.js. Cuando ejecutas `npx playwright test`, Node.js ejecuta tus pruebas, y Playwright usa Node.js para controlar los navegadores.

#### Qué es npm

**npm** (Node Package Manager, el gestor de paquetes de Node) se instala junto con Node.js. Hace dos trabajos:

1. **Descarga paquetes:** código escrito por otras personas, como TypeScript, Playwright o tsx.
2. **Ejecuta los scripts del proyecto:** atajos como `npm run test:unit`, que configurarás en la sección 0.3.

#### Cómo elegir una versión de Node.js

Node.js publica una nueva versión mayor cada seis meses. Las **versiones pares** (22, 24, 26…) se vuelven **LTS** (Long-Term Support, soporte a largo plazo): reciben correcciones de seguridad durante unos tres años, por eso las usan las empresas. Las versiones impares duran poco.

Para este curso, usa **Node.js 24 o posterior**. Estas versiones pueden ejecutar archivos de TypeScript directamente, como explica la sección 0.2.

Revisa qué versión tienes:

```bash
node -v
npm -v
```

Salida esperada (tus números pueden ser más altos):

```bash
v26.13.1
11.20.0
```

#### Cómo instalar Node.js

Hay dos formas comunes de instalar Node.js.

| Método | Cómo | Ventajas | Desventajas |
|---|---|---|---|
| **Instalador oficial** | Descarga el instalador LTS de [nodejs.org](https://nodejs.org) | Sencillo | Las instalaciones globales (`npm install -g`) fallan con `EACCES` en macOS |
| **nvm** (Node Version Manager) | Sigue los pasos de instalación en [github.com/nvm-sh/nvm](https://github.com/nvm-sh/nvm) | Cambias de versión por proyecto, sin errores de permisos | Una herramienta más que aprender |

Si usas nvm, instala la versión LTS más reciente con:

```bash
nvm install --lts
nvm use --lts
```

> **Por qué aparece `EACCES`:** El instalador oficial guarda los paquetes globales en `/usr/local/lib/node_modules`, una carpeta del sistema que pertenece al administrador. Cuando ejecutas `npm install -g typescript`, npm intenta escribir ahí con tu usuario y macOS lo rechaza. No lo arregles con `sudo`: eso deja archivos que pertenecen al administrador y causa más errores de permisos después. En este curso instalas todo **localmente**, dentro del proyecto, así que el problema nunca aparece.

#### Cómo inicializar el proyecto

Crea una carpeta para tu código de práctica e inicialízala:

```bash
mkdir ts-sdet-lab
cd ts-sdet-lab
npm init -y
```

`npm init` crea `package.json`, la credencial de identidad de tu proyecto. La opción `-y` acepta todas las respuestas predeterminadas.

Ahora indícale a Node.js que tu proyecto usa **módulos ES** (ES modules), la sintaxis moderna de `import`/`export`:

```bash
npm pkg set type=module
```

Esto agrega `"type": "module"` a `package.json`. Sin esa línea, Node.js trata tus archivos como **CommonJS**, el sistema de módulos anterior, basado en `require()`. Verás la diferencia en detalle en el Módulo 8. Por ahora, la razón práctica es que algunas funciones modernas, como usar `await` en el nivel superior de un archivo (Módulo 5), solo funcionan en módulos ES.

#### Cómo instalar TypeScript localmente

```bash
npm install -D typescript @types/node tsx
```

| Paquete | Qué es |
|---|---|
| `typescript` | El compilador de TypeScript, `tsc`. Revisa tus tipos. |
| `@types/node` | Descripciones de tipos para las funciones de Node.js, como `process`, `node:fs` o `node:test`. Sin ellas, TypeScript no sabe que esas funciones existen. |
| `tsx` | Una herramienta rápida que ejecuta archivos `.ts` directamente. La sección 0.2 la explica. |

**Qué cambia este comando, por dentro:**

1. **`node_modules/`** recibe el código descargado de estos tres paquetes y de todo aquello de lo que dependen.
2. **`package.json`** recibe una sección `devDependencies`:

   ```json
   {
     "devDependencies": {
       "@types/node": "^26.6.11",
       "tsx": "^4.23.15",
       "typescript": "^7.0.2"
     }
   }
   ```

3. **`package-lock.json`** registra la versión exacta de cada paquete instalado, incluidas las dependencias ocultas.

**Tres detalles que importan en un equipo profesional:**

- **`-D` (dependencia de desarrollo).** Estos paquetes son herramientas para desarrollar y probar, no código que tu producto entrega a los usuarios. Playwright, TypeScript y las herramientas de pruebas siempre van en `devDependencies`.
- **El acento circunflejo `^`.** `^7.0.2` significa "cualquier versión 7.x.x que sea 7.0.2 o más nueva". npm puede actualizar versiones menores y parches, pero nunca salta a la versión 8, que podría romper tu código.
- **`package-lock.json` debe subirse a Git.** Garantiza que cada integrante del equipo y cada pipeline de CI instale exactamente las mismas versiones. En CI, usa `npm ci` en lugar de `npm install`: instala exactamente lo que dice el archivo de bloqueo, y falla si `package.json` y ese archivo no coinciden.

> **Caso de uso SDET: "En mi máquina sí funciona".** Una suite de pruebas que pasa localmente y falla en CI muchas veces se debe a versiones distintas de los paquetes. Un `package-lock.json` subido a Git más `npm ci` elimina por completo esa categoría de fallas inestables.

#### Cómo encuentra `npx` las herramientas locales

Cada paquete que ofrece un comando coloca un pequeño lanzador en `node_modules/.bin/`. Tu terminal no busca ahí, así que `tsc` solo falla con `command not found`.

`npx` lo resuelve: busca primero en `node_modules/.bin/` y ejecuta la versión local.

```bash
npx tsc -v
```

```bash
Version 7.0.2
```

---

### 0.2 Cómo ejecutar código sin un paso manual de compilación

#### Qué hace el compilador de TypeScript

**Concepto.** TypeScript es JavaScript **más tipos**. Los tipos son etiquetas que describen qué clase de valor puede guardar una variable, como `string` (texto) o `number` (número). El compilador, `tsc`, lee esas etiquetas y te avisa cuando el código rompe sus propias promesas, antes de que lo ejecutes.

**Por dentro.** Cuando `tsc` procesa un archivo, pasa por cinco etapas:

1. **Escáner (scanner):** divide el texto en piezas llamadas tokens, como `const`, `qa`, `:`, `Usuario`.
2. **Analizador sintáctico (parser):** construye un **AST** (Abstract Syntax Tree, árbol de sintaxis abstracta), un árbol que representa la estructura de tu código.
3. **Enlazador (binder):** conecta cada nombre con su declaración, para saber a qué `qa` te refieres.
4. **Verificador (checker):** compara cada valor con su tipo. De aquí salen los errores de tipos.
5. **Emisor (emitter):** escribe archivos de JavaScript puro (`.js`), porque Node.js y los navegadores ejecutan JavaScript, no TypeScript.

El emisor realiza el **borrado de tipos** (type erasure): elimina todos los tipos. Este archivo de TypeScript:

```ts
// src/usuario.ts
interface Usuario {
  nombre: string;
  edad: number;
}

function describirUsuario(usuario: Usuario): string {
  return `${usuario.nombre} tiene ${usuario.edad} años`;
}

const qa: Usuario = { nombre: "Ana", edad: 31 };
console.log(describirUsuario(qa));
```

Se convierte en este archivo de JavaScript cuando `tsc` lo compila:

```js
function describirUsuario(usuario) {
    return `${usuario.nombre} tiene ${usuario.edad} años`;
}
const qa = { nombre: "Ana", edad: 31 };
console.log(describirUsuario(qa));
export {};
```

La `interface` y todas las anotaciones `: string`, `: Usuario` desaparecieron.

> **Idea clave para SDETs: los tipos no existen al ejecutar.** TypeScript revisa tu **código**, nunca tus **datos**. Si declaras que una API devuelve `{ id: number }` y la API real devuelve `{ id: "abc" }`, TypeScript no puede notarlo, porque cuando la prueba se ejecuta, los tipos ya se borraron. Validar los datos reales es trabajo del runtime, y aprenderás a hacerlo con `unknown` (Módulo 1), las guardas de tipo (type guards, Módulo 6) y la validación con esquemas.

#### Por qué no compilas manualmente mientras aprendes

Compilar con `tsc` produce un archivo `.js` por cada archivo `.ts`, más archivos opcionales `.d.ts` y `.map`. Para un producto que se entrega a producción, eso es necesario. Para aprender y para proyectos de pruebas, solo agrega desorden y un ciclo lento de dos pasos: editar, compilar, ejecutar y repetir.

En su lugar, las herramientas modernas **transforman el archivo en memoria** y lo ejecutan de inmediato. No se escribe nada en el disco.

#### Tres formas de ejecutar un archivo `.ts`

##### 1. Node.js, de forma nativa

```bash
node src/index.ts
```

**Cómo funciona.** Desde Node.js 23.6 (y 22.18), Node.js incluye la **eliminación de tipos** (type stripping): antes de ejecutar el archivo, reemplaza cada anotación de tipo con espacios en blanco. Como el código conserva sus posiciones originales de línea y columna, los mensajes de error señalan el lugar exacto en tu archivo `.ts` sin ningún mapeo adicional.

**Limitación.** La eliminación de tipos solo funciona con sintaxis que se puede **borrar** sin cambiar lo que hace el programa. Algunas funciones de TypeScript generan código JavaScript real, así que Node.js las rechaza:

- `enum`
- `namespace` con código adentro
- las parameter properties (propiedades declaradas en los parámetros), como `constructor(private page: Page)`
- la sintaxis antigua `import x = require("x")`

```ts
// src/demo-enum.ts
enum Navegador {
  Chromium = "chromium",
  Firefox = "firefox",
}

console.log(Navegador.Chromium);
```

```bash
node src/demo-enum.ts
```

```bash
SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript enum is not supported in strip-only mode
```

> **Nota:** Node.js imprime sus mensajes de error en inglés, sin importar el idioma de tu sistema. Este manual los muestra tal cual aparecen en tu terminal. Este dice: "el enum de TypeScript no es compatible con el modo de solo eliminación de tipos".

##### 2. tsx (TypeScript Execute)

```bash
npx tsx src/index.ts
```

**Cómo funciona.** tsx usa **esbuild**, un compilador extremadamente rápido escrito en Go, para transformar todo el archivo a JavaScript en memoria, y después se lo entrega a Node.js. Como realmente transforma el código en lugar de solo borrar los tipos, es compatible con **toda** la sintaxis de TypeScript, incluidos `enum` y las parameter properties.

```bash
npx tsx src/demo-enum.ts
```

```bash
chromium
```

tsx también tiene un **modo de observación** (watch mode) que vuelve a ejecutar el archivo cada vez que lo guardas:

```bash
npx tsx watch src/index.ts
```

##### 3. ts-node (herramienta antigua)

`ts-node` fue la herramienta estándar durante años, y la verás en muchos tutoriales viejos. Usa internamente el propio compilador de TypeScript, así que también revisa los tipos mientras ejecuta, lo que la hace notablemente más lenta.

> **Advertencia de compatibilidad:** ts-node 10.9.2, su versión más reciente, **no funciona con TypeScript 7**. Depende de la antigua API de JavaScript de TypeScript, que TypeScript 7 ya no ofrece. Con TypeScript 7 instalado, falla de inmediato:
>
> ```bash
> TypeError: Cannot read properties of undefined (reading 'fileExists')
> ```
>
> Si un tutorial usa `ts-node archivo.ts`, reemplázalo con `npx tsx archivo.ts`.

##### Comparación

| Ejecutor | Toda la sintaxis de TS | Revisa tipos | Velocidad | Úsalo para |
|---|---|---|---|---|
| `node archivo.ts` | ❌ Solo sintaxis borrable | ❌ | La más rápida | Scripts rápidos sin `enum` ni parameter properties |
| `npx tsx archivo.ts` | ✅ | ❌ | Muy rápida | **El ejecutor predeterminado de este curso** |
| `ts-node archivo.ts` | ✅ | ✅ | Lenta | Nada nuevo: proyectos antiguos con TypeScript 6 o anterior |

#### La regla más importante: ejecutar no es revisar

Ni `node` ni `tsx` revisan los tipos. Los borran o los transforman y ejecutan el código, aunque esté mal. Mira este archivo:

```ts
// src/error-de-tipo.ts
function sumar(a: number, b: number): number {
  return a + b;
}

// @ts-expect-error: se pasa un texto donde se espera un número
console.log(sumar("5", 10));
```

```bash
node src/error-de-tipo.ts
```

```bash
510
```

El programa se ejecuta e imprime `510` en lugar de `15`: JavaScript unió el texto `"5"` con el número `10` en lugar de sumarlos. En una prueba, ese tipo de error silencioso produce una aserción (assertion) equivocada que incluso puede pasar.

> **Nota:** El comentario `// @ts-expect-error` le dice a TypeScript "sé que la siguiente línea tiene un error de tipos, es intencional". Este manual lo usa cada vez que un ejemplo muestra un error a propósito. Quítalo y ejecuta `npx tsc --locale es` para ver el error real:
>
> ```bash
> src/error-de-tipo.ts(6,19): error TS2345: No se puede asignar un argumento de tipo "string" al parámetro de tipo "number".
> ```
>
> La opción `--locale es` hace que TypeScript escriba sus mensajes en español. Sin ella, los escribe en inglés. Todos los errores de TypeScript que cita este manual son los mensajes reales en español.

Por eso todo flujo profesional de TypeScript tiene **dos pasos separados**:

| Paso | Comando | Qué hace |
|---|---|---|
| Ejecutar | `npx tsx archivo.ts` | Ejecuta el código |
| Revisar | `npx tsc` | Lee todos los archivos del proyecto y reporta los errores de tipos, sin ejecutar nada |

> **Nota:** No le pases un nombre de archivo a `tsc` (como en `npx tsc src/error-de-tipo.ts`) en un proyecto que tiene `tsconfig.json`. TypeScript 7 se detiene con `error TS5112: tsconfig.json está presente, pero no se cargará si se especifican archivos en la línea de comandos. Use '--ignoreConfig' para omitir este error.` Ejecuta solo `npx tsc`: lee la lista de archivos desde `tsconfig.json`.

---

### 0.3 Scripts del proyecto en `package.json`

Escribir comandos largos es lento y propenso a errores. Los **scripts de npm** les dan nombres cortos y compartidos. Agrégalos con `npm pkg set`:

```bash
npm pkg set scripts.start="tsx src/index.ts"
npm pkg set scripts.dev="tsx watch src/index.ts"
npm pkg set scripts.typecheck="tsc"
npm pkg set scripts.test:unit="node --test"
```

Ahora tu `package.json` contiene:

```json
{
  "scripts": {
    "start": "tsx src/index.ts",
    "dev": "tsx watch src/index.ts",
    "typecheck": "tsc",
    "test:unit": "node --test"
  }
}
```

Ejecuta cualquiera de ellos con `npm run <nombre>`:

```bash
npm run start
npm run typecheck
npm run test:unit
```

Para ver la lista de todos los scripts disponibles, ejecuta solo `npm run`.

> **Nota:** Los nombres de los scripts (`start`, `dev`, `typecheck`, `test:unit`) se quedan en inglés porque son la convención de npm y de los equipos profesionales.

**Por dentro.** Cuando npm ejecuta un script, agrega temporalmente `node_modules/.bin/` al `PATH`, la lista de carpetas donde tu terminal busca comandos. Por eso dentro de un script escribes `tsx` y `tsc`, sin `npx`.

| Script | Propósito |
|---|---|
| `start` | Ejecuta el archivo principal una vez |
| `dev` | Vuelve a ejecutar el archivo principal cada vez que guardas |
| `typecheck` | Revisa los tipos de todo el proyecto |
| `test:unit` | Ejecuta las pruebas unitarias con el ejecutor de pruebas integrado de Node.js |

#### Tu primera prueba unitaria

Node.js incluye un ejecutor de pruebas, `node:test`, y una biblioteca de aserciones, `node:assert`. `node --test` encuentra automáticamente los archivos cuyo nombre termina en `.test.ts` (y otros patrones como `.test.js`), y ejecuta los archivos `.ts` con eliminación de tipos.

Crea una función para probar:

```ts
// src/precio.ts
export function convertirPrecio(texto: string): number {
  const digitos: string = texto.replace(/[^0-9.]/g, "");
  return Number(digitos);
}
```

Luego su prueba:

```ts
// tests/unitarias/precio.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { convertirPrecio } from "../../src/precio.ts";

test("convertirPrecio quita el símbolo de moneda y el separador de miles", () => {
  assert.equal(convertirPrecio("$ 1,250.50 USD"), 1250.5);
});

test("convertirPrecio maneja un valor sin decimales", () => {
  assert.equal(convertirPrecio("€300"), 300);
});
```

```bash
npm run test:unit
```

```bash
✔ convertirPrecio quita el símbolo de moneda y el separador de miles (0.79ms)
✔ convertirPrecio maneja un valor sin decimales (0.18ms)
ℹ tests 2
ℹ pass 2
ℹ fail 0
```

> **Nota:** La salida de este manual está abreviada. La salida real incluye más líneas de resumen, y los tiempos entre paréntesis cambian en cada ejecución. El resumen (`tests`, `pass`, `fail`) lo escribe Node.js, siempre en inglés.

> **Nota:** El import usa la extensión real del archivo: `"../../src/precio.ts"`. Node.js necesita el nombre exacto del archivo para encontrarlo, y la opción `allowImportingTsExtensions` de la sección 0.5 le indica a TypeScript que eso está permitido.

> **Caso de uso SDET: la compuerta de calidad de CI.** Un pipeline típico ejecuta estos comandos en orden, y se detiene en la primera falla:
>
> ```bash
> npm ci
> npm run typecheck
> npm run test:unit
> npx playwright test
> ```
>
> Los errores de tipos se detectan en segundos, antes de que empiecen siquiera las pruebas lentas en el navegador.

---

### 0.4 VS Code como IDE profesional

#### Extensiones indispensables

Instala cada extensión desde el panel de extensiones (`Cmd + Shift + X`), o desde la terminal con el comando `code`.

> **Nota:** Si no se encuentra el comando `code`, abre VS Code, presiona `Cmd + Shift + P` y ejecuta **Shell Command: Install 'code' command in PATH**.

##### ESLint (`dbaeumer.vscode-eslint`)

```bash
code --install-extension dbaeumer.vscode-eslint
```

**Qué hace.** ESLint es un **linter**: lee tu código y reporta patrones peligrosos que son válidos, pero casi siempre son errores. La extensión muestra esas advertencias directamente en el editor.

**Por qué les importa a los SDETs.** El error más común en las pruebas de Playwright es un **`await` olvidado**: `page.click("#enviar")` sin `await` inicia el clic pero no lo espera, así que la siguiente línea se ejecuta demasiado pronto. La prueba a veces pasa y a veces falla: es una **prueba inestable** (flaky test). El verificador de tipos no reporta esto. La regla de ESLint `@typescript-eslint/no-floating-promises` sí:

```bash
2:1  error  Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicitly marked as ignored with the `void` operator  @typescript-eslint/no-floating-promises
```

(ESLint escribe sus mensajes en inglés. Este dice que las promesas deben esperarse con `await`, terminar con `.catch` o `.then` con un manejador de rechazo, o marcarse explícitamente como ignoradas con el operador `void`.)

> **Advertencia de compatibilidad:** La extensión solo ejecuta ESLint; tu proyecto también necesita los paquetes `eslint` y `typescript-eslint`. A noviembre de 2026, `typescript-eslint` 8.74.0 es compatible con versiones de TypeScript **menores a 6.1**, así que `npm install` falla con `ERESOLVE` en un proyecto que usa TypeScript 7. Instala la extensión ahora; este manual configurará ESLint cuando `typescript-eslint` sea compatible con TypeScript 7. Mientras tanto, la configuración estricta de la sección 0.5 y revisar con cuidado cada `await` son tu red de seguridad.

##### Prettier (`esbenp.prettier-vscode`)

```bash
code --install-extension esbenp.prettier-vscode
```

**Qué hace.** Prettier es un **formateador de código**: reescribe los espacios, los saltos de línea, las comillas y las comas en un estilo único y consistente cada vez que guardas.

**Por qué importa.** En un equipo, desaparecen las discusiones sobre formato y los diffs llenos de ruido. Así, un pull request muestra solo los cambios reales de lógica, lo que hace la revisión de código más rápida y segura.

Instálalo también en el proyecto, para que todo el equipo use la misma versión, y crea su archivo de configuración:

```bash
npm install -D prettier
```

```json
{
  "semi": true,
  "singleQuote": false,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2
}
```

Guarda ese archivo como `.prettierrc` en la raíz del proyecto.

##### Error Lens (`usernamehw.errorlens`)

```bash
code --install-extension usernamehw.errorlens
```

**Qué hace.** Muestra cada error y cada advertencia como texto al final de la línea donde ocurre, en lugar de solo un subrayado rojo sobre el que tienes que pasar el mouse.

**Por qué importa.** Ves los errores de tipos en el momento en que los escribes, lo que acorta el ciclo de retroalimentación de minutos (ejecutar la prueba) a segundos.

##### Pretty TypeScript Errors (`yoavbls.pretty-ts-errors`)

```bash
code --install-extension yoavbls.pretty-ts-errors
```

**Qué hace.** Reformatea los mensajes de error de TypeScript con resaltado de sintaxis y saltos de línea.

**Por qué importa.** Los errores sobre tipos complejos, como los fixtures de Playwright o los tipos de respuestas de una API, pueden tener decenas de líneas. Esta extensión los vuelve legibles.

##### Playwright Test for VSCode (`ms-playwright.playwright`)

```bash
code --install-extension ms-playwright.playwright
```

**Qué hace.** Es la extensión oficial de Playwright, hecha por Microsoft. Agrega:

- Un botón ▶️ junto a cada prueba para ejecutarla o depurarla.
- Un panel **Test Explorer** que lista todas las pruebas del proyecto.
- **Record new**: graba tus acciones en un navegador y genera el código de la prueba.
- **Pick locator**: haz clic en un elemento de la página para obtener un localizador (locator) confiable.
- Una opción **Show browser** para ver cómo se ejecuta la prueba.

**Por qué importa.** Reemplaza muchos comandos de terminal y hace mucho más rápido depurar una prueba que falla.

#### Configuración del espacio de trabajo: `.vscode/settings.json`

Crea una carpeta `.vscode` en la raíz del proyecto, y dentro de ella un archivo `settings.json`. Esta configuración aplica solo a este proyecto y se comparte con tu equipo a través de Git.

```json
{
  // Formatea el archivo con Prettier cada vez que lo guardas.
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",

  // Al guardar: aplica las correcciones de ESLint y ordena/elimina los imports sin usar.
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "explicit"
  },

  // Sugerencias en línea (inlay hints): muestran en gris los tipos inferidos dentro del código.
  "editor.inlayHints.enabled": "on",
  "typescript.inlayHints.variableTypes.enabled": true,
  "typescript.inlayHints.parameterNames.enabled": "literals",
  "typescript.inlayHints.functionLikeReturnTypes.enabled": true,
  "typescript.inlayHints.parameterTypes.enabled": true,

  // Cuando mueves o renombras un archivo, actualiza todos los imports que apuntan a él.
  "typescript.updateImportsOnFileMove.enabled": "always"
}
```

> **Nota:** VS Code permite comentarios `//` en sus archivos de configuración, aunque el JSON normal no los permite.

| Opción | Efecto |
|---|---|
| `editor.formatOnSave` | Formatea el archivo cada vez que guardas |
| `editor.defaultFormatter` | Usa Prettier como formateador, en lugar del integrado de VS Code |
| `source.fixAll.eslint` | Aplica las correcciones automáticas de ESLint al guardar, una vez que ESLint esté configurado |
| `source.organizeImports` | Ordena los imports y elimina los que ya no usas |
| `editor.inlayHints.enabled` | Activa las sugerencias grises dentro del código |
| `variableTypes` | Muestra el tipo que TypeScript infirió para cada variable, como `: number` |
| `parameterNames` | Muestra los nombres de los parámetros junto a los argumentos literales, como `sumar(a: 5, b: 10)` |
| `functionLikeReturnTypes` | Muestra el tipo de retorno inferido de cada función |
| `parameterTypes` | Muestra los tipos inferidos de los parámetros de los callbacks |
| `updateImportsOnFileMove` | Corrige automáticamente las rutas de los imports cuando mueves archivos |

Las sugerencias en línea son especialmente útiles mientras aprendes: te muestran lo que TypeScript **infiere** sin que tú lo escribas, un tema que estudiarás en el Módulo 1.

#### Extensiones recomendadas para el equipo: `.vscode/extensions.json`

Cuando alguien del equipo abre el proyecto, VS Code le sugiere instalar estas extensiones automáticamente.

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "usernamehw.errorlens",
    "yoavbls.pretty-ts-errors",
    "ms-playwright.playwright"
  ]
}
```

---

### 0.5 El `tsconfig.json` base, línea por línea

`tsconfig.json` le dice al compilador de TypeScript **qué archivos revisar** y **qué reglas aplicar**. Créalo en la raíz del proyecto con este contenido:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noImplicitAny": true,
    "types": ["node"],
    "noEmit": true,
    "allowImportingTsExtensions": true,
    "skipLibCheck": true
  },
  "include": ["src/**/*", "tests/**/*"]
}
```

> **Nota:** Podrías generar un archivo inicial con `npx tsc --init`, pero TypeScript 7 genera una plantilla con opciones muy estrictas (`verbatimModuleSyntax`, `exactOptionalPropertyTypes`) y `"types": []`, lo que produce errores confusos para principiantes. Escribir el archivo tú mismo, línea por línea, es más claro.

#### `"target": "ES2022"`

**Qué significa.** La versión de JavaScript para la que está escrito tu código. JavaScript, cuyo nombre oficial es **ECMAScript**, recibe una nueva versión cada año: ES2020, ES2021, ES2022…

**Qué controla.**

1. **Qué funciones integradas conoce TypeScript.** Con `ES2022`, TypeScript sabe que existe `arreglo.at(-1)`. Con un target más antiguo, reportaría un error.
2. **Qué reescribiría `tsc` al emitir.** Si tu código usara sintaxis más nueva que el target, `tsc` la convertiría en código equivalente más antiguo.

**Por qué ES2022.** Todas las versiones de Node.js desde la 18 son totalmente compatibles con ES2022, así que no hay nada que reescribir. ES2022 también incluye funciones que usarás en este curso: `await` en el nivel superior, los campos privados de clase `#privado` y `.at()`.

#### `"module": "NodeNext"`

**Qué significa.** Qué sistema de módulos usan tus archivos, para que TypeScript revise correctamente tus sentencias `import` y `export`.

**Cómo decide.** Con `NodeNext`, TypeScript sigue las mismas reglas que Node.js: lee el campo `"type"` de tu `package.json`. Como configuraste `"type": "module"`, cada archivo `.ts` es un **módulo ES**.

#### `"moduleResolution": "NodeNext"`

**Qué significa.** Las reglas que usa TypeScript para **encontrar** el archivo detrás de cada `import`.

**La regla que sorprende a los principiantes.** En un módulo ES, un import relativo debe incluir la **extensión del archivo**, exactamente como lo exige Node.js:

```ts
// src/index.ts
import { convertirPrecio } from "./precio.ts";

const etiqueta: string = "$ 1,250.50 USD";
console.log(`${etiqueta} -> ${convertirPrecio(etiqueta)}`);
```

Si escribes `"./precio"` sin la extensión, ambas herramientas fallan:

```bash
error TS2835: Las rutas de acceso de importación relativas necesitan extensiones de archivo explícitas en las importaciones ECMAScript cuando “--moduleResolution” es “node16” o “nodenext”. ¿Quiso decir “./precio.js”?
```

```bash
Error [ERR_MODULE_NOT_FOUND]: Cannot find module '.../src/precio' imported from .../src/index.ts
```

> **Nota:** El error de TypeScript sugiere `./precio.js`, el nombre que tendría el archivo después de compilar. Como este proyecto nunca compila, usa `./precio.ts`, el archivo que realmente existe.

#### `"strict": true`

**Qué significa.** Activa de una sola vez toda una familia de verificaciones de seguridad. Las más importantes:

| Verificación | Qué evita |
|---|---|
| `noImplicitAny` | Variables y parámetros cuyo tipo TypeScript no puede determinar |
| `strictNullChecks` | Usar un valor que podría ser `null` o `undefined` sin revisarlo primero |
| `strictFunctionTypes` | Pasar una función con tipos de parámetros incompatibles |
| `strictPropertyInitialization` | Propiedades de clase que se declaran pero nunca reciben un valor |
| `useUnknownInCatchVariables` | Tratar un error capturado como si conocieras su tipo (Módulo 5) |
| `alwaysStrict` | El comportamiento antiguo y permisivo de JavaScript ("sloppy mode") |

**Por qué les importa a los SDETs.** Solo `strictNullChecks` ya evita la falla más común en tiempo de ejecución: `Cannot read properties of undefined` ("no se pueden leer propiedades de undefined"). En una suite de pruebas, esa falla aparece seguido cuando falta un elemento o un campo de una API, y esconde la causa real del problema.

#### `"noImplicitAny": true`

**Qué significa.** Todo valor debe tener un tipo conocido. Si TypeScript no puede determinarlo, reporta un error en lugar de usar en silencio `any`, un tipo que desactiva todas las verificaciones.

```ts
// src/any-implicito.ts
// @ts-expect-error: el parámetro 'nombre' no tiene tipo, así que en silencio se volvería 'any'
function saludar(nombre) {
  return "Hola, " + nombre;
}

console.log(saludar("Ana"));
```

Sin `// @ts-expect-error`, `npx tsc --locale es` reporta:

```bash
error TS7006: El parámetro 'nombre' tiene un tipo 'any' implícitamente.
```

> **Nota:** `strict: true` ya incluye `noImplicitAny`. Escribirlo explícitamente documenta la decisión y lo mantiene activo aunque alguien desactive `strict` más adelante.

#### `"types": ["node"]`

Carga las descripciones de tipos de Node.js desde `@types/node`. Desde TypeScript 6, el valor predeterminado es una lista vacía, así que sin esta línea TypeScript no conoce `process`, `node:test` ni `node:assert`:

```bash
error TS2591: No se encuentra el nombre "node:test". ¿Necesita instalar definiciones de tipo para el nodo? Pruebe "npm i --save-dev @types/node" y, a continuación, agregue "node" al campo de tipos del archivo tsconfig.
```

#### `"noEmit": true`

`tsc` solo revisa los tipos y nunca escribe archivos `.js`. Tus ejecutores (`tsx`, `node`, Playwright) ejecutan los archivos `.ts` directamente, así que los archivos compilados solo agregarían desorden.

#### `"allowImportingTsExtensions": true`

Permite imports que terminan en `.ts`, como `import { convertirPrecio } from "./precio.ts"`. TypeScript solo acepta esta opción junto con `noEmit`, porque los archivos `.js` compilados apuntarían a archivos `.ts` que ya no existen.

#### `"skipLibCheck": true`

Omite la revisión de los archivos de descripción de tipos (`.d.ts`) que hay dentro de `node_modules`. Esos archivos pertenecen a paquetes de otras personas; revisarlos hace más lenta cada ejecución y puede reportar errores que tú no puedes corregir.

#### `"include": ["src/**/*", "tests/**/*"]`

Los archivos que revisa TypeScript. `**` significa "cualquier carpeta, a cualquier profundidad", y `*` significa "cualquier archivo".

#### Cómo revisar la configuración final

Para ver la configuración que TypeScript realmente usa, incluidas las opciones que agrega automáticamente, ejecuta:

```bash
npx tsc --showConfig
```

---

### Ejercicios del Módulo 0

Cinco ejercicios. Crea cada archivo dentro de tu proyecto `ts-sdet-lab`, resuélvelo y revisa los resultados esperados antes de abrir la solución.

#### Ejercicio 1: Verificación previa del entorno

Los pipelines de automatización muchas veces empiezan con una **verificación previa** (preflight check): un script que revisa el entorno antes de ejecutar cualquier cosa, para que las fallas sean claras en lugar de misteriosas.

Crea `src/verificacion-previa.ts` con:

1. Una función `esAlMenos(version: string, minima: string): boolean` que compare dos versiones con el formato `mayor.menor.parche` y devuelva `true` si `version` es igual o más nueva que `minima`.
2. Código que compare la versión actual de Node.js (`process.versions.node`) con `"24.0.0"`:
   - Si es compatible, imprime `✔ Node.js <versión> es compatible`.
   - Si no, imprime `✘ Node.js <versión> es demasiado antigua. Instala la 24.0.0 o posterior.` y asigna `process.exitCode = 1`, para que CI marque el paso como fallido.

**Resultados esperados:**

| Llamada | Resultado |
|---|---|
| `esAlMenos("26.13.1", "24.0.0")` | `true` |
| `esAlMenos("24.0.0", "24.0.0")` | `true` |
| `esAlMenos("23.11.0", "24.0.0")` | `false` |
| `esAlMenos("24.10.0", "24.9.5")` | `true` (10 > 9 como números, aunque `"10" < "9"` como texto) |
| `npx tsx src/verificacion-previa.ts` en Node.js 26.13.1 | `✔ Node.js 26.13.1 es compatible` |

<details>
<summary>Solución</summary>

```ts
// src/verificacion-previa.ts
import assert from "node:assert/strict";

const VERSION_MINIMA_NODE: string = "24.0.0";

function esAlMenos(version: string, minima: string): boolean {
  // "26.13.1" -> [26, 13, 1]. Convertir a números es indispensable:
  // como texto, "10" < "9" porque "1" va antes que "9".
  const actual: number[] = version.split(".").map(Number);
  const requerida: number[] = minima.split(".").map(Number);

  for (let i: number = 0; i < 3; i++) {
    // "?? 0" trata una parte faltante, como en "24.1", como 0.
    const a: number = actual[i] ?? 0;
    const b: number = requerida[i] ?? 0;

    if (a > b) return true;
    if (a < b) return false;
    // Iguales: compara la siguiente parte.
  }

  return true; // Todas las partes son iguales.
}

// Autoverificaciones: si alguna aserción falla, el script se detiene con un error.
assert.equal(esAlMenos("26.13.1", "24.0.0"), true);
assert.equal(esAlMenos("24.0.0", "24.0.0"), true);
assert.equal(esAlMenos("23.11.0", "24.0.0"), false);
assert.equal(esAlMenos("24.10.0", "24.9.5"), true);

const versionNode: string = process.versions.node;

if (esAlMenos(versionNode, VERSION_MINIMA_NODE)) {
  console.log(`✔ Node.js ${versionNode} es compatible`);
} else {
  console.log(`✘ Node.js ${versionNode} es demasiado antigua. Instala la ${VERSION_MINIMA_NODE} o posterior.`);
  // exitCode deja que el script termine normalmente, pero le reporta la falla a la terminal y a CI.
  process.exitCode = 1;
}
```

</details>

#### Ejercicio 2: Ejecutar no es revisar

Este archivo tiene dos errores. Cópialo en `src/con-errores.ts` sin cambiar nada:

```ts
// src/con-errores.ts
// @ts-nocheck: elimina esta línea durante el ejercicio
function sumar(a: number, b: number): number {
  return a + b;
}

function saludar(nombre) {
  return "Hola, " + nombre;
}

console.log(sumar("5", 10));
console.log(saludar("Ana"));
```

1. **Predice** la salida antes de ejecutarlo.
2. Ejecuta `npx tsx src/con-errores.ts` y compara con tu predicción.
3. Elimina la línea `// @ts-nocheck` y ejecuta `npx tsc`. Anota cada código de error.
4. Corrige ambos errores, para que el archivo imprima `15` y `Hola, Ana`, y `npx tsc` no reporte errores.

**Resultados esperados:**

| Paso | Resultado |
|---|---|
| Paso 2 | `510` y `Hola, Ana` |
| Paso 3 | `TS2345` (un texto pasado como número) y `TS7006` (`nombre` tiene el tipo `any` implícitamente) |
| Paso 4 | `15`, `Hola, Ana`, y `npx tsc` termina sin mostrar nada |

<details>
<summary>Solución</summary>

`sumar("5", 10)` imprime `510`, porque cuando un lado de `+` es texto, JavaScript une en lugar de sumar. El programa no falla, y eso hace peligroso este tipo de error. Solo `tsc` lo detecta.

```ts
// src/con-errores.ts
function sumar(a: number, b: number): number {
  return a + b;
}

// Corrige TS7006: dale al parámetro un tipo explícito.
function saludar(nombre: string): string {
  return "Hola, " + nombre;
}

// Corrige TS2345: pasa un número, no el texto "5".
console.log(sumar(5, 10));
console.log(saludar("Ana"));
```

</details>

#### Ejercicio 3: Un conjunto profesional de scripts

Configura los scripts de tu proyecto para que alguien del equipo pueda trabajar solo con estos comandos:

| Comando | Debe |
|---|---|
| `npm run start` | Ejecutar `src/index.ts` una vez con tsx |
| `npm run dev` | Ejecutar `src/index.ts` con tsx y volver a ejecutarlo cada vez que se guarda |
| `npm run typecheck` | Revisar los tipos de todo el proyecto |
| `npm run test:unit` | Ejecutar las pruebas unitarias con el ejecutor de pruebas de Node.js |
| `npm run check` | Ejecutar `typecheck` y luego `test:unit`, y detenerse si el primero falla |

**Resultados esperados:**

- `npm run` lista los cinco scripts.
- `npm run check` imprime la salida de `tsc` y después los resultados de las pruebas.
- Si agregas un error de tipos a cualquier archivo, `npm run check` se detiene antes de ejecutar las pruebas.

<details>
<summary>Solución</summary>

```bash
npm pkg set scripts.start="tsx src/index.ts"
npm pkg set scripts.dev="tsx watch src/index.ts"
npm pkg set scripts.typecheck="tsc"
npm pkg set scripts.test:unit="node --test"
npm pkg set scripts.check="npm run typecheck && npm run test:unit"
```

Sección `scripts` resultante:

```json
{
  "scripts": {
    "start": "tsx src/index.ts",
    "dev": "tsx watch src/index.ts",
    "typecheck": "tsc",
    "test:unit": "node --test",
    "check": "npm run typecheck && npm run test:unit"
  }
}
```

`&&` ejecuta el segundo comando **solo si el primero tiene éxito**. Si `tsc` encuentra errores, termina con un código de falla y las pruebas nunca empiezan. Es la misma lógica de "fallar rápido" que usa un pipeline de CI.

</details>

#### Ejercicio 4: Normalizar el texto de la interfaz, con pruebas unitarias

El texto que se lee de una página web casi nunca coincide exactamente con el valor esperado. Muchas veces trae espacios al inicio o al final, saltos de línea, tabulaciones y **espacios de no separación** (`\u00A0`, el `&nbsp;` de HTML), que se ven como espacios normales pero hacen fallar una comparación estricta.

1. Crea `src/normalizar-texto.ts` con una función exportada `normalizarTexto(textoCrudo: string): string` que:
   - Elimine los espacios del inicio y del final.
   - Reemplace cada secuencia de espacios en blanco (espacios, tabulaciones, saltos de línea, espacios de no separación) por un solo espacio normal.
2. Crea `tests/unitarias/normalizar-texto.test.ts` con al menos cuatro pruebas.
3. Ejecuta `npm run test:unit` y `npm run typecheck`.

**Resultados esperados:**

| Entrada | Salida |
|---|---|
| `"  Agregar al carrito  "` | `"Agregar al carrito"` |
| `"Total:\n\t$ 59.99"` | `"Total: $ 59.99"` |
| `"Precio\u00A0por\u00A0mes"` | `"Precio por mes"` |
| `"   "` | `""` |

<details>
<summary>Solución</summary>

```ts
// src/normalizar-texto.ts
export function normalizarTexto(textoCrudo: string): string {
  // \s coincide con cualquier carácter de espacio en blanco: espacio, tabulación (\t),
  // salto de línea (\n), retorno de carro (\r) y espacio de no separación (\u00A0).
  // \s+ coincide con una secuencia de uno o más de ellos; la bandera g reemplaza todas las secuencias.
  return textoCrudo.replace(/\s+/g, " ").trim();
}
```

```ts
// tests/unitarias/normalizar-texto.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizarTexto } from "../../src/normalizar-texto.ts";

test("elimina los espacios del inicio y del final", () => {
  assert.equal(normalizarTexto("  Agregar al carrito  "), "Agregar al carrito");
});

test("convierte saltos de línea y tabulaciones en un solo espacio", () => {
  assert.equal(normalizarTexto("Total:\n\t$ 59.99"), "Total: $ 59.99");
});

test("convierte los espacios de no separación en espacios normales", () => {
  assert.equal(normalizarTexto("Precio\u00A0por\u00A0mes"), "Precio por mes");
});

test("devuelve un texto vacío si la entrada solo tiene espacios", () => {
  assert.equal(normalizarTexto("   "), "");
});
```

Salida esperada de `npm run test:unit`:

```bash
✔ elimina los espacios del inicio y del final (0.75ms)
✔ convierte saltos de línea y tabulaciones en un solo espacio (0.13ms)
✔ convierte los espacios de no separación en espacios normales (0.09ms)
✔ devuelve un texto vacío si la entrada solo tiene espacios (0.08ms)
ℹ pass 4
ℹ fail 0
```

Si también conservaste las pruebas de `convertirPrecio` de la sección 0.3, el ejecutor reporta 6 pruebas en lugar de 4.

</details>

#### Ejercicio 5: Diagnostica una configuración rota

El proyecto de alguien de tu equipo falla, y tienes que arreglarlo. Prepáralo en tu laboratorio así:

1. En `tsconfig.json`, elimina la línea `"types": ["node"],`.
2. Crea estos dos archivos:

```ts
// src/localizadores.ts
export const BOTON_INICIAR_SESION: string = "#iniciar-sesion";
```

```ts
// src/roto.ts
// @ts-nocheck: elimina esta línea durante el ejercicio
import { BOTON_INICIAR_SESION } from "./localizadores";

enum Entorno {
  Pruebas = "pruebas",
  Produccion = "produccion",
}

console.log(`Haciendo clic en ${BOTON_INICIAR_SESION} en ${Entorno.Pruebas}`);
console.log(`Versión de Node.js: ${process.version}`);
```

3. Elimina la línea `// @ts-nocheck`, y después ejecuta `npx tsc --locale es` y `node src/roto.ts`.
4. Para cada problema, anota el error y su causa, y corrígelo.

**Reglas para la corrección:**

- El archivo debe ejecutarse con `node src/roto.ts`, sin tsx.
- `npx tsc` debe terminar sin errores.
- La salida no debe cambiar.

**Resultados esperados:**

| Problema | Error |
|---|---|
| Faltan los tipos de Node.js | `TS2591: No se encuentra el nombre "process"` |
| Import sin extensión | `TS2835` de `tsc`, y `ERR_MODULE_NOT_FOUND` de Node.js |
| `enum` con Node.js nativo | `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX` |

> **Nota:** `tsc` reporta todos los errores de tipos a la vez, pero Node.js se detiene en el primer error que encuentra. Primero reporta el `enum`; solo ves `ERR_MODULE_NOT_FOUND` después de corregir el `enum`. Esta es otra razón para ejecutar `npx tsc` antes de ejecutar el código.

Después de la corrección, `node src/roto.ts` imprime:

```bash
Haciendo clic en #iniciar-sesion en pruebas
Versión de Node.js: v26.13.1
```

(La segunda línea muestra tu propia versión de Node.js.)

<details>
<summary>Solución</summary>

1. **Restaura `"types": ["node"]`** en `tsconfig.json`. Desde TypeScript 6, no se carga ningún tipo de Node.js a menos que lo pongas en la lista.
2. **Agrega la extensión del archivo** al import: `"./localizadores.ts"`. En los módulos ES, Node.js exige el nombre exacto del archivo, y TypeScript aplica la misma regla con `NodeNext`.
3. **Reemplaza el `enum`.** Node.js nativo solo borra los tipos, y un `enum` genera código real. Un objeto marcado con `as const` da el mismo resultado usando solo sintaxis borrable. El Módulo 4 explica `as const` a fondo.

```ts
// src/roto.ts
import { BOTON_INICIAR_SESION } from "./localizadores.ts";

// "as const" vuelve de solo lectura cada propiedad, y conserva su valor exacto
// ("pruebas") como su tipo, en lugar del tipo general string.
const Entorno = {
  Pruebas: "pruebas",
  Produccion: "produccion",
} as const;

console.log(`Haciendo clic en ${BOTON_INICIAR_SESION} en ${Entorno.Pruebas}`);
console.log(`Versión de Node.js: ${process.version}`);
```

**Alternativa:** conserva el `enum` y ejecuta el archivo con `npx tsx src/roto.ts`. Eso rompe la regla "debe ejecutarse con `node`", pero es una opción válida en un proyecto real que usa tsx.

> **Consejo:** TypeScript tiene una opción que te avisa sobre la sintaxis no borrable mientras escribes: `"erasableSyntaxOnly": true`. Con ella, escribir `enum` reporta `error TS1294: Esta sintaxis no se permite cuando "erasableSyntaxOnly" está habilitado.` Este curso no la activa, porque los módulos posteriores usan parameter properties (Módulo 4) y ejecutarás esos ejemplos con tsx.

</details>

---

## Módulo 1: Fundamentos del lenguaje, memoria y motor de ejecución

Este módulo explica qué pasa realmente cuando tu código se ejecuta: cómo guarda la máquina los valores, en qué orden ejecuta las instrucciones y cómo el sistema de tipos de TypeScript te protege antes de que algo se ejecute. Todos los temas posteriores de este manual, desde el `await` de Playwright hasta los genéricos, se construyen sobre estos mecanismos.

> **Cómo ejecutar los ejemplos de este módulo:** Crea una carpeta `src/modulo-1/` en tu proyecto `ts-sdet-lab`. Ejecuta cada archivo con `npx tsx src/modulo-1/<archivo>.ts`, salvo que el ejemplo indique otra cosa.

### 1.0 Los bloques básicos que necesitas primero

Antes de entrar al motor, necesitas cuatro piezas de sintaxis. Cada una se explica a fondo más adelante; esto es solo lo suficiente para leer los ejemplos.

```ts
// src/modulo-1/bloques-basicos.ts

// 1. Una variable: un nombre para un valor. "const" significa que no se puede reasignar.
const nombreNavegador: string = "chromium";

// 2. "let" declara una variable que sí se puede reasignar.
let reintentos: number = 0;
reintentos = reintentos + 1;

// 3. Una función: un bloque de código con nombre que recibe entradas (parámetros)
//    y devuelve una salida (valor de retorno).
function construirTitulo(pagina: string, intento: number): string {
  return `${pagina} - intento ${intento}`;
}

// 4. Un objeto: un grupo de valores con nombre (propiedades).
const casoDePrueba: { id: number; titulo: string } = {
  id: 101,
  titulo: "Iniciar sesión con credenciales válidas",
};

console.log(nombreNavegador, reintentos);
console.log(construirTitulo("Login", reintentos));
console.log(casoDePrueba.titulo);
```

```bash
chromium 1
Login - intento 1
Iniciar sesión con credenciales válidas
```

- `: string` o `: number` después de un nombre es una **anotación de tipo**: una promesa sobre qué tipo de valor guarda ese nombre.
- El texto entre comillas invertidas (`` ` ``) es una **plantilla literal** (template literal): `${...}` inserta un valor dentro del texto.
- `console.log` imprime valores en la terminal.

---

### 1.1 Anatomía del runtime

#### Node.js y el motor V8

**Concepto.** Imagina una fábrica. **V8** es la sala de máquinas: toma tu JavaScript y lo convierte en instrucciones de máquina. **Node.js** es el resto de la fábrica construida alrededor de ese motor: los andenes de carga (la red), el almacén (el sistema de archivos), el reloj (los temporizadores) y el departamento de logística (**libuv**, una biblioteca que habla con el sistema operativo y se encarga de todo lo que implica esperar).

**Bajo el capó.** V8 no traduce todo tu programa de una sola vez. Usa una técnica llamada **JIT** (Just-In-Time, compilación justo a tiempo):

1. El **parser** (analizador) lee el código y construye un AST, un árbol que representa su estructura.
2. **Ignition**, el intérprete de V8, convierte el AST en **bytecode**, un conjunto compacto de instrucciones, y empieza a ejecutarlo de inmediato.
3. Mientras el código se ejecuta, V8 observa qué funciones se llaman con más frecuencia (las funciones **calientes**). Las compila a código máquina optimizado con sus compiladores más rápidos: **Sparkplug**, **Maglev** y **TurboFan**.
4. El código optimizado se apoya en suposiciones, como "esta función siempre recibe números". Si una suposición se rompe, V8 **desoptimiza**: descarta el código optimizado y vuelve al bytecode.

El dato clave para todo lo que sigue: **V8 ejecuta tu JavaScript en un solo hilo.** Un hilo (thread) es una sola línea de ejecución; un solo hilo significa que solo una parte de tu código se ejecuta en cada momento. Las operaciones que esperan, como las peticiones de red o los temporizadores, se le entregan a libuv, que usa el sistema operativo y sus propios hilos auxiliares, así que tu código nunca se queda parado esperando.

Puedes ver las versiones de estos componentes:

```ts
// src/modulo-1/versiones-runtime.ts
console.log(`Node.js: ${process.versions.node}`);
console.log(`V8:      ${process.versions.v8}`);
console.log(`libuv:   ${process.versions.uv}`);
```

```bash
Node.js: 26.13.1
V8:      14.6.202.34-node.40
libuv:   1.52.1
```

(Tus versiones exactas pueden ser distintas).

> **Caso de uso para SDET: nunca bloquees el hilo.** Playwright envía comandos al navegador y recibe respuestas a través de Node.js. Si tu código ejecuta un cálculo largo, o un ciclo de "espera activa" como `while (Date.now() < fin) {}`, el único hilo queda ocupado, y Playwright no puede procesar las respuestas del navegador hasta que termine. Entonces las pruebas se cuelgan o agotan su tiempo sin una razón visible. Espera siempre con los métodos de espera de Playwright, que liberan el hilo mientras esperan.

#### La pila de llamadas (Call Stack)

**Concepto.** La **pila de llamadas** es una pila de platos. Cada vez que se llama a una función, se coloca un plato nuevo (un **marco de pila**, stack frame) encima. El marco guarda los parámetros de la función, sus variables locales y el lugar al que debe regresar. Cuando la función termina, su plato se retira. La máquina siempre trabaja con el plato de arriba. Este orden se llama **LIFO**: Last In, First Out (el último en entrar es el primero en salir).

```ts
// src/modulo-1/pila-de-llamadas.ts
function iniciarSesion(usuario: string): void {
  console.log(`  -> iniciarSesion("${usuario}") empieza`);
  llenarCampo("usuario", usuario);
  console.log(`  <- iniciarSesion("${usuario}") termina`);
}

function llenarCampo(campo: string, valor: string): void {
  console.log(`    -> llenarCampo("${campo}") empieza`);
  validar(valor);
  console.log(`    <- llenarCampo("${campo}") termina`);
}

function validar(valor: string): void {
  console.log(`      -> validar("${valor}") se ejecuta en la cima de la pila`);
}

console.log("-> el script principal empieza");
iniciarSesion("ana");
console.log("<- el script principal termina");
```

```bash
-> el script principal empieza
  -> iniciarSesion("ana") empieza
    -> llenarCampo("usuario") empieza
      -> validar("ana") se ejecuta en la cima de la pila
    <- llenarCampo("usuario") termina
  <- iniciarSesion("ana") termina
<- el script principal termina
```

En el momento en que `validar` se ejecuta, la pila contiene, de abajo hacia arriba: el script principal, `iniciarSesion`, `llenarCampo` y `validar`. Cada función solo puede terminar después de que todas las funciones que están encima de ella hayan terminado.

**Desbordamiento de pila (stack overflow).** La pila tiene un tamaño limitado. Una función que se llama a sí misma para siempre (**recursión** infinita) sigue agregando platos hasta que la pila se llena:

```ts
// src/modulo-1/desbordamiento-de-pila.ts
function reintentarParaSiempre(intento: number): number {
  // Error: no hay ninguna condición que detenga la recursión.
  return reintentarParaSiempre(intento + 1);
}

try {
  reintentarParaSiempre(1);
} catch (error) {
  if (error instanceof Error) {
    console.log(`${error.name}: ${error.message}`);
  }
}
```

```bash
RangeError: Maximum call stack size exceeded
```

> **Nota:** Node.js imprime sus mensajes de error en inglés. Este manual los muestra exactamente como aparecen en tu terminal. Aquí, `Maximum call stack size exceeded` significa "se excedió el tamaño máximo de la pila de llamadas".

> **Caso de uso para SDET: leer un stack trace.** Cuando una prueba falla, el reporte de error incluye un **stack trace** (traza de la pila): la lista de marcos que había en la pila cuando ocurrió el error. La **primera línea** indica dónde se lanzó el error; cada línea de abajo es la función que llamó a la de arriba. Leer de arriba hacia abajo te muestra el camino exacto que llevó a la falla: por ejemplo, desde el método de un page object hasta la línea de la prueba que lo llamó.

#### El montículo de memoria (Memory Heap)

**Concepto.** Si la pila es un escritorio pequeño donde tienes lo que estás usando en este momento, el **montículo** (heap) es una bodega grande. Los objetos, los arreglos y las funciones viven en el montículo, porque pueden ser grandes y pueden sobrevivir a la función que los creó. Una variable que contiene un objeto no contiene el objeto en sí: contiene una **referencia**, que es la dirección del objeto en la bodega.

**Bajo el capó.** Esta diferencia cambia lo que pasa cuando copias una variable:

- Los **valores primitivos** (números, texto, booleanos…) se copian: obtienes una copia independiente.
- Los **objetos** no se copian: copias la **referencia**, así que ambas variables apuntan al mismo objeto en el montículo.

```ts
// src/modulo-1/valor-vs-referencia.ts
// Primitivo: una copia independiente.
let intentosOriginales: number = 1;
let intentosCopiados: number = intentosOriginales;
intentosCopiados = 99;
console.log(`intentosOriginales: ${intentosOriginales}`);

// Objeto: ambos nombres apuntan al MISMO objeto en el montículo.
const usuarioBase: { nombre: string; rol: string } = { nombre: "Ana", rol: "lector" };
const usuarioAdmin: { nombre: string; rol: string } = usuarioBase;
usuarioAdmin.rol = "admin";
console.log(`usuarioBase.rol: ${usuarioBase.rol}`);
console.log(`¿Mismo objeto? ${usuarioBase === usuarioAdmin}`);

// structuredClone crea una copia real e independiente (una "copia profunda").
const usuarioEditor: { nombre: string; rol: string } = structuredClone(usuarioBase);
usuarioEditor.rol = "editor";
console.log(`usuarioBase.rol después de clonar: ${usuarioBase.rol}`);
console.log(`¿Mismo objeto? ${usuarioBase === usuarioEditor}`);
```

```bash
intentosOriginales: 1
usuarioBase.rol: admin
¿Mismo objeto? true
usuarioBase.rol después de clonar: admin
¿Mismo objeto? false
```

`usuarioAdmin.rol = "admin"` también cambió `usuarioBase`, porque solo existe un objeto.

> **Nota:** La regla "primitivos en la pila, objetos en el montículo" es un modelo mental. El almacenamiento real de V8 es más complejo (por ejemplo, las cadenas largas también viven en el montículo), pero el comportamiento que observas, copia para los primitivos y referencia compartida para los objetos, es exacto.

> **Caso de uso para SDET: los datos de prueba compartidos causan pruebas inestables (flaky tests).** Imagina un objeto `usuarioBase` compartido por muchas pruebas. Una prueba cambia su `rol` a `"admin"`. Todas las pruebas que se ejecutan después reciben un usuario administrador, así que los resultados dependen del **orden** en que se ejecutan las pruebas. Cuando Playwright ejecuta las pruebas en paralelo o en otro orden, empiezan a fallar al azar. La solución: crea datos nuevos para cada prueba, con una función que devuelva un objeto nuevo o con `structuredClone`.

#### Recolección de basura (Garbage Collection)

**Concepto.** Nunca eliminas objetos a mano. El **recolector de basura** (Garbage Collector, GC) de V8 encuentra los objetos que tu programa ya no puede usar y libera su memoria. Un objeto está vivo mientras sea **alcanzable**: mientras exista una cadena de referencias hacia él que empiece en una **raíz**. Las raíces son las variables globales, las variables de nivel superior del módulo y las variables de las funciones que están en la pila en ese momento.

**Bajo el capó: marcado y barrido (mark and sweep).**

1. **Marcado:** el GC parte de cada raíz y sigue cada referencia, marcando como vivo cada objeto que alcanza.
2. **Barrido:** todo objeto que no quedó marcado es inalcanzable, así que su memoria se libera.

V8 también usa una estrategia **generacional**, basada en la observación de que la mayoría de los objetos mueren jóvenes:

- Los objetos nuevos se crean en la **generación joven**, un área pequeña que se limpia con mucha frecuencia y muy rápido.
- Los objetos que sobreviven a un par de limpiezas pasan a la **generación vieja**, que es más grande y se limpia con menos frecuencia con un marcado y barrido completo (más una **compactación**, que junta los objetos para evitar huecos en la memoria).

La mayor parte de este trabajo ocurre en pasos pequeños o en hilos auxiliares, así que tu programa rara vez se detiene por mucho tiempo.

**Fugas de memoria.** El GC solo puede liberar objetos **inalcanzables**. Una **fuga de memoria** (memory leak) ocurre cuando tu código conserva una referencia a datos que ya no necesita, una **referencia colgada**, así que el GC tiene que mantenerlos vivos para siempre. Causas comunes:

- Un arreglo o una caché global que solo crece.
- Escuchadores de eventos (event listeners) que se agregan pero nunca se quitan.
- Temporizadores creados con `setInterval` que nunca se detienen.
- Closures (sección 1.3) que capturan objetos grandes.

Este experimento lo mide. Ejecútalo con **`node`** en lugar de tsx, porque necesita la opción `--expose-gc`, que permite al código forzar una recolección de basura antes de cada medición:

```ts
// src/modulo-1/fuga-de-memoria.ts
// Un arreglo de nivel de módulo: es alcanzable durante toda la vida del programa.
const registroRespuestas: number[][] = [];

function heapUsadoMb(): number {
  // gc solo existe cuando Node.js se ejecuta con --expose-gc; "?.()" lo llama solo si existe.
  globalThis.gc?.();
  return Math.round(process.memoryUsage().heapUsed / 1024 / 1024);
}

function ejecutarPrueba(numeroPrueba: number, guardarRespuesta: boolean): void {
  // Una respuesta de API falsa con 25,000 números.
  const respuestaFalsa: number[] = Array.from({ length: 25_000 }, () => numeroPrueba);
  if (guardarRespuesta) {
    // Guardarla en el arreglo del módulo la mantiene alcanzable después de que la función termina.
    registroRespuestas.push(respuestaFalsa);
  }
  // Si no, cuando la función termina, nada hace referencia a respuestaFalsa: se vuelve basura.
}

console.log(`Inicio: ${heapUsadoMb()} MB`);

for (let i: number = 0; i < 500; i++) ejecutarPrueba(i, false);
console.log(`Después de 500 pruebas sin guardar respuestas: ${heapUsadoMb()} MB`);

for (let i: number = 0; i < 500; i++) ejecutarPrueba(i, true);
console.log(`Después de 500 pruebas guardando cada respuesta: ${heapUsadoMb()} MB`);

registroRespuestas.length = 0; // Vacía el arreglo: las respuestas se vuelven inalcanzables.
console.log(`Después de limpiar el registro: ${heapUsadoMb()} MB`);
```

```bash
node --expose-gc src/modulo-1/fuga-de-memoria.ts
```

```bash
Inicio: 7 MB
Después de 500 pruebas sin guardar respuestas: 8 MB
Después de 500 pruebas guardando cada respuesta: 103 MB
Después de limpiar el registro: 8 MB
```

(Tus números serán un poco distintos). La memoria se mantiene estable cuando las respuestas se descartan, crece unos 95 MB cuando se guardan y vuelve a la normalidad cuando se elimina la última referencia.

> **Caso de uso para SDET: workers que se quedan sin memoria.** Playwright ejecuta muchos archivos de prueba en el mismo proceso **worker**. Si un helper guarda cada respuesta de API, cada captura de pantalla o cada línea de log en un arreglo de nivel de módulo "para depurar", la memoria crece con cada prueba, hasta que el worker falla con `JavaScript heap out of memory`. La falla aparece en una prueba cualquiera, lejos de la causa real. Mantén los datos dentro de la prueba que los necesita y limpia cualquier caché compartida en un paso de limpieza.

#### El bucle de eventos (Event Loop)

**Concepto.** Imagina la cocina de un restaurante con **un solo chef**: el único hilo. El chef prepara un platillo a la vez y nunca se detiene a la mitad de un platillo (una función siempre se ejecuta hasta terminar). Cuando un platillo necesita esperar, por ejemplo 10 minutos en el horno, el chef no se queda parado frente al horno: un ayudante (libuv y el sistema operativo) lo vigila, y cuando está listo, el ayudante pone una comanda en un tablero. El chef toma la siguiente comanda solo después de terminar el platillo actual.

Hay dos tableros de comandas:

- La **cola de tareas** (o **cola de macrotareas**): comandas normales, como un temporizador que venció (`setTimeout`) o una respuesta de red que llegó.
- La **cola de microtareas**: comandas urgentes, como la continuación de una promesa (`.then`, el código después de un `await`) o una función programada con `queueMicrotask`. El chef atiende **todas** las comandas urgentes, incluidas las nuevas que se agreguen mientras tanto, antes de tomar la siguiente comanda normal.

**Bajo el capó: el ciclo.**

1. Ejecutar el código síncrono actual hasta que la pila de llamadas quede vacía.
2. Ejecutar **todas** las microtareas, hasta que la cola de microtareas quede vacía.
3. Tomar **una** macrotarea de la cola de tareas y ejecutarla.
4. Volver al paso 2.

Una **promesa** (Promise) es un objeto que representa un resultado que todavía no está listo; el Módulo 5 la explica a fondo. Por ahora: `Promise.resolve().then(callback)` programa `callback` como una microtarea.

```ts
// src/modulo-1/orden-bucle-eventos.ts
console.log("1. Empieza el código síncrono");

setTimeout(() => {
  console.log("5. Macrotarea: callback de setTimeout");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Microtarea: callback de .then de la promesa");
});

queueMicrotask(() => {
  console.log("4. Microtarea: callback de queueMicrotask");
});

console.log("2. Termina el código síncrono");
```

```bash
1. Empieza el código síncrono
2. Termina el código síncrono
3. Microtarea: callback de .then de la promesa
4. Microtarea: callback de queueMicrotask
5. Macrotarea: callback de setTimeout
```

`setTimeout(..., 0)` no significa "ejecutar ahora": significa "poner una comanda en el tablero normal lo antes posible". El código síncrono y todas las microtareas siempre se ejecutan primero.

**Las microtareas siempre se adelantan en la fila.** Una microtarea que programa otra microtarea se sigue ejecutando antes que cualquier macrotarea en espera:

```ts
// src/modulo-1/cadena-microtareas.ts
setTimeout(() => console.log("4. Por fin se ejecuta el temporizador"), 0);

queueMicrotask(() => {
  console.log("1. Microtarea A");
  queueMicrotask(() => {
    console.log("2. Microtarea B, programada por A");
    queueMicrotask(() => console.log("3. Microtarea C, programada por B"));
  });
});
```

```bash
1. Microtarea A
2. Microtarea B, programada por A
3. Microtarea C, programada por B
4. Por fin se ejecuta el temporizador
```

> **Nota:** Si las microtareas siguen programando nuevas microtareas para siempre, el temporizador nunca se ejecuta. Esto se llama **inanición** (starvation).

**Bloquear el bucle.** El retraso de un temporizador es un **mínimo**, no una garantía. Si el código síncrono mantiene ocupado al chef, la comanda espera:

```ts
// src/modulo-1/temporizador-bloqueado.ts
const inicio: number = Date.now();

setTimeout(() => {
  console.log(`El temporizador programado para 0 ms se disparó después de ${Date.now() - inicio} ms`);
}, 0);

// Un ciclo de espera activa: mantiene ocupado el único hilo durante 200 ms.
while (Date.now() - inicio < 200) {
  // No hace nada, pero el hilo tampoco puede hacer otra cosa.
}

console.log("Terminó el ciclo de espera activa");
```

```bash
Terminó el ciclo de espera activa
El temporizador programado para 0 ms se disparó después de 200 ms
```

(El número puede ser uno o dos milisegundos mayor).

**Las fases del bucle de eventos de Node.js.** Node.js organiza la cola de tareas en **fases** que se ejecutan en un ciclo fijo:

| Fase | Qué se ejecuta ahí |
|---|---|
| **timers** | Los callbacks de `setTimeout` y `setInterval` cuyo tiempo ya pasó |
| **pending callbacks** | Algunos callbacks del sistema que se retrasaron del ciclo anterior |
| **poll** | Espera y procesa operaciones de entrada/salida (I/O): respuestas de red, archivos |
| **check** | Los callbacks de `setImmediate` |
| **close callbacks** | Callbacks de limpieza, como una conexión cerrada |

Entre cada callback de cada fase, Node.js vacía las colas de microtareas.

Dos detalles que sorprenden incluso a desarrolladores con experiencia:

- **`process.nextTick`** tiene su propia cola, con una prioridad todavía mayor que las promesas en el código CommonJS antiguo. Pero en un módulo ES (tu proyecto usa `"type": "module"`), los callbacks de las promesas se ejecutan **antes** que los de `nextTick`, porque el propio módulo se ejecuta dentro de un trabajo de promesa.
- **`setTimeout(fn, 0)` frente a `setImmediate(fn)`** en el script principal: su orden **cambia entre ejecuciones**, según qué tan rápido arranque el proceso. Nunca escribas código que dependa de eso.

> **Caso de uso para SDET: por qué importan `await` y las esperas de Playwright.** Cada acción de Playwright, como `page.click()`, envía un mensaje al navegador y devuelve una promesa. La respuesta llega después, como una tarea en el bucle de eventos. Si olvidas el `await`, la siguiente línea de tu prueba se ejecuta **antes** de que haya ocurrido el clic: la clásica prueba inestable, que pasa cuando el navegador es rápido y falla cuando es lento. Y una "espera" construida con `setTimeout` no espera a que la página esté lista; solo espera un tiempo fijo. Los locators de Playwright con espera automática y sus aserciones (assertions) con `expect` reintentan hasta que la condición se cumple, y por eso son confiables.

---

### 1.2 Tipos primitivos y coerción

#### Los siete tipos primitivos

Un **primitivo** es un valor básico que no es un objeto. TypeScript tiene siete:

| Tipo | Valores de ejemplo | Notas |
|---|---|---|
| `string` | `"Ana"`, `'#login'`, `` `Hola ${nombre}` `` | Texto |
| `number` | `42`, `3.14`, `-7`, `NaN`, `Infinity` | Cualquier número, entero o decimal |
| `boolean` | `true`, `false` | Sí o no |
| `bigint` | `9007199254740993n` | Enteros de cualquier tamaño; fíjate en la `n` del final |
| `symbol` | `Symbol("id")` | Un valor único, garantizado distinto de cualquier otro |
| `undefined` | `undefined` | "Nunca se asignó un valor" |
| `null` | `null` | "Vacío a propósito" |

El operador `typeof` te dice el tipo de un valor en tiempo de ejecución:

```ts
// src/modulo-1/primitivos.ts
const nombreUsuario: string = "Ana";
const precio: number = 19.99;
const esVisible: boolean = true;
const idPedido: bigint = 9007199254740993n;
const claveUnica: symbol = Symbol("sesion");
const sinAsignar: undefined = undefined;
const vacio: null = null;

console.log(typeof nombreUsuario);
console.log(typeof precio);
console.log(typeof esVisible);
console.log(typeof idPedido);
console.log(typeof claveUnica);
console.log(typeof sinAsignar);
console.log(typeof vacio);
```

```bash
string
number
boolean
bigint
symbol
undefined
object
```

> **Nota:** `typeof null` devuelve `"object"`. Es un error de la primera versión de JavaScript, de 1995, que se conserva para siempre por compatibilidad. Para comprobar si algo es `null`, compáralo directamente: `valor === null`.

**Los primitivos son inmutables.** No puedes cambiar un primitivo; las operaciones siempre crean un valor nuevo. `"ana".toUpperCase()` devuelve una cadena nueva, `"ANA"`, y la original sigue siendo `"ana"`.

#### Dos trampas numéricas que todo SDET debe conocer

**1. Precisión decimal.** `number` guarda los valores en binario (el formato IEEE 754). Muchas fracciones decimales, como `0.1`, no se pueden representar con exactitud en binario, igual que 1/3 no se puede escribir con exactitud en decimal (0.3333…).

**2. Enteros grandes.** `number` representa enteros con exactitud solo hasta `Number.MAX_SAFE_INTEGER` (9,007,199,254,740,991). Más allá de eso, redondea en silencio.

```ts
// src/modulo-1/trampas-numericas.ts
const subtotal: number = 0.1 + 0.2;
console.log(`0.1 + 0.2 = ${subtotal}`);
console.log(`¿Es 0.3? ${subtotal === 0.3}`);

// Solución 1 para precios: trabaja en centavos, que son enteros.
const subtotalEnCentavos: number = 10 + 20;
console.log(`En centavos: ${subtotalEnCentavos === 30}`);

// Solución 2: acepta una diferencia mínima.
const esSuficientementeCercano: boolean = Math.abs(subtotal - 0.3) < Number.EPSILON;
console.log(`Suficientemente cercano: ${esSuficientementeCercano}`);

// Enteros grandes: el último dígito se redondea en silencio.
const idComoNumber: number = 9007199254740993;
console.log(`ID como number: ${idComoNumber}`);

// bigint conserva todos los dígitos.
const idComoBigInt: bigint = 9007199254740993n;
console.log(`ID como bigint: ${idComoBigInt}`);
```

```bash
0.1 + 0.2 = 0.30000000000000004
¿Es 0.3? false
En centavos: true
Suficientemente cercano: true
ID como number: 9007199254740992
ID como bigint: 9007199254740993
```

> **Caso de uso para SDET:** Una aserción como "el total del carrito es igual a 0.3" falla aunque la aplicación esté bien. Compara precios en centavos, o con una tolerancia (`expect(valor).toBeCloseTo(0.3)` de Playwright hace exactamente eso). Y cuando una API devuelve IDs numéricos muy grandes, guárdalos como cadenas o como `bigint`; como `number`, dos IDs distintos pueden volverse iguales.

#### Coerción: explícita e implícita

**Coerción** significa convertir un valor de un tipo a otro.

La **coerción explícita** es cuando tú mismo pides la conversión:

```ts
// src/modulo-1/coercion-explicita.ts
console.log(Number("42"));
console.log(Number(" 42 "));
console.log(Number("42px"));
console.log(Number(""));
console.log(parseInt("42px", 10));
console.log(String(42));
console.log(Boolean("false"));
```

```bash
42
42
NaN
0
42
42
true
```

Cada línea enseña algo:

- `Number(" 42 ")` ignora los espacios de alrededor.
- `Number("42px")` devuelve `NaN` ("Not a Number", no es un número): todo el texto debe ser numérico.
- `Number("")` devuelve `0`, no `NaN`. Un campo vacío se convierte en cero sin avisar.
- `parseInt("42px", 10)` lee dígitos hasta el primer carácter que no es dígito. El `10` significa base 10; pásalo siempre.
- `Boolean("false")` es `true`: cualquier texto no vacío es "truthy" (se explica más abajo).

La **coerción implícita** es cuando JavaScript convierte los valores automáticamente, sin preguntarte. El operador `+` con una cadena concatena en lugar de sumar, y el operador de **igualdad flexible** `==` convierte ambos lados antes de comparar:

```ts
// src/modulo-1/igualdad-flexible.ts
// unknown significa "cualquier valor, tipo todavía desconocido" (sección 1.5).
// TypeScript acepta == entre valores unknown, así que podemos observar el comportamiento crudo de JavaScript.
function igualdadFlexible(a: unknown, b: unknown): boolean {
  return a == b;
}

function igualdadEstricta(a: unknown, b: unknown): boolean {
  return a === b;
}

console.log(`"" == 0          -> ${igualdadFlexible("", 0)}`);
console.log(`"0" == 0         -> ${igualdadFlexible("0", 0)}`);
console.log(`"0" == false     -> ${igualdadFlexible("0", false)}`);
console.log(`null == undefined -> ${igualdadFlexible(null, undefined)}`);
console.log(`null == 0        -> ${igualdadFlexible(null, 0)}`);
console.log(`NaN == NaN       -> ${igualdadFlexible(NaN, NaN)}`);
console.log("---");
console.log(`"0" === 0        -> ${igualdadEstricta("0", 0)}`);
console.log(`null === undefined -> ${igualdadEstricta(null, undefined)}`);
```

```bash
"" == 0          -> true
"0" == 0         -> true
"0" == false     -> true
null == undefined -> true
null == 0        -> false
NaN == NaN       -> false
---
"0" === 0        -> false
null === undefined -> false
```

Las reglas de `==` son largas e inconsistentes: `""` es igual a `0`, `"0"` es igual a `0`, pero `null` no es igual a `0`. El operador de **igualdad estricta** `===` nunca convierte: los valores son iguales solo si tienen el mismo tipo **y** el mismo valor.

> **Nota:** `NaN` no es igual a nada, ni siquiera a sí mismo, con ninguno de los dos operadores. Compruébalo con `Number.isNaN(valor)`.

**Qué hace TypeScript al respecto.** TypeScript no prohíbe `==`, pero reporta las comparaciones entre tipos que nunca pueden ser iguales, tanto con `==` como con `===`:

```ts
// src/modulo-1/verificacion-comparacion.ts
const textoEstado: string = "200";
const codigoEstado: number = 200;

// @ts-expect-error: TS2367, un string y un number nunca pueden ser iguales
console.log(textoEstado == codigoEstado);

// La forma correcta: convierte explícitamente y luego compara de forma estricta.
console.log(Number(textoEstado) === codigoEstado);
```

```bash
true
true
```

Sin la línea `@ts-expect-error`, `npx tsc --locale es` reporta:

```bash
error TS2367: Esta comparación parece no intencionada porque los tipos "string" y "number" no tienen superposición.
```

> **Nota:** Por defecto, `tsc` muestra sus errores en inglés. Agrega `--locale es` para verlos en español, como en este manual: `npx tsc --locale es`. El código de error (`TS2367`) es el mismo en todos los idiomas, y es lo que conviene buscar en internet.

La protección desaparece cuando los datos tienen tipo `any`, y `JSON.parse`, la forma estándar de leer texto JSON, devuelve `any`:

```ts
// src/modulo-1/bug-coercion.ts
// La API debería devolver el número 0, pero un bug hace que devuelva el texto "0".
const cuerpoRespuesta = JSON.parse('{"articulosEnCarrito": "0"}');

// TypeScript no puede revisar esto: cuerpoRespuesta es "any".
if (cuerpoRespuesta.articulosEnCarrito == 0) {
  console.log("Comprobación flexible: el carrito está vacío (el bug de la API queda oculto)");
}

if (cuerpoRespuesta.articulosEnCarrito === 0) {
  console.log("Comprobación estricta: el carrito está vacío");
} else {
  console.log(`Comprobación estricta: se esperaba el número 0, se recibió ${typeof cuerpoRespuesta.articulosEnCarrito} "${cuerpoRespuesta.articulosEnCarrito}"`);
}
```

```bash
Comprobación flexible: el carrito está vacío (el bug de la API queda oculto)
Comprobación estricta: se esperaba el número 0, se recibió string "0"
```

> **Caso de uso para SDET:** Tu trabajo es **detectar** bugs, no ocultarlos. Una aserción construida con `==` acepta `"0"`, `""`, `false` y `0` como el mismo valor, así que un bug de contrato (la API devuelve el tipo equivocado) pasa sin que nadie lo note. Los equipos profesionales siempre usan `===` y lo exigen con la regla `eqeqeq` de ESLint. `expect(valor).toBe(0)` de Playwright también es estricto.

#### Valores truthy y falsy

Cuando un valor se usa donde se espera un booleano, como en un `if`, JavaScript lo convierte en `true` o `false`. Los valores que se convierten en `false` son **falsy**. Hay exactamente ocho:

| Valor falsy | Tipo |
|---|---|
| `false` | boolean |
| `0` y `-0` | number |
| `0n` | bigint |
| `""` (cadena vacía) | string |
| `null` | null |
| `undefined` | undefined |
| `NaN` | number |

**Todo lo demás es truthy**, incluidos algunos valores que parecen "vacíos": `"0"`, `"false"`, `" "` (un espacio), `[]` (un arreglo vacío) y `{}` (un objeto vacío).

```ts
// src/modulo-1/truthy-falsy.ts
// Cada muestra tiene una etiqueta legible y el valor real que se va a evaluar.
const muestras: { etiqueta: string; valor: unknown }[] = [
  { etiqueta: "false", valor: false },
  { etiqueta: "0", valor: 0 },
  { etiqueta: "-0", valor: -0 },
  { etiqueta: "0n", valor: 0n },
  { etiqueta: '""', valor: "" },
  { etiqueta: "null", valor: null },
  { etiqueta: "undefined", valor: undefined },
  { etiqueta: "NaN", valor: NaN },
  { etiqueta: '"0"', valor: "0" },
  { etiqueta: '"false"', valor: "false" },
  { etiqueta: '" "', valor: " " },
  { etiqueta: "[]", valor: [] },
  { etiqueta: "{}", valor: {} },
];

for (const muestra of muestras) {
  // Boolean(valor) aplica la misma conversión que usa "if (valor)".
  const resultado: string = Boolean(muestra.valor) ? "truthy" : "falsy";
  console.log(`${muestra.etiqueta.padEnd(9)} -> ${resultado}`);
}
```

```bash
false     -> falsy
0         -> falsy
-0        -> falsy
0n        -> falsy
""        -> falsy
null      -> falsy
undefined -> falsy
NaN       -> falsy
"0"       -> truthy
"false"   -> truthy
" "       -> truthy
[]        -> truthy
{}        -> truthy
```

`for (const muestra of muestras)` repite el bloque una vez por cada elemento del arreglo; el Módulo 3 explica los ciclos a fondo. `padEnd(9)` agrega espacios al final de la etiqueta hasta que mide 9 caracteres, para alinear la salida.

**La trampa de `||` y la solución con `??`.** Una forma común de definir un valor por defecto es `valor || valorPorDefecto`: si `valor` es falsy, se usa el valor por defecto. Pero `0` y `""` son falsy, aunque sean valores válidos:

```ts
// src/modulo-1/valores-por-defecto.ts
function obtenerTimeoutConOr(timeout: number | undefined): number {
  return timeout || 30_000;
}

function obtenerTimeoutConNullish(timeout: number | undefined): number {
  // ?? usa el valor por defecto SOLO cuando el valor es null o undefined.
  return timeout ?? 30_000;
}

console.log(`|| con 0:         ${obtenerTimeoutConOr(0)}`);
console.log(`?? con 0:         ${obtenerTimeoutConNullish(0)}`);
console.log(`?? con undefined: ${obtenerTimeoutConNullish(undefined)}`);
```

```bash
|| con 0:         30000
?? con 0:         0
?? con undefined: 30000
```

`number | undefined` significa "un number, o `undefined`"; es un **tipo unión** (union type, Módulo 6). Los guiones bajos de `30_000` son solo separadores visuales; el valor es `30000`.

> **Caso de uso para SDET:** Una prueba configura `timeout: 0` para indicar "sin límite de tiempo", o una API devuelve `cantidad: 0` como un valor válido. El código que usa `||` reemplaza ambos con un valor por defecto, y la prueba verifica algo equivocado. Usa `??` para los valores por defecto, y cuando revises un número, compáralo explícitamente (`if (cantidad > 0)`) en lugar de depender de si es truthy (`if (cantidad)`).

---

### 1.3 Ámbito, ciclo de vida y closures

#### Qué es el ámbito (scope)

**Concepto.** El **ámbito** (scope) es la región del código donde se puede usar un nombre. Piensa en un edificio: una persona dentro de una habitación puede ver lo que hay en esa habitación y en los pasillos que llevan a ella, pero no puede ver dentro de las demás habitaciones. En el código, un bloque interno puede usar los nombres de los bloques que lo rodean, pero no al revés.

TypeScript usa **ámbito léxico**: lo que una parte del código puede ver depende de **dónde está escrita**, no de desde dónde se llama.

**Los niveles de ámbito:**

| Ámbito | Lo crea | Los nombres son visibles… |
|---|---|---|
| **Global** | El propio runtime | En todas partes, como `console`, `process` y `setTimeout` |
| **De módulo** | Cada archivo, en un módulo ES | En todo ese archivo, y solo ahí |
| **De función** | Cada función | Solo dentro de esa función |
| **De bloque** | Cada par de `{ }`: `if`, `for`, `while`… | Solo dentro de ese bloque, para `let` y `const` |

```ts
// src/modulo-1/ambitos.ts
// Ámbito de módulo: visible en todo este archivo.
const urlBase: string = "https://tienda.example.com";

function construirUrl(ruta: string): string {
  // Ámbito de función: visible solo dentro de construirUrl.
  const urlCompleta: string = `${urlBase}${ruta}`;

  if (ruta.startsWith("/admin")) {
    // Ámbito de bloque: visible solo dentro de este if.
    const advertencia: string = "Las páginas de administración requieren iniciar sesión";
    console.log(advertencia);
  }

  // console.log(advertencia); sería un error aquí: advertencia no existe fuera de su bloque.
  return urlCompleta;
}

console.log(construirUrl("/admin/usuarios"));
// console.log(urlCompleta); sería un error aquí: urlCompleta solo existe dentro de construirUrl.
```

```bash
Las páginas de administración requieren iniciar sesión
https://tienda.example.com/admin/usuarios
```

#### `let` y `const` frente a `var`

`var` es la forma original de declarar variables en JavaScript. Tiene **ámbito de función**: ignora los bloques, así que una `var` declarada dentro de un `if` o de un `for` es visible en toda la función. `let` y `const` (agregados en 2015) tienen **ámbito de bloque**.

El bug clásico aparece cuando un ciclo programa trabajo para después:

```ts
// src/modulo-1/var-vs-let.ts
for (var i: number = 0; i < 3; i++) {
  setTimeout(() => console.log(`var i = ${i}`), 0);
}

for (let j: number = 0; j < 3; j++) {
  setTimeout(() => console.log(`let j = ${j}`), 0);
}
```

```bash
var i = 3
var i = 3
var i = 3
let j = 0
let j = 1
let j = 2
```

Con `var`, hay **una sola** variable `i` para todo el ciclo. Los callbacks se ejecutan después de que el ciclo termina (son macrotareas), cuando `i` ya vale `3`. Con `let`, cada iteración tiene su **propia** `j`, así que cada callback recuerda su propio valor.

**Regla profesional:** usa `const` por defecto, `let` solo cuando el valor deba cambiar, y nunca `var`.

#### Hoisting y la Temporal Dead Zone

**Concepto.** Antes de ejecutar un ámbito, el motor lo recorre y registra cada declaración. Esto se llama **hoisting** ("elevación"), porque las declaraciones se comportan como si se "elevaran" al inicio de su ámbito. Pero cada tipo de declaración se registra de forma distinta:

| Declaración | Se registra como | Usarla antes de la línea donde se declara |
|---|---|---|
| `function nombre() {}` | La función completa | ✅ Funciona |
| `var nombre` | `undefined` | ⚠️ Da `undefined`, sin avisar |
| `let nombre` / `const nombre` | **Sin inicializar** | ❌ `ReferenceError` |

El periodo entre el inicio del ámbito y la línea donde se declara un `let` o un `const` es la **Temporal Dead Zone** (TDZ, "zona muerta temporal"): la variable existe, pero tocarla es un error.

```ts
// src/modulo-1/hoisting.ts
// 1. Las declaraciones de función se elevan completas: llamarlas antes de definirlas funciona.
console.log(formatearSelector("enviar"));

function formatearSelector(id: string): string {
  return `#${id}`;
}

// 2. Un let dentro de su Temporal Dead Zone.
try {
  // @ts-expect-error: TS2448, variable con ámbito de bloque usada antes de su declaración
  console.log(maxReintentos);
} catch (error) {
  if (error instanceof Error) {
    console.log(`${error.name}: ${error.message}`);
  }
}

let maxReintentos: number = 3;
console.log(`maxReintentos después de su declaración: ${maxReintentos}`);
```

```bash
#enviar
ReferenceError: Cannot access 'maxReintentos' before initialization
maxReintentos después de su declaración: 3
```

**Por qué la TDZ es algo bueno.** Con `var`, leer demasiado pronto da `undefined` en silencio, y el bug aparece lejos de su origen. Con `let` y `const`, obtienes un error inmediato y explícito, y TypeScript normalmente lo reporta incluso antes de que ejecutes el código (`error TS2448: Variable con ámbito de bloque 'maxReintentos' usada antes de su declaración.`).

#### Closures

**Concepto.** Una **clausura** (closure) es una función junto con las variables que capturó del lugar donde se creó. Imagina una mochila: cuando una función se crea dentro de otra función, guarda en su mochila una referencia a las variables de alrededor y la lleva a donde vaya, incluso después de que la función externa haya terminado.

**Bajo el capó.** Normalmente, cuando una función termina, su marco de pila se retira y sus variables locales desaparecen. Pero si una función interna usa esas variables, V8 las guarda en un **objeto de contexto** en el **montículo** en lugar de en la pila. La función interna conserva una referencia a ese contexto, así que el GC considera que las variables son alcanzables, y sobreviven mientras exista la función interna.

```ts
// src/modulo-1/contador-closure.ts
function crearContador(): () => number {
  let cuenta: number = 0; // Vive en un objeto de contexto en el montículo.

  return function incrementar(): number {
    cuenta = cuenta + 1; // Usa la variable capturada.
    return cuenta;
  };
}

const contadorA: () => number = crearContador();
const contadorB: () => number = crearContador();

console.log(contadorA());
console.log(contadorA());
console.log(contadorA());
console.log(contadorB());
```

```bash
1
2
3
1
```

- `() => number` es el tipo de una función que no recibe nada y devuelve un número.
- `crearContador` ya terminó, y aun así `cuenta` sigue viva: `incrementar` la lleva en su mochila.
- `contadorA` y `contadorB` tienen mochilas **independientes**, porque cada llamada a `crearContador` crea un contexto nuevo.
- Nadie desde afuera puede leer ni cambiar `cuenta` directamente. Los closures son la forma más sencilla de crear **estado privado**.

**Un closure práctico para pruebas: una fábrica de locators.** Muchas aplicaciones marcan los elementos para las pruebas con un atributo como `data-testid`. Un closure puede capturar el nombre del atributo una sola vez y producir selectores para cualquier elemento:

```ts
// src/modulo-1/fabrica-locators.ts
function crearSelectorPorTestId(atributo: string): (testId: string) => string {
  // "atributo" queda capturado: cada selector que se construya después lo recuerda.
  return (testId: string): string => `[${atributo}="${testId}"]`;
}

const porTestId: (testId: string) => string = crearSelectorPorTestId("data-testid");
const porQaId: (testId: string) => string = crearSelectorPorTestId("data-qa");

console.log(porTestId("boton-login"));
console.log(porTestId("campo-contrasena"));
console.log(porQaId("pago"));
```

```bash
[data-testid="boton-login"]
[data-testid="campo-contrasena"]
[data-qa="pago"]
```

`(testId: string): string => ...` es una **función flecha** (arrow function), una forma más corta de escribir una función (sección 1.4).

> **Caso de uso para SDET:** Los closures aparecen por todas partes en el código de automatización: generadores de datos de prueba únicos (`usuario-1`, `usuario-2`…), fábricas de selectores, helpers de reintento que recuerdan cuántos intentos hicieron, y los propios fixtures de Playwright. Recuerda su costo: un closure mantiene viva cada variable capturada. Un closure que captura un objeto grande, como una respuesta completa de una API, la mantiene en memoria mientras el closure exista.

---

### 1.4 El contexto `this` y las funciones

#### Cuatro formas de escribir una función

```ts
// src/modulo-1/formas-de-funciones.ts
// 1. Declaración de función: se eleva (hoisting) y tiene nombre.
function sumar(a: number, b: number): number {
  return a + b;
}

// 2. Expresión de función: una función guardada en una variable.
const restar = function (a: number, b: number): number {
  return a - b;
};

// 3. Función flecha: sintaxis más corta. Con una sola expresión, el resultado se devuelve automáticamente.
const multiplicar = (a: number, b: number): number => a * b;

// 4. Método: una función guardada como propiedad de un objeto.
const calculadora = {
  dividir(a: number, b: number): number {
    return a / b;
  },
};

console.log(sumar(6, 3), restar(6, 3), multiplicar(6, 3), calculadora.dividir(6, 3));
```

```bash
9 3 18 2
```

Se diferencian en algo importante: cómo manejan `this`.

#### Qué es `this`

**Concepto.** `this` es una palabra especial que, dentro de una función, se refiere al objeto **para** el cual trabaja la función en la llamada actual. En las funciones normales y los métodos, `this` no se decide cuando la función se escribe, sino **cuando se llama**: depende del **sitio de llamada** (call site), la forma exacta en que está escrita la llamada.

Hay cuatro reglas de enlace (binding).

##### Regla 1: enlace por defecto

Una función normal llamada sola, sin nada antes del punto, tiene `this` igual a `undefined`. (Los módulos ES siempre se ejecutan en **modo estricto**; en los scripts antiguos no estrictos, `this` era el objeto global, una fuente frecuente de bugs).

```ts
// src/modulo-1/this-por-defecto.ts
// "this: unknown" declara el tipo de this: TypeScript exige que sea explícito.
function mostrarThis(this: unknown): void {
  console.log(`this es: ${this}`);
}

mostrarThis();
```

```bash
this es: undefined
```

##### Regla 2: enlace implícito

Cuando una función se llama como método, `objeto.metodo()`, `this` es el objeto que está antes del punto.

El peligro es **perder el enlace**: si sacas el método de su objeto y lo llamas solo, ya no hay ningún objeto antes del punto, así que se aplica la Regla 1.

```ts
// src/modulo-1/this-implicito.ts
const carrito = {
  articulos: 3,
  describir(): string {
    return `El carrito tiene ${this.articulos} artículos`;
  },
};

// Llamado con "carrito." antes: this === carrito.
console.log(carrito.describir());

// Separado: la función se copia sin su objeto.
const describirSeparado: () => string = carrito.describir;

try {
  console.log(describirSeparado());
} catch (error) {
  if (error instanceof Error) {
    console.log(`${error.name}: ${error.message}`);
  }
}
```

```bash
El carrito tiene 3 artículos
TypeError: Cannot read properties of undefined (reading 'articulos')
```

> **Nota:** TypeScript **no** reporta este error al compilar. Separar un método es legal; el problema solo existe en tiempo de ejecución. Pasa sobre todo cuando entregas un método como **callback**, una función que otra función llamará después, como `setTimeout(carrito.describir, 100)` o `arreglo.forEach(carrito.describir)`.

##### Regla 3: enlace explícito con `call`, `apply` y `bind`

Toda función tiene tres métodos que fijan `this` de forma explícita:

| Método | Qué hace |
|---|---|
| `fn.call(valorThis, arg1, arg2)` | Llama a `fn` ahora, con `this` fijado y los argumentos uno por uno |
| `fn.apply(valorThis, [arg1, arg2])` | Llama a `fn` ahora, con los argumentos en un arreglo |
| `fn.bind(valorThis)` | **No** llama a `fn`: devuelve una función nueva con `this` fijado para siempre |

```ts
// src/modulo-1/this-explicito.ts
function describirTester(this: { nombre: string }, rol: string, anios: number): string {
  return `${this.nombre} trabaja como ${rol} con ${anios} años de experiencia`;
}

const ana: { nombre: string } = { nombre: "Ana" };
const luis: { nombre: string } = { nombre: "Luis" };

console.log(describirTester.call(ana, "QA Engineer", 4));
console.log(describirTester.apply(luis, ["SDET", 6]));

const describirAna: (rol: string, anios: number) => string = describirTester.bind(ana);
console.log(describirAna("Líder de automatización", 8));

// Cómo arreglar con bind el método separado de la Regla 2:
const carrito = {
  articulos: 3,
  describir(): string {
    return `El carrito tiene ${this.articulos} artículos`;
  },
};
const describirSeguro: () => string = carrito.describir.bind(carrito);
console.log(describirSeguro());
```

```bash
Ana trabaja como QA Engineer con 4 años de experiencia
Luis trabaja como SDET con 6 años de experiencia
Ana trabaja como Líder de automatización con 8 años de experiencia
El carrito tiene 3 artículos
```

TypeScript revisa estas llamadas: con `strict`, pasar un tipo de argumento equivocado a `call`, `apply` o `bind` es un error de compilación.

##### Regla 4: enlace con `new`

Cuando una función se llama con `new`, `this` es un objeto completamente nuevo. Así funcionan las clases; el Módulo 4 lo explica a fondo.

#### Funciones flecha y `this` léxico

**Concepto.** Las funciones flecha **no** tienen su propio `this`. Usan el `this` del lugar donde fueron **escritas**, exactamente como cualquier otra variable capturada. Esto se llama **`this` léxico**.

Esto resuelve el bug más común con `this`: un callback dentro de un método.

```ts
// src/modulo-1/this-flecha.ts
const reporte = {
  titulo: "Suite de smoke",
  resultados: ["login", "busqueda", "pago"],

  imprimirConFunction(): void {
    this.resultados.forEach(function (nombrePrueba: string): void {
      try {
        // @ts-expect-error: TS2683, aquí "this" es el this propio del callback, no reporte
        console.log(`[${this.titulo}] ${nombrePrueba}`);
      } catch (error) {
        if (error instanceof Error) {
          console.log(`el callback con function falló: ${error.message}`);
        }
      }
    });
  },

  imprimirConFlecha(): void {
    // La función flecha captura "this" de imprimirConFlecha, que es reporte.
    this.resultados.forEach((nombrePrueba: string): void => {
      console.log(`[${this.titulo}] ${nombrePrueba}`);
    });
  },
};

reporte.imprimirConFunction();
reporte.imprimirConFlecha();
```

```bash
el callback con function falló: Cannot read properties of undefined (reading 'titulo')
el callback con function falló: Cannot read properties of undefined (reading 'titulo')
el callback con function falló: Cannot read properties of undefined (reading 'titulo')
[Suite de smoke] login
[Suite de smoke] busqueda
[Suite de smoke] pago
```

`forEach` llama al callback normal (`function`) sin ningún objeto antes del punto, así que su `this` es `undefined` (Regla 1). La función flecha no tiene `this` propio, así que usa `reporte`.

> **Nota:** Por la misma razón, **no** uses una función flecha como método de un objeto: su `this` vendría del código que la rodea (el módulo, donde `this` es `undefined`), no del objeto.

> **Caso de uso para SDET: por qué el código de Playwright está lleno de funciones flecha.** La API de Playwright se basa en callbacks: `test("nombre", async ({ page }) => { ... })`, `page.on("response", (response) => { ... })`, `test.beforeEach(async ({ page }) => { ... })`. Las funciones flecha mantienen predecible el `this` dentro de ellas, y son más cortas. En las clases de Page Objects (Módulo 4), las funciones flecha también evitan el bug de "enlace perdido" cuando un método se pasa como callback.

---

### 1.5 Tipado básico en TypeScript

#### Inferencia frente a anotación explícita

**Concepto.** Puedes decirle a TypeScript el tipo de un valor (una **anotación**), o dejar que TypeScript lo deduzca a partir del valor (**inferencia**).

```ts
// src/modulo-1/inferencia.ts
// Anotación: tú indicas el tipo.
const tituloExplicito: string = "Página de pago";

// Inferencia: TypeScript deduce el tipo a partir del valor inicial.
let reintentosInferidos = 3; // Tipo inferido: number

// El tipo inferido se exige exactamente igual que uno anotado.
// @ts-expect-error: TS2322, no se puede asignar un string a una variable number
reintentosInferidos = "tres";

// "let" infiere el tipo general; "const" infiere el valor literal exacto.
let navegador = "chromium"; // Tipo inferido: string
const entorno = "staging"; // Tipo inferido: "staging"

navegador = "firefox"; // Permitido: cualquier string cabe.

console.log(tituloExplicito, reintentosInferidos, navegador, entorno);
```

```bash
Página de pago tres firefox staging
```

(La línea con `@ts-expect-error` se ejecuta de todos modos, por eso `reintentosInferidos` imprime `tres`. En código real, el error te detendría antes de ejecutar).

**Bajo el capó.** La inferencia no es una adivinanza: el verificador (checker) calcula el tipo a partir de la expresión con reglas estrictas. Un `const` nunca puede cambiar, así que TypeScript le da el tipo más estrecho posible, el **tipo literal** `"staging"`. Un `let` se puede reasignar, así que TypeScript **ensancha** (widening) el tipo al `string` general. Con las inlay hints de VS Code (Módulo 0), puedes ver en gris cada tipo inferido.

**Cuándo anotar.**

| Situación | Recomendación |
|---|---|
| Parámetros de funciones | Anótalos siempre: TypeScript no puede inferirlos, y con `noImplicitAny` reporta un error |
| Tipos de retorno de funciones | Anótalos en helpers compartidos y en page objects: documenta el contrato y detecta errores dentro de la función |
| Variables con valor inicial | La inferencia suele bastar; anota cuando quieras un tipo distinto o más amplio |
| Variables sin valor inicial | Anótalas, por ejemplo `let token: string;` |

> **Nota:** En los primeros módulos de este manual, casi todas las variables llevan anotación explícita, para que siempre veas el tipo. A medida que avances, los ejemplos dependerán más de la inferencia, como el código profesional.

#### `any`: el destructor de la seguridad

**Concepto.** `any` le dice a TypeScript "no revises este valor". Con él todo está permitido: cualquier propiedad, cualquier llamada, cualquier asignación. Y es **contagioso**: los valores que se derivan de un `any` también son `any`.

```ts
// src/modulo-1/peligro-any.ts
// JSON.parse devuelve "any": TypeScript deja de revisar.
const cuerpoRespuesta = JSON.parse('{"usuario": null}');

try {
  // Compila sin un solo error, pero usuario es null en tiempo de ejecución.
  const ciudad: string = cuerpoRespuesta.usuario.direccion.ciudad;
  console.log(ciudad);
} catch (error) {
  if (error instanceof Error) {
    console.log(`${error.name}: ${error.message}`);
  }
}
```

```bash
TypeError: Cannot read properties of null (reading 'direccion')
```

TypeScript aceptó `cuerpoRespuesta.usuario.direccion.ciudad` porque `any` desactiva todas las revisiones. El error aparece solo cuando el código se ejecuta.

> **Caso de uso para SDET:** `any` entra al código de pruebas a través de datos del mundo exterior: `JSON.parse`, `response.json()` de Playwright (que devuelve `Promise<any>`), las variables de entorno o los archivos. Una prueba construida sobre `any` falla con `Cannot read properties of null` en lugar de fallar con un mensaje claro como "la API no devolvió ningún usuario". Nunca escribas `any` tú mismo, y trata los datos que llegan como `unknown`.

#### `unknown`: seguridad mediante verificación

**Concepto.** `unknown` también acepta cualquier valor, pero no permite **nada** hasta que demuestres qué es ese valor. Lo demuestras con comprobaciones que TypeScript entiende, llamadas **guardas de tipo** (type guards). Después de cada comprobación, TypeScript **estrecha** (narrowing) el tipo dentro de ese bloque.

| Comprobación | Demuestra que el valor es… |
|---|---|
| `typeof valor === "string"` | Un string (también `"number"`, `"boolean"`, `"bigint"`, `"symbol"`, `"undefined"`, `"function"`) |
| `typeof valor === "object" && valor !== null` | Un objeto (recuerda: `typeof null` es `"object"`) |
| `Array.isArray(valor)` | Un arreglo |
| `"nombre" in valor` | Un objeto con una propiedad `nombre` |
| `valor instanceof Error` | Un objeto creado por una clase, en este caso `Error` |

```ts
// src/modulo-1/seguridad-unknown.ts
// El mismo tipo de datos, recibido como unknown.
const cuerpoRespuesta: unknown = JSON.parse('{"usuario": {"nombre": "Ana", "edad": 31}}');

// Usarlo directamente no está permitido:
// @ts-expect-error: TS18046, 'cuerpoRespuesta' es de tipo 'unknown'
const accesoDirecto = cuerpoRespuesta.usuario;

function leerNombreUsuario(cuerpo: unknown): string {
  if (typeof cuerpo !== "object" || cuerpo === null) {
    throw new Error("El cuerpo de la respuesta no es un objeto");
  }
  // Aquí TypeScript sabe que cuerpo es un objeto.

  if (!("usuario" in cuerpo) || typeof cuerpo.usuario !== "object" || cuerpo.usuario === null) {
    throw new Error("La respuesta no tiene un objeto 'usuario'");
  }
  // Aquí TypeScript sabe que cuerpo.usuario es un objeto.

  if (!("nombre" in cuerpo.usuario) || typeof cuerpo.usuario.nombre !== "string") {
    throw new Error("El usuario no tiene un 'nombre' de tipo string");
  }
  // Aquí TypeScript sabe que cuerpo.usuario.nombre es un string.

  return cuerpo.usuario.nombre;
}

console.log(leerNombreUsuario(cuerpoRespuesta));

try {
  leerNombreUsuario(JSON.parse('{"usuario": null}'));
} catch (error) {
  if (error instanceof Error) {
    console.log(`Falla clara: ${error.message}`);
  }
}
```

```bash
Ana
Falla clara: La respuesta no tiene un objeto 'usuario'
```

Sin el comentario `@ts-expect-error`, `npx tsc --locale es` reporta `error TS18046: "cuerpoRespuesta" es de tipo "unknown".` Con `unknown`, la respuesta inválida produce un mensaje de falla claro y específico en lugar de un `TypeError`.

> **Nota:** `throw new Error("mensaje")` detiene la función de inmediato y reporta una falla con ese mensaje. El Módulo 5 explica los errores a fondo. El bloque `catch (error)` también recibe el error como `unknown`, y por eso cada ejemplo comprueba `error instanceof Error` antes de leer `error.message`.

**Bajo el capó.** El estrechamiento es puro análisis en tiempo de compilación: el verificador sigue cada `if`, `return` y `throw`, y calcula el tipo posible de cada variable en cada línea (**análisis de flujo de control**, control-flow analysis). Las comprobaciones en sí (`typeof`, `in`, `===`) son JavaScript normal que se ejecuta en tiempo de ejecución. Esa combinación es justo lo que hace seguro a `unknown`: el tipo en tiempo de compilación solo se estrecha con comprobaciones que realmente ocurren cuando el código se ejecuta.

#### `void` y `never`

| Tipo | Significado | Ejemplo |
|---|---|---|
| `void` | La función termina normalmente, pero no devuelve nada útil | `console.log`, una función que solo hace clic en un botón |
| `never` | La función **nunca termina normalmente**: siempre lanza un error o se repite para siempre | Una función que siempre lanza un error |

```ts
// src/modulo-1/void-never.ts
// void: termina, pero no devuelve nada significativo.
function registrarPaso(paso: string): void {
  console.log(`PASO: ${paso}`);
}

// never: siempre lanza un error, así que el código después de llamarla es inalcanzable.
function fallarPrueba(mensaje: string): never {
  throw new Error(`La prueba falló: ${mensaje}`);
}

registrarPaso("Abrir la página de login");

try {
  fallarPrueba("el botón de login no es visible");
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}
```

```bash
PASO: Abrir la página de login
La prueba falló: el botón de login no es visible
```

**Comprobaciones exhaustivas con `never`.** `never` también es el tipo de un valor que **no puede existir**. TypeScript lo usa para garantizar que manejaste todos los casos de un conjunto de opciones.

Un tipo formado por valores de texto específicos separados por `|`, como `"aprobada" | "fallida"`, es una **unión de tipos literales**: un valor de este tipo debe ser exactamente uno de esos textos. Después de que un `switch` maneja todas las opciones, no queda nada, así que el tipo que resta es `never`:

```ts
// src/modulo-1/verificacion-exhaustiva.ts
type EstadoPrueba = "aprobada" | "fallida" | "omitida";

function afirmarNunca(valor: never): never {
  throw new Error(`Valor no manejado: ${String(valor)}`);
}

function iconoEstado(estado: EstadoPrueba): string {
  switch (estado) {
    case "aprobada":
      return "✔";
    case "fallida":
      return "✘";
    case "omitida":
      return "↷";
    default:
      // Todas las opciones se manejaron, así que aquí estado es de tipo never.
      return afirmarNunca(estado);
  }
}

console.log(iconoEstado("aprobada"), iconoEstado("fallida"), iconoEstado("omitida"));
```

```bash
✔ ✘ ↷
```

`type` le da un nombre a un tipo para que puedas reutilizarlo (el Módulo 4 lo explica a fondo).

Ahora imagina que alguien agrega un estado nuevo, `"tiempoAgotado"`, a `EstadoPrueba`, pero olvida actualizar `iconoEstado`. En la rama `default`, `estado` ahora podría ser `"tiempoAgotado"`, que no es `never`, así que el código deja de compilar:

```bash
error TS2345: No se puede asignar un argumento de tipo ""tiempoAgotado"" al parámetro de tipo "never".
```

El mensaje incluso nombra el valor exacto que olvidaste manejar.

> **Caso de uso para SDET:** Los frameworks de pruebas, los pipelines de CI y los reportes trabajan con conjuntos de estados: resultados de pruebas, entornos, navegadores, métodos HTTP. Con una comprobación exhaustiva, agregar un estado nuevo convierte cada lugar que olvidó manejarlo en un error de compilación, en lugar de un reporte que ignora el estado nuevo sin avisar.

---

### Ejercicios del Módulo 1

Ocho ejercicios. Cada solución incluye comprobaciones con `assert`: si la solución es correcta, el archivo se ejecuta sin errores.

#### Ejercicio 1: rastrea el bucle de eventos

Sin ejecutar el código, escribe el orden exacto en que se imprimen las líneas. Luego ejecútalo con `npx tsx` y compara.

```ts
// src/modulo-1/ejercicio-1.ts
console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => {
  console.log("C");
  setTimeout(() => console.log("D"), 0);
});

queueMicrotask(() => console.log("E"));

setTimeout(() => {
  console.log("F");
  Promise.resolve().then(() => console.log("G"));
}, 0);

console.log("H");
```

**Resultado esperado:** las 8 letras, una por línea, en el orden en que se imprimen.

<details>
<summary>Solución</summary>

```bash
A
H
C
E
B
F
G
D
```

Paso a paso:

1. **Código síncrono:** `A` y luego `H`. Mientras tanto, dos temporizadores entran a la cola de tareas (los de `B` y `F`), y dos microtareas entran a la cola de microtareas (las de `C` y `E`).
2. **Todas las microtareas:** `C` se ejecuta y programa un tercer temporizador (`D`), que queda al final de la cola de tareas. Luego `E`.
3. **Macrotarea `B`.** Después de ella, la cola de microtareas está vacía.
4. **Macrotarea `F`.** Programa la microtarea `G`, que se ejecuta justo después de `F`, antes de la siguiente macrotarea.
5. **Macrotarea `D`**, el último temporizador de la cola.

</details>

#### Ejercicio 2: rastrea `async` y `await`

`async` marca una función que puede usar `await`. Cuando la función llega a un `await`, se **pausa**, le devuelve el control a quien la llamó, y el resto de la función se programa como una **microtarea**. Predice el orden:

```ts
// src/modulo-1/ejercicio-2.ts
async function cargarPagina(): Promise<void> {
  console.log("2. cargarPagina empieza");
  await Promise.resolve();
  console.log("?. cargarPagina continúa después del await");
}

console.log("1. Empieza el script");
setTimeout(() => console.log("?. Temporizador"), 0);
// "void" marca una promesa que intencionalmente no se espera.
void cargarPagina();
Promise.resolve().then(() => console.log("?. Callback de la promesa"));
console.log("?. Termina el script");
```

**Resultado esperado:** reemplaza cada `?` con su número de posición (del 3 al 6).

<details>
<summary>Solución</summary>

```bash
1. Empieza el script
2. cargarPagina empieza
3. Termina el script
4. cargarPagina continúa después del await
5. Callback de la promesa
6. Temporizador
```

- La parte de `cargarPagina` **antes** del `await` se ejecuta de forma síncrona, en el momento en que se llama: por eso el `2` aparece antes de `Termina el script`.
- En el `await`, el resto de `cargarPagina` se programa como microtarea. Se programó **antes** que el callback de `.then`, así que se ejecuta primero.
- El temporizador es una macrotarea, así que se ejecuta al final.

Esta es la razón precisa por la que `await` importa en Playwright: sin él, "el resto de la prueba" no espera a que termine la acción pausada.

</details>

#### Ejercicio 3: refactoriza una coerción peligrosa

Este helper de aserción se escribió con `==` y `||`. Acepta respuestas de API incorrectas. Reescribe `esRespuestaCarritoValida` para que:

1. Devuelva `true` solo cuando `cantidadArticulos` sea un **number** mayor o igual que 0, y `moneda` sea un **string no vacío**.
2. Use `===` y `typeof`, sin atajos basados en truthiness.

```ts
// src/modulo-1/ejercicio-3.ts
import assert from "node:assert/strict";

function esRespuestaCarritoValida(cantidadArticulos: unknown, moneda: unknown): boolean {
  // Versión con bugs: reemplázala.
  return (cantidadArticulos == 0 || Number(cantidadArticulos) > 0) && (moneda || "USD") != "";
}

assert.equal(esRespuestaCarritoValida(0, "USD"), true);
assert.equal(esRespuestaCarritoValida(3, "EUR"), true);
assert.equal(esRespuestaCarritoValida("0", "USD"), false);
assert.equal(esRespuestaCarritoValida("", "USD"), false);
assert.equal(esRespuestaCarritoValida(-1, "USD"), false);
assert.equal(esRespuestaCarritoValida(2, ""), false);
assert.equal(esRespuestaCarritoValida(2, undefined), false);
assert.equal(esRespuestaCarritoValida(NaN, "USD"), false);
console.log("Pasaron todas las comprobaciones del carrito");
```

**Resultado esperado:** con la versión con bugs, el script falla en la tercera aserción. Con tu versión, imprime `Pasaron todas las comprobaciones del carrito`.

<details>
<summary>Solución</summary>

```ts
// src/modulo-1/ejercicio-3.ts
import assert from "node:assert/strict";

function esRespuestaCarritoValida(cantidadArticulos: unknown, moneda: unknown): boolean {
  // typeof demuestra el tipo en tiempo de ejecución, sin ninguna conversión.
  const esCantidadValida: boolean =
    typeof cantidadArticulos === "number" && !Number.isNaN(cantidadArticulos) && cantidadArticulos >= 0;

  // Comprobación explícita de la longitud en lugar de depender de que "" sea falsy.
  const esMonedaValida: boolean = typeof moneda === "string" && moneda.length > 0;

  return esCantidadValida && esMonedaValida;
}

assert.equal(esRespuestaCarritoValida(0, "USD"), true);
assert.equal(esRespuestaCarritoValida(3, "EUR"), true);
assert.equal(esRespuestaCarritoValida("0", "USD"), false);
assert.equal(esRespuestaCarritoValida("", "USD"), false);
assert.equal(esRespuestaCarritoValida(-1, "USD"), false);
assert.equal(esRespuestaCarritoValida(2, ""), false);
assert.equal(esRespuestaCarritoValida(2, undefined), false);
assert.equal(esRespuestaCarritoValida(NaN, "USD"), false);
console.log("Pasaron todas las comprobaciones del carrito");
```

Por qué el original estaba mal:

- `cantidadArticulos == 0` aceptaba `"0"` y `""`, porque `==` convierte ambos a `0`.
- `moneda || "USD"` reemplazaba una moneda vacía o ausente con `"USD"`, así que la comprobación nunca podía fallar.
- `NaN` es un `number`, por eso la solución también comprueba `Number.isNaN`. Sin eso, `NaN >= 0` es `false` de todos modos, pero hacer explícita la regla la documenta.

</details>

#### Ejercicio 4: ámbito y la Temporal Dead Zone

Predice qué imprime cada sección. Luego ejecuta el archivo.

```ts
// src/modulo-1/ejercicio-4.ts
// Sección 1
for (var a: number = 0; a < 2; a++) {
  setTimeout(() => console.log(`Sección 1: ${a}`), 0);
}

// Sección 2
for (let b: number = 0; b < 2; b++) {
  setTimeout(() => console.log(`Sección 2: ${b}`), 0);
}

// Sección 3
const entorno: string = "produccion";
if (entorno === "produccion") {
  const entorno: string = "staging";
  console.log(`Sección 3, dentro del bloque: ${entorno}`);
}
console.log(`Sección 3, fuera del bloque: ${entorno}`);

// Sección 4
try {
  // @ts-expect-error: TS2448, usada antes de su declaración
  console.log(`Sección 4: ${timeoutMs}`);
} catch (error) {
  if (error instanceof Error) {
    console.log(`Sección 4: ${error.name}`);
  }
}
const timeoutMs: number = 5000;
```

**Resultado esperado:** siete líneas, en el orden en que se imprimen.

<details>
<summary>Solución</summary>

```bash
Sección 3, dentro del bloque: staging
Sección 3, fuera del bloque: produccion
Sección 4: ReferenceError
Sección 1: 2
Sección 1: 2
Sección 2: 0
Sección 2: 1
```

- **Las secciones 3 y 4 se imprimen primero**, porque son síncronas; los callbacks de `setTimeout` de las secciones 1 y 2 son macrotareas.
- **Sección 1:** una sola `var a` compartida, que ya vale `2` cuando se ejecutan los callbacks.
- **Sección 2:** cada iteración tiene su propia `b`.
- **Sección 3:** el `const entorno` interno **oculta** (shadowing) al externo: dentro del bloque, el nombre se refiere a la variable interna. Afuera, la externa queda intacta.
- **Sección 4:** `timeoutMs` está en su Temporal Dead Zone.

</details>

#### Ejercicio 5: un generador de IDs únicos con un closure

Las pruebas en paralelo que crean usuarios con el mismo correo chocan entre sí. Escribe `crearGeneradorDeIds(prefijo: string): () => string`, que devuelva una función que produzca `prefijo-1`, `prefijo-2`, `prefijo-3`… Cada generador debe tener su propio contador independiente.

**Resultados esperados**, con `const siguienteIdUsuario = crearGeneradorDeIds("usuario")` y `const siguienteIdPedido = crearGeneradorDeIds("pedido")`:

| Llamada, en este orden | Resultado |
|---|---|
| `siguienteIdUsuario()` | `"usuario-1"` |
| `siguienteIdUsuario()` | `"usuario-2"` |
| `siguienteIdPedido()` | `"pedido-1"` |
| `siguienteIdUsuario()` | `"usuario-3"` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-1/ejercicio-5.ts
import assert from "node:assert/strict";

function crearGeneradorDeIds(prefijo: string): () => string {
  // Cada llamada a crearGeneradorDeIds crea un contador nuevo y privado.
  let contador: number = 0;

  return (): string => {
    contador = contador + 1;
    return `${prefijo}-${contador}`;
  };
}

const siguienteIdUsuario: () => string = crearGeneradorDeIds("usuario");
const siguienteIdPedido: () => string = crearGeneradorDeIds("pedido");

assert.equal(siguienteIdUsuario(), "usuario-1");
assert.equal(siguienteIdUsuario(), "usuario-2");
assert.equal(siguienteIdPedido(), "pedido-1");
assert.equal(siguienteIdUsuario(), "usuario-3");
console.log("Los generadores son independientes");
```

En una suite real, combinarías el contador con algo único de cada ejecución, como una marca de tiempo, para que los IDs tampoco se repitan entre ejecuciones: `` `${prefijo}-${Date.now()}-${contador}` ``.

</details>

#### Ejercicio 6: arregla el `this` perdido

El objeto `politicaReintentos` funciona cuando llamas a `politicaReintentos.siguienteEspera()`, pero falla cuando su método se pasa como callback. Arregla el código de **tres formas distintas**: con `bind`, con una función flecha envolvente y llamando al método directamente desde dentro del callback.

```ts
// src/modulo-1/ejercicio-6.ts
const politicaReintentos = {
  esperaBaseMs: 100,
  intento: 0,
  siguienteEspera(): number {
    this.intento = this.intento + 1;
    return this.esperaBaseMs * this.intento;
  },
};

function ejecutarConEsperas(obtenerEspera: () => number, veces: number): number[] {
  const esperas: number[] = [];
  for (let i: number = 0; i < veces; i++) {
    esperas.push(obtenerEspera());
  }
  return esperas;
}

// Falla: TypeError, porque siguienteEspera pierde su "this".
console.log(ejecutarConEsperas(politicaReintentos.siguienteEspera, 3));
```

**Resultado esperado:** cada solución devuelve `[100, 200, 300]` al ejecutarse sobre una política nueva.

<details>
<summary>Solución</summary>

```ts
// src/modulo-1/ejercicio-6.ts
import assert from "node:assert/strict";

function crearPoliticaReintentos() {
  // Una función que devuelve un objeto nuevo, para que cada solución empiece desde el intento 0.
  return {
    esperaBaseMs: 100,
    intento: 0,
    siguienteEspera(): number {
      this.intento = this.intento + 1;
      return this.esperaBaseMs * this.intento;
    },
  };
}

function ejecutarConEsperas(obtenerEspera: () => number, veces: number): number[] {
  const esperas: number[] = [];
  for (let i: number = 0; i < veces; i++) {
    esperas.push(obtenerEspera());
  }
  return esperas;
}

// Solución 1: bind fija "this" para siempre.
const politicaA = crearPoliticaReintentos();
assert.deepEqual(ejecutarConEsperas(politicaA.siguienteEspera.bind(politicaA), 3), [100, 200, 300]);

// Solución 2: una función flecha envolvente llama al método CON su objeto antes del punto.
const politicaB = crearPoliticaReintentos();
assert.deepEqual(ejecutarConEsperas(() => politicaB.siguienteEspera(), 3), [100, 200, 300]);

// Solución 3: la misma idea con una función normal: lo que importa es el sitio de llamada.
const politicaC = crearPoliticaReintentos();
assert.deepEqual(
  ejecutarConEsperas(function (): number {
    return politicaC.siguienteEspera();
  }, 3),
  [100, 200, 300],
);

console.log("Las tres soluciones funcionan");
```

`assert.deepEqual` compara el **contenido** de dos arreglos. Un `===` normal compararía sus referencias, que siempre son distintas para dos arreglos separados.

Las soluciones 2 y 3 muestran la idea clave: `this` depende de cómo se **llama** el método. Ambas envolturas llaman a `politica.siguienteEspera()` con el objeto antes del punto. La versión con flecha (Solución 2) es la que verás en código profesional.

</details>

#### Ejercicio 7: valida una respuesta de API con `unknown`

Escribe `parsearUsuario(json: string): { nombre: string; edad: number }`. Debe:

1. Parsear el texto con `JSON.parse` y guardar el resultado como `unknown`.
2. Verificar con guardas de tipo que el resultado sea un objeto, con un `nombre` que sea un string no vacío y una `edad` que sea un entero entre 0 y 150 (`Number.isInteger(valor)` comprueba si es entero).
3. Devolver un objeto nuevo solo con `nombre` y `edad`.
4. Lanzar un `Error` con un mensaje claro para cada caso inválido.

**Resultados esperados:**

| Entrada | Resultado |
|---|---|
| `'{"nombre": "Ana", "edad": 31}'` | `{ nombre: "Ana", edad: 31 }` |
| `'{"nombre": "Luis", "edad": 40, "rol": "admin"}'` | `{ nombre: "Luis", edad: 40 }` (sin las propiedades extra) |
| `'null'` | Error: `Se esperaba un objeto` |
| `'{"edad": 31}'` | Error: `Se esperaba que 'nombre' fuera un string no vacío` |
| `'{"nombre": "Ana", "edad": "31"}'` | Error: `Se esperaba que 'edad' fuera un entero entre 0 y 150` |
| `'{"nombre": "Ana", "edad": 31.5}'` | Error: `Se esperaba que 'edad' fuera un entero entre 0 y 150` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-1/ejercicio-7.ts
import assert from "node:assert/strict";

function parsearUsuario(json: string): { nombre: string; edad: number } {
  const datos: unknown = JSON.parse(json);

  if (typeof datos !== "object" || datos === null) {
    throw new Error("Se esperaba un objeto");
  }

  if (!("nombre" in datos) || typeof datos.nombre !== "string" || datos.nombre.length === 0) {
    throw new Error("Se esperaba que 'nombre' fuera un string no vacío");
  }

  if (
    !("edad" in datos) ||
    typeof datos.edad !== "number" ||
    !Number.isInteger(datos.edad) ||
    datos.edad < 0 ||
    datos.edad > 150
  ) {
    throw new Error("Se esperaba que 'edad' fuera un entero entre 0 y 150");
  }

  // Construye un objeto nuevo: solo las propiedades validadas salen de esta función.
  return { nombre: datos.nombre, edad: datos.edad };
}

assert.deepEqual(parsearUsuario('{"nombre": "Ana", "edad": 31}'), { nombre: "Ana", edad: 31 });
assert.deepEqual(parsearUsuario('{"nombre": "Luis", "edad": 40, "rol": "admin"}'), {
  nombre: "Luis",
  edad: 40,
});
assert.throws(() => parsearUsuario("null"), { message: "Se esperaba un objeto" });
assert.throws(() => parsearUsuario('{"edad": 31}'), {
  message: "Se esperaba que 'nombre' fuera un string no vacío",
});
assert.throws(() => parsearUsuario('{"nombre": "Ana", "edad": "31"}'), {
  message: "Se esperaba que 'edad' fuera un entero entre 0 y 150",
});
assert.throws(() => parsearUsuario('{"nombre": "Ana", "edad": 31.5}'), {
  message: "Se esperaba que 'edad' fuera un entero entre 0 y 150",
});
console.log("parsearUsuario valida todos los casos");
```

`assert.throws(fn, { message })` pasa solo si llamar a `fn` lanza un error con exactamente ese mensaje.

Esta es una versión pequeña de lo que hacen las bibliotecas de validación de esquemas. El Módulo 6 muestra cómo convertir estas comprobaciones en guardas de tipo reutilizables.

</details>

#### Ejercicio 8: manejo exhaustivo de estados con `never`

Playwright reporta cinco resultados posibles para una prueba. Sus valores reales están en inglés, porque son los que usa la API de Playwright. Escribe `resumir(estado: ResultadoPrueba): string` con un `switch` que maneje cada resultado y use `afirmarNunca` en la rama `default`.

```ts
// src/modulo-1/ejercicio-8.ts
// Estos son los valores reales que usa Playwright, por eso están en inglés.
type ResultadoPrueba = "passed" | "failed" | "timedOut" | "skipped" | "interrupted";
```

| Estado | Resultado |
|---|---|
| `"passed"` | `"✔ aprobada"` |
| `"failed"` | `"✘ fallida"` |
| `"timedOut"` | `"⏱ tiempo agotado"` |
| `"skipped"` | `"↷ omitida"` |
| `"interrupted"` | `"■ interrumpida"` |

Luego haz el experimento: agrega `"flaky"` a `ResultadoPrueba` sin cambiar `resumir`, ejecuta `npx tsc --locale es` y anota el error. Por último, maneja `"flaky"` (`"≈ inestable"`) para que el archivo vuelva a compilar.

<details>
<summary>Solución</summary>

```ts
// src/modulo-1/ejercicio-8.ts
import assert from "node:assert/strict";

type ResultadoPrueba = "passed" | "failed" | "timedOut" | "skipped" | "interrupted";

function afirmarNunca(valor: never): never {
  throw new Error(`Resultado de prueba no manejado: ${String(valor)}`);
}

function resumir(estado: ResultadoPrueba): string {
  switch (estado) {
    case "passed":
      return "✔ aprobada";
    case "failed":
      return "✘ fallida";
    case "timedOut":
      return "⏱ tiempo agotado";
    case "skipped":
      return "↷ omitida";
    case "interrupted":
      return "■ interrumpida";
    default:
      return afirmarNunca(estado);
  }
}

assert.equal(resumir("passed"), "✔ aprobada");
assert.equal(resumir("failed"), "✘ fallida");
assert.equal(resumir("timedOut"), "⏱ tiempo agotado");
assert.equal(resumir("skipped"), "↷ omitida");
assert.equal(resumir("interrupted"), "■ interrumpida");
console.log("Todos los resultados se manejan");
```

Después de agregar `"flaky"` al tipo, `npx tsc --locale es` reporta:

```bash
error TS2345: No se puede asignar un argumento de tipo ""flaky"" al parámetro de tipo "never".
```

La solución es un `case` más:

```ts
// src/modulo-1/ejercicio-8-flaky.ts
import assert from "node:assert/strict";

type ResultadoPrueba = "passed" | "failed" | "timedOut" | "skipped" | "interrupted" | "flaky";

function afirmarNunca(valor: never): never {
  throw new Error(`Resultado de prueba no manejado: ${String(valor)}`);
}

function resumir(estado: ResultadoPrueba): string {
  switch (estado) {
    case "passed":
      return "✔ aprobada";
    case "failed":
      return "✘ fallida";
    case "timedOut":
      return "⏱ tiempo agotado";
    case "skipped":
      return "↷ omitida";
    case "interrupted":
      return "■ interrumpida";
    case "flaky":
      return "≈ inestable";
    default:
      return afirmarNunca(estado);
  }
}

assert.equal(resumir("flaky"), "≈ inestable");
console.log("El resultado nuevo se maneja");
```

El compilador encontró el lugar exacto que había que actualizar. En un framework grande, ese lugar podría estar en un archivo que ni siquiera sabías que existía.

</details>

---

## Módulo 2: Dominio de cadenas de texto y expresiones regulares

**Prioridad para un SDET:** la mayor parte del trabajo con interfaces de usuario y APIs es trabajo con texto. Lees una etiqueta, un precio, un mensaje de error o un código de confirmación; lo limpias; extraes la parte que necesitas, y lo comparas con lo que esperabas. Una prueba que compara texto sin cuidado es **inestable** (falla cuando el texto tiene un espacio de más) o **ciega** (pasa cuando el texto está mal). Este módulo te enseña a manejar texto con precisión.

> **Cómo ejecutar los ejemplos de este módulo:** Crea una carpeta `src/modulo-2/` en tu proyecto `ts-sdet-lab` y ejecuta cada archivo con `npx tsx src/modulo-2/<archivo>.ts`.

### 2.1 Qué es realmente una cadena de texto

**Concepto.** Una cadena de texto (string) es una secuencia de caracteres escrita entre comillas: `"Agregar al carrito"`, `'#login'` o `` `Total: ${total}` ``. Cada carácter tiene una posición, llamada **índice**, que empieza en `0`.

**Bajo el capó.** Dentro del motor, una cadena no se guarda como "letras". Es una secuencia de **unidades de código UTF-16 (code units)**: números de 16 bits, cada uno entre 0 y 65,535.

- Los caracteres comunes (letras del alfabeto, dígitos, letras acentuadas como `ñ` o `é`) usan **una** unidad de código.
- Los caracteres fuera de ese rango, como la mayoría de los emojis, usan **dos** unidades de código, llamadas **par sustituto (surrogate pair)**.
- Algunos símbolos visibles se construyen **combinando** varios caracteres: un emoji de familia son varias personas unidas por caracteres "de unión" invisibles.

La propiedad `length` cuenta **unidades de código**, no caracteres visibles:

```ts
// src/modulo-2/longitud-cadena.ts
const simple: string = "ok";
const conEmoji: string = "ok😀";
const familia: string = "👨‍👩‍👧";

console.log(`Longitud de "ok": ${simple.length}`);
console.log(`Longitud de "ok😀": ${conEmoji.length}`);
console.log(`Longitud del emoji de familia: ${familia.length}`);

// El operador spread [...texto] separa por puntos de código: mantiene juntos los pares sustitutos.
console.log(`Puntos de código de "ok😀": ${[...conEmoji].length}`);

// Intl.Segmenter separa por grafemas: los caracteres que una persona realmente ve.
const segmentador: Intl.Segmenter = new Intl.Segmenter("es", { granularity: "grapheme" });
console.log(`Caracteres visibles del emoji de familia: ${[...segmentador.segment(familia)].length}`);
```

```bash
Longitud de "ok": 2
Longitud de "ok😀": 4
Longitud del emoji de familia: 8
Puntos de código de "ok😀": 3
Caracteres visibles del emoji de familia: 1
```

| Unidad | Qué cuenta | Cómo obtenerla |
|---|---|---|
| Unidad de código (code unit) | Piezas de 16 bits | `texto.length`, `texto[i]` |
| Punto de código (code point) | Caracteres Unicode | `[...texto]`, `Array.from(texto)` |
| Grafema (grapheme) | Lo que una persona ve como un solo carácter | `Intl.Segmenter` con `granularity: "grapheme"` |

**Las cadenas son inmutables.** Ningún método de cadena modifica la cadena original: todos devuelven una cadena **nueva**. Escribir `titulo.toUpperCase()` por sí solo no hace nada útil; tienes que guardar el resultado.

> **Caso de uso para SDET:** Un formulario dice "máximo 20 caracteres" y la prueba escribe 20 emojis. La aplicación puede contar 20 (grafemas), la base de datos puede contar 40 (unidades de código), y la prueba falla de una forma confusa. Cuando pruebes límites de longitud, averigua qué unidad quiere decir el requisito e incluye al menos un emoji y una letra acentuada en tus datos de prueba.

---

### 2.2 Métodos esenciales de las cadenas

#### Transformaciones

```ts
// src/modulo-2/transformaciones.ts
const etiquetaCruda: string = "   Agregar al Carrito \n";

console.log(`[${etiquetaCruda.toUpperCase()}]`);
console.log(`[${etiquetaCruda.toLowerCase()}]`);
console.log(`[${etiquetaCruda.trim()}]`);
console.log(`[${etiquetaCruda.trimStart()}]`);
console.log(`[${etiquetaCruda.trimEnd()}]`);

// padStart y padEnd rellenan el texto hasta una longitud objetivo.
console.log("7".padStart(6, "0"));
console.log(`${"Estado".padEnd(10, ".")}APROBADO`);
console.log(`${"Duración".padEnd(10, ".")}1.2s`);
```

```bash
[   AGREGAR AL CARRITO 
]
[   agregar al carrito 
]
[Agregar al Carrito]
[Agregar al Carrito 
]
[   Agregar al Carrito]
000007
Estado....APROBADO
Duración..1.2s
```

| Método | Devuelve |
|---|---|
| `toUpperCase()` / `toLowerCase()` | El texto en mayúsculas o en minúsculas |
| `trim()` | El texto sin espacios en blanco en ambos extremos (espacios, tabulaciones, saltos de línea, espacios de no separación) |
| `trimStart()` / `trimEnd()` | El texto sin espacios en blanco solo al inicio / solo al final |
| `padStart(longitud, relleno)` | El texto rellenado **por la izquierda** hasta alcanzar `longitud` |
| `padEnd(longitud, relleno)` | El texto rellenado **por la derecha** hasta alcanzar `longitud` |

> **Nota: mayúsculas y minúsculas según el idioma.** `toLowerCase()` usa reglas universales. En algunos idiomas las reglas son distintas: en turco, la `I` mayúscula se convierte en una `ı` sin punto. `"TITLE".toLocaleLowerCase("tr-TR")` devuelve `"tıtle"`. Si tu aplicación está traducida, compara el texto con la misma configuración regional (locale) que usa la aplicación.

**Normalización Unicode.** El mismo texto visible se puede guardar de formas distintas. La `é` puede ser un solo carácter (`é`) o una `e` seguida de un acento combinable (`é`). Se ven idénticas, pero son cadenas distintas:

```ts
// src/modulo-2/normalizacion.ts
const compuesta: string = "Café"; // é como un solo carácter
const descompuesta: string = "Café"; // e + acento combinable

console.log(`Se ven iguales: ${compuesta} / ${descompuesta}`);
console.log(`Son iguales: ${compuesta === descompuesta}`);
console.log(`Longitudes: ${compuesta.length} / ${descompuesta.length}`);
console.log(`Iguales después de normalize: ${compuesta.normalize("NFC") === descompuesta.normalize("NFC")}`);
```

```bash
Se ven iguales: Café / Café
Son iguales: false
Longitudes: 4 / 5
Iguales después de normalize: true
```

`normalize("NFC")` convierte ambas formas a la forma compuesta, para que se puedan comparar.

> **Caso de uso para SDET:** El texto copiado de un documento de diseño, escrito con un teclado de Mac o devuelto por otro backend puede usar formas distintas. Una aserción (assertion) que compara `"Café"` con `"Café"` y falla es una prueba inestable (flaky test) real y difícil de diagnosticar. Normaliza ambos lados cuando compares texto visible que contiene acentos.

#### Buscar y extraer

```ts
// src/modulo-2/buscar-y-extraer.ts
const url: string = "https://tienda.example.com/pago?paso=tarjeta";

console.log(url.includes("pago"));
console.log(url.startsWith("https://"));
console.log(url.endsWith("tarjeta"));

console.log(url.indexOf("?"));
console.log(url.indexOf("inexistente"));
console.log(url.lastIndexOf("/"));

console.log(url.slice(8, 26));
console.log(url.slice(url.indexOf("?") + 1));
console.log(url.slice(-7));
console.log(url.at(-1));
```

```bash
true
true
true
31
-1
26
tienda.example.com
paso=tarjeta
tarjeta
a
```

| Método | Devuelve |
|---|---|
| `includes(texto)` | `true` si `texto` aparece en cualquier parte |
| `startsWith(texto)` / `endsWith(texto)` | `true` si la cadena empieza / termina con `texto` |
| `indexOf(texto)` | El índice de la **primera** aparición, o `-1` si no la encuentra |
| `indexOf(texto, desde)` | Lo mismo, pero empieza a buscar en el índice `desde` |
| `lastIndexOf(texto)` | El índice de la **última** aparición, o `-1` |
| `slice(inicio, fin)` | La parte desde `inicio` hasta `fin`, **sin incluir** `fin` |
| `at(indice)` | El carácter en `indice`; los valores negativos cuentan desde el final |

> **Nota:** `indexOf` devuelve `-1` cuando no encuentra nada, y `-1` es un argumento válido para `slice`, donde significa "el último carácter". Siempre revisa si el resultado es `-1` antes de usarlo como posición.

**`slice` contra `substring`.** Ambos extraen una parte de la cadena, pero tratan de forma distinta los argumentos poco comunes:

```ts
// src/modulo-2/slice-contra-substring.ts
const palabra: string = "carrito";

// Argumentos negativos: slice cuenta desde el final; substring los trata como 0.
console.log(`slice(-3):        "${palabra.slice(-3)}"`);
console.log(`substring(-3):    "${palabra.substring(-3)}"`);

// Inicio mayor que fin: slice devuelve ""; substring los intercambia en silencio.
console.log(`slice(5, 2):      "${palabra.slice(5, 2)}"`);
console.log(`substring(5, 2):  "${palabra.substring(5, 2)}"`);
```

```bash
slice(-3):        "ito"
substring(-3):    "carrito"
slice(5, 2):      ""
substring(5, 2):  "rri"
```

**Usa `slice`.** Su comportamiento es predecible, acepta índices negativos y los arreglos tienen un método `slice` que funciona igual.

#### Limpiar y dividir

```ts
// src/modulo-2/split-join-replace.ts
const lineaCsv: string = "Ana, Ingeniera QA ,  Monterrey";

// split corta la cadena en cada separador y devuelve un arreglo con las partes.
console.log(lineaCsv.split(","));

// Un separador que es una expresión regular (sección 2.4) también quita los espacios alrededor de cada coma.
console.log(lineaCsv.split(/\s*,\s*/));

// join hace lo contrario: une las partes de un arreglo con un separador.
console.log(["inicio de sesión", "carrito", "pago"].join(" > "));

// replace cambia solo la PRIMERA aparición cuando el patrón es una cadena.
console.log("2026-11-27".replace("-", "/"));

// replaceAll cambia todas las apariciones.
console.log("2026-11-27".replaceAll("-", "/"));
```

```bash
[ 'Ana', ' Ingeniera QA ', '  Monterrey' ]
[ 'Ana', 'Ingeniera QA', 'Monterrey' ]
inicio de sesión > carrito > pago
2026/11-27
2026/11/27
```

> **Nota:** `"a,b,,c".split(",")` devuelve `["a", "b", "", "c"]`: dos separadores seguidos producen una cadena vacía. Cuando dividas datos reales, decide qué significa una parte vacía: un valor faltante o algo que debes descartar.

---

### 2.3 Algoritmos prácticos con cadenas

Existen librerías para muchas tareas con texto, pero un SDET que sabe escribir estos algoritmos entiende lo que hacen las librerías, puede depurarlas y pasa las entrevistas técnicas, donde estos ejercicios son clásicos.

Un **algoritmo** es una secuencia precisa de pasos que resuelve un problema. En esta sección aparecen dos estilos:

- **Procedural:** escribes cada paso tú mismo, normalmente con un ciclo.
- **Funcional:** combinas métodos integrados, cada uno de los cuales hace una sola transformación.

#### Contar caracteres y subcadenas

```ts
// src/modulo-2/contar-apariciones.ts
// Procedural: recorre el texto y cuenta las coincidencias a mano.
function contarCaracter(texto: string, objetivo: string): number {
  let cuenta: number = 0;
  for (const caracter of texto) {
    if (caracter === objetivo) {
      cuenta++;
    }
  }
  return cuenta;
}

// Contar una subcadena más larga con indexOf: saltar después de cada coincidencia.
function contarSubcadena(texto: string, objetivo: string): number {
  if (objetivo.length === 0) return 0;

  let cuenta: number = 0;
  let posicion: number = texto.indexOf(objetivo);
  while (posicion !== -1) {
    cuenta++;
    posicion = texto.indexOf(objetivo, posicion + objetivo.length);
  }
  return cuenta;
}

const registro: string = "ERROR tiempo agotado. WARN reintento. ERROR tiempo agotado. INFO listo.";

console.log(contarCaracter("carretera", "r"));
console.log(contarSubcadena(registro, "ERROR"));
console.log(contarSubcadena(registro, "tiempo agotado"));
console.log(contarSubcadena(registro, "FATAL"));
```

```bash
3
2
2
0
```

- `for (const caracter of texto)` recorre la cadena **un punto de código a la vez**, así que los emojis nunca se parten.
- `cuenta++` es una forma corta de escribir `cuenta = cuenta + 1`.
- `while (condicion) { ... }` repite su bloque mientras la condición sea `true`.

**Bajo el capó.** `contarSubcadena` hace un `indexOf` por cada coincidencia, y cada `indexOf` avanza desde la posición anterior, así que el texto completo se lee más o menos una sola vez: el trabajo crece en proporción a la longitud del texto. Esto se describe como tiempo **O(n)** ("tiempo lineal"), donde *n* es la longitud del texto. Un algoritmo que volviera a recorrer el texto desde el principio por cada coincidencia sería mucho más lento con registros grandes.

#### Invertir una cadena

```ts
// src/modulo-2/invertir-cadena.ts
// Procedural: construye el resultado leyendo del último carácter al primero.
function invertirProcedural(texto: string): string {
  const caracteres: string[] = [...texto];
  let resultado: string = "";
  for (let i: number = caracteres.length - 1; i >= 0; i--) {
    resultado += caracteres[i];
  }
  return resultado;
}

// Funcional: separa en puntos de código, invierte el arreglo y vuelve a unirlo.
function invertirFuncional(texto: string): string {
  return [...texto].reverse().join("");
}

// Una versión común pero defectuosa: split("") parte los emojis a la mitad.
function invertirIngenuo(texto: string): string {
  return texto.split("").reverse().join("");
}

console.log(invertirProcedural("carrito"));
console.log(invertirFuncional("añb😀"));
console.log(invertirIngenuo("añb😀"));
```

```bash
otirrac
😀bña
��bña
```

La versión ingenua separa el emoji en sus dos mitades sustitutas, invierte su orden y produce dos caracteres inválidos (`��`). `[...texto]` separa por puntos de código y mantiene cada emoji completo.

> **Nota:** `resultado += caracteres[i]` construye una cadena nueva en cada iteración, porque las cadenas son inmutables. V8 lo optimiza internamente con **cuerdas (ropes)**: registra "esta cadena = parte izquierda + parte derecha" y solo las une en un solo bloque de memoria cuando hace falta. Con textos muy largos, la versión funcional con `join` sigue siendo la opción más clara y segura.

#### Palíndromos y dos punteros

Un **palíndromo** se lee igual hacia adelante y hacia atrás: `"reconocer"`, `"Anita lava la tina"`. Las comprobaciones reales deben ignorar mayúsculas, espacios, puntuación y acentos, así que el primer paso siempre es **normalizar** el texto.

```ts
// src/modulo-2/palindromo.ts
function normalizarParaComparar(texto: string): string {
  return texto
    .normalize("NFD") // Separa las letras de sus acentos: "é" -> "e" + acento
    .replace(/\p{Diacritic}/gu, "") // Quita los acentos
    .toLowerCase()
    .replace(/[^a-z0-9]/g, ""); // Conserva solo letras y dígitos
}

// Dos punteros: compara el primer y el último carácter, y luego mueve ambos hacia el centro.
function esPalindromo(texto: string): boolean {
  const limpio: string = normalizarParaComparar(texto);
  let izquierda: number = 0;
  let derecha: number = limpio.length - 1;

  while (izquierda < derecha) {
    if (limpio[izquierda] !== limpio[derecha]) {
      return false; // Se detiene en la primera diferencia.
    }
    izquierda++;
    derecha--;
  }
  return true;
}

console.log(esPalindromo("reconocer"));
console.log(esPalindromo("Anita lava la tina"));
console.log(esPalindromo("Sé verlas al revés"));
console.log(esPalindromo("carrito"));
```

```bash
true
true
true
false
```

Encadenar métodos (`texto.normalize(...).replace(...).toLowerCase()`) funciona porque cada método devuelve una cadena nueva, y el siguiente método se llama sobre ese resultado.

**Por qué dos punteros.** Invertir la cadena completa y comparar (`limpio === invertirFuncional(limpio)`) es más corto, pero siempre construye una copia completa. Los dos punteros no usan memoria extra y se detienen en la primera diferencia. Ambos son O(n); la versión con dos punteros hace menos trabajo.

#### Frecuencia de caracteres

Un objeto puede asociar cada carácter con la cantidad de veces que aparece. El tipo `{ [caracter: string]: number }` es una **firma de índice (index signature)**: "un objeto cuyas claves son cualquier cadena y cuyos valores son números" (el Módulo 4 la explica a fondo).

```ts
// src/modulo-2/frecuencia-caracteres.ts
function frecuenciaCaracteres(texto: string): { [caracter: string]: number } {
  const cuentas: { [caracter: string]: number } = {};
  for (const caracter of texto) {
    // Una clave que todavía no existe se lee como undefined, así que empieza desde 0.
    cuentas[caracter] = (cuentas[caracter] ?? 0) + 1;
  }
  return cuentas;
}

console.log(frecuenciaCaracteres("banana"));
console.log(frecuenciaCaracteres("aab😀😀"));
```

```bash
{ b: 1, a: 3, n: 2 }
{ a: 2, b: 1, '😀': 2 }
```

> **Nota:** Con el `tsconfig.json` actual, TypeScript le da a `cuentas[caracter]` el tipo `number`, aunque una clave que no existe en realidad devuelve `undefined` al ejecutarse. El `?? 0` te protege de todos modos. El Módulo 8 muestra la opción `noUncheckedIndexedAccess`, que hace que TypeScript incluya `undefined` en ese tipo.

#### Normalizar espacios repetidos

```ts
// src/modulo-2/colapsar-espacios.ts
// Procedural: copia los caracteres y omite los espacios que siguen a otro espacio.
function colapsarEspaciosProcedural(texto: string): string {
  let resultado: string = "";
  let anteriorEraEspacio: boolean = false;

  for (const caracter of texto.trim()) {
    const esEspacio: boolean = caracter.trim() === ""; // Un espacio en blanco queda vacío al aplicarle trim.
    if (esEspacio) {
      if (!anteriorEraEspacio) {
        resultado += " ";
      }
    } else {
      resultado += caracter;
    }
    anteriorEraEspacio = esEspacio;
  }
  return resultado;
}

// Funcional: una sola expresión regular hace el mismo trabajo.
function colapsarEspaciosFuncional(texto: string): string {
  return texto.trim().replace(/\s+/g, " ");
}

const extraido: string = "  Total:\n\t  $ 59.99\u00A0USD  ";
console.log(`[${colapsarEspaciosProcedural(extraido)}]`);
console.log(`[${colapsarEspaciosFuncional(extraido)}]`);
```

```bash
[Total: $ 59.99 USD]
[Total: $ 59.99 USD]
```

> **Caso de uso para SDET:** El `textContent` que lees de la página incluye cada espacio, salto de línea y sangría del HTML. Normalizar los espacios antes de comparar es la diferencia entre una aserción estable y una que se rompe cada vez que un desarrollador reformatea el HTML. El `toHaveText` de Playwright ya normaliza los espacios por ti; cuando lees el texto manualmente con `textContent()`, es tu responsabilidad.

---

### 2.4 Expresiones regulares

#### Qué es una expresión regular

**Concepto.** Una **expresión regular (regex, o `RegExp`)** es un pequeño lenguaje de patrones que describe una **forma** de texto, en lugar de un texto exacto. `"482913"` coincide con un solo código; el patrón "exactamente seis dígitos" coincide con todos los códigos posibles. Piensa en ella como una plantilla: la deslizas sobre el texto y encaja en cualquier lugar donde el texto tenga la forma correcta.

**Bajo el capó.** V8 compila cada expresión regular con su motor, **Irregexp**, a bytecode o a código máquina. El motor usa **retroceso (backtracking)**: intenta que el patrón coincida desde una posición y, cuando un camino falla, regresa y prueba la siguiente alternativa. Esto hace que las regex sean muy potentes, pero algunos patrones mal escritos pueden probar una cantidad enorme de caminos (consulta "Retroceso catastrófico" más abajo).

#### Crear un patrón

```ts
// src/modulo-2/crear-regex.ts
// 1. Sintaxis literal: el patrón va entre diagonales y las banderas después de la última diagonal.
const seisDigitos: RegExp = /\d{6}/;

// 2. Constructor: útil cuando el patrón se construye a partir de una variable.
//    Dentro de una cadena normal, cada diagonal invertida se debe escribir doble.
const nombreCampo: string = "correo";
const errorCampo: RegExp = new RegExp(`${nombreCampo} es (obligatorio|inválido)`, "i");

console.log(seisDigitos.test("Tu código es 482913"));
console.log(errorCampo.test("CORREO ES OBLIGATORIO"));
console.log(errorCampo.source, errorCampo.flags);
```

```bash
true
true
correo es (obligatorio|inválido) i
```

TypeScript revisa la sintaxis de los patrones **literales** al compilar, pero no puede revisar un patrón construido a partir de una cadena con `new RegExp`.

#### El lenguaje de patrones

| Sintaxis | Significado | Ejemplo | Coincide con |
|---|---|---|---|
| `abc` | Los caracteres exactos | `/carrito/` | `"carrito"` dentro de `"agregar al carrito"` |
| `.` | Cualquier carácter excepto un salto de línea | `/c.sa/` | `"casa"`, `"cosa"` |
| `\d` / `\D` | Un dígito / cualquier cosa que no sea un dígito | `/\d\d/` | `"42"` |
| `\w` / `\W` | Un carácter de palabra (`a-z`, `A-Z`, `0-9`, `_`) / cualquier otra cosa | `/\w+/` | `"usuario_1"` |
| `\s` / `\S` | Espacio en blanco (incluye tabulaciones, saltos de línea y espacios de no separación) / cualquier otra cosa | `/\s+/` | `"  \n"` |
| `[abc]` | Uno de los caracteres de la lista | `/[aeiou]/` | `"e"` |
| `[a-z]` | Un carácter dentro del rango | `/[0-9a-f]/` | `"c"` |
| `[^abc]` | Un carácter que **no** está en la lista | `/[^0-9]/` | `"$"` |
| `*` | 0 o más del elemento anterior | `/ab*/` | `"a"`, `"abbb"` |
| `+` | 1 o más | `/\d+/` | `"7"`, `"2026"` |
| `?` | 0 o 1 (opcional) | `/archivos?/` | `"archivo"`, `"archivos"` |
| `{n}` / `{n,m}` | Exactamente `n` / entre `n` y `m` | `/\d{4}/` | `"2026"` |
| `^` / `$` | Inicio / fin del texto | `/^\d+$/` | `"123"`, pero no `"a123"` |
| `\b` | Un límite de palabra: entre un carácter de palabra y uno que no lo es | `/\bpan\b/` | `"pan"`, pero no `"pantalla"` |
| `a\|b` | `a` o `b` | `/USD\|MXN/` | `"MXN"` |
| `( )` | Un grupo: repite o captura una parte | `/(ab)+/` | `"abab"` |
| `(?<nombre> )` | Un grupo de captura **con nombre** (named capturing group) | `/(?<anio>\d{4})/` | `"2026"`, capturado como `anio` |
| `(?: )` | Un grupo que no captura | `/(?:https?):\/\//` | `"https://"` |
| `\.` `\$` `\(` | Un carácter especial tomado de forma literal | `/\$\d+/` | `"$15"` |

Las **banderas (flags)** cambian el comportamiento de todo el patrón:

| Bandera | Nombre | Efecto |
|---|---|---|
| `g` | global | Encuentra **todas** las coincidencias, no solo la primera |
| `i` | ignore case | `/carrito/i` coincide con `"CARRITO"` |
| `m` | multiline | `^` y `$` coinciden al inicio y al final de **cada línea** |
| `s` | dotAll | `.` también coincide con saltos de línea |
| `u` | unicode | Trata el texto como puntos de código; es obligatoria para clases `\p{...}` como `\p{L}` (cualquier letra de cualquier idioma) |
| `y` | sticky | Solo busca coincidencias en la posición exacta guardada en `lastIndex` |
| `d` | indices | También devuelve la posición de inicio y de fin de cada grupo |

> **Nota:** Una bandera más reciente, `v`, amplía `u` con operaciones de conjuntos. TypeScript solo la acepta cuando `target` es ES2024 o posterior, y este curso usa ES2023: `error TS1501: Esta marca de expresión regular solo está disponible cuando el destino es “es2024” o posterior.`

#### `test`, `match` y `matchAll`

```ts
// src/modulo-2/metodos-regex.ts
const mensaje: string = "Pedido A-1001 enviado. Pedido B-2002 pendiente.";
const patronPedido: RegExp = /(?<letra>[A-Z])-(?<numero>\d+)/;

// test: ¿aparece el patrón? Devuelve un booleano.
console.log(patronPedido.test(mensaje));

// match SIN la bandera g: la primera coincidencia, con sus grupos y su posición.
const primera: RegExpMatchArray | null = mensaje.match(patronPedido);
if (primera !== null && primera.groups !== undefined) {
  console.log(primera[0], primera.groups.letra, primera.groups.numero, primera.index);
}

// match CON la bandera g: todos los textos que coinciden, pero SIN grupos.
console.log(mensaje.match(/[A-Z]-\d+/g));

// matchAll (requiere g): todas las coincidencias, cada una CON sus grupos.
for (const coincidencia of mensaje.matchAll(/(?<letra>[A-Z])-(?<numero>\d+)/g)) {
  console.log(`letra=${coincidencia.groups?.letra} numero=${coincidencia.groups?.numero} en ${coincidencia.index}`);
}

// Sin coincidencias: match devuelve null.
console.log("aquí no hay pedidos".match(/[A-Z]-\d+/g));
```

```bash
true
A-1001 A 1001 7
[ 'A-1001', 'B-2002' ]
letra=A numero=1001 en 7
letra=B numero=2002 en 30
null
```

| Método | Devuelve | Úsalo para |
|---|---|---|
| `regex.test(texto)` | `boolean` | Validar: ¿el texto tiene la forma? |
| `texto.match(regex)` sin `g` | La primera coincidencia con sus grupos, o `null` | Extraer un valor |
| `texto.match(regex)` con `g` | Un arreglo con los textos que coinciden, o `null` | Listar todas las coincidencias, sin grupos |
| `texto.matchAll(regex)` con `g` | Un iterador de coincidencias, cada una con sus grupos | Extraer datos estructurados de todas las coincidencias |
| `texto.replace(regex, reemplazo)` | Una cadena nueva | Transformar las coincidencias |

- `RegExpMatchArray | null` significa "un resultado de coincidencia, o `null` si nada coincidió". TypeScript te obliga a revisar si es `null` antes de usarlo.
- `coincidencia.groups?.letra` usa **encadenamiento opcional (optional chaining)**: si `groups` es `undefined`, toda la expresión se vuelve `undefined` en lugar de fallar.

> **Nota: TypeScript no conoce los nombres de tus grupos.** Le da a `groups` el tipo "un objeto con cualquier clave de tipo cadena y valores de tipo cadena". Un error de escritura como `coincidencia.groups.nmuero` compila sin error y devuelve `undefined` al ejecutarse. Copia los nombres de los grupos con cuidado y cúbrelos con una prueba.

**Reemplazar con grupos.** En el texto de reemplazo, `$<nombre>` inserta un grupo con nombre:

```ts
// src/modulo-2/reemplazo-regex.ts
const fechaIso: string = "2026-11-27";
const fechaLatina: string = fechaIso.replace(/(?<anio>\d{4})-(?<mes>\d{2})-(?<dia>\d{2})/, "$<dia>/$<mes>/$<anio>");
console.log(fechaLatina);

// Una función como reemplazo: recibe cada coincidencia y devuelve el texto nuevo.
const enmascarado: string = "Tarjeta 4111111111111111 aprobada".replace(/\d{12}(?=\d{4})/, (digitos: string): string =>
  "*".repeat(digitos.length),
);
console.log(enmascarado);
```

```bash
27/11/2026
Tarjeta ************1111 aprobada
```

`(?=\d{4})` es una **búsqueda anticipada (lookahead)**: exige que sigan cuatro dígitos, pero no los incluye en la coincidencia, así que no se reemplazan.

#### Dos trampas: estado compartido y caracteres especiales

**1. Una regex con `g` recuerda su posición.** Una regex con la bandera `g` (o `y`) guarda `lastIndex`, la posición donde empieza la siguiente búsqueda. `test` la actualiza, así que reutilizar la misma regex da resultados alternados:

```ts
// src/modulo-2/regex-lastindex.ts
const tieneDigitos: RegExp = /\d+/g;

console.log(tieneDigitos.test("pedido 42"), tieneDigitos.lastIndex);
console.log(tieneDigitos.test("pedido 42"), tieneDigitos.lastIndex);
console.log(tieneDigitos.test("pedido 42"), tieneDigitos.lastIndex);

// Solución: no uses g para comprobaciones de sí o no.
const tieneDigitosSinBandera: RegExp = /\d+/;
console.log(tieneDigitosSinBandera.test("pedido 42"), tieneDigitosSinBandera.test("pedido 42"));
```

```bash
true 9
false 0
true 9
true true
```

La segunda llamada empieza a buscar en la posición 9, el final del texto, no encuentra nada, devuelve `false` y regresa `lastIndex` a 0.

> **Caso de uso para SDET:** Un helper compartido `const ID_PEDIDO = /[A-Z]-\d+/g` que se usa con `test()` en varias aserciones pasa y falla de forma alternada, según cuántas comprobaciones se ejecutaron antes. Nunca uses la bandera `g` con `test()`.

**2. Los caracteres especiales se deben escapar.** Caracteres como `.`, `+`, `$`, `(`, `?` y `*` tienen significados especiales. Para construir un patrón a partir de un texto que podría contenerlos, como el nombre de un producto escrito por un usuario, escápalos primero:

```ts
// src/modulo-2/escapar-regex.ts
function escaparRegExp(texto: string): string {
  // $& en el reemplazo significa "el texto que coincidió": cada carácter especial recibe una diagonal invertida.
  return texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const nombreProducto: string = "Plan Pro (12 meses) + $5";
const inseguro: RegExp = new RegExp(nombreProducto);
const seguro: RegExp = new RegExp(escaparRegExp(nombreProducto));

console.log(escaparRegExp(nombreProducto));
console.log(`El patrón inseguro coincide consigo mismo: ${inseguro.test(nombreProducto)}`);
console.log(`El patrón seguro coincide consigo mismo:   ${seguro.test(nombreProducto)}`);
```

```bash
Plan Pro \(12 meses\) \+ \$5
El patrón inseguro coincide consigo mismo: false
El patrón seguro coincide consigo mismo:   true
```

> **Nota:** Los entornos de ejecución recientes, incluidos Node.js 24 y posteriores, traen un `RegExp.escape` integrado. TypeScript solo lo reconoce cuando la opción `lib` incluye ES2025 (`error TS2550: No existe la propiedad "escape" en el tipo "RegExpConstructor". ¿Necesita cambiar la biblioteca de destino? Pruebe a cambiar la opción del compilador "lib" a "es2025" o posterior.`). La función de arriba funciona en todas partes.

#### Retroceso catastrófico

**Concepto.** Algunos patrones obligan al motor a probar una cantidad exponencial de caminos cuando una coincidencia **falla**. La forma clásica es una repetición dentro de otra repetición, como `(a+)+`. A esto se le llama retroceso catastrófico (catastrophic backtracking).

```ts
// src/modulo-2/retroceso-catastrofico.ts
const peligroso: RegExp = /^(a+)+$/;

// Calentamiento: V8 ejecuta primero una regex nueva como bytecode y luego la compila a código máquina.
peligroso.test("aaaa!");

for (const longitud of [22, 24, 26]) {
  const entrada: string = `${"a".repeat(longitud)}!`; // El "!" final hace que la coincidencia falle.
  const inicio: number = performance.now();
  peligroso.test(entrada);
  console.log(`${longitud} caracteres: ${Math.round(performance.now() - inicio)} ms`);
}
```

```bash
22 caracteres: 50 ms
24 caracteres: 207 ms
26 caracteres: 855 ms
```

(Tus tiempos serán distintos, pero cada 2 caracteres extra multiplican el tiempo aproximadamente por 4). La llamada de calentamiento importa para la medición: Irregexp ejecuta primero un patrón nuevo como bytecode, que es más lento, y lo compila a código máquina después de su primer uso. Sin el calentamiento, la primera medición incluye ese costo extra.

Con 40 caracteres, la comprobación tardaría horas, y como el Event Loop está bloqueado (Módulo 1), nada más se ejecuta en el proceso mientras tanto. Cuando alguien lo provoca a propósito contra un servidor, se le llama ataque **ReDoS** (Regular expression Denial of Service, denegación de servicio por expresión regular).

**Cómo evitarlo:** nunca anides repeticiones ilimitadas (`(a+)+`, `(\w*)*`), haz que las alternativas sean mutuamente excluyentes y ancla los patrones con `^` y `$`. `/^a+$/` coincide con los mismos textos sin ningún riesgo.

#### Casos reales de SDET

##### Extraer una contraseña de un solo uso (OTP)

```ts
// src/modulo-2/extraer-otp.ts
function extraerOtp(mensaje: string): string | null {
  // \b en ambos lados: exactamente seis dígitos, que no formen parte de un número más largo.
  const coincidencia: RegExpMatchArray | null = mensaje.match(/\b(?<codigo>\d{6})\b/);
  return coincidencia?.groups?.codigo ?? null;
}

console.log(extraerOtp("Tu código de verificación es 482913. Vence en 10 minutos."));
console.log(extraerOtp("Llama al 5550123456 si necesitas ayuda. Código: 007421"));
console.log(extraerOtp("Este mensaje no tiene código"));
```

```bash
482913
007421
null
```

El número telefónico de diez dígitos se ignora porque `\b\d{6}\b` exige que los seis dígitos estén solos.

> **Caso de uso para SDET:** Las pruebas de extremo a extremo (end-to-end) de inicio de sesión, registro y recuperación de contraseña leen el código de una bandeja de entrada de prueba o de la API de un servicio de SMS, lo extraen y lo escriben en la página. Un patrón de extracción robusto es lo que evita que esas pruebas fallen cuando cambia la redacción del mensaje.

##### Extraer un monto de dinero

```ts
// src/modulo-2/extraer-monto.ts
function parsearMontoUsd(texto: string): number {
  // Captura dígitos con comas opcionales de miles y una parte decimal opcional.
  const coincidencia: RegExpMatchArray | null = texto.match(/(?<monto>\d{1,3}(?:,\d{3})*(?:\.\d+)?)/);
  if (coincidencia === null || coincidencia.groups === undefined) {
    throw new Error(`No se encontró ningún monto en "${texto}"`);
  }
  // Quita los separadores de miles antes de convertir a número.
  return Number(coincidencia.groups.monto.replaceAll(",", ""));
}

console.log(parsearMontoUsd("$ 1,250.50 USD"));
console.log(parsearMontoUsd("Total: $59.99"));
console.log(parsearMontoUsd("Subtotal $ 1,000,000"));
```

```bash
1250.5
59.99
1000000
```

`1250.50` se imprime como `1250.5`: son el mismo número, y JavaScript no conserva los ceros finales. Para mostrarlo con dos decimales, usa `valor.toFixed(2)`, que devuelve el texto `"1250.50"`.

##### Validar formatos: UUID, correo electrónico y fecha ISO 8601

```ts
// src/modulo-2/validadores-formato.ts
// UUID: dígitos hexadecimales 8-4-4-4-12; el dígito de versión (1-8) y el de variante (8, 9, a, b) tienen posiciones fijas.
const PATRON_UUID: RegExp = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Correo: una comprobación pragmática (texto, una @, un dominio con punto), no la especificación oficial completa.
const PATRON_CORREO: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Fecha y hora ISO 8601 en UTC o con desfase, como 2026-11-27T14:30:00Z.
const PATRON_FECHA_HORA_ISO: RegExp =
  /^(?<anio>\d{4})-(?<mes>\d{2})-(?<dia>\d{2})T(?<hora>\d{2}):(?<minuto>\d{2}):(?<segundo>\d{2})(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/;

console.log(PATRON_UUID.test("3f2b8c1e-9d4a-4b7e-a1c2-5e6f7a8b9c0d"));
console.log(PATRON_UUID.test("3f2b8c1e-9d4a-0b7e-a1c2-5e6f7a8b9c0d"));
console.log(PATRON_CORREO.test("equipo.qa+registro@example.com"));
console.log(PATRON_CORREO.test("equipo qa@example.com"));
console.log(PATRON_FECHA_HORA_ISO.test("2026-11-27T14:30:00Z"));
console.log(PATRON_FECHA_HORA_ISO.test("2026-11-27T14:30:00.123-06:00"));
console.log(PATRON_FECHA_HORA_ISO.test("27/11/2026 14:30"));
```

```bash
true
false
true
false
true
true
false
```

**Una regex revisa la forma, no el significado.** `2026-02-30T10:00:00Z` tiene la forma correcta, pero el 30 de febrero no existe. Peor aún, el `Date` de JavaScript no lo rechaza: lo **desborda** en silencio al 2 de marzo.

```ts
// src/modulo-2/fecha-desbordada.ts
const imposible: Date = new Date("2026-02-30T10:00:00Z");
console.log(imposible.toISOString());
console.log(String(new Date("2026-13-01T10:00:00Z")));
```

```bash
2026-03-02T10:00:00.000Z
Invalid Date
```

Un mes `13` se rechaza (`Invalid Date`), pero el día `30` de febrero no. Para validar una fecha por completo, constrúyela a partir de sus partes y revisa que las partes no hayan cambiado. El Ejercicio 9 te pide escribir esa comprobación.

> **Caso de uso para SDET:** Las pruebas de contrato de una API revisan que cada `id` sea un UUID, que cada `email` parezca un correo y que cada `createdAt` sea una fecha ISO 8601 real. Estas comprobaciones detectan errores de serialización, como una fecha devuelta como `"27/11/2026"` o un ID devuelto como número, que las pruebas funcionales nunca notan.

---

### Ejercicios del Módulo 2

Diez ejercicios. Cada solución incluye comprobaciones con `assert`: una solución correcta se ejecuta sin errores e imprime un mensaje de confirmación.

#### Ejercicio 1: Comparación de texto robusta

Escribe `textoCoincide(real: string, esperado: string): boolean`. Devuelve `true` cuando ambos textos son iguales después de:

1. Normalizar Unicode a NFC.
2. Colapsar cada secuencia de espacios en blanco (incluidos los espacios de no separación y los saltos de línea) en un solo espacio, y recortar ambos extremos.
3. Ignorar la diferencia entre mayúsculas y minúsculas.

**Resultados esperados:**

| `real` | `esperado` | Resultado |
|---|---|---|
| `"  Agregar al Carrito\n"` | `"agregar al carrito"` | `true` |
| `"Menú del Café"` | `"menú del Café"` | `true` |
| `"Total:\u00A0$ 59.99"` | `"total: $ 59.99"` | `true` |
| `"Agregar al Carrito"` | `"Agregar a Favoritos"` | `false` |
| `""` | `"   "` | `true` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-2/ejercicio-1.ts
import assert from "node:assert/strict";

function canonico(texto: string): string {
  return texto.normalize("NFC").replace(/\s+/g, " ").trim().toLowerCase();
}

function textoCoincide(real: string, esperado: string): boolean {
  // Aplica exactamente la misma transformación a ambos lados y luego compara de forma estricta.
  return canonico(real) === canonico(esperado);
}

assert.equal(textoCoincide("  Agregar al Carrito\n", "agregar al carrito"), true);
assert.equal(textoCoincide("Menú del Café", "menú del Café"), true);
assert.equal(textoCoincide("Total:\u00A0$ 59.99", "total: $ 59.99"), true);
assert.equal(textoCoincide("Agregar al Carrito", "Agregar a Favoritos"), false);
assert.equal(textoCoincide("", "   "), true);
console.log("textoCoincide resuelve todos los casos");
```

La decisión de diseño clave: una sola función `canonico`, aplicada a **ambos** lados. Transformar solo uno de los lados es un error común.

</details>

#### Ejercicio 2: Dar formato a números de pedido y enmascarar tarjetas

Escribe dos funciones:

1. `formatearNumeroPedido(secuencia: number): string`, que devuelve `PED-` seguido del número rellenado con ceros hasta tener 6 dígitos. Debe lanzar un `Error` si el número no es un entero entre 1 y 999999.
2. `enmascararTarjeta(numeroTarjeta: string): string`, que quita espacios y guiones, conserva solo los últimos 4 dígitos y los devuelve como `**** **** **** 1234`. Debe lanzar un `Error` si el número limpio no tiene entre 13 y 19 dígitos.

**Resultados esperados:**

| Llamada | Resultado |
|---|---|
| `formatearNumeroPedido(7)` | `"PED-000007"` |
| `formatearNumeroPedido(123456)` | `"PED-123456"` |
| `formatearNumeroPedido(0)` | Error |
| `formatearNumeroPedido(1.5)` | Error |
| `enmascararTarjeta("4111 1111 1111 1111")` | `"**** **** **** 1111"` |
| `enmascararTarjeta("5500-0000-0000-0004")` | `"**** **** **** 0004"` |
| `enmascararTarjeta("1234")` | Error |

<details>
<summary>Solución</summary>

```ts
// src/modulo-2/ejercicio-2.ts
import assert from "node:assert/strict";

function formatearNumeroPedido(secuencia: number): string {
  if (!Number.isInteger(secuencia) || secuencia < 1 || secuencia > 999_999) {
    throw new Error(`Secuencia de pedido inválida: ${secuencia}`);
  }
  return `PED-${String(secuencia).padStart(6, "0")}`;
}

function enmascararTarjeta(numeroTarjeta: string): string {
  const digitos: string = numeroTarjeta.replace(/[\s-]/g, "");
  if (!/^\d{13,19}$/.test(digitos)) {
    throw new Error("Un número de tarjeta debe tener entre 13 y 19 dígitos");
  }
  return `**** **** **** ${digitos.slice(-4)}`;
}

assert.equal(formatearNumeroPedido(7), "PED-000007");
assert.equal(formatearNumeroPedido(123456), "PED-123456");
assert.throws(() => formatearNumeroPedido(0));
assert.throws(() => formatearNumeroPedido(1.5));
assert.equal(enmascararTarjeta("4111 1111 1111 1111"), "**** **** **** 1111");
assert.equal(enmascararTarjeta("5500-0000-0000-0004"), "**** **** **** 0004");
assert.throws(() => enmascararTarjeta("1234"));
console.log("El formato y el enmascaramiento funcionan");
```

`padStart` solo funciona con cadenas, por eso primero se convierte el número con `String(secuencia)`.

</details>

#### Ejercicio 3: Contar apariciones, con y sin traslape

Escribe `contarApariciones(texto: string, objetivo: string, conTraslape: boolean): number` **sin** expresiones regulares.

- Sin traslape, `"aaaa"` contiene `"aa"` **2** veces (posiciones 0 y 2).
- Con traslape, contiene `"aa"` **3** veces (posiciones 0, 1 y 2).
- Un `objetivo` vacío devuelve `0`.

**Resultados esperados:**

| Llamada | Resultado |
|---|---|
| `contarApariciones("aaaa", "aa", false)` | `2` |
| `contarApariciones("aaaa", "aa", true)` | `3` |
| `contarApariciones("ERROR x ERROR y ERROR", "ERROR", false)` | `3` |
| `contarApariciones("abc", "d", true)` | `0` |
| `contarApariciones("abc", "", false)` | `0` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-2/ejercicio-3.ts
import assert from "node:assert/strict";

function contarApariciones(texto: string, objetivo: string, conTraslape: boolean): number {
  if (objetivo.length === 0) return 0;

  // Con traslape, la siguiente búsqueda empieza una posición después.
  // Sin traslape, empieza justo después de la coincidencia completa.
  const paso: number = conTraslape ? 1 : objetivo.length;

  let cuenta: number = 0;
  let posicion: number = texto.indexOf(objetivo);
  while (posicion !== -1) {
    cuenta++;
    posicion = texto.indexOf(objetivo, posicion + paso);
  }
  return cuenta;
}

assert.equal(contarApariciones("aaaa", "aa", false), 2);
assert.equal(contarApariciones("aaaa", "aa", true), 3);
assert.equal(contarApariciones("ERROR x ERROR y ERROR", "ERROR", false), 3);
assert.equal(contarApariciones("abc", "d", true), 0);
assert.equal(contarApariciones("abc", "", false), 0);
console.log("contarApariciones maneja el traslape correctamente");
```

Sin la comprobación del objetivo vacío, `indexOf("")` devuelve `0` en cada posición, y con un paso de `0` el ciclo nunca terminaría.

</details>

#### Ejercicio 4: Inversión segura con Unicode

Escribe dos versiones de una función que invierte una cadena por **puntos de código**: `invertirConCiclo` (procedural, con un ciclo `for` que cuenta hacia atrás) e `invertirEncadenado` (funcional, encadenando métodos). Ambas deben mantener los emojis completos.

**Resultados esperados:**

| Entrada | Resultado |
|---|---|
| `"carrito"` | `"otirrac"` |
| `"añb😀"` | `"😀bña"` |
| `""` | `""` |
| `"a"` | `"a"` |

Comprobación extra: invertir dos veces debe devolver el texto original para cualquier entrada.

<details>
<summary>Solución</summary>

```ts
// src/modulo-2/ejercicio-4.ts
import assert from "node:assert/strict";

function invertirConCiclo(texto: string): string {
  const puntosDeCodigo: string[] = [...texto];
  let resultado: string = "";
  for (let i: number = puntosDeCodigo.length - 1; i >= 0; i--) {
    resultado += puntosDeCodigo[i];
  }
  return resultado;
}

function invertirEncadenado(texto: string): string {
  return [...texto].reverse().join("");
}

const casos: { entrada: string; esperado: string }[] = [
  { entrada: "carrito", esperado: "otirrac" },
  { entrada: "añb😀", esperado: "😀bña" },
  { entrada: "", esperado: "" },
  { entrada: "a", esperado: "a" },
];

for (const { entrada, esperado } of casos) {
  assert.equal(invertirConCiclo(entrada), esperado);
  assert.equal(invertirEncadenado(entrada), esperado);
  // Comprobación de propiedad: invertir dos veces devuelve el original.
  assert.equal(invertirEncadenado(invertirConCiclo(entrada)), entrada);
}
console.log("Ambas inversiones son seguras con Unicode");
```

`const { entrada, esperado } of casos` usa **desestructuración (destructuring)**: toma las propiedades `entrada` y `esperado` de cada objeto y las guarda en variables con los mismos nombres. El Módulo 4 la explica a fondo.

La última aserción es una comprobación **basada en propiedades (property-based)**: en lugar de un solo valor esperado, verifica una regla que se debe cumplir para cualquier entrada. Los conjuntos de pruebas profesionales usan esta idea para encontrar casos límite de forma automática.

</details>

#### Ejercicio 5: Frases palíndromas

Escribe `esFrasePalindroma(texto: string): boolean`. Debe ignorar mayúsculas, espacios, puntuación y acentos, y tratar la `ñ` como `n`. Si el texto no tiene ninguna letra ni ningún dígito, devuelve `false`.

**Resultados esperados:**

| Entrada | Resultado |
|---|---|
| `"¡Dábale arroz a la zorra el abad!"` | `true` |
| `"Sé verlas al revés"` | `true` |
| `"Añora la roña"` | `true` |
| `"Playwright"` | `false` |
| `"!!!"` | `false` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-2/ejercicio-5.ts
import assert from "node:assert/strict";

function esFrasePalindroma(texto: string): boolean {
  const limpio: string = texto
    .normalize("NFD") // "ñ" -> "n" + tilde, "é" -> "e" + acento
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  if (limpio.length === 0) return false;

  let izquierda: number = 0;
  let derecha: number = limpio.length - 1;
  while (izquierda < derecha) {
    if (limpio[izquierda] !== limpio[derecha]) return false;
    izquierda++;
    derecha--;
  }
  return true;
}

assert.equal(esFrasePalindroma("¡Dábale arroz a la zorra el abad!"), true);
assert.equal(esFrasePalindroma("Sé verlas al revés"), true);
assert.equal(esFrasePalindroma("Añora la roña"), true);
assert.equal(esFrasePalindroma("Playwright"), false);
assert.equal(esFrasePalindroma("!!!"), false);
console.log("Las frases palíndromas se detectan correctamente");
```

`NFD` descompone la `ñ` en una `n` más una tilde combinable, y `\p{Diacritic}` (con la bandera `u`) coincide con todas las marcas de acentuación de Unicode, así que un solo reemplazo funciona para cualquier idioma.

</details>

#### Ejercicio 6: El carácter más frecuente

Escribe `caracterMasFrecuente(texto: string): { caracter: string; cuenta: number } | null`. Ignora los espacios en blanco y las mayúsculas. Si dos caracteres tienen la misma cuenta, devuelve el que aparece **primero** en el texto. Para un texto sin caracteres que no sean espacios en blanco, devuelve `null`.

**Resultados esperados:**

| Entrada | Resultado |
|---|---|
| `"banana"` | `{ caracter: "a", cuenta: 3 }` |
| `"Mississippi"` | `{ caracter: "i", cuenta: 4 }` |
| `"abab"` | `{ caracter: "a", cuenta: 2 }` (empate; la `a` aparece primero) |
| `"aA bB"` | `{ caracter: "a", cuenta: 2 }` |
| `"   "` | `null` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-2/ejercicio-6.ts
import assert from "node:assert/strict";

function caracterMasFrecuente(texto: string): { caracter: string; cuenta: number } | null {
  const cuentas: { [caracter: string]: number } = {};
  // Caracteres en el orden en que aparecen por primera vez, para resolver los empates.
  const orden: string[] = [];

  for (const caracter of texto.toLowerCase()) {
    if (caracter.trim() === "") continue; // Omite los espacios en blanco.
    if (cuentas[caracter] === undefined) {
      cuentas[caracter] = 0;
      orden.push(caracter);
    }
    cuentas[caracter]++;
  }

  let mejor: { caracter: string; cuenta: number } | null = null;
  for (const caracter of orden) {
    const cuenta: number = cuentas[caracter] ?? 0;
    // Estrictamente mayor: en un empate, se queda el carácter que apareció antes.
    if (mejor === null || cuenta > mejor.cuenta) {
      mejor = { caracter, cuenta };
    }
  }
  return mejor;
}

assert.deepEqual(caracterMasFrecuente("banana"), { caracter: "a", cuenta: 3 });
assert.deepEqual(caracterMasFrecuente("Mississippi"), { caracter: "i", cuenta: 4 });
assert.deepEqual(caracterMasFrecuente("abab"), { caracter: "a", cuenta: 2 });
assert.deepEqual(caracterMasFrecuente("aA bB"), { caracter: "a", cuenta: 2 });
assert.equal(caracterMasFrecuente("   "), null);
console.log("caracterMasFrecuente resuelve los empates por orden de aparición");
```

- `continue` omite el resto de la iteración actual del ciclo y pasa al siguiente carácter.
- `{ caracter, cuenta }` es una forma corta de escribir `{ caracter: caracter, cuenta: cuenta }`.
- `"Mississippi"`: la `i` y la `s` aparecen 4 veces cada una. La `i` aparece primero (índice 1, contra el índice 2 de la `s`), así que gana el empate.

</details>

#### Ejercicio 7: Extraer el OTP de mensajes reales

Escribe `extraerOtp(mensaje: string): string | null`. El código puede aparecer en tres formatos, y la función debe devolverlo como 6 dígitos sin separadores:

- `482913`
- `482-913` (con un guion en medio)
- `482 913` (con un espacio en medio)

Debe ignorar números más largos (como los números telefónicos), números que forman parte de una palabra (como `ID123456X`) y montos con decimales. Si no hay código, devuelve `null`.

**Resultados esperados:**

| Mensaje | Resultado |
|---|---|
| `"Tu código es 482913."` | `"482913"` |
| `"Usa 482-913 para iniciar sesión"` | `"482913"` |
| `"Código: 482 913"` | `"482913"` |
| `"Llama al 5550123456 ahora"` | `null` |
| `"Ref ID123456X"` | `null` |
| `"Se cobraron 123456.78 a tu tarjeta"` | `null` |
| `"¡Hola!"` | `null` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-2/ejercicio-7.ts
import assert from "node:assert/strict";

function extraerOtp(mensaje: string): string | null {
  // (?<!...) es una búsqueda hacia atrás (lookbehind): el código NO debe ir precedido por un carácter de palabra, un punto o una coma.
  // (?!...) es una búsqueda anticipada (lookahead): NO debe ir seguido por un carácter de palabra, ni por un punto o coma seguido de un dígito.
  const patron: RegExp = /(?<![\w.,])(?<primero>\d{3})[-\s]?(?<segundo>\d{3})(?![\w]|[.,]\d)/;
  const coincidencia: RegExpMatchArray | null = mensaje.match(patron);
  if (coincidencia === null || coincidencia.groups === undefined) {
    return null;
  }
  return `${coincidencia.groups.primero}${coincidencia.groups.segundo}`;
}

assert.equal(extraerOtp("Tu código es 482913."), "482913");
assert.equal(extraerOtp("Usa 482-913 para iniciar sesión"), "482913");
assert.equal(extraerOtp("Código: 482 913"), "482913");
assert.equal(extraerOtp("Llama al 5550123456 ahora"), null);
assert.equal(extraerOtp("Ref ID123456X"), null);
assert.equal(extraerOtp("Se cobraron 123456.78 a tu tarjeta"), null);
assert.equal(extraerOtp("¡Hola!"), null);
console.log("extraerOtp maneja todos los formatos de mensaje");
```

Por qué `\b` no basta aquí: en `"Tu código es 482913."`, el punto final se debe permitir (termina la oración), pero en `"123456.78"` el punto seguido de un dígito significa que es un monto con decimales. La búsqueda anticipada `(?![\w]|[.,]\d)` expresa exactamente esa regla.

</details>

#### Ejercicio 8: Interpretar dinero en dos formatos

Escribe `parsearDinero(texto: string): number`. Debe aceptar:

- Formato de EE. UU. y México: `,` para los miles y `.` para los decimales: `"$ 1,250.50 USD"`.
- Formato europeo (y de varios países de Sudamérica): `.` para los miles y `,` para los decimales: `"1.250,50 €"`.
- Un signo de menos opcional en cualquier lugar antes de los dígitos: `"-$15.00"`, `"$ -15.00"`.
- Sin decimales: `"USD 99"`, `"€ 1.000"`.

Regla para decidir el formato: si el **último** separador (`.` o `,`) va seguido de exactamente 1 o 2 dígitos al final del número, es el separador decimal; todos los demás separadores son de miles. Si el texto no contiene dígitos, lanza un `Error`.

**Resultados esperados:**

| Entrada | Resultado |
|---|---|
| `"$ 1,250.50 USD"` | `1250.5` |
| `"1.250,50 €"` | `1250.5` |
| `"-$15.00"` | `-15` |
| `"$ -15.00"` | `-15` |
| `"USD 99"` | `99` |
| `"€ 1.000"` | `1000` |
| `"$1,000,000"` | `1000000` |
| `"Gratis"` | Error |

<details>
<summary>Solución</summary>

```ts
// src/modulo-2/ejercicio-8.ts
import assert from "node:assert/strict";

function parsearDinero(texto: string): number {
  // El número: un primer dígito, luego dígitos y separadores, y termina en un dígito.
  const coincidencia: RegExpMatchArray | null = texto.match(/(?<numero>\d[\d.,]*\d|\d)/);
  if (coincidencia === null || coincidencia.groups === undefined || coincidencia.index === undefined) {
    throw new Error(`No se encontró ningún monto en "${texto}"`);
  }

  const crudo: string = coincidencia.groups.numero;
  // Es negativo si aparece un signo de menos en cualquier lugar antes de los dígitos.
  const esNegativo: boolean = texto.slice(0, coincidencia.index).includes("-");

  const ultimoSeparador: number = Math.max(crudo.lastIndexOf("."), crudo.lastIndexOf(","));
  const digitosDespuesDelUltimo: number = crudo.length - ultimoSeparador - 1;

  let normalizado: string;
  if (ultimoSeparador !== -1 && (digitosDespuesDelUltimo === 1 || digitosDespuesDelUltimo === 2)) {
    // El último separador es el punto decimal; todos los demás son separadores de miles.
    const parteEntera: string = crudo.slice(0, ultimoSeparador).replace(/[.,]/g, "");
    const parteDecimal: string = crudo.slice(ultimoSeparador + 1);
    normalizado = `${parteEntera}.${parteDecimal}`;
  } else {
    // Sin decimales: todos los separadores son de miles.
    normalizado = crudo.replace(/[.,]/g, "");
  }

  const valor: number = Number(normalizado);
  return esNegativo ? -valor : valor;
}

assert.equal(parsearDinero("$ 1,250.50 USD"), 1250.5);
assert.equal(parsearDinero("1.250,50 €"), 1250.5);
assert.equal(parsearDinero("-$15.00"), -15);
assert.equal(parsearDinero("$ -15.00"), -15);
assert.equal(parsearDinero("USD 99"), 99);
assert.equal(parsearDinero("€ 1.000"), 1000);
assert.equal(parsearDinero("$1,000,000"), 1000000);
assert.throws(() => parsearDinero("Gratis"), { message: 'No se encontró ningún monto en "Gratis"' });
console.log("parsearDinero maneja los formatos de EE. UU. y europeo");
```

- `let normalizado: string;` declara la variable sin valor; TypeScript revisa que todos los caminos del `if`/`else` le asignen un valor antes de usarla.
- `\d[\d.,]*\d|\d` significa "un dígito, luego cualquier cantidad de dígitos o separadores, y termina en un dígito; o un solo dígito". Exigir un dígito en ambos extremos deja fuera del número un punto final, como en `"Total: $5."`.

> **Nota:** Un texto como `"1,250"` es ambiguo: 1250 en México o EE. UU., 1.25 en varios países de Europa y Sudamérica. Esta solución sigue la regla del enunciado (tres dígitos después del separador significan miles). En un proyecto real, lee la configuración regional esperada desde la configuración de las pruebas en lugar de adivinarla.

</details>

#### Ejercicio 9: Validadores de formato completos

Escribe tres validadores:

1. `esUuid(valor: string): boolean`: UUID de las versiones 1 a 8, sin distinguir mayúsculas de minúsculas.
2. `esCorreo(valor: string): boolean`: la regla pragmática de la sección 2.4, más: el dominio no debe empezar ni terminar con un punto ni contener dos puntos seguidos, y la dirección completa tiene como máximo 254 caracteres.
3. `esFechaHoraIso(valor: string): boolean`: la forma de la sección 2.4, **y** una fecha y hora de calendario reales (sin 30 de febrero, sin hora 24, sin minuto 60). Usa `Date.UTC(anio, indiceMes, dia, hora, minuto, segundo)` para construir la fecha, donde `indiceMes` empieza en `0` para enero, y luego revisa que las partes no se hayan desbordado.

**Resultados esperados:**

| Llamada | Resultado |
|---|---|
| `esUuid("3F2B8C1E-9D4A-4B7E-A1C2-5E6F7A8B9C0D")` | `true` |
| `esUuid("3f2b8c1e9d4a4b7ea1c25e6f7a8b9c0d")` | `false` |
| `esCorreo("equipo.qa+registro@example.com")` | `true` |
| `esCorreo("qa@example..com")` | `false` |
| `esCorreo("qa@.example.com")` | `false` |
| `esFechaHoraIso("2026-11-27T14:30:00Z")` | `true` |
| `esFechaHoraIso("2028-02-29T00:00:00+01:00")` | `true` (2028 es bisiesto) |
| `esFechaHoraIso("2026-02-29T00:00:00Z")` | `false` (2026 no lo es) |
| `esFechaHoraIso("2026-04-31T10:00:00Z")` | `false` (abril tiene 30 días) |
| `esFechaHoraIso("2026-11-27T24:00:00Z")` | `false` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-2/ejercicio-9.ts
import assert from "node:assert/strict";

const PATRON_UUID: RegExp = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const PATRON_CORREO: RegExp = /^[^\s@]+@(?<dominio>[^\s@]+\.[^\s@]+)$/;
const PATRON_FECHA_HORA_ISO: RegExp =
  /^(?<anio>\d{4})-(?<mes>\d{2})-(?<dia>\d{2})T(?<hora>\d{2}):(?<minuto>\d{2}):(?<segundo>\d{2})(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/;

function esUuid(valor: string): boolean {
  return PATRON_UUID.test(valor);
}

function esCorreo(valor: string): boolean {
  if (valor.length > 254) return false;
  const coincidencia: RegExpMatchArray | null = valor.match(PATRON_CORREO);
  if (coincidencia === null || coincidencia.groups === undefined) return false;

  const dominio: string = coincidencia.groups.dominio;
  return !dominio.startsWith(".") && !dominio.endsWith(".") && !dominio.includes("..");
}

function esFechaHoraIso(valor: string): boolean {
  const coincidencia: RegExpMatchArray | null = valor.match(PATRON_FECHA_HORA_ISO);
  if (coincidencia === null || coincidencia.groups === undefined) return false;

  const anio: number = Number(coincidencia.groups.anio);
  const mes: number = Number(coincidencia.groups.mes);
  const dia: number = Number(coincidencia.groups.dia);
  const hora: number = Number(coincidencia.groups.hora);
  const minuto: number = Number(coincidencia.groups.minuto);
  const segundo: number = Number(coincidencia.groups.segundo);

  // Date.UTC desborda los valores inválidos (30 de febrero -> 2 de marzo, hora 24 -> día siguiente).
  // Si alguna parte cambió, el valor original no era una fecha y hora reales.
  const fecha: Date = new Date(Date.UTC(anio, mes - 1, dia, hora, minuto, segundo));
  return (
    fecha.getUTCFullYear() === anio &&
    fecha.getUTCMonth() === mes - 1 &&
    fecha.getUTCDate() === dia &&
    fecha.getUTCHours() === hora &&
    fecha.getUTCMinutes() === minuto &&
    fecha.getUTCSeconds() === segundo
  );
}

assert.equal(esUuid("3F2B8C1E-9D4A-4B7E-A1C2-5E6F7A8B9C0D"), true);
assert.equal(esUuid("3f2b8c1e9d4a4b7ea1c25e6f7a8b9c0d"), false);
assert.equal(esCorreo("equipo.qa+registro@example.com"), true);
assert.equal(esCorreo("qa@example..com"), false);
assert.equal(esCorreo("qa@.example.com"), false);
assert.equal(esFechaHoraIso("2026-11-27T14:30:00Z"), true);
assert.equal(esFechaHoraIso("2028-02-29T00:00:00+01:00"), true);
assert.equal(esFechaHoraIso("2026-02-29T00:00:00Z"), false);
assert.equal(esFechaHoraIso("2026-04-31T10:00:00Z"), false);
assert.equal(esFechaHoraIso("2026-11-27T24:00:00Z"), false);
console.log("Todos los validadores de formato pasan");
```

El validador revisa las partes de la fecha tal como están escritas, antes de aplicar el desfase (`+01:00`): responde "¿es esta una fecha y hora de calendario reales?", que es la pregunta que hace una prueba de contrato.

</details>

#### Ejercicio 10: Extraer los datos de una tabla y validar sus totales

Tu prueba lee el texto de una tabla de pedidos con `textContent()`. Llega como un solo bloque de texto, con espacios inconsistentes:

```ts
// src/modulo-2/datos-ejercicio-10.ts
export const textoTablaPedidos: string = `
  Pedido  | Fecha      | Monto       | Estado
  A-1001  | 2026-11-20 | $ 59.99     | Enviado
  A-1002  | 2026-11-21 |   $1,250.00 | Pendiente
  B-2001  | 2026-11-22 | $ 15.50     |  Enviado
  Totales: 3 pedidos, $ 1,325.49
`;
```

Escribe, en `src/modulo-2/ejercicio-10.ts`:

1. `parsearPedidos(texto: string)`, que usa `matchAll` con grupos con nombre para devolver un arreglo de objetos `{ id: string; fecha: string; montoCentavos: number; estado: string }`. Ignora el encabezado y la línea de totales. Guarda los montos en **centavos** (enteros) para evitar errores con los decimales.
2. `parsearPie(texto: string)`, que devuelve `{ cantidad: number; totalCentavos: number }` a partir de la línea de totales.
3. Aserciones que verifiquen: hay 3 pedidos, la cantidad del pie es igual al número de filas, el total del pie es igual a la suma de las filas y exactamente 2 pedidos están `"Enviado"`.

**Resultados esperados:**

| Comprobación | Esperado |
|---|---|
| Primer pedido | `{ id: "A-1001", fecha: "2026-11-20", montoCentavos: 5999, estado: "Enviado" }` |
| Número de pedidos | `3` |
| Suma de `montoCentavos` | `132549` |
| Pie | `{ cantidad: 3, totalCentavos: 132549 }` |
| Pedidos con estado `"Enviado"` | `2` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-2/ejercicio-10.ts
import assert from "node:assert/strict";
import { textoTablaPedidos } from "./datos-ejercicio-10.ts";

type Pedido = { id: string; fecha: string; montoCentavos: number; estado: string };

function aCentavos(monto: string): number {
  // "1,250.00" -> "1250.00" -> 1250 -> 125000. Math.round elimina el ruido del punto flotante.
  return Math.round(Number(monto.replaceAll(",", "")) * 100);
}

function parsearPedidos(texto: string): Pedido[] {
  // La bandera m hace que ^ y $ coincidan en cada línea; cada fila debe empezar con un ID de pedido.
  const patronFila: RegExp =
    /^\s*(?<id>[A-Z]-\d{4})\s*\|\s*(?<fecha>\d{4}-\d{2}-\d{2})\s*\|\s*\$\s*(?<monto>[\d,]+\.\d{2})\s*\|\s*(?<estado>\w+)\s*$/gm;

  const pedidos: Pedido[] = [];
  for (const coincidencia of texto.matchAll(patronFila)) {
    const grupos: { [clave: string]: string } | undefined = coincidencia.groups;
    if (grupos === undefined) continue;
    pedidos.push({
      id: grupos.id ?? "",
      fecha: grupos.fecha ?? "",
      montoCentavos: aCentavos(grupos.monto ?? "0"),
      estado: grupos.estado ?? "",
    });
  }
  return pedidos;
}

function parsearPie(texto: string): { cantidad: number; totalCentavos: number } {
  const coincidencia: RegExpMatchArray | null = texto.match(
    /Totales:\s*(?<cantidad>\d+)\s+pedidos,\s*\$\s*(?<total>[\d,]+\.\d{2})/,
  );
  if (coincidencia === null || coincidencia.groups === undefined) {
    throw new Error("No se encontró la línea de totales");
  }
  return { cantidad: Number(coincidencia.groups.cantidad), totalCentavos: aCentavos(coincidencia.groups.total ?? "0") };
}

const pedidos: Pedido[] = parsearPedidos(textoTablaPedidos);
const pie: { cantidad: number; totalCentavos: number } = parsearPie(textoTablaPedidos);

let sumaCentavos: number = 0;
let cantidadEnviados: number = 0;
for (const pedido of pedidos) {
  sumaCentavos += pedido.montoCentavos;
  if (pedido.estado === "Enviado") cantidadEnviados++;
}

assert.deepEqual(pedidos[0], { id: "A-1001", fecha: "2026-11-20", montoCentavos: 5999, estado: "Enviado" });
assert.equal(pedidos.length, 3);
assert.equal(sumaCentavos, 132549);
assert.deepEqual(pie, { cantidad: 3, totalCentavos: 132549 });
assert.equal(pie.cantidad, pedidos.length, "La cantidad del pie debe coincidir con las filas");
assert.equal(pie.totalCentavos, sumaCentavos, "El total del pie debe coincidir con la suma de las filas");
assert.equal(cantidadEnviados, 2);
console.log(`Tabla verificada: ${pedidos.length} pedidos, total $${(sumaCentavos / 100).toFixed(2)}`);
```

```bash
Tabla verificada: 3 pedidos, total $1325.49
```

- `type Pedido = { ... }` le da un nombre a la forma del objeto, para que se escriba una sola vez.
- El tercer argumento de `assert.equal` es el mensaje que se muestra si la aserción falla: en un reporte real, dice **qué** salió mal, en lugar de solo "1 !== 2".
- La fila de encabezado se omite automáticamente porque `Pedido` no coincide con el patrón de ID `[A-Z]-\d{4}`.

Sumar en centavos hace que el total sea exacto para **cualquier** monto. En punto flotante, algunas sumas resultan exactas por casualidad (`59.99 + 1250 + 15.5` da `1325.49`) y otras no (`0.1 + 0.2` da `0.30000000000000004`, como mostró el Módulo 1). Una aserción nunca debe depender de la suerte.

</details>

---

## Módulo 3: Arreglos, colecciones, tuplas y métodos funcionales

**Prioridad para SDET:** el código de automatización trabaja todo el tiempo con **listas**: las filas de una tabla web, las opciones de un menú desplegable, los productos de un resultado de búsqueda, los objetos de una respuesta de API, los archivos de un reporte de pruebas. Este módulo te enseña a guardar, transformar, buscar, validar y agrupar listas con precisión, sin los errores sutiles de mutación que vuelven poco confiables las suites de pruebas.

> **Cómo ejecutar los ejemplos de este módulo:** crea una carpeta `src/modulo-3/` en tu proyecto `ts-sdet-lab` y ejecuta cada archivo con `npx tsx src/modulo-3/<archivo>.ts`.

### 3.0 Actualiza tu `tsconfig.json`: target ES2023

Este módulo usa `toSorted()` y `toReversed()`, dos métodos de arreglos que se agregaron a JavaScript en **ES2023**. Node.js los soporta, pero con `"target": "ES2022"` TypeScript no sabe que existen:

```bash
error TS2550: No existe la propiedad "toSorted" en el tipo "number[]". ¿Necesita cambiar la biblioteca de destino? Pruebe a cambiar la opción del compilador "lib" a "es2023" o posterior.
```

Abre tu `tsconfig.json` y cambia una sola línea:

```json
{
  "compilerOptions": {
    "target": "ES2023"
  }
}
```

(Solo cambia la línea de `target`; conserva todas las demás opciones del Módulo 0.) Todas las versiones de Node.js a partir de la 20 soportan ES2023 por completo, así que no necesitas nada más. De aquí en adelante, todos los ejemplos de este manual asumen `"target": "ES2023"`.

> **Nota:** `target` también decide qué funciones integradas conoce TypeScript (su **biblioteca** predeterminada). Cada nueva versión de ECMAScript agrega métodos; cuando TypeScript reporta `TS2550` y sugiere una biblioteca más nueva, el método sí existe en JavaScript, pero tu configuración apunta a una versión anterior.

---

### 3.1 Arreglos

#### Qué es un arreglo

**Concepto.** Un **arreglo (array)** es una lista ordenada de valores. Cada valor es un **elemento**, y cada elemento tiene una posición numérica, su **índice**, que empieza en `0`. Imagina una fila de casilleros numerados: casillero 0, casillero 1, casillero 2…

```ts
// src/modulo-3/arreglos-basicos.ts
// Dos formas equivalentes de escribir el tipo "arreglo de strings".
const navegadores: string[] = ["chromium", "firefox", "webkit"];
const codigosDeEstado: Array<number> = [200, 201, 404];

console.log(navegadores[0]);
console.log(navegadores.length);
console.log(navegadores.at(-1));
console.log(codigosDeEstado.includes(404));
console.log(codigosDeEstado.indexOf(201));

// Un índice que no existe devuelve undefined, sin ningún error.
console.log(navegadores[10]);
```

```bash
chromium
3
webkit
true
1
undefined
```

| Sintaxis | Significado |
|---|---|
| `string[]` | Un arreglo de strings. La forma más común |
| `Array<string>` | Exactamente el mismo tipo, en sintaxis **genérica**: `Array` es un tipo que recibe otro tipo entre `< >`. El Módulo 6 explica los genéricos |
| `(string \| number)[]` | Un arreglo cuyos elementos pueden ser strings o números |

Para el compilador, las dos formas son idénticas. La mayoría de los equipos usa `string[]` para tipos simples y `Array<...>` cuando el tipo del elemento es largo.

> **Nota:** con la configuración actual, `navegadores[10]` tiene tipo `string` para TypeScript, aunque al ejecutar sea `undefined`. El Módulo 8 muestra la opción `noUncheckedIndexedAccess`, que agrega `undefined` a cada acceso por índice. Mientras tanto, prefiere métodos que son honestos con los valores faltantes, como `at()` y `find()`, cuyo tipo de resultado incluye `undefined`.

**Bajo el capó.** Un arreglo es un tipo especial de objeto. V8 guarda sus elementos en un bloque contiguo de memoria, llamado **backing store** (almacén de respaldo), y lleva registro de qué tipo de elementos contiene, su **elements kind** (tipo de elementos):

| Tipo de elementos | Contiene | Velocidad |
|---|---|---|
| `PACKED_SMI_ELEMENTS` | Solo enteros pequeños, sin huecos | La más rápida |
| `PACKED_DOUBLE_ELEMENTS` | Números, incluidos decimales | Rápida |
| `PACKED_ELEMENTS` | Cualquier valor: strings, objetos, mezclas | Normal |
| `HOLEY_...` | Cualquiera de los anteriores, con **huecos** (posiciones faltantes) | Más lenta: cada acceso debe revisar si hay un hueco |

Las transiciones solo van hacia tipos más generales: una vez que un arreglo contiene un string o un hueco, nunca vuelve a ser "solo enteros pequeños". Los huecos aparecen cuando creas un arreglo con `new Array(5)` o cuando asignas mucho más allá del final (`lista[100] = x`). No necesitas memorizar estos tipos; la regla práctica es **crear los arreglos con sus valores** (`[1, 2, 3]` o `Array.from`) y mantener todos los elementos de un arreglo del mismo tipo.

**Costo Big-O de las operaciones comunes.** La notación **Big-O** describe cómo crece el trabajo a medida que crece el arreglo (n = número de elementos):

| Operación | Costo | Por qué |
|---|---|---|
| `lista[i]`, `lista.at(i)`, `lista.length` | O(1), constante | Salto directo a la posición |
| `push`, `pop` (al final) | O(1) en promedio | Nada más se mueve |
| `shift`, `unshift` (al inicio) | O(n) | Conceptualmente, todos los demás elementos deben moverse una posición |
| `includes`, `indexOf`, `find` | O(n) | Puede necesitar revisar todos los elementos |
| `sort`, `toSorted` | O(n log n) | Los algoritmos de ordenamiento comparan cada elemento unas log n veces |

> **Caso de uso para SDET:** revisar "¿este ID está en la lista?" con `includes` dentro de otro ciclo sobre una lista grande multiplica los costos: 10,000 × 10,000 = 100 millones de comparaciones. La sección 3.5 muestra cómo `Set` y `Map` vuelven esa búsqueda O(1).

#### Métodos mutables frente a inmutables

**Concepto.** Algunos métodos de arreglos **mutan** (modifican) el arreglo original. Otros son **inmutables**: dejan el original intacto y devuelven un arreglo **nuevo**. Confundirlos es una de las fuentes de errores más comunes.

**Métodos mutables:**

```ts
// src/modulo-3/metodos-mutables.ts
const cola: string[] = ["inicio-sesion", "busqueda"];

cola.push("pago"); // Agrega al final. Devuelve la nueva longitud.
console.log(cola);

const ultimo: string | undefined = cola.pop(); // Quita del final y lo devuelve.
console.log(ultimo, cola);

cola.unshift("preparacion"); // Agrega al inicio.
console.log(cola);

const primero: string | undefined = cola.shift(); // Quita del inicio y lo devuelve.
console.log(primero, cola);

// splice(inicio, cantidadABorrar, ...nuevosElementos): quita y/o inserta en cualquier posición.
const pasos: string[] = ["abrir", "llenar", "enviar", "verificar"];
const quitados: string[] = pasos.splice(1, 2, "llenar-correo", "llenar-contraseña", "enviar");
console.log(quitados, pasos);

const puntajes: number[] = [30, 10, 20];
puntajes.sort((a: number, b: number): number => a - b); // Ordena EN SU LUGAR.
console.log(puntajes);

puntajes.reverse(); // Invierte EN SU LUGAR.
console.log(puntajes);
```

```bash
[ 'inicio-sesion', 'busqueda', 'pago' ]
pago [ 'inicio-sesion', 'busqueda' ]
[ 'preparacion', 'inicio-sesion', 'busqueda' ]
preparacion [ 'inicio-sesion', 'busqueda' ]
[ 'llenar', 'enviar' ] [
  'abrir',
  'llenar-correo',
  'llenar-contraseña',
  'enviar',
  'verificar'
]
[ 10, 20, 30 ]
[ 30, 20, 10 ]
```

(Cuando un arreglo no cabe en una línea, `console.log` lo muestra con un elemento por línea).

`pop` y `shift` devuelven `string | undefined`: en un arreglo vacío no hay nada que quitar, y devuelven `undefined`.

**Alternativas inmutables:**

```ts
// src/modulo-3/metodos-inmutables.ts
const original: number[] = [30, 10, 20];

const ordenado: number[] = original.toSorted((a: number, b: number): number => a - b);
const invertido: number[] = original.toReversed();
const extendido: number[] = original.concat([40, 50]);
const conPropagacion: number[] = [5, ...original, 60]; // El operador de propagación "..." expande los elementos.
const copia: number[] = [...original];
const centro: number[] = original.slice(1, 2);

console.log(`original:       ${original}`);
console.log(`ordenado:       ${ordenado}`);
console.log(`invertido:      ${invertido}`);
console.log(`extendido:      ${extendido}`);
console.log(`conPropagacion: ${conPropagacion}`);
console.log(`la copia es un arreglo nuevo: ${copia !== original}`);
console.log(`centro:         ${centro}`);
```

```bash
original:       30,10,20
ordenado:       10,20,30
invertido:      20,10,30
extendido:      30,10,20,40,50
conPropagacion: 5,30,10,20,60
la copia es un arreglo nuevo: true
centro:         10
```

`original` no cambia después de ninguna operación. `...` es el **operador de propagación (spread operator)**. (Dentro de un template literal, un arreglo se convierte en texto con comas entre los elementos).

| Muta el original | Alternativa inmutable |
|---|---|
| `push(x)` | `[...lista, x]` o `lista.concat([x])` |
| `unshift(x)` | `[x, ...lista]` |
| `pop()` / `shift()` | `lista.slice(0, -1)` / `lista.slice(1)` |
| `splice(...)` | `toSpliced(...)` (ES2023) o una combinación de `slice` |
| `sort(comparar)` | `toSorted(comparar)` (ES2023) |
| `reverse()` | `toReversed()` (ES2023) |

**Bajo el capó: por qué la mutación es peligrosa.** El Módulo 1 mostró que las variables guardan **referencias** a objetos, y los arreglos son objetos. Cuando una función recibe un arreglo y lo muta, también muta el arreglo de quien la llamó, porque solo existe un arreglo en el heap:

```ts
// src/modulo-3/error-de-mutacion.ts
const ordenEsperado: number[] = [30, 10, 20];

function estaOrdenadoAscendente(valores: number[]): boolean {
  // Error: sort() modifica el arreglo de quien llamó a la función.
  const ordenados: number[] = valores.sort((a: number, b: number): number => a - b);
  return valores.every((valor: number, indice: number): boolean => valor === ordenados[indice]);
}

console.log(`¿Ordenado? ${estaOrdenadoAscendente(ordenEsperado)}`);
console.log(`Arreglo original después de la revisión: ${ordenEsperado}`);
```

```bash
¿Ordenado? true
Arreglo original después de la revisión: 10,20,30
```

La revisión responde `true` para un arreglo que **no** estaba ordenado, porque ordenó el arreglo que debía inspeccionar y luego lo comparó consigo mismo. Con `toSorted`, el original queda intacto y la revisión es correcta.

> **Caso de uso para SDET:** un helper que ordena una lista de precios para verificar la función "ordenar por precio" de la página nunca debe modificar la lista que recibió. Si lo hace, la aserción (assertion) compara la lista consigo misma y siempre pasa: una **prueba ciega**. Usa métodos inmutables por defecto en los helpers de aserciones.

#### Ordenar correctamente

`sort()` y `toSorted()` sin una **función de comparación** convierten cada elemento en un **string** y los comparan carácter por carácter:

```ts
// src/modulo-3/ordenamiento.ts
console.log([10, 9, 1, 100].toSorted());
console.log([10, 9, 1, 100].toSorted((a: number, b: number): number => a - b));
console.log([10, 9, 1, 100].toSorted((a: number, b: number): number => b - a));

const nombres: string[] = ["b", "a", "C", "á"];
console.log(nombres.toSorted());
console.log(nombres.toSorted((a: string, b: string): number => a.localeCompare(b)));

const archivos: string[] = ["archivo10", "archivo2", "archivo1"];
console.log(archivos.toSorted((a: string, b: string): number => a.localeCompare(b, undefined, { numeric: true })));
```

```bash
[ 1, 10, 100, 9 ]
[ 1, 9, 10, 100 ]
[ 100, 10, 9, 1 ]
[ 'C', 'a', 'b', 'á' ]
[ 'a', 'á', 'b', 'C' ]
[ 'archivo1', 'archivo2', 'archivo10' ]
```

**Cómo funciona la función de comparación.** `sort` la llama con dos elementos, `a` y `b`:

| Valor que devuelve | Significado |
|---|---|
| Negativo | `a` va antes que `b` |
| Positivo | `a` va después de `b` |
| `0` | Conserva su orden relativo actual |

`a - b` ordena números de forma ascendente; `b - a`, de forma descendente.

- **El orden de texto predeterminado** compara unidades de código UTF-16: todas las mayúsculas van antes que todas las minúsculas, y las letras con acento van después de la `z`.
- **`localeCompare`** compara como un diccionario del idioma del usuario.
- **`{ numeric: true }`** compara las secuencias de dígitos como números, así que `archivo2` va antes que `archivo10`.

**Estabilidad.** Desde ES2019, el ordenamiento es **estable**: los elementos que se comparan como iguales conservan su orden relativo original. Eso permite ordenar con seguridad por varios criterios:

```ts
// src/modulo-3/ordenamiento-estable.ts
const pruebas: { nombre: string; prioridad: number }[] = [
  { nombre: "inicio-sesion", prioridad: 2 },
  { nombre: "busqueda", prioridad: 1 },
  { nombre: "pago", prioridad: 2 },
  { nombre: "cierre-sesion", prioridad: 1 },
];

const porPrioridad: { nombre: string; prioridad: number }[] = pruebas.toSorted(
  (a: { prioridad: number }, b: { prioridad: number }): number => a.prioridad - b.prioridad,
);

for (const prueba of porPrioridad) {
  console.log(`${prueba.prioridad} ${prueba.nombre}`);
}
```

```bash
1 busqueda
1 cierre-sesion
2 inicio-sesion
2 pago
```

Dentro de la prioridad 1, `busqueda` sigue antes que `cierre-sesion`, como en la lista original.

> **Caso de uso para SDET:** para verificar que una tabla web está bien ordenada por una columna, lee los valores, construye el orden esperado con `toSorted` y las **mismas reglas que usa la aplicación** (numérico, según el idioma, sin distinguir mayúsculas) y compara. Usar el ordenamiento predeterminado para revisar una columna de precios es un falso fallo clásico: `[100, 9]` está "ordenado" como texto.

---

### 3.2 Tuplas

#### Qué es una tupla

**Concepto.** Una **tupla (tuple)** es un arreglo de **longitud fija** donde **cada posición tiene su propio tipo**. `string[]` significa "cualquier cantidad de strings"; `[string, number]` significa "exactamente un string y luego un número".

```ts
// src/modulo-3/tuplas.ts
const usuario: [string, number] = ["Ana", 31];
const nombre: string = usuario[0];
const edad: number = usuario[1];
console.log(`${nombre} tiene ${edad}`);

// @ts-expect-error: TS2322, la tupla solo permite 2 elementos
const demasiadoLarga: [string, number] = ["Ana", 31, 2026];

// @ts-expect-error: TS2493, no hay ningún elemento en el índice 2
const faltante = usuario[2];

// Desestructuración: toma los elementos por posición.
const [nombreUsuario, edadUsuario] = usuario;
console.log(nombreUsuario, edadUsuario);
```

```bash
Ana tiene 31
Ana 31
```

**Bajo el capó.** Una tupla solo existe en el sistema de tipos. Al ejecutar, `usuario` es un arreglo común de JavaScript con dos elementos. El compilador usa el tipo de tupla para conocer la longitud y el tipo de cada índice.

> **Nota: un hueco en la red de seguridad.** Una tupla normal (mutable) sigue teniendo todos los métodos de arreglo, incluido `push`. `usuario.push(2026)` compila sin error y produce un arreglo de longitud 3 al ejecutar, mientras el tipo sigue afirmando que hay 2 elementos. Las tuplas de solo lectura, más abajo, cierran ese hueco.

#### Tuplas etiquetadas

Las etiquetas documentan qué significa cada posición. No cambian el comportamiento; aparecen en las sugerencias del editor y en los mensajes de error:

```ts
// src/modulo-3/tuplas-etiquetadas.ts
type Coordenada = [lat: number, lng: number];
type VerificacionHttp = [metodo: string, ruta: string, estadoEsperado: number];

const oficina: Coordenada = [19.4326, -99.1332];
const verificacionDeSalud: VerificacionHttp = ["GET", "/health", 200];

function describirVerificacion(verificacion: VerificacionHttp): string {
  const [metodo, ruta, estadoEsperado] = verificacion;
  return `${metodo} ${ruta} -> ${estadoEsperado}`;
}

console.log(`Oficina en ${oficina[0]}, ${oficina[1]}`);
console.log(describirVerificacion(verificacionDeSalud));
```

```bash
Oficina en 19.4326, -99.1332
GET /health -> 200
```

#### Tuplas de solo lectura y `as const`

`readonly` elimina del tipo todos los métodos que mutan. `as const` va más lejos: convierte un arreglo literal en una **tupla de solo lectura de tipos literales**, y conserva los valores exactos como tipos (como hizo `const` con los strings en el Módulo 1):

```ts
// src/modulo-3/tuplas-de-solo-lectura.ts
const areaVisible: readonly [ancho: number, alto: number] = [1280, 720];

// @ts-expect-error: TS2339, una tupla de solo lectura no tiene el método push
areaVisible.push(1);

const navegadores = ["chromium", "firefox", "webkit"] as const;
// Tipo de navegadores: readonly ["chromium", "firefox", "webkit"]

type NombreNavegador = (typeof navegadores)[number];
// Tipo de NombreNavegador: "chromium" | "firefox" | "webkit"

function lanzar(navegador: NombreNavegador): string {
  return `Lanzando ${navegador}`;
}

console.log(lanzar("firefox"));
// @ts-expect-error: TS2345, "edge" no es uno de los navegadores de la lista
console.log(lanzar("edge"));

const puntajesDeSoloLectura: readonly number[] = [90, 85];
// @ts-expect-error: TS2542, un arreglo de solo lectura solo permite leer
puntajesDeSoloLectura[0] = 100;
```

```bash
Lanzando firefox
Lanzando edge
```

(Las líneas marcadas con `@ts-expect-error` igual se ejecutan; por eso se imprime `Lanzando edge` y las mutaciones ocurren al ejecutar. En código real, los errores de compilación te detendrían antes).

- `typeof navegadores` (en una posición de tipo) significa "el tipo de la variable `navegadores`".
- `[number]` significa "el tipo de cualquier elemento en un índice numérico". Juntos, `(typeof navegadores)[number]` convierten la lista en una unión de sus valores. El Módulo 7 explica ambos operadores a fondo.

> **Nota:** `readonly` y `as const` solo protegen en **tiempo de compilación**. Al ejecutar, el arreglo sigue siendo un arreglo común y mutable de JavaScript. El Módulo 4 lo compara con `Object.freeze`, que protege al ejecutar.

> **Caso de uso para SDET:** define una sola vez, con `as const`, tus navegadores, ambientes o roles de usuario soportados, y deriva el tipo de la lista. Agregar un valor a la lista actualiza el tipo en todas partes, y un error de escritura como `"chromeum"` se vuelve un error de compilación en lugar de una prueba que se ejecuta en silencio contra nada.

---

### 3.3 Métodos funcionales de iteración

#### La idea: describir qué, no cómo

**Concepto.** Un **callback** es una función que le pasas a otra función para que esta la llame por ti. Todos los métodos funcionales de arreglos reciben un callback y lo aplican a cada elemento. En lugar de escribir un ciclo que maneja un índice y un acumulador, describes **qué** hacer con cada elemento.

Cada callback recibe hasta tres argumentos: el **elemento**, su **índice** y el **arreglo** completo. Puedes declarar solo los que necesites.

**Bajo el capó.** Estos métodos están implementados dentro de V8 (en su mayoría en su propio lenguaje, Torque) y son, en sí mismos, ciclos. Cuando un callback es pequeño y se llama muchas veces, el compilador optimizador puede hacer **inlining**: copiar su cuerpo dentro del ciclo para evitar el costo de cada llamada. No son magia ni son lentos; cambian un poco de velocidad pura (la medimos en la sección 3.4) por claridad y seguridad.

#### `map`: transformar cada elemento

`map` devuelve un **arreglo nuevo de la misma longitud**, donde cada elemento es el resultado del callback para el elemento original.

```ts
// src/modulo-3/map.ts
// Resultado simulado de leer las filas de una tabla: cada fila es un arreglo con los textos de sus celdas.
const filas: string[][] = [
  ["A-1001", "Ana Ruiz", "$ 59.99"],
  ["A-1002", "Luis Gómez", "$ 1,250.00"],
];

type Pedido = { id: string; cliente: string; montoCentavos: number };

function aCentavos(texto: string): number {
  return Math.round(Number(texto.replace(/[^\d.]/g, "")) * 100);
}

const pedidos: Pedido[] = filas.map((celdas: string[]): Pedido => ({
  id: celdas[0] ?? "",
  cliente: celdas[1] ?? "",
  montoCentavos: aCentavos(celdas[2] ?? ""),
}));

console.log(pedidos);

const ids: string[] = pedidos.map((pedido: Pedido): string => pedido.id);
console.log(ids);
```

```bash
[
  { id: 'A-1001', cliente: 'Ana Ruiz', montoCentavos: 5999 },
  { id: 'A-1002', cliente: 'Luis Gómez', montoCentavos: 125000 }
]
[ 'A-1001', 'A-1002' ]
```

- `string[][]` es un arreglo de arreglos de strings: una tabla.
- `(...): Pedido => ({ ... })`: una arrow function que devuelve un objeto literal debe envolverlo entre paréntesis. Sin ellos, `{` iniciaría el cuerpo de la función.
- `celdas[0] ?? ""`: una fila puede tener menos celdas de las esperadas. `??` da un valor por defecto seguro (Módulo 1).

#### `filter`: conservar los elementos que pasan una prueba

`filter` devuelve un **arreglo nuevo** solo con los elementos para los que el callback devuelve `true`. El callback es un **predicado (predicate)**: una función que responde sí o no.

```ts
// src/modulo-3/filter.ts
const resultados: { nombre: string; estado: string; duracionMs: number }[] = [
  { nombre: "inicio-sesion", estado: "aprobada", duracionMs: 1200 },
  { nombre: "busqueda", estado: "fallida", duracionMs: 3400 },
  { nombre: "pago", estado: "aprobada", duracionMs: 8100 },
  { nombre: "cierre-sesion", estado: "omitida", duracionMs: 0 },
];

const fallidas = resultados.filter((resultado: { estado: string }): boolean => resultado.estado === "fallida");
const lentas = resultados.filter((resultado: { duracionMs: number }): boolean => resultado.duracionMs > 5000);

console.log(fallidas.map((resultado: { nombre: string }): string => resultado.nombre));
console.log(lentas.map((resultado: { nombre: string }): string => resultado.nombre));
```

```bash
[ 'busqueda' ]
[ 'pago' ]
```

#### `find` y `findIndex`: buscar con seguridad

`find` devuelve el **primer** elemento que pasa la prueba, o `undefined` si ninguno la pasa. `findIndex` devuelve su índice, o `-1`. Ambos se detienen en cuanto encuentran una coincidencia.

```ts
// src/modulo-3/find.ts
const usuarios: { correo: string; rol: string }[] = [
  { correo: "ana@example.com", rol: "lector" },
  { correo: "luis@example.com", rol: "admin" },
];

const admin: { correo: string; rol: string } | undefined = usuarios.find(
  (usuario: { rol: string }): boolean => usuario.rol === "admin",
);
const propietario: { correo: string; rol: string } | undefined = usuarios.find(
  (usuario: { rol: string }): boolean => usuario.rol === "propietario",
);

// TypeScript te obliga a manejar undefined antes de usar el resultado.
if (admin !== undefined) {
  console.log(`Admin encontrado: ${admin.correo}`);
}
console.log(`Propietario: ${propietario?.correo ?? "ninguno"}`);

console.log(usuarios.findIndex((usuario: { rol: string }): boolean => usuario.rol === "admin"));
console.log(usuarios.findIndex((usuario: { rol: string }): boolean => usuario.rol === "propietario"));
```

```bash
Admin encontrado: luis@example.com
Propietario: ninguno
1
-1
```

> **Caso de uso para SDET:** que `find` devuelva `undefined` es la respuesta honesta a "el elemento no está en la lista". Una prueba debe convertir eso en un **fallo claro** ("no hay un usuario admin en la respuesta") en lugar de dejar que `undefined.correo` truene con un `TypeError` tres líneas después.

#### `some` y `every`: aserciones sobre una lista completa

`some` responde "¿**al menos un** elemento pasa?". `every` responde "¿**todos** los elementos pasan?". Ambos se detienen en cuanto la respuesta es segura.

```ts
// src/modulo-3/some-every.ts
const precios: number[] = [19.99, 5.5, 120];

console.log(precios.every((precio: number): boolean => precio > 0));
console.log(precios.some((precio: number): boolean => precio > 100));
console.log(precios.some((precio: number): boolean => precio < 0));

// Caso límite: en un arreglo vacío, every es true y some es false.
const vacio: number[] = [];
console.log(vacio.every((precio: number): boolean => precio > 1000));
console.log(vacio.some((precio: number): boolean => precio > 0));
```

```bash
true
true
false
true
false
```

**La trampa de la lista vacía.** `every` sobre un arreglo vacío devuelve `true`: "todos los cero elementos pasan" es lógicamente verdadero (se llama **verdad vacua**). Si una página no carga ningún producto, `productos.every(tienePrecio)` pasa. Una aserción robusta revisa primero la longitud: `productos.length > 0 && productos.every(tienePrecio)`.

#### `reduce`: combinar todo en un solo resultado

`reduce` recorre el arreglo cargando un **acumulador**: un valor que el callback actualiza en cada paso. El callback recibe el acumulador actual y el elemento actual, y devuelve el siguiente acumulador. El segundo argumento de `reduce` es el **valor inicial**.

```ts
// src/modulo-3/reduce.ts
const montosCentavos: number[] = [5999, 125000, 1550];

// Suma: el acumulador empieza en 0 y cada paso suma un monto.
const totalCentavos: number = montosCentavos.reduce((suma: number, monto: number): number => suma + monto, 0);
console.log(totalCentavos);

// Contar por estado: el acumulador es un objeto.
const estados: string[] = ["aprobada", "fallida", "aprobada", "omitida", "aprobada"];
const conteosIniciales: { [estado: string]: number } = {};
const conteos = estados.reduce((acc: { [estado: string]: number }, estado: string) => {
  acc[estado] = (acc[estado] ?? 0) + 1;
  return acc;
}, conteosIniciales);
console.log(conteos);

// Sin valor inicial, reduce usa el primer elemento, y falla con un arreglo vacío.
try {
  const sinElementos: number[] = [];
  sinElementos.reduce((suma: number, monto: number): number => suma + monto);
} catch (error) {
  if (error instanceof Error) {
    console.log(`${error.name}: ${error.message}`);
  }
}
```

```bash
132549
{ aprobada: 3, fallida: 1, omitida: 1 }
TypeError: Reduce of empty array with no initial value
```

Paso a paso, la suma va: `0` → `5999` → `130999` → `132549`. (El mensaje del `TypeError` está en inglés porque así lo genera Node.js).

**Regla:** pasa siempre un valor inicial. Documenta el tipo del resultado y hace que `reduce` sea seguro con arreglos vacíos.

**Agrupar con `reduce`.** El uso profesional más común: convertir una lista plana en grupos.

```ts
// src/modulo-3/agrupar-por.ts
type Producto = { nombre: string; categoria: string; precioCentavos: number };

const productos: Producto[] = [
  { nombre: "Mouse", categoria: "electronica", precioCentavos: 2500 },
  { nombre: "Cuaderno", categoria: "oficina", precioCentavos: 300 },
  { nombre: "Teclado", categoria: "electronica", precioCentavos: 4500 },
  { nombre: "Pluma", categoria: "oficina", precioCentavos: 150 },
];

const gruposIniciales: { [categoria: string]: Producto[] } = {};

const porCategoria = productos.reduce((grupos: { [categoria: string]: Producto[] }, producto: Producto) => {
  const grupo: Producto[] = grupos[producto.categoria] ?? [];
  grupo.push(producto);
  grupos[producto.categoria] = grupo;
  return grupos;
}, gruposIniciales);

for (const categoria of Object.keys(porCategoria)) {
  const nombres: string[] = (porCategoria[categoria] ?? []).map((producto: Producto): string => producto.nombre);
  console.log(`${categoria}: ${nombres.join(", ")}`);
}
```

```bash
electronica: Mouse, Teclado
oficina: Cuaderno, Pluma
```

`Object.keys(obj)` devuelve un arreglo con los nombres de las propiedades del objeto.

> **Nota:** ES2024 agregó `Object.groupBy(lista, callback)`, que hace exactamente esto en una línea. Requiere `"target": "ES2024"` o posterior en `tsconfig.json`; este curso usa ES2023, y escribirlo con `reduce` te enseña cómo funciona realmente la agrupación.

> **Nota:** mutar el acumulador dentro de `reduce` (`grupo.push`, `acc[estado] = ...`) es seguro y rápido aquí, porque el acumulador es un objeto nuevo creado solo para esta llamada a `reduce`. Lo que nunca debes mutar es el arreglo de **entrada**.

#### `flat` y `flatMap`: aplanar listas anidadas

`flat` elimina un nivel de anidamiento (o más, con un argumento de profundidad). `flatMap` es `map` seguido de `flat(1)`: úsalo cuando cada elemento produce **varios** resultados.

```ts
// src/modulo-3/flat.ts
// API simulada: cada página de resultados contiene varios elementos.
const paginas: { pagina: number; elementos: string[] }[] = [
  { pagina: 1, elementos: ["A-1", "A-2"] },
  { pagina: 2, elementos: ["A-3"] },
  { pagina: 3, elementos: [] },
];

const idsAnidados: string[][] = paginas.map((pagina: { elementos: string[] }): string[] => pagina.elementos);
console.log(idsAnidados);
console.log(idsAnidados.flat());

const todosLosIds: string[] = paginas.flatMap((pagina: { elementos: string[] }): string[] => pagina.elementos);
console.log(todosLosIds);

// flatMap también puede producir cero resultados para un elemento: filtrar y mapear en un solo paso.
const etiquetas: string[] = ["humo regresion", "", "api"].flatMap((texto: string): string[] =>
  texto === "" ? [] : texto.split(" "),
);
console.log(etiquetas);

// flat con profundidad: Infinity aplana todos los niveles.
const profundo: unknown[] = [1, [2, [3, [4]]]];
console.log(profundo.flat(), profundo.flat(Infinity));
```

```bash
[ [ 'A-1', 'A-2' ], [ 'A-3' ], [] ]
[ 'A-1', 'A-2', 'A-3' ]
[ 'A-1', 'A-2', 'A-3' ]
[ 'humo', 'regresion', 'api' ]
[ 1, 2, [ 3, [ 4 ] ] ] [ 1, 2, 3, 4 ]
```

#### Encadenamiento

Como `map`, `filter` y `flatMap` devuelven arreglos, puedes encadenarlos en un **pipeline** (flujo de procesamiento), donde cada paso hace una sola cosa:

```ts
// src/modulo-3/encadenamiento.ts
const textosDeCeldas: string[] = [" $ 59.99 ", "N/D", "$1,250.00", "", " $15.50"];

const totalCentavos: number = textosDeCeldas
  .map((texto: string): string => texto.trim())
  .filter((texto: string): boolean => texto.startsWith("$"))
  .map((texto: string): number => Math.round(Number(texto.replace(/[$,\s]/g, "")) * 100))
  .reduce((suma: number, centavos: number): number => suma + centavos, 0);

console.log(totalCentavos);
```

```bash
132549
```

Cada paso crea un arreglo intermedio nuevo. Para listas de cientos o miles de elementos, como tablas de la interfaz o páginas de una API, ese costo es insignificante, y la claridad lo vale.

---

### 3.4 Ciclos: `for`, `for...of` y `forEach`

```ts
// src/modulo-3/formas-de-ciclo.ts
const pasos: string[] = ["abrir", "llenar", "enviar"];

// 1. for clásico: tú controlas el índice.
for (let i: number = 0; i < pasos.length; i++) {
  console.log(`for:      ${i} ${pasos[i]}`);
}

// 2. for...of: visita cada elemento directamente.
for (const paso of pasos) {
  console.log(`for...of: ${paso}`);
}

// 3. entries() también da el índice, como una tupla [índice, elemento].
for (const [indice, paso] of pasos.entries()) {
  console.log(`entries:  ${indice} ${paso}`);
}

// 4. forEach: un método que llama a un callback por cada elemento.
pasos.forEach((paso: string, indice: number): void => {
  console.log(`forEach:  ${indice} ${paso}`);
});
```

```bash
for:      0 abrir
for:      1 llenar
for:      2 enviar
for...of: abrir
for...of: llenar
for...of: enviar
entries:  0 abrir
entries:  1 llenar
entries:  2 enviar
forEach:  0 abrir
forEach:  1 llenar
forEach:  2 enviar
```

#### Comparación

| | `for` clásico | `for...of` | `forEach` |
|---|---|---|---|
| **Legibilidad** | Baja: manejo del índice, riesgo de errores por uno (off-by-one) | Alta | Alta |
| **Puede detenerse antes** (`break`, `return`) | ✅ | ✅ | ❌ Siempre visita todos los elementos |
| **Funciona con `await`** | ✅ Espera en cada paso | ✅ Espera en cada paso | ❌ **No** espera |
| **Funciona con cualquier iterable** (`Set`, `Map`, strings) | Solo con índices | ✅ | Solo arreglos, `Set` y `Map` |
| **Velocidad pura** | La más rápida | Rápida | Rápida |

#### Rendimiento, medido

```ts
// src/modulo-3/rendimiento-de-ciclos.ts
const valores: number[] = Array.from({ length: 10_000_000 }, (_: unknown, i: number): number => i % 100);

function medir(etiqueta: string, sumar: () => number): void {
  sumar(); // Calentamiento: deja que V8 optimice la función antes de medir.
  const inicio: number = performance.now();
  const resultado: number = sumar();
  console.log(`${etiqueta.padEnd(12)} ${Math.round(performance.now() - inicio)} ms (suma ${resultado})`);
}

medir("for clásico", (): number => {
  let total: number = 0;
  for (let i: number = 0; i < valores.length; i++) total += valores[i] ?? 0;
  return total;
});

medir("for...of", (): number => {
  let total: number = 0;
  for (const valor of valores) total += valor;
  return total;
});

medir("forEach", (): number => {
  let total: number = 0;
  valores.forEach((valor: number): void => {
    total += valor;
  });
  return total;
});

medir("reduce", (): number => valores.reduce((total: number, valor: number): number => total + valor, 0));
```

```bash
for clásico  12 ms (suma 495000000)
for...of     103 ms (suma 495000000)
forEach      92 ms (suma 495000000)
reduce       87 ms (suma 495000000)
```

(Tus tiempos serán distintos, y cambian entre ejecuciones según la carga de la computadora; en varias mediciones, el `for` clásico tardó entre 10 y 15 ms y las otras formas entre 85 y 140 ms). `Array.from({ length: n }, callback)` crea un arreglo de `n` elementos llamando al callback para cada índice; `_` es un nombre convencional para un parámetro que no usas.

**Cómo leer estos números.** Con **10 millones** de elementos, el `for` clásico es varias veces más rápido. Por elemento, la diferencia es de unos cuantos **nanosegundos** (milmillonésimas de segundo). Una tabla de la interfaz con 200 filas, o una respuesta de API con 1,000 elementos, tarda microsegundos con cualquier forma. En código de pruebas, elige por **legibilidad y corrección**; reserva el `for` clásico para rutas críticas comprobadas, como procesar archivos muy grandes.

#### `forEach` no espera a `await`

Esta es la diferencia más importante para el código de automatización. `forEach` llama al callback e ignora lo que devuelva. Un callback `async` devuelve una promesa, así que `forEach` inicia todos los callbacks y sigue de inmediato, sin esperar a ninguno:

```ts
// src/modulo-3/foreach-await.ts
// Una promesa que se resuelve después de "ms" milisegundos (el Módulo 5 explica cómo funciona).
function esperar(ms: number): Promise<void> {
  return new Promise((resolver: () => void): void => {
    setTimeout(resolver, ms);
  });
}

async function llenarCampo(nombre: string, ms: number): Promise<string> {
  await esperar(ms);
  console.log(`  se llenó ${nombre}`);
  return nombre;
}

const campos: { nombre: string; ms: number }[] = [
  { nombre: "correo", ms: 30 },
  { nombre: "contraseña", ms: 10 },
];

console.log("forEach:");
campos.forEach(async (campo: { nombre: string; ms: number }): Promise<void> => {
  await llenarCampo(campo.nombre, campo.ms);
});
console.log("  forEach terminó (pero todavía no se llenó nada)");

await esperar(50); // Espera para que las salidas no se mezclen.

console.log("for...of:");
for (const campo of campos) {
  await llenarCampo(campo.nombre, campo.ms);
}
console.log("  for...of terminó (se llenaron todos los campos, en orden)");
```

```bash
forEach:
  forEach terminó (pero todavía no se llenó nada)
  se llenó contraseña
  se llenó correo
for...of:
  se llenó correo
  se llenó contraseña
  for...of terminó (se llenaron todos los campos, en orden)
```

Con `forEach`, el mensaje "terminó" aparece **antes** de que se llene cualquier campo, y los campos terminan en el orden equivocado (primero el más rápido). Con `for...of`, cada `await` realmente pausa el ciclo.

> **Caso de uso para SDET:** `elementos.forEach(async (elemento) => { await page.click(elemento) })` es un error clásico de Playwright. La prueba pasa al siguiente paso, o incluso termina, mientras los clics siguen pendientes. Playwright puede reportar un error por acciones después de que la prueba terminó, o las aserciones se ejecutan contra una página que todavía no cambió. Usa `for...of` cuando los pasos deban ocurrir en orden. El Módulo 5 muestra `Promise.all` para cuando sí pueden ejecutarse en paralelo de forma segura.

---

### 3.5 Colecciones avanzadas: `Set` y `Map`

#### `Set<T>`: valores únicos

**Concepto.** Un `Set` es una colección donde cada valor aparece **como máximo una vez**. Agregar un valor que ya está presente no hace nada.

```ts
// src/modulo-3/set-basico.ts
const paginasVisitadas: Set<string> = new Set<string>();
paginasVisitadas.add("/inicio");
paginasVisitadas.add("/carrito");
paginasVisitadas.add("/inicio"); // Ya está presente: se ignora.

console.log(paginasVisitadas.size);
console.log(paginasVisitadas.has("/carrito"));
console.log(paginasVisitadas.has("/admin"));

paginasVisitadas.delete("/carrito");
console.log([...paginasVisitadas]);

// Eliminar duplicados: arreglo -> Set -> arreglo. Conserva el orden de la primera aparición.
const etiquetas: string[] = ["humo", "api", "humo", "ui", "api"];
const etiquetasUnicas: string[] = [...new Set(etiquetas)];
console.log(etiquetasUnicas);
```

```bash
2
true
false
[ '/inicio' ]
[ 'humo', 'api', 'ui' ]
```

`Set<string>` usa la misma sintaxis genérica que `Array<string>`: el tipo entre `< >` es el tipo de los valores.

**Bajo el capó.** V8 implementa `Set` con una **tabla hash**: convierte cada valor en un número (un **hash**) que apunta casi directamente al lugar donde se guarda el valor. Por eso `has`, `add` y `delete` tardan más o menos lo mismo si el conjunto tiene 10 o 10 millones de valores: O(1) en promedio. `arreglo.includes` debe recorrer los elementos uno por uno: O(n). Un `Set` también recuerda el orden en que se insertaron los valores.

**Igualdad en un `Set`.** Un `Set` compara valores con el algoritmo **SameValueZero**: como `===`, excepto que `NaN` es igual a `NaN`. Los objetos se comparan por **referencia**, no por contenido:

```ts
// src/modulo-3/igualdad-en-set.ts
const numeros: Set<number> = new Set<number>([NaN, NaN, 0, -0]);
console.log(numeros.size);

const usuarios: Set<{ id: number }> = new Set<{ id: number }>();
usuarios.add({ id: 1 });
usuarios.add({ id: 1 }); // Un objeto distinto con el mismo contenido.
console.log(usuarios.size);
```

```bash
2
2
```

`NaN` se guarda una sola vez, y `0` y `-0` cuentan como el mismo valor, así que el primer conjunto tiene 2 elementos. Los dos objetos `{ id: 1 }` son objetos distintos en el heap, así que se guardan ambos. Para eliminar objetos duplicados, hazlo por una **clave**, como su `id` (Ejercicio 3).

#### `Map<K, V>`: colecciones de clave y valor

**Concepto.** Un `Map` guarda **pares**: una **clave** y su **valor**. Buscas un valor por su clave, como una palabra en un diccionario.

```ts
// src/modulo-3/map-basico.ts
const tiemposDeRespuesta: Map<string, number> = new Map<string, number>();
tiemposDeRespuesta.set("/api/usuarios", 120);
tiemposDeRespuesta.set("/api/pedidos", 340);
tiemposDeRespuesta.set("/api/usuarios", 95); // Misma clave: el valor se reemplaza.

console.log(tiemposDeRespuesta.get("/api/usuarios"));
console.log(tiemposDeRespuesta.get("/api/inexistente"));
console.log(tiemposDeRespuesta.has("/api/pedidos"));
console.log(tiemposDeRespuesta.size);

for (const [endpoint, ms] of tiemposDeRespuesta) {
  console.log(`${endpoint}: ${ms} ms`);
}

// Construir un Map a partir de un arreglo de tuplas [clave, valor].
const nombresDeEstado: Map<number, string> = new Map<number, string>([
  [200, "OK"],
  [404, "No encontrado"],
]);
console.log(nombresDeEstado.get(404));
```

```bash
95
undefined
true
2
/api/usuarios: 95 ms
/api/pedidos: 340 ms
No encontrado
```

`Map<string, number>` significa "las claves son strings y los valores son números". `get` devuelve `number | undefined`, porque la clave puede no existir.

#### `Map` frente a objetos planos

Los objetos planos (`{ [clave: string]: number }`) también pueden guardar pares de clave y valor, como hiciste con `reduce`. Son perfectos para formas fijas que conoces de antemano, como `{ nombre, edad }`. Para **colecciones dinámicas**, donde las claves se agregan y se eliminan mientras el programa se ejecuta, `Map` es más seguro y más claro:

```ts
// src/modulo-3/map-vs-objeto.ts
// 1. Las claves de un objeto siempre son strings: el número 1 y el string "1" chocan.
const almacenObjeto: { [clave: string]: string } = {};
almacenObjeto[1] = "clave numérica";
almacenObjeto["1"] = "clave de texto";
console.log(Object.keys(almacenObjeto));

const almacenMap: Map<number | string, string> = new Map<number | string, string>();
almacenMap.set(1, "clave numérica");
almacenMap.set("1", "clave de texto");
console.log(almacenMap.size);

// 2. Los objetos reordenan las claves que parecen enteros; un Map conserva el orden de inserción.
console.log(Object.keys({ b: 1, 20: 1, a: 1, 3: 1 }));
console.log([...new Map<string, number>([["b", 1], ["20", 1], ["a", 1], ["3", 1]]).keys()]);

// 3. Los objetos heredan propiedades: "toString" parece existir en un objeto vacío.
const objetoVacio: { [clave: string]: unknown } = {};
console.log("toString" in objetoVacio);
console.log(new Map<string, unknown>().has("toString"));

// 4. Los objetos pueden ser claves de un Map (se comparan por referencia).
const pagina: { url: string } = { url: "/pago" };
const visitas: Map<{ url: string }, number> = new Map<{ url: string }, number>([[pagina, 3]]);
console.log(visitas.get(pagina));
```

```bash
[ '1' ]
2
[ '3', '20', 'b', 'a' ]
[ 'b', '20', 'a', '3' ]
true
false
3
```

| Necesidad | Objeto plano | `Map` |
|---|---|---|
| Tipos de clave | Solo strings (y symbols) | Cualquier valor, incluidos números y objetos |
| Orden de las claves | Primero las que parecen enteros, ordenadas; después, orden de inserción | Siempre orden de inserción |
| Tamaño | `Object.keys(obj).length` (O(n)) | `map.size` (O(1)) |
| Propiedades heredadas | Sí: `toString`, `constructor`… | No |
| Muchas altas y bajas | Más lento: V8 puede cambiar el objeto a un "modo diccionario" lento | Diseñado para eso |
| Convertir a JSON | Directo: `JSON.stringify(obj)` | Necesita una conversión previa |
| Forma fija y conocida (`{ nombre, edad }`) | ✅ La mejor opción | ❌ |

**Bajo el capó.** V8 optimiza los objetos planos con **clases ocultas** (hidden classes, también llamadas **shapes**): los objetos creados con las mismas propiedades en el mismo orden comparten una descripción de su estructura, lo que vuelve muy rápido el acceso a las propiedades. Agregar y borrar claves arbitrarias al ejecutar rompe esa optimización. `Map` es una tabla hash diseñada justamente para esa carga de trabajo.

> **Caso de uso para SDET:** usa un `Map` para contar códigos de estado por endpoint, guardar en caché tokens de API por usuario o indexar registros por ID para unir dos conjuntos de datos (Ejercicio 10). Usa objetos planos para datos estructurados con propiedades conocidas, como un usuario de prueba o un payload de API que vas a enviar como JSON.

---

### Ejercicios del Módulo 3

Diez ejercicios. Cada solución incluye revisiones con `assert`: una solución correcta se ejecuta sin errores e imprime un mensaje de confirmación.

#### Ejercicio 1: convertir una tabla extraída en filas tipadas

Una prueba lee una tabla de productos con Playwright. El resultado llega como un arreglo de filas, cada una un arreglo con los textos de sus celdas. La primera fila es el encabezado, y algunas celdas tienen espacios de más:

```ts
// src/modulo-3/ejercicio-1-datos.ts
export const filasExtraidas: string[][] = [
  ["SKU", "Producto", "Precio", "Existencias"],
  [" SKU-001 ", "Mouse inalámbrico", "$ 25.00", "12"],
  ["SKU-002", " Teclado mecánico ", "$ 89.90", "0"],
  ["SKU-003", "Hub USB-C", "$ 1,045.50", " 7 "],
];
```

Escribe `procesarProductos(filas: string[][]): Producto[]`, donde `type Producto = { sku: string; nombre: string; precioCentavos: number; enExistencia: boolean }`. Omite la fila de encabezado, recorta los espacios de cada celda, convierte el precio a centavos y pon `enExistencia` en `true` cuando las existencias sean mayores que 0. No mutes la entrada.

**Resultados esperados:**

| Revisión | Esperado |
|---|---|
| Número de productos | `3` |
| Primer producto | `{ sku: "SKU-001", nombre: "Mouse inalámbrico", precioCentavos: 2500, enExistencia: true }` |
| `enExistencia` del segundo producto | `false` |
| `precioCentavos` del tercer producto | `104550` |
| `filasExtraidas.length` después de procesar | Sigue en `4` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-3/ejercicio-1.ts
import assert from "node:assert/strict";
import { filasExtraidas } from "./ejercicio-1-datos.ts";

type Producto = { sku: string; nombre: string; precioCentavos: number; enExistencia: boolean };

function aCentavos(texto: string): number {
  return Math.round(Number(texto.replace(/[$,\s]/g, "")) * 100);
}

function procesarProductos(filas: string[][]): Producto[] {
  return filas
    .slice(1) // Omite el encabezado sin mutar la entrada (shift sí la mutaría).
    .map((celdas: string[]): string[] => celdas.map((celda: string): string => celda.trim()))
    .map((celdas: string[]): Producto => ({
      sku: celdas[0] ?? "",
      nombre: celdas[1] ?? "",
      precioCentavos: aCentavos(celdas[2] ?? "0"),
      enExistencia: Number(celdas[3] ?? "0") > 0,
    }));
}

const productos: Producto[] = procesarProductos(filasExtraidas);

assert.equal(productos.length, 3);
assert.deepEqual(productos[0], {
  sku: "SKU-001",
  nombre: "Mouse inalámbrico",
  precioCentavos: 2500,
  enExistencia: true,
});
assert.equal(productos[1]?.enExistencia, false);
assert.equal(productos[2]?.precioCentavos, 104550);
assert.equal(filasExtraidas.length, 4, "La entrada no debe mutarse");
console.log("Tabla convertida en productos tipados");
```

`productos[1]?.enExistencia` usa encadenamiento opcional (optional chaining): si el elemento no existiera, la expresión sería `undefined` y la aserción fallaría con un mensaje claro en lugar de un `TypeError`.

</details>

#### Ejercicio 2: verificar que una columna está ordenada, sin mutarla

Escribe `estaOrdenado(valores: number[], direccion: "asc" | "desc"): boolean`, que devuelve `true` si `valores` ya está en el orden pedido. Reglas:

- No debe modificar `valores`.
- Se permiten valores iguales consecutivos (`[1, 2, 2, 3]` es ascendente).
- Los arreglos vacíos y los de un solo elemento cuentan como ordenados.

Después escribe `estaOrdenadoPorTexto(valores: string[]): boolean`, que revisa el orden ascendente como un usuario lee una lista: ignorando mayúsculas y acentos, y comparando como números los números dentro del texto (`"Elemento 2"` antes que `"Elemento 10"`).

**Resultados esperados:**

| Llamada | Resultado |
|---|---|
| `estaOrdenado([5, 10, 10, 99], "asc")` | `true` |
| `estaOrdenado([5, 100, 9], "asc")` | `false` |
| `estaOrdenado([300, 20, 1], "desc")` | `true` |
| `estaOrdenado([], "asc")` | `true` |
| `estaOrdenadoPorTexto(["árbol", "Banana", "cereza"])` | `true` |
| `estaOrdenadoPorTexto(["Elemento 2", "Elemento 10"])` | `true` |
| `estaOrdenadoPorTexto(["Elemento 10", "Elemento 2"])` | `false` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-3/ejercicio-2.ts
import assert from "node:assert/strict";

function estaOrdenado(valores: number[], direccion: "asc" | "desc"): boolean {
  // Compara cada elemento con el anterior: O(n), sin copias y sin ninguna posibilidad de mutar.
  return valores.every((valor: number, indice: number): boolean => {
    if (indice === 0) return true;
    const anterior: number = valores[indice - 1] ?? valor;
    return direccion === "asc" ? anterior <= valor : anterior >= valor;
  });
}

const comparador: Intl.Collator = new Intl.Collator("es", { sensitivity: "base", numeric: true });

function estaOrdenadoPorTexto(valores: string[]): boolean {
  return valores.every((valor: string, indice: number): boolean => {
    if (indice === 0) return true;
    return comparador.compare(valores[indice - 1] ?? valor, valor) <= 0;
  });
}

const precios: number[] = [5, 100, 9];
assert.equal(estaOrdenado([5, 10, 10, 99], "asc"), true);
assert.equal(estaOrdenado(precios, "asc"), false);
assert.deepEqual(precios, [5, 100, 9], "La entrada no debe mutarse");
assert.equal(estaOrdenado([300, 20, 1], "desc"), true);
assert.equal(estaOrdenado([], "asc"), true);
assert.equal(estaOrdenadoPorTexto(["árbol", "Banana", "cereza"]), true);
assert.equal(estaOrdenadoPorTexto(["Elemento 2", "Elemento 10"]), true);
assert.equal(estaOrdenadoPorTexto(["Elemento 10", "Elemento 2"]), false);
console.log("Orden verificado sin mutación");
```

- Comparar cada elemento con su vecino es más rápido (O(n)) que ordenar una copia y comparar (O(n log n)), y no puede mutar nada.
- `Intl.Collator` es el objeto reutilizable que está detrás de `localeCompare`. `sensitivity: "base"` ignora mayúsculas y acentos; `numeric: true` compara las secuencias de dígitos como números. Crearlo una vez y reutilizarlo es más rápido que llamar a `localeCompare` con opciones para cada par.

</details>

#### Ejercicio 3: eliminar duplicados

Escribe dos funciones:

1. `correosUnicos(correos: string[]): string[]`: elimina duplicados **ignorando mayúsculas y espacios alrededor**, conserva la primera aparición y devuelve los correos recortados y en minúsculas.
2. `unicosPorId(usuarios: Usuario[]): Usuario[]`, con `type Usuario = { id: number; nombre: string }`: elimina los usuarios cuyo `id` ya apareció, y conserva el **primero**.

**Resultados esperados:**

| Llamada | Resultado |
|---|---|
| `correosUnicos(["Ana@Example.com", " ana@example.com", "luis@example.com"])` | `["ana@example.com", "luis@example.com"]` |
| `correosUnicos([])` | `[]` |
| `unicosPorId([{ id: 1, nombre: "Ana" }, { id: 2, nombre: "Luis" }, { id: 1, nombre: "Ana (copia)" }])` | `[{ id: 1, nombre: "Ana" }, { id: 2, nombre: "Luis" }]` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-3/ejercicio-3.ts
import assert from "node:assert/strict";

type Usuario = { id: number; nombre: string };

function correosUnicos(correos: string[]): string[] {
  const normalizados: string[] = correos.map((correo: string): string => correo.trim().toLowerCase());
  return [...new Set(normalizados)];
}

function unicosPorId(usuarios: Usuario[]): Usuario[] {
  const idsVistos: Set<number> = new Set<number>();
  return usuarios.filter((usuario: Usuario): boolean => {
    if (idsVistos.has(usuario.id)) return false;
    idsVistos.add(usuario.id);
    return true;
  });
}

assert.deepEqual(correosUnicos(["Ana@Example.com", " ana@example.com", "luis@example.com"]), [
  "ana@example.com",
  "luis@example.com",
]);
assert.deepEqual(correosUnicos([]), []);
assert.deepEqual(
  unicosPorId([
    { id: 1, nombre: "Ana" },
    { id: 2, nombre: "Luis" },
    { id: 1, nombre: "Ana (copia)" },
  ]),
  [
    { id: 1, nombre: "Ana" },
    { id: 2, nombre: "Luis" },
  ],
);
console.log("Duplicados eliminados");
```

`unicosPorId` usa un `Set` de IDs como registro de "ya vistos". Revisar con `idsVistos.has` es O(1), así que toda la función es O(n). Usar `usuarios.findIndex` dentro de `filter` también funcionaría, pero sería O(n²).

</details>

#### Ejercicio 4: encontrar los duplicados

Escribe `encontrarDuplicados(valores: string[]): Map<string, number>`, que devuelve un `Map` solo con los valores que aparecen **más de una vez** y cuántas veces aparece cada uno. Las claves deben seguir el orden de la primera aparición.

**Resultados esperados:**

| Entrada | Resultado (como pares `[clave, conteo]`) |
|---|---|
| `["A-1", "A-2", "A-1", "A-3", "A-2", "A-1"]` | `[["A-1", 3], ["A-2", 2]]` |
| `["x", "y"]` | `[]` |
| `[]` | `[]` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-3/ejercicio-4.ts
import assert from "node:assert/strict";

function encontrarDuplicados(valores: string[]): Map<string, number> {
  const conteos: Map<string, number> = new Map<string, number>();
  for (const valor of valores) {
    conteos.set(valor, (conteos.get(valor) ?? 0) + 1);
  }

  const duplicados: Map<string, number> = new Map<string, number>();
  for (const [valor, conteo] of conteos) {
    if (conteo > 1) duplicados.set(valor, conteo);
  }
  return duplicados;
}

assert.deepEqual([...encontrarDuplicados(["A-1", "A-2", "A-1", "A-3", "A-2", "A-1"])], [
  ["A-1", 3],
  ["A-2", 2],
]);
assert.deepEqual([...encontrarDuplicados(["x", "y"])], []);
assert.deepEqual([...encontrarDuplicados([])], []);
console.log("Duplicados encontrados con sus conteos");
```

`[...map]` convierte un `Map` en un arreglo de tuplas `[clave, valor]`, que es fácil de comparar con `deepEqual` y de imprimir en un reporte de pruebas.

> **Caso de uso para SDET:** "Todos los IDs de pedido del archivo exportado deben ser únicos". Cuando esta aserción falla, un mensaje como `IDs duplicados: A-1 (3 veces), A-2 (2 veces)` ahorra mucha depuración comparado con un simple `expected true, got false`.

</details>

#### Ejercicio 5: agrupar resultados de pruebas por estado con `reduce`

Dada una lista de resultados de pruebas, escribe `agruparPorEstado(resultados: ResultadoDePrueba[])` usando `reduce`, donde `type ResultadoDePrueba = { titulo: string; estado: "aprobada" | "fallida" | "omitida"; duracionMs: number }`. Devuelve un objeto con una clave para **cada** estado (aunque su lista esté vacía), y cada una contiene los títulos de sus pruebas.

Después escribe `lineaDeResumen(resultados: ResultadoDePrueba[]): string`, que devuelve una línea como `"5 pruebas: aprobadas 3, fallidas 1, omitidas 1, en 7.5 s"`.

**Resultados esperados** con los datos de la solución:

| Revisión | Esperado |
|---|---|
| `agruparPorEstado(resultados).fallida` | `["pago"]` |
| `agruparPorEstado(resultados).aprobada` | `["inicio-sesion", "busqueda", "cierre-sesion"]` |
| `agruparPorEstado([]).omitida` | `[]` |
| `lineaDeResumen(resultados)` | `"5 pruebas: aprobadas 3, fallidas 1, omitidas 1, en 7.5 s"` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-3/ejercicio-5.ts
import assert from "node:assert/strict";

type Estado = "aprobada" | "fallida" | "omitida";
type ResultadoDePrueba = { titulo: string; estado: Estado; duracionMs: number };
type Grupos = { aprobada: string[]; fallida: string[]; omitida: string[] };

const resultados: ResultadoDePrueba[] = [
  { titulo: "inicio-sesion", estado: "aprobada", duracionMs: 1200 },
  { titulo: "busqueda", estado: "aprobada", duracionMs: 900 },
  { titulo: "pago", estado: "fallida", duracionMs: 4300 },
  { titulo: "perfil", estado: "omitida", duracionMs: 0 },
  { titulo: "cierre-sesion", estado: "aprobada", duracionMs: 1100 },
];

function agruparPorEstado(lista: ResultadoDePrueba[]): Grupos {
  // Un valor inicial nuevo en cada llamada: las tres claves siempre existen.
  const inicial: Grupos = { aprobada: [], fallida: [], omitida: [] };
  return lista.reduce((grupos: Grupos, resultado: ResultadoDePrueba): Grupos => {
    grupos[resultado.estado].push(resultado.titulo);
    return grupos;
  }, inicial);
}

function lineaDeResumen(lista: ResultadoDePrueba[]): string {
  const grupos: Grupos = agruparPorEstado(lista);
  const totalMs: number = lista.reduce((suma: number, resultado: ResultadoDePrueba): number => suma + resultado.duracionMs, 0);
  return (
    `${lista.length} pruebas: aprobadas ${grupos.aprobada.length}, fallidas ${grupos.fallida.length}, ` +
    `omitidas ${grupos.omitida.length}, en ${(totalMs / 1000).toFixed(1)} s`
  );
}

assert.deepEqual(agruparPorEstado(resultados).fallida, ["pago"]);
assert.deepEqual(agruparPorEstado(resultados).aprobada, ["inicio-sesion", "busqueda", "cierre-sesion"]);
assert.deepEqual(agruparPorEstado([]).omitida, []);
assert.equal(lineaDeResumen(resultados), "5 pruebas: aprobadas 3, fallidas 1, omitidas 1, en 7.5 s");
console.log(lineaDeResumen(resultados));
```

```bash
5 pruebas: aprobadas 3, fallidas 1, omitidas 1, en 7.5 s
```

`grupos[resultado.estado]` funciona sin una firma de índice porque `resultado.estado` solo puede ser `"aprobada"`, `"fallida"` u `"omitida"`, exactamente las claves de `Grupos`. TypeScript lo verifica.

</details>

#### Ejercicio 6: estadísticas de precios en una tupla etiquetada

Escribe `estadisticasDePrecios(preciosCentavos: number[]): readonly [minimo: number, maximo: number, promedio: number]`, que calcula el mínimo, el máximo y el promedio (redondeado al centavo más cercano) **en una sola pasada de `reduce`**. Para un arreglo vacío, lanza un `Error` con el mensaje `"No se pueden calcular estadísticas de una lista vacía"`.

**Resultados esperados:**

| Entrada | Resultado |
|---|---|
| `[2500, 8990, 104550]` | `[2500, 104550, 38680]` |
| `[999]` | `[999, 999, 999]` |
| `[]` | Error |

<details>
<summary>Solución</summary>

```ts
// src/modulo-3/ejercicio-6.ts
import assert from "node:assert/strict";

type Estadisticas = readonly [minimo: number, maximo: number, promedio: number];
type Acumulador = { minimo: number; maximo: number; suma: number };

function estadisticasDePrecios(preciosCentavos: number[]): Estadisticas {
  if (preciosCentavos.length === 0) {
    throw new Error("No se pueden calcular estadísticas de una lista vacía");
  }

  const inicial: Acumulador = { minimo: Infinity, maximo: -Infinity, suma: 0 };
  const totales: Acumulador = preciosCentavos.reduce(
    (acc: Acumulador, precio: number): Acumulador => ({
      minimo: Math.min(acc.minimo, precio),
      maximo: Math.max(acc.maximo, precio),
      suma: acc.suma + precio,
    }),
    inicial,
  );

  return [totales.minimo, totales.maximo, Math.round(totales.suma / preciosCentavos.length)];
}

assert.deepEqual(estadisticasDePrecios([2500, 8990, 104550]), [2500, 104550, 38680]);
assert.deepEqual(estadisticasDePrecios([999]), [999, 999, 999]);
assert.throws(() => estadisticasDePrecios([]), {
  message: "No se pueden calcular estadísticas de una lista vacía",
});

const [minimo, maximo, promedio] = estadisticasDePrecios([2500, 8990, 104550]);
console.log(`mínimo ${minimo}, máximo ${maximo}, promedio ${promedio}`);
```

```bash
mínimo 2500, máximo 104550, promedio 38680
```

- `Infinity` y `-Infinity` son los valores iniciales correctos: cualquier precio real es menor que `Infinity` y mayor que `-Infinity`.
- El callback devuelve un objeto acumulador **nuevo** cada vez en lugar de mutarlo. Ambos estilos son válidos dentro de `reduce`; este hace que cada paso sea fácil de razonar.
- `Math.min(...precios)` también funcionaría, pero propagar un arreglo muy grande como argumentos de una función puede exceder el límite de argumentos del motor. `reduce` no tiene ese límite.

</details>

#### Ejercicio 7: validar un payload de API con `some`, `every` y `find`

Escribe `validarUsuarios(usuarios: UsuarioApi[]): string[]`, con `type UsuarioApi = { id: number; correo: string; rol: string; activo: boolean }`. Devuelve una lista de **problemas** (una lista vacía significa que el payload es válido):

1. Si la lista está vacía: `"No se devolvieron usuarios"` (y ninguna otra revisión).
2. Si no todos los usuarios tienen un correo que contenga `@`: `"Correo inválido para el usuario <id>"`, usando el **primer** usuario inválido.
3. Si no hay ningún usuario con rol `"admin"`: `"No hay usuario admin"`.
4. Si algún usuario está inactivo: `"Usuarios inactivos: <ids separados por comas>"`.

**Resultados esperados:**

| Payload | Resultado |
|---|---|
| `[]` | `["No se devolvieron usuarios"]` |
| 2 usuarios válidos y activos, uno de ellos admin | `[]` |
| El usuario 7 tiene el correo `"correo-malo"`, no hay admin, los usuarios 7 y 9 están inactivos | `["Correo inválido para el usuario 7", "No hay usuario admin", "Usuarios inactivos: 7, 9"]` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-3/ejercicio-7.ts
import assert from "node:assert/strict";

type UsuarioApi = { id: number; correo: string; rol: string; activo: boolean };

function validarUsuarios(usuarios: UsuarioApi[]): string[] {
  if (usuarios.length === 0) return ["No se devolvieron usuarios"];

  const problemas: string[] = [];
  const tieneCorreoValido = (usuario: UsuarioApi): boolean => usuario.correo.includes("@");

  if (!usuarios.every(tieneCorreoValido)) {
    const primerInvalido: UsuarioApi | undefined = usuarios.find(
      (usuario: UsuarioApi): boolean => !tieneCorreoValido(usuario),
    );
    problemas.push(`Correo inválido para el usuario ${primerInvalido?.id}`);
  }

  if (!usuarios.some((usuario: UsuarioApi): boolean => usuario.rol === "admin")) {
    problemas.push("No hay usuario admin");
  }

  const idsInactivos: number[] = usuarios
    .filter((usuario: UsuarioApi): boolean => !usuario.activo)
    .map((usuario: UsuarioApi): number => usuario.id);
  if (idsInactivos.length > 0) {
    problemas.push(`Usuarios inactivos: ${idsInactivos.join(", ")}`);
  }

  return problemas;
}

assert.deepEqual(validarUsuarios([]), ["No se devolvieron usuarios"]);
assert.deepEqual(
  validarUsuarios([
    { id: 1, correo: "ana@example.com", rol: "admin", activo: true },
    { id: 2, correo: "luis@example.com", rol: "lector", activo: true },
  ]),
  [],
);
assert.deepEqual(
  validarUsuarios([
    { id: 7, correo: "correo-malo", rol: "lector", activo: false },
    { id: 8, correo: "eva@example.com", rol: "editor", activo: true },
    { id: 9, correo: "max@example.com", rol: "lector", activo: false },
  ]),
  ["Correo inválido para el usuario 7", "No hay usuario admin", "Usuarios inactivos: 7, 9"],
);
console.log("La validación del payload reporta todos los problemas");
```

Juntar **todos** los problemas, en lugar de fallar en el primero, es un patrón llamado **aserciones suaves (soft assertions)**: una sola ejecución de la prueba te dice todo lo que está mal en el payload. Playwright lo soporta directamente con `expect.soft`.

</details>

#### Ejercicio 8: aplanar una API paginada

Una API devuelve pedidos en páginas. Escribe `recolectarIdsDePedidos(paginas: Pagina[]): string[]` con `flatMap`, donde `type Pagina = { pagina: number; pedidos: { id: string; estado: string }[] }`. Devuelve los IDs de todos los pedidos de todas las páginas, **excepto** los cancelados (`estado === "cancelado"`), ordenados de forma ascendente con `toSorted` y `localeCompare` con `numeric: true`. Escribe también `tieneHuecos(paginas: Pagina[]): boolean`, que devuelve `true` si los números de página no son exactamente `1, 2, 3…` en orden.

**Resultados esperados** con los datos de la solución:

| Revisión | Esperado |
|---|---|
| `recolectarIdsDePedidos(paginas)` | `["A-2", "A-3", "A-10", "A-11"]` |
| `tieneHuecos(paginas)` | `false` |
| `tieneHuecos` con las páginas `1, 3` | `true` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-3/ejercicio-8.ts
import assert from "node:assert/strict";

type Pedido = { id: string; estado: string };
type Pagina = { pagina: number; pedidos: Pedido[] };

const paginas: Pagina[] = [
  {
    pagina: 1,
    pedidos: [
      { id: "A-10", estado: "pagado" },
      { id: "A-2", estado: "cancelado" },
    ],
  },
  { pagina: 2, pedidos: [{ id: "A-3", estado: "pagado" }] },
  {
    pagina: 3,
    pedidos: [
      { id: "A-11", estado: "enviado" },
      { id: "A-2", estado: "pagado" },
    ],
  },
];

function recolectarIdsDePedidos(lista: Pagina[]): string[] {
  return lista
    .flatMap((pagina: Pagina): Pedido[] => pagina.pedidos)
    .filter((pedido: Pedido): boolean => pedido.estado !== "cancelado")
    .map((pedido: Pedido): string => pedido.id)
    .toSorted((a: string, b: string): number => a.localeCompare(b, undefined, { numeric: true }));
}

function tieneHuecos(lista: Pagina[]): boolean {
  return lista.some((pagina: Pagina, indice: number): boolean => pagina.pagina !== indice + 1);
}

assert.deepEqual(recolectarIdsDePedidos(paginas), ["A-2", "A-3", "A-10", "A-11"]);
assert.equal(tieneHuecos(paginas), false);
assert.equal(
  tieneHuecos([
    { pagina: 1, pedidos: [] },
    { pagina: 3, pedidos: [] },
  ]),
  true,
);
console.log("Pedidos paginados recolectados");
```

`A-2` aparece dos veces en los datos: cancelado en la página 1 y pagado en la página 3. Solo el pagado pasa el filtro, así que aparece una sola vez en el resultado.

</details>

#### Ejercicio 9: corregir el error de `forEach` con `await`

Esta función debería enviar formularios uno tras otro y devolver los códigos de confirmación **en orden**. En cambio, devuelve un arreglo vacío. Corrígela sin cambiar `enviarFormulario`.

```ts
// src/modulo-3/ejercicio-9-error.ts
function esperar(ms: number): Promise<void> {
  return new Promise((resolver: () => void): void => {
    setTimeout(resolver, ms);
  });
}

async function enviarFormulario(idFormulario: string, ms: number): Promise<string> {
  await esperar(ms);
  return `CONF-${idFormulario}`;
}

async function enviarTodos(formularios: { id: string; ms: number }[]): Promise<string[]> {
  const codigos: string[] = [];
  formularios.forEach(async (formulario: { id: string; ms: number }): Promise<void> => {
    codigos.push(await enviarFormulario(formulario.id, formulario.ms));
  });
  return codigos;
}

const codigos: string[] = await enviarTodos([
  { id: "A", ms: 30 },
  { id: "B", ms: 10 },
  { id: "C", ms: 20 },
]);
console.log(codigos);
```

**Resultados esperados:**

| Versión | Salida |
|---|---|
| Con el error | `[]` |
| Corregida | `[ 'CONF-A', 'CONF-B', 'CONF-C' ]` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-3/ejercicio-9.ts
import assert from "node:assert/strict";

function esperar(ms: number): Promise<void> {
  return new Promise((resolver: () => void): void => {
    setTimeout(resolver, ms);
  });
}

async function enviarFormulario(idFormulario: string, ms: number): Promise<string> {
  await esperar(ms);
  return `CONF-${idFormulario}`;
}

async function enviarTodos(formularios: { id: string; ms: number }[]): Promise<string[]> {
  const codigos: string[] = [];
  // for...of realmente espera en cada await, así que los formularios se envían uno tras otro, en orden.
  for (const formulario of formularios) {
    codigos.push(await enviarFormulario(formulario.id, formulario.ms));
  }
  return codigos;
}

const codigos: string[] = await enviarTodos([
  { id: "A", ms: 30 },
  { id: "B", ms: 10 },
  { id: "C", ms: 20 },
]);
assert.deepEqual(codigos, ["CONF-A", "CONF-B", "CONF-C"]);
console.log(codigos);
```

```bash
[ 'CONF-A', 'CONF-B', 'CONF-C' ]
```

Por qué la versión con el error devolvía `[]`: `forEach` inició los tres callbacks y regresó de inmediato, así que `return codigos` se ejecutó mientras cada `enviarFormulario` seguía esperando. Aunque esperaras más tiempo, la versión con el error llenaría el arreglo en el orden en que los formularios **terminaron** (`B`, `C`, `A`), no en el orden en que se enviaron.

</details>

#### Ejercicio 10: unir dos conjuntos de datos con un `Map`

Una prueba de reportes recibe pedidos de una API y clientes de otra. Escribe `enriquecerPedidos(pedidos: Pedido[], clientes: Cliente[])`, que devuelve `{ filas: PedidoEnriquecido[]; idsDeClientesFaltantes: number[] }`:

- `type Pedido = { id: string; idCliente: number; totalCentavos: number }`
- `type Cliente = { id: number; nombre: string; pais: string }`
- `type PedidoEnriquecido = { idPedido: string; nombreCliente: string; pais: string; totalCentavos: number }`

Construye **una sola vez** un `Map` del ID del cliente al cliente, y luego busca el cliente de cada pedido en O(1). Los pedidos cuyo cliente no existe no deben aparecer en `filas`; sus IDs de cliente van en `idsDeClientesFaltantes` (sin duplicados). Por último, calcula el total en centavos por país con un `Map<string, number>`.

**Resultados esperados** con los datos de la solución:

| Revisión | Esperado |
|---|---|
| `filas.length` | `3` |
| `filas[0]` | `{ idPedido: "A-1", nombreCliente: "Ana Ruiz", pais: "MX", totalCentavos: 5999 }` |
| `idsDeClientesFaltantes` | `[99]` |
| Totales por país | `[["MX", 7549], ["ES", 125000]]` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-3/ejercicio-10.ts
import assert from "node:assert/strict";

type Pedido = { id: string; idCliente: number; totalCentavos: number };
type Cliente = { id: number; nombre: string; pais: string };
type PedidoEnriquecido = { idPedido: string; nombreCliente: string; pais: string; totalCentavos: number };

const pedidos: Pedido[] = [
  { id: "A-1", idCliente: 1, totalCentavos: 5999 },
  { id: "A-2", idCliente: 2, totalCentavos: 125000 },
  { id: "A-3", idCliente: 99, totalCentavos: 800 },
  { id: "A-4", idCliente: 1, totalCentavos: 1550 },
  { id: "A-5", idCliente: 99, totalCentavos: 300 },
];

const clientes: Cliente[] = [
  { id: 1, nombre: "Ana Ruiz", pais: "MX" },
  { id: 2, nombre: "Luis Gómez", pais: "ES" },
];

function enriquecerPedidos(
  listaDePedidos: Pedido[],
  listaDeClientes: Cliente[],
): { filas: PedidoEnriquecido[]; idsDeClientesFaltantes: number[] } {
  // Indexa los clientes una sola vez: O(m). Cada búsqueda posterior es O(1).
  const clientesPorId: Map<number, Cliente> = new Map<number, Cliente>(
    listaDeClientes.map((cliente: Cliente): [number, Cliente] => [cliente.id, cliente]),
  );

  const filas: PedidoEnriquecido[] = [];
  const faltantes: Set<number> = new Set<number>();

  for (const pedido of listaDePedidos) {
    const cliente: Cliente | undefined = clientesPorId.get(pedido.idCliente);
    if (cliente === undefined) {
      faltantes.add(pedido.idCliente);
      continue;
    }
    filas.push({
      idPedido: pedido.id,
      nombreCliente: cliente.nombre,
      pais: cliente.pais,
      totalCentavos: pedido.totalCentavos,
    });
  }

  return { filas, idsDeClientesFaltantes: [...faltantes] };
}

function totalesPorPais(filas: PedidoEnriquecido[]): Map<string, number> {
  const totales: Map<string, number> = new Map<string, number>();
  for (const fila of filas) {
    totales.set(fila.pais, (totales.get(fila.pais) ?? 0) + fila.totalCentavos);
  }
  return totales;
}

const { filas, idsDeClientesFaltantes } = enriquecerPedidos(pedidos, clientes);

assert.equal(filas.length, 3);
assert.deepEqual(filas[0], { idPedido: "A-1", nombreCliente: "Ana Ruiz", pais: "MX", totalCentavos: 5999 });
assert.deepEqual(idsDeClientesFaltantes, [99]);
assert.deepEqual([...totalesPorPais(filas)], [
  ["MX", 7549],
  ["ES", 125000],
]);
console.log(`Se unieron ${filas.length} pedidos; clientes faltantes: ${idsDeClientesFaltantes.join(", ")}`);
```

```bash
Se unieron 3 pedidos; clientes faltantes: 99
```

- `(cliente: Cliente): [number, Cliente] => [cliente.id, cliente]` devuelve una **tupla**: exactamente el par `[clave, valor]` que espera el constructor de `Map`.
- El `Map` hace que la unión sea O(n + m). Buscar en el arreglo de clientes con `find` para cada pedido sería O(n × m): con 10,000 pedidos y 10,000 clientes, son 100 millones de comparaciones en lugar de 20,000.
- Usar un `Set` para `faltantes` elimina automáticamente el `99` duplicado.

</details>

---

## Módulo 4: Modelado de datos, funciones avanzadas y POO en TypeScript

La automatización de pruebas es modelado. Un usuario, un pedido, una respuesta de API, una página de la aplicación: cada uno se convierte en una forma dentro de tu código. Este módulo te enseña a describir esas formas con precisión, a escribir funciones flexibles sin que sean permisivas y a construir clases, la base del **Page Object Model** (POM), la arquitectura estándar de las suites profesionales de Playwright.

> **Cómo ejecutar los ejemplos de este módulo:** crea una carpeta `src/modulo-4/` en tu proyecto `ts-sdet-lab` y ejecuta cada archivo con `npx tsx src/modulo-4/<archivo>.ts`. Usa **tsx**, no `node`: varios ejemplos usan propiedades de parámetro (parameter properties), que Node.js nativo rechaza (`ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX: TypeScript parameter property is not supported in strip-only mode`).

### 4.1 Objetos en memoria

#### Formas de objetos, propiedades opcionales y firmas de índice

**Concepto.** Un objeto agrupa valores con nombre, llamados **propiedades**. Su **tipo** describe su forma: qué propiedades existen y qué tipo tiene cada una.

```ts
// src/modulo-4/formas-de-objetos.ts
// Una propiedad marcada con ? es opcional: puede faltar.
const usuario: { nombre: string; correo: string; apodo?: string } = {
  nombre: "Ana",
  correo: "ana@example.com",
};

// La notación de punto lee una propiedad con un nombre fijo.
console.log(usuario.nombre);

// Una propiedad opcional puede ser undefined, así que TypeScript te obliga a manejar ese caso.
console.log(usuario.apodo ?? "(sin apodo)");

// La notación de corchetes lee una propiedad cuyo nombre está en una variable.
const campo: "nombre" | "correo" = "correo";
console.log(usuario[campo]);

// @ts-expect-error: TS2353, el tipo no declara una propiedad "rol"
const admin: { nombre: string } = { nombre: "Luis", rol: "admin" };
console.log(admin.nombre);
```

```bash
Ana
(sin apodo)
ana@example.com
Luis
```

El último error se llama **verificación de propiedades excedentes** (excess property check): cuando escribes un objeto literal directamente, TypeScript rechaza las propiedades que el tipo no declara, porque casi siempre son errores de escritura.

**Firmas de índice.** A veces no conoces de antemano los nombres de las propiedades: un mapa de encabezados HTTP, de resultados de pruebas por nombre o de traducciones por idioma. Una **firma de índice** (index signature) describe "cualquier cantidad de claves de este tipo, cada una con valores de aquel tipo":

```ts
// src/modulo-4/firmas-de-indice.ts
// Cualquier clave de tipo string; todos los valores son string.
const encabezados: { [nombreEncabezado: string]: string } = {
  "content-type": "application/json",
  authorization: "Bearer abc123",
};

encabezados["x-request-id"] = "req-42"; // Se permiten claves nuevas.

console.log(encabezados["content-type"]);
console.log(encabezados["encabezado-inexistente"]);

// Record<K, V> es una forma abreviada integrada para la misma idea.
const duracionesMs: Record<string, number> = { login: 1200, pago: 3400 };
console.log(duracionesMs.pago);
```

```bash
application/json
undefined
3400
```

> **Nota:** `encabezados["encabezado-inexistente"]` devuelve `undefined` en tiempo de ejecución, pero con el `tsconfig.json` actual TypeScript lo tipa como `string`. Maneja siempre la posibilidad de que una clave no exista, por ejemplo con `??`. El Módulo 8 muestra `noUncheckedIndexedAccess`, que hace que TypeScript incluya `undefined` en el tipo.

| Usa | Cuándo |
|---|---|
| Una forma fija (`{ nombre: string; correo: string }`) | Conoces el nombre de cada propiedad: usuarios, pedidos, configuración |
| Una firma de índice / `Record` | Las claves son datos, no estructura: encabezados, resultados por nombre de prueba, conteos por categoría |

#### Desestructuración y spread

**Concepto.** La **desestructuración** (destructuring) saca valores de un objeto o arreglo y los guarda en variables en un solo paso. El **spread** (`...`) hace lo contrario: copia el contenido de un objeto o arreglo dentro de uno nuevo.

```ts
// src/modulo-4/desestructuracion.ts
const respuesta: { estado: number; cuerpo: { id: string; rol: string }; encabezados: { [nombre: string]: string } } = {
  estado: 201,
  cuerpo: { id: "u-17", rol: "lector" },
  encabezados: { "content-type": "application/json" },
};

// Desestructuración de objetos: variables con el mismo nombre que las propiedades.
const { estado, cuerpo } = respuesta;
console.log(estado, cuerpo.id);

// Renombrar (estado -> estadoHttp), dar un valor por defecto (reintentos = 3) y entrar en objetos anidados.
const { estado: estadoHttp, cuerpo: { rol }, reintentos = 3 }: { estado: number; cuerpo: { rol: string }; reintentos?: number } = respuesta;
console.log(estadoHttp, rol, reintentos);

// Desestructuración de arreglos: por posición. Salta una posición dejando un hueco vacío.
const [primerNavegador, , tercerNavegador] = ["chromium", "firefox", "webkit"];
console.log(primerNavegador, tercerNavegador);

// Rest: junta "todo lo demás" en un objeto o arreglo nuevo.
const { encabezados, ...sinEncabezados } = respuesta;
console.log(sinEncabezados);
const [principal, ...otros] = ["chromium", "firefox", "webkit"];
console.log(principal, otros);

// Desestructuración directamente en los parámetros de una función.
function describirUsuario({ id, rol }: { id: string; rol: string }): string {
  return `${id} (${rol})`;
}
console.log(describirUsuario(respuesta.cuerpo), Object.keys(encabezados).length);
```

```bash
201 u-17
201 lector 3
chromium webkit
{ estado: 201, cuerpo: { id: 'u-17', rol: 'lector' } }
chromium [ 'firefox', 'webkit' ]
u-17 (lector) 1
```

**El spread crea copias superficiales.** `{ ...objeto }` copia las propiedades del **primer nivel** a un objeto nuevo. Los objetos anidados no se copian: la copia y el original los comparten (Módulo 1, valor frente a referencia).

```ts
// src/modulo-4/copias-con-spread.ts
const valoresPorDefecto: { tiempoLimite: number; reintentos: number; viewport: { ancho: number; alto: number } } = {
  tiempoLimite: 30_000,
  reintentos: 0,
  viewport: { ancho: 1280, alto: 720 },
};

// Las propiedades posteriores ganan: reintentos se sobrescribe.
const configCi = { ...valoresPorDefecto, reintentos: 2 };
console.log(configCi.reintentos, valoresPorDefecto.reintentos);

// El objeto anidado viewport se COMPARTE entre ambos objetos.
configCi.viewport.ancho = 800;
console.log(valoresPorDefecto.viewport.ancho);

// El spread de arreglos funciona igual.
const navegadores: string[] = ["chromium", "firefox"];
const todosLosNavegadores: string[] = [...navegadores, "webkit"];
console.log(todosLosNavegadores, navegadores.length);
```

```bash
2 0
800
[ 'chromium', 'firefox', 'webkit' ] 2
```

> **Caso de uso para SDET:** `{ ...valoresPorDefecto, ...cambios }` es la forma estándar de construir datos de prueba y configuración: un objeto base más las pocas propiedades que cada prueba necesita cambiar. Recuerda que es superficial: si una prueba modifica un objeto anidado de su copia, modifica los valores por defecto de todas las demás pruebas. Usa primero `structuredClone(valoresPorDefecto)` cuando vayas a cambiar datos anidados.

#### La cadena de prototipos

**Concepto.** Todo objeto tiene un vínculo oculto con otro objeto, su **prototipo**. La especificación llama a este vínculo `[[Prototype]]`. Cuando lees una propiedad que el objeto no tiene, el motor se la pregunta a su prototipo; si el prototipo tampoco la tiene, le pregunta al prototipo del prototipo, y así sucesivamente hasta que la cadena termina en `null`. Piensa en hacer una pregunta en una empresa: si tu compañero no sabe, le pregunta a su jefe, que a su vez le pregunta a su propio jefe, hasta llegar al director.

**Bajo el capó.** Así es como los objetos comparten comportamiento sin copiarlo. `"texto".toUpperCase()` funciona porque la cadena de prototipos (prototype chain) de toda cadena de texto incluye `String.prototype`, donde `toUpperCase` existe una sola vez, compartido por todas las cadenas del programa. Las propiedades **propias** viven en el objeto mismo; las propiedades **heredadas** se encuentran a través de la cadena.

```ts
// src/modulo-4/cadena-de-prototipos.ts
const locatorBase = {
  describir(this: { selector: string }): string {
    return `Locator(${this.selector})`;
  },
};

// Object.create crea un objeto nuevo cuyo prototipo es locatorBase.
const botonLogin: { selector: string; describir(): string } = Object.create(locatorBase);
botonLogin.selector = "#login";

console.log(botonLogin.describir());

// describir no es una propiedad propia: se encuentra a través del prototipo.
console.log(Object.hasOwn(botonLogin, "selector"), Object.hasOwn(botonLogin, "describir"));
console.log("describir" in botonLogin);

// Recorre la cadena.
console.log(Object.getPrototypeOf(botonLogin) === locatorBase);
console.log(Object.getPrototypeOf(locatorBase) === Object.prototype);
console.log(Object.getPrototypeOf(Object.prototype));
```

```bash
Locator(#login)
true false
true
true
true
null
```

| Verificación | Revisa |
|---|---|
| `Object.hasOwn(objeto, "nombre")` | Solo las propiedades **propias** del objeto |
| `"nombre" in objeto` | El objeto **y** toda su cadena de prototipos |

Las clases (sección 4.4) se construyen exactamente sobre este mecanismo: los métodos se guardan una sola vez, en el objeto `prototype` de la clase, y cada instancia los encuentra a través de la cadena.

#### `Object.keys`, `values`, `entries` y `assign`

```ts
// src/modulo-4/metodos-estaticos-de-object.ts
const resultados: Record<string, "aprobada" | "fallida"> = {
  login: "aprobada",
  busqueda: "fallida",
  pago: "aprobada",
};

console.log(Object.keys(resultados));
console.log(Object.values(resultados));
console.log(Object.entries(resultados));

// entries + desestructuración: la forma más común de recorrer un objeto.
for (const [nombrePrueba, estado] of Object.entries(resultados)) {
  console.log(`${nombrePrueba.padEnd(9)} ${estado}`);
}

// Object.assign copia propiedades DENTRO del primer objeto, lo modifica y lo devuelve.
const destino: Record<string, number> = { a: 1 };
const devuelto: Record<string, number> = Object.assign(destino, { a: 2, b: 3 }, { c: 4 });
console.log(destino, devuelto === destino);
```

```bash
[ 'login', 'busqueda', 'pago' ]
[ 'aprobada', 'fallida', 'aprobada' ]
[
  [ 'login', 'aprobada' ],
  [ 'busqueda', 'fallida' ],
  [ 'pago', 'aprobada' ]
]
login     aprobada
busqueda  fallida
pago      aprobada
{ a: 2, b: 3, c: 4 } true
```

| Método | Devuelve |
|---|---|
| `Object.keys(obj)` | Un arreglo con los **nombres** de las propiedades propias |
| `Object.values(obj)` | Un arreglo con los **valores** de las propiedades propias |
| `Object.entries(obj)` | Un arreglo de pares `[nombre, valor]` |
| `Object.assign(destino, ...origenes)` | `destino`, después de copiar en él las propiedades de cada origen (los orígenes posteriores ganan) |

> **Nota:** Prefiere el spread (`{ ...a, ...b }`) a `Object.assign` cuando quieras un objeto **nuevo**: `Object.assign` modifica su primer argumento, y eso es una fuente común de errores por estado compartido.

**Por qué `Object.keys` devuelve `string[]`.** Podrías esperar que `Object.keys(usuario)` devolviera exactamente los nombres de propiedades del tipo. Devuelve un simple `string[]` a propósito: los tipos de TypeScript son **estructurales** (Módulo 8), así que un objeto puede tener legalmente más propiedades de las que declara su tipo. TypeScript no puede garantizar que cada clave sea una que conoce:

```ts
// src/modulo-4/tipado-de-object-keys.ts
const usuario: { nombre: string; rol: string } = { nombre: "Ana", rol: "admin" };

for (const clave of Object.keys(usuario)) {
  // @ts-expect-error: TS7053, un string cualquiera no puede indexar este tipo específico
  console.log(clave, usuario[clave]);
}

// Object.entries evita el problema: devuelve cada valor junto con su clave.
for (const [clave, valor] of Object.entries(usuario)) {
  console.log(clave, valor);
}
```

```bash
nombre Ana
rol admin
nombre Ana
rol admin
```

#### Inmutabilidad: `Object.freeze` frente a `readonly` y `as const`

Dos herramientas muy distintas impiden los cambios:

```ts
// src/modulo-4/inmutabilidad.ts
// 1. readonly: una regla de tiempo de compilación. Desaparece al ejecutar (borrado de tipos).
const config: { readonly urlBase: string } = { urlBase: "https://staging.example.com" };
// @ts-expect-error: TS2540, no se puede asignar a una propiedad de solo lectura
config.urlBase = "https://prod.example.com";
console.log(`readonly en tiempo de ejecución: ${config.urlBase}`);

// 2. as const: cada propiedad se vuelve readonly Y conserva su tipo literal.
const ENTORNOS = { staging: "https://staging.example.com", produccion: "https://example.com" } as const;
const urlStaging: "https://staging.example.com" = ENTORNOS.staging;
console.log(urlStaging);

// 3. Object.freeze: una regla de tiempo de ejecución. Los cambios lanzan un TypeError (en modo estricto, que los módulos ES siempre usan).
const congelado = Object.freeze({ tiempoLimite: 30_000, viewport: { ancho: 1280 } });
try {
  // Convertir a "any" quita la verificación de compilación, para mostrar qué pasa al ejecutar.
  (congelado as any).tiempoLimite = 1;
} catch (error) {
  if (error instanceof Error) console.log(`freeze: ${error.message}`);
}

// Object.freeze es SUPERFICIAL: los objetos anidados todavía se pueden cambiar.
congelado.viewport.ancho = 640;
console.log(`objeto anidado modificado: ${congelado.viewport.ancho}`);
console.log(Object.isFrozen(congelado), Object.isFrozen(congelado.viewport));
```

```bash
readonly en tiempo de ejecución: https://prod.example.com
https://staging.example.com
freeze: Cannot assign to read only property 'tiempoLimite' of object '#<Object>'
objeto anidado modificado: 640
true false
```

| Herramienta | Cuándo actúa | Profundidad | Costo |
|---|---|---|---|
| `readonly` | Solo en tiempo de compilación | La propiedad marcada | Ninguno al ejecutar |
| `as const` | Solo en tiempo de compilación | Todos los niveles, y tipos literales | Ninguno al ejecutar |
| `Object.freeze` | En tiempo de ejecución | **Superficial**: solo el primer nivel | Una verificación real en cada escritura |

> **Nota:** `as any` es una **aserción de tipo** (type assertion): le dice a TypeScript que trate un valor como si fuera de otro tipo. Aquí se usa solo para mostrar el comportamiento en tiempo de ejecución; en código real oculta errores igual que `any` (Módulo 1).

> **Caso de uso para SDET:** La configuración de pruebas compartida y los datos de los fixtures deberían ser inmutables: `as const` te da protección en tiempo de compilación en todas partes sin costo alguno, y `Object.freeze` te protege en tiempo de ejecución del código que se salta los tipos (archivos JavaScript, datos `any`). Para datos anidados, congela de forma recursiva; el Ejercicio 2 te pide escribir `congelarProfundo`.

---

### 4.2 Interfaces frente a alias de tipo

#### Dos maneras de nombrar una forma

```ts
// src/modulo-4/interfaz-vs-type.ts
// Una interfaz describe la forma de un objeto.
interface Usuario {
  readonly id: string;
  nombre: string;
  correo?: string;
  describir(): string; // La firma de un método.
}

// Un alias de tipo le da nombre a CUALQUIER tipo, incluidas las formas de objetos.
type Producto = {
  readonly sku: string;
  precioCentavos: number;
};

// Solo un alias de tipo puede nombrar uniones, primitivos y tuplas.
type Navegador = "chromium" | "firefox" | "webkit";
type Viewport = [ancho: number, alto: number];
type Id = string;

const ana: Usuario = { id: "u-1", nombre: "Ana", describir: () => "Ana (u-1)" };
const mouse: Producto = { sku: "MS-01", precioCentavos: 1999 };
const navegador: Navegador = "webkit";
const viewport: Viewport = [1280, 720];
const idPedido: Id = "o-9";

console.log(ana.describir(), mouse.sku, navegador, viewport, idPedido);
```

```bash
Ana (u-1) MS-01 webkit [ 1280, 720 ] o-9
```

Para formas de objetos simples, en la mayoría del código ambos son intercambiables. Las diferencias aparecen en tres lugares.

#### Diferencia 1: fusión de declaraciones

Dos declaraciones `interface` con el mismo nombre se **fusionan** en una sola. Dos alias `type` con el mismo nombre son un error (`error TS2300: Identificador 'ConfigPruebas' duplicado.`).

```ts
// src/modulo-4/fusion-de-declaraciones.ts
interface ConfigPruebas {
  urlBase: string;
}

// Una segunda declaración AGREGA propiedades a la misma interfaz.
interface ConfigPruebas {
  reintentos: number;
}

const config: ConfigPruebas = { urlBase: "https://staging.example.com", reintentos: 2 };
console.log(config);
```

```bash
{ urlBase: 'https://staging.example.com', reintentos: 2 }
```

La fusión de declaraciones (declaration merging) es la forma en que las bibliotecas te permiten extender sus tipos. Por ejemplo, Playwright te deja agregar tus propios matchers de `expect` y tipos de fixtures declarando interfaces adicionales (Módulo 8, aumento de módulos).

#### Diferencia 2: `extends` frente a intersección (`&`)

Ambos combinan formas, pero reaccionan distinto ante los conflictos:

```ts
// src/modulo-4/extends-vs-interseccion.ts
interface Entidad {
  id: string;
}

// extends: la nueva interfaz incluye todas las propiedades de Entidad, más las suyas.
interface Cliente extends Entidad {
  correo: string;
}

// &: un tipo intersección, "ambas formas a la vez".
type Pedido = Entidad & { totalCentavos: number };

const cliente: Cliente = { id: "c-1", correo: "c@example.com" };
const pedido: Pedido = { id: "o-1", totalCentavos: 5999 };
console.log(cliente.id, pedido.totalCentavos);

// Un conflicto: id es string en una forma y number en la otra.
type Roto = { id: string } & { id: number };

// No hay error en la línea anterior: el conflicto produce en silencio id: never (ningún valor puede ser ambos).
// El error solo aparece cuando intentas crear un valor:
// @ts-expect-error: TS2322, ningún valor es string y number a la vez
const imposible: Roto = { id: "x" };
console.log(imposible.id);
```

```bash
c-1 5999
x
```

Con `extends`, el mismo conflicto se reporta de inmediato, en la declaración: `interface Roto extends Entidad { id: number }` da `error TS2430: La interfaz 'Roto' extiende la interfaz 'Entidad' de forma incorrecta.`

#### Diferencia 3: lo que cada uno puede expresar

| Capacidad | `interface` | `type` |
|---|---|---|
| Formas de objetos | ✅ | ✅ |
| Uniones (`"a" \| "b"`) | ❌ | ✅ |
| Primitivos, tuplas, tipos de función | ❌ (funciones solo como firmas de llamada) | ✅ |
| Fusión de declaraciones | ✅ | ❌ |
| `extends` con errores de conflicto inmediatos | ✅ | ❌ (usa `&`; los conflictos se vuelven `never`) |
| Implementado por clases (`implements`) | ✅ | ✅ (si es una forma de objeto) |

**Convención de este manual y de la mayoría de los proyectos de Playwright:** `interface` para los contratos de objetos, sobre todo los que implementan las clases (page objects, reporteros, clientes de API); `type` para uniones, tuplas, tipos de función y tipos compuestos o calculados (Módulos 6 y 7).

> **Caso de uso para SDET:** Una `interface UsuarioApi` documenta el **contrato** que promete una API. Cuando el equipo de backend cambia el contrato, actualizar la interfaz convierte cada prueba que dependa de la forma anterior en un error de compilación, así que descubres el impacto antes de ejecutar nada.

---

### 4.3 Funciones profesionales

#### Parámetros por defecto, opcionales y rest

```ts
// src/modulo-4/parametros.ts
// Parámetro por defecto: se usa cuando el argumento falta o es undefined.
// Parámetro opcional (?): puede faltar; su tipo incluye undefined.
// Parámetro rest (...): junta cualquier cantidad de argumentos restantes en un arreglo.
function construirTituloPrueba(funcionalidad: string, prioridad: string = "P2", ticket?: string, ...etiquetas: string[]): string {
  const parteTicket: string = ticket === undefined ? "" : ` [${ticket}]`;
  const parteEtiquetas: string = etiquetas.length === 0 ? "" : ` ${etiquetas.map((etiqueta: string): string => `@${etiqueta}`).join(" ")}`;
  return `${prioridad} ${funcionalidad}${parteTicket}${parteEtiquetas}`;
}

console.log(construirTituloPrueba("Inicio de sesión"));
console.log(construirTituloPrueba("Inicio de sesión", "P1"));
console.log(construirTituloPrueba("Inicio de sesión", undefined, "QA-101"));
console.log(construirTituloPrueba("Pago", "P1", "QA-202", "smoke", "regresion"));

// El spread pasa un arreglo como argumentos separados.
const etiquetas: string[] = ["smoke", "movil"];
console.log(construirTituloPrueba("Búsqueda", "P3", "QA-303", ...etiquetas));
```

```bash
P2 Inicio de sesión
P1 Inicio de sesión
P2 Inicio de sesión [QA-101]
P1 Pago [QA-202] @smoke @regresion
P3 Búsqueda [QA-303] @smoke @movil
```

`etiquetas.map(...)` crea un arreglo nuevo transformando cada elemento (el Módulo 3 lo explica a fondo).

**Reglas:**

- Los parámetros opcionales y por defecto van **después** de los obligatorios, y el parámetro rest siempre va **al final**.
- El valor por defecto se usa con `undefined`, pero **no** con `null`: `construirTituloPrueba("Inicio de sesión", null)` es un error de compilación, y al ejecutarse imprimiría `null`.

**Objetos de opciones.** Con más de dos o tres parámetros opcionales, los argumentos por posición se vuelven ilegibles (`crearUsuario("Ana", undefined, undefined, true)`). El código profesional usa un único **objeto de opciones**, desestructurado con valores por defecto:

```ts
// src/modulo-4/objeto-de-opciones.ts
interface OpcionesCrearUsuario {
  nombre: string;
  rol?: "lector" | "editor" | "admin";
  activo?: boolean;
  idioma?: string;
}

function crearUsuario({ nombre, rol = "lector", activo = true, idioma = "es-MX" }: OpcionesCrearUsuario): string {
  return `${nombre} | ${rol} | ${activo ? "activo" : "inactivo"} | ${idioma}`;
}

console.log(crearUsuario({ nombre: "Ana" }));
console.log(crearUsuario({ nombre: "Luis", activo: false }));
console.log(crearUsuario({ nombre: "Mia", rol: "admin", idioma: "en-US" }));
```

```bash
Ana | lector | activo | es-MX
Luis | lector | inactivo | es-MX
Mia | admin | activo | en-US
```

Cada argumento lleva su nombre en el lugar de la llamada, el orden no importa, y agregar una opción nueva más adelante no rompe las llamadas existentes. La propia API de Playwright usa este patrón en todas partes: `page.click(selector, { timeout: 5000, force: true })`.

#### Sobrecarga de funciones

**Concepto.** Algunas funciones devuelven tipos distintos según lo que reciben. Las **sobrecargas** (function overloads) describen cada combinación válida como una firma separada, para que quien llama reciba un tipo de retorno preciso en lugar de una unión ambigua.

```ts
// src/modulo-4/sobrecargas.ts
// Firmas de sobrecarga: lo que ve quien llama a la función.
function normalizarEtiqueta(etiqueta: string): string;
function normalizarEtiqueta(etiquetas: string[]): string[];

// Firma de implementación: debe aceptar todas las sobrecargas. Quien llama no la ve.
function normalizarEtiqueta(entrada: string | string[]): string | string[] {
  if (typeof entrada === "string") {
    return entrada.trim().toLowerCase();
  }
  return entrada.map((etiqueta: string): string => etiqueta.trim().toLowerCase());
}

const una: string = normalizarEtiqueta("  Agregar al Carrito ");
const varias: string[] = normalizarEtiqueta(["  Iniciar sesión", "REGISTRARSE  "]);
console.log(una, varias);

try {
  // @ts-expect-error: TS2769, ninguna sobrecarga acepta un número
  normalizarEtiqueta(42);
} catch (error) {
  if (error instanceof TypeError) console.log(`En tiempo de ejecución: ${error.message}`);
}
```

```bash
agregar al carrito [ 'iniciar sesión', 'registrarse' ]
En tiempo de ejecución: entrada.map is not a function
```

La última llamada muestra por qué importa el error de compilación: sin él, un número llegaría a la rama de arreglos de la implementación y provocaría una falla.

**Bajo el capó.** Las sobrecargas solo existen en tiempo de compilación. Después del borrado de tipos queda una sola función de JavaScript: la implementación. TypeScript compara cada **llamada** con las firmas de sobrecarga, en orden, y elige la primera que coincide. También verifica que la firma de implementación sea compatible con cada sobrecarga, pero no puede verificar que la implementación realmente devuelva un `string` cuando recibe un `string`: esa lógica es tu responsabilidad.

> **Caso de uso para SDET:** Funciones auxiliares como "obtener el texto de un elemento o de una lista de elementos", o "buscar un usuario por ID o por correo", se leen de forma natural con sobrecargas. Sin ellas, cada llamada recibiría `string | string[]` y necesitaría una verificación extra.

#### Tipar `this` en la firma de una función

El Módulo 1 mostró que el `this` de una función normal depende del lugar de la llamada. TypeScript te permite declararlo como un **primer parámetro falso** llamado `this`. Se borra al ejecutar y no cuenta como argumento:

```ts
// src/modulo-4/parametro-this.ts
interface Paso {
  nombre: string;
  duracionMs: number;
}

function formatearPaso(this: Paso, prefijo: string): string {
  return `${prefijo} ${this.nombre} (${this.duracionMs} ms)`;
}

const pasoLogin: Paso = { nombre: "Inicio de sesión", duracionMs: 820 };

console.log(formatearPaso.call(pasoLogin, "✔"));

// Asignar la función como método le da el "this" correcto.
const paso = { ...pasoLogin, formatear: formatearPaso };
console.log(paso.formatear("•"));

try {
  // @ts-expect-error: TS2684, se llama sin un Paso como "this"
  formatearPaso("✘");
} catch (error) {
  if (error instanceof TypeError) console.log(`En tiempo de ejecución: ${error.message}`);
}
```

```bash
✔ Inicio de sesión (820 ms)
• Inicio de sesión (820 ms)
En tiempo de ejecución: Cannot read properties of undefined (reading 'nombre')
```

Con el parámetro `this`, el error del "`this` perdido" del Módulo 1 se convierte en un error de compilación en lugar de una falla en tiempo de ejecución.

**El tipo polimórfico `this`.** Dentro de una clase, un método puede devolver `this`, que significa "el mismo tipo que el objeto sobre el que se llamó". Esto permite las interfaces **fluidas** (fluent), donde las llamadas se encadenan, muy comunes en los creadores de datos de prueba (el patrón builder):

```ts
// src/modulo-4/creador-fluido.ts
class CreadorDeUsuario {
  private nombre: string = "Usuario de prueba";
  private rol: string = "lector";
  private verificado: boolean = false;

  conNombre(nombre: string): this {
    this.nombre = nombre;
    return this;
  }

  comoAdmin(): this {
    this.rol = "admin";
    return this;
  }

  conCorreoVerificado(): this {
    this.verificado = true;
    return this;
  }

  crear(): { nombre: string; rol: string; verificado: boolean } {
    return { nombre: this.nombre, rol: this.rol, verificado: this.verificado };
  }
}

console.log(new CreadorDeUsuario().crear());
console.log(new CreadorDeUsuario().conNombre("Ana").comoAdmin().conCorreoVerificado().crear());
```

```bash
{ nombre: 'Usuario de prueba', rol: 'lector', verificado: false }
{ nombre: 'Ana', rol: 'admin', verificado: true }
```

Devolver `this` en lugar de `CreadorDeUsuario` importa cuando otra clase extiende al creador: la cadena conserva el tipo de la subclase y sus métodos adicionales.

---

### 4.4 Programación Orientada a Objetos

#### Clases, constructores e instancias

**Concepto.** Una **clase** es un plano para crear objetos que comparten la misma forma y el mismo comportamiento. Cada objeto creado a partir de ella con `new` es una **instancia**. El **constructor** es un método especial que se ejecuta una sola vez, cuando se crea la instancia, para establecer su estado inicial. Este es el núcleo de la Programación Orientada a Objetos (POO).

```ts
// src/modulo-4/clases.ts
class EjecucionPruebas {
  // Campos: propiedades que tiene cada instancia.
  readonly suite: string;
  aprobadas: number = 0;
  fallidas: number = 0;

  // El constructor recibe los valores iniciales.
  constructor(suite: string) {
    this.suite = suite;
  }

  // Métodos: funciones que trabajan con los datos de la instancia a través de "this".
  registrar(estado: "aprobada" | "fallida"): void {
    if (estado === "aprobada") this.aprobadas++;
    else this.fallidas++;
  }

  resumen(): string {
    return `${this.suite}: aprobadas ${this.aprobadas}, fallidas ${this.fallidas}`;
  }
}

const smoke: EjecucionPruebas = new EjecucionPruebas("smoke");
const regresion: EjecucionPruebas = new EjecucionPruebas("regresion");

smoke.registrar("aprobada");
smoke.registrar("fallida");
regresion.registrar("aprobada");

console.log(smoke.resumen());
console.log(regresion.resumen());
console.log(smoke);
```

```bash
smoke: aprobadas 1, fallidas 1
regresion: aprobadas 1, fallidas 0
EjecucionPruebas { suite: 'smoke', aprobadas: 1, fallidas: 1 }
```

**Bajo el capó.** Una clase es una función más un objeto prototipo (sección 4.1):

1. `new EjecucionPruebas("smoke")` crea un objeto vacío cuyo `[[Prototype]]` es `EjecucionPruebas.prototype`.
2. Crea cada campo declarado, en el orden de declaración: `suite` (todavía `undefined`), `aprobadas = 0`, `fallidas = 0`. Por eso `suite` se imprime primero.
3. Ejecuta el cuerpo del constructor, con `this` apuntando al objeto nuevo (Módulo 1, Regla 4), que asigna `suite`.
4. Devuelve el objeto.

Los **campos** se guardan en cada instancia; los **métodos** se guardan una sola vez, en `EjecucionPruebas.prototype`, y los comparten todas las instancias:

```ts
// src/modulo-4/prototipo-de-clase.ts
class Contador {
  cuenta: number = 0;
  incrementar(): void {
    this.cuenta++;
  }
}

const a: Contador = new Contador();
const b: Contador = new Contador();

console.log(Object.keys(a));
console.log(Object.hasOwn(a, "incrementar"), Object.hasOwn(Contador.prototype, "incrementar"));
console.log(a.incrementar === b.incrementar);
console.log(Object.getPrototypeOf(a) === Contador.prototype);
console.log(typeof Contador);
```

```bash
[ 'cuenta' ]
false true
true
true
function
```

**Inicialización estricta de propiedades.** Con `strict`, cada campo debe recibir un valor, ya sea donde se declara o en el constructor:

```ts
// src/modulo-4/inicializacion-de-propiedades.ts
class Sesion {
  // @ts-expect-error: TS2564, la propiedad no tiene inicializador y no se asigna en el constructor
  token: string;

  idUsuario: string;

  constructor(idUsuario: string) {
    this.idUsuario = idUsuario;
  }
}

console.log(new Sesion("u-1"));
```

```bash
Sesion { token: undefined, idUsuario: 'u-1' }
```

Esta verificación detecta el error clásico de los page objects: un campo de locator que se declara pero nunca se asigna, y que falla con `Cannot read properties of undefined` la primera vez que una prueba lo usa.

#### Propiedades de parámetro

Declarar un campo, recibir un parámetro y asignarlo es tan común que TypeScript tiene un atajo: un modificador de acceso (`public`, `private`, `protected` o `readonly`) delante de un parámetro del constructor declara **y** asigna el campo. Esto se llama **propiedades de parámetro** (parameter properties).

```ts
// src/modulo-4/propiedades-de-parametro.ts
// Forma larga.
class ClienteApiLargo {
  private readonly urlBase: string;
  private readonly token: string;

  constructor(urlBase: string, token: string) {
    this.urlBase = urlBase;
    this.token = token;
  }

  describir(): string {
    return `${this.urlBase} (token: ${this.token.slice(0, 3)}...)`;
  }
}

// Propiedades de parámetro: exactamente el mismo resultado.
class ClienteApi {
  constructor(
    private readonly urlBase: string,
    private readonly token: string,
  ) {}

  describir(): string {
    return `${this.urlBase} (token: ${this.token.slice(0, 3)}...)`;
  }
}

console.log(new ClienteApiLargo("https://api.example.com", "abc123").describir());
console.log(new ClienteApi("https://api.example.com", "abc123").describir());
```

```bash
https://api.example.com (token: abc...)
https://api.example.com (token: abc...)
```

> **Nota:** Las propiedades de parámetro no son sintaxis borrable: TypeScript tiene que **generar** el código de asignación. Por eso necesitan tsx, y por eso la opción `erasableSyntaxOnly` del Módulo 0 las prohíbe. Muchos page objects de Playwright las usan (`constructor(private readonly page: Page) {}`).

#### Modificadores de acceso frente a campos `#private`

| Modificador | Accesible desde | Se aplica |
|---|---|---|
| `public` (el valor por defecto) | Cualquier parte | — |
| `protected` | La clase y sus subclases | Solo en tiempo de compilación |
| `private` | Solo dentro de la clase | Solo en tiempo de compilación |
| `readonly` | Cualquier parte para leer; asignable solo en la declaración o en el constructor | Solo en tiempo de compilación |
| `#nombre` (campo privado de ECMAScript) | Solo dentro de la clase | **En tiempo de ejecución**, por el motor de JavaScript |

La diferencia entre `private` y `#private` es crítica:

```ts
// src/modulo-4/private-vs-numeral.ts
class Credenciales {
  private contrasena: string = "s3cr3t-password";
  #claveApi: string = "key-abc-123";

  constructor(readonly usuario: string) {}

  tieneClaveApi(): boolean {
    return this.#claveApi.length > 0;
  }
}

const credenciales: Credenciales = new Credenciales("qa-bot");

// @ts-expect-error: TS2341, 'contrasena' es privada
console.log(credenciales.contrasena);

// La notación de corchetes es una vía de escape deliberada: TypeScript la permite.
console.log(credenciales["contrasena"]);

// El private de TypeScript desaparece al ejecutar (borrado de tipos), así que el valor se filtra:
console.log(credenciales);
console.log(JSON.stringify(credenciales));
console.log(Object.keys(credenciales));

// #claveApi es realmente privada: invisible para los logs, JSON y Object.keys.
console.log(credenciales.tieneClaveApi());
```

```bash
s3cr3t-password
s3cr3t-password
Credenciales { usuario: 'qa-bot', contrasena: 's3cr3t-password' }
{"usuario":"qa-bot","contrasena":"s3cr3t-password"}
[ 'usuario', 'contrasena' ]
true
```

Acceder a `credenciales.#claveApi` desde fuera de la clase ni siquiera es sintaxis válida de JavaScript: el motor la rechaza, y TypeScript reporta `error TS18013: No se puede acceder a la propiedad "#claveApi" fuera de la clase "Credenciales" porque tiene un identificador privado.`

> **Caso de uso para SDET:** Los frameworks de pruebas registran objetos constantemente: mensajes de falla, trazas, reportes HTML y logs de CI. Un campo `private contrasena` en un fixture de usuario o en un cliente de API se imprime en texto plano en todos ellos, y los logs de CI suelen ser visibles para toda la empresa. Guarda los secretos en campos `#private`, que nunca aparecen en `console.log` ni en `JSON.stringify`. Usa el `private` de TypeScript solo para expresar la intención del diseño, nunca como medida de seguridad.

#### Miembros estáticos

Un miembro `static` pertenece a la **clase misma**, no a cada instancia. Es útil para constantes, contadores compartidos por todas las instancias y métodos de fábrica:

```ts
// src/modulo-4/miembros-estaticos.ts
class UsuarioPrueba {
  static readonly CONTRASENA_POR_DEFECTO: string = "Test#2026";
  static #creados: number = 0;

  readonly correo: string;

  private constructor(correo: string) {
    this.correo = correo;
    UsuarioPrueba.#creados++;
  }

  // Una fábrica estática: la única forma de crear instancias, porque el constructor es privado.
  static unico(prefijo: string): UsuarioPrueba {
    return new UsuarioPrueba(`${prefijo}+${UsuarioPrueba.#creados + 1}@example.com`);
  }

  static get cantidadCreados(): number {
    return UsuarioPrueba.#creados;
  }
}

console.log(UsuarioPrueba.unico("qa").correo);
console.log(UsuarioPrueba.unico("qa").correo);
console.log(UsuarioPrueba.cantidadCreados, UsuarioPrueba.CONTRASENA_POR_DEFECTO);
```

```bash
qa+1@example.com
qa+2@example.com
2 Test#2026
```

#### Herencia, `super` y `protected`

Una clase puede **extender** otra clase: hereda todos sus campos y métodos, y puede agregar nuevos o **sobrescribir** (override) los existentes. `super(...)` llama al constructor de la clase padre, y `super.metodo()` llama a la versión del padre de un método.

```ts
// src/modulo-4/herencia.ts
class ErrorHttp extends Error {
  constructor(
    mensaje: string,
    protected readonly estado: number,
  ) {
    super(mensaje); // Debe ejecutarse antes de usar "this".
    this.name = "ErrorHttp";
  }

  esErrorDeServidor(): boolean {
    return this.estado >= 500;
  }
}

class ErrorContratoApi extends ErrorHttp {
  constructor(
    readonly endpoint: string,
    estado: number,
  ) {
    super(`Contrato violado en ${endpoint}`, estado);
    this.name = "ErrorContratoApi";
  }

  // Override: reemplaza el método del padre; super.esErrorDeServidor() todavía llama al original.
  override esErrorDeServidor(): boolean {
    return super.esErrorDeServidor() || this.estado === 422;
  }

  describir(): string {
    // protected: accesible aquí, en una subclase.
    return `${this.name} ${this.estado} en ${this.endpoint}`;
  }
}

const error: ErrorContratoApi = new ErrorContratoApi("/api/users", 422);
console.log(error.message);
console.log(error.describir());
console.log(error.esErrorDeServidor());
console.log(error instanceof ErrorContratoApi, error instanceof ErrorHttp, error instanceof Error);
```

```bash
Contrato violado en /api/users
ErrorContratoApi 422 en /api/users
true
true true true
```

`override` marca un método que reemplaza al de la clase padre; si más adelante se renombra el método del padre, TypeScript reporta el override huérfano. El Módulo 8 muestra la opción `noImplicitOverride`, que vuelve obligatoria esa palabra clave. El Módulo 5 construye una jerarquía completa de errores con esta técnica.

#### Clases abstractas frente a interfaces

Ambas definen lo que debe proporcionar una familia de clases, pero son herramientas distintas:

- Una **interfaz** es un **contrato** puro: una lista de miembros, sin código. Una clase promete cumplirla con `implements`. Una clase puede implementar **muchas** interfaces.
- Una **clase abstracta** es una **implementación parcial**: puede contener campos y métodos reales, más miembros **abstractos** que las subclases deben implementar. No se puede instanciar directamente. Una clase solo puede extender **una** clase.

```ts
// src/modulo-4/abstracta-vs-interfaz.ts
interface Reportero {
  reportar(mensaje: string): string;
}

interface Cerrable {
  cerrar(): string;
}

// Una clase puede implementar varias interfaces.
class ReporteroConsola implements Reportero, Cerrable {
  reportar(mensaje: string): string {
    return `[consola] ${mensaje}`;
  }
  cerrar(): string {
    return "reportero de consola cerrado";
  }
}

// Una clase abstracta: código compartido + "huecos" abstractos para las subclases.
abstract class ExportadorArchivo {
  constructor(protected readonly nombreArchivo: string) {}

  // Abstracto: aquí no tiene cuerpo; cada subclase debe proporcionarlo.
  protected abstract serializar(filas: string[]): string;

  // Concreto: lo comparten todas las subclases. Llama al método abstracto (patrón template method).
  exportar(filas: string[]): string {
    return `${this.nombreArchivo}:\n${this.serializar(filas)}`;
  }
}

class ExportadorCsv extends ExportadorArchivo {
  protected serializar(filas: string[]): string {
    return filas.join("\n");
  }
}

class ExportadorJson extends ExportadorArchivo {
  protected serializar(filas: string[]): string {
    return JSON.stringify(filas);
  }
}

const reportero: Reportero = new ReporteroConsola();
console.log(reportero.reportar("3 pruebas aprobadas"));

const exportadores: ExportadorArchivo[] = [new ExportadorCsv("resultados.csv"), new ExportadorJson("resultados.json")];
for (const exportador of exportadores) {
  console.log(exportador.exportar(["login,aprobada", "busqueda,fallida"]));
}

// @ts-expect-error: TS2511, no se puede crear una instancia de una clase abstracta
new ExportadorArchivo("x.txt");
```

```bash
[consola] 3 pruebas aprobadas
resultados.csv:
login,aprobada
busqueda,fallida
resultados.json:
["login,aprobada","busqueda,fallida"]
```

`ExportadorArchivo[]` contiene instancias de clases distintas, y el ciclo las trata a todas de la misma manera. Esto es **polimorfismo**: una interfaz, muchas implementaciones.

> **Nota:** La línea con `@ts-expect-error` se ejecuta de todos modos, porque `abstract` se borra al ejecutar: JavaScript no tiene clases abstractas. Solo TypeScript impide la instanciación.

| Pregunta | Interfaz | Clase abstracta |
|---|---|---|
| ¿Contiene código real? | No | Sí |
| ¿Existe en tiempo de ejecución? | No, se borra por completo | Sí, como una clase normal |
| ¿Cuántas por clase? | Muchas (`implements A, B`) | Una (`extends`) |
| Úsala para | Contratos entre partes del sistema | Compartir código entre una familia de clases |

#### Getters y setters

Un **getter** (`get`) es un método que se lee como si fuera una propiedad; un **setter** (`set`) es un método que se ejecuta cuando se asigna una propiedad. Permiten que una clase calcule valores bajo demanda y valide los cambios:

```ts
// src/modulo-4/getters-setters.ts
class PoliticaReintentos {
  #maxReintentos: number = 0;

  constructor(private readonly retrasoBaseMs: number) {}

  get maxReintentos(): number {
    return this.#maxReintentos;
  }

  // El setter valida cada asignación.
  set maxReintentos(valor: number) {
    if (!Number.isInteger(valor) || valor < 0 || valor > 5) {
      throw new RangeError(`maxReintentos debe ser un entero de 0 a 5; se recibió ${valor}`);
    }
    this.#maxReintentos = valor;
  }

  // Un getter sin setter es de solo lectura, y se calcula cada vez que se lee.
  get esperaTotalMs(): number {
    let total: number = 0;
    for (let intento: number = 1; intento <= this.#maxReintentos; intento++) {
      total += this.retrasoBaseMs * intento;
    }
    return total;
  }
}

const politica: PoliticaReintentos = new PoliticaReintentos(100);
politica.maxReintentos = 3; // Parece una asignación, pero ejecuta el setter.
console.log(politica.maxReintentos, politica.esperaTotalMs);

try {
  politica.maxReintentos = 10;
} catch (error) {
  if (error instanceof RangeError) console.log(error.message);
}

try {
  // @ts-expect-error: TS2540, esperaTotalMs no tiene setter, así que es de solo lectura
  politica.esperaTotalMs = 0;
} catch (error) {
  if (error instanceof TypeError) console.log(error.message);
}
```

```bash
3 600
maxReintentos debe ser un entero de 0 a 5; se recibió 10
Cannot set property esperaTotalMs of #<PoliticaReintentos> which has only a getter
```

Un getter sin setter queda protegido dos veces: TypeScript reporta la asignación en tiempo de compilación, y en modo estricto el motor también lanza un `TypeError` en tiempo de ejecución.

---

### 4.5 Un Page Object Model tipado y reutilizable

#### Qué es un Page Object

**Concepto.** Un **Page Object** es una clase que representa una página (o un componente) de la aplicación. Oculta **cómo** interactuar con la página (selectores, clics, esperas) detrás de métodos que describen **qué** hace el usuario: `paginaLogin.iniciarSesion("ana", "secreto")`. Así, las pruebas se leen como escenarios de negocio, y cuando cambia un selector, lo corriges en un solo lugar en vez de en cada prueba.

| Sin POM | Con POM |
|---|---|
| Selectores repetidos en cada prueba | Cada selector se define una vez, en la clase de su página |
| Un cambio en la UI rompe decenas de pruebas | Un cambio en la UI se corrige en una sola clase |
| Las pruebas describen clics y campos | Las pruebas describen las intenciones del usuario |

#### Un navegador falso para practicar sin Playwright

Para que todos los ejemplos se puedan ejecutar sin un navegador, este módulo define una pequeña imitación en memoria de `Page` y `Locator` de Playwright. Los nombres y las firmas de los métodos siguen a los reales, así que los page objects que escribas aquí pasan a Playwright real casi sin cambios.

```ts
// src/modulo-4/navegador-falso.ts
// El subconjunto de Locator de Playwright que usa este módulo.
export interface Locator {
  click(): Promise<void>;
  fill(value: string): Promise<void>;
  textContent(): Promise<string | null>;
  isVisible(): Promise<boolean>;
}

// El subconjunto de Page de Playwright que usa este módulo.
export interface Page {
  goto(url: string): Promise<void>;
  locator(selector: string): Locator;
  url(): string;
}

// Lo que contiene el sitio falso: para cada URL, el texto de cada selector.
export type SitioFalso = { [url: string]: { [selector: string]: string } };

export class PaginaFalsa implements Page {
  readonly acciones: string[] = [];
  #urlActual: string = "about:blank";
  #valores: { [selector: string]: string } = {};

  constructor(
    private readonly sitio: SitioFalso,
    // Hacer clic en uno de estos selectores navega a la URL indicada.
    private readonly enlaces: { [selector: string]: string } = {},
  ) {}

  async goto(url: string): Promise<void> {
    this.acciones.push(`goto ${url}`);
    this.#urlActual = url;
  }

  url(): string {
    return this.#urlActual;
  }

  locator(selector: string): Locator {
    // Las funciones flecha mantienen "this" apuntando a la PaginaFalsa (Módulo 1).
    return {
      click: async (): Promise<void> => {
        this.acciones.push(`click ${selector}`);
        const destino: string | undefined = this.enlaces[selector];
        if (destino !== undefined) this.#urlActual = destino;
      },
      fill: async (valor: string): Promise<void> => {
        this.acciones.push(`fill ${selector}`);
        this.#valores[selector] = valor;
      },
      textContent: async (): Promise<string | null> => this.sitio[this.#urlActual]?.[selector] ?? null,
      isVisible: async (): Promise<boolean> => this.sitio[this.#urlActual]?.[selector] !== undefined,
    };
  }
}
```

Este archivo solo define código; al ejecutarlo no imprime nada.

- `async` delante de una función hace que devuelva una **promesa**: su resultado llega después, y quien la llama debe esperarla con `await` (el Módulo 1 presentó la idea; el Módulo 5 la explica a fondo). Toda interacción con un navegador real es asíncrona, así que todos los métodos de un page object son `async`.
- `this.sitio[this.#urlActual]?.[selector]` usa encadenamiento opcional sobre el acceso con corchetes: si la URL es desconocida, el resultado es `undefined` en lugar de una falla.
- Los métodos conservan los nombres reales de Playwright (`goto`, `locator`, `click`, `fill`, `textContent`, `isVisible`), y por eso también los registros de `acciones` usan esos nombres.

**Cómo se corresponde con Playwright real:**

| Este módulo | Playwright real |
|---|---|
| `import { type Page, type Locator } from "./navegador-falso.ts"` | `import { type Page, type Locator } from "@playwright/test"` |
| `page.goto(url)` devuelve `Promise<void>` | Devuelve `Promise<Response \| null>`, la respuesta HTTP de la navegación |
| `locator.textContent()` devuelve `Promise<string \| null>` | Igual |
| `new PaginaFalsa(sitio)` | Playwright crea la `page` por ti y la pasa a cada prueba como fixture: `test("...", async ({ page }) => { ... })` |

#### La página base y las páginas concretas

```ts
// src/modulo-4/pom.ts
import { PaginaFalsa, type Locator, type Page } from "./navegador-falso.ts";

// La clase base: comportamiento compartido por todas las páginas.
abstract class PaginaBase {
  // Cada página debe indicar dónde vive.
  protected abstract readonly ruta: string;

  constructor(
    protected readonly page: Page,
    protected readonly urlBase: string,
  ) {}

  async abrir(): Promise<this> {
    await this.page.goto(`${this.urlBase}${this.ruta}`);
    return this;
  }

  esActual(): boolean {
    return this.page.url() === `${this.urlBase}${this.ruta}`;
  }

  protected async leerTexto(locator: Locator): Promise<string> {
    // Normaliza null y los espacios en un solo lugar (Módulo 2).
    return ((await locator.textContent()) ?? "").replace(/\s+/g, " ").trim();
  }
}

class PaginaLogin extends PaginaBase {
  protected readonly ruta: string = "/login";

  // Locators como getters: se crean bajo demanda y se definen en un solo lugar.
  private get campoUsuario(): Locator {
    return this.page.locator("#usuario");
  }
  private get campoContrasena(): Locator {
    return this.page.locator("#contrasena");
  }
  private get botonEntrar(): Locator {
    return this.page.locator("#boton-login");
  }

  // Una intención del usuario, no una lista de clics. Devuelve la página siguiente.
  async iniciarSesion(usuario: string, contrasena: string): Promise<PaginaPanel> {
    await this.campoUsuario.fill(usuario);
    await this.campoContrasena.fill(contrasena);
    await this.botonEntrar.click();
    return new PaginaPanel(this.page, this.urlBase);
  }
}

class PaginaPanel extends PaginaBase {
  protected readonly ruta: string = "/panel";

  async mensajeBienvenida(): Promise<string> {
    return this.leerTexto(this.page.locator("[data-testid=bienvenida]"));
  }
}

// Una "prueba", escrita solo con intenciones del usuario.
const URL_BASE: string = "https://shop.example.com";
const paginaFalsa: PaginaFalsa = new PaginaFalsa(
  {
    [`${URL_BASE}/login`]: { "#usuario": "", "#contrasena": "", "#boton-login": "Entrar" },
    [`${URL_BASE}/panel`]: { "[data-testid=bienvenida]": "  ¡Bienvenida de nuevo,\n  Ana!  " },
  },
  { "#boton-login": `${URL_BASE}/panel` },
);

const paginaLogin: PaginaLogin = await new PaginaLogin(paginaFalsa, URL_BASE).abrir();
const panel: PaginaPanel = await paginaLogin.iniciarSesion("ana", "s3cr3t");

console.log(panel.esActual());
console.log(await panel.mensajeBienvenida());
console.log(paginaFalsa.acciones);
```

```bash
true
¡Bienvenida de nuevo, Ana!
[
  'goto https://shop.example.com/login',
  'fill #usuario',
  'fill #contrasena',
  'click #boton-login'
]
```

Las decisiones de diseño, una por una:

- **`abstract class PaginaBase`**: el código compartido (`abrir`, `esActual`, `leerTexto`) existe una sola vez. `ruta` es abstracta, así que olvidarla en una página nueva es un error de compilación.
- **`protected readonly page`**: las subclases pueden usar la página; las pruebas no pueden acceder a ella, lo que las obliga a usar los métodos del page object. Se llama `page`, igual que en Playwright.
- **`Promise<this>` en `abrir()`**: `await new PaginaLogin(...).abrir()` devuelve una `PaginaLogin`, no una `PaginaBase`, así que la siguiente llamada (`iniciarSesion`) está disponible con autocompletado completo.
- **`iniciarSesion` devuelve `PaginaPanel`**: la navegación queda modelada en los tipos. La prueba no puede llamar por error métodos del panel sobre la página de inicio de sesión.
- **`await` en el nivel superior** funciona porque el proyecto es un módulo ES (Módulo 0).

> **Caso de uso para SDET:** Esta es la estructura de una suite real de Playwright: una carpeta `pages/` con una clase por página, una clase base para el comportamiento compartido y pruebas que llaman métodos a nivel de intención. El Módulo 5 agrega esperas robustas y manejo de errores; el Módulo 8 muestra cómo conectar los page objects a los fixtures de Playwright.

---

### Ejercicios del módulo 4

Ocho ejercicios. Cada solución incluye verificaciones con `assert`: una solución correcta se ejecuta sin errores e imprime un mensaje de confirmación.

#### Ejercicio 1: resumir resultados con desestructuración y firmas de índice

Escribe `resumirResultados(resultados: Record<string, "aprobada" | "fallida" | "omitida">)`, que devuelve un objeto `{ total: number; aprobadas: number; fallidas: number; pruebasFallidas: string[] }`. Usa `Object.entries` con desestructuración en el ciclo.

**Resultados esperados** para `{ login: "aprobada", busqueda: "fallida", pago: "aprobada", perfil: "omitida", cerrarSesion: "fallida" }`:

| Propiedad | Valor |
|---|---|
| `total` | `5` |
| `aprobadas` | `2` |
| `fallidas` | `2` |
| `pruebasFallidas` | `["busqueda", "cerrarSesion"]` |

Para un objeto vacío, cada número es `0` y `pruebasFallidas` es `[]`.

<details>
<summary>Solución</summary>

```ts
// src/modulo-4/ejercicio-1.ts
import assert from "node:assert/strict";

type Estado = "aprobada" | "fallida" | "omitida";

interface Resumen {
  total: number;
  aprobadas: number;
  fallidas: number;
  pruebasFallidas: string[];
}

function resumirResultados(resultados: Record<string, Estado>): Resumen {
  const resumen: Resumen = { total: 0, aprobadas: 0, fallidas: 0, pruebasFallidas: [] };

  for (const [nombrePrueba, estado] of Object.entries(resultados)) {
    resumen.total++;
    if (estado === "aprobada") resumen.aprobadas++;
    if (estado === "fallida") {
      resumen.fallidas++;
      resumen.pruebasFallidas.push(nombrePrueba);
    }
  }
  return resumen;
}

assert.deepEqual(
  resumirResultados({ login: "aprobada", busqueda: "fallida", pago: "aprobada", perfil: "omitida", cerrarSesion: "fallida" }),
  { total: 5, aprobadas: 2, fallidas: 2, pruebasFallidas: ["busqueda", "cerrarSesion"] },
);
assert.deepEqual(resumirResultados({}), { total: 0, aprobadas: 0, fallidas: 0, pruebasFallidas: [] });
console.log("resumirResultados cuenta cada estado");
```

`Object.entries` devuelve las claves en orden de inserción, por eso `pruebasFallidas` conserva el orden del objeto original.

</details>

#### Ejercicio 2: `congelarProfundo`

`Object.freeze` es superficial. Escribe `congelarProfundo(valor: unknown): void`, que congela un objeto **y cada objeto anidado dentro de él**, a cualquier profundidad, incluidos los objetos dentro de arreglos. Los primitivos se ignoran.

**Resultados esperados** para `const config = { urlBase: "https://x.com", reintentos: 2, viewport: { ancho: 1280 }, usuarios: [{ nombre: "Ana" }] }` después de `congelarProfundo(config)`:

| Verificación | Resultado |
|---|---|
| `Object.isFrozen(config)` | `true` |
| `Object.isFrozen(config.viewport)` | `true` |
| `Object.isFrozen(config.usuarios)` | `true` |
| `Object.isFrozen(config.usuarios[0])` | `true` |
| Asignar `config.viewport.ancho = 1` | Lanza `TypeError` |
| `congelarProfundo(42)` | No hace nada, sin error |

<details>
<summary>Solución</summary>

```ts
// src/modulo-4/ejercicio-2.ts
import assert from "node:assert/strict";

function congelarProfundo(valor: unknown): void {
  // Los primitivos (y null) no se pueden congelar y no contienen nada que congelar.
  if (typeof valor !== "object" || valor === null) return;

  // Congela primero a los hijos y después al objeto mismo.
  // Object.values también funciona con arreglos: devuelve sus elementos.
  for (const hijo of Object.values(valor)) {
    congelarProfundo(hijo);
  }
  Object.freeze(valor);
}

const config = {
  urlBase: "https://x.com",
  reintentos: 2,
  viewport: { ancho: 1280 },
  usuarios: [{ nombre: "Ana" }],
};

congelarProfundo(config);

assert.equal(Object.isFrozen(config), true);
assert.equal(Object.isFrozen(config.viewport), true);
assert.equal(Object.isFrozen(config.usuarios), true);
assert.equal(Object.isFrozen(config.usuarios[0]), true);
assert.throws(() => {
  config.viewport.ancho = 1;
}, TypeError);
assert.doesNotThrow(() => congelarProfundo(42));
console.log("congelarProfundo protege todos los niveles");
```

`congelarProfundo` se llama a sí misma para cada hijo: esto es **recursión** (la pila de llamadas del Módulo 1). A diferencia del ejemplo de recursión infinita del Módulo 1, siempre termina, porque cada llamada baja un nivel dentro de datos finitos.

> **Nota:** Si un objeto contiene una referencia a sí mismo (un **ciclo**), esta versión lo visita una y otra vez, y termina con `RangeError: Maximum call stack size exceeded`. Para soportar ciclos, congela cada objeto **antes** de visitar a sus hijos, y regresa de inmediato cuando `Object.isFrozen(valor)` ya sea `true`.

</details>

#### Ejercicio 3: un contrato de reporteros

Define una interfaz `ReporteroPruebas` con dos métodos: `alTerminarPrueba(nombre: string, estado: "aprobada" | "fallida", duracionMs: number): void` y `resumen(): string`. Impleméntala dos veces:

1. `ReporteroTexto`: `resumen()` devuelve `"aprobadas: 2, fallidas: 1 (1500 ms)"`.
2. `ReporteroJson`: `resumen()` devuelve el texto JSON `{"aprobadas":2,"fallidas":1,"duracionMs":1500,"fallos":["busqueda"]}`.

Después escribe `ejecutarSuite(reporteros: ReporteroPruebas[])`, que envía los mismos tres resultados a cada reportero: `login` aprobada en 500 ms, `busqueda` fallida en 700 ms, `cerrarSesion` aprobada en 300 ms.

<details>
<summary>Solución</summary>

```ts
// src/modulo-4/ejercicio-3.ts
import assert from "node:assert/strict";

type Resultado = "aprobada" | "fallida";

interface ReporteroPruebas {
  alTerminarPrueba(nombre: string, estado: Resultado, duracionMs: number): void;
  resumen(): string;
}

class ReporteroTexto implements ReporteroPruebas {
  #aprobadas: number = 0;
  #fallidas: number = 0;
  #duracionMs: number = 0;

  alTerminarPrueba(_nombre: string, estado: Resultado, duracionMs: number): void {
    if (estado === "aprobada") this.#aprobadas++;
    else this.#fallidas++;
    this.#duracionMs += duracionMs;
  }

  resumen(): string {
    return `aprobadas: ${this.#aprobadas}, fallidas: ${this.#fallidas} (${this.#duracionMs} ms)`;
  }
}

class ReporteroJson implements ReporteroPruebas {
  #aprobadas: number = 0;
  #fallidas: number = 0;
  #duracionMs: number = 0;
  #fallos: string[] = [];

  alTerminarPrueba(nombre: string, estado: Resultado, duracionMs: number): void {
    if (estado === "aprobada") {
      this.#aprobadas++;
    } else {
      this.#fallidas++;
      this.#fallos.push(nombre);
    }
    this.#duracionMs += duracionMs;
  }

  resumen(): string {
    return JSON.stringify({
      aprobadas: this.#aprobadas,
      fallidas: this.#fallidas,
      duracionMs: this.#duracionMs,
      fallos: this.#fallos,
    });
  }
}

function ejecutarSuite(reporteros: ReporteroPruebas[]): void {
  const resultados: { nombre: string; estado: Resultado; duracionMs: number }[] = [
    { nombre: "login", estado: "aprobada", duracionMs: 500 },
    { nombre: "busqueda", estado: "fallida", duracionMs: 700 },
    { nombre: "cerrarSesion", estado: "aprobada", duracionMs: 300 },
  ];
  for (const { nombre, estado, duracionMs } of resultados) {
    for (const reportero of reporteros) {
      reportero.alTerminarPrueba(nombre, estado, duracionMs);
    }
  }
}

const texto: ReporteroTexto = new ReporteroTexto();
const json: ReporteroJson = new ReporteroJson();
ejecutarSuite([texto, json]);

assert.equal(texto.resumen(), "aprobadas: 2, fallidas: 1 (1500 ms)");
assert.equal(json.resumen(), '{"aprobadas":2,"fallidas":1,"duracionMs":1500,"fallos":["busqueda"]}');
console.log("Ambos reporteros cumplen el mismo contrato");
```

El guion bajo en `_nombre` es una convención que significa "el contrato exige este parámetro, pero esta implementación no lo usa".

`ejecutarSuite` depende solo de la interfaz `ReporteroPruebas`. Mañana puedes agregar un reportero HTML sin tocar `ejecutarSuite`: así es exactamente como está diseñado el sistema de reporteros de Playwright.

</details>

#### Ejercicio 4: un formateador de duraciones con sobrecargas

Escribe `formatearDuracion` con dos sobrecargas:

- `formatearDuracion(ms: number): string`
- `formatearDuracion(ms: number[]): string[]`

Regla de formato: por debajo de 1000 ms, `"<n> ms"`; desde 1000 ms, segundos con dos decimales, `"<n.nn> s"`. Los valores negativos lanzan un `RangeError`.

**Resultados esperados:**

| Llamada | Resultado |
|---|---|
| `formatearDuracion(250)` | `"250 ms"` |
| `formatearDuracion(1000)` | `"1.00 s"` |
| `formatearDuracion(12345)` | `"12.35 s"` |
| `formatearDuracion([80, 1500])` | `["80 ms", "1.50 s"]` |
| `formatearDuracion(-1)` | `RangeError` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-4/ejercicio-4.ts
import assert from "node:assert/strict";

function formatearUna(ms: number): string {
  if (ms < 0) throw new RangeError(`La duración no puede ser negativa: ${ms}`);
  return ms < 1000 ? `${ms} ms` : `${(ms / 1000).toFixed(2)} s`;
}

function formatearDuracion(ms: number): string;
function formatearDuracion(ms: number[]): string[];
function formatearDuracion(ms: number | number[]): string | string[] {
  return typeof ms === "number" ? formatearUna(ms) : ms.map(formatearUna);
}

// Los tipos de retorno son precisos: sin uniones ni verificaciones extra.
const una: string = formatearDuracion(250);
const lista: string[] = formatearDuracion([80, 1500]);

assert.equal(una, "250 ms");
assert.equal(formatearDuracion(1000), "1.00 s");
assert.equal(formatearDuracion(12345), "12.35 s");
assert.deepEqual(lista, ["80 ms", "1.50 s"]);
assert.throws(() => formatearDuracion(-1), RangeError);
console.log("formatearDuracion devuelve tipos precisos");
```

`ms.map(formatearUna)` pasa la función misma como callback. Aquí es seguro porque `formatearUna` no usa `this` (Módulo 1).

</details>

#### Ejercicio 5: una fábrica de datos de prueba con valores por defecto y parámetros rest

Escribe `crearPedido(opciones: OpcionesPedido, ...articulos: ArticuloPedido[]): Pedido`:

- `OpcionesPedido` tiene `cliente: string` (obligatorio), y los opcionales `moneda` (por defecto `"USD"`) y `urgente` (por defecto `false`).
- `ArticuloPedido` es `{ sku: string; precioCentavos: number; cantidad?: number }`, donde `cantidad` vale `1` por defecto.
- `Pedido` contiene `cliente`, `moneda`, `urgente`, `articulos` (cada uno con su `cantidad` final) y `totalCentavos`. Los pedidos urgentes suman 1500 centavos.
- Si no hay artículos, lanza un `Error` con el mensaje `"Un pedido necesita al menos un artículo"`.

**Resultados esperados:**

| Llamada | `totalCentavos` | `moneda` | `urgente` |
|---|---|---|---|
| `crearPedido({ cliente: "Ana" }, { sku: "A", precioCentavos: 1000 })` | `1000` | `"USD"` | `false` |
| `crearPedido({ cliente: "Luis", moneda: "EUR", urgente: true }, { sku: "A", precioCentavos: 1000, cantidad: 2 }, { sku: "B", precioCentavos: 250 })` | `3750` | `"EUR"` | `true` |
| `crearPedido({ cliente: "Mia" })` | Error | | |

<details>
<summary>Solución</summary>

```ts
// src/modulo-4/ejercicio-5.ts
import assert from "node:assert/strict";

interface OpcionesPedido {
  cliente: string;
  moneda?: string;
  urgente?: boolean;
}

interface ArticuloPedido {
  sku: string;
  precioCentavos: number;
  cantidad?: number;
}

interface Pedido {
  cliente: string;
  moneda: string;
  urgente: boolean;
  articulos: Required<ArticuloPedido>[];
  totalCentavos: number;
}

const CARGO_URGENTE_CENTAVOS: number = 1500;

function crearPedido({ cliente, moneda = "USD", urgente = false }: OpcionesPedido, ...articulos: ArticuloPedido[]): Pedido {
  if (articulos.length === 0) {
    throw new Error("Un pedido necesita al menos un artículo");
  }

  // Completa la cantidad por defecto de cada artículo.
  const articulosFinales: Required<ArticuloPedido>[] = articulos.map(({ sku, precioCentavos, cantidad = 1 }) => ({
    sku,
    precioCentavos,
    cantidad,
  }));

  let totalCentavos: number = urgente ? CARGO_URGENTE_CENTAVOS : 0;
  for (const { precioCentavos, cantidad } of articulosFinales) {
    totalCentavos += precioCentavos * cantidad;
  }

  return { cliente, moneda, urgente, articulos: articulosFinales, totalCentavos };
}

const simple: Pedido = crearPedido({ cliente: "Ana" }, { sku: "A", precioCentavos: 1000 });
assert.equal(simple.totalCentavos, 1000);
assert.equal(simple.moneda, "USD");
assert.equal(simple.urgente, false);
assert.equal(simple.articulos[0]?.cantidad, 1);

const urgente: Pedido = crearPedido(
  { cliente: "Luis", moneda: "EUR", urgente: true },
  { sku: "A", precioCentavos: 1000, cantidad: 2 },
  { sku: "B", precioCentavos: 250 },
);
assert.equal(urgente.totalCentavos, 3750);
assert.equal(urgente.moneda, "EUR");
assert.equal(urgente.urgente, true);

assert.throws(() => crearPedido({ cliente: "Mia" }), { message: "Un pedido necesita al menos un artículo" });
console.log("crearPedido aplica todos los valores por defecto");
```

- `Required<ArticuloPedido>` es un tipo integrado que vuelve obligatoria cada propiedad opcional: después de completar los valores por defecto, cada artículo realmente tiene una `cantidad`. El Módulo 7 muestra cómo se construye `Required`.
- La función flecha dentro de `map` devuelve un objeto literal, por eso va entre paréntesis: `=> ({ ... })`. Sin ellos, las llaves se interpretarían como el cuerpo de la función.

</details>

#### Ejercicio 6: una clase de dominio para el carrito de compras

Escribe una clase `CarritoCompras` que modele las reglas de negocio que verifican tus pruebas de UI:

- Estado privado con campos `#`.
- `agregarArticulo(sku: string, precioCentavos: number, cantidad: number = 1): this`, que suma la cantidad si el SKU ya existe. `precioCentavos` y `cantidad` deben ser enteros positivos; de lo contrario, lanza un `RangeError`.
- `quitarArticulo(sku: string): boolean`, que devuelve `true` si el artículo existía.
- Getter `cantidadArticulos`: la suma de todas las cantidades.
- Getter `subtotalCentavos`.
- Getter y setter `porcentajeDescuento`: un entero de 0 a 100; de lo contrario, `RangeError`.
- Getter `totalCentavos`: el subtotal menos el descuento, redondeado al centavo más cercano.

**Resultados esperados:**

| Pasos | Verificación | Resultado |
|---|---|---|
| `agregarArticulo("A", 1000, 2).agregarArticulo("B", 550)` | `cantidadArticulos` / `subtotalCentavos` | `3` / `2550` |
| Después `agregarArticulo("A", 1000)` | `cantidadArticulos` | `4` |
| Después `porcentajeDescuento = 10` | `totalCentavos` | `3195` |
| Después `quitarArticulo("B")` | Devuelve / `totalCentavos` | `true` / `2700` |
| `quitarArticulo("Z")` | Devuelve | `false` |
| `porcentajeDescuento = 150` | — | `RangeError` |
| `agregarArticulo("C", -5)` | — | `RangeError` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-4/ejercicio-6.ts
import assert from "node:assert/strict";

class CarritoCompras {
  #articulos: { [sku: string]: { precioCentavos: number; cantidad: number } } = {};
  #porcentajeDescuento: number = 0;

  agregarArticulo(sku: string, precioCentavos: number, cantidad: number = 1): this {
    if (!Number.isInteger(precioCentavos) || precioCentavos <= 0) {
      throw new RangeError(`Precio inválido para ${sku}: ${precioCentavos}`);
    }
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
      throw new RangeError(`Cantidad inválida para ${sku}: ${cantidad}`);
    }

    const existente: { precioCentavos: number; cantidad: number } | undefined = this.#articulos[sku];
    if (existente === undefined) {
      this.#articulos[sku] = { precioCentavos, cantidad };
    } else {
      existente.cantidad += cantidad;
    }
    return this;
  }

  quitarArticulo(sku: string): boolean {
    if (!Object.hasOwn(this.#articulos, sku)) return false;
    delete this.#articulos[sku];
    return true;
  }

  get cantidadArticulos(): number {
    let cuenta: number = 0;
    for (const { cantidad } of Object.values(this.#articulos)) cuenta += cantidad;
    return cuenta;
  }

  get subtotalCentavos(): number {
    let subtotal: number = 0;
    for (const { precioCentavos, cantidad } of Object.values(this.#articulos)) subtotal += precioCentavos * cantidad;
    return subtotal;
  }

  get porcentajeDescuento(): number {
    return this.#porcentajeDescuento;
  }

  set porcentajeDescuento(valor: number) {
    if (!Number.isInteger(valor) || valor < 0 || valor > 100) {
      throw new RangeError(`El descuento debe ser un entero de 0 a 100; se recibió ${valor}`);
    }
    this.#porcentajeDescuento = valor;
  }

  get totalCentavos(): number {
    return Math.round(this.subtotalCentavos * (1 - this.#porcentajeDescuento / 100));
  }
}

const carrito: CarritoCompras = new CarritoCompras();
carrito.agregarArticulo("A", 1000, 2).agregarArticulo("B", 550);
assert.equal(carrito.cantidadArticulos, 3);
assert.equal(carrito.subtotalCentavos, 2550);

carrito.agregarArticulo("A", 1000);
assert.equal(carrito.cantidadArticulos, 4);

carrito.porcentajeDescuento = 10;
assert.equal(carrito.totalCentavos, 3195);

assert.equal(carrito.quitarArticulo("B"), true);
assert.equal(carrito.totalCentavos, 2700);
assert.equal(carrito.quitarArticulo("Z"), false);

assert.throws(() => {
  carrito.porcentajeDescuento = 150;
}, RangeError);
assert.throws(() => carrito.agregarArticulo("C", -5), RangeError);
console.log("CarritoCompras aplica todas las reglas de negocio");
```

`delete this.#articulos[sku]` elimina una propiedad de un objeto. Para colecciones que cambian seguido, el `Map` del Módulo 3 suele encajar mejor; aquí se usa un objeto para practicar las firmas de índice.

> **Caso de uso para SDET:** Una clase de dominio como esta es un **oráculo de pruebas** (test oracle): tu prueba de UI agrega productos a través de la página, y el modelo del carrito calcula lo que la página **debería** mostrar. Comparar ambos detecta errores de cálculo en la aplicación.

</details>

#### Ejercicio 7: una familia abstracta de notificaciones

Escribe una clase abstracta `Notificacion` con:

- Un constructor que recibe `destinatario: string` como propiedad de parámetro `protected readonly`.
- Un método abstracto `protected formatear(mensaje: string): string`.
- Un getter abstracto `canal` que devuelve un string.
- Un método concreto `enviar(mensaje: string): string`, que devuelve `"[<canal>] para <destinatario>: <mensaje formateado>"`.

Después escribe dos subclases:

- `NotificacionCorreo`: canal `"correo"`; el formato agrega una firma: `"<mensaje> -- Bot de QA"`.
- `NotificacionSms`: canal `"sms"`; el formato recorta el mensaje a un máximo de 20 caracteres, terminando con `"..."` cuando se recortó.

**Resultados esperados:**

| Llamada | Resultado |
|---|---|
| `new NotificacionCorreo("ana@example.com").enviar("Build exitoso")` | `"[correo] para ana@example.com: Build exitoso -- Bot de QA"` |
| `new NotificacionSms("+15550100").enviar("Build exitoso")` | `"[sms] para +15550100: Build exitoso"` |
| `new NotificacionSms("+15550100").enviar("Falló el build: 3 pruebas rotas")` | `"[sms] para +15550100: Falló el build: 3..."` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-4/ejercicio-7.ts
import assert from "node:assert/strict";

abstract class Notificacion {
  constructor(protected readonly destinatario: string) {}

  protected abstract formatear(mensaje: string): string;
  abstract get canal(): string;

  // Template method: el algoritmo es fijo; las subclases completan los pasos variables.
  enviar(mensaje: string): string {
    return `[${this.canal}] para ${this.destinatario}: ${this.formatear(mensaje)}`;
  }
}

class NotificacionCorreo extends Notificacion {
  get canal(): string {
    return "correo";
  }

  protected formatear(mensaje: string): string {
    return `${mensaje} -- Bot de QA`;
  }
}

class NotificacionSms extends Notificacion {
  static readonly LONGITUD_MAXIMA: number = 20;

  get canal(): string {
    return "sms";
  }

  protected formatear(mensaje: string): string {
    if (mensaje.length <= NotificacionSms.LONGITUD_MAXIMA) return mensaje;
    // Deja espacio para los tres puntos dentro del límite.
    return `${mensaje.slice(0, NotificacionSms.LONGITUD_MAXIMA - 3)}...`;
  }
}

assert.equal(
  new NotificacionCorreo("ana@example.com").enviar("Build exitoso"),
  "[correo] para ana@example.com: Build exitoso -- Bot de QA",
);
assert.equal(new NotificacionSms("+15550100").enviar("Build exitoso"), "[sms] para +15550100: Build exitoso");
assert.equal(
  new NotificacionSms("+15550100").enviar("Falló el build: 3 pruebas rotas"),
  "[sms] para +15550100: Falló el build: 3...",
);

// Polimorfismo: la misma llamada, distinto comportamiento.
const notificaciones: Notificacion[] = [new NotificacionCorreo("qa@example.com"), new NotificacionSms("+15550199")];
for (const notificacion of notificaciones) {
  assert.ok(notificacion.enviar("Despliegue listo").startsWith(`[${notificacion.canal}]`));
}
console.log("Cada notificación sigue la plantilla");
```

`assert.ok(valor)` pasa cuando `valor` es truthy.

</details>

#### Ejercicio 8: un mini framework POM

Usando `navegador-falso.ts` de la sección 4.5, construye un pequeño framework de page objects para un flujo de búsqueda de productos.

1. Una `PaginaBase` abstracta con: una `protected readonly page`, una `protected readonly urlBase`, una `ruta` abstracta, `abrir(): Promise<this>` y una función auxiliar protegida `leerTexto(selector: string): Promise<string>` que normaliza los espacios y trata `null` como `""`.
2. `PaginaBusqueda` (ruta `/busqueda`) con `buscar(termino: string): Promise<PaginaResultados>`: llena `#campo-busqueda` y hace clic en `#boton-buscar`.
3. `PaginaResultados` (ruta `/resultados`) con `cantidadResultados(): Promise<number>`, que lee `[data-testid=cantidad-resultados]` (un texto como `"  3 resultados encontrados "`) y extrae el número con una expresión regular, lanzando un `Error` si no hay número; y `primerTitulo(): Promise<string>`, que lee `[data-testid=resultado-0]`.
4. Una "prueba" que abre la página de búsqueda, busca `"teclado"` y verifica: la cantidad es `3`, el primer título es `"Teclado Mecánico"`, la URL actual termina en `/resultados` y las acciones registradas son exactamente: goto a la búsqueda, fill del campo y click del botón.

<details>
<summary>Solución</summary>

```ts
// src/modulo-4/ejercicio-8.ts
import assert from "node:assert/strict";
import { PaginaFalsa, type Page } from "./navegador-falso.ts";

abstract class PaginaBase {
  protected abstract readonly ruta: string;

  constructor(
    protected readonly page: Page,
    protected readonly urlBase: string,
  ) {}

  async abrir(): Promise<this> {
    await this.page.goto(this.urlBase + this.ruta);
    return this;
  }

  protected async leerTexto(selector: string): Promise<string> {
    const crudo: string | null = await this.page.locator(selector).textContent();
    return (crudo ?? "").replace(/\s+/g, " ").trim();
  }
}

class PaginaBusqueda extends PaginaBase {
  protected readonly ruta: string = "/busqueda";

  async buscar(termino: string): Promise<PaginaResultados> {
    await this.page.locator("#campo-busqueda").fill(termino);
    await this.page.locator("#boton-buscar").click();
    return new PaginaResultados(this.page, this.urlBase);
  }
}

class PaginaResultados extends PaginaBase {
  protected readonly ruta: string = "/resultados";

  async cantidadResultados(): Promise<number> {
    const texto: string = await this.leerTexto("[data-testid=cantidad-resultados]");
    const coincidencia: RegExpMatchArray | null = texto.match(/(?<cantidad>\d+)/);
    if (coincidencia === null || coincidencia.groups === undefined) {
      throw new Error(`No hay cantidad de resultados en "${texto}"`);
    }
    return Number(coincidencia.groups.cantidad);
  }

  async primerTitulo(): Promise<string> {
    return this.leerTexto("[data-testid=resultado-0]");
  }
}

const URL_BASE: string = "https://shop.example.com";
const paginaFalsa: PaginaFalsa = new PaginaFalsa(
  {
    [`${URL_BASE}/busqueda`]: { "#campo-busqueda": "", "#boton-buscar": "Buscar" },
    [`${URL_BASE}/resultados`]: {
      "[data-testid=cantidad-resultados]": "  3 resultados encontrados ",
      "[data-testid=resultado-0]": "\n  Teclado   Mecánico ",
    },
  },
  { "#boton-buscar": `${URL_BASE}/resultados` },
);

// La prueba: solo intenciones del usuario.
const paginaBusqueda: PaginaBusqueda = await new PaginaBusqueda(paginaFalsa, URL_BASE).abrir();
const resultados: PaginaResultados = await paginaBusqueda.buscar("teclado");

assert.equal(await resultados.cantidadResultados(), 3);
assert.equal(await resultados.primerTitulo(), "Teclado Mecánico");
assert.ok(paginaFalsa.url().endsWith("/resultados"));
assert.deepEqual(paginaFalsa.acciones, [
  "goto https://shop.example.com/busqueda",
  "fill #campo-busqueda",
  "click #boton-buscar",
]);
console.log("Flujo de búsqueda verificado mediante page objects");
```

Observa lo que la prueba **no** contiene: ni selectores, ni manejo de espacios, ni expresiones regulares. Si la cantidad de resultados se mueve a otro elemento, solo cambia `PaginaResultados`.

</details>

---

## Módulo 5: Asincronía, concurrencia y manejo robusto de errores

Casi todo lo que hace una prueba automatizada implica **esperar**: a que cargue una página, a que aparezca un botón, a que responda una API. El Módulo 1 mostró la maquinaria que hay debajo: un solo hilo, un bucle de eventos (Event Loop) y colas de tareas y microtareas. Este módulo enseña las herramientas construidas sobre esa maquinaria: promesas, `async`/`await`, patrones de concurrencia, generadores y una forma disciplinada de manejar errores. Son las herramientas que separan una suite de pruebas inestable de una confiable.

> **Cómo ejecutar los ejemplos de este módulo:** Crea una carpeta `src/modulo-5/` en tu proyecto `ts-sdet-lab` y ejecuta cada archivo con `npx tsx src/modulo-5/<archivo>.ts`. Todos los ejemplos simulan trabajo de red o del navegador con temporizadores, así que funcionan sin conexión.

### 5.1 El modelo asíncrono moderno

#### Del infierno de callbacks a `Promise<T>`

**Concepto.** Un **callback** es una función que le pasas a otra función para que te "llame de vuelta" cuando termine su trabajo. Antes de que existieran las promesas, toda operación asíncrona reportaba su resultado mediante un callback. La convención de Node.js era el **callback con error primero (error-first callback)**: el primer parámetro es un error (o `null`) y el segundo es el resultado.

El problema aparece cuando un paso depende del anterior. Cada paso debe escribirse **dentro** del callback del paso anterior, y el código se va desplazando hacia la derecha. Esta forma se llama **infierno de callbacks (callback hell)** o **pirámide de la perdición (pyramid of doom)**:

```ts
// src/modulo-5/infierno-callbacks.ts
type Callback<T> = (error: Error | null, resultado?: T) => void;

function buscarUsuario(correo: string, callback: Callback<number>): void {
  setTimeout(() => callback(null, 42), 10);
}

function buscarCarrito(idUsuario: number, callback: Callback<string>): void {
  setTimeout(() => callback(null, `carrito-de-${idUsuario}`), 10);
}

function contarArticulos(idCarrito: string, callback: Callback<number>): void {
  setTimeout(() => callback(null, 3), 10);
}

buscarUsuario("ana@example.com", (errorUsuario, idUsuario) => {
  if (errorUsuario || idUsuario === undefined) {
    console.log("No se encontró el usuario");
    return;
  }
  buscarCarrito(idUsuario, (errorCarrito, idCarrito) => {
    if (errorCarrito || idCarrito === undefined) {
      console.log("No se encontró el carrito");
      return;
    }
    contarArticulos(idCarrito, (errorConteo, cantidad) => {
      if (errorConteo || cantidad === undefined) {
        console.log("No se pudieron contar los artículos");
        return;
      }
      console.log(`El usuario ${idUsuario} tiene ${cantidad} artículos en ${idCarrito}`);
    });
  });
});
```

```bash
El usuario 42 tiene 3 artículos en carrito-de-42
```

Tres pasos ya necesitan tres niveles de anidación y tres revisiones de error separadas. Los flujos reales tienen diez pasos.

**Una promesa (Promise)** es un objeto que representa un valor que **todavía no está listo**. En lugar de pasarle un callback **a** la función, la función **devuelve** una promesa de inmediato, y tú le indicas qué debe pasar después. El tipo `Promise<T>` significa "una promesa que en algún momento producirá un valor de tipo `T`": `Promise<number>` produce un número, `Promise<string>` un texto.

> **Nota:** La sintaxis `<T>` se llama **genérico (generic)**: un tipo con un parámetro, igual que una función tiene parámetros. `Callback<T>` de arriba también es un tipo genérico. El Módulo 6 explica los genéricos a fondo; por ahora, lee `Promise<T>` como "una promesa de un `T`".

El mismo flujo con promesas:

```ts
// src/modulo-5/cadena-promesas.ts
function buscarUsuario(correo: string): Promise<number> {
  return new Promise<number>((resolve) => setTimeout(() => resolve(42), 10));
}

function buscarCarrito(idUsuario: number): Promise<string> {
  return new Promise<string>((resolve) => setTimeout(() => resolve(`carrito-de-${idUsuario}`), 10));
}

function contarArticulos(idCarrito: string): Promise<number> {
  return new Promise<number>((resolve) => setTimeout(() => resolve(3), 10));
}

buscarUsuario("ana@example.com")
  .then((idUsuario: number) => buscarCarrito(idUsuario))
  .then((idCarrito: string) => contarArticulos(idCarrito))
  .then((cantidad: number) => console.log(`El carrito tiene ${cantidad} artículos`))
  .catch((error: unknown) => console.log("Uno de los pasos falló:", error));
```

```bash
El carrito tiene 3 artículos
```

La cadena es plana, y **un solo** `.catch` al final maneja el error de cualquier paso. Cada `.then` devuelve una promesa nueva, y eso es lo que hace posible encadenarlos.

#### Los estados de una promesa

**Concepto.** Una promesa siempre está exactamente en uno de tres estados:

| Estado | Significado |
|---|---|
| `pending` (pendiente) | El trabajo sigue en curso; todavía no hay resultado |
| `fulfilled` (cumplida) | El trabajo terminó con éxito, con un **valor** |
| `rejected` (rechazada) | El trabajo falló, con un **motivo** (normalmente un `Error`) |

Una promesa cumplida o rechazada está **resuelta (settled)**. Una vez resuelta, una promesa nunca vuelve a cambiar: llamar a `resolve` o `reject` una segunda vez no hace nada.

Creas una promesa con `new Promise(ejecutor)`. El **ejecutor (executor)** es una función que se ejecuta de inmediato y recibe dos funciones: `resolve(valor)` para cumplir la promesa y `reject(motivo)` para rechazarla.

```ts
// src/modulo-5/estados-promesa.ts
const pendiente: Promise<number> = new Promise<number>(() => {
  // Nunca llama a resolve ni a reject: se queda pendiente para siempre.
});
const cumplida: Promise<number> = Promise.resolve(42);

console.log(pendiente);
console.log(cumplida);

const resueltaUnaVez: Promise<string> = new Promise<string>((resolve, reject) => {
  resolve("primer valor");
  resolve("segundo valor"); // Se ignora: la promesa ya está resuelta.
  reject(new Error("demasiado tarde")); // También se ignora.
});

resueltaUnaVez.then((valor: string) => console.log(`Resuelta con: ${valor}`));

const rechazada: Promise<number> = Promise.reject(new Error("Elemento no encontrado"));
rechazada.catch((motivo: unknown) => {
  if (motivo instanceof Error) {
    console.log(`Rechazada con: ${motivo.message}`);
  }
});
```

```bash
Promise { <pending> }
Promise { 42 }
Resuelta con: primer valor
Rechazada con: Elemento no encontrado
```

**Bajo el capó.** Una promesa guarda su estado, su valor o motivo, y una lista de **reacciones**: los callbacks registrados con `.then` y `.catch`. Cuando la promesa se resuelve, el motor no llama a esas reacciones de inmediato. Coloca cada una en la **cola de microtareas** (Módulo 1), así que se ejecutan en cuanto termina el código síncrono actual. Por eso los callbacks de `.then` siempre se ejecutan después del código que los sigue, incluso cuando la promesa ya estaba resuelta.

> **Nota: los rechazos no manejados detienen Node.js.** Si una promesa se rechaza y nada maneja el rechazo, Node.js imprime el error y **termina el proceso** con código de salida 1. En un ejecutor de pruebas (test runner), eso puede abortar un worker completo. Toda promesa debe terminar en un `await` dentro de un `try`/`catch`, o en un `.catch`.

> **Nota:** TypeScript tipa el parámetro del callback de `.catch` como `any`, no como `unknown`. Escribir `.catch((motivo) => motivo.message)` compila sin ninguna revisión. Anótalo siempre de forma explícita, como hacen estos ejemplos: `.catch((motivo: unknown) => ...)`.

#### `async` y `await`

**Concepto.** `async` y `await` te permiten escribir código basado en promesas que **se lee como código síncrono**, de arriba hacia abajo.

- `async` antes de una función significa: esta función siempre devuelve una promesa. Si devuelve `42`, quien la llama recibe `Promise<number>`.
- `await` antes de una promesa significa: pausa esta función hasta que la promesa se resuelva. Si se cumple, `await` te entrega el valor. Si se rechaza, `await` **lanza** el motivo, así que un `try`/`catch` normal lo maneja.

```ts
// src/modulo-5/async-await.ts
function esperar(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function buscarUsuario(correo: string): Promise<number> {
  await esperar(10);
  if (!correo.includes("@")) {
    throw new Error(`Correo inválido: ${correo}`);
  }
  return 42;
}

async function principal(): Promise<void> {
  const idUsuario: number = await buscarUsuario("ana@example.com");
  console.log(`Usuario encontrado: ${idUsuario}`);

  try {
    await buscarUsuario("no-es-un-correo");
  } catch (error) {
    if (error instanceof Error) {
      console.log(`Capturado: ${error.message}`);
    }
  }
}

await principal();
```

```bash
Usuario encontrado: 42
Capturado: Correo inválido: no-es-un-correo
```

La última línea usa **`await` de nivel superior (top-level `await`)**: `await` directamente en el módulo, fuera de cualquier función. Funciona porque el proyecto es un módulo ES (`"type": "module"`, Módulo 0).

**Bajo el capó: cómo se "desazucara" `await`.** "Desazucarar" (desugar) significa reescribir una sintaxis cómoda ("azúcar sintáctica") en las construcciones más simples que representa. Una función `async` equivale a una cadena de llamadas `.then`: todo lo que va después de cada `await` se convierte en el callback de un `.then`.

```ts
// src/modulo-5/await-desazucarado.ts
function obtenerNombre(id: number): Promise<string> {
  return new Promise<string>((resolve) => setTimeout(() => resolve(`usuario-${id}`), 10));
}

// Escrita con async/await.
async function saludarAsync(id: number): Promise<string> {
  const nombre: string = await obtenerNombre(id);
  const mayusculas: string = nombre.toUpperCase();
  return `Hola, ${mayusculas}`;
}

// Lo que significa: el código después de "await" se convierte en un callback de .then.
function saludarDesazucarado(id: number): Promise<string> {
  return obtenerNombre(id).then((nombre: string) => {
    const mayusculas: string = nombre.toUpperCase();
    return `Hola, ${mayusculas}`;
  });
}

console.log(await saludarAsync(1));
console.log(await saludarDesazucarado(2));
```

```bash
Hola, USUARIO-1
Hola, USUARIO-2
```

El motor no reescribe literalmente tu código en llamadas `.then`. Internamente, una función `async` funciona como un **generador (generator)** (sección 5.3): una función que puede pausarse y mantener vivas sus variables locales. Cuando llega a `await`, el motor suspende la función, guarda su marco de pila (stack frame) en el heap y registra una reacción en la promesa esperada. Cuando esa promesa se resuelve, la reacción (una microtarea) reanuda la función exactamente donde se detuvo. Puedes construir este mecanismo tú mismo con un generador y un pequeño "ejecutor":

```ts
// src/modulo-5/await-como-generador.ts
function obtenerNombre(id: number): Promise<string> {
  return new Promise<string>((resolve) => setTimeout(() => resolve(`usuario-${id}`), 10));
}

// El ejecutor: reanuda el generador cada vez que se cumple una promesa entregada con yield.
// (Un ejecutor completo también devolvería los rechazos con generador.throw).
function ejecutar(funcionGeneradora: () => Generator<Promise<string>, string, string>): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const generador: Generator<Promise<string>, string, string> = funcionGeneradora();

    function paso(entrada: string): void {
      const resultado: IteratorResult<Promise<string>, string> = generador.next(entrada);
      if (resultado.done) {
        resolve(resultado.value);
        return;
      }
      resultado.value.then(paso, reject);
    }

    paso("");
  });
}

// "yield" cumple el papel de "await".
const saludo: string = await ejecutar(function* () {
  const primero: string = yield obtenerNombre(1);
  const segundo: string = yield obtenerNombre(2);
  return `${primero} y ${segundo}`;
});

console.log(saludo);
```

```bash
usuario-1 y usuario-2
```

Antes de que `async`/`await` formara parte del lenguaje en 2017, las bibliotecas usaban exactamente esta técnica.

#### Espera secuencial frente a espera en paralelo

`await` pausa la función, así que dos líneas `await` seguidas se ejecutan **una después de la otra**. Si las operaciones no dependen entre sí, inícialas todas primero y espéralas juntas.

```ts
// src/modulo-5/secuencial-vs-paralelo.ts
function esperar(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function cargarWidget(nombre: string): Promise<string> {
  await esperar(100); // Cada widget tarda unos 100 ms en cargar.
  return nombre;
}

function redondearA100(ms: number): number {
  return Math.round(ms / 100) * 100;
}

let inicio: number = performance.now();
await cargarWidget("encabezado");
await cargarWidget("carrito");
await cargarWidget("pie");
console.log(`Secuencial: unos ${redondearA100(performance.now() - inicio)} ms`);

inicio = performance.now();
// Las tres llamadas empiezan de inmediato; Promise.all espera a todas.
await Promise.all([cargarWidget("encabezado"), cargarWidget("carrito"), cargarWidget("pie")]);
console.log(`Paralelo:   unos ${redondearA100(performance.now() - inicio)} ms`);
```

```bash
Secuencial: unos 300 ms
Paralelo:   unos 100 ms
```

(Los tiempos se redondean a los 100 ms más cercanos; los valores reales son unos milisegundos mayores).

> **Caso de uso para SDET: `await` en Playwright.** Toda prueba de Playwright es una función `async`, y casi todos los métodos de Playwright devuelven una promesa: `page.goto()`, `locator.click()`, `expect(locator).toBeVisible()`. Cada `await` hace que la prueba espere ese paso antes del siguiente, que es lo que quieres para los pasos de un flujo de usuario. Pero para trabajo **independiente**, como crear cinco usuarios de prueba por la API antes de una prueba, esperar en secuencia hace la preparación cinco veces más lenta de lo necesario. Saber cuándo esperar en secuencia y cuándo en paralelo controla directamente cuánto tarda tu suite.

---

### 5.2 Patrones de concurrencia y orquestación

**Concurrencia** significa que varias operaciones están **en curso** al mismo tiempo. En Node.js, tu JavaScript sigue ejecutándose en un solo hilo (Módulo 1); las operaciones se superponen porque su **espera** ocurre fuera de ese hilo. El objeto `Promise` ofrece cuatro funciones que combinan varias promesas en una. Se diferencian en **cuándo** se resuelve la promesa combinada y **con qué**.

#### `Promise.all`: todo, o fallo rápido

`Promise.all` se cumple cuando **todas** las promesas se cumplen, con un arreglo de sus valores **en el mismo orden de la entrada**, sin importar cuál terminó primero. Se rechaza en cuanto **cualquier** promesa se rechaza: esto se llama **fallo rápido (fail fast)**.

```ts
// src/modulo-5/promise-all.ts
function esperar(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function obtenerProducto(id: number, ms: number): Promise<string> {
  await esperar(ms);
  return `producto-${id}`;
}

async function fallarDespuesDe(ms: number, mensaje: string): Promise<string> {
  await esperar(ms);
  throw new Error(mensaje);
}

// Los valores regresan en el orden de la entrada, aunque el producto 3 termina primero.
const productos: string[] = await Promise.all([
  obtenerProducto(1, 60),
  obtenerProducto(2, 40),
  obtenerProducto(3, 20),
]);
console.log(productos);

// Fallo rápido: el rechazo a los 20 ms termina la espera; la tarea lenta NO se cancela.
const tareaLenta: Promise<string> = esperar(80).then(() => {
  console.log("La tarea lenta terminó de todos modos, después de que Promise.all ya había fallado");
  return "lenta";
});

try {
  await Promise.all([tareaLenta, fallarDespuesDe(20, "El servicio de inventario no responde")]);
} catch (error) {
  if (error instanceof Error) {
    console.log(`Promise.all se rechazó: ${error.message}`);
  }
}

await tareaLenta;
```

```bash
[ 'producto-1', 'producto-2', 'producto-3' ]
Promise.all se rechazó: El servicio de inventario no responde
La tarea lenta terminó de todos modos, después de que Promise.all ya había fallado
```

> **Nota:** Una promesa representa un resultado, no un proceso que puedas detener. Cuando `Promise.all` falla rápido, las demás operaciones **siguen ejecutándose**. La cancelación real usa un `AbortController`, que aceptan APIs como `fetch`.

#### `Promise.allSettled`: esperar todo, pase lo que pase

`Promise.allSettled` nunca se rechaza. Espera a que **todas** las promesas se resuelvan, y se cumple con un arreglo de objetos de resultado en el orden de la entrada. Cada objeto indica cómo terminó su promesa:

- `{ status: "fulfilled", value }`
- `{ status: "rejected", reason }`

```ts
// src/modulo-5/promise-all-settled.ts
function esperar(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function revisarServicio(nombre: string, saludable: boolean): Promise<string> {
  await esperar(10);
  if (!saludable) {
    throw new Error(`${nombre} no respondió`);
  }
  return `${nombre} OK`;
}

const resultados: PromiseSettledResult<string>[] = await Promise.allSettled([
  revisarServicio("autenticacion", true),
  revisarServicio("pagos", false),
  revisarServicio("busqueda", true),
  revisarServicio("correos", false),
]);

for (const resultado of resultados) {
  if (resultado.status === "fulfilled") {
    console.log(`✔ ${resultado.value}`);
  } else {
    const motivo: string = resultado.reason instanceof Error ? resultado.reason.message : String(resultado.reason);
    console.log(`✘ ${motivo}`);
  }
}
```

```bash
✔ autenticacion OK
✘ pagos no respondió
✔ busqueda OK
✘ correos no respondió
```

Revisar `resultado.status` estrecha el tipo: dentro del `if`, TypeScript sabe que `value` existe; dentro del `else`, sabe que existe `reason`. El Módulo 6 explica este mecanismo, llamado **unión discriminada (discriminated union)**.

> **Caso de uso para SDET:** Usa `allSettled` cuando las operaciones son **independientes** y necesitas el panorama completo: revisiones de salud de varios servicios antes de las pruebas, limpieza de varias cuentas de prueba o un lote de verificaciones independientes de API. Con `Promise.all`, el primer fallo oculta todos los demás, y corriges un problema por ejecución en lugar de verlos todos a la vez.

#### `Promise.race` y `Promise.any`: gana el primero

| Función | Se resuelve cuando… | Con… |
|---|---|---|
| `Promise.race` | La **primera** promesa se resuelve, cumplida **o** rechazada | El valor o el motivo de esa promesa |
| `Promise.any` | La **primera** promesa se **cumple** | Su valor; se rechaza solo si **todas** se rechazan, con un `AggregateError` |

`race` es la pieza estándar para construir **tiempos límite (timeouts)**: haces competir la operación real contra un temporizador que rechaza.

```ts
// src/modulo-5/promise-race-tiempo-limite.ts
function esperar(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function conTiempoLimite<T>(operacion: Promise<T>, ms: number, etiqueta: string): Promise<T> {
  let temporizador: ReturnType<typeof setTimeout> | undefined;
  const limite: Promise<never> = new Promise<never>((_, reject) => {
    temporizador = setTimeout(() => reject(new Error(`${etiqueta} superó el tiempo límite de ${ms} ms`)), ms);
  });

  try {
    return await Promise.race([operacion, limite]);
  } finally {
    // Siempre detén el temporizador: un temporizador pendiente mantiene vivo el proceso y desperdicia recursos.
    clearTimeout(temporizador);
  }
}

async function cargarPagina(ms: number): Promise<string> {
  await esperar(ms);
  return "página cargada";
}

console.log(await conTiempoLimite(cargarPagina(20), 100, "Página rápida"));

try {
  await conTiempoLimite(cargarPagina(200), 50, "Página lenta");
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}
```

```bash
página cargada
Página lenta superó el tiempo límite de 50 ms
```

Sintaxis nueva en este ejemplo:

- `conTiempoLimite<T>` es una **función genérica**: funciona con cualquier tipo de operación y devuelve una promesa del **mismo** tipo `T`.
- `Promise<never>`: la promesa del límite nunca se cumple, solo puede rechazarse (el Módulo 1 explicó `never`).
- `ReturnType<typeof setTimeout>` significa "el tipo que devuelva `setTimeout`", que es distinto en Node.js y en los navegadores. El Módulo 7 explica cómo funciona.
- `(_, reject)`: un guion bajo es la convención para un parámetro que debes declarar pero no usas.
- `finally` se ejecuta después del bloque `try`, haya tenido éxito o haya lanzado un error. Es el lugar correcto para la limpieza.

`any` es la pieza para construir **respaldos (fallbacks)**: intentar con varias fuentes y quedarse con la primera que funcione.

```ts
// src/modulo-5/promise-any-respaldo.ts
function esperar(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function descargar(espejo: string, ms: number, funciona: boolean): Promise<string> {
  await esperar(ms);
  if (!funciona) {
    throw new Error(`${espejo} falló`);
  }
  return `reporte desde ${espejo}`;
}

// El espejo más rápido falla a los 10 ms; any() lo ignora y espera el primer éxito.
const reporte: string = await Promise.any([
  descargar("espejo-eu", 10, false),
  descargar("espejo-us", 30, true),
  descargar("espejo-asia", 50, true),
]);
console.log(reporte);

try {
  await Promise.any([descargar("espejo-eu", 10, false), descargar("espejo-us", 20, false)]);
} catch (error) {
  if (error instanceof AggregateError) {
    console.log(`${error.message}: ${error.errors.length} errores`);
  }
}
```

```bash
reporte desde espejo-us
All promises were rejected: 2 errores
```

`All promises were rejected` es el mensaje que el propio `AggregateError` genera en Node.js, y solo existe en inglés.

> **Caso de uso para SDET:** Playwright ya aplica tiempos límite a sus propias acciones y aserciones. Tú construyes tu propio `conTiempoLimite` alrededor de **tus** funciones auxiliares asíncronas: consultar periódicamente una bandeja de correo en busca de un mensaje de verificación, esperar un proceso en segundo plano a través de una API, o cualquier llamada a un tercero que podría quedarse colgada para siempre. Sin un tiempo límite, una llamada colgada bloquea la prueba hasta el tiempo límite global, y el reporte solo dice "Test timeout exceeded" en lugar de nombrar la operación que se colgó.

#### Reintentos con retroceso exponencial

**Concepto.** Algunos fallos son **transitorios**: un servicio se está reiniciando, se alcanzó un límite de peticiones (rate limit), la red pierde un paquete. Reintentar de inmediato suele volver a fallar y agrega carga a un sistema que ya tiene problemas. El **retroceso exponencial (exponential backoff)** espera más tiempo antes de cada reintento: la espera se duplica cada vez.

`espera = esperaBase × 2^(intento − 1)` → con una base de 100 ms: 100 ms, 200 ms, 400 ms, 800 ms…

Los sistemas en producción también agregan **jitter**, una pequeña cantidad aleatoria sumada a cada espera, para que cientos de clientes que fallaron en el mismo momento no reintenten todos en el mismo momento. El ejemplo siguiente omite el jitter, para que su salida sea predecible.

```ts
// src/modulo-5/reintentos-retroceso.ts
function esperar(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

// Un servicio falso que falla en sus dos primeras llamadas y luego funciona.
let llamadas: number = 0;
async function servicioInestable(): Promise<string> {
  llamadas++;
  await esperar(5);
  if (llamadas < 3) {
    throw new Error(`Servicio no disponible (llamada ${llamadas})`);
  }
  return "OK";
}

async function reintentarConRetroceso(maxIntentos: number, esperaBaseMs: number): Promise<string> {
  for (let intento: number = 1; intento <= maxIntentos; intento++) {
    try {
      return await servicioInestable();
    } catch (error) {
      const mensaje: string = error instanceof Error ? error.message : String(error);
      if (intento === maxIntentos) {
        throw new Error(`Se abandonó después de ${maxIntentos} intentos: ${mensaje}`);
      }
      const esperaMs: number = esperaBaseMs * 2 ** (intento - 1);
      console.log(`El intento ${intento} falló (${mensaje}). Reintentando en ${esperaMs} ms`);
      await esperar(esperaMs);
    }
  }
  throw new Error("Inalcanzable");
}

console.log(`Resultado: ${await reintentarConRetroceso(5, 10)}`);
```

```bash
El intento 1 falló (Servicio no disponible (llamada 1)). Reintentando en 10 ms
El intento 2 falló (Servicio no disponible (llamada 2)). Reintentando en 20 ms
Resultado: OK
```

`2 ** 3` es el operador de exponente: 2 elevado a la 3, que es 8. El `throw` final después del ciclo nunca se alcanza, pero TypeScript exige que todo camino de una función que devuelve `Promise<string>` devuelva un valor o lance un error.

> **Caso de uso para SDET: reintenta la preparación, no la aserción.** Reintentar la **preparación de la prueba** que depende de infraestructura inestable, como crear datos mediante una API lenta, hace más robusta una suite. Reintentar una **aserción** hasta que pase oculta bugs reales; el `expect` de Playwright ya reintenta las aserciones web durante un tiempo limitado, y su configuración `retries` a nivel de prueba debería ser una medida temporal mientras corriges las pruebas inestables, no una solución.

---

### 5.3 Iteradores y generadores

#### Los protocolos de iterable e iterador

**Concepto.** Un ciclo `for...of` funciona con arreglos, textos, `Map`, `Set` y muchos otros objetos. Funciona porque todos siguen el mismo acuerdo, llamado **protocolo de iteración**:

- Un **iterable** es un objeto con un método guardado bajo la clave especial `Symbol.iterator`. Llamar a ese método devuelve un **iterador (iterator)**.
- Un **iterador** es un objeto con un método `next()`. Cada llamada devuelve `{ value, done }`: el siguiente valor y `done: false`, o `done: true` cuando ya no hay más valores.

`Symbol.iterator` es un **symbol** integrado (Módulo 1), usado como nombre de propiedad que no puede chocar con ninguna propiedad normal.

```ts
// src/modulo-5/protocolo-iterador.ts
const navegadores: string[] = ["chromium", "firefox", "webkit"];

// Lo que hace for...of tras bambalinas:
const iterador: Iterator<string> = navegadores[Symbol.iterator]();
console.log(iterador.next());
console.log(iterador.next());
console.log(iterador.next());
console.log(iterador.next());

// Cualquier objeto puede volverse iterable implementando el protocolo.
const esperasDeReintento: Iterable<number> = {
  [Symbol.iterator](): Iterator<number> {
    let espera: number = 100;
    return {
      next(): IteratorResult<number> {
        if (espera > 800) {
          return { value: undefined, done: true };
        }
        const actual: number = espera;
        espera *= 2;
        return { value: actual, done: false };
      },
    };
  },
};

for (const espera of esperasDeReintento) {
  console.log(`Esperar ${espera} ms`);
}
console.log([...esperasDeReintento]);
```

```bash
{ value: 'chromium', done: false }
{ value: 'firefox', done: false }
{ value: 'webkit', done: false }
{ value: undefined, done: true }
Esperar 100 ms
Esperar 200 ms
Esperar 400 ms
Esperar 800 ms
[ 100, 200, 400, 800 ]
```

`espera *= 2` es una forma abreviada de `espera = espera * 2`. El operador de propagación `[...esperasDeReintento]` también usa el protocolo de iteración, y por eso funciona con cualquier iterable.

#### Funciones generadoras

Escribir un iterador a mano significa administrar su estado manualmente. Una **función generadora**, escrita `function*`, lo hace por ti.

**Concepto.** Una función generadora no se ejecuta cuando la llamas. Devuelve un **objeto generador**, que es un iterador. Cada llamada a `next()` ejecuta la función hasta el siguiente `yield`, que entrega un valor y **pausa** la función, conservando todas sus variables locales. El siguiente `next()` la reanuda justo después de ese `yield`.

```ts
// src/modulo-5/generador-basico.ts
function* esperasDeReintento(baseMs: number, maxIntentos: number): Generator<number> {
  console.log("  (el generador empieza)");
  for (let intento: number = 1; intento <= maxIntentos; intento++) {
    console.log(`  (calculando la espera ${intento})`);
    yield baseMs * 2 ** (intento - 1);
  }
  console.log("  (el generador termina)");
}

const esperas: Generator<number> = esperasDeReintento(100, 3);
console.log("Generador creado; todavía no se ha ejecutado nada");

for (const espera of esperas) {
  console.log(`El consumidor recibió ${espera}`);
}
```

```bash
Generador creado; todavía no se ha ejecutado nada
  (el generador empieza)
  (calculando la espera 1)
El consumidor recibió 100
  (calculando la espera 2)
El consumidor recibió 200
  (calculando la espera 3)
El consumidor recibió 400
  (el generador termina)
```

La salida alterna entre el generador y el consumidor: cada valor se calcula solo cuando se pide. Esto se llama **evaluación perezosa (lazy evaluation)**.

**Bajo el capó.** El marco de pila de una función normal se destruye cuando la función regresa. En cambio, el marco de un generador se guarda en el objeto generador, en el **heap**, para que pueda suspenderse y reanudarse. Es exactamente el mecanismo que usan las funciones `async` para pausarse en cada `await`.

Como los valores se calculan bajo demanda, un generador puede incluso ser **infinito**, siempre que el consumidor se detenga:

```ts
// src/modulo-5/generador-infinito.ts
function* correosUnicos(dominio: string): Generator<string> {
  let contador: number = 1;
  while (true) {
    yield `tester${contador}@${dominio}`;
    contador++;
  }
}

const correos: Generator<string> = correosUnicos("example.com");
console.log(correos.next().value);
console.log(correos.next().value);
console.log(correos.next().value);
```

```bash
tester1@example.com
tester2@example.com
tester3@example.com
```

#### Generadores asíncronos y `for await...of`

Un **generador asíncrono**, escrito `async function*`, combina ambas ideas: puede usar `await` por dentro, y entrega valores con `yield` uno a la vez. Su consumidor usa **`for await...of`**, que espera cada valor antes de ejecutar el cuerpo del ciclo.

Es la herramienta natural para las **APIs paginadas**, que devuelven los resultados por páginas: el generador obtiene una página tras otra, y el consumidor simplemente ve un flujo de elementos.

```ts
// src/modulo-5/generador-asincrono-paginacion.ts
type Pagina = { elementos: string[]; paginaSiguiente: number | null };

// Una API paginada falsa: 3 páginas de resultados de pruebas.
const paginas: Pagina[] = [
  { elementos: ["inicio de sesión ✔", "cierre de sesión ✔"], paginaSiguiente: 2 },
  { elementos: ["búsqueda ✔", "filtro ✘"], paginaSiguiente: 3 },
  { elementos: ["pago ✔"], paginaSiguiente: null },
];

async function obtenerPagina(numeroPagina: number): Promise<Pagina> {
  await new Promise<void>((resolve) => setTimeout(resolve, 10));
  console.log(`  (se obtuvo la página ${numeroPagina})`);
  const pagina: Pagina | undefined = paginas[numeroPagina - 1];
  if (pagina === undefined) {
    throw new Error(`La página ${numeroPagina} no existe`);
  }
  return pagina;
}

async function* todosLosResultados(): AsyncGenerator<string> {
  let numeroPagina: number | null = 1;
  try {
    while (numeroPagina !== null) {
      const pagina: Pagina = await obtenerPagina(numeroPagina);
      yield* pagina.elementos; // yield* entrega cada elemento de un iterable, uno por uno.
      numeroPagina = pagina.paginaSiguiente;
    }
  } finally {
    console.log("  (paginación cerrada)");
  }
}

console.log("Leyendo todos los resultados:");
for await (const resultado of todosLosResultados()) {
  console.log(resultado);
}

console.log("Deteniéndose en el primer fallo:");
for await (const resultado of todosLosResultados()) {
  if (resultado.endsWith("✘")) {
    console.log(`Primer fallo: ${resultado}`);
    break; // Detiene el generador: la página 3 nunca se obtiene.
  }
}
```

```bash
Leyendo todos los resultados:
  (se obtuvo la página 1)
inicio de sesión ✔
cierre de sesión ✔
  (se obtuvo la página 2)
búsqueda ✔
filtro ✘
  (se obtuvo la página 3)
pago ✔
  (paginación cerrada)
Deteniéndose en el primer fallo:
  (se obtuvo la página 1)
  (se obtuvo la página 2)
Primer fallo: filtro ✘
  (paginación cerrada)
```

Cuando el consumidor usa `break`, el ciclo llama al método `return()` del generador, que salta al bloque `finally` del generador. Eso hace de `finally` el lugar correcto para liberar recursos, como cerrar una conexión.

> **Caso de uso para SDET:** Las pruebas de API a menudo necesitan verificar **todos** los registros de un endpoint paginado ("ningún usuario tiene un correo vacío"), o encontrar un registro específico. Un generador asíncrono oculta la lógica de paginación en un solo lugar, obtiene solo las páginas que realmente se necesitan, y permite que cada prueba se lea como un ciclo simple. El mismo patrón sirve para consultas periódicas (polling): un generador que entrega el estado de un proceso en segundo plano cada pocos segundos hasta que termina.

---

### 5.4 Manejo tipado de errores

#### Por qué `catch (error)` es `unknown`

**Concepto.** En JavaScript, `throw` acepta **cualquier** valor, no solo objetos `Error`: `throw "tiempo agotado"`, `throw 404` y `throw { codigo: 1 }` son todos válidos. Las promesas también pueden rechazarse con cualquier valor. Por lo tanto, el valor que recibe `catch` podría ser cualquier cosa.

Con `strict: true`, TypeScript activa la opción `useUnknownInCatchVariables`, que tipa la variable de `catch` como `unknown` (Módulo 1). Debes demostrar qué es antes de usarla:

```ts
// src/modulo-5/catch-unknown.ts
function operacionRiesgosa(tipo: number): void {
  if (tipo === 1) throw new Error("Un objeto Error real");
  if (tipo === 2) throw "un texto simple";
  throw 404;
}

for (const tipo of [1, 2, 3]) {
  try {
    operacionRiesgosa(tipo);
  } catch (error) {
    // @ts-expect-error: TS18046, "error" es de tipo "unknown"
    const inseguro: string = error.message;

    if (error instanceof Error) {
      console.log(`Objeto Error: ${error.message} (lectura insegura: ${inseguro})`);
    } else {
      console.log(`No es un Error: ${typeof error} ${String(error)} (lectura insegura: ${inseguro})`);
    }
  }
}
```

```bash
Objeto Error: Un objeto Error real (lectura insegura: Un objeto Error real)
No es un Error: string un texto simple (lectura insegura: undefined)
No es un Error: number 404 (lectura insegura: undefined)
```

Sin la línea `@ts-expect-error`, `npx tsc` reporta `error TS18046: "error" es de tipo "unknown".` La columna de "lectura insegura" muestra lo que pasaría sin esa protección: para cualquier cosa que no sea un `Error`, `error.message` es `undefined` en silencio.

Una pequeña función auxiliar convierte cualquier valor lanzado en un `Error` real, para que el resto de tu código pueda contar con `message` y `stack`:

```ts
// src/modulo-5/a-error.ts
function aError(valor: unknown): Error {
  if (valor instanceof Error) {
    return valor;
  }
  return new Error(`Se lanzó un valor que no es Error: ${String(valor)}`);
}

console.log(aError(new Error("tiempo agotado")).message);
console.log(aError("tiempo agotado").message);
console.log(aError(undefined).message);
```

```bash
tiempo agotado
Se lanzó un valor que no es Error: tiempo agotado
Se lanzó un valor que no es Error: undefined
```

#### Una jerarquía de errores personalizados

**Concepto.** Un `Error("Algo falló")` genérico dice muy poco. Una **clase de error personalizada** le da a cada tipo de fallo su propio nombre y sus propias **propiedades de contexto**: el selector que no se encontró, el endpoint que rompió su contrato, el valor que se recibió. El código que captura el error puede decidir qué hacer según su clase, y el reporte de pruebas muestra exactamente qué pasó.

Una **clase** es una plantilla para crear objetos; `extends Error` significa "un tipo especial de `Error`" (el Módulo 4 cubre las clases a fondo). El requerimiento del curso nombra estas clases en inglés, `SelectorTimeoutError` y `ApiContractError`; aquí se llaman `ErrorTiempoSelector` y `ErrorContratoApi`.

```ts
// src/modulo-5/errores-personalizados.ts
// Clase base para todos los errores de nuestro framework de pruebas.
class ErrorDeFramework extends Error {
  constructor(mensaje: string, opciones?: ErrorOptions) {
    super(mensaje, opciones);
    // new.target es la clase que realmente se está creando, así que cada subclase recibe su propio nombre.
    this.name = new.target.name;
  }
}

class ErrorTiempoSelector extends ErrorDeFramework {
  readonly selector: string;
  readonly tiempoLimiteMs: number;

  constructor(selector: string, tiempoLimiteMs: number, opciones?: ErrorOptions) {
    super(`El selector "${selector}" no fue visible después de ${tiempoLimiteMs} ms`, opciones);
    this.selector = selector;
    this.tiempoLimiteMs = tiempoLimiteMs;
  }
}

class ErrorContratoApi extends ErrorDeFramework {
  readonly endpoint: string;
  readonly campo: string;
  readonly esperado: string;
  readonly recibido: unknown;

  constructor(endpoint: string, campo: string, esperado: string, recibido: unknown) {
    super(`${endpoint}: el campo "${campo}" debería ser ${esperado}, se recibió ${JSON.stringify(recibido)}`);
    this.endpoint = endpoint;
    this.campo = campo;
    this.esperado = esperado;
    this.recibido = recibido;
  }
}

function describirFallo(error: unknown): string {
  if (error instanceof ErrorTiempoSelector) {
    return `Problema de interfaz en ${error.selector} (esperó ${error.tiempoLimiteMs} ms)`;
  }
  if (error instanceof ErrorContratoApi) {
    return `Contrato roto por ${error.endpoint}, campo ${error.campo}`;
  }
  if (error instanceof Error) {
    return `${error.name} inesperado: ${error.message}`;
  }
  return `Fallo desconocido: ${String(error)}`;
}

const errorInterfaz: ErrorTiempoSelector = new ErrorTiempoSelector("#pagar", 5000);
const errorApi: ErrorContratoApi = new ErrorContratoApi("GET /api/carrito", "total", "un número", "59.99");

console.log(errorInterfaz.name, "|", errorInterfaz.message);
console.log(errorApi.name, "|", errorApi.message);
console.log(
  errorInterfaz instanceof ErrorTiempoSelector,
  errorInterfaz instanceof ErrorDeFramework,
  errorInterfaz instanceof Error,
);
console.log(describirFallo(errorInterfaz));
console.log(describirFallo(errorApi));
console.log(describirFallo(new RangeError("Longitud de arreglo inválida")));
```

```bash
ErrorTiempoSelector | El selector "#pagar" no fue visible después de 5000 ms
ErrorContratoApi | GET /api/carrito: el campo "total" debería ser un número, se recibió "59.99"
true true true
Problema de interfaz en #pagar (esperó 5000 ms)
Contrato roto por GET /api/carrito, campo total
RangeError inesperado: Longitud de arreglo inválida
```

- Las propiedades `readonly` pueden asignarse en el constructor, pero nunca cambiarse después.
- `super(...)` llama al constructor de la clase padre.
- `instanceof` recorre la **cadena de prototipos** (Módulo 4): un `ErrorTiempoSelector` también es un `ErrorDeFramework` y un `Error`.

> **Nota:** Los tutoriales antiguos agregan `Object.setPrototypeOf(this, MiError.prototype)` dentro de cada error personalizado. Ese truco era necesario cuando TypeScript compilaba las clases a ES5. Con `target: "ES2022"` o posterior, las clases son nativas e `instanceof` funciona sin él.

#### Envolver errores con `cause`

Cuando ocurre un error de bajo nivel dentro de una operación de más alto nivel, quieres reportar el significado de alto nivel **sin perder** el error original. Desde ES2022, todo `Error` acepta un objeto de opciones con una **causa (`cause`)**:

```ts
// src/modulo-5/error-cause.ts
async function leerArchivoUsuariosPrueba(): Promise<string> {
  throw new Error("ENOENT: no such file or directory, open 'usuarios.json'");
}

async function cargarUsuariosPrueba(): Promise<string> {
  try {
    return await leerArchivoUsuariosPrueba();
  } catch (error) {
    // El error nuevo explica QUÉ falló; la causa conserva el PORQUÉ.
    throw new Error("No se pudo cargar el fixture de usuarios de prueba", { cause: error });
  }
}

try {
  await cargarUsuariosPrueba();
} catch (error) {
  if (error instanceof Error) {
    console.log(`Error: ${error.message}`);
    if (error.cause instanceof Error) {
      console.log(`Causado por: ${error.cause.message}`);
    }
  }
}
```

```bash
Error: No se pudo cargar el fixture de usuarios de prueba
Causado por: ENOENT: no such file or directory, open 'usuarios.json'
```

El mensaje que empieza con `ENOENT` imita el formato real de los errores de archivo de Node.js, que siempre están en inglés. `cause` está tipado como `unknown`, por la misma razón que las variables de `catch`, así que también se revisa con `instanceof`.

> **Caso de uso para SDET:** Un reporte de fallo que dice `TypeError: Cannot read properties of undefined` obliga a alguien a depurar la prueba. Un reporte que dice `ErrorContratoApi: GET /api/carrito: el campo "total" debería ser un número, se recibió "59.99"` le dice de inmediato qué equipo debe corregir qué. Los errores personalizados con contexto, más las cadenas de `cause`, convierten los fallos de las pruebas en reportes de bugs precisos.

#### El patrón `Result<T, E>`

**Concepto.** Las excepciones son invisibles en las firmas de las funciones: `analizarUsuario(json: string): Usuario` no te dice que puede lanzar un error, así que quienes la llaman olvidan manejarlo. El patrón **`Result`** hace que el fallo sea parte del **tipo de retorno**. Una función devuelve o un éxito con un valor, o un fallo con un error, y TypeScript obliga a quien la llama a revisar cuál recibió.

En los lenguajes de programación funcional, la misma idea se llama **`Either`**: un valor es `Left` (por convención, el error) o `Right` (el éxito).

```ts
// src/modulo-5/patron-result.ts
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

function ok<T>(value: T): { ok: true; value: T } {
  return { ok: true, value };
}

function err<E>(error: E): { ok: false; error: E } {
  return { ok: false, error };
}

function analizarEdad(texto: string): Result<number, string> {
  const edad: number = Number(texto);
  if (texto.trim() === "" || !Number.isInteger(edad)) {
    return err(`"${texto}" no es un número entero`);
  }
  if (edad < 0 || edad > 150) {
    return err(`${edad} está fuera del rango 0-150`);
  }
  return ok(edad);
}

for (const entrada of ["31", "abc", "200", ""]) {
  const resultado: Result<number, string> = analizarEdad(entrada);
  if (resultado.ok) {
    // TypeScript sabe: aquí existe resultado.value.
    console.log(`✔ edad ${resultado.value}`);
  } else {
    // TypeScript sabe: aquí existe resultado.error.
    console.log(`✘ ${resultado.error}`);
  }
}
```

```bash
✔ edad 31
✘ "abc" no es un número entero
✘ 200 está fuera del rango 0-150
✘ "" no es un número entero
```

`Result<T, E>` es un tipo genérico con **dos** parámetros: `T` para el valor de éxito y `E` para el error. El `|` lo convierte en una unión de dos formas de objeto, y revisar `resultado.ok` le dice a TypeScript cuál de las dos es (el Módulo 6 explica este estrechamiento a fondo). Las propiedades `ok`, `value` y `error` se mantienen en inglés porque son la convención de este patrón en la industria.

**Pipelines con `Result`.** Una función como `yLuego` conecta pasos que devuelven cada uno un `Result`: si un paso falla, los pasos siguientes se saltan, y el fallo pasa directo hasta el final. Es el mismo comportamiento de cortocircuito que una cadena de `.then`, pero sin excepciones.

```ts
// src/modulo-5/pipeline-result.ts
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

// Ejecuta el siguiente paso solo si el anterior tuvo éxito.
function yLuego<T, U, E>(resultado: Result<T, E>, siguiente: (valor: T) => Result<U, E>): Result<U, E> {
  return resultado.ok ? siguiente(resultado.value) : resultado;
}

type Usuario = { correo: string; edad: number };

function dividirLinea(linea: string): Result<string[], string> {
  const partes: string[] = linea.split(",").map((parte: string) => parte.trim());
  return partes.length === 2 ? ok(partes) : err(`se esperaban 2 columnas, llegaron ${partes.length}`);
}

function construirUsuario(partes: string[]): Result<Usuario, string> {
  const [correo = "", textoEdad = ""] = partes;
  const edad: number = Number(textoEdad);
  if (!correo.includes("@")) return err(`correo inválido "${correo}"`);
  if (!Number.isInteger(edad)) return err(`edad inválida "${textoEdad}"`);
  return ok({ correo, edad });
}

function analizarLinea(linea: string): Result<Usuario, string> {
  return yLuego(dividirLinea(linea), construirUsuario);
}

for (const linea of ["ana@example.com, 31", "luis@example.com", "correo-malo, 40", "eva@example.com, x"]) {
  const resultado: Result<Usuario, string> = analizarLinea(linea);
  console.log(resultado.ok ? `✔ ${JSON.stringify(resultado.value)}` : `✘ ${resultado.error}`);
}
```

```bash
✔ {"correo":"ana@example.com","edad":31}
✘ se esperaban 2 columnas, llegaron 1
✘ correo inválido "correo-malo"
✘ edad inválida "x"
```

- `partes.map(...)` crea un arreglo nuevo transformando cada elemento (Módulo 3).
- `const [correo = "", textoEdad = ""] = partes` es **desestructuración de arreglos** con valores por defecto: toma los dos primeros elementos y usa `""` si falta alguno.
- `Result<T, never>` describe un éxito que nunca puede ser un fallo. Como `never` cabe en cualquier tipo, `ok(...)` puede devolverse en cualquier lugar donde se espere cualquier `Result<T, E>`.

**Cuándo usar cada enfoque:**

| Situación | Usa |
|---|---|
| Un bug o una condición inesperada: la prueba no puede continuar | **Lanza** un `Error` (de preferencia uno personalizado) |
| Un resultado esperado y recuperable: datos inválidos en un archivo de 500 filas | **Devuelve** un `Result` y reúne todos los fallos |
| Código que debe reportar varios problemas a la vez | `Result` (o `allSettled` para promesas) |

> **Caso de uso para SDET:** Cuando una prueba guiada por datos lee un CSV de 500 usuarios de prueba, lanzar un error en la primera fila inválida oculta las otras 20 filas inválidas, y corriges una por ejecución. Devolver un `Result` por fila permite que la prueba reporte todas las filas inválidas, con su número de línea, en una sola ejecución. Las pruebas de Playwright siguen fallando al lanzar errores, así que un diseño común es: usar `Result` mientras procesas los datos, y lanzar un solo error personalizado y claro en el límite de la prueba.

---

### Ejercicios del Módulo 5

Diez ejercicios. Cada solución incluye verificaciones con `assert`: una solución correcta se ejecuta sin errores e imprime un mensaje de confirmación. Las verificaciones de tiempo usan márgenes amplios, así que pasan en cualquier máquina razonable.

#### Ejercicio 1: convertir una API de callbacks en promesas

Una función auxiliar heredada lee la configuración con un callback con error primero. Escribe `leerConfigAsync(nombre: string): Promise<Config>`, que la envuelva en una promesa: que se cumpla con la configuración, o que se rechace con el error.

```ts
// src/modulo-5/ejercicio-1-legado.ts
export type Config = { urlBase: string; reintentos: number };

export function leerConfig(nombre: string, callback: (error: Error | null, config?: Config) => void): void {
  setTimeout(() => {
    if (nombre === "staging") {
      callback(null, { urlBase: "https://staging.example.com", reintentos: 2 });
    } else {
      callback(new Error(`Entorno desconocido: ${nombre}`));
    }
  }, 10);
}
```

**Resultados esperados:**

| Llamada | Resultado |
|---|---|
| `await leerConfigAsync("staging")` | `{ urlBase: "https://staging.example.com", reintentos: 2 }` |
| `await leerConfigAsync("produccion")` | Se rechaza con `Entorno desconocido: produccion` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-5/ejercicio-1.ts
import assert from "node:assert/strict";
import { leerConfig, type Config } from "./ejercicio-1-legado.ts";

function leerConfigAsync(nombre: string): Promise<Config> {
  return new Promise<Config>((resolve, reject) => {
    leerConfig(nombre, (error, config) => {
      if (error !== null) {
        reject(error);
        return;
      }
      if (config === undefined) {
        reject(new Error("El callback no devolvió ni un error ni una configuración"));
        return;
      }
      resolve(config);
    });
  });
}

assert.deepEqual(await leerConfigAsync("staging"), {
  urlBase: "https://staging.example.com",
  reintentos: 2,
});
await assert.rejects(leerConfigAsync("produccion"), { message: "Entorno desconocido: produccion" });
console.log("leerConfigAsync envuelve correctamente la API de callbacks");
```

- `import { leerConfig, type Config }` importa una función y un tipo; `type` marca una importación que solo existe para el verificador de tipos y se borra al ejecutar.
- `assert.rejects(promesa, { message })` es la versión asíncrona de `assert.throws`, y debe esperarse con `await`.
- Node.js incluye una función genérica para esto, `util.promisify`, pero escribir el envoltorio una vez te enseña exactamente lo que hace.

</details>

#### Ejercicio 2: rastrear código `async` a través del Event Loop

Sin ejecutarlo, anota el orden de las líneas impresas. Después ejecútalo y compara.

```ts
// src/modulo-5/ejercicio-2.ts
async function paso(etiqueta: string): Promise<void> {
  console.log(`${etiqueta}-inicio`);
  await null;
  console.log(`${etiqueta}-fin`);
}

console.log("1");
setTimeout(() => console.log("temporizador"), 0);
void paso("A");
void paso("B");
Promise.resolve()
  .then(() => console.log("then-1"))
  .then(() => console.log("then-2"));
console.log("2");
```

**Resultado esperado:** las 9 líneas en el orden en que se imprimen.

<details>
<summary>Solución</summary>

```bash
1
A-inicio
B-inicio
2
A-fin
B-fin
then-1
then-2
temporizador
```

1. Código síncrono: `1`, y luego cada `paso` se ejecuta **de forma síncrona hasta su primer `await`**: `A-inicio`, `B-inicio`. Luego `2`.
2. Microtareas, en el orden en que se encolaron: el resto de `A` (`A-fin`), el resto de `B` (`B-fin`) y el primer `.then` (`then-1`). Al terminar `then-1` se encola el segundo `.then`, que se ejecuta en la misma ronda de microtareas (`then-2`).
3. Solo cuando la cola de microtareas está vacía se ejecuta la macrotarea del temporizador.

`await null` funciona con cualquier valor: un valor que no es promesa se envuelve en una promesa ya cumplida, así que la función de todos modos se pausa hasta la siguiente microtarea.

</details>

#### Ejercicio 3: revisiones de salud que reportan todos los fallos

Escribe `ejecutarRevisionesDeSalud(revisiones: { nombre: string; ejecutar: () => Promise<void> }[])`, que ejecute todas las revisiones **en paralelo** y devuelva `{ aprobadas: string[]; fallidas: { nombre: string; motivo: string }[] }`. Todas las revisiones deben ejecutarse, aunque otras fallen, y los nombres deben conservar el orden de la entrada.

Usa estas revisiones falsas:

| Nombre | Comportamiento |
|---|---|
| `"base-de-datos"` | Tiene éxito después de 30 ms |
| `"pagos"` | Se rechaza después de 10 ms con `Error("HTTP 503")` |
| `"busqueda"` | Tiene éxito después de 20 ms |
| `"correos"` | Se rechaza después de 40 ms con el texto `"conexión reiniciada"` (no un `Error`) |

**Resultados esperados:**

| Campo | Valor |
|---|---|
| `aprobadas` | `["base-de-datos", "busqueda"]` |
| `fallidas` | `[{ nombre: "pagos", motivo: "HTTP 503" }, { nombre: "correos", motivo: "conexión reiniciada" }]` |
| Tiempo total | Menos de 100 ms (unos 40 ms, porque las revisiones se ejecutan en paralelo) |

<details>
<summary>Solución</summary>

```ts
// src/modulo-5/ejercicio-3.ts
import assert from "node:assert/strict";

type RevisionDeSalud = { nombre: string; ejecutar: () => Promise<void> };
type ReporteDeSalud = { aprobadas: string[]; fallidas: { nombre: string; motivo: string }[] };

function esperar(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function ejecutarRevisionesDeSalud(revisiones: RevisionDeSalud[]): Promise<ReporteDeSalud> {
  const resultados: PromiseSettledResult<void>[] = await Promise.allSettled(
    revisiones.map((revision: RevisionDeSalud) => revision.ejecutar()),
  );

  const reporte: ReporteDeSalud = { aprobadas: [], fallidas: [] };
  resultados.forEach((resultado: PromiseSettledResult<void>, indice: number) => {
    const nombre: string = revisiones[indice]?.nombre ?? `revision-${indice}`;
    if (resultado.status === "fulfilled") {
      reporte.aprobadas.push(nombre);
    } else {
      // El motivo puede ser cualquier cosa: se normaliza a texto.
      const motivo: string = resultado.reason instanceof Error ? resultado.reason.message : String(resultado.reason);
      reporte.fallidas.push({ nombre, motivo });
    }
  });
  return reporte;
}

const revisiones: RevisionDeSalud[] = [
  { nombre: "base-de-datos", ejecutar: () => esperar(30) },
  {
    nombre: "pagos",
    ejecutar: async () => {
      await esperar(10);
      throw new Error("HTTP 503");
    },
  },
  { nombre: "busqueda", ejecutar: () => esperar(20) },
  {
    nombre: "correos",
    ejecutar: () => esperar(40).then(() => Promise.reject("conexión reiniciada")),
  },
];

const inicio: number = performance.now();
const reporte: ReporteDeSalud = await ejecutarRevisionesDeSalud(revisiones);
const transcurrido: number = performance.now() - inicio;

assert.deepEqual(reporte.aprobadas, ["base-de-datos", "busqueda"]);
assert.deepEqual(reporte.fallidas, [
  { nombre: "pagos", motivo: "HTTP 503" },
  { nombre: "correos", motivo: "conexión reiniciada" },
]);
assert.ok(transcurrido < 100, `Las revisiones deberían ejecutarse en paralelo, tardaron ${Math.round(transcurrido)} ms`);
console.log("Se ejecutaron todas las revisiones y se reportaron todos los fallos");
```

`allSettled` conserva el orden de la entrada, así que `resultados[indice]` siempre corresponde a `revisiones[indice]`. `revisiones.map(...)` inicia cada revisión de inmediato, y eso es lo que hace que se ejecuten en paralelo.

</details>

#### Ejercicio 4: un tiempo límite tipado y reutilizable

Escribe `conTiempoLimite<T>(operacion: () => Promise<T>, ms: number, etiqueta: string): Promise<T>` y una clase de error personalizada `ErrorTiempoOperacion` con las propiedades `etiqueta` y `tiempoLimiteMs`.

1. Si la operación termina a tiempo, devuelve su valor, con su tipo original.
2. Si tarda más de `ms`, rechaza con un `ErrorTiempoOperacion` cuyo mensaje sea `"<etiqueta> superó el tiempo límite de <ms> ms"`.
3. Si la operación se rechaza a tiempo, deja pasar su error sin cambios.
4. Siempre limpia el temporizador.

**Resultados esperados:**

| Operación | `ms` | Resultado |
|---|---|---|
| Se resuelve con `"bandeja lista"` después de 10 ms | 100 | `"bandeja lista"` |
| Se resuelve con `42` después de 10 ms | 100 | `42` (tipado como `number`) |
| Se resuelve después de 200 ms | 30 | `ErrorTiempoOperacion`, mensaje `"Consulta de correo superó el tiempo límite de 30 ms"`, `tiempoLimiteMs` = 30 |
| Se rechaza con `Error("401 Unauthorized")` después de 10 ms | 100 | El mismo `Error("401 Unauthorized")` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-5/ejercicio-4.ts
import assert from "node:assert/strict";

class ErrorTiempoOperacion extends Error {
  readonly etiqueta: string;
  readonly tiempoLimiteMs: number;

  constructor(etiqueta: string, tiempoLimiteMs: number) {
    super(`${etiqueta} superó el tiempo límite de ${tiempoLimiteMs} ms`);
    this.name = "ErrorTiempoOperacion";
    this.etiqueta = etiqueta;
    this.tiempoLimiteMs = tiempoLimiteMs;
  }
}

function esperar(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function conTiempoLimite<T>(operacion: () => Promise<T>, ms: number, etiqueta: string): Promise<T> {
  let temporizador: ReturnType<typeof setTimeout> | undefined;
  const limite: Promise<never> = new Promise<never>((_, reject) => {
    temporizador = setTimeout(() => reject(new ErrorTiempoOperacion(etiqueta, ms)), ms);
  });

  try {
    return await Promise.race([operacion(), limite]);
  } finally {
    clearTimeout(temporizador);
  }
}

const texto: string = await conTiempoLimite(
  async () => {
    await esperar(10);
    return "bandeja lista";
  },
  100,
  "Bandeja",
);
assert.equal(texto, "bandeja lista");

const conteo: number = await conTiempoLimite(() => esperar(10).then(() => 42), 100, "Contador");
assert.equal(conteo, 42);

await assert.rejects(
  conTiempoLimite(() => esperar(200), 30, "Consulta de correo"),
  (error: unknown) => {
    assert.ok(error instanceof ErrorTiempoOperacion);
    assert.equal(error.message, "Consulta de correo superó el tiempo límite de 30 ms");
    assert.equal(error.tiempoLimiteMs, 30);
    return true;
  },
);

const errorAutenticacion: Error = new Error("401 Unauthorized");
await assert.rejects(
  conTiempoLimite(() => esperar(10).then(() => Promise.reject(errorAutenticacion)), 100, "Inicio de sesión"),
  (error: unknown) => error === errorAutenticacion,
);

console.log("conTiempoLimite conserva los tipos, aplica el límite y deja pasar los errores");
```

- Recibir una **función** (`() => Promise<T>`) en lugar de una promesa le permite a `conTiempoLimite` decidir cuándo empieza la operación.
- `assert.rejects` también acepta una función de validación: debe devolver `true` para que el error se acepte. `assert.ok(condicion)` falla si la condición es falsa, y además estrecha el tipo, así que después de ella se permite `error.tiempoLimiteMs`.
- En el tercer caso, la operación lenta sigue ejecutándose en segundo plano durante 200 ms después del límite. El programa la espera antes de terminar, lo cual aquí es inofensivo; en código real, pasa un `AbortSignal` a las operaciones que admiten cancelación.

</details>

#### Ejercicio 5: el primer espejo que funcione

Escribe `descargarDelPrimeroDisponible(espejos: Espejo[]): Promise<{ espejo: string; contenido: string }>` con `Promise.any`, donde:

```ts
// src/modulo-5/ejercicio-5-tipos.ts
export type Espejo = { nombre: string; latenciaMs: number; enLinea: boolean };
```

Una función falsa `descargar(espejo)` espera `latenciaMs` y luego devuelve `"artefacto-de-build"` si `enLinea` es verdadero, o se rechaza con `Error("<nombre> fuera de línea")`. Si **todos** los espejos fallan, lanza un `Error` con el mensaje `"Fallaron todos los espejos: <nombre1> fuera de línea; <nombre2> fuera de línea"`, listando los motivos en el orden de la entrada.

**Resultados esperados:**

| Espejos | Resultado |
|---|---|
| `eu` (10 ms, fuera de línea), `us` (30 ms, en línea), `asia` (20 ms, en línea) | `{ espejo: "asia", contenido: "artefacto-de-build" }` |
| `eu` (10 ms, fuera de línea), `us` (20 ms, fuera de línea) | Error: `"Fallaron todos los espejos: eu fuera de línea; us fuera de línea"` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-5/ejercicio-5.ts
import assert from "node:assert/strict";
import type { Espejo } from "./ejercicio-5-tipos.ts";

async function descargar(espejo: Espejo): Promise<{ espejo: string; contenido: string }> {
  await new Promise<void>((resolve) => setTimeout(resolve, espejo.latenciaMs));
  if (!espejo.enLinea) {
    throw new Error(`${espejo.nombre} fuera de línea`);
  }
  return { espejo: espejo.nombre, contenido: "artefacto-de-build" };
}

async function descargarDelPrimeroDisponible(espejos: Espejo[]): Promise<{ espejo: string; contenido: string }> {
  try {
    return await Promise.any(espejos.map((espejo: Espejo) => descargar(espejo)));
  } catch (error) {
    if (error instanceof AggregateError) {
      // errors conserva el orden de la entrada, no el orden de los fallos.
      const motivos: string = error.errors
        .map((motivo: unknown) => (motivo instanceof Error ? motivo.message : String(motivo)))
        .join("; ");
      throw new Error(`Fallaron todos los espejos: ${motivos}`, { cause: error });
    }
    throw error;
  }
}

assert.deepEqual(
  await descargarDelPrimeroDisponible([
    { nombre: "eu", latenciaMs: 10, enLinea: false },
    { nombre: "us", latenciaMs: 30, enLinea: true },
    { nombre: "asia", latenciaMs: 20, enLinea: true },
  ]),
  { espejo: "asia", contenido: "artefacto-de-build" },
);

await assert.rejects(
  descargarDelPrimeroDisponible([
    { nombre: "eu", latenciaMs: 10, enLinea: false },
    { nombre: "us", latenciaMs: 20, enLinea: false },
  ]),
  { message: "Fallaron todos los espejos: eu fuera de línea; us fuera de línea" },
);
console.log("Promise.any elige el espejo más rápido que funciona");
```

`asia` gana porque es el espejo más rápido que está **en línea**; `eu` es más rápido, pero `Promise.any` ignora su rechazo. `import type` importa solo un tipo, y se elimina por completo al ejecutar.

</details>

#### Ejercicio 6: una función de reintento genérica y tipada

Escribe una función reutilizable `reintentar<T>`:

```ts
// src/modulo-5/ejercicio-6-tipos.ts
export type OpcionesDeReintento = {
  maxIntentos: number;
  esperaBaseMs: number;
  // Decide si vale la pena reintentar un error. Por defecto: reintentar todos los errores.
  debeReintentar?: (error: unknown) => boolean;
  // Se llama antes de cada espera, para registrar lo que pasa.
  alReintentar?: (intento: number, esperaMs: number, error: unknown) => void;
};
```

`reintentar<T>(operacion: (intento: number) => Promise<T>, opciones: OpcionesDeReintento): Promise<T>` debe:

1. Llamar a `operacion` con el número de intento (1, 2, 3…), y devolver su valor en cuanto tenga éxito.
2. Esperar `esperaBaseMs × 2^(intento − 1)` entre intentos.
3. Detenerse de inmediato, volviendo a lanzar el error original, si `debeReintentar` devuelve `false`.
4. Después del último intento, lanzar `Error("Falló después de <n> intentos")` con el último error como su `cause`.

**Resultados esperados:**

| Escenario | Resultado |
|---|---|
| Falla dos veces y luego devuelve `"token-123"`; `maxIntentos` 5, `esperaBaseMs` 10 | `"token-123"`; `alReintentar` recibe las esperas `[10, 20]` |
| Siempre falla con `Error("HTTP 500")`; `maxIntentos` 3 | Error `"Falló después de 3 intentos"`, cuyo `cause` tiene el mensaje `"HTTP 500"`; 3 llamadas en total |
| Falla con `Error("HTTP 401")`; `debeReintentar` devuelve `false` para 401 | El error original `"HTTP 401"` después de 1 llamada |

<details>
<summary>Solución</summary>

```ts
// src/modulo-5/ejercicio-6.ts
import assert from "node:assert/strict";
import type { OpcionesDeReintento } from "./ejercicio-6-tipos.ts";

function esperar(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function reintentar<T>(operacion: (intento: number) => Promise<T>, opciones: OpcionesDeReintento): Promise<T> {
  const debeReintentar: (error: unknown) => boolean = opciones.debeReintentar ?? (() => true);
  let ultimoError: unknown;

  for (let intento: number = 1; intento <= opciones.maxIntentos; intento++) {
    try {
      return await operacion(intento);
    } catch (error) {
      ultimoError = error;
      if (!debeReintentar(error)) {
        throw error; // No se puede reintentar: falla de inmediato con el error original.
      }
      if (intento < opciones.maxIntentos) {
        const esperaMs: number = opciones.esperaBaseMs * 2 ** (intento - 1);
        opciones.alReintentar?.(intento, esperaMs, error);
        await esperar(esperaMs);
      }
    }
  }
  throw new Error(`Falló después de ${opciones.maxIntentos} intentos`, { cause: ultimoError });
}

// Escenario 1: falla dos veces y luego tiene éxito.
const esperas: number[] = [];
const token: string = await reintentar(
  async (intento: number) => {
    if (intento < 3) throw new Error("HTTP 503");
    return "token-123";
  },
  { maxIntentos: 5, esperaBaseMs: 10, alReintentar: (_intento, esperaMs) => esperas.push(esperaMs) },
);
assert.equal(token, "token-123");
assert.deepEqual(esperas, [10, 20]);

// Escenario 2: siempre falla.
let llamadas: number = 0;
await assert.rejects(
  reintentar(
    async () => {
      llamadas++;
      throw new Error("HTTP 500");
    },
    { maxIntentos: 3, esperaBaseMs: 5 },
  ),
  (error: unknown) => {
    assert.ok(error instanceof Error);
    assert.equal(error.message, "Falló después de 3 intentos");
    assert.ok(error.cause instanceof Error);
    assert.equal(error.cause.message, "HTTP 500");
    return true;
  },
);
assert.equal(llamadas, 3);

// Escenario 3: un error que no se puede reintentar detiene todo de inmediato.
let llamadasAutenticacion: number = 0;
await assert.rejects(
  reintentar(
    async () => {
      llamadasAutenticacion++;
      throw new Error("HTTP 401");
    },
    {
      maxIntentos: 5,
      esperaBaseMs: 5,
      debeReintentar: (error: unknown) => !(error instanceof Error && error.message.includes("401")),
    },
  ),
  { message: "HTTP 401" },
);
assert.equal(llamadasAutenticacion, 1);

console.log("reintentar<T> maneja el éxito, el agotamiento y los errores no reintentables");
```

- `opciones.alReintentar?.(...)` llama a la función solo si se proporcionó.
- `ultimoError` se declara como `unknown`, porque guarda cualquier cosa que se haya lanzado.
- `debeReintentar` importa en la práctica: reintentar un `401 Unauthorized` o un `400 Bad Request` nunca ayuda, y solo retrasa el reporte del fallo.

</details>

#### Ejercicio 7: un pool de tareas con límite de concurrencia

Crear 100 usuarios de prueba con `Promise.all` envía 100 peticiones en el mismo instante, lo cual puede disparar los límites de peticiones o sobrecargar un entorno de pruebas. Escribe:

`ejecutarConConcurrencia<T, R>(elementos: T[], limite: number, trabajador: (elemento: T) => Promise<R>): Promise<R[]>`

1. Nunca ejecuta más de `limite` trabajadores al mismo tiempo.
2. Inicia un elemento nuevo en cuanto termina uno en curso.
3. Devuelve los resultados **en el orden de la entrada**.
4. Si algún trabajador falla, se rechaza con ese error.

**Resultados esperados**, para 10 elementos, `limite` 3, y un trabajador que espera un tiempo variable y devuelve `elemento * 10`:

| Verificación | Esperado |
|---|---|
| Resultados | `[0, 10, 20, 30, 40, 50, 60, 70, 80, 90]` |
| Máximo de trabajadores ejecutándose al mismo tiempo | Exactamente `3` |
| Un trabajador que se rechaza para el elemento 5 | `ejecutarConConcurrencia` se rechaza con ese error |

<details>
<summary>Solución</summary>

```ts
// src/modulo-5/ejercicio-7.ts
import assert from "node:assert/strict";

async function ejecutarConConcurrencia<T, R>(
  elementos: T[],
  limite: number,
  trabajador: (elemento: T) => Promise<R>,
): Promise<R[]> {
  const resultados: R[] = new Array<R>(elementos.length);
  let siguienteIndice: number = 0;

  // Cada "carril" toma el siguiente elemento sin reclamar hasta que no quede ninguno.
  async function carril(): Promise<void> {
    while (siguienteIndice < elementos.length) {
      const indice: number = siguienteIndice;
      siguienteIndice++; // Seguro: JavaScript ejecuta un fragmento de código a la vez, así que dos carriles nunca toman el mismo índice.
      const elemento: T = elementos[indice] as T;
      resultados[indice] = await trabajador(elemento);
    }
  }

  const cantidadCarriles: number = Math.min(limite, elementos.length);
  await Promise.all(Array.from({ length: cantidadCarriles }, () => carril()));
  return resultados;
}

let activos: number = 0;
let maxActivos: number = 0;

async function crearUsuario(id: number): Promise<number> {
  activos++;
  maxActivos = Math.max(maxActivos, activos);
  // Duraciones variables, para que los carriles terminen en un orden mezclado.
  await new Promise<void>((resolve) => setTimeout(resolve, 5 + (id % 4) * 5));
  activos--;
  return id * 10;
}

const ids: number[] = Array.from({ length: 10 }, (_, indice: number) => indice);
const creados: number[] = await ejecutarConConcurrencia(ids, 3, crearUsuario);

assert.deepEqual(creados, [0, 10, 20, 30, 40, 50, 60, 70, 80, 90]);
assert.equal(maxActivos, 3);

await assert.rejects(
  ejecutarConConcurrencia(ids, 3, async (id: number) => {
    if (id === 5) throw new Error("La API rechazó al usuario 5");
    return id;
  }),
  { message: "La API rechazó al usuario 5" },
);
console.log("El pool respeta el límite y conserva el orden de la entrada");
```

- `elementos[indice] as T` es una **aserción de tipo (type assertion)**: le dice a TypeScript "confía en mí, esto es un `T`". Aquí es segura porque `indice` siempre es menor que `elementos.length`. Usa las aserciones lo menos posible: desactivan la verificación.
- `Array.from({ length: n }, fn)` construye un arreglo de `n` elementos llamando a `fn` para cada posición.
- Escribir `resultados[indice]` en lugar de `resultados.push(...)` es lo que conserva el orden de la entrada, ya que los trabajadores terminan en cualquier orden.

</details>

#### Ejercicio 8: un generador de matriz de pruebas

Las suites multinavegador ejecutan cada prueba en cada combinación de navegador y entorno. Escribe una función generadora `matrizDePruebas(navegadores: string[], entornos: string[]): Generator<string>` que entregue `"<navegador>@<entorno>"` para cada combinación, con los navegadores en el ciclo externo. Después escribe un objeto `matrizSmoke` que implemente `Iterable<string>` con `[Symbol.iterator]`, reutilizando el generador, para que pueda usarse con `for...of` y propagarse más de una vez.

**Resultados esperados**, con los navegadores `["chromium", "firefox"]` y los entornos `["staging", "produccion"]`:

| Verificación | Resultado |
|---|---|
| `[...matrizDePruebas(...)]` | `["chromium@staging", "chromium@produccion", "firefox@staging", "firefox@produccion"]` |
| Número de combinaciones | `4` |
| `[...matrizSmoke]` propagado dos veces | Los mismos 4 valores las dos veces |
| Un objeto generador propagado dos veces | 4 valores la primera vez, `[]` la segunda |

<details>
<summary>Solución</summary>

```ts
// src/modulo-5/ejercicio-8.ts
import assert from "node:assert/strict";

function* matrizDePruebas(navegadores: string[], entornos: string[]): Generator<string> {
  for (const navegador of navegadores) {
    for (const entorno of entornos) {
      yield `${navegador}@${entorno}`;
    }
  }
}

const navegadores: string[] = ["chromium", "firefox"];
const entornos: string[] = ["staging", "produccion"];

// Un iterable crea un generador NUEVO cada vez que alguien lo recorre.
const matrizSmoke: Iterable<string> = {
  [Symbol.iterator](): Iterator<string> {
    return matrizDePruebas(navegadores, entornos);
  },
};

const esperado: string[] = ["chromium@staging", "chromium@produccion", "firefox@staging", "firefox@produccion"];

assert.deepEqual([...matrizDePruebas(navegadores, entornos)], esperado);
assert.equal([...matrizDePruebas(navegadores, entornos)].length, 4);
assert.deepEqual([...matrizSmoke], esperado);
assert.deepEqual([...matrizSmoke], esperado);

// Un objeto generador es un iterador de un solo uso: cuando termina, se queda terminado.
const deUnSoloUso: Generator<string> = matrizDePruebas(navegadores, entornos);
assert.equal([...deUnSoloUso].length, 4);
assert.deepEqual([...deUnSoloUso], []);

console.log("La matriz está completa y es reutilizable");
```

Las dos últimas aserciones muestran una diferencia importante: un **objeto generador** solo puede consumirse una vez, mientras que un **iterable** cuyo `[Symbol.iterator]` crea un generador nuevo puede consumirse cuantas veces quieras.

</details>

#### Ejercicio 9: búsqueda paginada con un generador asíncrono

Una API falsa devuelve usuarios en páginas de 3, con un total de 8 usuarios. Escribe:

1. `async function* todosLosUsuarios(tamanoPagina: number): AsyncGenerator<Usuario>`, que pida una página tras otra y entregue cada usuario.
2. `buscarPrimerInactivo(): Promise<Usuario | undefined>`, que use `for await...of` y se detenga en cuanto encuentre un usuario con `activo: false`.

Cuenta las peticiones que recibe la API falsa. Una solución correcta y perezosa no debe pedir páginas que no necesita.

```ts
// src/modulo-5/ejercicio-9-api.ts
export type Usuario = { id: number; activo: boolean };

const usuarios: Usuario[] = Array.from({ length: 8 }, (_, indice: number) => ({
  id: indice + 1,
  activo: indice + 1 !== 5, // Solo el usuario 5 está inactivo.
}));

export let conteoPeticiones: number = 0;

export async function obtenerUsuarios(
  pagina: number,
  tamanoPagina: number,
): Promise<{ usuarios: Usuario[]; hayMas: boolean }> {
  conteoPeticiones++;
  await new Promise<void>((resolve) => setTimeout(resolve, 5));
  const inicio: number = (pagina - 1) * tamanoPagina;
  return { usuarios: usuarios.slice(inicio, inicio + tamanoPagina), hayMas: inicio + tamanoPagina < usuarios.length };
}

export function reiniciarConteoPeticiones(): void {
  conteoPeticiones = 0;
}
```

**Resultados esperados:**

| Verificación | Resultado |
|---|---|
| Reunir todos los usuarios de `todosLosUsuarios(3)` | 8 usuarios, IDs del `1` al `8`; 3 peticiones |
| `buscarPrimerInactivo()` con tamaño de página 3 | `{ id: 5, activo: false }`; solo 2 peticiones (el usuario 5 está en la página 2) |

<details>
<summary>Solución</summary>

```ts
// src/modulo-5/ejercicio-9.ts
import assert from "node:assert/strict";
import { obtenerUsuarios, conteoPeticiones, reiniciarConteoPeticiones, type Usuario } from "./ejercicio-9-api.ts";

async function* todosLosUsuarios(tamanoPagina: number): AsyncGenerator<Usuario> {
  let pagina: number = 1;
  let hayMas: boolean = true;
  while (hayMas) {
    const respuesta: { usuarios: Usuario[]; hayMas: boolean } = await obtenerUsuarios(pagina, tamanoPagina);
    yield* respuesta.usuarios;
    hayMas = respuesta.hayMas;
    pagina++;
  }
}

async function buscarPrimerInactivo(): Promise<Usuario | undefined> {
  for await (const usuario of todosLosUsuarios(3)) {
    if (!usuario.activo) {
      return usuario; // Regresar también detiene el generador: no se piden más páginas.
    }
  }
  return undefined;
}

const todos: Usuario[] = [];
for await (const usuario of todosLosUsuarios(3)) {
  todos.push(usuario);
}
assert.deepEqual(
  todos.map((usuario: Usuario) => usuario.id),
  [1, 2, 3, 4, 5, 6, 7, 8],
);
assert.equal(conteoPeticiones, 3);

reiniciarConteoPeticiones();
assert.deepEqual(await buscarPrimerInactivo(), { id: 5, activo: false });
assert.equal(conteoPeticiones, 2);

console.log("La paginación es perezosa: solo se pidieron las páginas necesarias");
```

`conteoPeticiones` se importa, y aun así refleja cada cambio hecho dentro del módulo de la API. Las importaciones de los módulos ES son **enlaces vivos (live bindings)**: apuntan a la variable exportada misma, no a una copia de su valor. Por eso el módulo de la API necesita `reiniciarConteoPeticiones()`: el módulo que importa no puede asignar un valor a una variable importada.

</details>

#### Ejercicio 10: validar un lote de respuestas de API con `Result` y errores personalizados

Una prueba recibe de una API un lote de objetos de pedido, como valores `unknown`. Escribe:

1. Una clase de error personalizada `ErrorContratoApi` con las propiedades `indice` (posición en el lote), `campo` y `recibido`.
2. `validarPedido(valor: unknown, indice: number): Result<Pedido, ErrorContratoApi>`, donde `Pedido` es `{ id: string; total: number; estado: "pagado" | "pendiente" }`. Revisa los campos en este orden: el valor es un objeto, `id` es un texto no vacío, `total` es un número finito mayor o igual a 0, `estado` es `"pagado"` o `"pendiente"`. Devuelve el **primer** problema encontrado.
3. `validarLote(valores: unknown[])`, que devuelva `{ validos: Pedido[]; errores: ErrorContratoApi[] }` sin lanzar errores.
4. Por último, si hay errores, lanza **un solo** `Error` cuyo mensaje liste cada problema en su propia línea, como haría una prueba en su límite.

**Resultados esperados** para este lote:

```ts
// src/modulo-5/ejercicio-10-datos.ts
export const lote: unknown[] = [
  { id: "A-1", total: 59.99, estado: "pagado" },
  { id: "", total: 10, estado: "pagado" },
  { id: "A-3", total: "15.50", estado: "pendiente" },
  null,
  { id: "A-5", total: 0, estado: "pendiente" },
  { id: "A-6", total: 20, estado: "enviado" },
];
```

| Verificación | Resultado |
|---|---|
| IDs de los pedidos válidos | `["A-1", "A-5"]` |
| Mensajes de error | `[1] id: se esperaba un texto no vacío, se recibió ""`<br>`[2] total: se esperaba un número >= 0, se recibió "15.50"`<br>`[3] (raíz): se esperaba un objeto, se recibió null`<br>`[5] estado: se esperaba "pagado" o "pendiente", se recibió "enviado"` |
| Mensaje del error final | `4 de 6 pedidos rompieron el contrato:` seguido de los cuatro mensajes, uno por línea |

<details>
<summary>Solución</summary>

```ts
// src/modulo-5/ejercicio-10.ts
import assert from "node:assert/strict";
import { lote } from "./ejercicio-10-datos.ts";

type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };
type Pedido = { id: string; total: number; estado: "pagado" | "pendiente" };

class ErrorContratoApi extends Error {
  readonly indice: number;
  readonly campo: string;
  readonly recibido: unknown;

  constructor(indice: number, campo: string, esperado: string, recibido: unknown) {
    super(`[${indice}] ${campo}: se esperaba ${esperado}, se recibió ${JSON.stringify(recibido)}`);
    this.name = "ErrorContratoApi";
    this.indice = indice;
    this.campo = campo;
    this.recibido = recibido;
  }
}

function fallar(indice: number, campo: string, esperado: string, recibido: unknown): Result<never, ErrorContratoApi> {
  return { ok: false, error: new ErrorContratoApi(indice, campo, esperado, recibido) };
}

function validarPedido(valor: unknown, indice: number): Result<Pedido, ErrorContratoApi> {
  if (typeof valor !== "object" || valor === null) {
    return fallar(indice, "(raíz)", "un objeto", valor);
  }
  const id: unknown = "id" in valor ? valor.id : undefined;
  if (typeof id !== "string" || id.length === 0) {
    return fallar(indice, "id", "un texto no vacío", id);
  }
  const total: unknown = "total" in valor ? valor.total : undefined;
  if (typeof total !== "number" || !Number.isFinite(total) || total < 0) {
    return fallar(indice, "total", "un número >= 0", total);
  }
  const estado: unknown = "estado" in valor ? valor.estado : undefined;
  if (estado !== "pagado" && estado !== "pendiente") {
    return fallar(indice, "estado", '"pagado" o "pendiente"', estado);
  }
  return { ok: true, value: { id, total, estado } };
}

function validarLote(valores: unknown[]): { validos: Pedido[]; errores: ErrorContratoApi[] } {
  const validos: Pedido[] = [];
  const errores: ErrorContratoApi[] = [];
  valores.forEach((valor: unknown, indice: number) => {
    const resultado: Result<Pedido, ErrorContratoApi> = validarPedido(valor, indice);
    if (resultado.ok) {
      validos.push(resultado.value);
    } else {
      errores.push(resultado.error);
    }
  });
  return { validos, errores };
}

const { validos, errores } = validarLote(lote);

assert.deepEqual(
  validos.map((pedido: Pedido) => pedido.id),
  ["A-1", "A-5"],
);
assert.deepEqual(
  errores.map((error: ErrorContratoApi) => error.message),
  [
    '[1] id: se esperaba un texto no vacío, se recibió ""',
    '[2] total: se esperaba un número >= 0, se recibió "15.50"',
    "[3] (raíz): se esperaba un objeto, se recibió null",
    '[5] estado: se esperaba "pagado" o "pendiente", se recibió "enviado"',
  ],
);

// En el límite de la prueba: un solo fallo claro que lo lista todo.
assert.throws(
  () => {
    if (errores.length > 0) {
      const lineas: string = errores.map((error: ErrorContratoApi) => error.message).join("\n");
      throw new Error(`${errores.length} de ${lote.length} pedidos rompieron el contrato:\n${lineas}`);
    }
  },
  {
    message: [
      "4 de 6 pedidos rompieron el contrato:",
      '[1] id: se esperaba un texto no vacío, se recibió ""',
      '[2] total: se esperaba un número >= 0, se recibió "15.50"',
      "[3] (raíz): se esperaba un objeto, se recibió null",
      '[5] estado: se esperaba "pagado" o "pendiente", se recibió "enviado"',
    ].join("\n"),
  },
);
console.log("Se reunieron todas las violaciones del contrato y se reportaron a la vez");
```

- `JSON.stringify` hace que el valor recibido sea inequívoco en el mensaje: `"15.50"` (un texto, con comillas) es claramente distinto de `15.5` (un número).
- `const { validos, errores } = validarLote(lote)` es **desestructuración de objetos**: extrae ambas propiedades a variables de una sola vez.
- Después de que `estado !== "pagado" && estado !== "pendiente"` regresa antes, TypeScript estrecha `estado` a `"pagado" | "pendiente"`, así que el objeto final coincide con `Pedido` sin ninguna aserción.

Este es el patrón completo del módulo en un solo lugar: entrada `unknown`, estrechamiento, un error personalizado con contexto, `Result` para reunir todos los fallos, y una sola excepción precisa en el límite de la prueba.

</details>

---

## Módulo 6: El sistema de tipos intermedio

En los módulos anteriores, los tipos describían valores individuales: un `string`, un `number`, un objeto con propiedades fijas. El código de pruebas real trabaja con valores que pueden tener **varias formas**: una respuesta de API que es un éxito o un error, un selector que es un texto CSS o un ID de prueba, un estado de página que está cargando, cargado o fallido. Este módulo te enseña las herramientas que TypeScript te da para modelar esas formas con precisión, para demostrar en cada línea qué forma tienes, y para escribir código que funcione con muchos tipos a la vez sin perder seguridad.

> **Cómo ejecutar los ejemplos de este módulo:** Crea una carpeta `src/modulo-6/` en tu proyecto `ts-sdet-lab` y ejecuta cada archivo con `npx tsx src/modulo-6/<archivo>.ts`.

> **Nota:** Los mensajes de error del compilador que aparecen en este módulo se obtuvieron con `npx tsc --locale es`, que muestra los errores de TypeScript en español. Sin la opción `--locale es`, verás los mismos códigos de error (por ejemplo, `TS2322`) con el texto en inglés.

### 6.1 Uniones e intersecciones: álgebra de conjuntos aplicada a tipos

#### Un tipo es un conjunto de valores

**Concepto.** El modelo mental más útil de TypeScript es este: **un tipo es un conjunto de valores posibles**.

| Tipo | El conjunto que describe |
|---|---|
| `"aprobada"` | Un conjunto con exactamente un valor: el texto `"aprobada"` |
| `boolean` | Un conjunto con dos valores: `true` y `false` |
| `string` | El conjunto infinito de todos los textos posibles |
| `unknown` | El conjunto de **todos** los valores: el conjunto universal |
| `never` | El conjunto **vacío**: ningún valor pertenece a él |

Con este modelo, cada operación de tipos se convierte en una operación de conjuntos, las mismas que aprendiste en la escuela con los diagramas de Venn:

| Operador | Operación de conjuntos | Un valor pertenece al resultado si… |
|---|---|---|
| `A \| B` (unión, *union*) | Unión: A ∪ B | Pertenece a A **o** a B |
| `A & B` (intersección, *intersection*) | Intersección: A ∩ B | Pertenece a A **y** a B |

**La asignabilidad es la relación de subconjunto.** "¿Puedo asignar un valor de tipo `X` a una variable de tipo `Y`?" significa "¿el conjunto `X` está contenido en el conjunto `Y`?". `"aprobada"` es asignable a `string` porque el conjunto de un solo valor `{"aprobada"}` está dentro del conjunto de todos los textos. `string` no es asignable a `"aprobada"`, porque la mayoría de los textos no son `"aprobada"`.

#### Uniones de primitivos

```ts
// src/modulo-6/union-primitivos.ts
type EstadoPrueba = "aprobada" | "fallida" | "omitida";
type TiempoLimite = number | "ninguno";

function formatearTiempoLimite(tiempoLimite: TiempoLimite): string {
  // Una unión significa "uno u otro", así que el código debe manejar ambas posibilidades.
  if (tiempoLimite === "ninguno") {
    return "sin tiempo límite";
  }
  return `${tiempoLimite} ms`;
}

const estado: EstadoPrueba = "aprobada";
console.log(estado);
console.log(formatearTiempoLimite(5000));
console.log(formatearTiempoLimite("ninguno"));

// @ts-expect-error: TS2322, "pendiente" no está en el conjunto "aprobada" | "fallida" | "omitida"
const estadoInvalido: EstadoPrueba = "pendiente";
```

```bash
aprobada
5000 ms
sin tiempo límite
```

Sin la línea `@ts-expect-error`, `npx tsc --locale es` reporta:

```bash
error TS2322: El tipo '"pendiente"' no se puede asignar al tipo 'EstadoPrueba'.
```

#### Por qué `string & number` es `never`

Una intersección conserva solo los valores que pertenecen a **ambos** conjuntos. Ningún valor es un texto y un número al mismo tiempo, así que la intersección es el conjunto vacío: `never`.

```ts
// src/modulo-6/interseccion-imposible.ts
type Imposible = string & number;

// @ts-expect-error: TS2322, ningún valor puede ser un string y un number a la vez
const valor: Imposible = "a";

console.log("La línea de arriba nunca compila: Imposible es never.");
```

```bash
La línea de arriba nunca compila: Imposible es never.
```

Sin la línea `@ts-expect-error`, `npx tsc --locale es` reporta:

```bash
error TS2322: El tipo '"a"' no se puede asignar al tipo 'never'.
```

#### Uniones e intersecciones de tipos de objeto

Con los tipos de objeto, el modelo de conjuntos produce un resultado que al principio sorprende a los principiantes:

- Una **unión** de tipos de objeto te da **menos** propiedades garantizadas: solo las que existen en **todos** los miembros.
- Una **intersección** de tipos de objeto te da **más** propiedades: todas combinadas.

**Bajo el capó.** Piensa en qué valores hay en cada conjunto. Un valor de tipo `Boton | Enlace` puede ser un `Boton` o puede ser un `Enlace`. El verificador de tipos solo puede permitir lo que es seguro para **ambas** posibilidades, así que solo permite las propiedades comunes. Un valor de tipo `Entidad & MarcasDeTiempo` debe cumplir las dos descripciones a la vez, así que debe tener todas las propiedades de ambas.

```ts
// src/modulo-6/union-interseccion-objetos.ts
type Boton = { tipo: "boton"; etiqueta: string; deshabilitado: boolean };
type Enlace = { tipo: "enlace"; etiqueta: string; href: string };

function describirElemento(elemento: Boton | Enlace): string {
  // "etiqueta" y "tipo" existen en ambos miembros: siempre es seguro.
  const base: string = `${elemento.tipo}: ${elemento.etiqueta}`;

  // @ts-expect-error: TS2339, "href" solo existe en Enlace, no en Boton
  const inseguro = elemento.href;

  return base;
}

type Entidad = { id: string };
type MarcasDeTiempo = { creadoEn: string; actualizadoEn: string };

// La intersección exige todas las propiedades de ambos tipos.
type UsuarioGuardado = Entidad & MarcasDeTiempo & { correo: string };

const usuario: UsuarioGuardado = {
  id: "u-1",
  correo: "ana@example.com",
  creadoEn: "2026-11-20T10:00:00Z",
  actualizadoEn: "2026-11-27T09:30:00Z",
};

console.log(describirElemento({ tipo: "boton", etiqueta: "Guardar", deshabilitado: false }));
console.log(describirElemento({ tipo: "enlace", etiqueta: "Ayuda", href: "/ayuda" }));
console.log(`${usuario.id} ${usuario.correo} ${usuario.actualizadoEn}`);
```

```bash
boton: Guardar
enlace: Ayuda
u-1 ana@example.com 2026-11-27T09:30:00Z
```

Sin la línea `@ts-expect-error`, `npx tsc --locale es` reporta:

```bash
error TS2339: La propiedad 'href' no existe en el tipo 'Boton | Enlace'.
  La propiedad 'href' no existe en el tipo 'Boton'.
```

> **Nota:** Si dos tipos de objeto que se intersecan declaran la **misma** propiedad con tipos incompatibles, como `{ a: string } & { a: number }`, esa propiedad se convierte en `string & number`, que es `never`. El tipo sigue existiendo, pero ningún objeto real puede cumplirlo.

> **Caso de uso para SDET:** Las uniones modelan la variedad de los datos reales: un localizador que puede ser un texto CSS o un objeto con un ID de prueba, un valor de configuración que es un número o `"ninguno"`, un campo de API que es un texto o `null`. Las intersecciones componen piezas reutilizables: un `UsuarioDePrueba` construido como `Credenciales & Perfil & { rol: Rol }`. Ambas mantienen honestas a las funciones auxiliares de prueba: una función que recibe una unión está **obligada** a manejar todas las posibilidades.

---

### 6.2 Estrategias de estrechamiento de tipos

**Concepto.** Cuando un valor tiene un tipo unión, debes averiguar qué miembro es en realidad antes de usar características propias de ese miembro. El **estrechamiento de tipos** (*type narrowing*) es el proceso de refinar un tipo amplio en uno más específico, dentro de un bloque de código, usando una verificación en tiempo de ejecución que TypeScript entiende. El Módulo 1 lo presentó con `unknown`; esta sección cubre todas las estrategias de forma sistemática.

**Bajo el capó.** El verificador realiza un **análisis de flujo de control** (*control-flow analysis*): sigue cada `if`, `else`, `return`, `throw` y `switch`, y calcula el tipo posible de cada variable **en cada punto** del código. Una verificación como `typeof valor === "string"` divide el flujo en dos: dentro del `if`, el tipo es el miembro string; después del bloque (si el bloque hizo `return`), el tipo es todo lo demás.

#### `typeof`: para primitivos

```ts
// src/modulo-6/estrechar-typeof.ts
function formatearCelda(valor: string | number | boolean | null): string {
  if (valor === null) {
    return "—"; // Estrechamiento por igualdad: aquí valor es null.
  }
  if (typeof valor === "number") {
    return valor.toFixed(2); // Aquí valor es number.
  }
  if (typeof valor === "boolean") {
    return valor ? "Sí" : "No"; // Aquí valor es boolean.
  }
  return valor.trim(); // Solo queda string.
}

console.log(formatearCelda(19.5));
console.log(formatearCelda(true));
console.log(formatearCelda("  Enviado "));
console.log(formatearCelda(null));
```

```bash
19.50
Sí
Enviado
—
```

La última línea no necesita ninguna verificación: después de que `null`, `number` y `boolean` se manejaron y retornaron, el verificador sabe que solo queda `string`.

#### `instanceof`: para instancias de clases

`instanceof` verifica si un objeto fue creado por una clase (o por una clase que la extiende). Es la forma estándar de estrechar errores:

```ts
// src/modulo-6/estrechar-instanceof.ts
class ErrorDeTiempoAgotado extends Error {
  readonly tiempoLimiteMs: number;

  constructor(mensaje: string, tiempoLimiteMs: number) {
    super(mensaje);
    this.name = "ErrorDeTiempoAgotado";
    this.tiempoLimiteMs = tiempoLimiteMs;
  }
}

class ErrorElementoNoEncontrado extends Error {
  readonly selector: string;

  constructor(selector: string) {
    super(`Ningún elemento coincide con ${selector}`);
    this.name = "ErrorElementoNoEncontrado";
    this.selector = selector;
  }
}

function explicarFallo(error: unknown): string {
  if (error instanceof ErrorDeTiempoAgotado) {
    return `Tiempo agotado después de ${error.tiempoLimiteMs} ms`; // Aquí error es ErrorDeTiempoAgotado.
  }
  if (error instanceof ErrorElementoNoEncontrado) {
    return `Falta el elemento: ${error.selector}`;
  }
  if (error instanceof Error) {
    return `Error inesperado: ${error.message}`;
  }
  return `Se lanzó algo que no es un Error: ${String(error)}`;
}

console.log(explicarFallo(new ErrorDeTiempoAgotado("La página no cargó", 30_000)));
console.log(explicarFallo(new ErrorElementoNoEncontrado("#checkout")));
console.log(explicarFallo(new Error("disco lleno")));
console.log(explicarFallo("un texto simple"));
```

```bash
Tiempo agotado después de 30000 ms
Falta el elemento: #checkout
Error inesperado: disco lleno
Se lanzó algo que no es un Error: un texto simple
```

El orden de las verificaciones importa: `ErrorDeTiempoAgotado` también es un `Error`, así que las clases específicas deben verificarse **antes** que el `Error` general.

#### El operador `in`: para formas de objetos

Cuando los miembros de una unión son objetos simples sin una etiqueta común, `"propiedad" in valor` estrecha a los miembros que declaran esa propiedad:

```ts
// src/modulo-6/estrechar-in.ts
type LocalizadorCss = { css: string };
type LocalizadorRol = { rol: string; nombre: string };
type LocalizadorTexto = { texto: string; exacto: boolean };

type Localizador = LocalizadorCss | LocalizadorRol | LocalizadorTexto;

function describirLocalizador(localizador: Localizador): string {
  if ("css" in localizador) {
    return `CSS ${localizador.css}`;
  }
  if ("rol" in localizador) {
    return `rol=${localizador.rol} nombre="${localizador.nombre}"`;
  }
  return `texto "${localizador.texto}"${localizador.exacto ? " (exacto)" : ""}`;
}

console.log(describirLocalizador({ css: "#login" }));
console.log(describirLocalizador({ rol: "button", nombre: "Iniciar sesión" }));
console.log(describirLocalizador({ texto: "Bienvenido de nuevo", exacto: true }));
```

```bash
CSS #login
rol=button nombre="Iniciar sesión"
texto "Bienvenido de nuevo" (exacto)
```

`"button"` se queda en inglés porque es el nombre de un rol de accesibilidad (ARIA), que el navegador define así.

#### Resumen de las estrategias de estrechamiento

| Estrategia | Ejemplo | Ideal para |
|---|---|---|
| Igualdad | `valor === null`, `estado === "fallida"` | `null`, `undefined`, tipos literales |
| `typeof` | `typeof valor === "string"` | Primitivos |
| `instanceof` | `error instanceof ErrorDeTiempoAgotado` | Instancias de clases, sobre todo errores |
| `in` | `"rol" in localizador` | Uniones de formas de objetos |
| Veracidad (*truthiness*) | `if (valor)` | Quitar `null` y `undefined`, pero cuidado: también quita `0` y `""` (Módulo 1) |
| Propiedad discriminante | `switch (solicitud.estado)` | Uniones discriminadas (sección 6.3) |
| Predicado de tipo | `if (esUsuario(valor))` | Tus propias verificaciones reutilizables (sección 6.4) |
| Función de aserción | `afirmarEsUsuario(valor)` | Verificaciones que lanzan un error si fallan (sección 6.5) |

---

### 6.3 Uniones discriminadas

#### Qué son

**Concepto.** Una **unión discriminada** (*discriminated union*, también llamada **unión etiquetada** o *tagged union*) es una unión de tipos de objeto que comparten una propiedad, el **discriminante** o **etiqueta**, cuyo tipo es un **literal** distinto en cada miembro. Verificar la etiqueta te dice exactamente qué miembro tienes, igual que la etiqueta de una caja te dice qué hay dentro antes de abrirla.

El requerimiento del curso usa los nombres en inglés `LoadingState | SuccessState<T> | ErrorState`; aquí se llaman `EstadoCargando | EstadoExito<T> | EstadoError`:

```ts
// src/modulo-6/estado-solicitud.ts
// T es un parámetro de tipo: "el tipo de los datos". La sección 6.6 explica los genéricos a fondo.
type EstadoCargando = { estado: "cargando" };
type EstadoExito<T> = { estado: "éxito"; datos: T; recibidoEn: string };
type EstadoError = { estado: "error"; mensaje: string; estadoHttp: number };

type EstadoSolicitud<T> = EstadoCargando | EstadoExito<T> | EstadoError;

type Producto = { nombre: string; precio: number };

function afirmarNunca(valor: never): never {
  throw new Error(`Estado no manejado: ${JSON.stringify(valor)}`);
}

function mostrarProductos(solicitud: EstadoSolicitud<Producto[]>): string {
  switch (solicitud.estado) {
    case "cargando":
      return "Cargando productos...";
    case "éxito":
      // Aquí TypeScript sabe que solicitud es EstadoExito<Producto[]>: datos existe.
      return `${solicitud.datos.length} productos (recibidos a las ${solicitud.recibidoEn})`;
    case "error":
      // Aquí solicitud es EstadoError: mensaje y estadoHttp existen.
      return `Error ${solicitud.estadoHttp}: ${solicitud.mensaje}`;
    default:
      return afirmarNunca(solicitud);
  }
}

console.log(mostrarProductos({ estado: "cargando" }));
console.log(
  mostrarProductos({
    estado: "éxito",
    datos: [
      { nombre: "Teclado", precio: 49.99 },
      { nombre: "Mouse", precio: 19.99 },
    ],
    recibidoEn: "10:42:07",
  }),
);
console.log(mostrarProductos({ estado: "error", mensaje: "Servicio no disponible", estadoHttp: 503 }));
```

```bash
Cargando productos...
2 productos (recibidos a las 10:42:07)
Error 503: Servicio no disponible
```

**Bajo el capó.** Cuando el verificador ve `solicitud.estado === "éxito"` (o un `case "éxito":`), **filtra** la unión: conserva solo los miembros cuyo tipo de `estado` puede ser `"éxito"`. Solo `EstadoExito<T>` cumple, así que `solicitud` se convierte en `EstadoExito<T>` en esa rama. Antes de cualquier verificación, acceder a una propiedad propia de un miembro es un error:

```ts
// src/modulo-6/discriminante-obligatorio.ts
type EstadoCargando = { estado: "cargando" };
type EstadoExito = { estado: "éxito"; datos: number };
type EstadoError = { estado: "error"; mensaje: string };
type Estado = EstadoCargando | EstadoExito | EstadoError;

function leerDatos(solicitud: Estado): number {
  // @ts-expect-error: TS2339, datos solo existe en EstadoExito
  const sinVerificar = solicitud.datos;

  if (solicitud.estado === "éxito") {
    return solicitud.datos; // Seguro: estrechado por el discriminante.
  }
  return -1;
}

console.log(leerDatos({ estado: "éxito", datos: 42 }));
console.log(leerDatos({ estado: "cargando" }));
```

```bash
42
-1
```

Sin la línea `@ts-expect-error`, `npx tsc --locale es` reporta:

```bash
error TS2339: La propiedad 'datos' no existe en el tipo 'Estado'.
  La propiedad 'datos' no existe en el tipo 'EstadoCargando'.
```

#### Hacer imposibles los estados imposibles

Compara la unión discriminada con la "bolsa de propiedades opcionales" que usan muchos proyectos:

```ts
// src/modulo-6/estados-imposibles.ts
// Una bolsa de propiedades opcionales: se permite cualquier combinación, incluso las absurdas.
type EstadoSuelto = {
  estaCargando: boolean;
  datos?: string[];
  error?: string;
};

// Compila, pero está cargando, con éxito Y con error al mismo tiempo.
const absurdo: EstadoSuelto = { estaCargando: true, datos: ["a"], error: "tiempo agotado" };

// Una unión discriminada: solo se pueden escribir estados reales.
type EstadoEstricto =
  | { estado: "cargando" }
  | { estado: "éxito"; datos: string[] }
  | { estado: "error"; error: string };

const valido: EstadoEstricto = { estado: "éxito", datos: ["a"] };

// @ts-expect-error: TS2353, un estado de éxito no puede llevar un error
const rechazado: EstadoEstricto = { estado: "éxito", datos: ["a"], error: "tiempo agotado" };

console.log(absurdo.estaCargando, valido.estado);
```

```bash
true éxito
```

Sin la línea `@ts-expect-error`, `npx tsc --locale es` reporta:

```bash
error TS2353: El literal de objeto solo puede especificar propiedades conocidas y 'error' no existe en el tipo '{ estado: "éxito"; datos: string[]; }'.
```

> **Caso de uso para SDET:** Los frameworks de pruebas están llenos de estados: el resultado de una prueba es aprobado, fallido u omitido; una llamada a la API tuvo éxito o falló; una página está cargando o lista. Cuando las funciones auxiliares de prueba devuelven uniones discriminadas, el compilador obliga a cada código que las llama a manejar cada resultado, y con una función como `afirmarNunca` (Módulo 1), agregar un resultado nuevo convierte en error de compilación cada lugar que lo ignora. Además, documenta la API: leer el tipo te dice todos los resultados posibles.

---

### 6.4 Predicados de tipo personalizados

#### Qué son

**Concepto.** Un **predicado de tipo** (*type predicate*) es una función que devuelve un `boolean` y además le dice al compilador qué significa ese boolean. Su tipo de retorno se escribe `valor is AlgunTipo`: "si esta función devuelve `true`, entonces `valor` es un `AlgunTipo`". Convierte un grupo de verificaciones en una guarda de tipo (*type guard*) reutilizable y con nombre.

```ts
// src/modulo-6/predicado-de-tipo.ts
type Usuario = { id: string; correo: string };

function esUsuario(valor: unknown): valor is Usuario {
  return (
    typeof valor === "object" &&
    valor !== null &&
    "id" in valor &&
    typeof valor.id === "string" &&
    "correo" in valor &&
    typeof valor.correo === "string"
  );
}

const desdeApi: unknown = JSON.parse('{"id": "u-7", "correo": "luis@example.com"}');

if (esUsuario(desdeApi)) {
  // Estrechado: dentro de este bloque, desdeApi es Usuario.
  console.log(`Usuario válido ${desdeApi.id} <${desdeApi.correo}>`);
}

// Los predicados también estrechan arreglos cuando se usan con filter.
const mezclados: unknown[] = [
  { id: "u-1", correo: "a@example.com" },
  { id: 2, correo: "b@example.com" },
  null,
  { id: "u-3", correo: "c@example.com" },
];
const usuarios: Usuario[] = mezclados.filter(esUsuario);
console.log(`${usuarios.length} usuarios válidos: ${usuarios.map((usuario: Usuario): string => usuario.id).join(", ")}`);
```

```bash
Usuario válido u-7 <luis@example.com>
2 usuarios válidos: u-1, u-3
```

`mezclados.filter(esUsuario)` devuelve `Usuario[]`, no `unknown[]`: `filter` entiende los predicados. Desde TypeScript 5.5, el compilador incluso **infiere** un predicado a partir de funciones flecha simples, así que `valores.filter((v) => v !== null)` devuelve un arreglo sin `null`.

#### El compilador confía en ti

**Bajo el capó.** TypeScript **no** verifica que el cuerpo de un predicado cumpla la promesa que declara. Un predicado es un contrato que tú escribes; si el cuerpo está mal, el compilador estrecha de todos modos, y el error aparece en tiempo de ejecución:

```ts
// src/modulo-6/predicado-mentiroso.ts
type Usuario = { id: string; correo: string };

// Cuerpo incorrecto: solo verifica que el valor sea un objeto.
function esUsuarioFlojo(valor: unknown): valor is Usuario {
  return typeof valor === "object" && valor !== null;
}

const datos: unknown = { id: "u-1" }; // Sin correo.

if (esUsuarioFlojo(datos)) {
  try {
    console.log(datos.correo.toUpperCase());
  } catch (error) {
    if (error instanceof Error) {
      console.log(`${error.name}: ${error.message}`);
    }
  }
}
```

```bash
TypeError: Cannot read properties of undefined (reading 'toUpperCase')
```

(Los mensajes de error que genera Node.js al ejecutar el código, como este, solo existen en inglés.)

#### Por qué el parámetro debe ser `unknown` y no `any`

Encontrarás predicados escritos como `function isSuccess(res: any): res is ApiResponse`, que es como aparece en el requerimiento del curso. Con `any`, el compilador **no** verifica nada dentro del predicado, así que el propio predicado puede fallar justo con los datos incorrectos que debía rechazar:

```ts
// src/modulo-6/predicado-any-vs-unknown.ts
type RespuestaExitosa = { estado: "éxito"; datos: string };

// Con any: compila, pero falla cuando la respuesta es null.
function esExitosaAny(res: any): res is RespuestaExitosa {
  return res.estado === "éxito";
}

// Con unknown: el compilador obliga a hacer cada verificación antes de cada acceso.
function esExitosa(res: unknown): res is RespuestaExitosa {
  return (
    typeof res === "object" &&
    res !== null &&
    "estado" in res &&
    res.estado === "éxito" &&
    "datos" in res &&
    typeof res.datos === "string"
  );
}

const respuestaMala: unknown = null;

try {
  console.log(esExitosaAny(respuestaMala));
} catch (error) {
  if (error instanceof Error) {
    console.log(`versión any: ${error.message}`);
  }
}
console.log(`versión unknown: ${esExitosa(respuestaMala)}`);
console.log(`versión unknown, datos válidos: ${esExitosa({ estado: "éxito", datos: "ok" })}`);
```

```bash
versión any: Cannot read properties of null (reading 'estado')
versión unknown: false
versión unknown, datos válidos: true
```

Con `unknown`, escribir `res.estado` antes de demostrar que `res` es un objeto que no es `null` es un error de compilación (`TS18046`). El compilador te guía para que escribas la verificación completa.

> **Caso de uso para SDET:** Los predicados de tipo son el puente entre los datos sin tipo (cuerpos de respuestas de API, fixtures JSON, variables de entorno, mensajes del navegador) y el código de prueba tipado. Escribe un predicado por cada payload importante, cúbrelo con pruebas unitarias (porque el compilador confía en él a ciegas) y reutilízalo en cada prueba que lea ese payload.

---

### 6.5 Funciones de aserción

**Concepto.** Una **función de aserción** (*assertion function*) es una función que **lanza un error** si una condición es falsa, y le dice al compilador que, si retorna normalmente, la condición es verdadera. Hay dos formas:

| Firma | Significado después de que la llamada retorna |
|---|---|
| `asserts condicion` | El argumento `condicion` era verdadero (*truthy*) |
| `asserts valor is AlgunTipo` | `valor` es un `AlgunTipo` |

Un predicado de tipo se usa dentro de un `if`; una función de aserción **es** la verificación: después de la llamada, el resto del código queda estrechado, sin `if` y sin sangría extra.

```ts
// src/modulo-6/funciones-de-asercion.ts
function afirmar(condicion: unknown, mensaje: string): asserts condicion {
  if (!condicion) {
    throw new Error(`Aserción fallida: ${mensaje}`);
  }
}

function afirmarEsString(valor: unknown, nombre: string): asserts valor is string {
  if (typeof valor !== "string") {
    throw new Error(`Se esperaba que ${nombre} fuera un string, se recibió ${typeof valor}`);
  }
}

const entorno: { [clave: string]: string | undefined } = { BASE_URL: "https://staging.example.com" };

const urlBase: string | undefined = entorno.BASE_URL;
afirmar(urlBase !== undefined, "BASE_URL debe estar definida");
// A partir de aquí, urlBase es string: no hace falta ningún "if".
console.log(urlBase.toUpperCase());

const token: unknown = JSON.parse('"abc123"');
afirmarEsString(token, "token");
console.log(token.length);

try {
  afirmarEsString(42, "idUsuario");
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}
```

```bash
HTTPS://STAGING.EXAMPLE.COM
6
Se esperaba que idUsuario fuera un string, se recibió number
```

**Bajo el capó.** Para el análisis de flujo de control, una llamada a una función de aserción se comporta exactamente como `if (!condicion) throw ...`: el verificador sabe que la ejecución solo continúa después de la llamada cuando la aserción se cumplió.

#### La regla de la anotación de tipo explícita

Para aplicar ese análisis, el verificador debe saber **mientras construye el flujo de control** que la llamada es una aserción. En esa etapa no ejecuta la inferencia de tipos completa, así que cada nombre de la llamada debe tener un tipo **declarado explícitamente**. Una declaración de función cumple; una función flecha guardada en un `const` sin anotación de tipo, no:

```ts
// src/modulo-6/anotacion-asercion.ts
// Una función flecha sin un tipo explícito en la variable.
const afirmarNumeroInferido = (valor: unknown): asserts valor is number => {
  if (typeof valor !== "number") throw new Error("No es un número");
};

// La misma función flecha, con el tipo de la variable escrito explícitamente.
const afirmarNumero: (valor: unknown) => asserts valor is number = (valor: unknown): asserts valor is number => {
  if (typeof valor !== "number") throw new Error("No es un número");
};

const entrada: unknown = 7;

// @ts-expect-error: TS2775, el destino de la llamada no tiene una anotación de tipo explícita
afirmarNumeroInferido(entrada);

afirmarNumero(entrada);
console.log(entrada + 1);
```

```bash
8
```

Sin la línea `@ts-expect-error`, `npx tsc --locale es` reporta:

```bash
error TS2775: Las aserciones requieren que todos los nombres del destino de llamada se declaren con una anotación de tipo explícito.
```

La forma más sencilla de evitar el problema: escribe las funciones de aserción como **declaraciones de función** (`function afirmarX(...)`), como en el ejemplo anterior.

> **Nota:** El `assert.ok(valor)` (y `assert(valor)`) que trae Node.js está declarado como `asserts value`. Después de `assert.ok(usuario)`, TypeScript sabe que `usuario` no es `null` ni `undefined`.

> **Caso de uso para SDET:** El código de prueba lee valores que "deben" existir: una variable de entorno, el atributo de un elemento, un elemento devuelto por `find`. Una función de aserción convierte "debe existir" en un mensaje de error claro en la línea exacta, **y** quita `undefined` del tipo, así que el resto de la prueba no necesita `?.` ni `!`. Las aserciones `expect(...)` de Playwright no estrechan tipos, por eso las funciones de aserción propias son un complemento común en pruebas de API y en pruebas con muchos datos.

---

### 6.6 Genéricos desde la raíz

#### El problema que resuelven los genéricos

**Concepto.** Imagina una función que devuelve el primer elemento de una lista. Debería funcionar con una lista de usuarios, una lista de números o una lista de selectores. Sin genéricos, tienes tres malas opciones:

```ts
// src/modulo-6/problema-genericos.ts
// Opción 1: una función por tipo. Código duplicado.
function primerNumero(elementos: number[]): number | undefined {
  return elementos[0];
}

// Opción 2: any. Funciona con todo, pero el resultado pierde su tipo.
function primeroAny(elementos: any[]): any {
  return elementos[0];
}

// Opción 3: unknown. Es segura, pero quien la llama debe volver a verificar un tipo que ya conocía.
function primeroUnknown(elementos: unknown[]): unknown {
  return elementos[0];
}

const desdeAny = primeroAny(["#login", "#submit"]);
// Compila (any), pero falla al ejecutarse: los strings no tienen el método toFixed.
try {
  console.log(desdeAny.toFixed(2));
} catch (error) {
  if (error instanceof Error) {
    console.log(`any perdió el tipo: ${error.message}`);
  }
}

const desdeUnknown: unknown = primeroUnknown(["#login", "#submit"]);
console.log(typeof desdeUnknown === "string" ? desdeUnknown.toUpperCase() : "no es un string");
console.log(primerNumero([10, 20]));
```

```bash
any perdió el tipo: desdeAny.toFixed is not a function
#LOGIN
10
```

Los **genéricos** (*generics*) lo resuelven con un **parámetro de tipo** (*type parameter*): una variable que representa un tipo, igual que un parámetro de función representa un valor. Quien llama a la función decide el tipo real, y la función lo conserva.

```ts
// src/modulo-6/funciones-genericas.ts
// <T> declara un parámetro de tipo. T se completa en cada llamada.
function primero<T>(elementos: T[]): T | undefined {
  return elementos[0];
}

function identidad<T>(valor: T): T {
  return valor;
}

function envolverEnArreglo<T>(valor: T): T[] {
  return [valor];
}

// T se infiere a partir de los argumentos.
const selector: string | undefined = primero(["#login", "#submit"]);
const cantidadReintentos: number | undefined = primero([3, 5]);

// T también se puede indicar explícitamente, entre los signos < y >.
const explicito: string = identidad<string>("staging");

console.log(selector?.toUpperCase());
console.log(cantidadReintentos);
console.log(explicito);
console.log(envolverEnArreglo({ navegador: "chromium" }));

// @ts-expect-error: TS2345, T se fijó como string, así que se rechaza un number
identidad<string>(5);
```

```bash
#LOGIN
3
staging
[ { navegador: 'chromium' } ]
```

Sin la línea `@ts-expect-error`, `npx tsc --locale es` reporta:

```bash
error TS2345: No se puede asignar un argumento de tipo "number" al parámetro de tipo "string".
```

#### Cómo infiere el compilador los argumentos de tipo

**Bajo el capó.** En cada llamada, el verificador compara los tipos de los argumentos con los tipos de los parámetros y despeja los parámetros de tipo: si el parámetro es `T[]` y el argumento es `string[]`, entonces `T` es `string`. Cuando los elementos tienen tipos distintos, los combina en una unión:

```ts
// src/modulo-6/inferencia-generica.ts
function primero<T>(elementos: T[]): T | undefined {
  return elementos[0];
}

// T se infiere como string | number.
const primerMixto = primero([1, "a"]);

// @ts-expect-error: TS2322, el resultado también puede ser un string o undefined
const soloNumero: number = primerMixto;

console.log(primerMixto);
```

```bash
1
```

Sin la línea `@ts-expect-error`, `npx tsc --locale es` reporta:

```bash
error TS2322: El tipo 'string | number | undefined' no se puede asignar al tipo 'number'.
  El tipo 'undefined' no se puede asignar al tipo 'number'.
```

**Los genéricos se borran.** Como todos los tipos, `T` desaparece cuando el código se ejecuta (Módulo 0). Dentro de una función genérica no puedes preguntar "¿qué es `T`?" en tiempo de ejecución: no existe `typeof T`. Si necesitas verificar el tipo de un valor al ejecutar, sigues necesitando una guarda de tipo.

#### Interfaces y clases genéricas

Las interfaces y las clases (Módulo 4) también pueden recibir parámetros de tipo. El ejemplo clásico en automatización de pruebas es un contenedor para las respuestas de una API (el `ApiResponse<T>` del requerimiento, aquí `RespuestaApi<T>`):

```ts
// src/modulo-6/interfaz-clase-generica.ts
interface RespuestaApi<T> {
  estado: number;
  datos: T;
  duracionMs: number;
}

type Producto = { sku: string; precio: number };
type Pedido = { id: string; total: number };

const respuestaProductos: RespuestaApi<Producto[]> = {
  estado: 200,
  datos: [{ sku: "KB-01", precio: 49.99 }],
  duracionMs: 120,
};

const respuestaPedido: RespuestaApi<Pedido> = {
  estado: 201,
  datos: { id: "PED-000007", total: 49.99 },
  duracionMs: 340,
};

// Una clase genérica: un almacén tipado, en memoria, para las respuestas capturadas durante una prueba.
class GrabadoraDeRespuestas<T> {
  private readonly registros: RespuestaApi<T>[] = [];

  registrar(respuesta: RespuestaApi<T>): void {
    this.registros.push(respuesta);
  }

  masLenta(): RespuestaApi<T> | undefined {
    let resultado: RespuestaApi<T> | undefined = undefined;
    for (const respuesta of this.registros) {
      if (resultado === undefined || respuesta.duracionMs > resultado.duracionMs) {
        resultado = respuesta;
      }
    }
    return resultado;
  }

  get cantidad(): number {
    return this.registros.length;
  }
}

const pedidos: GrabadoraDeRespuestas<Pedido> = new GrabadoraDeRespuestas<Pedido>();
pedidos.registrar(respuestaPedido);
pedidos.registrar({ estado: 201, datos: { id: "PED-000008", total: 15.5 }, duracionMs: 95 });

console.log(respuestaProductos.datos[0]?.sku);
console.log(pedidos.cantidad);
console.log(pedidos.masLenta()?.datos.id);
```

```bash
KB-01
2
PED-000007
```

`GrabadoraDeRespuestas<Pedido>` solo acepta `RespuestaApi<Pedido>`: registrar en ella una respuesta de productos es un error de compilación.

#### Restricciones genéricas

Dentro de una función genérica, `T` podría ser **cualquier cosa**, así que casi no puedes hacer nada con él: no puedes leer `elemento.id`, porque no todos los tipos tienen un `id`. Una **restricción genérica** (*generic constraint*), escrita `T extends Algo`, limita `T` a los tipos asignables a `Algo`, y a cambio te deja usar lo que `Algo` garantiza.

```ts
// src/modulo-6/restricciones-genericas.ts
// T debe tener al menos un id de tipo string. Puede tener más propiedades.
function buscarPorId<T extends { id: string }>(elementos: T[], id: string): T | undefined {
  for (const elemento of elementos) {
    if (elemento.id === id) {
      return elemento;
    }
  }
  return undefined;
}

type UsuarioDePrueba = { id: string; correo: string; rol: "admin" | "lector" };
type Cupon = { id: string; porcentajeDescuento: number };

const usuarios: UsuarioDePrueba[] = [
  { id: "u-1", correo: "ana@example.com", rol: "admin" },
  { id: "u-2", correo: "luis@example.com", rol: "lector" },
];
const cupones: Cupon[] = [{ id: "BIENVENIDA10", porcentajeDescuento: 10 }];

// El resultado conserva el tipo completo: UsuarioDePrueba, no solo { id: string }.
const lector: UsuarioDePrueba | undefined = buscarPorId(usuarios, "u-2");
console.log(lector?.correo);
console.log(buscarPorId(cupones, "BIENVENIDA10")?.porcentajeDescuento);

const nombres: { nombre: string }[] = [{ nombre: "aquí no hay id" }];
// @ts-expect-error: TS2345, { nombre: string } no cumple la restricción
buscarPorId(nombres, "x");
```

```bash
luis@example.com
10
```

Sin la línea `@ts-expect-error`, `npx tsc --locale es` reporta:

```bash
error TS2345: No se puede asignar un argumento de tipo "{ nombre: string; }[]" al parámetro de tipo "{ id: string; }[]".
  La propiedad "id" falta en el tipo "{ nombre: string; }", pero es obligatoria en el tipo "{ id: string; }".
```

#### `K extends keyof T`: restringir un parámetro de tipo con otro

`keyof T` es la unión de los nombres de las propiedades de `T` (el Módulo 7 lo cubre a fondo). `keyof UsuarioDePrueba` es `"id" | "correo" | "rol"`. Un segundo parámetro de tipo restringido con `K extends keyof T` solo acepta nombres de propiedades reales, y `T[K]` (un **tipo de acceso indexado**, *indexed access type*) es el tipo de esa propiedad:

```ts
// src/modulo-6/restriccion-keyof.ts
function obtenerPropiedad<T, K extends keyof T>(objeto: T, clave: K): T[K] {
  return objeto[clave];
}

function extraer<T, K extends keyof T>(elementos: T[], clave: K): T[K][] {
  const valores: T[K][] = [];
  for (const elemento of elementos) {
    valores.push(elemento[clave]);
  }
  return valores;
}

type UsuarioDePrueba = { id: string; correo: string; edad: number };

const ana: UsuarioDePrueba = { id: "u-1", correo: "ana@example.com", edad: 31 };
const equipo: UsuarioDePrueba[] = [ana, { id: "u-2", correo: "luis@example.com", edad: 40 }];

const correo: string = obtenerPropiedad(ana, "correo"); // T[K] es string
const edad: number = obtenerPropiedad(ana, "edad"); // T[K] es number
const correos: string[] = extraer(equipo, "correo");

console.log(correo, edad);
console.log(correos);

// @ts-expect-error: TS2345, "telefono" no es una propiedad de UsuarioDePrueba
obtenerPropiedad(ana, "telefono");
```

```bash
ana@example.com 31
[ 'ana@example.com', 'luis@example.com' ]
```

Sin la línea `@ts-expect-error`, `npx tsc --locale es` reporta:

```bash
error TS2345: No se puede asignar un argumento de tipo ""telefono"" al parámetro de tipo "keyof UsuarioDePrueba".
```

Un nombre de propiedad mal escrito, el tipo de bug que en JavaScript simple devuelve `undefined` en silencio, se convierte en un error de compilación.

#### Parámetros de tipo por defecto

Un parámetro de tipo puede tener un **valor por defecto**, que se usa cuando quien llama no indica uno y no se puede inferir:

```ts
// src/modulo-6/genericos-por-defecto.ts
// Sin un argumento de tipo, datos es unknown: seguro por defecto.
interface RespuestaApi<T = unknown> {
  estado: number;
  datos: T;
}

type Paginacion = { pagina: number; total: number };

// Dos parámetros de tipo; el segundo tiene un valor por defecto.
interface RespuestaPaginada<T, M = Paginacion> {
  elementos: T[];
  meta: M;
}

const cruda: RespuestaApi = { estado: 200, datos: JSON.parse('{"ok": true}') };
const tipada: RespuestaApi<{ ok: boolean }> = { estado: 200, datos: { ok: true } };
const paginada: RespuestaPaginada<string> = { elementos: ["a", "b"], meta: { pagina: 1, total: 2 } };
const conCursor: RespuestaPaginada<string, { siguienteCursor: string | null }> = {
  elementos: ["c"],
  meta: { siguienteCursor: null },
};

// cruda.datos es unknown: hay que verificarlo antes de usarlo.
console.log(typeof cruda.datos === "object" && cruda.datos !== null && "ok" in cruda.datos);
console.log(tipada.datos.ok);
console.log(paginada.meta.total, conCursor.meta.siguienteCursor);
```

```bash
true
true
2 null
```

Elegir `unknown` como valor por defecto es una decisión de seguridad deliberada: quien olvide indicar el tipo recibe un valor que debe validar, en lugar de un `any` que esconde bugs.

#### Los genéricos no validan datos

Un patrón común y peligroso en las funciones auxiliares de pruebas de API es una función de lectura "tipada" que solo **afirma** un tipo:

```ts
// src/modulo-6/validacion-generica.ts
type Usuario = { id: string; correo: string };

// Peligroso: "as T" es una aserción de tipo. Le dice al compilador que confíe en ti, y no verifica nada.
function parsearJsonInseguro<T>(texto: string): T {
  return JSON.parse(texto) as T;
}

// Seguro: quien llama debe pasar un predicado de tipo que realmente verifique los datos.
function parsearJson<T>(texto: string, esValido: (valor: unknown) => valor is T, etiqueta: string): T {
  const valor: unknown = JSON.parse(texto);
  if (!esValido(valor)) {
    throw new Error(`La respuesta no coincide con ${etiqueta}: ${texto}`);
  }
  return valor;
}

function esUsuario(valor: unknown): valor is Usuario {
  return (
    typeof valor === "object" &&
    valor !== null &&
    "id" in valor &&
    typeof valor.id === "string" &&
    "correo" in valor &&
    typeof valor.correo === "string"
  );
}

const cuerpoRoto: string = '{"id": 42}';

const usuarioInseguro: Usuario = parsearJsonInseguro<Usuario>(cuerpoRoto);
console.log(`Inseguro: el correo es ${usuarioInseguro.correo}`);

try {
  parsearJson(cuerpoRoto, esUsuario, "Usuario");
} catch (error) {
  if (error instanceof Error) {
    console.log(`Seguro: ${error.message}`);
  }
}

console.log(`Válido: ${parsearJson('{"id": "u-1", "correo": "a@example.com"}', esUsuario, "Usuario").correo}`);
```

```bash
Inseguro: el correo es undefined
Seguro: La respuesta no coincide con Usuario: {"id": 42}
Válido: a@example.com
```

`T` en `parsearJson` se infiere a partir del predicado: pasar `esUsuario` hace que `T` sea `Usuario`.

> **Caso de uso para SDET:** Los genéricos son lo que hace reutilizable la infraestructura de pruebas sin perder los tipos: un solo `buscarPorId` para todas las entidades, una sola `GrabadoraDeRespuestas<T>` para todos los endpoints, un solo `parsearJson<T>` para todos los payloads. El propio Playwright está construido sobre ellos: las fixtures se declaran con `test.extend<MisFixtures>()`, y `page.evaluate<R>()` devuelve el tipo de la función que le pasas. La regla de oro: un tipo genérico es una promesa sobre el **código**; solo una verificación en tiempo de ejecución puede hacer una promesa sobre los **datos**.

---

### Ejercicios del Módulo 6

Diez ejercicios. Cada solución incluye verificaciones con `assert`: una solución correcta se ejecuta sin errores e imprime un mensaje de confirmación.

#### Ejercicio 1: estrechar un selector flexible

Las funciones auxiliares al estilo de Playwright suelen aceptar selectores en varias formas. Escribe `aSelectorPlaywright(selector: Selector): string`:

```ts
// src/modulo-6/ejercicio-1-tipos.ts
export type Selector = string | { idPrueba: string } | { rol: string; nombre?: string } | { texto: string; exacto: boolean };
```

| Entrada | Salida |
|---|---|
| `"#login"` | `"#login"` |
| `{ idPrueba: "enviar" }` | `"[data-testid=\"enviar\"]"` |
| `{ rol: "button", nombre: "Guardar" }` | `"role=button[name=\"Guardar\"]"` |
| `{ rol: "dialog" }` | `"role=dialog"` |
| `{ texto: "Bienvenido", exacto: true }` | `"text=\"Bienvenido\""` |
| `{ texto: "Bienvenido", exacto: false }` | `"text=Bienvenido"` |

Las salidas usan la sintaxis de selectores de Playwright (`role=`, `name=`, `text=`, `data-testid`), por eso esas palabras se quedan en inglés.

<details>
<summary>Solución</summary>

```ts
// src/modulo-6/ejercicio-1.ts
import assert from "node:assert/strict";
import type { Selector } from "./ejercicio-1-tipos.ts";

function aSelectorPlaywright(selector: Selector): string {
  if (typeof selector === "string") {
    return selector;
  }
  if ("idPrueba" in selector) {
    return `[data-testid="${selector.idPrueba}"]`;
  }
  if ("rol" in selector) {
    // nombre es opcional: verifícalo antes de usarlo.
    return selector.nombre === undefined ? `role=${selector.rol}` : `role=${selector.rol}[name="${selector.nombre}"]`;
  }
  return selector.exacto ? `text="${selector.texto}"` : `text=${selector.texto}`;
}

assert.equal(aSelectorPlaywright("#login"), "#login");
assert.equal(aSelectorPlaywright({ idPrueba: "enviar" }), '[data-testid="enviar"]');
assert.equal(aSelectorPlaywright({ rol: "button", nombre: "Guardar" }), 'role=button[name="Guardar"]');
assert.equal(aSelectorPlaywright({ rol: "dialog" }), "role=dialog");
assert.equal(aSelectorPlaywright({ texto: "Bienvenido", exacto: true }), 'text="Bienvenido"');
assert.equal(aSelectorPlaywright({ texto: "Bienvenido", exacto: false }), "text=Bienvenido");
console.log("Todas las formas de selector se convierten");
```

`import type` importa solo un tipo: se borra por completo al ejecutar, lo que deja claro que no se carga ningún código de ese archivo.

</details>

#### Ejercicio 2: clasificar valores lanzados con `instanceof`

Crea las clases `ErrorDeTiempoAgotado` (con una propiedad `tiempoLimiteMs`) y `FalloDeAsercion` (con las propiedades `esperado` y `obtenido`, ambas `unknown`), las dos extendiendo `Error`. Después escribe `clasificarFallo(lanzado: unknown): string`:

| Valor lanzado | Salida |
|---|---|
| `new ErrorDeTiempoAgotado("lento", 5000)` | `"tiempo agotado después de 5000 ms"` |
| `new FalloDeAsercion("no coincide", 3, 4)` | `"se esperaba 3 pero se obtuvo 4"` |
| `new TypeError("x es undefined")` | `"TypeError: x es undefined"` |
| `"boom"` | `"valor que no es un error: boom"` |
| `null` | `"valor que no es un error: null"` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-6/ejercicio-2.ts
import assert from "node:assert/strict";

class ErrorDeTiempoAgotado extends Error {
  readonly tiempoLimiteMs: number;

  constructor(mensaje: string, tiempoLimiteMs: number) {
    super(mensaje);
    this.name = "ErrorDeTiempoAgotado";
    this.tiempoLimiteMs = tiempoLimiteMs;
  }
}

class FalloDeAsercion extends Error {
  readonly esperado: unknown;
  readonly obtenido: unknown;

  constructor(mensaje: string, esperado: unknown, obtenido: unknown) {
    super(mensaje);
    this.name = "FalloDeAsercion";
    this.esperado = esperado;
    this.obtenido = obtenido;
  }
}

function clasificarFallo(lanzado: unknown): string {
  // Primero las clases más específicas: las dos también son instancias de Error.
  if (lanzado instanceof ErrorDeTiempoAgotado) {
    return `tiempo agotado después de ${lanzado.tiempoLimiteMs} ms`;
  }
  if (lanzado instanceof FalloDeAsercion) {
    return `se esperaba ${String(lanzado.esperado)} pero se obtuvo ${String(lanzado.obtenido)}`;
  }
  if (lanzado instanceof Error) {
    return `${lanzado.name}: ${lanzado.message}`;
  }
  return `valor que no es un error: ${String(lanzado)}`;
}

assert.equal(clasificarFallo(new ErrorDeTiempoAgotado("lento", 5000)), "tiempo agotado después de 5000 ms");
assert.equal(clasificarFallo(new FalloDeAsercion("no coincide", 3, 4)), "se esperaba 3 pero se obtuvo 4");
assert.equal(clasificarFallo(new TypeError("x es undefined")), "TypeError: x es undefined");
assert.equal(clasificarFallo("boom"), "valor que no es un error: boom");
assert.equal(clasificarFallo(null), "valor que no es un error: null");
console.log("Cada valor lanzado se clasifica");
```

`TypeError` es una subclase de `Error` que trae JavaScript, así que llega a la rama general, y su `name` ya es `"TypeError"`.

</details>

#### Ejercicio 3: una unión discriminada para los pasos de prueba

Modela el resultado de un paso de prueba como una unión discriminada con la etiqueta `resultado`:

- `"aprobado"`, con `duracionMs: number`
- `"fallido"`, con `duracionMs: number` y `error: string`
- `"omitido"`, con `motivo: string`

Escribe `resumirPasos(pasos: ResultadoPaso[]): string`, que devuelva `"aprobados: <n>, fallidos: <n>, omitidos: <n>, <total> ms"`, donde el tiempo total cuenta solo los pasos aprobados y fallidos. Usa un `switch` con `afirmarNunca`.

| Entrada | Salida |
|---|---|
| Un paso aprobado de 120 ms, un paso fallido de 300 ms y un paso omitido | `"aprobados: 1, fallidos: 1, omitidos: 1, 420 ms"` |
| Un arreglo vacío | `"aprobados: 0, fallidos: 0, omitidos: 0, 0 ms"` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-6/ejercicio-3.ts
import assert from "node:assert/strict";

type ResultadoPaso =
  | { resultado: "aprobado"; duracionMs: number }
  | { resultado: "fallido"; duracionMs: number; error: string }
  | { resultado: "omitido"; motivo: string };

function afirmarNunca(valor: never): never {
  throw new Error(`Paso no manejado: ${JSON.stringify(valor)}`);
}

function resumirPasos(pasos: ResultadoPaso[]): string {
  let aprobados: number = 0;
  let fallidos: number = 0;
  let omitidos: number = 0;
  let totalMs: number = 0;

  for (const paso of pasos) {
    switch (paso.resultado) {
      case "aprobado":
        aprobados++;
        totalMs += paso.duracionMs;
        break;
      case "fallido":
        fallidos++;
        totalMs += paso.duracionMs;
        break;
      case "omitido":
        // Aquí no existe paso.duracionMs: los pasos omitidos no tienen duración.
        omitidos++;
        break;
      default:
        afirmarNunca(paso);
    }
  }
  return `aprobados: ${aprobados}, fallidos: ${fallidos}, omitidos: ${omitidos}, ${totalMs} ms`;
}

const pasos: ResultadoPaso[] = [
  { resultado: "aprobado", duracionMs: 120 },
  { resultado: "fallido", duracionMs: 300, error: "Se esperaban 3 elementos, se obtuvieron 2" },
  { resultado: "omitido", motivo: "Bandera de funcionalidad desactivada" },
];

assert.equal(resumirPasos(pasos), "aprobados: 1, fallidos: 1, omitidos: 1, 420 ms");
assert.equal(resumirPasos([]), "aprobados: 0, fallidos: 0, omitidos: 0, 0 ms");
console.log("El resumen de los pasos es correcto");
```

`break` termina el `case` actual; sin él, la ejecución continuaría en el siguiente `case`.

</details>

#### Ejercicio 4: una máquina de estados genérica para solicitudes

Con la idea de `EstadoSolicitud<T>` de la sección 6.3, escribe `siguienteEstado<T>(actual: EstadoSolicitud<T>, evento: EventoSolicitud<T>): EstadoSolicitud<T>`, donde:

```ts
// src/modulo-6/ejercicio-4-tipos.ts
export type EstadoSolicitud<T> =
  | { estado: "inactivo" }
  | { estado: "cargando"; intento: number }
  | { estado: "éxito"; datos: T }
  | { estado: "error"; mensaje: string; intento: number };

export type EventoSolicitud<T> = { tipo: "iniciar" } | { tipo: "resolver"; datos: T } | { tipo: "rechazar"; mensaje: string } | { tipo: "reintentar" };
```

Reglas:

| Estado actual | Evento | Siguiente estado |
|---|---|---|
| `inactivo` | `iniciar` | `cargando`, intento `1` |
| `cargando` | `resolver` | `éxito`, con los datos |
| `cargando` | `rechazar` | `error`, con el mensaje y conservando el número de intento |
| `error` | `reintentar` | `cargando`, intento + 1 |
| Cualquier otra combinación | — | El estado actual, sin cambios |

Prueba: `inactivo → iniciar → rechazar("503") → reintentar → resolver(["a"])` debe terminar en `{ estado: "éxito", datos: ["a"] }`, y el estado intermedio `cargando` después de `reintentar` debe tener `intento: 2`.

<details>
<summary>Solución</summary>

```ts
// src/modulo-6/ejercicio-4.ts
import assert from "node:assert/strict";
import type { EventoSolicitud, EstadoSolicitud } from "./ejercicio-4-tipos.ts";

function siguienteEstado<T>(actual: EstadoSolicitud<T>, evento: EventoSolicitud<T>): EstadoSolicitud<T> {
  if (actual.estado === "inactivo" && evento.tipo === "iniciar") {
    return { estado: "cargando", intento: 1 };
  }
  if (actual.estado === "cargando") {
    // Las dos verificaciones estrechan a la vez: actual es cargando, evento es resolver o rechazar.
    if (evento.tipo === "resolver") {
      return { estado: "éxito", datos: evento.datos };
    }
    if (evento.tipo === "rechazar") {
      return { estado: "error", mensaje: evento.mensaje, intento: actual.intento };
    }
  }
  if (actual.estado === "error" && evento.tipo === "reintentar") {
    return { estado: "cargando", intento: actual.intento + 1 };
  }
  return actual; // Transición inválida: se ignora el evento.
}

let estado: EstadoSolicitud<string[]> = { estado: "inactivo" };
estado = siguienteEstado(estado, { tipo: "iniciar" });
estado = siguienteEstado(estado, { tipo: "rechazar", mensaje: "503" });
assert.deepEqual(estado, { estado: "error", mensaje: "503", intento: 1 });

estado = siguienteEstado(estado, { tipo: "reintentar" });
assert.deepEqual(estado, { estado: "cargando", intento: 2 });

estado = siguienteEstado(estado, { tipo: "resolver", datos: ["a"] });
assert.deepEqual(estado, { estado: "éxito", datos: ["a"] });

// Transición inválida: un estado de éxito ignora "reintentar".
assert.deepEqual(siguienteEstado(estado, { tipo: "reintentar" }), { estado: "éxito", datos: ["a"] });
console.log("La máquina de estados cumple todas las reglas");
```

Modelar los flujos como estados y eventos es como funcionan internamente muchas interfaces de usuario. Escribir las transiciones como una función tipada te permite hacer pruebas unitarias de cada camino de un flujo, incluidos los inválidos, sin abrir un navegador.

</details>

#### Ejercicio 5: un predicado de tipo para productos

Escribe `esProducto(valor: unknown): valor is Producto`, donde `Producto = { sku: string; nombre: string; precio: number; etiquetas: string[] }`. Reglas: `sku` coincide con `/^[A-Z]{2}-\d{2,}$/`, `nombre` no está vacío, `precio` es un número finito mayor que 0 (`Number.isFinite`), y `etiquetas` es un arreglo en el que cada elemento es un string (`Array.isArray` y `.every`).

Después úsalo con `filter` sobre el catálogo de abajo, y verifica con una aserción que solo quedan los 2 productos válidos.

```ts
// src/modulo-6/ejercicio-5-datos.ts
export const catalogo: unknown[] = [
  { sku: "KB-01", nombre: "Teclado", precio: 49.99, etiquetas: ["usb"] },
  { sku: "kb-02", nombre: "SKU en minúsculas", precio: 10, etiquetas: [] },
  { sku: "MS-02", nombre: "Mouse", precio: 19.99, etiquetas: ["inalámbrico", "usb"] },
  { sku: "HD-03", nombre: "", precio: 5, etiquetas: [] },
  { sku: "CB-04", nombre: "Cable", precio: -1, etiquetas: [] },
  { sku: "PD-05", nombre: "Tapete", precio: 9.99, etiquetas: ["escritorio", 3] },
  null,
  "KB-01",
];
```

<details>
<summary>Solución</summary>

```ts
// src/modulo-6/ejercicio-5.ts
import assert from "node:assert/strict";
import { catalogo } from "./ejercicio-5-datos.ts";

type Producto = { sku: string; nombre: string; precio: number; etiquetas: string[] };

function esProducto(valor: unknown): valor is Producto {
  if (typeof valor !== "object" || valor === null) return false;

  const tieneSkuValido: boolean = "sku" in valor && typeof valor.sku === "string" && /^[A-Z]{2}-\d{2,}$/.test(valor.sku);
  const tieneNombreValido: boolean = "nombre" in valor && typeof valor.nombre === "string" && valor.nombre.length > 0;
  const tienePrecioValido: boolean =
    "precio" in valor && typeof valor.precio === "number" && Number.isFinite(valor.precio) && valor.precio > 0;
  const tieneEtiquetasValidas: boolean =
    "etiquetas" in valor &&
    Array.isArray(valor.etiquetas) &&
    valor.etiquetas.every((etiqueta: unknown): boolean => typeof etiqueta === "string");

  return tieneSkuValido && tieneNombreValido && tienePrecioValido && tieneEtiquetasValidas;
}

const productos: Producto[] = catalogo.filter(esProducto);

assert.equal(productos.length, 2);
assert.deepEqual(
  productos.map((producto: Producto): string => producto.sku),
  ["KB-01", "MS-02"],
);
console.log("Solo los productos válidos pasaron el filtro");
```

`Array.isArray(valor.etiquetas)` estrecha `valor.etiquetas` a `any[]`, una peculiaridad histórica de su declaración de tipos. Tipar el parámetro de la función callback como `unknown` (`(etiqueta: unknown) => ...`) mantiene estricta la verificación de todos modos.

</details>

#### Ejercicio 6: funciones de aserción para datos de prueba

Escribe dos funciones de verificación como **declaraciones de función**:

1. `afirmarDefinido<T>(valor: T | null | undefined, nombre: string): asserts valor is T`, que lance `"<nombre> no está definido"` cuando reciba `null` o `undefined`.
2. `afirmarEstado(estado: number, esperados: number[]): void`, que lance `"Estado inesperado <estado>, se esperaba uno de <lista>"` cuando `estado` no esté en la lista. (Decide si esta necesita una firma `asserts`; la solución explica la respuesta.)

Después úsalas con los datos de abajo, de modo que la última línea compile **sin** ningún `?.`, `!` ni `if`:

```ts
// src/modulo-6/ejercicio-6-datos.ts
export type Cuenta = { id: string; saldoCentavos: number };
export const cuentas: Cuenta[] = [
  { id: "cta-1", saldoCentavos: 5_000 },
  { id: "cta-2", saldoCentavos: 125_050 },
];
export const respuesta: { estado: number; cuerpo: Cuenta[] } = { estado: 200, cuerpo: cuentas };
```

| Verificación | Resultado esperado |
|---|---|
| `afirmarDefinido(undefined, "cta-9")` | Lanza `"cta-9 no está definido"` |
| `afirmarEstado(404, [200, 201])` | Lanza `"Estado inesperado 404, se esperaba uno de 200, 201"` |
| La cuenta `cta-2`, encontrada con `find` y verificada con la aserción | `saldoCentavos` es `125050` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-6/ejercicio-6.ts
import assert from "node:assert/strict";
import { respuesta } from "./ejercicio-6-datos.ts";
import type { Cuenta } from "./ejercicio-6-datos.ts";

function afirmarDefinido<T>(valor: T | null | undefined, nombre: string): asserts valor is T {
  if (valor === null || valor === undefined) {
    throw new Error(`${nombre} no está definido`);
  }
}

function afirmarEstado(estado: number, esperados: number[]): void {
  if (!esperados.includes(estado)) {
    throw new Error(`Estado inesperado ${estado}, se esperaba uno de ${esperados.join(", ")}`);
  }
}

assert.throws(() => afirmarDefinido(undefined, "cta-9"), { message: "cta-9 no está definido" });
assert.throws(() => afirmarEstado(404, [200, 201]), {
  message: "Estado inesperado 404, se esperaba uno de 200, 201",
});

afirmarEstado(respuesta.estado, [200]);
const cuenta: Cuenta | undefined = respuesta.cuerpo.find((elemento: Cuenta): boolean => elemento.id === "cta-2");
afirmarDefinido(cuenta, "cta-2");

// Ni ?. ni if: después de afirmarDefinido, cuenta es Cuenta.
assert.equal(cuenta.saldoCentavos, 125_050);
console.log(`La cuenta ${cuenta.id} tiene ${cuenta.saldoCentavos} centavos`);
```

`afirmarEstado` devuelve `void`: verifica un valor pero no necesita estrechar ningún tipo, así que basta con una función normal. Usa `asserts` solo cuando quien llama se beneficia del estrechamiento.

</details>

#### Ejercicio 7: funciones auxiliares genéricas para colecciones

Escribe tres funciones genéricas:

1. `buscarPorId<T extends { id: string }>(elementos: T[], id: string): T | undefined`
2. `extraer<T, K extends keyof T>(elementos: T[], clave: K): T[K][]`
3. `agruparPor<T, K extends keyof T>(elementos: T[], clave: K): Map<T[K], T[]>`, que agrupe los elementos según el valor de una propiedad. `Map` guarda pares clave-valor con claves de cualquier tipo (Módulo 3).

Datos y resultados esperados:

```ts
// src/modulo-6/ejercicio-7-datos.ts
export type CasoDePrueba = { id: string; suite: "humo" | "regresion"; prioridad: number };
export const casosDePrueba: CasoDePrueba[] = [
  { id: "CP-1", suite: "humo", prioridad: 1 },
  { id: "CP-2", suite: "regresion", prioridad: 2 },
  { id: "CP-3", suite: "humo", prioridad: 3 },
];
```

| Llamada | Resultado |
|---|---|
| `buscarPorId(casosDePrueba, "CP-3")?.prioridad` | `3` |
| `buscarPorId(casosDePrueba, "CP-9")` | `undefined` |
| `extraer(casosDePrueba, "id")` | `["CP-1", "CP-2", "CP-3"]` |
| `agruparPor(casosDePrueba, "suite").get("humo")?.length` | `2` |
| `agruparPor(casosDePrueba, "prioridad").size` | `3` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-6/ejercicio-7.ts
import assert from "node:assert/strict";
import { casosDePrueba } from "./ejercicio-7-datos.ts";

function buscarPorId<T extends { id: string }>(elementos: T[], id: string): T | undefined {
  for (const elemento of elementos) {
    if (elemento.id === id) return elemento;
  }
  return undefined;
}

function extraer<T, K extends keyof T>(elementos: T[], clave: K): T[K][] {
  const valores: T[K][] = [];
  for (const elemento of elementos) {
    valores.push(elemento[clave]);
  }
  return valores;
}

function agruparPor<T, K extends keyof T>(elementos: T[], clave: K): Map<T[K], T[]> {
  const grupos: Map<T[K], T[]> = new Map<T[K], T[]>();
  for (const elemento of elementos) {
    const claveGrupo: T[K] = elemento[clave];
    const grupo: T[] | undefined = grupos.get(claveGrupo);
    if (grupo === undefined) {
      grupos.set(claveGrupo, [elemento]);
    } else {
      grupo.push(elemento);
    }
  }
  return grupos;
}

assert.equal(buscarPorId(casosDePrueba, "CP-3")?.prioridad, 3);
assert.equal(buscarPorId(casosDePrueba, "CP-9"), undefined);
assert.deepEqual(extraer(casosDePrueba, "id"), ["CP-1", "CP-2", "CP-3"]);
assert.equal(agruparPor(casosDePrueba, "suite").get("humo")?.length, 2);
assert.equal(agruparPor(casosDePrueba, "prioridad").size, 3);
console.log("Las funciones auxiliares genéricas conservan todos los tipos");
```

`agruparPor(casosDePrueba, "suite")` devuelve `Map<"humo" | "regresion", CasoDePrueba[]>`: el tipo de la clave viene de la propia propiedad, así que `.get("hum")` (un error de escritura) es un error de compilación.

</details>

#### Ejercicio 8: un pool genérico de datos de prueba

Las pruebas en paralelo no deben usar la misma cuenta al mismo tiempo. Escribe una clase genérica `PoolDeDatosDePrueba<T extends { id: string }>` (un *pool* es un conjunto de recursos que se prestan y se devuelven) con:

- `constructor(elementos: T[])`
- `adquirir(): T`: quita y devuelve el primer elemento disponible; lanza `"Pool agotado"` si no queda ninguno.
- `liberar(elemento: T): void`: devuelve un elemento al pool; lanza `"<id> no se adquirió de este pool"` si el elemento no está adquirido en ese momento.
- `get disponibles(): number`

| Escenario | Resultado esperado |
|---|---|
| Pool de 2 cuentas, `adquirir()` dos veces | Las dos cuentas, en orden; `disponibles` es `0` |
| Tercer `adquirir()` | Lanza `"Pool agotado"` |
| `liberar` la primera cuenta y luego `adquirir()` | Devuelve otra vez la primera cuenta |
| `liberar` una cuenta que nunca se adquirió | Lanza `"cta-9 no se adquirió de este pool"` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-6/ejercicio-8.ts
import assert from "node:assert/strict";

class PoolDeDatosDePrueba<T extends { id: string }> {
  private readonly libres: T[];
  private readonly enUso: Map<string, T> = new Map<string, T>();

  constructor(elementos: T[]) {
    this.libres = [...elementos]; // Una copia, para que nunca se modifique el arreglo de quien llama.
  }

  adquirir(): T {
    const elemento: T | undefined = this.libres.shift();
    if (elemento === undefined) {
      throw new Error("Pool agotado");
    }
    this.enUso.set(elemento.id, elemento);
    return elemento;
  }

  liberar(elemento: T): void {
    // La restricción garantiza que elemento.id existe.
    if (!this.enUso.has(elemento.id)) {
      throw new Error(`${elemento.id} no se adquirió de este pool`);
    }
    this.enUso.delete(elemento.id);
    this.libres.push(elemento);
  }

  get disponibles(): number {
    return this.libres.length;
  }
}

type Cuenta = { id: string; correo: string };

const pool: PoolDeDatosDePrueba<Cuenta> = new PoolDeDatosDePrueba<Cuenta>([
  { id: "cta-1", correo: "uno@example.com" },
  { id: "cta-2", correo: "dos@example.com" },
]);

const primera: Cuenta = pool.adquirir();
const segunda: Cuenta = pool.adquirir();
assert.equal(primera.id, "cta-1");
assert.equal(segunda.id, "cta-2");
assert.equal(pool.disponibles, 0);
assert.throws(() => pool.adquirir(), { message: "Pool agotado" });

pool.liberar(primera);
assert.equal(pool.adquirir().id, "cta-1");
assert.throws(() => pool.liberar({ id: "cta-9", correo: "x@example.com" }), {
  message: "cta-9 no se adquirió de este pool",
});
console.log("El pool entrega cada cuenta a una sola prueba a la vez");
```

`shift()` quita y devuelve el primer elemento de un arreglo, o `undefined` si está vacío (Módulo 3).

</details>

#### Ejercicio 9: transformar respuestas genéricas

Escribe dos funciones genéricas sobre `RespuestaApi<T = unknown>`:

```ts
// src/modulo-6/ejercicio-9-tipos.ts
export interface RespuestaApi<T = unknown> {
  estado: number;
  datos: T;
  encabezados: { [nombre: string]: string };
}
```

1. `mapearDatos<T, U>(respuesta: RespuestaApi<T>, transformar: (datos: T) => U): RespuestaApi<U>`: devuelve una respuesta **nueva** con el mismo estado y los mismos encabezados, y los datos transformados. La original no debe cambiar.
2. `encabezado<T>(respuesta: RespuestaApi<T>, nombre: string): string | undefined`: lee un encabezado sin distinguir mayúsculas de minúsculas (`"Content-Type"` y `"content-type"` son el mismo encabezado).

| Verificación | Resultado esperado |
|---|---|
| `mapearDatos` de `{ datos: [{ precio: 10 }, { precio: 5.5 }] }` con una función que suma los precios | `datos` es `15.5`; estado y encabezados sin cambios |
| La respuesta original después de `mapearDatos` | Sus `datos` siguen siendo el arreglo |
| `encabezado(respuesta, "content-type")` cuando el encabezado es `"Content-Type"` | `"application/json"` |
| `encabezado(respuesta, "x-no-existe")` | `undefined` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-6/ejercicio-9.ts
import assert from "node:assert/strict";
import type { RespuestaApi } from "./ejercicio-9-tipos.ts";

function mapearDatos<T, U>(respuesta: RespuestaApi<T>, transformar: (datos: T) => U): RespuestaApi<U> {
  return {
    estado: respuesta.estado,
    encabezados: { ...respuesta.encabezados }, // Una copia: la respuesta nueva no comparte el objeto.
    datos: transformar(respuesta.datos),
  };
}

function encabezado<T>(respuesta: RespuestaApi<T>, nombre: string): string | undefined {
  const buscado: string = nombre.toLowerCase();
  for (const clave of Object.keys(respuesta.encabezados)) {
    if (clave.toLowerCase() === buscado) {
      return respuesta.encabezados[clave];
    }
  }
  return undefined;
}

type Articulo = { precio: number };

const original: RespuestaApi<Articulo[]> = {
  estado: 200,
  datos: [{ precio: 10 }, { precio: 5.5 }],
  encabezados: { "Content-Type": "application/json" },
};

// T se infiere como Articulo[] y U como number, a partir de los argumentos.
const totales: RespuestaApi<number> = mapearDatos(original, (articulos: Articulo[]): number => {
  let suma: number = 0;
  for (const articulo of articulos) suma += articulo.precio;
  return suma;
});

assert.equal(totales.datos, 15.5);
assert.equal(totales.estado, 200);
assert.deepEqual(totales.encabezados, original.encabezados);
assert.equal(Array.isArray(original.datos), true);
assert.equal(encabezado(original, "content-type"), "application/json");
assert.equal(encabezado(original, "x-no-existe"), undefined);
console.log("Las respuestas se transforman sin mutarlas");
```

`{ ...respuesta.encabezados }` es la sintaxis de **propagación** (*spread*): copia cada propiedad en un objeto nuevo (Módulo 3).

</details>

#### Ejercicio 10: un validador tipado de respuestas HTTP

El ejercicio final combina todo el módulo. Tu prueba recibe respuestas crudas como `unknown` y debe clasificar cada una en una unión discriminada:

```ts
// src/modulo-6/ejercicio-10-tipos.ts
export type ResultadoHttp<T> =
  | { tipo: "éxito"; estado: number; cuerpo: T }
  | { tipo: "error-cliente"; estado: number; mensaje: string }
  | { tipo: "error-servidor"; estado: number }
  | { tipo: "inválido"; motivo: string };
```

Escribe:

1. `validarRespuesta<T>(cruda: unknown, esCuerpo: (cuerpo: unknown) => cuerpo is T): ResultadoHttp<T>`, con estas reglas, verificadas en este orden:
   - `cruda` no es un objeto con un `estado` numérico y una propiedad `cuerpo` → `inválido`, motivo `"Respuesta mal formada"`.
   - Estado 200–299 y `esCuerpo(cuerpo)` → `éxito`.
   - Estado 200–299 y el cuerpo no pasa `esCuerpo` → `inválido`, motivo `"El cuerpo no cumple el contrato"`.
   - Estado 400–499 → `error-cliente`, con `cuerpo.mensaje` si es un string; si no, `"Sin mensaje"`.
   - Estado 500–599 → `error-servidor`.
   - Cualquier otro estado → `inválido`, motivo `"Estado inesperado <estado>"`.
2. `describirResultado<T>(resultado: ResultadoHttp<T>, describirCuerpo: (cuerpo: T) => string): string`, exhaustiva con `afirmarNunca`.

Prueba con un cuerpo `Usuario` (`{ id: string; correo: string }`) y estas entradas:

| Respuesta cruda | Salida de `describirResultado` |
|---|---|
| `{ estado: 200, cuerpo: { id: "u-1", correo: "a@example.com" } }` | `"200 OK: u-1 <a@example.com>"` |
| `{ estado: 200, cuerpo: { id: 1 } }` | `"Inválido: El cuerpo no cumple el contrato"` |
| `{ estado: 404, cuerpo: { mensaje: "Usuario no encontrado" } }` | `"404 Error del cliente: Usuario no encontrado"` |
| `{ estado: 422, cuerpo: "uy" }` | `"422 Error del cliente: Sin mensaje"` |
| `{ estado: 503, cuerpo: null }` | `"503 Error del servidor"` |
| `{ estado: 302, cuerpo: null }` | `"Inválido: Estado inesperado 302"` |
| `"no es una respuesta"` | `"Inválido: Respuesta mal formada"` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-6/ejercicio-10.ts
import assert from "node:assert/strict";
import type { ResultadoHttp } from "./ejercicio-10-tipos.ts";

type Usuario = { id: string; correo: string };

function esUsuario(valor: unknown): valor is Usuario {
  return (
    typeof valor === "object" &&
    valor !== null &&
    "id" in valor &&
    typeof valor.id === "string" &&
    "correo" in valor &&
    typeof valor.correo === "string"
  );
}

function afirmarNunca(valor: never): never {
  throw new Error(`Resultado no manejado: ${JSON.stringify(valor)}`);
}

function leerMensaje(cuerpo: unknown): string {
  if (typeof cuerpo === "object" && cuerpo !== null && "mensaje" in cuerpo && typeof cuerpo.mensaje === "string") {
    return cuerpo.mensaje;
  }
  return "Sin mensaje";
}

function validarRespuesta<T>(cruda: unknown, esCuerpo: (cuerpo: unknown) => cuerpo is T): ResultadoHttp<T> {
  if (typeof cruda !== "object" || cruda === null || !("estado" in cruda) || typeof cruda.estado !== "number" || !("cuerpo" in cruda)) {
    return { tipo: "inválido", motivo: "Respuesta mal formada" };
  }

  const estado: number = cruda.estado;
  const cuerpo: unknown = cruda.cuerpo;

  if (estado >= 200 && estado <= 299) {
    return esCuerpo(cuerpo)
      ? { tipo: "éxito", estado, cuerpo }
      : { tipo: "inválido", motivo: "El cuerpo no cumple el contrato" };
  }
  if (estado >= 400 && estado <= 499) {
    return { tipo: "error-cliente", estado, mensaje: leerMensaje(cuerpo) };
  }
  if (estado >= 500 && estado <= 599) {
    return { tipo: "error-servidor", estado };
  }
  return { tipo: "inválido", motivo: `Estado inesperado ${estado}` };
}

function describirResultado<T>(resultado: ResultadoHttp<T>, describirCuerpo: (cuerpo: T) => string): string {
  switch (resultado.tipo) {
    case "éxito":
      return `${resultado.estado} OK: ${describirCuerpo(resultado.cuerpo)}`;
    case "error-cliente":
      return `${resultado.estado} Error del cliente: ${resultado.mensaje}`;
    case "error-servidor":
      return `${resultado.estado} Error del servidor`;
    case "inválido":
      return `Inválido: ${resultado.motivo}`;
    default:
      return afirmarNunca(resultado);
  }
}

const describirUsuario = (usuario: Usuario): string => `${usuario.id} <${usuario.correo}>`;

function verificar(cruda: unknown): string {
  // T se infiere como Usuario a partir del predicado esUsuario.
  return describirResultado(validarRespuesta(cruda, esUsuario), describirUsuario);
}

assert.equal(verificar({ estado: 200, cuerpo: { id: "u-1", correo: "a@example.com" } }), "200 OK: u-1 <a@example.com>");
assert.equal(verificar({ estado: 200, cuerpo: { id: 1 } }), "Inválido: El cuerpo no cumple el contrato");
assert.equal(verificar({ estado: 404, cuerpo: { mensaje: "Usuario no encontrado" } }), "404 Error del cliente: Usuario no encontrado");
assert.equal(verificar({ estado: 422, cuerpo: "uy" }), "422 Error del cliente: Sin mensaje");
assert.equal(verificar({ estado: 503, cuerpo: null }), "503 Error del servidor");
assert.equal(verificar({ estado: 302, cuerpo: null }), "Inválido: Estado inesperado 302");
assert.equal(verificar("no es una respuesta"), "Inválido: Respuesta mal formada");
console.log("Cada respuesta se clasifica y se describe");
```

Lo que aporta cada parte del módulo:

- **El estrechamiento** (`typeof`, `in`, igualdad) convierte la entrada `unknown` en valores verificados.
- **Un predicado de tipo** (`esUsuario`) valida el cuerpo y guía la inferencia de `T`.
- **Los genéricos** permiten que el mismo validador funcione con cualquier tipo de cuerpo.
- **Una unión discriminada** (`ResultadoHttp<T>`) hace explícito cada resultado, y **`afirmarNunca`** garantiza que `describirResultado` los maneje todos.

Este es el núcleo de una capa real de pruebas de API: en una suite de Playwright, `cruda` se construiría a partir de `response.status()` y `await response.json()`.

</details>

---

## Módulo 7: Manipulación y metaprogramación a nivel de tipos

Hasta ahora escribiste los tipos a mano: `type Usuario = { nombre: string; edad: number }`. En este módulo aprendes a **calcular** tipos a partir de otros tipos. Una única fuente de verdad (un objeto de configuración, un cliente de API, una lista de IDs de prueba) genera todos los tipos que dependen de ella, así que cuando la fuente cambia, el compilador actualiza los tipos dependientes y señala cada lugar que ya no encaja.

Esto se llama **programación a nivel de tipos** (type-level programming) o **metaprogramación**: escribir código que opera sobre tipos en lugar de sobre valores. Es la técnica detrás de los propios tipos de Playwright, como los fixtures tipados y los matchers de `expect`.

> **Cómo ejecutar los ejemplos de este módulo:** Crea una carpeta `src/modulo-7/`. La mayoría de los ejemplos de este módulo los verifica el **compilador**, no su ejecución: ejecuta `npx tsc` después de cada archivo. Los ejemplos que además imprimen algo muestran su salida, y los ejecutas con `npx tsx src/modulo-7/<archivo>.ts`.

### 7.0 Los tipos como lenguaje de programación

**Concepto.** A nivel de tipos, TypeScript tiene su propio pequeño lenguaje de programación:

| Concepto a nivel de valores | Equivalente a nivel de tipos |
|---|---|
| Una función `f(x)` | Un tipo genérico `F<X>` |
| `if (condicion) a else b` | Un tipo condicional `X extends Y ? A : B` |
| Un ciclo sobre las claves de un objeto | Un tipo mapeado `{ [K in keyof T]: ... }` |
| Una variable local extraída de un valor | `infer` |
| Concatenación de cadenas | Un tipo de plantilla literal `` `obtener${Nombre}` `` |
| Recursión | Un tipo que se refiere a sí mismo |

**Bajo el capó.** El verificador de tipos (checker) evalúa estos tipos mientras revisa tu código. **Instancia** un tipo genérico cada vez que lo usas con argumentos concretos, guarda el resultado en caché y **difiere** la evaluación cuando un argumento todavía es genérico. Todo ocurre en tiempo de compilación y se borra antes de ejecutar: el código a nivel de tipos no tiene ningún costo en ejecución, y no puede leer datos de ejecución. Para protegerse de la recursión infinita, el verificador limita qué tan profundo puede llegar un tipo recursivo. Los tipos condicionales con recursión de cola llegan a unos 1000 niveles; más allá de eso, obtienes:

```bash
error TS2589: La creación de una instancia de tipo es excesivamente profunda y posiblemente infinita.
```

#### Probar tipos en tiempo de compilación

Para verificar que un tipo calculado es exactamente el que esperas, este módulo usa dos tipos auxiliares. Crea primero este archivo; todos los demás archivos del módulo lo importan:

```ts
// src/modulo-7/aserciones-de-tipos.ts
// Igual<X, Y> es true solo si X e Y son exactamente el mismo tipo.
export type Igual<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2 ? true : false;

// Esperar<T> solo acepta el tipo true. Esperar<false> es un error de compilación.
export type Esperar<T extends true> = T;
```

Cómo usarlos:

```ts
// src/modulo-7/demo-pruebas-de-tipos.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

type Navegador = "chromium" | "firefox" | "webkit";

type PruebaPasa = Esperar<Igual<Navegador, "chromium" | "firefox" | "webkit">>;

// @ts-expect-error: TS2344, los tipos son distintos, así que Esperar recibe false
type PruebaFalla = Esperar<Igual<Navegador, "chromium">>;

console.log("Las pruebas de tipos compilaron");
```

```bash
Las pruebas de tipos compilaron
```

Sin el comentario `@ts-expect-error`, `npx tsc` reporta:

```bash
error TS2344: El tipo 'false' no cumple la restricción 'true'.
```

`import type` importa solo tipos: se borra por completo, así que funciona con cualquier ejecutor.

**Cómo funciona `Igual`.** Una versión ingenua comprobaría que cada tipo es asignable al otro:

```ts
// src/modulo-7/igual-ingenuo.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

type IgualIngenuo<X, Y> = X extends Y ? (Y extends X ? true : false) : false;

// Problema 1: readonly no afecta la asignabilidad, así que la comprobación ingenua dice "iguales".
type EnganadoPorReadonly = Esperar<IgualIngenuo<{ readonly id: string }, { id: string }>>;
// @ts-expect-error: TS2344, el Igual real detecta la diferencia
type NoEnganado = Esperar<Igual<{ readonly id: string }, { id: string }>>;

// Problema 2: any toma ambas ramas de un tipo condicional, así que la respuesta es boolean.
type RespuestaAny = Esperar<Igual<IgualIngenuo<any, string>, boolean>>;

// Problema 3: una unión en X se distribuye (sección 7.3), y el resultado se vuelve boolean.
type Distribuido = IgualIngenuo<string | number, string>;
type DistribuidoEsBoolean = Esperar<Igual<Distribuido, boolean>>;

console.log("La igualdad ingenua no es confiable");
```

```bash
La igualdad ingenua no es confiable
```

Ninguna de estas respuestas es un `false` claro, así que una prueba ingenua puede pasar cuando debería fallar. El `Igual` real compara dos **funciones genéricas**: `<T>() => T extends X ? 1 : 2` y la misma con `Y`. Como `T` es desconocido, el verificador no puede evaluar los tipos condicionales que contienen; solo puede decidir que las dos funciones son compatibles si los tipos condicionales diferidos son **idénticos**, lo que exige que `X` e `Y` sean idénticos. Esa regla interna de identidad es mucho más estricta que la asignabilidad, que es justo lo que una prueba necesita.

> **Nota:** `Igual` es estricto con la **forma** de un tipo: `{ a: 1 } & { b: 2 }` (una intersección) y `{ a: 1; b: 2 }` (un solo objeto) describen los mismos valores, pero `Igual` los reporta como distintos. La sección 7.2 muestra `Simplificar`, que aplana una intersección en un solo objeto.

> **Caso de uso para SDET:** Las pruebas de tipos son pruebas unitarias para los tipos de tu framework. Cuando construyes helpers tipados (un constructor de rutas, un fixture, una fábrica de page objects), un archivo de comprobaciones `Esperar<Igual<...>>` se ejecuta en `npm run typecheck` y hace fallar el pipeline de CI si una refactorización cambia un tipo en silencio.

---

### 7.1 Operadores de tipo

#### `keyof`

**Concepto.** `keyof T` produce la **unión de los nombres de propiedad** de `T`.

```ts
// src/modulo-7/operador-keyof.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

type FormularioIngreso = {
  correo: string;
  clave: string;
  recordarme: boolean;
};

type CampoIngreso = keyof FormularioIngreso;
type Prueba1 = Esperar<Igual<CampoIngreso, "correo" | "clave" | "recordarme">>;

// Con una firma de índice, keyof es el tipo de las claves. Las claves numéricas se permiten
// porque JavaScript las convierte en cadenas, así que el resultado incluye number.
type Encabezados = { [nombre: string]: string };
type Prueba2 = Esperar<Igual<keyof Encabezados, string | number>>;

function leerCampo(formulario: FormularioIngreso, campo: CampoIngreso): string | boolean {
  return formulario[campo];
}

const formulario: FormularioIngreso = { correo: "qa@example.com", clave: "secreta", recordarme: true };
console.log(leerCampo(formulario, "correo"));
// @ts-expect-error: TS2345, "usuario" no es una clave de FormularioIngreso
leerCampo(formulario, "usuario");
```

```bash
qa@example.com
```

`keyof` es la forma en que una función acepta "cualquier campo de este formulario, y nada más": un nombre de campo mal escrito se convierte en un error de compilación.

#### `typeof` en posición de tipo

**Concepto.** El `typeof` de JavaScript (Módulo 1) se ejecuta en tiempo de ejecución y devuelve una cadena como `"number"`. TypeScript reutiliza la misma palabra **en posición de tipo** con otro significado: `typeof valor` da el **tipo** de una variable. Te permite derivar un tipo de un valor real, en lugar de escribirlo dos veces.

```ts
// src/modulo-7/operador-typeof.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

// La única fuente de verdad: un objeto real que se usa en ejecución.
const SELECTORES = {
  botonIngresar: '[data-testid="boton-ingresar"]',
  campoCorreo: '[data-testid="correo"]',
  bannerError: '[role="alert"]',
} as const;

// Posición de tipo: el tipo del objeto SELECTORES.
type Selectores = typeof SELECTORES;

// Combinado con keyof: la unión de sus claves.
type NombreSelector = keyof typeof SELECTORES;
type Prueba1 = Esperar<Igual<NombreSelector, "botonIngresar" | "campoCorreo" | "bannerError">>;

// "as const" conserva cada valor como su tipo literal exacto y lo vuelve readonly.
type Prueba2 = Esperar<Igual<Selectores["botonIngresar"], '[data-testid="boton-ingresar"]'>>;

function selector(nombre: NombreSelector): string {
  return SELECTORES[nombre];
}

// Posición de valor: el typeof normal de ejecución.
console.log(typeof SELECTORES);
console.log(selector("bannerError"));
```

```bash
object
[role="alert"]
```

> **Caso de uso para SDET:** Un mapa de selectores, una lista de entornos o una configuración de pruebas existe una sola vez como valor. `typeof` y `keyof typeof` derivan sus tipos, así que agregar un selector nuevo al objeto lo deja disponible de inmediato, y quitar uno convierte cada lugar que lo usaba en un error de compilación.

#### Tipos de acceso indexado

**Concepto.** Los **tipos de acceso indexado** (indexed access types) `T[K]` leen el **tipo de una propiedad**, con la misma sintaxis de corchetes que usas para leer un valor. Pueden ir más profundo (`T[K1][K2]`), y con una unión de claves devuelven la unión de sus tipos.

```ts
// src/modulo-7/acceso-indexado.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

type UsuarioApi = {
  id: string;
  perfil: {
    nombre: string;
    direccion: { ciudad: string; codigoPostal: string };
  };
  roles: ("admin" | "editor" | "lector")[];
};

type IdUsuario = UsuarioApi["id"];
type Ciudad = UsuarioApi["perfil"]["direccion"]["ciudad"];
// Una unión de claves da la unión de sus tipos.
type IdORoles = UsuarioApi["id" | "roles"];

// T[keyof T]: la unión de todos los tipos de propiedad.
type Direccion = UsuarioApi["perfil"]["direccion"];
type ValorDireccion = Direccion[keyof Direccion];

// T[number]: el tipo de los elementos de un arreglo.
type Rol = UsuarioApi["roles"][number];

// El patrón clásico: un tipo unión a partir de un arreglo readonly.
const NAVEGADORES = ["chromium", "firefox", "webkit"] as const;
type NombreNavegador = (typeof NAVEGADORES)[number];

type Prueba1 = Esperar<Igual<IdUsuario, string>>;
type Prueba2 = Esperar<Igual<Ciudad, string>>;
type Prueba3 = Esperar<Igual<ValorDireccion, string>>;
type Prueba4 = Esperar<Igual<Rol, "admin" | "editor" | "lector">>;
type Prueba5 = Esperar<Igual<NombreNavegador, "chromium" | "firefox" | "webkit">>;
type Prueba6 = Esperar<Igual<IdORoles, string | ("admin" | "editor" | "lector")[]>>;

const navegador: NombreNavegador = "webkit";
console.log(`Ejecutando en ${navegador}; compatibles: ${NAVEGADORES.join(", ")}`);
```

```bash
Ejecutando en webkit; compatibles: chromium, firefox, webkit
```

`(typeof NAVEGADORES)[number]` se lee como "el tipo de cualquier elemento en un índice numérico de `NAVEGADORES`". Gracias a `as const`, eso es la unión de los tres valores literales. El arreglo de ejecución y el tipo ahora salen de la misma línea.

---

### 7.2 Tipos mapeados

#### La sintaxis base

**Concepto.** Un **tipo mapeado** (mapped type) construye un nuevo tipo de objeto recorriendo una unión de claves, como un ciclo `for...of` que produce propiedades:

```ts
// src/modulo-7/forma-mapeada.ts
// La forma de todo tipo mapeado.
type Mapeado<T> = { [K in keyof T]: T[K] };
```

Léelo así: "por cada clave `K` en `keyof T`, crea una propiedad `K` cuyo tipo es `T[K]`". Este copia `T` sin cambios; cambiar el lado derecho o los modificadores produce tipos nuevos.

**Bajo el capó.** Un tipo mapeado sobre `keyof T` se llama **homomórfico**: TypeScript sabe que mapea las propiedades de `T`, así que **conserva** sus modificadores (`readonly` y `?`) automáticamente, y mapea arreglos y tuplas a arreglos y tuplas en lugar de a objetos.

```ts
// src/modulo-7/mapeados-basicos.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

type EjecucionPrueba = {
  readonly id: string;
  titulo: string;
  duracionMs?: number;
};

// Copia: se conservan los modificadores.
type Copia<T> = { [K in keyof T]: T[K] };
type Prueba1 = Esperar<Igual<Copia<EjecucionPrueba>, EjecucionPrueba>>;

// Cambia el tipo de cada propiedad: aquí, a una función de validación.
// "-?" (siguiente sección) vuelve obligatorio cada validador, incluso para campos opcionales.
type Validadores<T> = { [K in keyof T]-?: (valor: T[K]) => boolean };

const validadoresEjecucion: Validadores<EjecucionPrueba> = {
  id: (valor: string): boolean => valor.length > 0,
  titulo: (valor: string): boolean => valor.trim() !== "",
  duracionMs: (valor: number | undefined): boolean => valor === undefined || valor >= 0,
};

console.log(validadoresEjecucion.id("ejecucion-1"), validadoresEjecucion.duracionMs(-5));
```

```bash
true false
```

`Validadores<EjecucionPrueba>` te obliga a escribir un validador para **cada** campo: si alguien agrega un campo a `EjecucionPrueba`, el objeto `validadoresEjecucion` deja de compilar hasta que exista el validador nuevo.

> **Nota:** Sin `-?`, el tipo mapeado copiaría el `?` de `duracionMs`, así que su validador sería opcional, y llamar a `validadoresEjecucion.duracionMs(-5)` fallaría con `error TS2722: No se puede invocar un objeto que es posiblemente "no definido".` Con `-?`, la propiedad del validador es obligatoria. Su parámetro sigue siendo `T[K]`, que para el opcional `duracionMs` es `number | undefined`, así que el validador debe manejar una duración ausente.

#### Modificadores: `+readonly`, `-readonly`, `+?`, `-?`

Un tipo mapeado puede agregar (`+`) o quitar (`-`) los dos modificadores de propiedad. Escribir `readonly` o `?` solos equivale a `+readonly` o `+?`.

```ts
// src/modulo-7/modificadores-mapeados.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

type Configuracion = {
  readonly urlBase: string;
  reintentos?: number;
};

type Mutable<T> = { -readonly [K in keyof T]: T[K] };
type Congelado<T> = { +readonly [K in keyof T]: T[K] };
type TodoRequerido<T> = { [K in keyof T]-?: T[K] };
type TodoOpcional<T> = { [K in keyof T]+?: T[K] };

type Prueba1 = Esperar<Igual<Mutable<Configuracion>, { urlBase: string; reintentos?: number }>>;
type Prueba2 = Esperar<Igual<Congelado<Configuracion>, { readonly urlBase: string; readonly reintentos?: number }>>;
type Prueba3 = Esperar<Igual<TodoRequerido<Configuracion>, { readonly urlBase: string; reintentos: number }>>;
type Prueba4 = Esperar<Igual<TodoOpcional<Configuracion>, { readonly urlBase?: string; reintentos?: number }>>;

const resuelta: TodoRequerido<Configuracion> = { urlBase: "https://staging.example.com", reintentos: 2 };
// @ts-expect-error: TS2540, urlBase sigue siendo readonly
resuelta.urlBase = "https://prod.example.com";
console.log(resuelta.reintentos);
```

```bash
2
```

(La línea con `@ts-expect-error` igual se ejecuta, porque `readonly` solo existe en tiempo de compilación.)

Observa `Prueba3`: `-?` quita el `?` **y** el `undefined` que implicaba, así que `reintentos` se vuelve un `number` simple.

#### Remapeo de claves con `as`

**Concepto.** Después de `in keyof T`, una cláusula `as` le da a cada propiedad un **nombre nuevo**; esto se llama **remapeo de claves** (key remapping). El nombre nuevo se puede calcular con un tipo de plantilla literal (sección 7.5). Si la cláusula `as` produce `never`, la propiedad se **elimina**.

```ts
// src/modulo-7/remapeo-de-claves.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

type Producto = { nombre: string; precio: number; enStock: boolean };

// Renombrar: "nombre" -> "obtenerNombre", y así sucesivamente. Capitalize viene integrado en TypeScript.
// "string & K" conserva solo las claves string: keyof también puede contener claves number y symbol.
type Obtenedores<T> = { [K in keyof T as `obtener${Capitalize<string & K>}`]: () => T[K] };

type ObtenedoresProducto = Obtenedores<Producto>;
type Prueba1 = Esperar<
  Igual<ObtenedoresProducto, { obtenerNombre: () => string; obtenerPrecio: () => number; obtenerEnStock: () => boolean }>
>;

// Filtrar: conservar solo las propiedades cuyo tipo es number.
type SoloCamposNumericos<T> = { [K in keyof T as T[K] extends number ? K : never]: T[K] };
type Prueba2 = Esperar<Igual<SoloCamposNumericos<Producto>, { precio: number }>>;

// La parte de ejecución: una función que realmente crea los obtenedores.
function crearObtenedores<T extends object>(origen: T): Obtenedores<T> {
  const resultado: { [clave: string]: () => unknown } = {};
  for (const clave of Object.keys(origen)) {
    const nombreObtenedor: string = `obtener${clave.charAt(0).toUpperCase()}${clave.slice(1)}`;
    resultado[nombreObtenedor] = (): unknown => origen[clave as keyof T];
  }
  // El compilador no puede seguir la manipulación de cadenas de arriba, así que declaramos el tipo del resultado.
  return resultado as Obtenedores<T>;
}

const producto: ObtenedoresProducto = crearObtenedores({ nombre: "Laptop", precio: 1299, enStock: true });
console.log(producto.obtenerNombre(), producto.obtenerPrecio(), producto.obtenerEnStock());
```

```bash
Laptop 1299 true
```

> **Nota:** La aserción `as Obtenedores<T>` es una frontera deliberada: el código de ejecución construye el objeto con cadenas, y el código a nivel de tipos describe el resultado. Mantén esas aserciones en una sola función pequeña y probada, nunca dispersas por las pruebas.

#### Aplanar intersecciones con `Simplificar`

```ts
// src/modulo-7/simplificar.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

type ConId = { id: string };
type ConMarcasDeTiempo = { creadoEn: string; actualizadoEn: string };

type Combinado = ConId & ConMarcasDeTiempo;

// Un tipo mapeado recorre cada clave de la intersección y reconstruye un solo objeto.
type Simplificar<T> = { [K in keyof T]: T[K] } & {};

// @ts-expect-error: TS2344, una intersección no es idéntica a un solo tipo de objeto
type Prueba1 = Esperar<Igual<Combinado, { id: string; creadoEn: string; actualizadoEn: string }>>;
type Prueba2 = Esperar<Igual<Simplificar<Combinado>, { id: string; creadoEn: string; actualizadoEn: string }>>;

console.log("Simplificar aplana las intersecciones");
```

```bash
Simplificar aplana las intersecciones
```

`& {}` obliga al editor a mostrar el resultado como un solo objeto en lugar del nombre `Simplificar<...>`. Además de hacer que las pruebas de tipos funcionen, `Simplificar` vuelve legibles los tooltips de VS Code al pasar el mouse.

> **Caso de uso para SDET:** Los tipos mapeados generan las partes aburridas y propensas a errores de un framework: un validador para cada campo de un modelo de API, un obtenedor para cada elemento de una página, una versión `Partial` de un modelo para sobrescribir datos de prueba. Cuando el modelo cambia, todo lo que se genera a partir de él cambia con él.

---

### 7.3 Tipos condicionales

**Concepto.** Un **tipo condicional** (conditional type) elige entre dos tipos según una condición:

```ts
// src/modulo-7/forma-condicional.ts
// La forma de todo tipo condicional.
type Condicional<T> = T extends string ? "texto" : "otro";
```

`T extends U ? X : Y` se lee: "si `T` es asignable a `U`, el resultado es `X`; si no, `Y`". Es el `if`/`else` del nivel de tipos.

```ts
// src/modulo-7/condicionales-basicos.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

type Categoria<T> = T extends string
  ? "texto"
  : T extends number
    ? "número"
    : T extends unknown[]
      ? "lista"
      : "otro";

type Prueba1 = Esperar<Igual<Categoria<"hola">, "texto">>;
type Prueba2 = Esperar<Igual<Categoria<42>, "número">>;
type Prueba3 = Esperar<Igual<Categoria<string[]>, "lista">>;
type Prueba4 = Esperar<Igual<Categoria<{ id: 1 }>, "otro">>;

// Un tipo condicional en el tipo de retorno de una función.
function describir<T>(valor: T): Categoria<T> {
  if (typeof valor === "string") return "texto" as Categoria<T>;
  if (typeof valor === "number") return "número" as Categoria<T>;
  if (Array.isArray(valor)) return "lista" as Categoria<T>;
  return "otro" as Categoria<T>;
}

const categoria: "lista" = describir([1, 2, 3]);
console.log(categoria, describir("x"), describir(7), describir({}));
```

```bash
lista texto número otro
```

**Bajo el capó.** Cuando `T` todavía es genérico, como dentro de `describir`, el verificador no puede decidir la condición, así que el tipo condicional queda **diferido**. Por eso el cuerpo de la función necesita `as Categoria<T>`: TypeScript no estrecha un tipo condicional diferido a partir de comprobaciones en ejecución. Quien llama, al pasar un valor concreto, obtiene el tipo resuelto.

#### Distributividad sobre uniones

**Concepto.** Cuando el tipo que se comprueba es un **parámetro de tipo desnudo** (naked type parameter: solo `T`, sin envolver en nada) y recibe una unión, el tipo condicional se aplica a **cada miembro por separado**, y los resultados se juntan en una nueva unión. Esto es la **distributividad**.

```ts
// src/modulo-7/distributivo.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

// T desnudo: se distribuye.
type AArreglo<T> = T extends unknown ? T[] : never;
type Prueba1 = Esperar<Igual<AArreglo<string | number>, string[] | number[]>>;

// T envuelto en una tupla de un elemento: NO se distribuye.
type AArregloNoDistributivo<T> = [T] extends [unknown] ? T[] : never;
type Prueba2 = Esperar<Igual<AArregloNoDistributivo<string | number>, (string | number)[]>>;

// La distribución es lo que hace posible filtrar uniones.
type EstadoPrueba = "passed" | "failed" | "timedOut" | "skipped" | "interrupted";
type SoloFallos<S> = S extends "failed" | "timedOut" | "interrupted" ? S : never;
type EstadoDeFallo = SoloFallos<EstadoPrueba>;
type Prueba3 = Esperar<Igual<EstadoDeFallo, "failed" | "timedOut" | "interrupted">>;

console.log("Las comprobaciones de distribución compilaron");
```

```bash
Las comprobaciones de distribución compilaron
```

Los valores de `EstadoPrueba` se quedan en inglés porque son los estados reales que reporta Playwright.

Paso a paso, `AArreglo<string | number>`:

1. Se separa la unión: `AArreglo<string> | AArreglo<number>`.
2. Se evalúa cada uno: `string[] | number[]`.

Con `[T] extends [unknown]`, `T` ya no está desnudo, así que la unión se mantiene completa: `(string | number)[]`. La diferencia importa: `string[] | number[]` es "un arreglo solo de cadenas, o un arreglo solo de números", mientras que `(string | number)[]` permite mezclarlos.

#### La sorpresa de `never`

`never` es la **unión vacía**. Un tipo condicional distributivo aplicado a una unión vacía produce una unión vacía, sin evaluar nunca la condición:

```ts
// src/modulo-7/es-never.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

type EsNeverIngenuo<T> = T extends never ? true : false;
type EsNever<T> = [T] extends [never] ? true : false;

// La versión ingenua devuelve never, no true: no había miembros sobre los cuales distribuir.
type Prueba1 = Esperar<Igual<EsNeverIngenuo<never>, never>>;
type Prueba2 = Esperar<Igual<EsNever<never>, true>>;
type Prueba3 = Esperar<Igual<EsNever<string>, false>>;

console.log("EsNever necesita la tupla envolvente");
```

```bash
EsNever necesita la tupla envolvente
```

> **Caso de uso para SDET:** Los tipos condicionales permiten que un helper se adapte a su entrada: un envoltorio de `waitForResponse` que devuelve JSON parseado para endpoints JSON y texto para los demás, o un fixture que solo existe en los proyectos de prueba autenticados. La distribución te permite derivar subuniones, como "solo los estados de fallo", a partir de una unión central.

---

### 7.4 El operador `infer`

**Concepto.** Dentro de la condición de un tipo condicional, `infer X` declara una **variable de tipo** que el verificador llena por coincidencia de patrones. Piénsalo como un grupo de captura de una expresión regular (Módulo 2), pero para tipos: "si `T` tiene esta forma, captura esta parte como `X`".

```ts
// src/modulo-7/infer-basico.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

// Desenvolver una promesa: capturar lo que hay dentro.
type DesenvolverPromesa<T> = T extends Promise<infer Interno> ? Interno : T;
type Prueba1 = Esperar<Igual<DesenvolverPromesa<Promise<string>>, string>>;
type Prueba2 = Esperar<Igual<DesenvolverPromesa<number>, number>>;

// El tipo de los elementos de un arreglo.
type ElementoDe<T> = T extends (infer Elemento)[] ? Elemento : never;
type Prueba3 = Esperar<Igual<ElementoDe<("chromium" | "firefox")[]>, "chromium" | "firefox">>;

// El tipo de retorno y los parámetros de una función.
type RetornoDe<T> = T extends (...args: never[]) => infer Resultado ? Resultado : never;
type ParametrosDe<T> = T extends (...args: infer Parametros) => unknown ? Parametros : never;

async function obtenerPedido(idPedido: string, incluirArticulos: boolean): Promise<{ id: string; total: number }> {
  return { id: idPedido, total: incluirArticulos ? 59.99 : 0 };
}

type Prueba4 = Esperar<Igual<RetornoDe<typeof obtenerPedido>, Promise<{ id: string; total: number }>>>;
type Prueba5 = Esperar<Igual<ParametrosDe<typeof obtenerPedido>, [idPedido: string, incluirArticulos: boolean]>>;

// Combinados: los datos con los que se resuelve la función.
type Pedido = DesenvolverPromesa<RetornoDe<typeof obtenerPedido>>;
type Prueba6 = Esperar<Igual<Pedido, { id: string; total: number }>>;

// infer con una restricción: capturar un literal numérico de una cadena.
type ParsearEntero<T extends string> = T extends `${infer N extends number}` ? N : never;
type Prueba7 = Esperar<Igual<ParsearEntero<"42">, 42>>;
type Prueba8 = Esperar<Igual<ParsearEntero<"abc">, never>>;

const pedido: Pedido = await obtenerPedido("A-1001", true);
console.log(pedido);
```

```bash
{ id: 'A-1001', total: 59.99 }
```

**Bajo el capó.** Con `infer`, el verificador compara el tipo contra el patrón y registra qué tipo haría que coincida en cada posición de `infer`. Si el tipo no encaja en el patrón, se elige la rama falsa. `(...args: never[]) => infer Resultado` acepta cualquier función: `never` es asignable a cualquier tipo de parámetro, así que toda firma de función encaja.

> **Caso de uso para SDET: tipos que siguen al cliente de API.** Si las pruebas declaran `type Pedido = { id: string; total: number }` a mano, se va desfasando del cliente real. Con `Awaited<ReturnType<typeof obtenerPedido>>` (las versiones integradas de `DesenvolverPromesa` y `RetornoDe`), el tipo de la prueba **es** lo que devuelve el cliente; cuando el cliente cambia, cada prueba que lo usa se vuelve a verificar.

---

### 7.5 Tipos de plantilla literal

**Concepto.** Un **tipo de plantilla literal** (template literal type) usa la misma sintaxis de comillas invertidas que las plantillas de cadena, pero a nivel de tipos. Describe un **conjunto de cadenas** con una forma específica.

```ts
// src/modulo-7/plantillas-literales-basicas.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

// Una forma: cualquier cadena que empiece con /api/v1/.
type RutaApiV1 = `/api/v1/${string}`;

const rutaUsuarios: RutaApiV1 = "/api/v1/usuarios";
// @ts-expect-error: TS2322, "/api/v2/usuarios" no tiene la forma
const versionIncorrecta: RutaApiV1 = "/api/v2/usuarios";

// Las uniones dentro de una plantilla producen todas las combinaciones.
type Metodo = "GET" | "POST";
type Recurso = "usuarios" | "pedidos";
type Endpoint = `${Metodo} /api/v1/${Recurso}`;
type Prueba1 = Esperar<
  Igual<Endpoint, "GET /api/v1/usuarios" | "GET /api/v1/pedidos" | "POST /api/v1/usuarios" | "POST /api/v1/pedidos">
>;

// Tipos integrados de manipulación de cadenas.
type Prueba2 = Esperar<Igual<Uppercase<"get">, "GET">>;
type Prueba3 = Esperar<Igual<Lowercase<"POST">, "post">>;
type Prueba4 = Esperar<Igual<Capitalize<"click">, "Click">>;
type Prueba5 = Esperar<Igual<Uncapitalize<"Submit">, "submit">>;

// Nombres de manejadores de eventos del DOM: "click" | "submit" -> "onClick" | "onSubmit".
type EventoDom = "click" | "submit" | "keydown";
type NombreManejador = `on${Capitalize<EventoDom>}`;
type Prueba6 = Esperar<Igual<NombreManejador, "onClick" | "onSubmit" | "onKeydown">>;

// Cadenas de localizadores de prueba.
type SelectorTestId = `[data-testid="${string}"]`;
const selectorIngreso: SelectorTestId = '[data-testid="ingreso"]';
// @ts-expect-error: TS2322, un id de CSS no es un selector de test ID
const selectorCss: SelectorTestId = "#ingreso";

console.log(rutaUsuarios, selectorIngreso);
```

```bash
/api/v1/usuarios [data-testid="ingreso"]
```

Las líneas con `@ts-expect-error` reportan:

```bash
error TS2322: El tipo '"/api/v2/usuarios"' no se puede asignar al tipo '`/api/v1/${string}`'.
error TS2322: El tipo '"#ingreso"' no se puede asignar al tipo '`[data-testid="${string}"]`'.
```

Los nombres de evento (`click`, `submit`, `keydown`) y el prefijo `on` se quedan en inglés porque son los nombres reales del DOM.

> **Nota:** `Uppercase`, `Lowercase`, `Capitalize` y `Uncapitalize` son tipos **intrínsecos**: están implementados dentro del compilador, no escritos en TypeScript, porque el lenguaje de tipos no tiene forma de cambiar las mayúsculas de un carácter.

#### Parsear cadenas a nivel de tipos

`infer` también funciona dentro de los tipos de plantilla literal, lo que permite que el verificador **parsee** un literal de cadena. Este constructor de rutas extrae los nombres de parámetro de un patrón de ruta, así que un parámetro faltante o mal escrito es un error de compilación:

```ts
// src/modulo-7/rutas-tipadas.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

// "/usuarios/:idUsuario/pedidos/:idPedido" -> "idUsuario" | "idPedido"
type NombresParametrosRuta<Ruta extends string> = Ruta extends `${string}:${infer Parametro}/${infer Resto}`
  ? Parametro | NombresParametrosRuta<`/${Resto}`>
  : Ruta extends `${string}:${infer Parametro}`
    ? Parametro
    : never;

type ParametrosRuta<Ruta extends string> = { [K in NombresParametrosRuta<Ruta>]: string };

type Prueba1 = Esperar<Igual<NombresParametrosRuta<"/usuarios/:idUsuario/pedidos/:idPedido">, "idUsuario" | "idPedido">>;
type Prueba2 = Esperar<Igual<ParametrosRuta<"/usuarios/:idUsuario">, { idUsuario: string }>>;
type Prueba3 = Esperar<Igual<NombresParametrosRuta<"/salud">, never>>;

function construirRuta<Ruta extends string>(ruta: Ruta, parametros: ParametrosRuta<Ruta>): string {
  const valores: { [nombre: string]: string } = parametros;
  return ruta.replace(/:(\w+)/g, (_coincidencia: string, nombre: string): string => {
    const valor: string | undefined = valores[nombre];
    if (valor === undefined) throw new Error(`Falta el parámetro de ruta: ${nombre}`);
    return encodeURIComponent(valor);
  });
}

console.log(construirRuta("/usuarios/:idUsuario/pedidos/:idPedido", { idUsuario: "42", idPedido: "A-1001" }));
console.log(construirRuta("/salud", {}));

try {
  // @ts-expect-error: TS2561, "IdPedido" está mal escrito (la ruta espera idPedido)
  construirRuta("/usuarios/:idUsuario/pedidos/:idPedido", { idUsuario: "42", IdPedido: "A-1001" });
} catch (error) {
  if (error instanceof Error) console.log(`Ejecución: ${error.message}`);
}
```

```bash
/usuarios/42/pedidos/A-1001
/salud
Ejecución: Falta el parámetro de ruta: idPedido
```

Paso a paso, para `"/usuarios/:idUsuario/pedidos/:idPedido"`:

1. El primer patrón coincide: todo hasta el primer `:` es `${string}`, `Parametro` = `"idUsuario"`, `Resto` = `"pedidos/:idPedido"`.
2. El tipo se llama a sí mismo con `"/pedidos/:idPedido"`. El primer patrón ya no coincide (no hay `/` después del parámetro), así que coincide el segundo: `Parametro` = `"idPedido"`.
3. El resultado es la unión `"idUsuario" | "idPedido"`.

> **Nota:** La llamada mal escrita igual se ejecuta, y en ejecución lanza `Falta el parámetro de ruta: idPedido`. Si quitas el comentario de error, `npx tsc` detecta el error de escritura antes de que se ejecute nada, que es justo el objetivo.

> **Caso de uso para SDET:** Las suites de pruebas de API llaman a decenas de endpoints. Las rutas tipadas, los nombres de evento tipados y los selectores de test ID tipados convierten categorías enteras de errores de escritura (un parámetro de ruta mal escrito, un `data-testid` con el prefijo equivocado) en errores de compilación instantáneos, en lugar de errores 404 en ejecución o timeouts de "elemento no encontrado".

---

### 7.6 Reimplementar los tipos utilitarios desde cero

TypeScript incluye **tipos utilitarios** (utility types), tipos genéricos que usas desde el Módulo 4. No son magia: casi todos son unas cuantas líneas del código a nivel de tipos que acabas de aprender. Escribirlos tú mismo es la mejor manera de dominar ese código.

Cada implementación de abajo usa el prefijo `Mi` para no chocar con la versión integrada, y una prueba de tipos demuestra que produce exactamente el mismo resultado.

```ts
// src/modulo-7/mis-tipos-utilitarios.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

type Usuario = {
  readonly id: string;
  nombre: string;
  correo?: string;
};

// Partial: todas las propiedades opcionales.
type MiPartial<T> = { [K in keyof T]?: T[K] };

// Required: quita todos los ? (y el undefined que implican).
type MiRequired<T> = { [K in keyof T]-?: T[K] };

// Readonly: todas las propiedades readonly.
type MiReadonly<T> = { readonly [K in keyof T]: T[K] };

// Pick: conserva solo las claves indicadas. "K extends keyof T" rechaza claves que no existen.
type MiPick<T, K extends keyof T> = { [P in K]: T[P] };

// Record: un objeto con claves K, todas de tipo V. "keyof any" es string | number | symbol.
type MiRecord<K extends keyof any, V> = { [P in K]: V };

// Exclude: quita de la unión T los miembros asignables a U (distributivo).
type MiExclude<T, U> = T extends U ? never : T;

// Extract: conserva de la unión T solo los miembros asignables a U (distributivo).
type MiExtract<T, U> = T extends U ? T : never;

// Omit: Pick de todas las claves excepto las indicadas.
type MiOmit<T, K extends keyof any> = MiPick<T, MiExclude<keyof T, K>>;

// NonNullable: quita null y undefined.
type MiNonNullable<T> = T extends null | undefined ? never : T;

// ReturnType y Parameters: inferir a partir de un tipo de función.
type MiReturnType<T extends (...args: never[]) => unknown> = T extends (...args: never[]) => infer R ? R : never;
type MiParameters<T extends (...args: never[]) => unknown> = T extends (...args: infer P) => unknown ? P : never;

// Awaited: desenvolver promesas de forma recursiva (una promesa de una promesa de X es X).
type MiAwaited<T> = T extends PromiseLike<infer Interno> ? MiAwaited<Interno> : T;

function iniciarSesion(correo: string, recordarme?: boolean): Promise<{ token: string }> {
  return Promise.resolve({ token: recordarme === true ? `larga-${correo}` : `corta-${correo}` });
}

type Pruebas = [
  Esperar<Igual<MiPartial<Usuario>, Partial<Usuario>>>,
  Esperar<Igual<MiRequired<Usuario>, Required<Usuario>>>,
  Esperar<Igual<MiReadonly<Usuario>, Readonly<Usuario>>>,
  Esperar<Igual<MiPick<Usuario, "id" | "nombre">, Pick<Usuario, "id" | "nombre">>>,
  Esperar<Igual<MiRecord<"chromium" | "firefox", boolean>, Record<"chromium" | "firefox", boolean>>>,
  Esperar<Igual<MiExclude<"a" | "b" | "c", "a">, Exclude<"a" | "b" | "c", "a">>>,
  Esperar<Igual<MiExtract<string | number | boolean, string | boolean>, Extract<string | number | boolean, string | boolean>>>,
  Esperar<Igual<MiOmit<Usuario, "correo">, Omit<Usuario, "correo">>>,
  Esperar<Igual<MiNonNullable<string | null | undefined>, NonNullable<string | null | undefined>>>,
  Esperar<Igual<MiReturnType<typeof iniciarSesion>, ReturnType<typeof iniciarSesion>>>,
  Esperar<Igual<MiParameters<typeof iniciarSesion>, Parameters<typeof iniciarSesion>>>,
  Esperar<Igual<MiAwaited<Promise<Promise<number>>>, Awaited<Promise<Promise<number>>>>>,
];

const sesion: MiAwaited<MiReturnType<typeof iniciarSesion>> = await iniciarSesion("qa@example.com", true);
console.log(sesion.token);
```

```bash
larga-qa@example.com
```

`type Pruebas = [...]` agrupa muchas pruebas de tipos en una tupla: si algún elemento es `Esperar<false>`, todo el archivo deja de compilar.

**Lo que enseña cada implementación:**

| Utilitario | Técnica | Detalle clave |
|---|---|---|
| `Partial`, `Required`, `Readonly` | Tipo mapeado con modificadores | Homomórfico: se conservan los demás modificadores |
| `Pick` | Tipo mapeado sobre un subconjunto de claves | `K extends keyof T` rechaza claves inexistentes |
| `Record` | Tipo mapeado sobre cualquier unión de claves | No está atado a un tipo existente |
| `Exclude`, `Extract` | Tipo condicional distributivo | Trabaja miembro por miembro sobre una unión |
| `Omit` | `Pick` + `Exclude` | Composición de dos utilitarios |
| `NonNullable` | Tipo condicional distributivo | La versión integrada ahora se escribe como `T & {}`; ambas dan los mismos resultados con tipos concretos |
| `ReturnType`, `Parameters` | `infer` sobre un tipo de función | Los parámetros `never[]` aceptan cualquier función |
| `Awaited` | `infer` recursivo | Desenvuelve promesas anidadas |

> **Nota: `Omit` no revisa sus claves.** Mira la restricción: `K extends keyof any`, no `K extends keyof T`. El `Omit` integrado está definido igual, así que `Omit<Usuario, "coreo">` compila en silencio y no omite nada. Una versión más estricta es un cambio de una línea, `type OmitEstricto<T, K extends keyof T> = Omit<T, K>`, y el Ejercicio 9 te pide demostrar la diferencia con pruebas de tipos.

> **Nota:** El `Awaited` real también maneja objetos que no son promesas pero tienen un método `then` ("thenables"), y deja `null` y `undefined` sin cambios. `MiAwaited` cubre el caso común: promesas reales, anidadas o no.

---

### Ejercicios del Módulo 7

Diez ejercicios de ingeniería de tipos. Cada archivo de solución contiene sus propias pruebas de tipos (verificadas con `npx tsc`) y, cuando hay código de ejecución, comprobaciones con `assert` (verificadas con `npx tsx`). Todas las soluciones importan `Igual` y `Esperar` desde `./aserciones-de-tipos.ts` (sección 7.0).

#### Ejercicio 1: `SoloLecturaProfundo`

Escribe `SoloLecturaProfundo<T>`, que vuelve readonly cada propiedad en **todos** los niveles de anidamiento. Los arreglos deben convertirse en arreglos `readonly` de elementos profundamente readonly, y las funciones deben quedar sin cambios.

**Resultados esperados**, para este tipo:

```ts
// src/modulo-7/ejercicio-1-modelo.ts
export type ConfigPruebas = {
  urlBase: string;
  reintentos: number;
  navegadores: { nombre: string; sinInterfaz: boolean }[];
  reportero: { tipo: string; opciones: { dirSalida: string } };
  alFallar: (nombrePrueba: string) => void;
};
```

| Comprobación | Esperado |
|---|---|
| `SoloLecturaProfundo<ConfigPruebas>["reportero"]["opciones"]` | `{ readonly dirSalida: string }` |
| `SoloLecturaProfundo<ConfigPruebas>["navegadores"]` | `readonly { readonly nombre: string; readonly sinInterfaz: boolean }[]` |
| `SoloLecturaProfundo<ConfigPruebas>["alFallar"]` | `(nombrePrueba: string) => void` |
| Asignar `config.reportero.opciones.dirSalida = "x"` | Error de compilación `TS2540` |
| Llamar a `config.navegadores.push(...)` | Error de compilación `TS2339` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-7/ejercicio-1.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";
import type { ConfigPruebas } from "./ejercicio-1-modelo.ts";

type SoloLecturaProfundo<T> = T extends (...args: never[]) => unknown
  ? T // Las funciones quedan sin cambios.
  : T extends readonly (infer Elemento)[]
    ? readonly SoloLecturaProfundo<Elemento>[] // Arreglos: arreglo readonly de elementos profundamente readonly.
    : T extends object
      ? { readonly [K in keyof T]: SoloLecturaProfundo<T[K]> } // Objetos: recursión en cada propiedad.
      : T; // Los primitivos quedan sin cambios.

type Congelada = SoloLecturaProfundo<ConfigPruebas>;

type Pruebas = [
  Esperar<Igual<Congelada["reportero"]["opciones"], { readonly dirSalida: string }>>,
  Esperar<Igual<Congelada["navegadores"], readonly { readonly nombre: string; readonly sinInterfaz: boolean }[]>>,
  Esperar<Igual<Congelada["alFallar"], (nombrePrueba: string) => void>>,
  Esperar<Igual<Congelada["reintentos"], number>>,
];

const config: Congelada = {
  urlBase: "https://staging.example.com",
  reintentos: 2,
  navegadores: [{ nombre: "chromium", sinInterfaz: true }],
  reportero: { tipo: "html", opciones: { dirSalida: "reportes" } },
  alFallar: (nombrePrueba: string): void => console.log(`Falló: ${nombrePrueba}`),
};

// @ts-expect-error: TS2540, dirSalida es readonly en el nivel más profundo
config.reportero.opciones.dirSalida = "otro";
// @ts-expect-error: TS2339, push no existe en un arreglo readonly
config.navegadores.push({ nombre: "webkit", sinInterfaz: false });

console.log("SoloLecturaProfundo protege todos los niveles");
```

El orden de las comprobaciones importa: las funciones también son objetos, así que deben manejarse **antes** de la rama `T extends object`; si no, `SoloLecturaProfundo` las convertiría en objetos con propiedades readonly y ya no se podrían llamar.

</details>

#### Ejercicio 2: `ParcialProfundo` y un constructor de datos de prueba

Los constructores de datos de prueba (test data builders) crean un objeto válido por defecto y permiten que cada prueba sobrescriba solo lo que le importa, incluso en lo más profundo del objeto.

1. Escribe `ParcialProfundo<T>`: todas las propiedades opcionales en todos los niveles (los arreglos se reemplazan completos, no se combinan).
2. Escribe `construirUsuario(sobrescrituras: ParcialProfundo<Usuario>): Usuario`, que combina las sobrescrituras con un usuario por defecto, incluida la `direccion` anidada.

```ts
// src/modulo-7/ejercicio-2-modelo.ts
export type Usuario = {
  id: string;
  nombre: string;
  roles: string[];
  direccion: { ciudad: string; codigoPostal: string; pais: string };
};
```

**Resultados esperados:**

| Llamada | Resultado |
|---|---|
| `construirUsuario({})` | El usuario por defecto: `{ id: "usuario-1", nombre: "Ana", roles: ["lector"], direccion: { ciudad: "Guadalajara", codigoPostal: "44100", pais: "MX" } }` |
| `construirUsuario({ direccion: { ciudad: "Monterrey" } })` | El usuario por defecto con `direccion.ciudad` = `"Monterrey"`, conservando el `codigoPostal` y el `pais` por defecto |
| `construirUsuario({ roles: ["admin"] })` | `roles` = `["admin"]` |
| `construirUsuario({ direccion: { calle: "x" } })` | Error de compilación `TS2353` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-7/ejercicio-2.ts
import assert from "node:assert/strict";
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";
import type { Usuario } from "./ejercicio-2-modelo.ts";

type ParcialProfundo<T> = T extends unknown[]
  ? T // Los arreglos se reemplazan completos.
  : T extends object
    ? { [K in keyof T]?: ParcialProfundo<T[K]> }
    : T;

type Pruebas = [
  Esperar<Igual<ParcialProfundo<Usuario>["direccion"], { ciudad?: string; codigoPostal?: string; pais?: string } | undefined>>,
  Esperar<Igual<ParcialProfundo<Usuario>["roles"], string[] | undefined>>,
];

function usuarioPorDefecto(): Usuario {
  return {
    id: "usuario-1",
    nombre: "Ana",
    roles: ["lector"],
    direccion: { ciudad: "Guadalajara", codigoPostal: "44100", pais: "MX" },
  };
}

function construirUsuario(sobrescrituras: ParcialProfundo<Usuario>): Usuario {
  const base: Usuario = usuarioPorDefecto();
  return {
    ...base,
    ...sobrescrituras,
    // El spread de arriba reemplazaría toda la dirección; mejor combinarla de forma explícita.
    direccion: { ...base.direccion, ...sobrescrituras.direccion },
    roles: sobrescrituras.roles ?? base.roles,
  } as Usuario;
}

assert.deepEqual(construirUsuario({}), usuarioPorDefecto());
assert.deepEqual(construirUsuario({ direccion: { ciudad: "Monterrey" } }).direccion, {
  ciudad: "Monterrey",
  codigoPostal: "44100",
  pais: "MX",
});
assert.deepEqual(construirUsuario({ roles: ["admin"] }).roles, ["admin"]);

// @ts-expect-error: TS2353, "calle" no existe en el tipo de la dirección
construirUsuario({ direccion: { calle: "x" } });

console.log("construirUsuario combina sobrescrituras profundas");
```

- `...base` es el **operador spread** para objetos (Módulo 4): copia cada propiedad de `base` en el objeto nuevo. Las propiedades posteriores sobrescriben a las anteriores.
- Por qué `as Usuario`: TypeScript calcula el tipo combinado a partir de `ParcialProfundo<Usuario>`, cuyas propiedades son opcionales, así que no puede demostrar que el resultado tiene todas las propiedades obligatorias, aunque `base` lo garantiza. Esta es la única aserción controlada del constructor.

</details>

#### Ejercicio 3: `ElegirPorValor` y `OmitirPorValor`

Escribe `ElegirPorValor<T, V>`, que conserva solo las propiedades cuyo tipo es asignable a `V`, y `OmitirPorValor<T, V>`, que las quita. Usa el remapeo de claves con `as`.

```ts
// src/modulo-7/ejercicio-3-modelo.ts
export type FormularioRegistro = {
  correo: string;
  clave: string;
  edad: number;
  aceptaTerminos: boolean;
  boletin?: boolean;
  codigoReferido?: string;
};
```

**Resultados esperados:**

| Tipo | Resultado |
|---|---|
| `ElegirPorValor<FormularioRegistro, string>` | `{ correo: string; clave: string }` |
| `ElegirPorValor<FormularioRegistro, boolean>` | `{ aceptaTerminos: boolean }` |
| `ElegirPorValor<FormularioRegistro, boolean \| undefined>` | `{ aceptaTerminos: boolean; boletin?: boolean }` |
| `OmitirPorValor<FormularioRegistro, string \| undefined>` | `{ edad: number; aceptaTerminos: boolean; boletin?: boolean }` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-7/ejercicio-3.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";
import type { FormularioRegistro } from "./ejercicio-3-modelo.ts";

type ElegirPorValor<T, V> = { [K in keyof T as T[K] extends V ? K : never]: T[K] };
type OmitirPorValor<T, V> = { [K in keyof T as T[K] extends V ? never : K]: T[K] };

type Pruebas = [
  Esperar<Igual<ElegirPorValor<FormularioRegistro, string>, { correo: string; clave: string }>>,
  Esperar<Igual<ElegirPorValor<FormularioRegistro, boolean>, { aceptaTerminos: boolean }>>,
  Esperar<Igual<ElegirPorValor<FormularioRegistro, boolean | undefined>, { aceptaTerminos: boolean; boletin?: boolean }>>,
  Esperar<
    Igual<OmitirPorValor<FormularioRegistro, string | undefined>, { edad: number; aceptaTerminos: boolean; boletin?: boolean }>
  >,
];

// Un uso práctico: los campos de casilla del formulario, derivados del modelo.
type CamposCasilla = keyof ElegirPorValor<FormularioRegistro, boolean | undefined>;
const casillas: CamposCasilla[] = ["aceptaTerminos", "boletin"];
console.log(`Casillas a marcar: ${casillas.join(", ")}`);
```

Las propiedades opcionales requieren cuidado: con `strict`, el tipo de `T["boletin"]` es `boolean | undefined`, que **no** es asignable a `boolean`. Por eso `ElegirPorValor<FormularioRegistro, boolean>` excluye `boletin`. La cláusula `as` conserva los modificadores, porque el tipo mapeado sigue siendo homomórfico (`K in keyof T`).

</details>

#### Ejercicio 4: Accesores tipados

Escribe `Accesores<T>`, que produce un obtenedor `obtener{Clave}(): T[Clave]` y un asignador `asignar{Clave}(valor: T[Clave]): void` para cada clave string de `T`. Luego escribe una función de ejecución `crearAccesores<T extends object>(inicial: T): Accesores<T>` cuyos obtenedores y asignadores leen y escriben una copia privada de `inicial`.

**Resultados esperados**, con `const pagina = crearAccesores({ titulo: "Inicio", visitas: 0 })`:

| Código | Resultado |
|---|---|
| `pagina.obtenerTitulo()` | `"Inicio"` |
| `pagina.asignarVisitas(3); pagina.obtenerVisitas()` | `3` |
| `pagina.asignarTitulo(42)` | Error de compilación `TS2345` |
| `pagina.obtenerUrl()` | Error de compilación `TS2339` |
| `keyof Accesores<{ titulo: string }>` | `"obtenerTitulo" \| "asignarTitulo"` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-7/ejercicio-4.ts
import assert from "node:assert/strict";
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

type Obtenedores<T> = { [K in keyof T as `obtener${Capitalize<string & K>}`]: () => T[K] };
type Asignadores<T> = { [K in keyof T as `asignar${Capitalize<string & K>}`]: (valor: T[K]) => void };
type Accesores<T> = Obtenedores<T> & Asignadores<T>;

type Pruebas = [
  Esperar<Igual<keyof Accesores<{ titulo: string }>, "obtenerTitulo" | "asignarTitulo">>,
  Esperar<Igual<Accesores<{ visitas: number }>["asignarVisitas"], (valor: number) => void>>,
];

function capitalizar(texto: string): string {
  return `${texto.charAt(0).toUpperCase()}${texto.slice(1)}`;
}

function crearAccesores<T extends object>(inicial: T): Accesores<T> {
  // Una copia privada: el objeto de quien llama nunca se modifica.
  // Object.entries + Object.fromEntries copian las propiedades a un objeto simple con claves string.
  const estado: { [clave: string]: unknown } = Object.fromEntries(Object.entries(inicial));
  const accesores: { [nombre: string]: (...args: unknown[]) => unknown } = {};

  for (const clave of Object.keys(estado)) {
    accesores[`obtener${capitalizar(clave)}`] = (): unknown => estado[clave];
    accesores[`asignar${capitalizar(clave)}`] = (valor: unknown): void => {
      estado[clave] = valor;
    };
  }
  return accesores as Accesores<T>;
}

const pagina = crearAccesores({ titulo: "Inicio", visitas: 0 });
assert.equal(pagina.obtenerTitulo(), "Inicio");
pagina.asignarVisitas(3);
assert.equal(pagina.obtenerVisitas(), 3);

// @ts-expect-error: TS2345, un número no es un título válido
pagina.asignarTitulo(42);
// @ts-expect-error: TS2339, no hay propiedad "url", así que no hay obtenerUrl
assert.throws(() => pagina.obtenerUrl());

console.log("Los accesores se generan y están tipados");
```

`assert.throws(() => pagina.obtenerUrl())` documenta también el lado de ejecución: sin el error de tipo, la llamada fallaría con `TypeError: pagina.obtenerUrl is not a function`.

</details>

#### Ejercicio 5: Parámetros de ruta con segmentos opcionales

Extiende el constructor de rutas de la sección 7.5. Un parámetro que termina en `?` es opcional: `"/buscar/:consulta/:pagina?"`.

1. Escribe `ParametrosRuta<Ruta>`, donde los parámetros obligatorios son propiedades `string` y los opcionales son propiedades `string` opcionales. Usa `Simplificar` para que el resultado sea un solo objeto.
2. Escribe `construirRuta(ruta, parametros)`: los parámetros opcionales que no se proporcionan se quitan junto con su `/`.

**Resultados esperados:**

| Tipo o llamada | Resultado |
|---|---|
| `ParametrosRuta<"/buscar/:consulta/:pagina?">` | `{ consulta: string; pagina?: string }` |
| `ParametrosRuta<"/usuarios/:id">` | `{ id: string }` |
| `ParametrosRuta<"/salud">` | `{}` |
| `construirRuta("/buscar/:consulta/:pagina?", { consulta: "laptop", pagina: "2" })` | `"/buscar/laptop/2"` |
| `construirRuta("/buscar/:consulta/:pagina?", { consulta: "laptop" })` | `"/buscar/laptop"` |
| `construirRuta("/buscar/:consulta/:pagina?", { pagina: "2" })` | Error de compilación `TS2741` (falta `consulta`) |

<details>
<summary>Solución</summary>

```ts
// src/modulo-7/ejercicio-5.ts
import assert from "node:assert/strict";
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

type Simplificar<T> = { [K in keyof T]: T[K] } & {};

type NombresParametros<Ruta extends string> = Ruta extends `${string}:${infer Parametro}/${infer Resto}`
  ? Parametro | NombresParametros<`/${Resto}`>
  : Ruta extends `${string}:${infer Parametro}`
    ? Parametro
    : never;

// Separar los nombres: "pagina?" es opcional, "consulta" es obligatorio.
type NombresObligatorios<Nombre extends string> = Nombre extends `${string}?` ? never : Nombre;
type NombresOpcionales<Nombre extends string> = Nombre extends `${infer Base}?` ? Base : never;

type ParametrosRuta<Ruta extends string> = Simplificar<
  { [K in NombresObligatorios<NombresParametros<Ruta>>]: string } & {
    [K in NombresOpcionales<NombresParametros<Ruta>>]?: string;
  }
>;

type Pruebas = [
  Esperar<Igual<ParametrosRuta<"/buscar/:consulta/:pagina?">, { consulta: string; pagina?: string }>>,
  Esperar<Igual<ParametrosRuta<"/usuarios/:id">, { id: string }>>,
  Esperar<Igual<ParametrosRuta<"/salud">, {}>>,
];

function construirRuta<Ruta extends string>(ruta: Ruta, parametros: ParametrosRuta<Ruta>): string {
  const valores: { [nombre: string]: string | undefined } = parametros;
  return ruta.replace(/\/:(\w+)(\??)/g, (_coincidencia: string, nombre: string, marcaOpcional: string): string => {
    const valor: string | undefined = valores[nombre];
    if (valor === undefined) {
      if (marcaOpcional === "?") return ""; // Quitar el segmento opcional, incluido su "/".
      throw new Error(`Falta el parámetro de ruta: ${nombre}`);
    }
    return `/${encodeURIComponent(valor)}`;
  });
}

assert.equal(construirRuta("/buscar/:consulta/:pagina?", { consulta: "laptop", pagina: "2" }), "/buscar/laptop/2");
assert.equal(construirRuta("/buscar/:consulta/:pagina?", { consulta: "laptop" }), "/buscar/laptop");
assert.equal(construirRuta("/usuarios/:id", { id: "A 1" }), "/usuarios/A%201");

// @ts-expect-error: TS2741, falta el parámetro obligatorio "consulta"
assert.throws(() => construirRuta("/buscar/:consulta/:pagina?", { pagina: "2" }));

console.log("Se admiten parámetros de ruta opcionales");
```

`NombresObligatorios` y `NombresOpcionales` son tipos condicionales distributivos: procesan cada nombre de la unión por separado, así que una misma ruta puede mezclar ambos tipos de parámetro.

</details>

#### Ejercicio 6: Un mapa de manejadores de eventos tipado

Un reportero de pruebas emite eventos. Cada evento tiene su propio tipo de carga útil (payload):

```ts
// src/modulo-7/ejercicio-6-modelo.ts
export type EventosReportero = {
  inicioPrueba: { titulo: string };
  finPrueba: { titulo: string; estado: "aprobada" | "fallida"; duracionMs: number };
  finEjecucion: { total: number; fallidas: number };
};
```

1. Escribe `ManejadoresDeEventos<Eventos>`: para cada evento `nombre`, una propiedad manejadora **opcional** `al{Nombre}` que recibe la carga útil de ese evento.
2. Escribe `emitir(manejadores, nombreEvento, carga)`, tipada de modo que la carga deba corresponder al nombre del evento.
3. Recolecta la salida de una pequeña ejecución simulada.

**Resultados esperados:**

| Comprobación | Esperado |
|---|---|
| `keyof ManejadoresDeEventos<EventosReportero>` | `"alInicioPrueba" \| "alFinPrueba" \| "alFinEjecucion"` |
| Tipo del manejador `alFinPrueba` | `((carga: { titulo: string; estado: "aprobada" \| "fallida"; duracionMs: number }) => void) \| undefined` |
| `emitir(manejadores, "finEjecucion", { total: 2 })` | Error de compilación `TS2741` (falta `fallidas`) |
| El registro de la ejecución simulada | `["inicio: ingreso", "fin: ingreso aprobada", "resumen: 1/1 aprobadas"]` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-7/ejercicio-6.ts
import assert from "node:assert/strict";
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";
import type { EventosReportero } from "./ejercicio-6-modelo.ts";

type ManejadoresDeEventos<Eventos> = {
  [K in keyof Eventos as `al${Capitalize<string & K>}`]?: (carga: Eventos[K]) => void;
};

type Pruebas = [
  Esperar<Igual<keyof ManejadoresDeEventos<EventosReportero>, "alInicioPrueba" | "alFinPrueba" | "alFinEjecucion">>,
  Esperar<
    Igual<
      ManejadoresDeEventos<EventosReportero>["alFinPrueba"],
      ((carga: { titulo: string; estado: "aprobada" | "fallida"; duracionMs: number }) => void) | undefined
    >
  >,
];

function emitir<Nombre extends keyof EventosReportero & string>(
  manejadores: ManejadoresDeEventos<EventosReportero>,
  nombreEvento: Nombre,
  carga: EventosReportero[Nombre],
): void {
  const nombreManejador: string = `al${nombreEvento.charAt(0).toUpperCase()}${nombreEvento.slice(1)}`;
  const manejador: unknown = (manejadores as { [nombre: string]: unknown })[nombreManejador];
  if (typeof manejador === "function") {
    manejador(carga);
  }
}

const registro: string[] = [];
const manejadores: ManejadoresDeEventos<EventosReportero> = {
  alInicioPrueba: (carga) => registro.push(`inicio: ${carga.titulo}`),
  alFinPrueba: (carga) => registro.push(`fin: ${carga.titulo} ${carga.estado}`),
  alFinEjecucion: (carga) => registro.push(`resumen: ${carga.total - carga.fallidas}/${carga.total} aprobadas`),
};

emitir(manejadores, "inicioPrueba", { titulo: "ingreso" });
emitir(manejadores, "finPrueba", { titulo: "ingreso", estado: "aprobada", duracionMs: 1200 });
emitir(manejadores, "finEjecucion", { total: 1, fallidas: 0 });
// @ts-expect-error: TS2741, a la carga de finEjecucion le falta "fallidas"
emitir(manejadores, "finEjecucion", { total: 2 });

assert.deepEqual(registro.slice(0, 3), ["inicio: ingreso", "fin: ingreso aprobada", "resumen: 1/1 aprobadas"]);
console.log(registro.slice(0, 3).join(" | "));
```

```bash
inicio: ingreso | fin: ingreso aprobada | resumen: 1/1 aprobadas
```

- Los parámetros de los manejadores (`(carga) => ...`) no necesitan anotación: TypeScript infiere cada uno a partir de `ManejadoresDeEventos<EventosReportero>` (**tipado contextual**, contextual typing).
- `Nombre extends keyof EventosReportero & string` une los dos argumentos: una vez que `nombreEvento` es `"finEjecucion"`, `carga` debe ser `EventosReportero["finEjecucion"]`.
- La llamada con `@ts-expect-error` igual se ejecuta y agrega una cuarta línea a `registro` (con `NaN`), por eso la aserción compara solo las tres primeras entradas.

</details>

#### Ejercicio 7: Parsear cadenas de endpoints

Los contratos de API suelen listarse como cadenas del tipo `"GET /api/v1/usuarios/:id"`. Escribe:

1. `type MetodoHttp = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"`.
2. `Endpoint`: un tipo de plantilla literal para `` `${MetodoHttp} /api/v1/${string}` ``.
3. `MetodoDe<E>` y `RutaDe<E>`, que extraen con `infer` el método y la ruta de una cadena de endpoint.
4. `EndpointsPorMetodo<Lista, M>`: dada una unión de endpoints, conserva solo los que tienen el método `M`.

**Resultados esperados:**

| Tipo | Resultado |
|---|---|
| `MetodoDe<"DELETE /api/v1/usuarios/:id">` | `"DELETE"` |
| `RutaDe<"GET /api/v1/pedidos">` | `"/api/v1/pedidos"` |
| `EndpointsPorMetodo<"GET /api/v1/a" \| "POST /api/v1/b" \| "GET /api/v1/c", "GET">` | `"GET /api/v1/a" \| "GET /api/v1/c"` |
| `const e: Endpoint = "FETCH /api/v1/usuarios"` | Error de compilación `TS2322` |
| `const e: Endpoint = "GET /api/v2/usuarios"` | Error de compilación `TS2322` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-7/ejercicio-7.ts
import assert from "node:assert/strict";
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

type MetodoHttp = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
type Endpoint = `${MetodoHttp} /api/v1/${string}`;

type MetodoDe<E extends Endpoint> = E extends `${infer M extends MetodoHttp} ${string}` ? M : never;
type RutaDe<E extends Endpoint> = E extends `${MetodoHttp} ${infer R}` ? R : never;

// Distributivo: cada endpoint de la unión se revisa por separado.
type EndpointsPorMetodo<Lista extends Endpoint, M extends MetodoHttp> = Lista extends `${M} ${string}` ? Lista : never;

type Pruebas = [
  Esperar<Igual<MetodoDe<"DELETE /api/v1/usuarios/:id">, "DELETE">>,
  Esperar<Igual<RutaDe<"GET /api/v1/pedidos">, "/api/v1/pedidos">>,
  Esperar<
    Igual<EndpointsPorMetodo<"GET /api/v1/a" | "POST /api/v1/b" | "GET /api/v1/c", "GET">, "GET /api/v1/a" | "GET /api/v1/c">
  >,
];

// @ts-expect-error: TS2322, FETCH no es un método HTTP de la unión
const metodoInvalido: Endpoint = "FETCH /api/v1/usuarios";
// @ts-expect-error: TS2322, la ruta debe empezar con /api/v1/
const versionInvalida: Endpoint = "GET /api/v2/usuarios";

// Contraparte de ejecución: separar una cadena de endpoint real.
function separarEndpoint<E extends Endpoint>(endpoint: E): { metodo: MetodoDe<E>; ruta: RutaDe<E> } {
  const indiceEspacio: number = endpoint.indexOf(" ");
  return {
    metodo: endpoint.slice(0, indiceEspacio) as MetodoDe<E>,
    ruta: endpoint.slice(indiceEspacio + 1) as RutaDe<E>,
  };
}

const partes = separarEndpoint("PATCH /api/v1/pedidos/:idPedido");
const metodo: "PATCH" = partes.metodo;
assert.deepEqual(partes, { metodo: "PATCH", ruta: "/api/v1/pedidos/:idPedido" });
console.log(`${metodo} -> ${partes.ruta}`);
```

```bash
PATCH -> /api/v1/pedidos/:idPedido
```

`infer M extends MetodoHttp` captura el método y, a la vez, exige que sea uno de los cinco métodos válidos.

</details>

#### Ejercicio 8: Tipos resueltos de un cliente de API

Un cliente de API es un objeto de funciones asíncronas. Las pruebas quieren el tipo de datos **resuelto** de cada método sin escribirlo a mano.

```ts
// src/modulo-7/ejercicio-8-cliente.ts
export const clienteApi = {
  async obtenerUsuario(id: string): Promise<{ id: string; nombre: string }> {
    return { id, nombre: "Ana" };
  },
  async listarPedidos(idUsuario: string, limite: number): Promise<{ idPedido: string; idUsuario: string }[]> {
    return Array.from({ length: limite }, (_valor: unknown, indice: number) => ({ idPedido: `A-${indice + 1}`, idUsuario }));
  },
  async eliminarUsuario(id: string): Promise<void> {
    console.log(`Eliminado ${id}`);
  },
  version: "1.4.0",
};
```

Escribe:

1. `NombresMetodosAsincronos<T>`: las claves de `T` cuyo valor es una función que devuelve una promesa.
2. `ResultadosApi<T>`: para cada método asíncrono, su tipo resuelto; las demás propiedades se quitan.
3. `ArgumentosApi<T>`: para cada método asíncrono, su tupla de parámetros.

**Resultados esperados:**

| Tipo | Resultado |
|---|---|
| `NombresMetodosAsincronos<typeof clienteApi>` | `"obtenerUsuario" \| "listarPedidos" \| "eliminarUsuario"` |
| `ResultadosApi<typeof clienteApi>["obtenerUsuario"]` | `{ id: string; nombre: string }` |
| `ResultadosApi<typeof clienteApi>["eliminarUsuario"]` | `void` |
| `ArgumentosApi<typeof clienteApi>["listarPedidos"]` | `[idUsuario: string, limite: number]` |
| `ResultadosApi<typeof clienteApi>["version"]` | Error de compilación `TS2339` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-7/ejercicio-8.ts
import assert from "node:assert/strict";
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";
import { clienteApi } from "./ejercicio-8-cliente.ts";

type CualquierFuncionAsincrona = (...args: never[]) => Promise<unknown>;

type NombresMetodosAsincronos<T> = { [K in keyof T]: T[K] extends CualquierFuncionAsincrona ? K : never }[keyof T];

type ResultadosApi<T> = {
  [K in NombresMetodosAsincronos<T>]: T[K] extends (...args: never[]) => Promise<infer Resultado> ? Resultado : never;
};

type ArgumentosApi<T> = {
  [K in NombresMetodosAsincronos<T>]: T[K] extends (...args: infer Argumentos) => Promise<unknown> ? Argumentos : never;
};

type Cliente = typeof clienteApi;

type Pruebas = [
  Esperar<Igual<NombresMetodosAsincronos<Cliente>, "obtenerUsuario" | "listarPedidos" | "eliminarUsuario">>,
  Esperar<Igual<ResultadosApi<Cliente>["obtenerUsuario"], { id: string; nombre: string }>>,
  Esperar<Igual<ResultadosApi<Cliente>["eliminarUsuario"], void>>,
  Esperar<Igual<ArgumentosApi<Cliente>["listarPedidos"], [idUsuario: string, limite: number]>>,
];

// @ts-expect-error: TS2339, version no es un método asíncrono
type SinVersion = ResultadosApi<Cliente>["version"];

// Uso en ejecución: una instantánea tipada de los datos con los que trabaja una prueba.
const usuario: ResultadosApi<Cliente>["obtenerUsuario"] = await clienteApi.obtenerUsuario("u-7");
const pedidos: ResultadosApi<Cliente>["listarPedidos"] = await clienteApi.listarPedidos(usuario.id, 2);

assert.equal(pedidos.length, 2);
console.log(`${usuario.nombre} tiene los pedidos ${pedidos.map((pedido) => pedido.idPedido).join(", ")}`);
```

```bash
Ana tiene los pedidos A-1, A-2
```

`NombresMetodosAsincronos` usa un truco común de dos pasos: primero mapea cada clave **a sí misma o a `never`**, y luego lee todos los valores con `[keyof T]`. Como `never` desaparece de una unión, solo quedan las claves que coinciden.

</details>

#### Ejercicio 9: Detectores y un `Omit` estricto

Escribe cuatro utilitarios a nivel de tipos y demuéstralos con pruebas de tipos:

1. `EsNever<T>`: `true` solo para `never`.
2. `EsUnion<T>`: `true` si `T` es una unión de dos o más miembros. `boolean` cuenta como unión (`true | false`).
3. `EsAny<T>`: `true` solo para `any`.
4. `OmitEstricto<T, K extends keyof T>`: como `Omit`, pero rechaza las claves que no existen en `T`.

**Resultados esperados:**

| Tipo | Resultado |
|---|---|
| `EsNever<never>` / `EsNever<undefined>` | `true` / `false` |
| `EsUnion<"a" \| "b">` / `EsUnion<string>` / `EsUnion<boolean>` / `EsUnion<never>` | `true` / `false` / `true` / `false` |
| `EsAny<any>` / `EsAny<unknown>` / `EsAny<string>` | `true` / `false` / `false` |
| `Omit<Usuario, "coreo">` | Compila (el error de escritura no se detecta) |
| `OmitEstricto<Usuario, "coreo">` | Error de compilación `TS2344` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-7/ejercicio-9.ts
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";

type EsNever<T> = [T] extends [never] ? true : false;

// Distribuir sobre T y comparar cada miembro con la unión completa (C, que no se distribuye).
// Para un solo tipo, el miembro es igual al todo: false. Para una unión, nunca lo es: true.
type EsUnion<T, C = T> = EsNever<T> extends true ? false : T extends unknown ? ([C] extends [T] ? false : true) : never;

// 0 extends (1 & T) solo es posible cuando T es any: any absorbe la intersección.
type EsAny<T> = 0 extends 1 & T ? true : false;

type OmitEstricto<T, K extends keyof T> = Omit<T, K>;

type Usuario = { id: string; correo: string; nombre: string };

type Pruebas = [
  Esperar<Igual<EsNever<never>, true>>,
  Esperar<Igual<EsNever<undefined>, false>>,
  Esperar<Igual<EsUnion<"a" | "b">, true>>,
  Esperar<Igual<EsUnion<string>, false>>,
  Esperar<Igual<EsUnion<boolean>, true>>,
  Esperar<Igual<EsUnion<never>, false>>,
  Esperar<Igual<EsAny<any>, true>>,
  Esperar<Igual<EsAny<unknown>, false>>,
  Esperar<Igual<EsAny<string>, false>>,
  Esperar<Igual<Omit<Usuario, "coreo">, Usuario>>, // La versión integrada no omite nada, en silencio.
  Esperar<Igual<OmitEstricto<Usuario, "correo">, { id: string; nombre: string }>>,
];

// @ts-expect-error: TS2344, "coreo" no es una clave de Usuario
type Detectado = OmitEstricto<Usuario, "coreo">;

console.log("Detectores y OmitEstricto verificados");
```

```bash
Detectores y OmitEstricto verificados
```

Cómo funciona `EsAny`: `1 & T` normalmente es `1` o `never`, y `0` no es asignable a ninguno de los dos. Solo `any` convierte la intersección en `any`, al que `0` sí es asignable.

</details>

#### Ejercicio 10: Un registro tipado de test IDs

Los test IDs de la aplicación viven en un arreglo:

```ts
// src/modulo-7/ejercicio-10-ids.ts
export const IDS_DE_PRUEBA = ["boton-ingresar", "campo-correo", "campo-clave", "total-resumen-pedido"] as const;
```

Construye un registro que convierta cada ID en una propiedad en camelCase cuyo valor sea su selector:

1. `KebabACamel<S>`: `"total-resumen-pedido"` → `"totalResumenPedido"` (recursivo, con `infer` y `Capitalize`).
2. `SelectorTestId<Id>`: `` `[data-testid="${Id}"]` ``.
3. `Registro<Ids>`: para cada ID del arreglo readonly, una propiedad `KebabACamel<Id>` cuyo tipo es `SelectorTestId<Id>`.
4. `crearRegistro(ids)`: la implementación de ejecución.

**Resultados esperados:**

| Tipo o código | Resultado |
|---|---|
| `KebabACamel<"total-resumen-pedido">` | `"totalResumenPedido"` |
| `KebabACamel<"ingreso">` | `"ingreso"` |
| `Registro<typeof IDS_DE_PRUEBA>["campoCorreo"]` | `'[data-testid="campo-correo"]'` |
| `registro.botonIngresar` | `'[data-testid="boton-ingresar"]'` |
| `registro.botonRegistro` | Error de compilación `TS2339` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-7/ejercicio-10.ts
import assert from "node:assert/strict";
import type { Igual, Esperar } from "./aserciones-de-tipos.ts";
import { IDS_DE_PRUEBA } from "./ejercicio-10-ids.ts";

type KebabACamel<S extends string> = S extends `${infer Cabeza}-${infer Cola}`
  ? `${Cabeza}${Capitalize<KebabACamel<Cola>>}`
  : S;

type SelectorTestId<Id extends string> = `[data-testid="${Id}"]`;

type Registro<Ids extends readonly string[]> = {
  [Id in Ids[number] as KebabACamel<Id>]: SelectorTestId<Id>;
};

type Pruebas = [
  Esperar<Igual<KebabACamel<"total-resumen-pedido">, "totalResumenPedido">>,
  Esperar<Igual<KebabACamel<"ingreso">, "ingreso">>,
  Esperar<Igual<Registro<typeof IDS_DE_PRUEBA>["campoCorreo"], '[data-testid="campo-correo"]'>>,
];

function kebabACamel(texto: string): string {
  return texto.replace(/-(\w)/g, (_coincidencia: string, letra: string): string => letra.toUpperCase());
}

function crearRegistro<const Ids extends readonly string[]>(ids: Ids): Registro<Ids> {
  const registro: { [nombre: string]: string } = {};
  for (const id of ids) {
    registro[kebabACamel(id)] = `[data-testid="${id}"]`;
  }
  return registro as Registro<Ids>;
}

const registro = crearRegistro(IDS_DE_PRUEBA);
const selectorIngreso: '[data-testid="boton-ingresar"]' = registro.botonIngresar;

assert.equal(selectorIngreso, '[data-testid="boton-ingresar"]');
assert.equal(registro.totalResumenPedido, '[data-testid="total-resumen-pedido"]');
// @ts-expect-error: TS2339, boton-registro no está en IDS_DE_PRUEBA
assert.equal(registro.botonRegistro, undefined);

console.log(Object.keys(registro).join(", "));
```

```bash
botonIngresar, campoCorreo, campoClave, totalResumenPedido
```

- El tipo mapeado itera sobre `Ids[number]`, la unión de los elementos del arreglo, y renombra cada uno con `as KebabACamel<Id>`. A diferencia de `keyof T`, iterar sobre una unión de valores permite que `SelectorTestId<Id>` siga usando el ID **original**.
- `<const Ids extends ...>` es un **parámetro de tipo const** (const type parameter): hace que TypeScript infiera el argumento como si tuviera `as const`, conservando los IDs literales aunque quien llama pase directamente un arreglo literal.
- En una prueba de Playwright, `page.locator(registro.botonIngresar)` ahora tiene autocompletado para cada test ID, y un ID eliminado rompe la compilación en lugar de producir un timeout de "localizador no encontrado".

</details>

---

## Módulo 8: Arquitectura, compilador y técnicas de nivel experto

Los módulos anteriores te enseñaron a escribir TypeScript correcto. Este módulo te enseña a diseñar **sistemas** en TypeScript: frameworks que usa un equipo completo, configuraciones que detectan bugs antes de la revisión de código y definiciones de tipos que siguen siendo rápidas a medida que crece el código. Estos son los temas que separan a quien escribe pruebas de quien construye la plataforma de pruebas.

> **Cómo ejecutar los ejemplos de este módulo:** La mayoría de los ejemplos van en `src/modulo-8/` y usan el `tsconfig.json` del Módulo 0. Algunas secciones necesitan una configuración distinta; esos ejemplos viven en sus propias carpetas (`laboratorio-estricto/`, `laboratorio-referencias/`, `laboratorio-legado/`), y la sección muestra la configuración exacta que debes crear. Ejecuta los archivos con `npx tsx <ruta>`.

> **Versiones verificadas:** Cada ejemplo y cada mensaje del compilador de este módulo se probó con TypeScript 7.0.2, tsx 4.23.15 y Node.js 26.13.1 (noviembre de 2026). Los mensajes de `tsc` aparecen en español porque se generaron con `npx tsc --locale es`: agrega `--locale es` a cualquier comando `tsc` para verlos así en tu terminal. Los mensajes de error de Node.js en tiempo de ejecución solo existen en inglés.

### 8.1 Varianza de tipos

#### Qué es la varianza

**Concepto.** Ya sabes que un tipo más específico se puede usar donde se espera uno más general: un `EventoFallo` (un evento de prueba que además tiene un error) se puede usar donde se espera cualquier `EventoPrueba`. Esa relación se llama **subtipado** (subtyping): `EventoFallo` es un **subtipo** de `EventoPrueba`.

La **varianza** (variance) responde la siguiente pregunta: si `EventoFallo` es un subtipo de `EventoPrueba`, ¿qué relación hay entre los **tipos construidos a partir de ellos**? ¿Una función que **devuelve** un `EventoFallo` es un subtipo de una función que devuelve un `EventoPrueba`? ¿Una función que **recibe** un `EventoFallo` es un subtipo de una que recibe un `EventoPrueba`?

La respuesta depende de lo que el contenedor **hace** con su tipo. Piensa en dos cajas:

- Una caja **productora** solo te entrega cosas. Una caja que entrega eventos específicos puede reemplazar a una que entrega eventos generales: lo que sale sigue siendo un evento.
- Una caja **consumidora** solo recibe cosas. Una caja que acepta **cualquier** evento puede reemplazar a una que acepta solo eventos de fallo, pero no al revés: una caja que solo sabe manejar fallos se rompería al recibir un evento simple.

| Varianza | Relación entre los contenedores | Dónde aparece |
|---|---|---|
| **Covarianza** (covariance) | Sigue la dirección del subtipo | Salidas: tipos de retorno, propiedades de solo lectura |
| **Contravarianza** (contravariance) | Invierte la dirección del subtipo | Entradas: parámetros de funciones |
| **Invarianza** (invariance) | Ninguna relación en ninguna dirección | Tipos que se leen y se escriben |
| **Bivarianza** (bivariance) | Se permite en ambas direcciones (inseguro) | Parámetros de métodos declarados con sintaxis de método |

**Bajo el capó.** El verificador decide la asignabilidad comparando estructuras. Para comparar `Caja<EventoFallo>` con `Caja<EventoPrueba>`, puede expandir ambos tipos por completo y comparar cada miembro, lo cual es lento, o **medir la varianza** del parámetro de tipo de `Caja` una sola vez, guardarla en caché y, a partir de ahí, comparar solo `EventoFallo` con `EventoPrueba`. TypeScript mide la varianza automáticamente al verificar `Caja` con dos tipos marcadores; verás esos marcadores (`sub-T`, `super-T`) en un mensaje de error más adelante.

#### Covarianza y contravarianza en la práctica

```ts
// src/modulo-8/varianza-basica.ts
type EventoPrueba = { nombrePrueba: string };
type EventoFallo = { nombrePrueba: string; error: string };

const ultimoFallo: EventoFallo = { nombrePrueba: "pago", error: "tiempo agotado" };

// COVARIANZA (salidas): una función que devuelve un EventoFallo puede ocupar el lugar
// de una función que devuelve cualquier EventoPrueba. Lo que devuelve sigue siendo un EventoPrueba.
const obtenerUltimoFallo: () => EventoFallo = () => ultimoFallo;
const obtenerUltimoEvento: () => EventoPrueba = obtenerUltimoFallo;
console.log(`Salida covariante: ${obtenerUltimoEvento().nombrePrueba}`);

// CONTRAVARIANZA (entradas): una función que acepta CUALQUIER EventoPrueba puede ocupar el lugar
// de una función que solo necesita aceptar EventoFallo.
const registrarCualquierEvento: (evento: EventoPrueba) => void = (evento) => {
  console.log(`Entrada contravariante: ${evento.nombrePrueba}`);
};
const alFallar: (evento: EventoFallo) => void = registrarCualquierEvento;
alFallar(ultimoFallo);

// La dirección opuesta es insegura, y con strictFunctionTypes TypeScript la rechaza.
const imprimirError: (evento: EventoFallo) => void = (evento) => {
  console.log(evento.error.toUpperCase());
};
// @ts-expect-error: TS2322, imprimirError recibiría eventos que no tienen "error"
const alOcurrirEvento: (evento: EventoPrueba) => void = imprimirError;
```

```bash
Salida covariante: pago
Entrada contravariante: pago
```

Sin el comentario `@ts-expect-error`, `npx tsc` reporta:

```bash
error TS2322: El tipo '(evento: EventoFallo) => void' no se puede asignar al tipo '(evento: EventoPrueba) => void'.
  Los tipos de parámetros 'evento' y 'evento' no son compatibles.
    La propiedad "error" falta en el tipo "EventoPrueba", pero es obligatoria en el tipo "EventoFallo".
```

Si TypeScript lo permitiera, llamar a `alOcurrirEvento({ nombrePrueba: "login" })` ejecutaría `undefined.toUpperCase()` y fallaría. Esta verificación la activa `strictFunctionTypes`, que forma parte de `strict: true`.

#### Bivarianza: el hueco de la sintaxis de método

`strictFunctionTypes` se aplica a los **tipos de función** y a las propiedades escritas como `nombre: (parametro) => resultado`. **No** se aplica a la **sintaxis de método**, `nombre(parametro): resultado`. Los parámetros de métodos se verifican de forma **bivariante**: TypeScript acepta la asignación en ambas direcciones. Es un compromiso deliberado de los primeros días de TypeScript, que se mantiene por compatibilidad con patrones comunes de JavaScript, y es inseguro:

```ts
// src/modulo-8/varianza-bivarianza.ts
type EventoPrueba = { nombrePrueba: string };
type EventoFallo = { nombrePrueba: string; error: string };

// Sintaxis de método: el parámetro se verifica de forma bivariante.
type Reportero = {
  alEvento(evento: EventoPrueba): void;
};

// TypeScript lo acepta, aunque este manejador necesita "error".
const reporteroFallos: Reportero = {
  alEvento(evento: EventoFallo): void {
    console.log(evento.error.toUpperCase());
  },
};

try {
  reporteroFallos.alEvento({ nombrePrueba: "login" });
} catch (error) {
  if (error instanceof Error) {
    console.log(`${error.name}: ${error.message}`);
  }
}

// Sintaxis de propiedad: el parámetro se verifica de forma contravariante, así que el bug se detecta.
type ReporteroSeguro = {
  alEvento: (evento: EventoPrueba) => void;
};

const reporteroSeguro: ReporteroSeguro = {
  // @ts-expect-error: TS2322, el manejador necesita un EventoFallo pero recibe cualquier EventoPrueba
  alEvento(evento: EventoFallo): void {
    console.log(evento.error.toUpperCase());
  },
};
console.log(typeof reporteroSeguro.alEvento);
```

```bash
TypeError: Cannot read properties of undefined (reading 'toUpperCase')
function
```

> **Regla profesional:** cuando diseñes una interfaz cuyos miembros son **callbacks** (manejadores de eventos, hooks, reporteros), decláralos con sintaxis de propiedad, `alEvento: (evento: EventoPrueba) => void`. Así obtienes gratis la verificación estricta y contravariante.

#### Los arreglos mutables son covariantes, y eso no es seguro

Los arreglos se leen **y** se escriben, así que la varianza segura sería la invarianza. TypeScript los hace covariantes de todos modos, porque prohibir `EventoFallo[]` donde se espera `EventoPrueba[]` rechazaría una enorme cantidad de código correcto. El costo es un hueco en el sistema de tipos:

```ts
// src/modulo-8/varianza-arreglos.ts
type EventoPrueba = { nombrePrueba: string };
type EventoFallo = { nombrePrueba: string; error: string };

const fallos: EventoFallo[] = [{ nombrePrueba: "pago", error: "tiempo agotado" }];

// Permitido: los arreglos son covariantes.
const eventos: EventoPrueba[] = fallos;

// Permitido: un EventoPrueba simple es un EventoPrueba válido...
eventos.push({ nombrePrueba: "login" });

// ...pero "fallos" y "eventos" son el MISMO arreglo, y ahora contiene un evento sin "error".
for (const fallo of fallos) {
  try {
    console.log(fallo.error.toUpperCase());
  } catch (error) {
    if (error instanceof Error) {
      console.log(`${error.name}: ${error.message}`);
    }
  }
}

// La solución: cuando una función solo lee, acepta un ReadonlyArray. Ese sí es covariante y seguro.
function contarEventos(lista: readonly EventoPrueba[]): number {
  // lista.push(...) sería un error de compilación aquí.
  return lista.length;
}
console.log(contarEventos(fallos));
```

```bash
TIEMPO AGOTADO
TypeError: Cannot read properties of undefined (reading 'toUpperCase')
2
```

#### Invarianza y anotaciones explícitas de varianza

Un tipo que **produce** y **consume** `T` a la vez es invariante: no puedes sustituirlo en ninguna dirección.

Desde TypeScript 4.7, puedes **declarar** la varianza de un parámetro de tipo con `out` (covariante), `in` (contravariante) o `in out` (invariante). Las anotaciones tienen dos efectos:

1. **Documentación y cumplimiento:** si la varianza declarada contradice cómo usa el tipo a `T`, TypeScript reporta un error.
2. **Velocidad:** el verificador usa la varianza declarada en lugar de medirla, lo cual importa en tipos genéricos muy grandes.

```ts
// src/modulo-8/varianza-anotaciones.ts
type EventoPrueba = { nombrePrueba: string };
type EventoFallo = { nombrePrueba: string; error: string };

// "out": T solo aparece en posiciones de salida.
interface FuenteEventos<out T> {
  siguiente: () => T;
}

// "in": T solo aparece en posiciones de entrada.
interface DestinoEventos<in T> {
  enviar: (evento: T) => void;
}

// "in out": T se lee y se escribe.
interface CanalEventos<in out T> {
  siguiente: () => T;
  enviar: (evento: T) => void;
}

const fuenteFallos: FuenteEventos<EventoFallo> = {
  siguiente: () => ({ nombrePrueba: "pago", error: "tiempo agotado" }),
};
const fuenteEventos: FuenteEventos<EventoPrueba> = fuenteFallos; // OK: covariante

const destinoEventos: DestinoEventos<EventoPrueba> = {
  enviar: (evento) => console.log(`destino: ${evento.nombrePrueba}`),
};
const destinoFallos: DestinoEventos<EventoFallo> = destinoEventos; // OK: contravariante

const canalFallos: CanalEventos<EventoFallo> = {
  siguiente: () => ({ nombrePrueba: "pago", error: "tiempo agotado" }),
  enviar: (evento) => console.log(evento.error),
};
// @ts-expect-error: TS2322, un canal invariante no se puede ampliar
const canalEventos: CanalEventos<EventoPrueba> = canalFallos;

console.log(fuenteEventos.siguiente().nombrePrueba);
destinoFallos.enviar({ nombrePrueba: "login", error: "contraseña incorrecta" });
console.log(typeof canalEventos);
```

```bash
pago
destino: login
object
```

Una anotación incorrecta se detecta donde se declara el tipo:

```ts
// src/modulo-8/varianza-anotacion-incorrecta.ts
// @ts-expect-error: TS2636, T se usa como entrada, así que no se puede declarar "out"
interface FuenteRota<out T> {
  enviar: (evento: T) => void;
}

const destino: FuenteRota<string> = { enviar: (evento) => console.log(evento) };
destino.enviar("las anotaciones se verifican");
```

```bash
las anotaciones se verifican
```

```bash
error TS2636: El tipo “FuenteRota<sub-T>” no se puede asignar al tipo “FuenteRota<super-T>”, tal y como implica la anotación de desviación.
  Los tipos de propiedad 'enviar' no son compatibles.
    El tipo '(evento: sub-T) => void' no se puede asignar al tipo '(evento: super-T) => void'.
      Los tipos de parámetros 'evento' y 'evento' no son compatibles.
        El tipo 'super-T' no se puede asignar al tipo 'sub-T'.
```

`sub-T` y `super-T` son los dos tipos marcadores que usa el verificador para medir la varianza. (La traducción oficial de TypeScript llama "anotación de desviación" a lo que este módulo llama anotación de varianza.)

> **Nota:** Si escribes `enviar(evento: T): void` con sintaxis de **método**, la anotación `out` **no** se reporta como incorrecta, porque los parámetros de métodos son bivariantes. Usa sintaxis de propiedad en los tipos que llevan anotaciones de varianza.

> **Caso de uso para SDET:** Los frameworks de pruebas están llenos de productores y consumidores: los fixtures producen valores, los hooks y los reporteros consumen eventos, y `page.on("response", manejador)` registra un consumidor. Cuando construyes un sistema de hooks compartido o un reportero personalizado, la varianza decide si un compañero puede registrar un manejador que falla en silencio con eventos que no entiende. Los callbacks con sintaxis de propiedad y los arreglos `readonly` convierten esos errores en errores de compilación.

---

### 8.2 Tipado estructural vs. nominal

#### Cómo escapa TypeScript del tipado nominal

**Concepto.** En lenguajes como Java o C#, los tipos son **nominales**: dos tipos son compatibles solo si tienen el mismo **nombre**, o si uno extiende explícitamente al otro. TypeScript es **estructural**: dos tipos son compatibles si tienen la misma **forma**, sin importar sus nombres. A esto se le suele llamar **duck typing**: "si camina como pato y grazna como pato, es un pato".

**Bajo el capó.** Los tipos se borran en tiempo de ejecución (Módulo 0), y los objetos de JavaScript no guardan ningún registro del tipo de TypeScript que los creó. Un sistema estructural es la opción natural: el verificador solo puede razonar sobre las formas que existen de verdad.

El tipado estructural suele ser cómodo, pero tiene un punto ciego importante: dos valores con la misma **representación** pero distinto **significado** son intercambiables.

```ts
// src/modulo-8/problema-estructural.ts
type IdUsuario = string;
type IdPedido = string;

function cancelarPedido(idPedido: IdPedido): string {
  return `Pedido ${idPedido} cancelado`;
}

const idUsuario: IdUsuario = "usu_42";

// Compila: IdUsuario e IdPedido son, ambos, simplemente "string".
console.log(cancelarPedido(idUsuario));
```

```bash
Pedido usu_42 cancelado
```

La prueba pasó un ID de usuario donde se esperaba un ID de pedido, y el compilador no pudo ayudar: un alias de tipo es solo otro nombre para la misma estructura.

#### Tipos con marca

**Concepto.** Un **tipo con marca** (branded type; también se le llama tipo **opaco** o **nominal**) agrega a un tipo una propiedad invisible, que solo existe en tiempo de compilación, para que valores con la misma representación se vuelvan incompatibles. El requerimiento de este curso usa los nombres en inglés `UserId` y `OrderId`; aquí los llamamos `IdUsuario` e `IdPedido`.

```ts
// src/modulo-8/ids-con-marca.ts
// Un símbolo que solo existe en tiempo de compilación: "declare" no genera JavaScript.
declare const marca: unique symbol;

// Marca<T, Nombre> es T más una propiedad invisible que ningún valor real puede crear por accidente.
type Marca<T, Nombre extends string> = T & { readonly [marca]: Nombre };

type IdUsuario = Marca<string, "IdUsuario">;
type IdPedido = Marca<string, "IdPedido">;

// Constructores inteligentes: el ÚNICO lugar donde un string crudo se convierte en un ID con marca.
function aIdUsuario(crudo: string): IdUsuario {
  if (!/^usu_\d+$/.test(crudo)) {
    throw new Error(`ID de usuario inválido: ${crudo}`);
  }
  return crudo as IdUsuario;
}

function aIdPedido(crudo: string): IdPedido {
  if (!/^ped_\d+$/.test(crudo)) {
    throw new Error(`ID de pedido inválido: ${crudo}`);
  }
  return crudo as IdPedido;
}

function cancelarPedido(idPedido: IdPedido): string {
  return `Pedido ${idPedido} cancelado`;
}

const idUsuario: IdUsuario = aIdUsuario("usu_42");
const idPedido: IdPedido = aIdPedido("ped_1001");

console.log(cancelarPedido(idPedido));

// @ts-expect-error: TS2345, un IdUsuario no es un IdPedido
console.log(cancelarPedido(idUsuario));

// @ts-expect-error: TS2345, un string simple no tiene marca
console.log(cancelarPedido("ped_1001"));

// En tiempo de ejecución, un valor con marca es un string completamente normal.
console.log(typeof idPedido, idPedido.toUpperCase());
```

```bash
Pedido ped_1001 cancelado
Pedido usu_42 cancelado
Pedido ped_1001 cancelado
string PED_1001
```

(Las dos líneas marcadas con `@ts-expect-error` se ejecutan de todos modos, por eso imprimen algo. En código real, nunca compilarían.)

Sin los comentarios, `npx tsc` reporta:

```bash
error TS2345: No se puede asignar un argumento de tipo "IdUsuario" al parámetro de tipo "IdPedido".
  El tipo 'IdUsuario' no se puede asignar al tipo '{ readonly [marca]: "IdPedido"; }'.
    Los tipos de propiedad '[marca]' no son compatibles.
      El tipo '"IdUsuario"' no se puede asignar al tipo '"IdPedido"'.
error TS2345: No se puede asignar un argumento de tipo "string" al parámetro de tipo "IdPedido".
  El tipo 'string' no se puede asignar al tipo '{ readonly [marca]: "IdPedido"; }'.
```

**Bajo el capó.**

- `unique symbol` es un tipo que representa **un símbolo específico**. Ningún otro símbolo, ni ninguna clave de tipo string, puede coincidir con él, así que ningún objeto común puede tener la propiedad `[marca]` por accidente.
- `declare const marca` le dice a TypeScript que el símbolo existe sin crearlo: la marca cuesta **cero bytes** en tiempo de ejecución.
- `crudo as IdUsuario` es una **aserción de tipo** (type assertion): "confía en mí, este valor tiene este tipo". Es el único paso inseguro, y por eso se esconde dentro de un constructor inteligente que primero valida el valor.

#### Dinero con marca: cómo evitar mezclar monedas

```ts
// src/modulo-8/dinero-con-marca.ts
declare const moneda: unique symbol;

// Un monto en centavos, marcado con su código de moneda.
type Dinero<Moneda extends string> = number & { readonly [moneda]: Moneda };

function usd(centavos: number): Dinero<"USD"> {
  if (!Number.isInteger(centavos)) throw new Error("Los montos se guardan en centavos enteros");
  return centavos as Dinero<"USD">;
}

function eur(centavos: number): Dinero<"EUR"> {
  if (!Number.isInteger(centavos)) throw new Error("Los montos se guardan en centavos enteros");
  return centavos as Dinero<"EUR">;
}

// Una versión genérica ingenua: C se infiere de AMBOS argumentos.
function sumarDineroIngenuo<C extends string>(a: Dinero<C>, b: Dinero<C>): Dinero<C> {
  return (a + b) as Dinero<C>;
}

// NoInfer: C se infiere SOLO del primer argumento; el segundo debe coincidir con él.
function sumarDinero<C extends string>(a: Dinero<C>, b: Dinero<NoInfer<C>>): Dinero<C> {
  return (a + b) as Dinero<C>;
}

const subtotal: Dinero<"USD"> = usd(5999);
const envio: Dinero<"USD"> = usd(499);
console.log(sumarDinero(subtotal, envio));

// ¡Aceptado! TypeScript infiere C = "USD" | "EUR", y ambos montos encajan en esa unión.
console.log(sumarDineroIngenuo(subtotal, eur(1000)));

// @ts-expect-error: TS2345, USD y EUR no se pueden sumar
console.log(sumarDinero(subtotal, eur(1000)));
```

```bash
6498
6999
6999
```

La versión ingenua muestra una trampa sutil: cuando un parámetro de tipo aparece en varios argumentos, TypeScript busca un tipo que encaje con **todos**, y una unión (`"USD" | "EUR"`) siempre encaja. `NoInfer<C>` (TypeScript 5.4+) le dice al verificador "no uses esta posición para inferir `C`", así que el segundo argumento debe coincidir con la moneda del primero:

```bash
error TS2345: No se puede asignar un argumento de tipo "Dinero<"EUR">" al parámetro de tipo "Dinero<"USD">".
  El tipo 'Dinero<"EUR">' no se puede asignar al tipo '{ readonly [moneda]: "USD"; }'.
    Los tipos de propiedad '[moneda]' no son compatibles.
      El tipo '"EUR"' no se puede asignar al tipo '"USD"'.
```

> **Caso de uso para SDET:** Las pruebas de integración manejan muchos IDs con la misma representación: IDs de usuario, de pedido, de tenant, tokens de sesión. Un helper que recibe el ID equivocado igual envía una solicitud que parece válida, y la prueba falla con un `404` confuso, lejos del error real. En pruebas financieras, sumar un monto en dólares con uno en euros produce un total plausible que simplemente está mal. Los tipos con marca convierten ambos errores en errores de compilación, y sus constructores inteligentes validan los datos justo donde entran a la prueba.

---

### 8.3 Un `tsconfig.json` de nivel producción

El Módulo 0 construyó una configuración para aprender. Un framework compartido, que usan muchas personas durante años, merece opciones más estrictas. Crea una carpeta aparte, `laboratorio-estricto/`, con esta configuración:

```json
{
  "compilerOptions": {
    "target": "ES2023",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "types": ["node"],
    "noEmit": true,
    "allowImportingTsExtensions": true,
    "skipLibCheck": true,

    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true,
    "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true
  },
  "include": ["src"]
}
```

Guárdala como `laboratorio-estricto/tsconfig.json` y ejecuta las verificaciones desde esa carpeta con `npx tsc`.

#### `noUncheckedIndexedAccess`

**El problema.** El Módulo 2 advirtió que `conteos[caracter]` tiene tipo `number` aunque la clave no exista y el valor real sea `undefined`. Lo mismo pasa con los arreglos: `navegadores[5]` tiene tipo `string`, aunque el arreglo tenga un solo elemento.

**La opción.** Agrega `undefined` al tipo de cada **acceso por índice** (`arreglo[i]`, `objeto[clave]` con una firma de índice), así que debes manejar el caso en que falta el valor.

```ts
// laboratorio-estricto/src/indice-sin-verificar.ts
const navegadores: string[] = ["chromium"];

// @ts-expect-error: TS2322, navegadores[0] ahora es "string | undefined"
const primero: string = navegadores[0];

// La solución: manejar explícitamente el caso en que falta el valor.
const primerNavegador: string = navegadores[0] ?? "chromium";

const conteos: { [clave: string]: number } = {};
// @ts-expect-error: TS2532, conteos["a"] posiblemente es undefined
conteos["a"] = conteos["a"] + 1;

// La solución del Módulo 2 ya lo manejaba:
conteos["b"] = (conteos["b"] ?? 0) + 1;

console.log(primero, primerNavegador, conteos);
```

```bash
chromium chromium { a: NaN, b: 1 }
```

La línea sin protección produjo `NaN`, porque `undefined + 1` es `NaN`: exactamente el bug silencioso que esta opción evita. Los errores reales:

```bash
error TS2322: El tipo 'string | undefined' no se puede asignar al tipo 'string'.
  El tipo 'undefined' no se puede asignar al tipo 'string'.
error TS2532: El objeto es posiblemente "undefined".
```

> **Nota:** Los ciclos `for...of` y los métodos de arreglos como `map` no se ven afectados: dentro de ellos, cada elemento existe de verdad, así que su tipo sigue siendo `string`.

#### `exactOptionalPropertyTypes`

**El problema.** Una propiedad opcional, `tiempoLimite?: number`, puede significar dos cosas distintas: "la propiedad está **ausente**" o "la propiedad está **presente** con el valor `undefined`". Por defecto, TypeScript las trata como lo mismo. Muchas bibliotecas no: `{ tiempoLimite: undefined }` puede sobrescribir un valor predeterminado con `undefined`, mientras que un `tiempoLimite` ausente conserva el valor predeterminado.

**La opción.** Hace que `?` signifique solamente "puede estar ausente". Para permitir un `undefined` explícito, debes escribirlo en el tipo.

```ts
// laboratorio-estricto/src/opcionales-exactos.ts
type OpcionesSolicitud = {
  tiempoLimite?: number;
  reintentos?: number | undefined; // Permite undefined de forma explícita.
};

const predeterminados: Required<OpcionesSolicitud> = { tiempoLimite: 30_000, reintentos: 2 };

function conPredeterminados(opciones: OpcionesSolicitud): OpcionesSolicitud {
  // Spread de objetos: las propiedades posteriores sobrescriben a las anteriores, incluso con undefined.
  return { ...predeterminados, ...opciones };
}

// @ts-expect-error: TS2379, no se permite un undefined explícito en "tiempoLimite"
const rota: OpcionesSolicitud = conPredeterminados({ tiempoLimite: undefined });

const correcta: OpcionesSolicitud = conPredeterminados({ reintentos: undefined });

console.log(rota, correcta);
```

```bash
{ tiempoLimite: undefined, reintentos: 2 } { tiempoLimite: 30000, reintentos: undefined }
```

La salida muestra el bug real: `{ tiempoLimite: undefined }` **borró** el tiempo límite predeterminado. Con la opción activada, TypeScript rechaza esa llamada:

```bash
error TS2379: El argumento de tipo '{ tiempoLimite: undefined; }' no se puede asignar al parámetro de tipo 'OpcionesSolicitud' con 'exactOptionalPropertyTypes: true'. Considere la posibilidad de agregar "undefined" a los tipos de propiedades del destino.
  Los tipos de propiedad 'tiempoLimite' no son compatibles.
    El tipo 'undefined' no se puede asignar al tipo 'number'.
```

(Cuando el valor se asigna a una variable en lugar de pasarse como argumento, la misma verificación reporta `TS2375`, con "El tipo" en lugar de "El argumento de tipo".)

`Required<OpcionesSolicitud>` es el tipo utilitario del Módulo 7: todas las propiedades se vuelven obligatorias.

#### `noImplicitOverride`

**El problema.** En una jerarquía de clases, como una `PaginaBase` y sus page objects, una subclase puede redefinir un método de su clase padre. Si alguien después renombra el método del padre, el método de la subclase deja de sobrescribir algo en silencio, y el comportamiento del framework cambia sin un solo error.

**La opción.** Todo método que sobrescribe un método del padre debe marcarse con la palabra clave `override`. Así TypeScript verifica que el método del padre realmente exista.

```ts
// laboratorio-estricto/src/override-implicito.ts
class PaginaBase {
  abrir(): string {
    return "PaginaBase.abrir";
  }
}

class PaginaInicioSesion extends PaginaBase {
  // @ts-expect-error: TS4114, sobrescribe sin la palabra clave "override"
  abrir(): string {
    return "PaginaInicioSesion.abrir";
  }
}

class PaginaPago extends PaginaBase {
  override abrir(): string {
    return "PaginaPago.abrir";
  }
}

console.log(new PaginaInicioSesion().abrir(), new PaginaPago().abrir());
```

```bash
PaginaInicioSesion.abrir PaginaPago.abrir
```

```bash
error TS4114: Este miembro debe tener un modificador "override" porque reemplaza a un miembro en la clase base "PaginaBase".
```

Si `PaginaBase.abrir` se renombrara a `navegar`, `override abrir()` se convertiría de inmediato en un error (`TS4113: Este miembro no puede tener un modificador "override" porque no está declarado en la clase base "PaginaBase".`).

#### `verbatimModuleSyntax` y `erasableSyntaxOnly`

Estas dos opciones existen por la misma razón: las herramientas que ejecutan TypeScript **sin el verificador de tipos**, como el type stripping de Node.js, tsx y otros compiladores rápidos, procesan un archivo a la vez y solo eliminan tipos. No pueden saber si un nombre importado es un tipo o un valor.

**Una falla real.** Con la configuración del Módulo 0 (`src/`), este código pasa `npx tsc` y se ejecuta con tsx, pero falla con Node.js nativo:

```ts
// src/modulo-8/solo-tipos.ts
export type UsuarioPrueba = { correo: string };
export const CONTRASENA_PREDETERMINADA: string = "Secreto123!";
```

```ts
// src/modulo-8/importar-valor-y-tipo.ts
// UsuarioPrueba es un tipo, importado exactamente igual que un valor.
import { UsuarioPrueba, CONTRASENA_PREDETERMINADA } from "./solo-tipos.ts";

const usuario: UsuarioPrueba = { correo: "qa@example.com" };
console.log(`${usuario.correo} / ${CONTRASENA_PREDETERMINADA.length} caracteres`);
```

```bash
npx tsx src/modulo-8/importar-valor-y-tipo.ts
```

```bash
qa@example.com / 11 caracteres
```

```bash
node src/modulo-8/importar-valor-y-tipo.ts
```

```bash
SyntaxError: The requested module './solo-tipos.ts' does not provide an export named 'UsuarioPrueba'
```

Node.js eliminó las anotaciones de tipo, pero conservó `import { UsuarioPrueba }`, porque no puede saber que `UsuarioPrueba` es un tipo. En tiempo de ejecución, `solo-tipos.ts` no tiene ninguna exportación llamada `UsuarioPrueba`. tsx sobrevivió solo porque su compilador elimina, por casualidad, las importaciones que no se usan.

**`verbatimModuleSyntax`** vuelve explícita la regla: cada importación o exportación se conserva exactamente como está escrita, así que los nombres que solo son tipos deben marcarse con `type`:

```ts
// laboratorio-estricto/src/solo-tipos.ts
export type UsuarioPrueba = { correo: string };
export const CONTRASENA_PREDETERMINADA: string = "Secreto123!";
```

```ts
// laboratorio-estricto/src/importaciones-de-tipo.ts
// "type" marca el nombre como solo de tipo: todas las herramientas lo eliminan, y solo queda la importación del valor.
import { type UsuarioPrueba, CONTRASENA_PREDETERMINADA } from "./solo-tipos.ts";

const usuario: UsuarioPrueba = { correo: "qa@example.com" };
console.log(`${usuario.correo} / ${CONTRASENA_PREDETERMINADA.length} caracteres`);
```

```bash
qa@example.com / 11 caracteres
```

Esta versión también se ejecuta con `node` nativo. Si escribes la importación sin marcar, `import { UsuarioPrueba, CONTRASENA_PREDETERMINADA }`, dentro de `laboratorio-estricto/`, `npx tsc` te detiene antes de que Node.js pueda fallar:

```bash
error TS1484: “UsuarioPrueba” es un tipo y debe importarse mediante una importación de solo tipo cuando “verbatimModuleSyntax” está habilitado.
```

Cuando un archivo solo necesita tipos de un módulo, `import type { UsuarioPrueba } from "./solo-tipos.ts"` marca toda la importación como solo de tipos.

**`erasableSyntaxOnly`** (presentada en el Módulo 0) rechaza la sintaxis de TypeScript que genera JavaScript, como `enum` y las parameter properties, para que cualquier archivo se pueda ejecutar con type stripping:

```ts
// laboratorio-estricto/src/solo-borrable.ts
// @ts-expect-error: TS1294, los enums generan código JavaScript
enum Navegador {
  Chromium = "chromium",
}

// La alternativa borrable:
const NombreNavegador = { Chromium: "chromium" } as const;

class ClienteApi {
  // @ts-expect-error: TS1294, las parameter properties generan código JavaScript
  constructor(private urlBase: string) {}
}

console.log(Navegador.Chromium, NombreNavegador.Chromium, typeof ClienteApi);
```

```bash
chromium chromium function
```

Esa salida viene de tsx, que sí puede transformar `enum`. Node.js nativo rechaza el archivo, que es justo lo que la opción te advierte. Los errores del compilador:

```bash
error TS1294: Esta sintaxis no se permite cuando "erasableSyntaxOnly" está habilitado.
```

#### CommonJS vs. ES modules

El Módulo 0 prometió una explicación completa de los dos sistemas de módulos. Aquí está.

**Concepto.** Un **sistema de módulos** define cómo un archivo comparte código con otro. JavaScript tiene dos:

| | CommonJS (CJS) | ES modules (ESM) |
|---|---|---|
| Origen | Node.js, 2009 | El estándar de JavaScript, 2015 |
| Exportar | `module.exports = { ... }` | `export const ...`, `export default ...` |
| Importar | `const x = require("./x")` | `import { x } from "./x.js"` |
| Cuándo se resuelven las importaciones | Mientras el código se ejecuta, línea por línea | Antes de ejecutar cualquier código: primero se analiza todo el grafo de importaciones |
| Carga | Síncrona | Asíncrona (permite `await` en el nivel superior) |
| Extensión de archivo en las importaciones | Opcional | Obligatoria |
| Ruta del archivo actual | `__dirname`, `__filename` | `import.meta.dirname`, `import.meta.filename` |

**Cómo decide Node.js qué sistema usa un archivo:**

| Archivo | Sistema |
|---|---|
| `.mjs` / `.mts` | Siempre ESM |
| `.cjs` / `.cts` | Siempre CommonJS |
| `.js` / `.ts` | ESM si el `package.json` más cercano tiene `"type": "module"`; CommonJS en caso contrario |

**Bajo el capó.** En CommonJS, `require` es una función común: Node.js lee el archivo, lo ejecuta de inmediato y devuelve su objeto `module.exports`. En ESM, Node.js primero **analiza** cada archivo del grafo de importaciones, conecta cada `import` con su `export` (por eso una exportación faltante, como en el error de `UsuarioPrueba` de arriba, falla antes de ejecutar cualquier código) y solo después ejecuta los módulos en orden. Ese análisis estático es lo que hace posible el `await` en el nivel superior, y también es la razón por la que las importaciones ESM deben nombrar archivos reales con su extensión.

**Una trampa que el verificador de tipos no detecta.** `@types/node` declara `__dirname` de forma global, así que TypeScript lo acepta en **cualquier** archivo. En un ES module, no existe:

```ts
// src/modulo-8/rutas-esm.ts
// ESM: la ubicación del propio módulo viene de import.meta.
console.log(`import.meta.dirname es de tipo ${typeof import.meta.dirname}`);
console.log(`El archivo en ejecución termina en rutas-esm.ts: ${import.meta.filename.endsWith("rutas-esm.ts")}`);

try {
  // Compila sin error, pero __dirname no existe en los ES modules.
  console.log(__dirname);
} catch (error) {
  if (error instanceof Error) {
    console.log(`${error.name}: ${error.message}`);
  }
}
```

```bash
import.meta.dirname es de tipo string
El archivo en ejecución termina en rutas-esm.ts: true
ReferenceError: __dirname is not defined
```

(Si el error no se captura, tanto `node` como tsx imprimen un mensaje más explícito: `ReferenceError: __dirname is not defined in ES module scope`.)

> **Caso de uso para SDET:** Los helpers de pruebas que leen archivos de fixtures (`path.join(__dirname, "fixtures", "usuario.json")`) se rompen cuando un proyecto pasa de CommonJS a ESM, y `tsc` no te avisa. En ESM, usa `path.join(import.meta.dirname, "fixtures", "usuario.json")`.

**Interoperabilidad.** Un ES module puede importar un módulo CommonJS. Las versiones recientes de Node.js (incluida Node.js 26) también pueden hacer `require()` de un ES module que no use `await` en el nivel superior:

```js
// demo/biblioteca.mjs
export const saludo = "hola desde ESM";
```

```js
// demo/principal.cjs
const biblioteca = require("./biblioteca.mjs");
console.log(biblioteca.saludo);
```

```bash
node demo/principal.cjs
```

```bash
hola desde ESM
```

#### Resolución de módulos: `node16`, `nodenext` y `bundler`

La opción `moduleResolution` le dice a TypeScript **qué reglas de runtime** debe seguir al buscar el archivo que hay detrás de una importación. Elegir el modo equivocado significa que TypeScript acepta importaciones que fallan al ejecutarse, o rechaza importaciones que sí funcionan.

| Modo | Sigue las reglas de | Importaciones relativas sin extensión | Úsalo cuando |
|---|---|---|---|
| `node16` | Node.js, congeladas en el comportamiento de la versión 16 | ❌ Rechazadas en archivos ESM | Debes soportar exactamente esas reglas antiguas |
| `nodenext` | Las reglas **actuales** de Node.js, actualizadas con cada versión de TypeScript | ❌ Rechazadas en archivos ESM | Código que **Node.js** ejecuta directamente: frameworks de pruebas, CLIs, scripts. **Este curso.** |
| `bundler` | Herramientas como Vite, esbuild o webpack, que son más permisivas | ✅ Aceptadas | Código front-end que un bundler procesa antes de ejecutarse |

`bundler` se combina con `"module": "preserve"` (o `"esnext"`). Esta configuración acepta una importación que Node.js no puede ejecutar:

```json
{
  "compilerOptions": {
    "target": "ES2023",
    "module": "preserve",
    "moduleResolution": "bundler",
    "strict": true,
    "noEmit": true,
    "types": ["node"]
  }
}
```

```ts
// laboratorio-bundler/src/configuracion.ts
export const URL_BASE: string = "https://example.com";
```

```ts
// laboratorio-bundler/src/principal.ts
// La resolución "bundler" lo acepta: sin extensión de archivo.
import { URL_BASE } from "./configuracion";

console.log(URL_BASE);
```

```bash
npx tsc                    # pasa: sin errores
npx tsx src/principal.ts   # funciona: https://example.com
node src/principal.ts      # Error [ERR_MODULE_NOT_FOUND]: Cannot find module '.../src/configuracion'
```

Con `"module": "node16"` y `"moduleResolution": "node16"`, la misma importación se rechaza, exactamente igual que con `nodenext`:

```bash
error TS2835: Las rutas de acceso de importación relativas necesitan extensiones de archivo explícitas en las importaciones ECMAScript cuando “--moduleResolution” es “node16” o “nodenext”. ¿Quiso decir “./configuracion.js”?
```

> **Caso de uso para SDET:** Una suite de Playwright se ejecuta en Node.js, así que debe usar `nodenext`. Una biblioteca de componentes que prueba el mismo equipo puede compilarse con Vite usando `bundler`. Compartir un solo `tsconfig.json` entre ambas es una fuente clásica de bugs del tipo "compila pero no se ejecuta": dale a cada parte su propia configuración, que es justo para lo que sirven las referencias de proyecto.

#### Referencias de proyecto y compilación incremental

**Concepto.** Un repositorio grande suele contener varios **proyectos** de TypeScript: datos de prueba compartidos, clientes de API, page objects, la suite end-to-end. Las **referencias de proyecto** (project references) permiten que cada proyecto tenga su propio `tsconfig.json`, declare de qué proyectos depende y se compile en el orden correcto. Solo se vuelven a compilar los proyectos que cambiaron.

**Bajo el capó.**

- **`composite: true`** marca un proyecto como referenciable. Requiere archivos de **declaración** (se activan automáticamente) y un `rootDir` claro, para que otros proyectos puedan usar sus **salidas `.d.ts`** en lugar de volver a verificar su código fuente.
- **`incremental: true`** (lo activa automáticamente `composite`) hace que `tsc` guarde un archivo **`.tsbuildinfo`**: un registro del hash de cada archivo, sus dependencias y sus errores. En la siguiente compilación, `tsc` compara los hashes y se salta todo lo que no cambió.
- **`tsc -b`** (modo build) lee las `references`, ordena los proyectos según sus dependencias y compila solo los que están desactualizados.

Crea esta estructura:

```bash
laboratorio-referencias/
├── tsconfig.json
└── paquetes/
    ├── datos-prueba/
    │   ├── tsconfig.json
    │   └── src/usuarios.ts
    └── e2e/
        ├── tsconfig.json
        └── src/inicio-sesion.ts
```

`laboratorio-referencias/paquetes/datos-prueba/tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2023",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "types": ["node"],
    "composite": true,
    "rootDir": "src",
    "outDir": "dist"
  },
  "include": ["src"]
}
```

`laboratorio-referencias/paquetes/e2e/tsconfig.json` es idéntico, más una referencia a `datos-prueba`:

```json
{
  "compilerOptions": {
    "target": "ES2023",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "types": ["node"],
    "composite": true,
    "rootDir": "src",
    "outDir": "dist"
  },
  "include": ["src"],
  "references": [{ "path": "../datos-prueba" }]
}
```

`laboratorio-referencias/tsconfig.json`, el **archivo de solución**, no contiene archivos propios, solo referencias:

```json
{
  "files": [],
  "references": [{ "path": "paquetes/datos-prueba" }, { "path": "paquetes/e2e" }]
}
```

Los archivos fuente:

```ts
// laboratorio-referencias/paquetes/datos-prueba/src/usuarios.ts
export type UsuarioPrueba = { correo: string; rol: "admin" | "lector" };

export function construirUsuario(rol: UsuarioPrueba["rol"]): UsuarioPrueba {
  return { correo: `${rol}@example.com`, rol };
}
```

```ts
// laboratorio-referencias/paquetes/e2e/src/inicio-sesion.ts
// Importa la ruta de SALIDA del otro proyecto; TypeScript la relaciona con el proyecto referenciado.
import { construirUsuario, type UsuarioPrueba } from "../../datos-prueba/dist/usuarios.js";

const admin: UsuarioPrueba = construirUsuario("admin");
console.log(`Iniciando sesión como ${admin.correo}`);
```

Estos proyectos **generan** JavaScript (no hay `noEmit`), porque un proyecto referenciado debe producir archivos `.d.ts` para los proyectos que dependen de él. Compila todo desde `laboratorio-referencias/`:

```bash
npx tsc -b --verbose
```

```bash
Proyectos de esta compilación: 
    * paquetes/datos-prueba/tsconfig.json
    * paquetes/e2e/tsconfig.json
    * tsconfig.json

El proyecto "paquetes/datos-prueba/tsconfig.json" está obsoleto porque el archivo de salida "paquetes/datos-prueba/tsconfig.tsbuildinfo" no existe

Compilando el proyecto "paquetes/datos-prueba/tsconfig.json"...

El proyecto "paquetes/e2e/tsconfig.json" está obsoleto porque el archivo de salida "paquetes/e2e/tsconfig.tsbuildinfo" no existe

Compilando el proyecto "paquetes/e2e/tsconfig.json"...
```

```bash
node paquetes/e2e/dist/inicio-sesion.js
```

```bash
Iniciando sesión como admin@example.com
```

Ejecuta `npx tsc -b --verbose` otra vez sin cambios, y no se vuelve a compilar nada:

```bash
El proyecto "paquetes/datos-prueba/tsconfig.json" está actualizado porque la entrada más reciente "paquetes/datos-prueba/src/usuarios.ts" es anterior a la salida "paquetes/datos-prueba/tsconfig.tsbuildinfo"

El proyecto "paquetes/e2e/tsconfig.json" está actualizado porque la entrada más reciente "paquetes/e2e/src/inicio-sesion.ts" es anterior a la salida "paquetes/e2e/tsconfig.tsbuildinfo"
```

Cambia `usuarios.ts`, y `tsc -b` vuelve a compilar primero `datos-prueba` y después `e2e`, porque su entrada (`datos-prueba/dist/usuarios.d.ts`) cambió:

```bash
El proyecto "paquetes/e2e/tsconfig.json" está obsoleto porque la salida "paquetes/e2e/tsconfig.tsbuildinfo" es anterior a la entrada "paquetes/datos-prueba/dist/usuarios.d.ts"
```

`npx tsc -b --clean` elimina todas las salidas de la compilación. (Las líneas de `--verbose` también empiezan con una marca de tiempo, que aquí se omitió.)

> **Nota:** No importes el código fuente `.ts` de otro proyecto con la extensión `.ts`. Con esta configuración, TypeScript 7 lo rechaza con `error TS5097: Una ruta de acceso de importación solo puede terminar con una extensión '.ts' cuando "allowImportingTsExtensions" está habilitado.` Y si activas `rewriteRelativeImportExtensions` para que el compilador reescriba esas extensiones, lo rechaza igual: `error TS2878: Esta ruta de acceso de importación no es segura de reescribir porque se resuelve en otro proyecto y la ruta de acceso relativa entre los archivos de salida de los proyectos no es la misma que la ruta de acceso relativa entre sus archivos de entrada.` Importa la ruta de salida (`dist/usuarios.js`), como se muestra.

**`incremental` sin referencias de proyecto.** También puedes acelerar la verificación de tipos con `noEmit` de un solo proyecto. Agrega estas dos opciones a su `tsconfig.json`:

```json
{
  "compilerOptions": {
    "incremental": true,
    "tsBuildInfoFile": ".cache/tsconfig.tsbuildinfo"
  }
}
```

Entonces `npx tsc` escribe `.cache/tsconfig.tsbuildinfo`, y las ejecuciones posteriores solo vuelven a verificar lo que cambió. Agrega `.cache/` al `.gitignore`.

---

### 8.4 Declaraciones ambientales y aumento de módulos

#### Archivos `.d.ts`

**Concepto.** Un **archivo de declaración** (`.d.ts`) contiene solo tipos: nada de código que se ejecute. Describe código que existe en otro lugar, como una biblioteca de JavaScript, una variable global que inyecta el entorno o una variable que se lee del entorno. Las declaraciones que describen valores existentes, sin implementarlos, se llaman **declaraciones ambientales** (ambient declarations), y usan la palabra clave `declare`.

Ya usaste miles de ellas: `@types/node` es una colección de archivos `.d.ts` que describen Node.js.

**Bajo el capó.** El verificador carga los archivos `.d.ts` como cualquier otro archivo fuente, pero nunca genera nada a partir de ellos y confía en ellos por completo: si un archivo de declaración dice que una función existe, TypeScript le cree. Ese es su poder y su riesgo. Una declaración incorrecta produce código que compila y luego falla.

#### `declare global`: cómo tipar las variables de entorno

`process.env.URL_BASE` tiene tipo `string | undefined`, para cualquier nombre, incluidos los errores de escritura. Un archivo de declaración puede describir las variables que tu suite usa de verdad:

```ts
// src/modulo-8/entorno.d.ts
// Aumenta la interfaz global NodeJS.ProcessEnv definida por @types/node.
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      URL_BASE?: string;
      ENTORNO_PRUEBAS?: "local" | "preproduccion" | "produccion";
    }
  }
}

// Un export convierte este archivo en un módulo, lo cual "declare global" requiere.
export {};
```

```ts
// src/modulo-8/uso-entorno.ts
// ENTORNO_PRUEBAS ahora es una unión de tres literales, no cualquier string.
const entornoPruebas: "local" | "preproduccion" | "produccion" = process.env.ENTORNO_PRUEBAS ?? "local";

// @ts-expect-error: TS2322, URL_BASE es "string | undefined", no un número
const tipoIncorrecto: number = process.env.URL_BASE;

console.log(`Entorno: ${entornoPruebas}`, typeof tipoIncorrecto);
```

```bash
Entorno: local undefined
```

- `namespace NodeJS { ... }` se refiere al grupo de tipos `NodeJS` que declara `@types/node`. Dentro de un archivo `.d.ts`, un namespace solo describe tipos, así que no entra en conflicto con `erasableSyntaxOnly`.
- Las interfaces con el mismo nombre se **fusionan** (el declaration merging del Módulo 4): tu `ProcessEnv` agrega propiedades a la existente.

> **Nota:** La declaración solo describe la variable; no la define ni la valida. Una terminal todavía puede definir `ENTORNO_PRUEBAS=prod`. Valida las variables de entorno al arrancar (el Ejercicio 4 lo hace) y deja que los tipos describan el resultado validado.

#### Cómo declarar un módulo que no tiene tipos

Un paquete de JavaScript sin definiciones de tipos hace que TypeScript reporte `error TS7016: No se encontró ningún archivo de declaración para el módulo 'reportero-legado'.` Un **módulo ambiental abreviado** (shorthand ambient module) lo resuelve describiendo las partes que usas:

```ts
// src/modulo-8/reportero-legado.d.ts
// Describe un paquete de JavaScript sin tipos que la suite importa.
declare module "reportero-legado" {
  export function reportar(nombrePrueba: string, estado: "aprobada" | "fallida"): void;
}
```

A partir de ahí, `import { reportar } from "reportero-legado"` queda completamente tipado. (El paquete en sí todavía debe estar instalado para que el código se ejecute.)

#### Aumento de módulos: cómo agregar un matcher personalizado

**Concepto.** El **aumento de módulos** (module augmentation) agrega miembros a una interfaz declarada **dentro de otro módulo**. Los frameworks de pruebas están diseñados para esto: el `expect.extend` de Playwright registra un matcher personalizado en tiempo de ejecución, y el aumento de módulos le enseña a TypeScript que el nuevo matcher existe.

Para que este módulo se pueda ejecutar sin instalar nada, aquí tienes una biblioteca de aserciones mínima con el mismo diseño. Sus nombres públicos (`expect`, `extend`, `toBe`, `Matchers`, `pass`, `message`) se quedan en inglés a propósito, porque imitan la API de Playwright que vas a usar en el trabajo real:

```ts
// src/modulo-8/mini-expect.ts
export interface Matchers {
  toBe(esperado: unknown): void;
}

type ResultadoMatcher = { pass: boolean; message: string };
type ImplementacionMatcher = (recibido: unknown, ...argumentos: unknown[]) => ResultadoMatcher;

const matchersPersonalizados: { [nombre: string]: ImplementacionMatcher } = {};

// Registra nuevos matchers en tiempo de ejecución, como el expect.extend de Playwright.
export function extend(matchers: { [nombre: string]: ImplementacionMatcher }): void {
  Object.assign(matchersPersonalizados, matchers);
}

export function expect(recibido: unknown): Matchers {
  const matchers: { [nombre: string]: (...argumentos: unknown[]) => void } = {
    toBe(esperado: unknown): void {
      if (recibido !== esperado) {
        throw new Error(`Se esperaba ${String(esperado)}, se recibió ${String(recibido)}`);
      }
    },
  };

  for (const [nombre, implementacion] of Object.entries(matchersPersonalizados)) {
    matchers[nombre] = (...argumentos: unknown[]): void => {
      const resultado: ResultadoMatcher = implementacion(recibido, ...argumentos);
      if (!resultado.pass) throw new Error(resultado.message);
    };
  }

  // El objeto en tiempo de ejecución tiene todos los matchers registrados; la interfaz Matchers los describe.
  return matchers as unknown as Matchers;
}
```

Ahora otro archivo agrega un matcher `toBeUuid`, en tiempo de ejecución **y** en los tipos:

```ts
// src/modulo-8/matcher-uuid.ts
import { expect, extend } from "./mini-expect.ts";

// Aumento de módulos: agrega un miembro a la interfaz Matchers de mini-expect.
declare module "./mini-expect.ts" {
  interface Matchers {
    toBeUuid(): void;
  }
}

// Registro en tiempo de ejecución: la implementación que respalda el nuevo tipo.
extend({
  toBeUuid(recibido: unknown) {
    const pass: boolean =
      typeof recibido === "string" &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(recibido);
    return { pass, message: `Se esperaba que ${String(recibido)} fuera un UUID` };
  },
});

expect("3f2b8c1e-9d4a-4b7e-a1c2-5e6f7a8b9c0d").toBeUuid();
console.log("UUID válido aceptado");

try {
  expect(42).toBeUuid();
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}

try {
  // @ts-expect-error: TS2551, un error de escritura en el nombre del matcher ahora es un error de compilación
  expect("x").toBeUuidd();
} catch (error) {
  if (error instanceof Error) {
    console.log(error.name);
  }
}
```

```bash
UUID válido aceptado
Se esperaba que 42 fuera un UUID
TypeError
```

```bash
error TS2551: La propiedad "toBeUuidd" no existe en el tipo "Matchers". ¿Quería decir "toBeUuid"?
```

> **Nota:** El aumento es global: en cuanto `matcher-uuid.ts` forma parte del programa, **todos** los archivos ven `toBeUuid` en sus tipos. El registro en tiempo de ejecución solo ocurre cuando `matcher-uuid.ts` realmente se ejecuta. Mantén ambos en el mismo archivo, e impórtalo desde un único punto de configuración, para que los tipos y el tiempo de ejecución nunca se contradigan.

> **Caso de uso para SDET:** Un framework compartido agrega matchers de dominio, como `toHaveStatus(201)`, `toBeValidOrder()` o `toMatchSchema(schema)`, al `expect` de Playwright. Con el aumento de módulos, todas las pruebas obtienen autocompletado y verificación de tipos para ellos, y un error de escritura en el nombre de un matcher falla al compilar en lugar de fallar al ejecutarse en CI.

---

### 8.5 Decoradores de ECMAScript

#### Qué es un decorador

**Concepto.** Un **decorador** (decorator) es una función que envuelve una clase o un miembro de una clase para agregarle comportamiento, y se escribe con `@nombre` justo antes de la declaración. Piénsalo como un marco alrededor de un cuadro: el cuadro (tu método) sigue igual, pero todo lo que lo mira ahora pasa por el marco, que puede registrar, medir, reintentar o validar.

**Existen dos versiones:**

| | Decoradores estándar | Decoradores legados (`experimentalDecorators`) |
|---|---|---|
| Especificación | La propuesta oficial de JavaScript (etapa 3), soportada desde TypeScript 5.0 | Un diseño más antiguo, específico de TypeScript, de 2015 |
| Se activan con | Nada: están disponibles por defecto | `"experimentalDecorators": true` |
| Firma de un decorador de método | `(metodo, contexto)` | `(objetivo, clavePropiedad, descriptor)` |
| Decoradores de parámetros | ❌ | ✅ |
| Los usa | El código nuevo | Frameworks más antiguos (Angular, NestJS, TypeORM…) |

> **Nota:** TypeScript 7 todavía soporta `experimentalDecorators`, y tsx lo respeta desde el `tsconfig.json`. Sin esa opción, un decorador legado falla con `error TS1241: No se puede resolver la signatura de elemento Decorator de un método cuando se llama como expresión. El runtime invocará el decorador con argumentos 2, pero el decorador espera 3.` El código nuevo debe usar decoradores estándar.

**Bajo el capó.** Un decorador de método estándar se llama **una sola vez, cuando se define la clase**, no en cada llamada. Recibe el método original y un objeto de **contexto** (`name`, `kind`, `static`, `private`, `addInitializer`…). La función que devuelve **reemplaza** al método. Cuando se apilan varios decoradores, se **aplican** de abajo hacia arriba, así que el decorador escrito arriba produce el envoltorio **más externo**, que es el que se ejecuta primero en cada llamada.

> **Nota:** Los decoradores generan JavaScript real, así que el type stripping nativo de Node.js no puede ejecutarlos (`SyntaxError: Invalid or unexpected token`). Ejecuta los ejemplos de esta sección con **tsx**.

#### `@RegistrarPaso` y `@ReintentarSiFalla`

El requerimiento los llama `@LogStep` y `@RetryOnFailure`; aquí usamos sus nombres en español.

```ts
// src/modulo-8/decoradores.ts
// Un decorador de método genérico: conserva los tipos exactos de parámetros y retorno del método que envuelve.
function RegistrarPaso<This, Args extends unknown[], Return>(
  metodo: (this: This, ...args: Args) => Return,
  contexto: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>,
): (this: This, ...args: Args) => Return {
  console.log(`[definición] RegistrarPaso aplicado a ${String(contexto.name)}`);

  return function (this: This, ...args: Args): Return {
    console.log(`[paso] ${String(contexto.name)}(${args.map((arg) => JSON.stringify(arg)).join(", ")})`);
    return metodo.apply(this, args);
  };
}

// Una FÁBRICA de decoradores: se llama con opciones y devuelve el decorador real.
function ReintentarSiFalla(maxIntentos: number) {
  return function <This, Args extends unknown[], Return>(
    metodo: (this: This, ...args: Args) => Promise<Return>,
    contexto: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Promise<Return>>,
  ): (this: This, ...args: Args) => Promise<Return> {
    console.log(`[definición] ReintentarSiFalla(${maxIntentos}) aplicado a ${String(contexto.name)}`);

    return async function (this: This, ...args: Args): Promise<Return> {
      let ultimoError: unknown;
      for (let intento: number = 1; intento <= maxIntentos; intento++) {
        try {
          return await metodo.apply(this, args);
        } catch (error) {
          ultimoError = error;
          console.log(`[reintento] ${String(contexto.name)} intento ${intento}/${maxIntentos} falló`);
        }
      }
      throw ultimoError;
    };
  };
}

class PaginaPanel {
  private intentosCarga: number = 0;

  @RegistrarPaso
  @ReintentarSiFalla(3)
  async esperarWidgets(esperados: number): Promise<string> {
    this.intentosCarga++;
    // Simula una página que necesita tres intentos antes de que aparezcan sus widgets.
    if (this.intentosCarga < 3) {
      throw new Error("Los widgets todavía no se renderizan");
    }
    return `${esperados} widgets visibles después de ${this.intentosCarga} intentos`;
  }
}

console.log("[definición] la clase PaginaPanel está lista");
const panel: PaginaPanel = new PaginaPanel();
console.log(await panel.esperarWidgets(4));
```

```bash
[definición] ReintentarSiFalla(3) aplicado a esperarWidgets
[definición] RegistrarPaso aplicado a esperarWidgets
[definición] la clase PaginaPanel está lista
[paso] esperarWidgets(4)
[reintento] esperarWidgets intento 1/3 falló
[reintento] esperarWidgets intento 2/3 falló
4 widgets visibles después de 3 intentos
```

Lee la salida con atención:

1. Ambos decoradores se ejecutan **antes** de que exista cualquier instancia, mientras se define la clase, de abajo hacia arriba: primero `ReintentarSiFalla` y después `RegistrarPaso`.
2. En la llamada, `RegistrarPaso` (el envoltorio externo) registra el paso **una sola vez**, y `ReintentarSiFalla` (el envoltorio interno) reintenta el método original.
3. El `await` en el nivel superior funciona porque el proyecto usa ES modules (Módulo 0).

**Tipado.** `ClassMethodDecoratorContext<This, Metodo>` es el tipo de contexto estándar. Declarar los decoradores de forma genérica (`This`, `Args`, `Return`) es lo que permite a TypeScript verificar que `@ReintentarSiFalla` solo se aplique a métodos que devuelven una promesa, y que el método decorado conserve su firma exacta.

> **Caso de uso para SDET:** Los decoradores sacan las responsabilidades transversales de los métodos de los page objects: registrar cada paso para el reporte, reintentar operaciones que se sabe que son eventualmente consistentes, medir la duración o tomar una captura de pantalla cuando algo falla. Usa los reintentos con cuidado: corresponden a operaciones que **legítimamente** tardan en estabilizarse (una API que indexa de forma asíncrona), nunca a una forma de esconder una prueba inestable.

#### Decoradores legados, como referencia

Si mantienes un framework más antiguo, vas a ver este estilo. Necesita su propia configuración (`laboratorio-legado/tsconfig.json`, con `"experimentalDecorators": true`):

```ts
// laboratorio-legado/src/decorador-legado.ts
function RegistrarPasoLegado(objetivo: object, clavePropiedad: string, descriptor: PropertyDescriptor): void {
  const original = descriptor.value as (...args: unknown[]) => unknown;
  descriptor.value = function (this: unknown, ...args: unknown[]): unknown {
    console.log(`[paso legado] ${clavePropiedad}`);
    return original.apply(this, args);
  };
}

class PaginaInicioSesion {
  @RegistrarPasoLegado
  enviar(): string {
    return "enviado";
  }
}

console.log(new PaginaInicioSesion().enviar());
```

```bash
[paso legado] enviar
enviado
```

---

### 8.6 Rendimiento del verificador de tipos

#### Cómo medir el compilador

**Concepto.** En un código grande, `tsc` y el editor pueden volverse lentos. Antes de optimizar, mide. `--extendedDiagnostics` imprime estadísticas de la última verificación:

```bash
npx tsc --extendedDiagnostics
```

```bash
Files:              222
Lines:           118311
Identifiers:      92611
Symbols:        1216061
Types:           561587
Instantiations:  565500
Memory used:    421295K
Memory allocs:  1258921
Config time:     0.002s
Parse time:      0.028s
Bind time:       0.009s
Check time:      0.804s
Emit time:       0.000s
Total time:      0.844s
```

(Esta medición corresponde al proyecto con todos los archivos de `src/modulo-8/`. Tus números dependen de tu proyecto. Las etiquetas de este reporte siempre salen en inglés, incluso con `--locale es`.)

| Línea | Qué te dice |
|---|---|
| `Files` / `Lines` | Cuánto código se carga, incluidos todos los archivos `.d.ts` de `node_modules` |
| `Types` | Cuántos tipos distintos creó el verificador |
| `Instantiations` | Cuántas veces se llenó un tipo genérico con argumentos de tipo concretos. Un salto repentino señala un tipo genérico costoso |
| `Memory used` | La memoria que usó el compilador |
| `Parse` / `Bind` / `Check` / `Emit time` | El tiempo que se pasó en cada etapa del compilador (Módulo 0) |

Observa dos cosas. Primero, casi todas estas ~118,000 líneas vienen de `@types/node`, y aun así el análisis (`Parse time`) toma milisegundos: TypeScript 7 es una reescritura nativa del compilador, escrita en Go, que verifica archivos en paralelo. Segundo, `Check time` y `Instantiations` están dominados por solo dos archivos de este módulo, `limites-del-verificador.ts` y `ejercicio-6-inicio.ts`, que llevan al verificador a sus límites a propósito (los verás en la siguiente sección). Sin esos dos archivos, el mismo proyecto da `Instantiations: 50490` y `Check time: 0.062s`: dos tipos mal diseñados cuestan diez veces más que todo el resto del módulo. `--diagnostics` imprime una versión más corta del mismo reporte.

Para una investigación detallada, `--generateTrace <carpeta>` escribe archivos de rastreo (`trace.json`, `legend.json` y varios archivos `types_*.json`) que registran en qué archivos y tipos trabajó el verificador y durante cuánto tiempo.

#### Los límites del verificador de tipos

El verificador se protege del trabajo infinito o explosivo con límites estrictos. El código avanzado a nivel de tipos (Módulo 7) puede alcanzarlos:

```ts
// src/modulo-8/limites-del-verificador.ts
type Digito = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

// 10 x 10 x 10 = 1,000 miembros: está bien.
type TresDigitos = `${Digito}${Digito}${Digito}`;

// 10^5 = 100,000 miembros: rebasa el límite de las uniones.
// @ts-expect-error: TS2590, la unión es demasiado compleja para representarla
type CincoDigitos = `${Digito}${Digito}${Digito}${Digito}${Digito}`;

// Recursión de cola: la llamada recursiva es todo el resultado de la rama.
type ConstruirTupla<N extends number, Acum extends unknown[] = []> = Acum["length"] extends N
  ? Acum
  : ConstruirTupla<N, [...Acum, unknown]>;

type Tupla999 = ConstruirTupla<999>;
// @ts-expect-error: TS2589, demasiado profunda incluso para la recursión de cola
type Tupla1000 = ConstruirTupla<1000>;

// SIN recursión de cola: la llamada recursiva está envuelta dentro de una tupla.
type ConstruirAnidada<N extends number, Acum extends unknown[] = []> = Acum["length"] extends N
  ? []
  : [unknown, ...ConstruirAnidada<N, [...Acum, unknown]>];

type Anidada45 = ConstruirAnidada<45>;
// @ts-expect-error: TS2589, la recursión que no es de cola alcanza el límite mucho antes
type Anidada100 = ConstruirAnidada<100>;

const codigo: TresDigitos = "042";
const tuplaLarga: Tupla999["length"] = 999;
const tuplaAnidada: Anidada45["length"] = 45;
console.log(codigo, tuplaLarga, tuplaAnidada);
```

```bash
042 999 45
```

Los errores reales:

```bash
error TS2590: La expresión genera un tipo de unión demasiado complejo para representarlo.
error TS2589: La creación de una instancia de tipo es excesivamente profunda y posiblemente infinita.
```

| Límite | Medido con TypeScript 7.0.2 |
|---|---|
| Miembros de una unión | Se rechazan 100,000; mantén las uniones muchísimo más pequeñas |
| Tipos condicionales con recursión de cola | Pasan 999 niveles, fallan 1,000 |
| Tipos condicionales sin recursión de cola | Alrededor de 50 niveles: pasan 45; fallan 50, 60 y 100 |

El límite sin recursión de cola es aproximado a propósito: el verificador guarda en caché resultados intermedios, así que un tipo que ya se calculó en parte en otro lugar del programa puede llegar un poco más hondo. Nunca diseñes un tipo que viva cerca de un límite.

**Cómo mantenerte dentro de los límites:**

- Escribe los tipos recursivos en **posición de cola**, con un parámetro acumulador (`Acum`), como hace `ConstruirTupla`.
- Reemplaza las uniones generadas enormes con un **patrón**: `` `${number}-${number}` `` describe todos esos strings sin enumerarlos.
- Mide con `--extendedDiagnostics` antes y después de un cambio a nivel de tipos.

#### Interfaces vs. intersecciones

Tanto `interface B extends A { ... }` como `type B = A & { ... }` combinan tipos, pero el verificador los trata de forma distinta:

| | `interface ... extends` | Intersección `&` |
|---|---|---|
| Identidad | Un tipo **con nombre**, creado una vez y guardado en caché | Se recalcula donde se usa, a menos que se le dé un nombre con un alias de tipo |
| Propiedades en conflicto | Se reportan como error, en la declaración | Se fusionan en silencio; las propiedades incompatibles se vuelven `never` |
| Rendimiento en jerarquías grandes | Más rápido: las relaciones entre interfaces con nombre se guardan en caché | Más lento cuando las mismas intersecciones grandes se reconstruyen y se comparan una y otra vez |

```ts
// src/modulo-8/interfaz-vs-interseccion.ts
interface UsuarioBase {
  id: string;
}

// El conflicto se reporta de inmediato, donde se declara el tipo.
// @ts-expect-error: TS2430, id no puede cambiar de string a number
interface UsuarioAdmin extends UsuarioBase {
  id: number;
}

// El mismo conflicto con una intersección: aquí no hay error, "id" se vuelve never en silencio.
type UsuarioMezclado = { id: string } & { id: number };

// El problema solo aparece cuando intentas crear un valor.
// @ts-expect-error: TS2322, nada se puede asignar a never
const mezclado: UsuarioMezclado = { id: "usu_1" };

console.log(typeof mezclado.id);
```

```bash
string
```

```bash
error TS2430: La interfaz 'UsuarioAdmin' extiende la interfaz 'UsuarioBase' de forma incorrecta.
  Los tipos de propiedad 'id' no son compatibles.
    El tipo 'number' no se puede asignar al tipo 'string'.
error TS2322: El tipo 'string' no se puede asignar al tipo 'never'.
```

> **Regla profesional:** modela las jerarquías de objetos, como page objects, modelos de API y tipos de fixtures, con `interface ... extends`. Usa intersecciones para combinaciones pequeñas y locales (agregar una marca, mezclar una o dos opciones), y dale un nombre al resultado con `type`.

> **Caso de uso para SDET:** Un framework grande de Playwright, con cientos de page objects, tipos de API generados y fixtures complejos, puede hacer que el editor tarde segundos en reaccionar después de cada tecla, lo que frena a todo el equipo. Las interfaces en lugar de intersecciones profundas, los tipos utilitarios con recursión de cola y las referencias de proyecto que verifican cada paquete por separado mantienen rápido el ciclo de retroalimentación.

---

### Ejercicios del Módulo 8

Seis ejercicios de nivel arquitectónico. Cada solución incluye verificaciones con `assert` o en tiempo de compilación: una solución correcta pasa la verificación de tipos con `npx tsc` y se ejecuta sin errores.

#### Ejercicio 1: Un bus de eventos con tipos seguros (varianza)

Diseña un pequeño **bus de eventos** para un ejecutor de pruebas. Requisitos:

1. Tipos de eventos: `PruebaIniciada = { tipo: "iniciada"; nombrePrueba: string }`, `PruebaFallida = { tipo: "fallida"; nombrePrueba: string; error: string }`, `PruebaAprobada = { tipo: "aprobada"; nombrePrueba: string; duracionMs: number }`.
2. Un tipo `Oyente<E>` para una función que recibe un evento `E`, declarado con una anotación de varianza explícita.
3. Una función `crearBusEventos()` que devuelva un objeto con `suscribir(oyente)` y `publicar(evento)`, donde los oyentes reciben `EventoPrueba = PruebaIniciada | PruebaFallida | PruebaAprobada`.
4. Un `Oyente<EventoPrueba>` (maneja todos los eventos) **debe** aceptarse donde se espera un `Oyente<PruebaFallida>`, y un `Oyente<PruebaFallida>` **no debe** aceptarse donde se espera un `Oyente<EventoPrueba>`. Demuestra ambos casos con código (`@ts-expect-error` para el prohibido).

**Resultados esperados:**

| Acción | Resultado |
|---|---|
| Suscribir un oyente que registra todos los eventos y publicar 3 eventos | 3 líneas registradas |
| Asignar un `Oyente<EventoPrueba>` a una variable `Oyente<PruebaFallida>` | Compila |
| Asignar un `Oyente<PruebaFallida>` a una variable `Oyente<EventoPrueba>` | `TS2322` |
| Quitar `in` del tipo y cambiar el parámetro a sintaxis de método | La asignación prohibida compila (bivarianza) |

<details>
<summary>Solución</summary>

```ts
// src/modulo-8/ejercicio-1.ts
import assert from "node:assert/strict";

type PruebaIniciada = { tipo: "iniciada"; nombrePrueba: string };
type PruebaFallida = { tipo: "fallida"; nombrePrueba: string; error: string };
type PruebaAprobada = { tipo: "aprobada"; nombrePrueba: string; duracionMs: number };
type EventoPrueba = PruebaIniciada | PruebaFallida | PruebaAprobada;

// "in": E solo se consume. La sintaxis de propiedad mantiene la verificación contravariante.
type Oyente<in E> = {
  manejar: (evento: E) => void;
};

function crearBusEventos() {
  const oyentes: Oyente<EventoPrueba>[] = [];
  return {
    suscribir(oyente: Oyente<EventoPrueba>): void {
      oyentes.push(oyente);
    },
    publicar(evento: EventoPrueba): void {
      for (const oyente of oyentes) {
        oyente.manejar(evento);
      }
    },
  };
}

const recibidos: string[] = [];
const registrarTodo: Oyente<EventoPrueba> = {
  manejar: (evento) => recibidos.push(`${evento.tipo}:${evento.nombrePrueba}`),
};

const bus = crearBusEventos();
bus.suscribir(registrarTodo);
bus.publicar({ tipo: "iniciada", nombrePrueba: "login" });
bus.publicar({ tipo: "fallida", nombrePrueba: "login", error: "tiempo agotado" });
bus.publicar({ tipo: "aprobada", nombrePrueba: "busqueda", duracionMs: 120 });

assert.deepEqual(recibidos, ["iniciada:login", "fallida:login", "aprobada:busqueda"]);

// Permitido (contravarianza): un oyente de todos los eventos puede manejar los fallos.
const oyenteFallos: Oyente<PruebaFallida> = registrarTodo;

// Prohibido: este oyente lee "error", que los eventos iniciados y aprobados no tienen.
const soloFallos: Oyente<PruebaFallida> = {
  manejar: (evento) => recibidos.push(evento.error.toUpperCase()),
};
// @ts-expect-error: TS2322, un oyente solo de fallos no puede recibir todos los eventos
const inseguro: Oyente<EventoPrueba> = soloFallos;

console.log(`Eventos entregados: ${recibidos.length}`, typeof oyenteFallos, typeof inseguro);
```

```bash
Eventos entregados: 3 object object
```

Con sintaxis de método (`manejar(evento: E): void`) y sin `in`, la asignación prohibida compila, y publicar un evento `iniciada` hacia `soloFallos` fallaría con `Cannot read properties of undefined (reading 'toUpperCase')`.

</details>

#### Ejercicio 2: IDs y dinero con marca en un helper de API

Construye los tipos para un pequeño helper de pruebas de pagos:

1. `IdCliente` con marca (formato `cli_` + dígitos) e `IdFactura` con marca (formato `fac_` + dígitos), cada uno con un constructor inteligente que lance un error si la entrada no es válida.
2. Un tipo con marca `Centavos<C>` para montos en centavos enteros, con los constructores `centavosUsd` y `centavosMxn`.
3. Una función `crearFactura(idCliente: IdCliente, monto: Centavos<"USD">): { id: IdFactura; idCliente: IdCliente; monto: Centavos<"USD"> }`, que construya el ID de la factura como `fac_` + el monto.
4. Demuestra con `@ts-expect-error` que: un `IdFactura` no se puede pasar como `IdCliente`, un string simple no se puede pasar como `IdCliente`, y `Centavos<"MXN">` no se puede pasar donde se espera `Centavos<"USD">`.

**Resultados esperados:**

| Llamada | Resultado |
|---|---|
| `aIdCliente("cli_7")` | `"cli_7"` (con marca) |
| `aIdCliente("7")` | Error: `ID de cliente inválido: 7` |
| `centavosUsd(10.5)` | Error: `Los centavos deben ser un entero no negativo: 10.5` |
| `crearFactura(aIdCliente("cli_7"), centavosUsd(2500))` | `{ id: "fac_2500", idCliente: "cli_7", monto: 2500 }` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-8/ejercicio-2.ts
import assert from "node:assert/strict";

declare const marca: unique symbol;
type Marca<T, Nombre extends string> = T & { readonly [marca]: Nombre };

type IdCliente = Marca<string, "IdCliente">;
type IdFactura = Marca<string, "IdFactura">;
type Centavos<C extends string> = Marca<number, `Centavos<${C}>`>;

function aIdCliente(crudo: string): IdCliente {
  if (!/^cli_\d+$/.test(crudo)) throw new Error(`ID de cliente inválido: ${crudo}`);
  return crudo as IdCliente;
}

function aIdFactura(crudo: string): IdFactura {
  if (!/^fac_\d+$/.test(crudo)) throw new Error(`ID de factura inválido: ${crudo}`);
  return crudo as IdFactura;
}

function centavosDe<C extends string>(valor: number): Centavos<C> {
  if (!Number.isInteger(valor) || valor < 0) {
    throw new Error(`Los centavos deben ser un entero no negativo: ${valor}`);
  }
  return valor as Centavos<C>;
}

const centavosUsd = (valor: number): Centavos<"USD"> => centavosDe<"USD">(valor);
const centavosMxn = (valor: number): Centavos<"MXN"> => centavosDe<"MXN">(valor);

type Factura = { id: IdFactura; idCliente: IdCliente; monto: Centavos<"USD"> };

function crearFactura(idCliente: IdCliente, monto: Centavos<"USD">): Factura {
  return { id: aIdFactura(`fac_${monto}`), idCliente, monto };
}

const cliente: IdCliente = aIdCliente("cli_7");
const factura: Factura = crearFactura(cliente, centavosUsd(2500));

assert.deepEqual(factura, { id: "fac_2500", idCliente: "cli_7", monto: 2500 });
assert.throws(() => aIdCliente("7"), { message: "ID de cliente inválido: 7" });
assert.throws(() => centavosUsd(10.5), { message: "Los centavos deben ser un entero no negativo: 10.5" });

function verificacionesEnCompilacion(): void {
  // @ts-expect-error: TS2345, un IdFactura no es un IdCliente
  crearFactura(factura.id, centavosUsd(100));
  // @ts-expect-error: TS2345, un string simple no tiene marca
  crearFactura("cli_7", centavosUsd(100));
  // @ts-expect-error: TS2345, los pesos no son dólares
  crearFactura(cliente, centavosMxn(100));
}

console.log(`Factura ${factura.id} creada`, typeof verificacionesEnCompilacion);
```

```bash
Factura fac_2500 creada function
```

Envolver las llamadas prohibidas en una función que nunca se llama las conserva como pruebas **en tiempo de compilación** sin ejecutarlas.

</details>

#### Ejercicio 3: Migra código a la configuración de producción

Este código pasa la verificación de tipos con la configuración del Módulo 0. Cópialo a `laboratorio-estricto/src/ejercicio-3.ts`, ejecuta `npx tsc` desde `laboratorio-estricto/` y corrige cada error **sin** usar `any`, `as`, `!` (la aserción de no nulo) ni `@ts-ignore`. Las opciones `headless` y `workers` conservan sus nombres en inglés porque son los nombres reales de las opciones de Playwright.

```ts
// laboratorio-estricto/src/ejercicio-3-inicio.ts
// @ts-nocheck: elimina esta línea dentro de laboratorio-estricto durante el ejercicio
import { UsuarioPrueba } from "./solo-tipos.ts";

type OpcionesEjecucion = { headless?: boolean; workers?: number };

class SuiteBase {
  preparar(): string {
    return "preparar base";
  }
}

class SuitePago extends SuiteBase {
  preparar(): string {
    return "preparar pago";
  }
}

function correoPrimerUsuario(usuarios: UsuarioPrueba[]): string {
  return usuarios[0].correo;
}

function combinarOpciones(sobrescrituras: OpcionesEjecucion): OpcionesEjecucion {
  const predeterminadas: OpcionesEjecucion = { headless: true, workers: 4 };
  return { ...predeterminadas, ...sobrescrituras };
}

const opciones: OpcionesEjecucion = combinarOpciones({ workers: undefined });
console.log(correoPrimerUsuario([{ correo: "qa@example.com" }]), opciones, new SuitePago().preparar());
```

**Resultados esperados:**

| Error antes de la corrección | Opción que lo reporta |
|---|---|
| `TS1484` en la importación | `verbatimModuleSyntax` |
| `TS4114` en `preparar` | `noImplicitOverride` |
| `TS2532: El objeto es posiblemente "undefined".` en `usuarios[0].correo` | `noUncheckedIndexedAccess` |
| `TS2379` en `combinarOpciones({ workers: undefined })` | `exactOptionalPropertyTypes` |

Después de la corrección, `npx tsc` no reporta errores y el archivo imprime:

```bash
qa@example.com { headless: true, workers: 4 } preparar pago
```

<details>
<summary>Solución</summary>

```ts
// laboratorio-estricto/src/ejercicio-3.ts
import assert from "node:assert/strict";
// Corrección 1 (verbatimModuleSyntax): una importación solo de tipos.
import type { UsuarioPrueba } from "./solo-tipos.ts";

type OpcionesEjecucion = { headless?: boolean; workers?: number };

class SuiteBase {
  preparar(): string {
    return "preparar base";
  }
}

class SuitePago extends SuiteBase {
  // Corrección 2 (noImplicitOverride): declarar la sobrescritura.
  override preparar(): string {
    return "preparar pago";
  }
}

function correoPrimerUsuario(usuarios: UsuarioPrueba[]): string {
  // Corrección 3 (noUncheckedIndexedAccess): manejar explícitamente la lista vacía.
  const primero: UsuarioPrueba | undefined = usuarios[0];
  if (primero === undefined) {
    throw new Error("Se esperaba al menos un usuario de prueba");
  }
  return primero.correo;
}

function combinarOpciones(sobrescrituras: OpcionesEjecucion): OpcionesEjecucion {
  const predeterminadas: OpcionesEjecucion = { headless: true, workers: 4 };
  return { ...predeterminadas, ...sobrescrituras };
}

// Corrección 4 (exactOptionalPropertyTypes): omitir la propiedad en lugar de pasar undefined.
// La llamada original TAMBIÉN tenía un bug en tiempo de ejecución: { workers: undefined } borraba el valor predeterminado de 4.
const opciones: OpcionesEjecucion = combinarOpciones({});

assert.deepEqual(opciones, { headless: true, workers: 4 });
assert.throws(() => correoPrimerUsuario([]), { message: "Se esperaba al menos un usuario de prueba" });
console.log(correoPrimerUsuario([{ correo: "qa@example.com" }]), opciones, new SuitePago().preparar());
```

```bash
qa@example.com { headless: true, workers: 4 } preparar pago
```

La corrección 4 muestra por qué importa `exactOptionalPropertyTypes`: con el código original, la salida habría sido `{ headless: true, workers: undefined }`, y un ejecutor de pruebas que leyera `workers` habría perdido su valor predeterminado en silencio.

</details>

#### Ejercicio 4: Configuración de entorno tipada y validada

Extiende las declaraciones de entorno de la sección 8.4 y escribe un validador de arranque:

1. Agrega `TOKEN_API?: string` y `TRABAJADORES?: string` a `NodeJS.ProcessEnv` en un nuevo archivo de declaración.
2. Escribe `cargarConfiguracion(entorno: NodeJS.ProcessEnv)`, que devuelva `{ urlBase: string; entornoPruebas: "local" | "preproduccion" | "produccion"; trabajadores: number; tokenApi: string }`.
3. Reglas: `URL_BASE` es obligatoria y debe empezar con `http://` o `https://`; `ENTORNO_PRUEBAS` vale `"local"` por defecto y debe ser uno de los tres valores; `TRABAJADORES` vale `2` por defecto y debe ser un entero del 1 al 16; `TOKEN_API` es obligatorio. Cada problema lanza un `Error` que nombra la variable.
4. Recibe `entorno` como parámetro en lugar de leer `process.env` directamente, para que la función se pueda probar con cualquier entrada.

**Resultados esperados:**

| Entrada | Resultado |
|---|---|
| `{ URL_BASE: "https://preproduccion.example.com", ENTORNO_PRUEBAS: "preproduccion", TRABAJADORES: "4", TOKEN_API: "abc" }` | `{ urlBase: "https://preproduccion.example.com", entornoPruebas: "preproduccion", trabajadores: 4, tokenApi: "abc" }` |
| `{ URL_BASE: "http://localhost:3000", TOKEN_API: "abc" }` | `{ ..., entornoPruebas: "local", trabajadores: 2, ... }` |
| Falta `URL_BASE` | Error: `URL_BASE es obligatoria` |
| `URL_BASE: "preproduccion.example.com"` | Error: `URL_BASE debe empezar con http:// o https://` |
| `ENTORNO_PRUEBAS: "prod"` | Error: `ENTORNO_PRUEBAS debe ser uno de: local, preproduccion, produccion` |
| `TRABAJADORES: "0"` | Error: `TRABAJADORES debe ser un entero entre 1 y 16` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-8/ejercicio-4-entorno.d.ts
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      TOKEN_API?: string;
      TRABAJADORES?: string;
    }
  }
}

export {};
```

```ts
// src/modulo-8/ejercicio-4.ts
import assert from "node:assert/strict";

type EntornoPruebas = "local" | "preproduccion" | "produccion";
type Configuracion = { urlBase: string; entornoPruebas: EntornoPruebas; trabajadores: number; tokenApi: string };

const ENTORNOS_PRUEBAS: readonly EntornoPruebas[] = ["local", "preproduccion", "produccion"];

function esEntornoPruebas(valor: string): valor is EntornoPruebas {
  return (ENTORNOS_PRUEBAS as readonly string[]).includes(valor);
}

function cargarConfiguracion(entorno: NodeJS.ProcessEnv): Configuracion {
  const urlBase: string | undefined = entorno.URL_BASE;
  if (urlBase === undefined || urlBase === "") {
    throw new Error("URL_BASE es obligatoria");
  }
  if (!/^https?:\/\//.test(urlBase)) {
    throw new Error("URL_BASE debe empezar con http:// o https://");
  }

  const entornoCrudo: string = entorno.ENTORNO_PRUEBAS ?? "local";
  if (!esEntornoPruebas(entornoCrudo)) {
    throw new Error(`ENTORNO_PRUEBAS debe ser uno de: ${ENTORNOS_PRUEBAS.join(", ")}`);
  }

  const trabajadores: number = Number(entorno.TRABAJADORES ?? "2");
  if (!Number.isInteger(trabajadores) || trabajadores < 1 || trabajadores > 16) {
    throw new Error("TRABAJADORES debe ser un entero entre 1 y 16");
  }

  const tokenApi: string | undefined = entorno.TOKEN_API;
  if (tokenApi === undefined || tokenApi === "") {
    throw new Error("TOKEN_API es obligatorio");
  }

  return { urlBase, entornoPruebas: entornoCrudo, trabajadores, tokenApi };
}

assert.deepEqual(
  cargarConfiguracion({
    URL_BASE: "https://preproduccion.example.com",
    ENTORNO_PRUEBAS: "preproduccion",
    TRABAJADORES: "4",
    TOKEN_API: "abc",
  }),
  { urlBase: "https://preproduccion.example.com", entornoPruebas: "preproduccion", trabajadores: 4, tokenApi: "abc" },
);
assert.deepEqual(cargarConfiguracion({ URL_BASE: "http://localhost:3000", TOKEN_API: "abc" }), {
  urlBase: "http://localhost:3000",
  entornoPruebas: "local",
  trabajadores: 2,
  tokenApi: "abc",
});
assert.throws(() => cargarConfiguracion({ TOKEN_API: "abc" }), { message: "URL_BASE es obligatoria" });
assert.throws(() => cargarConfiguracion({ URL_BASE: "preproduccion.example.com", TOKEN_API: "abc" }), {
  message: "URL_BASE debe empezar con http:// o https://",
});
assert.throws(
  // @ts-expect-error: TS2322, "prod" no es uno de los valores declarados para ENTORNO_PRUEBAS
  () => cargarConfiguracion({ URL_BASE: "https://x.example.com", ENTORNO_PRUEBAS: "prod", TOKEN_API: "abc" }),
  { message: "ENTORNO_PRUEBAS debe ser uno de: local, preproduccion, produccion" },
);
assert.throws(
  () => cargarConfiguracion({ URL_BASE: "https://x.example.com", TRABAJADORES: "0", TOKEN_API: "abc" }),
  { message: "TRABAJADORES debe ser un entero entre 1 y 16" },
);
console.log("Cargador de configuración validado");
```

```bash
Cargador de configuración validado
```

Dos capas protegen la configuración: la **declaración** convierte en error de compilación un error de escritura como `entorno.URL_BSAE` o un literal `"prod"`, y el **validador** detecta lo que solo existe en tiempo de ejecución, como un valor escrito en la página de configuración de CI. `valor is EntornoPruebas` es un predicado de tipo (Módulo 6).

</details>

#### Ejercicio 5: Un page object decorado

Escribe dos decoradores estándar y aplícalos a un page object:

1. `@Paso(descripcion: string)`: una fábrica de decoradores. Antes de llamar al método, agrega `` `→ ${descripcion}` `` a un `registroPasos: string[]` compartido; cuando la promesa del método se resuelve, agrega `` `✔ ${descripcion}` ``; si se rechaza, agrega `` `✘ ${descripcion}` `` y vuelve a lanzar el error.
2. `@Enlazado`: un decorador que usa `context.addInitializer` para enlazar el método a cada nueva instancia, de modo que el método conserve su `this` cuando se pasa como callback (Módulo 1).
3. Una clase `PaginaCarrito` con `private articulos: string[] = []`, un método `async agregarArticulo(nombre: string): Promise<number>` decorado con ambos, y un método `async pagar(): Promise<string>` decorado con `@Paso("Pagar")` que se rechace con `Error("El carrito está vacío")` cuando no haya artículos.

**Resultados esperados:**

| Acción | `registroPasos` después de la acción |
|---|---|
| `const agregar = carrito.agregarArticulo; await agregar("Teclado")` (¡separado de su objeto!) | `["→ Agregar artículo", "✔ Agregar artículo"]` y devuelve `1` |
| `await new PaginaCarrito().pagar()` | `["→ Pagar", "✘ Pagar"]`, se rechaza con `El carrito está vacío` |

<details>
<summary>Solución</summary>

```ts
// src/modulo-8/ejercicio-5.ts
import assert from "node:assert/strict";

const registroPasos: string[] = [];

function Paso(descripcion: string) {
  return function <This, Args extends unknown[], Return>(
    metodo: (this: This, ...args: Args) => Promise<Return>,
    _contexto: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Promise<Return>>,
  ): (this: This, ...args: Args) => Promise<Return> {
    return async function (this: This, ...args: Args): Promise<Return> {
      registroPasos.push(`→ ${descripcion}`);
      try {
        const resultado: Return = await metodo.apply(this, args);
        registroPasos.push(`✔ ${descripcion}`);
        return resultado;
      } catch (error) {
        registroPasos.push(`✘ ${descripcion}`);
        throw error;
      }
    };
  };
}

function Enlazado<This extends object, Args extends unknown[], Return>(
  _metodo: (this: This, ...args: Args) => Return,
  contexto: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>,
): void {
  // Se ejecuta una vez por cada nueva instancia, mientras corre el constructor.
  contexto.addInitializer(function (this: This): void {
    const nombre: string | symbol = contexto.name;
    // Ve la instancia como un diccionario de métodos, para leer y reemplazar uno por su nombre.
    const instancia = this as unknown as { [clave: string | symbol]: (this: This, ...args: Args) => Return };
    const original: ((this: This, ...args: Args) => Return) | undefined = instancia[nombre];
    if (original !== undefined) {
      instancia[nombre] = original.bind(this);
    }
  });
}

class PaginaCarrito {
  private articulos: string[] = [];

  @Enlazado
  @Paso("Agregar artículo")
  async agregarArticulo(nombre: string): Promise<number> {
    this.articulos.push(nombre);
    return this.articulos.length;
  }

  @Paso("Pagar")
  async pagar(): Promise<string> {
    if (this.articulos.length === 0) {
      throw new Error("El carrito está vacío");
    }
    return `Se pidieron ${this.articulos.length} artículos`;
  }
}

const carrito: PaginaCarrito = new PaginaCarrito();
const agregar: (nombre: string) => Promise<number> = carrito.agregarArticulo; // Separado a propósito.
assert.equal(await agregar("Teclado"), 1);
assert.deepEqual(registroPasos, ["→ Agregar artículo", "✔ Agregar artículo"]);

registroPasos.length = 0;
await assert.rejects(() => new PaginaCarrito().pagar(), { message: "El carrito está vacío" });
assert.deepEqual(registroPasos, ["→ Pagar", "✘ Pagar"]);

console.log("El page object decorado se comporta correctamente");
```

```bash
El page object decorado se comporta correctamente
```

- Los parámetros que empiezan con `_`, como `_contexto`, son una convención para decir "lo recibo, pero no lo uso a propósito".
- `@Enlazado` está escrito **arriba** de `@Paso`, así que recibe el método ya envuelto por `@Paso`, y el inicializador enlaza esa versión final, ya envuelta.
- `assert.rejects` es la versión asíncrona de `assert.throws`: espera la promesa y verifica que se rechace.

</details>

#### Ejercicio 6: Haz que escale un tipo que explota

Un compañero escribió estos tipos para generar datos de prueba. Ambos dejan de compilar cuando se usan con tamaños realistas:

```ts
// src/modulo-8/ejercicio-6-inicio.ts
// Construye un string repitiendo Texto N veces.
type RepetirLento<Texto extends string, N extends number, Conteo extends unknown[] = []> = Conteo["length"] extends N
  ? ""
  : `${Texto}${RepetirLento<Texto, N, [...Conteo, unknown]>}`;

// Todos los PIN válidos de cuatro dígitos, seguidos de un sufijo de cuatro letras.
type Letra = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J";
type Digito = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";

// @ts-expect-error: TS2589, la recursión que no es de cola es demasiado profunda
type Relleno = RepetirLento<"-", 60>;

// @ts-expect-error: TS2590, 10^4 x 10^4 = 100,000,000 miembros
type CodigoPin = `${Digito}${Digito}${Digito}${Digito}-${Letra}${Letra}${Letra}${Letra}`;
```

Reescríbelos:

1. `Repetir<Texto, N>`: una versión con **recursión de cola** y un acumulador, de modo que `Repetir<"-", 60>` produzca un string de 60 guiones y `Repetir<"ab", 300>` también compile.
2. `CodigoPin`: un tipo que acepte `"1234-ABCD"` y rechace `"12a4-ABCD"` **sin** enumerar todas las combinaciones. Usa un patrón basado en `${number}` y un tipo con marca validado en tiempo de ejecución, o una plantilla que verifique cada parte por separado.
3. Mide con `npx tsc --extendedDiagnostics` antes y después, y compara la línea `Instantiations`.

**Resultados esperados:**

| Verificación | Resultado |
|---|---|
| `Repetir<"-", 3>` | `"---"` |
| `Repetir<"-", 60>["length"]` | `60` |
| `Repetir<"ab", 300>` | Compila |
| `aCodigoPin("1234-ABCD")` | `"1234-ABCD"` (`CodigoPin` con marca) |
| `aCodigoPin("12a4-ABCD")` | Error: `Código PIN inválido: 12a4-ABCD` |
| `aCodigoPin("1234-ABCK")` | Error (`K` no es una letra permitida) |

<details>
<summary>Solución</summary>

```ts
// src/modulo-8/ejercicio-6.ts
import assert from "node:assert/strict";

// Recursión de cola: la llamada recursiva ES el resultado de la rama; el texto crece en Acum.
type Repetir<
  Texto extends string,
  N extends number,
  Conteo extends unknown[] = [],
  Acum extends string = "",
> = Conteo["length"] extends N ? Acum : Repetir<Texto, N, [...Conteo, unknown], `${Acum}${Texto}`>;

type TresGuiones = Repetir<"-", 3>;
const guiones: TresGuiones = "---";

// Prueba en tiempo de compilación de que la longitud es exactamente 60.
type LongitudDe<S extends string, Conteo extends unknown[] = []> = S extends `${string}${infer Resto}`
  ? LongitudDe<Resto, [...Conteo, unknown]>
  : Conteo["length"];
const sesenta: LongitudDe<Repetir<"-", 60>> = 60;

type Largo = Repetir<"ab", 300>;
const prefijoLargo: Largo extends `abab${string}` ? true : false = true;

// CodigoPin: un string con marca validado en tiempo de ejecución, en lugar de una unión de 100 millones de miembros.
declare const marcaPin: unique symbol;
type CodigoPin = `${string}-${string}` & { readonly [marcaPin]: true };

const PATRON_PIN: RegExp = /^\d{4}-[A-J]{4}$/;

function aCodigoPin(crudo: string): CodigoPin {
  if (!PATRON_PIN.test(crudo)) {
    throw new Error(`Código PIN inválido: ${crudo}`);
  }
  return crudo as CodigoPin;
}

assert.equal(guiones, "---");
assert.equal(sesenta, 60);
assert.equal(prefijoLargo, true);
assert.equal(aCodigoPin("1234-ABCD"), "1234-ABCD");
assert.throws(() => aCodigoPin("12a4-ABCD"), { message: "Código PIN inválido: 12a4-ABCD" });
assert.throws(() => aCodigoPin("1234-ABCK"));
console.log("Los tipos escalan y los códigos PIN se validan");
```

```bash
Los tipos escalan y los códigos PIN se validan
```

- `Repetir` guarda el string que crece en el parámetro `Acum`, así que la llamada recursiva está en **posición de cola**, y el verificador puede evaluarla sin ir acumulando trabajo anidado: maneja cientos de niveles en lugar de menos de 50.
- `LongitudDe` usa `infer` (Módulo 7) para quitar un carácter en cada paso y contarlos en una tupla.
- `CodigoPin` mueve la verificación precisa al tiempo de ejecución, donde una expresión regular valida en microsegundos lo que una unión de 100,000,000 de miembros ni siquiera puede representar, y la marca garantiza que solo los valores validados lleguen al resto del código.

</details>
