# Requerimiento: Manual de TypeScript para SDET

## Rol y Objetivo

Actúa como un **Principal Software Engineer** y **Staff SDET** especializado en TypeScript y arquitectura de automatización de pruebas (Playwright). Tu objetivo es generar un manual exhaustivo, profundo y pedagógico en un único archivo llamado `typescript-ultimate-course.md`.

## Perfil del Estudiante y Audiencia

- **Nivel de partida:** Cero absoluto en programación. TypeScript será su primer lenguaje formal; no aprenderá JavaScript por separado ni de forma previa.
- **Rol actual:** QA Manual en transición directa a SDET de alto nivel profesional.
- **Mentalidad pedagógica:** No busca un tutorial superficial de sintaxis rápida. Requiere explicaciones conceptuales profundas, mecánicas de ejecución bajo el capó (cómo piensa la máquina y el compilador), pero aterrizadas con pragmatismo de ingeniería y aplicabilidad directa a la automatización de software industrial (parsing de UIs complejas, validación de APIs, Page Object Model robusto, fixtures y manejo de asincronía).

---

## Directrices de Formato y Estilo de Código

1. **Bloques ejecutables:** Todo el código debe estar escrito en bloques `ts` autocontenidos y funcionales, listos para copiar, pegar y ejecutar.
2. **Tipado explícito y progresivo:** En los niveles iniciales, usa tipado explícito estricto:

   ```ts
   let name: string = "Joe";
   let age: number = 12;
   let isActive: boolean = true;
   ```

3. **Didáctica de conceptos:** Cuando expliques un concepto abstracto (ej. Event Loop, Memory Heap, Closures, Narrowing, Generics), explica:
   - **Qué es** conceptualmente (con analogías claras sin infantilizar).
   - **Cómo funciona** internamente (memoria, compilador vs. runtime).
   - **Ejemplo** de código mínimo reproducible.
   - **Caso de uso real** en testing/SDET (por qué esto evita flaky tests o bugs en frameworks de prueba).
4. **Ejercicios prácticos:** Cada sección debe terminar obligatoriamente con ejercicios de código:
   - **Secciones fundamentales o de repaso:** 5 ejercicios prácticos.
   - **Secciones complejas** (asincronía, manipulación de tipos, genéricos, algoritmos de datos): 10 ejercicios con enunciados claros, casos de prueba esperados y una sección colapsable o bloque con la solución comentada.

---

## Estructura de Contenidos para `typescript-ultimate-course.md`

### Módulo 0: Entorno de Desarrollo, Herramientas y Ejecución Sin Compilación Manual

#### Instalación limpia del ecosistema
- Instalación de Node.js (LTS) y gestión de paquetes con npm.
- Inicialización del proyecto (`npm init -y`) e instalación local de `typescript` y `@types/node`.

#### Ejecución ágil sin pasos manuales de build
- Por qué `tsc` genera archivos `.js` y por qué para prototipar/practicar se prefiere la ejecución directa en memoria.
- Configuración y uso de `tsx` (TypeScript Execute) y `ts-node`.
- Creación de scripts en `package.json` (`npm run start`, `npm run test:unit`).

#### Configuración de VS Code como IDE profesional
- Extensiones indispensables explicadas una por una: ESLint, Prettier, Error Lens, Pretty TypeScript Errors y Playwright Test for VSCode.
- Configuración recomendada de `.vscode/settings.json` (auto-formateo al guardar, hints de tipos, organización de imports).

#### Archivo `tsconfig.json` base explicado línea por línea
- `target: "ES2022"`, `module: "NodeNext"`, `moduleResolution: "NodeNext"`, `strict: true`, `noImplicitAny: true`.

---

### Módulo 1: Fundamentos del Lenguaje, Memoria y Motor de Ejecución

#### Anatomía del Runtime
- Qué es Node.js y el motor V8.
- Call Stack (pila de llamadas), Memory Heap (montículo de memoria) y Garbage Collection (marcado y barrido, fugas de memoria por referencias colgadas).
- Event Loop al detalle: Call Stack vs. Task Queue (macrotasks: `setTimeout`, eventos de red) vs. Microtask Queue (`Promise.then`, `queueMicrotask`). Ciclo de vida y orden de ejecución.

#### Sistema de tipos primitivo y coerción
- Primitivos: `string`, `number`, `boolean`, `symbol`, `bigint`, `undefined`, `null`.
- Coerción implícita vs. explícita: por qué `===` (igualdad estricta) es la única permitida en TS y por qué `==` genera bugs sutiles en assertions de QA.
- Valores truthy y falsy (`0`, `""`, `null`, `undefined`, `NaN`, `false`).

#### Ámbito (Scope), Ciclo de Vida y Closures
- Global scope, function scope y block scope (`let`/`const` vs. `var`).
- Hoisting y Temporal Dead Zone (TDZ).
- Closures explicados a fondo: retención de variables de ámbito léxico. Ejemplo práctico: creación de contadores o factories de locators dinámicos en testing.

#### El contexto (`this`) y funciones
- Enlace por defecto, implícito y explícito (`call`, `apply`, `bind`).
- Arrow functions (`() => {}`) y la captura léxica de `this` (por qué son el estándar en frameworks modernos como Playwright).

#### Tipado básico en TS
- Inferencia vs. anotación explícita.
- `any` (el destructor de seguridad: por qué prohibirlo) vs. `unknown` (seguridad obligando a verificar antes de usar).
- `void` vs. `never` (funciones que lanzan excepciones o bucles infinitos, y su uso en comprobaciones exhaustivas de tipos).

> **Ejercicios Módulo 1:** 8 ejercicios (trazar salidas del Event Loop, refactorizar coerción peligrosa, modelar variables con `unknown` y type guards básicos).

---

### Módulo 2: Dominio Quirúrgico de Cadenas de Texto (Strings) y Expresiones Regulares

**Énfasis prioritario para SDET:** la mayor parte del trabajo con UIs y APIs consiste en normalizar, extraer y validar texto.

#### Métodos nativos indispensables de `String`
- **Transformaciones:** `toUpperCase()`, `toLowerCase()`, `trim()`, `trimStart()`, `trimEnd()`, `padStart()`, `padEnd()`.
- **Búsqueda y corte:** `slice()` vs. `substring()`, `includes()`, `startsWith()`, `endsWith()`, `indexOf()`.
- **Limpieza y segmentación:** `split()`, `join()`, `replace()`, `replaceAll()`.

#### Algoritmia práctica con Strings (mentalidad de desarrollador)
- Cómo contar caracteres o subcadenas específicas sin librerías.
- Inversión de cadenas (enfoque procedural vs. funcional).
- Detección de palíndromos, conteo de frecuencias y normalización de espacios repetidos.

#### Expresiones Regulares (`RegExp`) para validación y extracción de datos
- Creación de patrones (`RegExp` y `/pattern/flags`).
- Métodos `test()`, `match()` y `matchAll()` con grupos de captura nombrados (`(?<grupo>...)`).
- **Casos reales de SDET:**
  - Extraer el código OTP de un SMS o correo simulado.
  - Extraer valores monetarios de textos con símbolos (`"$ 1,250.50 USD"` → `1250.50`).
  - Validar formatos de UUID, correos electrónicos y fechas ISO 8601.

> **Ejercicios Módulo 2:** 10 ejercicios con casos prácticos de scraping y assertions.

---

### Módulo 3: Arreglos, Colecciones, Tuplas y Métodos Funcionales

**Énfasis prioritario:** cómo procesar listas de elementos de la interfaz, tablas web y payloads de API.

#### Arreglos (`T[]` / `Array<T>`) y Tuplas (`[T, U]`)
- Inmutabilidad vs. mutación: métodos destructivos (`push`, `pop`, `shift`, `unshift`, `splice`, `sort`) vs. inmutables (`toSorted`, `toReversed`, `concat`, spread operator `...`).
- Tuplas etiquetadas (`type Coordenada = [lat: number, lng: number]`) y tuplas readonly (`as const`).

#### Métodos funcionales iterativos
- `map()`: transformar colecciones (ej. lista de filas HTML a objetos de datos).
- `filter()`: seleccionar subconjuntos según predicados booleanos.
- `find()` y `findIndex()`: búsqueda segura y manejo de `undefined`.
- `some()` y `every()`: assertions lógicas de listas completas.
- `reduce()`: agregaciones, conteos y construcción de mapas desde listas.
- `flatMap()` y `flat()`: aplanar estructuras anidadas.

#### Recorridos tradicionales e iterables
- `for...of` vs. `for` clásico vs. `forEach` (diferencias de rendimiento, legibilidad y comportamiento con `await`).

#### Colecciones avanzadas: `Set<T>` y `Map<K, V>`
- Deduplicación de elementos con `Set`.
- Ventajas de `Map` sobre objetos planos para colecciones dinámicas y claves no `string`.

> **Ejercicios Módulo 3:** 10 ejercicios (procesar tablas simuladas, eliminar duplicados, agrupar datos por categorías usando `reduce`).

---

### Módulo 4: Modelado de Datos, Funciones Avanzadas y POO en TypeScript

#### Objetos y prototipos en memoria
- Cadena de prototipos (`[[Prototype]]`) y métodos estáticos de `Object` (`keys`, `values`, `entries`, `assign`).
- Inmutabilidad: `Object.freeze` (runtime, superficial) vs. `readonly` y `as const` (tiempo de compilación).

#### Interfaces vs. Type Aliases
- Similitudes, diferencias técnicas y convenciones.
- Declaration merging en interfaces vs. uniones/tuplas en types.
- Extensión mediante `extends` vs. intersección (`&`).

#### Funciones profesionales
- Parámetros por defecto, opcionales (`?`) y rest parameters (`...args`).
- Sobrecarga de funciones (function overloads) para APIs polimórficas.
- Tipado explícito de `this` en cabeceras de función.

#### Programación Orientada a Objetos estricta (base de Page Object Models)
- Clases, constructores e inicialización de propiedades (parameter properties).
- Modificadores de acceso: `public`, `private`, `protected` de TS vs. campos privados `#` de ECMAScript.
- Clases abstractas (`abstract class`) vs. interfaces (`implements`).
- Getters y setters controlados.
- Construcción de un Page Object Model base tipado y reutilizable.

> **Ejercicios Módulo 4:** 8 ejercicios (diseño de clases de dominio, contratos de interfaces y un mini framework POM).

---

### Módulo 5: Asincronía, Concurrencia y Manejo Robusto de Errores

#### El modelo asíncrono moderno
- Del infierno de callbacks a `Promise<T>`.
- Estados de una promesa: `pending`, `fulfilled`, `rejected`.
- Sintaxis `async` / `await`: cómo el compilador la desazucara en promesas.

#### Patrones de concurrencia y orquestación
- `Promise.all`: ejecución paralela con fallo rápido.
- `Promise.allSettled`: esperar todas las operaciones independientemente de fallos (ideal para suites de pruebas independientes).
- `Promise.race` y `Promise.any`: manejo de timeouts y fallbacks.
- Simulación de reintentos con backoff exponencial.

#### Iteradores y generadores
- Protocolo Iterable e Iterator (`[Symbol.iterator]`).
- Funciones generadoras (`function*`) y `for await...of` para streaming de datos o paginación asíncrona de resultados de prueba.

#### Manejo tipado de errores
- Por qué `catch (error)` es `unknown` en TypeScript estricto.
- Jerarquía de excepciones: creación de clases `CustomError` extendiendo `Error` con propiedades de contexto (ej. `SelectorTimeoutError`, `ApiContractError`).
- El patrón funcional `Result<T, E>` / `Either` para evitar excepciones descontroladas en flujos de datos.

> **Ejercicios Módulo 5:** 10 ejercicios (implementar un pool de peticiones concurrentes, una función de retry genérica tipada y un pipeline con `Result`).

---

### Módulo 6: El Sistema de Tipos Intermedio

#### Uniones (`|`) e Intersecciones (`&`)
- Álgebra de conjuntos aplicada a tipos.

#### Estrategias de Type Narrowing (estrechamiento)
- Type guards primitivos: `typeof`, `instanceof` y el operador `in`.
- Discriminated unions (uniones discriminadas): modelado exhaustivo de estados (ej. `LoadingState | SuccessState<T> | ErrorState`).
- Type predicates personalizados (`function isSuccess(res: any): res is ApiResponse`).
- Assertion functions (`asserts condition`, `asserts val is string`).

#### Genéricos (Generics) desde la raíz
- Funciones genéricas (`function identity<T>(arg: T): T`).
- Interfaces y clases genéricas (ej. un wrapper de respuesta de API genérica `ApiResponse<T>`).
- Restricciones genéricas (`<T extends { id: string }>` y `<K extends keyof T>`).
- Parámetros por defecto en genéricos.

> **Ejercicios Módulo 6:** 10 ejercicios (construir un validador de respuestas HTTP tipado con discriminated unions y genéricos).

---

### Módulo 7: Manipulación y Metaprogramación a Nivel de Tipos (Nivel Avanzado)

#### Operadores de tipo
- `keyof`, `typeof` en contexto de tipos e indexed access types (`T[K]`, `T[K1][K2]`).

#### Mapped Types
- Sintaxis base: `{ [K in keyof T]: T[K] }`.
- Modificadores de mapeo (`+readonly`, `-readonly`, `+?`, `-?`).
- Remapeo de llaves con `as` y template literals (ej. generar getters automáticos ``get${Capitalize<string & K>}``).

#### Conditional Types
- Lógica ternaria en tipos (`T extends U ? X : Y`).
- Distributividad sobre uniones y cómo cancelarla con tuplas (`[T] extends [U]`).

#### El operador `infer`
- Extracción de tipos envueltos (desempaquetar promesas, extraer parámetros de funciones o tipos de retorno).

#### Template Literal Types
- Construcción de cadenas fuertemente tipadas: validación de formatos de rutas ``/api/v1/${string}``, eventos ``on${Capitalize<string>}`` o localizadores de test.

#### Reimplementación desde cero de los Utility Types de TS
- `Partial<T>`, `Required<T>`, `Readonly<T>`, `Pick<T, K>`, `Omit<T, K>`, `Record<K, V>`, `Exclude<T, U>`, `Extract<T, U>`, `NonNullable<T>`, `ReturnType<T>`, `Parameters<T>`, `Awaited<T>`.

> **Ejercicios Módulo 7:** 10 ejercicios de ingeniería de tipos de alta complejidad.

---

### Módulo 8: Arquitectura, Compilador y Técnicas de Nivel Experto

#### Varianza de tipos
- Covarianza (posiciones de salida/retorno), contravarianza (posiciones de entrada/parámetros bajo `strictFunctionTypes`), invarianza y bivarianza.
- Anotaciones explícitas de varianza (`in` / `out` en genéricos).

#### Tipado estructural vs. nominal (duck typing)
- Cómo evade TS el tipado nominal.
- Creación de branded types (tipos opacos con `unique symbol`) para evitar mezclar IDs de entidades (ej. `UserId` vs. `OrderId`) o monedas en pruebas financieras.

#### Configuración exhaustiva de `tsconfig.json` para producción
- `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitOverride`.
- Resolución de módulos (`node16`, `nodenext`, `bundler`).
- Project references y compilación incremental (`composite: true`, `incremental: true`).

#### Ambient declarations y module augmentation
- Archivos `.d.ts`.
- Extender interfaces de terceros o el entorno global con `declare global` y `declare module` (ej. añadir matchers personalizados a frameworks de testing).

#### Decoradores estándar de ECMAScript (Stage 3 / TS 5.0+)
- Diferencia con los antiguos `experimentalDecorators`.
- Creación de decoradores de método (ej. un decorador `@LogStep` o `@RetryOnFailure` para métodos de prueba).

#### Rendimiento del type-checker
- Diagnóstico del compilador (`tsc --extendedDiagnostics`).
- Identificar cuellos de botella: recursión infinita en tipos condicionales, uniones masivas e interfaces vs. intersecciones.

> **Ejercicios Módulo 8:** 6 ejercicios de nivel arquitectónico.

---

## Instrucciones de Ejecución

1. Redacta el contenido completo directamente en el archivo `typescript-ultimate-course.md`.
2. No omitas explicaciones ni uses comentarios del tipo `// TODO: agregar resto de casos`; cada tema debe quedar desarrollado con profundidad enciclopédica, pero con redacción ágil y directa.
3. Asegúrate de que cada ejemplo de código compile mentalmente sin errores bajo `--strict`, a menos que se indique explícitamente un error didáctico con el comentario `// @ts-expect-error`.
