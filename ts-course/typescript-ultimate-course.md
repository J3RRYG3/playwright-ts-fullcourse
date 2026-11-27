# TypeScript for SDETs: The Ultimate Course

A deep, practical TypeScript manual for manual QA engineers moving into test automation with Playwright. It assumes no prior programming experience: TypeScript is your first language, and you will not learn JavaScript separately.

## How to Use This Manual

- **Work in order.** Each module builds on the previous one.
- **Type every example yourself.** Copy-pasting teaches you less than typing and making mistakes.
- **Run every example.** Every `ts` block is self-contained. The first line comment tells you the file name to use.
- **Finish the exercises before you open the solutions.** Each solution is hidden inside a collapsible block.

> **Note:** Configuration files and terminal commands use `json` and `bash` blocks, because they are not TypeScript.

## Contents

- [Module 0: Development Environment, Tools, and Running Code Without Manual Compilation](#module-0-development-environment-tools-and-running-code-without-manual-compilation)
- [Module 1: Language Fundamentals, Memory, and the Execution Engine](#module-1-language-fundamentals-memory-and-the-execution-engine)
- [Module 2: Mastering Strings and Regular Expressions](#module-2-mastering-strings-and-regular-expressions)
- [Module 3: Arrays, Collections, Tuples, and Functional Methods](#module-3-arrays-collections-tuples-and-functional-methods)
- [Module 4: Data Modeling, Advanced Functions, and OOP in TypeScript](#module-4-data-modeling-advanced-functions-and-oop-in-typescript)
- [Module 5: Asynchrony, Concurrency, and Robust Error Handling](#module-5-asynchrony-concurrency-and-robust-error-handling)
- [Module 6: The Intermediate Type System](#module-6-the-intermediate-type-system)
- [Module 7: Type-Level Manipulation and Metaprogramming](#module-7-type-level-manipulation-and-metaprogramming)
- [Module 8: Architecture, the Compiler, and Expert Techniques](#module-8-architecture-the-compiler-and-expert-techniques)

---

## Module 0: Development Environment, Tools, and Running Code Without Manual Compilation

Before you write a single line of TypeScript, you need a working environment. This module builds the same setup a professional automation team uses: a reproducible project, a fast way to run code, a strict type checker and an editor that catches mistakes while you type.

> **Verified versions:** Every command and error message in this module was tested on macOS with Node.js 26.13.1, npm 11.20.0, TypeScript 7.0.2 and tsx 4.23.15 (November 2026).

### 0.1 Installing the Ecosystem

#### What Node.js Is

**Concept.** A computer's processor does not understand TypeScript or JavaScript. It only understands machine instructions. **Node.js** is a program that reads JavaScript and turns it into instructions your machine can run. Think of it as an interpreter at a conference: you speak JavaScript, the interpreter translates it for the processor in real time.

**Under the hood.** Node.js contains the **V8 engine** (the same engine inside Google Chrome) plus extra tools that a browser does not need, such as reading files, opening network connections and running programs. Module 1 explains V8 in depth.

**Why this matters for an SDET.** Playwright itself is a Node.js program. When you run `npx playwright test`, Node.js runs your tests, and Playwright uses Node.js to control the browsers.

#### What npm Is

**npm** (Node Package Manager) is installed together with Node.js. It does two jobs:

1. **Downloads packages:** code written by other people, such as TypeScript, Playwright or tsx.
2. **Runs project scripts:** shortcuts like `npm run test:unit`, which you will configure in section 0.3.

#### Choosing a Node.js Version

Node.js releases a new major version every six months. **Even-numbered versions** (22, 24, 26…) become **LTS** (Long-Term Support): they receive security fixes for about three years, so companies use them. Odd-numbered versions are short-lived.

For this course, use **Node.js 24 or later**. These versions can run TypeScript files directly, which section 0.2 explains.

Check what you have:

```bash
node -v
npm -v
```

Expected output (your numbers may be higher):

```bash
v26.13.1
11.20.0
```

#### Installing Node.js

There are two common ways to install Node.js.

| Method | How | Pros | Cons |
|---|---|---|---|
| **Official installer** | Download the LTS installer from [nodejs.org](https://nodejs.org) | Simple | Global installs (`npm install -g`) fail with `EACCES` on macOS |
| **nvm** (Node Version Manager) | Follow the install steps at [github.com/nvm-sh/nvm](https://github.com/nvm-sh/nvm) | Switch versions per project, no permission errors | One extra tool to learn |

If you use nvm, install the latest LTS version with:

```bash
nvm install --lts
nvm use --lts
```

> **Why `EACCES` happens:** The official installer puts global packages in `/usr/local/lib/node_modules`, a system folder that belongs to the administrator. When you run `npm install -g typescript`, npm tries to write there as your user and macOS refuses. Do not fix it with `sudo`: that leaves files owned by the administrator and causes more permission errors later. In this course you install everything **locally**, inside the project, so the problem never appears.

#### Initializing the Project

Create a folder for your practice code and initialize it:

```bash
mkdir ts-sdet-lab
cd ts-sdet-lab
npm init -y
```

`npm init` creates `package.json`, the identity card of your project. The `-y` flag accepts all the default answers.

Now tell Node.js that your project uses **ES modules**, the modern `import`/`export` syntax:

```bash
npm pkg set type=module
```

This adds `"type": "module"` to `package.json`. Without it, Node.js treats your files as **CommonJS**, the older module system based on `require()`. You will learn the difference in detail in Module 8. For now, the practical reason is that some modern features, such as `await` at the top level of a file (Module 5), only work in ES modules.

#### Installing TypeScript Locally

```bash
npm install -D typescript @types/node tsx
```

| Package | What it is |
|---|---|
| `typescript` | The TypeScript compiler, `tsc`. It checks your types. |
| `@types/node` | Type descriptions for Node.js features such as `process`, `node:fs` or `node:test`. Without them, TypeScript does not know these features exist. |
| `tsx` | A fast tool that runs `.ts` files directly. Section 0.2 explains it. |

**What this command changes, under the hood:**

1. **`node_modules/`** receives the downloaded code of these three packages and everything they depend on.
2. **`package.json`** gets a `devDependencies` section:

   ```json
   {
     "devDependencies": {
       "@types/node": "^26.6.11",
       "tsx": "^4.23.15",
       "typescript": "^7.0.2"
     }
   }
   ```

3. **`package-lock.json`** records the exact version of every package that was installed, including the hidden dependencies.

**Three details that matter in a professional team:**

- **`-D` (dev dependency).** These packages are tools for developing and testing, not code your product ships to users. Playwright, TypeScript and test tools always go in `devDependencies`.
- **The caret `^`.** `^7.0.2` means "any version 7.x.x that is 7.0.2 or newer". npm can update minor and patch versions, but never jumps to version 8, which could break your code.
- **`package-lock.json` must be committed to Git.** It guarantees that every teammate and every CI pipeline installs exactly the same versions. In CI, use `npm ci` instead of `npm install`: it installs exactly what the lock file says, and fails if `package.json` and the lock file disagree.

> **SDET use case: "It works on my machine."** A test suite that passes locally and fails in CI is often caused by different package versions. A committed `package-lock.json` plus `npm ci` removes that whole category of flaky failures.

#### How `npx` Finds Local Tools

Each package that provides a command puts a small launcher in `node_modules/.bin/`. Your terminal does not look there, so `tsc` alone fails with `command not found`.

`npx` solves it: it searches `node_modules/.bin/` first and runs the local version.

```bash
npx tsc -v
```

```bash
Version 7.0.2
```

---

### 0.2 Running Code Without a Manual Build Step

#### What the TypeScript Compiler Does

**Concept.** TypeScript is JavaScript **plus types**. Types are labels that describe what kind of value a variable can hold, such as `string` or `number`. The compiler, `tsc`, reads those labels and warns you when the code breaks its own promises, before you ever run it.

**Under the hood.** When `tsc` processes a file, it goes through five stages:

1. **Scanner:** splits the text into tokens, such as `const`, `tester`, `:`, `User`.
2. **Parser:** builds an **AST** (Abstract Syntax Tree), a tree that represents the structure of your code.
3. **Binder:** connects every name to its declaration, so it knows which `tester` you mean.
4. **Checker:** compares every value against its type. This is where type errors come from.
5. **Emitter:** writes plain JavaScript files (`.js`), because Node.js and browsers run JavaScript, not TypeScript.

The emitter performs **type erasure**: it deletes every type. This TypeScript file:

```ts
// src/user.ts
interface User {
  name: string;
  age: number;
}

function describeUser(user: User): string {
  return `${user.name} is ${user.age} years old`;
}

const tester: User = { name: "Ana", age: 31 };
console.log(describeUser(tester));
```

Becomes this JavaScript file when `tsc` compiles it:

```js
function describeUser(user) {
    return `${user.name} is ${user.age} years old`;
}
const tester = { name: "Ana", age: 31 };
console.log(describeUser(tester));
export {};
```

The `interface` and every `: string`, `: User` annotation are gone.

> **Key insight for SDETs: types do not exist at runtime.** TypeScript checks your **code**, never your **data**. If you declare that an API returns `{ id: number }` and the real API returns `{ id: "abc" }`, TypeScript cannot notice, because when the test runs, the types have already been erased. Validating real data is a runtime job, and you will learn how to do it with `unknown` (Module 1), type guards (Module 6) and schema validation.

#### Why You Do Not Compile Manually While Learning

Compiling with `tsc` produces one `.js` file per `.ts` file, plus optional `.d.ts` and `.map` files. For a product that ships to production, that is necessary. For learning and for test projects, it only adds clutter and a slow two-step cycle: edit, compile, run, repeat.

Instead, modern tools **transform the file in memory** and run it immediately. Nothing is written to disk.

#### Three Ways to Run a `.ts` File

##### 1. Node.js, natively

```bash
node src/index.ts
```

**How it works.** Since Node.js 23.6 (and 22.18), Node.js includes **type stripping**: before running the file, it replaces every type annotation with blank spaces. Because the code keeps its original line and column positions, error messages point to the exact place in your `.ts` file without any extra mapping.

**Limitation.** Type stripping only works for syntax that can be **erased** without changing what the program does. Some TypeScript features generate real JavaScript code, so Node.js refuses them:

- `enum`
- `namespace` with code inside
- parameter properties, such as `constructor(private page: Page)`
- the old `import x = require("x")` syntax

```ts
// src/enum-demo.ts
enum Browser {
  Chromium = "chromium",
  Firefox = "firefox",
}

console.log(Browser.Chromium);
```

```bash
node src/enum-demo.ts
```

```bash
SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript enum is not supported in strip-only mode
```

##### 2. tsx (TypeScript Execute)

```bash
npx tsx src/index.ts
```

**How it works.** tsx uses **esbuild**, an extremely fast compiler written in Go, to transform the whole file to JavaScript in memory, and then hands it to Node.js. Because it really transforms the code instead of only erasing types, it supports **all** TypeScript syntax, including `enum` and parameter properties.

```bash
npx tsx src/enum-demo.ts
```

```bash
chromium
```

tsx also has a **watch mode** that re-runs the file every time you save it:

```bash
npx tsx watch src/index.ts
```

##### 3. ts-node (legacy)

`ts-node` was the standard tool for years, and you will see it in many older tutorials. It uses TypeScript's own compiler internally, so it also checks types while running, which makes it noticeably slower.

> **Compatibility warning:** ts-node 10.9.2, its latest release, **does not work with TypeScript 7**. It depends on TypeScript's old JavaScript API, which TypeScript 7 no longer provides. With TypeScript 7 installed, it crashes immediately:
>
> ```bash
> TypeError: Cannot read properties of undefined (reading 'fileExists')
> ```
>
> If a tutorial uses `ts-node file.ts`, replace it with `npx tsx file.ts`.

##### Comparison

| Runner | Supports all TS syntax | Checks types | Speed | Use it for |
|---|---|---|---|---|
| `node file.ts` | ❌ Only erasable syntax | ❌ | Fastest | Quick scripts without `enum` or parameter properties |
| `npx tsx file.ts` | ✅ | ❌ | Very fast | **The default runner in this course** |
| `ts-node file.ts` | ✅ | ✅ | Slow | Nothing new: legacy projects on TypeScript 6 or older |

#### The Most Important Rule: Running Is Not Checking

Neither `node` nor `tsx` checks types. They erase or transform them and run the code, even if it is wrong. Look at this file:

```ts
// src/typo.ts
function add(a: number, b: number): number {
  return a + b;
}

// @ts-expect-error: a string is passed where a number is expected
console.log(add("5", 10));
```

```bash
node src/typo.ts
```

```bash
510
```

The program runs and prints `510` instead of `15`: JavaScript joined the text `"5"` with the number `10` instead of adding them. In a test, that kind of silent bug produces a wrong assertion that may still pass.

> **Note:** The `// @ts-expect-error` comment tells TypeScript "I know the next line has a type error, it is intentional". This manual uses it whenever an example shows a mistake on purpose. Remove it and run `npx tsc` to see the real error:
>
> ```bash
> src/typo.ts(6,17): error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
> ```

So every professional TypeScript workflow has **two separate steps**:

| Step | Command | What it does |
|---|---|---|
| Run | `npx tsx file.ts` | Executes the code |
| Check | `npx tsc` | Reads every file in the project and reports type errors, without running anything |

> **Note:** Do not pass a file name to `tsc` (as in `npx tsc src/typo.ts`) in a project that has a `tsconfig.json`. TypeScript 7 stops with `error TS5112: tsconfig.json is present but will not be loaded if files are specified on commandline`. Run `npx tsc` alone: it reads the list of files from `tsconfig.json`.

---

### 0.3 Project Scripts in `package.json`

Typing long commands is slow and error-prone. **npm scripts** give them short, shared names. Add them with `npm pkg set`:

```bash
npm pkg set scripts.start="tsx src/index.ts"
npm pkg set scripts.dev="tsx watch src/index.ts"
npm pkg set scripts.typecheck="tsc"
npm pkg set scripts.test:unit="node --test"
```

Your `package.json` now contains:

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

Run any of them with `npm run <name>`:

```bash
npm run start
npm run typecheck
npm run test:unit
```

To list every available script, run `npm run` alone.

**Under the hood.** When npm runs a script, it temporarily adds `node_modules/.bin/` to the `PATH`, the list of folders your terminal searches for commands. That is why inside a script you write `tsx` and `tsc`, without `npx`.

| Script | Purpose |
|---|---|
| `start` | Runs the main file once |
| `dev` | Runs the main file again every time you save |
| `typecheck` | Checks the types of the whole project |
| `test:unit` | Runs unit tests with Node.js's built-in test runner |

#### Your First Unit Test

Node.js includes a test runner, `node:test`, and an assertion library, `node:assert`. `node --test` automatically finds files whose names end in `.test.ts` (and other patterns such as `.test.js`), and it runs `.ts` files with type stripping.

Create a function to test:

```ts
// src/price.ts
export function parsePrice(text: string): number {
  const digits: string = text.replace(/[^0-9.]/g, "");
  return Number(digits);
}
```

Then its test:

```ts
// tests/unit/price.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { parsePrice } from "../../src/price.ts";

test("parsePrice removes the currency symbol and thousands separator", () => {
  assert.equal(parsePrice("$ 1,250.50 USD"), 1250.5);
});

test("parsePrice handles a value without decimals", () => {
  assert.equal(parsePrice("€300"), 300);
});
```

```bash
npm run test:unit
```

```bash
✔ parsePrice removes the currency symbol and thousands separator (0.79ms)
✔ parsePrice handles a value without decimals (0.18ms)
ℹ tests 2
ℹ pass 2
ℹ fail 0
```

> **Note:** The output in this manual is shortened. The real output includes more summary lines, and the times in parentheses change on every run.

> **Note:** The import uses the real file extension: `"../../src/price.ts"`. Node.js needs the exact file name to find it, and the `allowImportingTsExtensions` option in section 0.5 tells TypeScript that this is allowed.

> **SDET use case: the CI quality gate.** A typical pipeline runs these commands in order, and stops at the first failure:
>
> ```bash
> npm ci
> npm run typecheck
> npm run test:unit
> npx playwright test
> ```
>
> Type errors are caught in seconds, before the slow browser tests even start.

---

### 0.4 VS Code as a Professional IDE

#### Essential Extensions

Install each extension from the Extensions panel (`Cmd + Shift + X`), or from the terminal with the `code` command.

> **Note:** If `code` is not found, open VS Code, press `Cmd + Shift + P` and run **Shell Command: Install 'code' command in PATH**.

##### ESLint (`dbaeumer.vscode-eslint`)

```bash
code --install-extension dbaeumer.vscode-eslint
```

**What it does.** ESLint is a **linter**: it reads your code and reports dangerous patterns that are legal but almost always mistakes. The extension shows those warnings directly in the editor.

**Why it matters for SDETs.** The most common bug in Playwright tests is a **missing `await`**: `page.click("#submit")` without `await` starts the click but does not wait for it, so the next line runs too early. The test sometimes passes and sometimes fails: a **flaky test**. The type checker does not report this. The ESLint rule `@typescript-eslint/no-floating-promises` does:

```bash
2:1  error  Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicitly marked as ignored with the `void` operator  @typescript-eslint/no-floating-promises
```

> **Compatibility warning:** The extension only runs ESLint; your project also needs the `eslint` and `typescript-eslint` packages. As of November 2026, `typescript-eslint` 8.74.0 supports TypeScript versions **below 6.1**, so `npm install` fails with `ERESOLVE` in a project that uses TypeScript 7. Install the extension now; this manual configures ESLint once `typescript-eslint` supports TypeScript 7. Until then, the strict settings in section 0.5 and careful review of every `await` are your safety net.

##### Prettier (`esbenp.prettier-vscode`)

```bash
code --install-extension esbenp.prettier-vscode
```

**What it does.** Prettier is a **code formatter**: it rewrites spacing, line breaks, quotes and commas into one consistent style every time you save.

**Why it matters.** In a team, formatting debates and noisy diffs disappear. A pull request then shows only real logic changes, which makes code review faster and safer.

Install it in the project too, so the whole team uses the same version, and create its configuration file:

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

Save that file as `.prettierrc` in the root of the project.

##### Error Lens (`usernamehw.errorlens`)

```bash
code --install-extension usernamehw.errorlens
```

**What it does.** It shows each error and warning as text at the end of the line where it happens, instead of only a red underline that you must hover over.

**Why it matters.** You see type errors the moment you type them, which shortens the feedback loop from minutes (running the test) to seconds.

##### Pretty TypeScript Errors (`yoavbls.pretty-ts-errors`)

```bash
code --install-extension yoavbls.pretty-ts-errors
```

**What it does.** It reformats TypeScript error messages with syntax highlighting and line breaks.

**Why it matters.** Errors about complex types, such as Playwright fixtures or API response types, can be dozens of lines long. This extension makes them readable.

##### Playwright Test for VSCode (`ms-playwright.playwright`)

```bash
code --install-extension ms-playwright.playwright
```

**What it does.** The official Playwright extension, made by Microsoft. It adds:

- A ▶️ button next to each test to run or debug it.
- A **Test Explorer** panel that lists every test in the project.
- **Record new**: records your actions in a browser and generates test code.
- **Pick locator**: click an element on the page to get a reliable locator for it.
- A **Show browser** option to watch the test run.

**Why it matters.** It replaces many terminal commands and makes debugging a failing test much faster.

#### Workspace Settings: `.vscode/settings.json`

Create a `.vscode` folder in the root of the project, and inside it a `settings.json` file. These settings apply only to this project and are shared with your team through Git.

```json
{
  // Format the file with Prettier every time you save it.
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",

  // On save: apply ESLint fixes and sort/remove unused imports.
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "explicit"
  },

  // Inlay hints: show inferred types inside the code, in gray.
  "editor.inlayHints.enabled": "on",
  "typescript.inlayHints.variableTypes.enabled": true,
  "typescript.inlayHints.parameterNames.enabled": "literals",
  "typescript.inlayHints.functionLikeReturnTypes.enabled": true,
  "typescript.inlayHints.parameterTypes.enabled": true,

  // When you move or rename a file, update every import that points to it.
  "typescript.updateImportsOnFileMove.enabled": "always"
}
```

> **Note:** VS Code allows `//` comments in its settings files, even though normal JSON does not.

| Setting | Effect |
|---|---|
| `editor.formatOnSave` | Formats the file on every save |
| `editor.defaultFormatter` | Makes Prettier the formatter, instead of VS Code's built-in one |
| `source.fixAll.eslint` | Applies automatic ESLint fixes on save, once ESLint is configured |
| `source.organizeImports` | Sorts imports and removes the ones you no longer use |
| `editor.inlayHints.enabled` | Turns on gray hints inside the code |
| `variableTypes` | Shows the type TypeScript inferred for each variable, such as `: number` |
| `parameterNames` | Shows parameter names next to literal arguments, such as `add(a: 5, b: 10)` |
| `functionLikeReturnTypes` | Shows the inferred return type of each function |
| `parameterTypes` | Shows the inferred types of callback parameters |
| `updateImportsOnFileMove` | Fixes import paths automatically when files move |

Inlay hints are especially useful while you learn: they show you what TypeScript **infers** without you writing it, a topic you will study in Module 1.

#### Recommended Extensions for the Team: `.vscode/extensions.json`

When a teammate opens the project, VS Code suggests installing these extensions automatically.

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

### 0.5 The Base `tsconfig.json`, Line by Line

`tsconfig.json` tells the TypeScript compiler **which files to check** and **which rules to apply**. Create it in the root of the project with this content:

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

> **Note:** You could generate a starting file with `npx tsc --init`, but TypeScript 7 generates a template with very strict options (`verbatimModuleSyntax`, `exactOptionalPropertyTypes`) and `"types": []`, which produces confusing errors for beginners. Writing the file yourself, line by line, is clearer.

#### `"target": "ES2022"`

**What it means.** The version of JavaScript your code is written for. JavaScript, officially called **ECMAScript**, gets a new version every year: ES2020, ES2021, ES2022…

**What it controls.**

1. **Which built-in features TypeScript knows about.** With `ES2022`, TypeScript knows that `array.at(-1)` exists. With an older target, it would report an error.
2. **What `tsc` would rewrite when emitting.** If your code used syntax newer than the target, `tsc` would convert it into older, equivalent code.

**Why ES2022.** Every Node.js version from 18 onward supports ES2022 completely, so nothing needs rewriting. ES2022 also includes features you will use in this course: top-level `await`, `#private` class fields and `.at()`.

#### `"module": "NodeNext"`

**What it means.** Which module system your files use, so that TypeScript checks your `import` and `export` statements correctly.

**How it decides.** With `NodeNext`, TypeScript follows the same rules as Node.js itself: it reads the `"type"` field of your `package.json`. Since you set `"type": "module"`, every `.ts` file is an **ES module**.

#### `"moduleResolution": "NodeNext"`

**What it means.** The rules TypeScript uses to **find** the file behind each `import`.

**The rule that surprises beginners.** In an ES module, a relative import must include the **file extension**, exactly as Node.js requires:

```ts
// src/index.ts
import { parsePrice } from "./price.ts";

const label: string = "$ 1,250.50 USD";
console.log(`${label} -> ${parsePrice(label)}`);
```

If you write `"./price"` without the extension, both tools fail:

```bash
error TS2835: Relative import paths need explicit file extensions in ECMAScript imports when '--moduleResolution' is 'node16' or 'nodenext'. Did you mean './price.js'?
```

```bash
Error [ERR_MODULE_NOT_FOUND]: Cannot find module '.../src/price' imported from .../src/index.ts
```

> **Note:** TypeScript's error suggests `./price.js`, the name the file would have after compiling. Because this project never compiles, use `./price.ts`, the file that really exists.

#### `"strict": true`

**What it means.** It turns on a whole family of safety checks at once. The most important ones:

| Check | What it prevents |
|---|---|
| `noImplicitAny` | Variables and parameters whose type TypeScript cannot determine |
| `strictNullChecks` | Using a value that could be `null` or `undefined` without checking it first |
| `strictFunctionTypes` | Passing a function with incompatible parameter types |
| `strictPropertyInitialization` | Class properties that are declared but never given a value |
| `useUnknownInCatchVariables` | Treating a caught error as if you knew its type (Module 5) |
| `alwaysStrict` | JavaScript's legacy "sloppy mode" behavior |

**Why it matters for SDETs.** `strictNullChecks` alone prevents the most common runtime crash: `Cannot read properties of undefined`. In a test suite, that crash often appears when an element or an API field is missing, and it hides the real cause of the failure.

#### `"noImplicitAny": true`

**What it means.** Every value must have a known type. If TypeScript cannot determine it, it reports an error instead of silently using `any`, a type that turns off all checking.

```ts
// src/implicit-any.ts
// @ts-expect-error: parameter 'name' has no type, so it would silently become 'any'
function greet(name) {
  return "Hello, " + name;
}

console.log(greet("Ana"));
```

Without `// @ts-expect-error`, `npx tsc` reports:

```bash
error TS7006: Parameter 'name' implicitly has an 'any' type.
```

> **Note:** `strict: true` already includes `noImplicitAny`. Writing it explicitly documents the decision and keeps it active even if someone later disables `strict`.

#### `"types": ["node"]`

Loads the Node.js type descriptions from `@types/node`. Since TypeScript 6, the default value is an empty list, so without this line TypeScript does not know `process`, `node:test` or `node:assert`:

```bash
error TS2591: Cannot find name 'node:test'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig.
```

#### `"noEmit": true`

`tsc` only checks types and never writes `.js` files. Your runners (`tsx`, `node`, Playwright) execute the `.ts` files directly, so compiled files would only add clutter.

#### `"allowImportingTsExtensions": true`

Allows imports that end in `.ts`, such as `import { parsePrice } from "./price.ts"`. TypeScript only accepts this option together with `noEmit`, because compiled `.js` files would point to `.ts` files that no longer exist.

#### `"skipLibCheck": true`

Skips checking the type description files (`.d.ts`) inside `node_modules`. Those files belong to other people's packages; checking them slows every run and can report errors you cannot fix.

#### `"include": ["src/**/*", "tests/**/*"]`

The files TypeScript checks. `**` means "any folder, at any depth", and `*` means "any file".

#### Checking the Final Configuration

To see the configuration TypeScript really uses, including options it adds automatically, run:

```bash
npx tsc --showConfig
```

---

### Module 0 Exercises

Five exercises. Create each file inside your `ts-sdet-lab` project, solve it, and check the expected results before you open the solution.

#### Exercise 1: Environment Preflight Check

Automation pipelines often start with a **preflight check**: a script that verifies the environment before running anything, so failures are clear instead of mysterious.

Create `src/preflight.ts` with:

1. A function `isAtLeast(version: string, minimum: string): boolean` that compares two versions in the format `major.minor.patch` and returns `true` if `version` is equal to or newer than `minimum`.
2. Code that checks the current Node.js version (`process.versions.node`) against `"24.0.0"`:
   - If it is supported, print `✔ Node.js <version> is supported`.
   - If not, print `✘ Node.js <version> is too old. Install 24.0.0 or later.` and set `process.exitCode = 1`, so CI marks the step as failed.

**Expected results:**

| Call | Result |
|---|---|
| `isAtLeast("26.13.1", "24.0.0")` | `true` |
| `isAtLeast("24.0.0", "24.0.0")` | `true` |
| `isAtLeast("23.11.0", "24.0.0")` | `false` |
| `isAtLeast("24.10.0", "24.9.5")` | `true` (10 > 9 as numbers, even though `"10" < "9"` as text) |
| `npx tsx src/preflight.ts` on Node.js 26.13.1 | `✔ Node.js 26.13.1 is supported` |

<details>
<summary>Solution</summary>

```ts
// src/preflight.ts
import assert from "node:assert/strict";

const MINIMUM_NODE_VERSION: string = "24.0.0";

function isAtLeast(version: string, minimum: string): boolean {
  // "26.13.1" -> [26, 13, 1]. Converting to numbers is essential:
  // as text, "10" < "9" because "1" comes before "9".
  const current: number[] = version.split(".").map(Number);
  const required: number[] = minimum.split(".").map(Number);

  for (let i: number = 0; i < 3; i++) {
    // "?? 0" treats a missing part, as in "24.1", as 0.
    const a: number = current[i] ?? 0;
    const b: number = required[i] ?? 0;

    if (a > b) return true;
    if (a < b) return false;
    // Equal: compare the next part.
  }

  return true; // Every part is equal.
}

// Self-checks: if any assertion fails, the script stops with an error.
assert.equal(isAtLeast("26.13.1", "24.0.0"), true);
assert.equal(isAtLeast("24.0.0", "24.0.0"), true);
assert.equal(isAtLeast("23.11.0", "24.0.0"), false);
assert.equal(isAtLeast("24.10.0", "24.9.5"), true);

const nodeVersion: string = process.versions.node;

if (isAtLeast(nodeVersion, MINIMUM_NODE_VERSION)) {
  console.log(`✔ Node.js ${nodeVersion} is supported`);
} else {
  console.log(`✘ Node.js ${nodeVersion} is too old. Install ${MINIMUM_NODE_VERSION} or later.`);
  // exitCode lets the script finish normally but reports failure to the shell and to CI.
  process.exitCode = 1;
}
```

</details>

#### Exercise 2: Running Is Not Checking

This file has two bugs. Copy it to `src/buggy.ts` without changing anything:

```ts
// src/buggy.ts
// @ts-nocheck: remove this line during the exercise
function add(a: number, b: number): number {
  return a + b;
}

function greet(name) {
  return "Hello, " + name;
}

console.log(add("5", 10));
console.log(greet("Ana"));
```

1. **Predict** the output before you run it.
2. Run `npx tsx src/buggy.ts` and compare with your prediction.
3. Delete the `// @ts-nocheck` line and run `npx tsc`. Write down each error code.
4. Fix both bugs, so the file prints `15` and `Hello, Ana`, and `npx tsc` reports no errors.

**Expected results:**

| Step | Result |
|---|---|
| Step 2 | `510` and `Hello, Ana` |
| Step 3 | `TS2345` (a string passed as a number) and `TS7006` (`name` implicitly has type `any`) |
| Step 4 | `15`, `Hello, Ana`, and `npx tsc` finishes without output |

<details>
<summary>Solution</summary>

`add("5", 10)` prints `510`, because when one side of `+` is text, JavaScript joins instead of adding. The program does not crash, which makes this kind of bug dangerous. Only `tsc` detects it.

```ts
// src/buggy.ts
function add(a: number, b: number): number {
  return a + b;
}

// Fix TS7006: give the parameter an explicit type.
function greet(name: string): string {
  return "Hello, " + name;
}

// Fix TS2345: pass a number, not the text "5".
console.log(add(5, 10));
console.log(greet("Ana"));
```

</details>

#### Exercise 3: A Professional Script Set

Configure the scripts of your project so that a teammate can work with only these commands:

| Command | Must do |
|---|---|
| `npm run start` | Run `src/index.ts` once with tsx |
| `npm run dev` | Run `src/index.ts` with tsx and re-run it on every save |
| `npm run typecheck` | Check the types of the whole project |
| `npm run test:unit` | Run the unit tests with Node.js's test runner |
| `npm run check` | Run `typecheck` and then `test:unit`, and stop if the first one fails |

**Expected results:**

- `npm run` lists the five scripts.
- `npm run check` prints the output of `tsc` and then the test results.
- If you add a type error to any file, `npm run check` stops before running the tests.

<details>
<summary>Solution</summary>

```bash
npm pkg set scripts.start="tsx src/index.ts"
npm pkg set scripts.dev="tsx watch src/index.ts"
npm pkg set scripts.typecheck="tsc"
npm pkg set scripts.test:unit="node --test"
npm pkg set scripts.check="npm run typecheck && npm run test:unit"
```

Resulting `scripts` section:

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

`&&` runs the second command **only if the first one succeeds**. If `tsc` finds errors, it exits with a failure code, and the tests never start. That is the same fail-fast logic a CI pipeline uses.

</details>

#### Exercise 4: Normalizing UI Text, With Unit Tests

Text read from a web page rarely matches the expected value exactly. It often contains leading or trailing spaces, line breaks, tabs, and **non-breaking spaces** (`\u00A0`, the HTML `&nbsp;`), which look like normal spaces but make a strict comparison fail.

1. Create `src/normalize-text.ts` with an exported function `normalizeText(raw: string): string` that:
   - Removes spaces at the start and the end.
   - Replaces every run of whitespace (spaces, tabs, line breaks, non-breaking spaces) with a single normal space.
2. Create `tests/unit/normalize-text.test.ts` with at least four tests.
3. Run `npm run test:unit` and `npm run typecheck`.

**Expected results:**

| Input | Output |
|---|---|
| `"  Add to cart  "` | `"Add to cart"` |
| `"Total:\n\t$ 59.99"` | `"Total: $ 59.99"` |
| `"Price\u00A0per\u00A0month"` | `"Price per month"` |
| `"   "` | `""` |

<details>
<summary>Solution</summary>

```ts
// src/normalize-text.ts
export function normalizeText(raw: string): string {
  // \s matches every whitespace character: space, tab (\t), line break (\n),
  // carriage return (\r) and non-breaking space (\u00A0).
  // \s+ matches a run of one or more of them; the g flag replaces every run.
  return raw.replace(/\s+/g, " ").trim();
}
```

```ts
// tests/unit/normalize-text.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeText } from "../../src/normalize-text.ts";

test("removes leading and trailing spaces", () => {
  assert.equal(normalizeText("  Add to cart  "), "Add to cart");
});

test("collapses line breaks and tabs into a single space", () => {
  assert.equal(normalizeText("Total:\n\t$ 59.99"), "Total: $ 59.99");
});

test("converts non-breaking spaces into normal spaces", () => {
  assert.equal(normalizeText("Price\u00A0per\u00A0month"), "Price per month");
});

test("returns an empty string for whitespace-only input", () => {
  assert.equal(normalizeText("   "), "");
});
```

Expected output of `npm run test:unit`:

```bash
✔ removes leading and trailing spaces (0.75ms)
✔ collapses line breaks and tabs into a single space (0.13ms)
✔ converts non-breaking spaces into normal spaces (0.09ms)
✔ returns an empty string for whitespace-only input (0.08ms)
ℹ pass 4
ℹ fail 0
```

If you also kept the `parsePrice` tests from section 0.3, the runner reports 6 tests instead of 4.

</details>

#### Exercise 5: Diagnose a Broken Setup

A teammate's project fails, and you must fix it. Set it up in your lab like this:

1. In `tsconfig.json`, delete the line `"types": ["node"],`.
2. Create these two files:

```ts
// src/locators.ts
export const LOGIN_BUTTON: string = "#login";
```

```ts
// src/broken.ts
// @ts-nocheck: remove this line during the exercise
import { LOGIN_BUTTON } from "./locators";

enum Environment {
  Staging = "staging",
  Production = "production",
}

console.log(`Clicking ${LOGIN_BUTTON} on ${Environment.Staging}`);
console.log(`Node.js version: ${process.version}`);
```

3. Delete the `// @ts-nocheck` line, then run `npx tsc` and `node src/broken.ts`.
4. For each problem, write down the error and its cause, and fix it.

**Rules for the fix:**

- The file must run with `node src/broken.ts`, without tsx.
- `npx tsc` must finish without errors.
- The output must not change.

**Expected results:**

| Problem | Error |
|---|---|
| Missing Node.js types | `TS2591: Cannot find name 'process'` |
| Import without extension | `TS2835` from `tsc`, and `ERR_MODULE_NOT_FOUND` from Node.js |
| `enum` under native Node.js | `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX` |

> **Note:** `tsc` reports every type error at once, but Node.js stops at the first error it finds. It reports the `enum` first; you only see `ERR_MODULE_NOT_FOUND` after you fix the `enum`. This is another reason to run `npx tsc` before running the code.

After the fix, `node src/broken.ts` prints:

```bash
Clicking #login on staging
Node.js version: v26.13.1
```

(The second line shows your own Node.js version.)

<details>
<summary>Solution</summary>

1. **Restore `"types": ["node"]`** in `tsconfig.json`. Since TypeScript 6, no Node.js types load unless you list them.
2. **Add the file extension** to the import: `"./locators.ts"`. In ES modules, Node.js requires the exact file name, and TypeScript enforces the same rule under `NodeNext`.
3. **Replace the `enum`.** Native Node.js only erases types, and an `enum` generates real code. An object marked `as const` gives the same result with erasable syntax only. Module 4 explains `as const` in depth.

```ts
// src/broken.ts
import { LOGIN_BUTTON } from "./locators.ts";

// "as const" makes every property read-only, and keeps its exact value
// ("staging") as its type instead of the general type string.
const Environment = {
  Staging: "staging",
  Production: "production",
} as const;

console.log(`Clicking ${LOGIN_BUTTON} on ${Environment.Staging}`);
console.log(`Node.js version: ${process.version}`);
```

**Alternative:** keep the `enum` and run the file with `npx tsx src/broken.ts`. That breaks the rule "must run with `node`", but it is a valid choice in a real project that uses tsx.

> **Tip:** TypeScript has an option that warns you about non-erasable syntax while you type: `"erasableSyntaxOnly": true`. With it, writing `enum` reports `error TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled.` This course does not enable it, because later modules use parameter properties (Module 4) and you will run those examples with tsx.

</details>

---

## Module 1: Language Fundamentals, Memory, and the Execution Engine

This module explains what really happens when your code runs: how the machine stores values, in what order it executes instructions, and how TypeScript's type system protects you before anything runs. Every later topic in this manual, from Playwright's `await` to generics, builds on these mechanics.

> **How to run this module's examples:** Create a `src/module-1/` folder in your `ts-sdet-lab` project. Run each file with `npx tsx src/module-1/<file>.ts`, unless the example says otherwise.

### 1.0 The Building Blocks You Need First

Before diving into the engine, you need four pieces of syntax. Each one is explained in depth later; this is only enough to read the examples.

```ts
// src/module-1/building-blocks.ts

// 1. A variable: a name for a value. "const" means it cannot be reassigned.
const browserName: string = "chromium";

// 2. "let" declares a variable that can be reassigned.
let retries: number = 0;
retries = retries + 1;

// 3. A function: a named block of code that receives inputs (parameters)
//    and gives back an output (return value).
function buildTitle(page: string, attempt: number): string {
  return `${page} - attempt ${attempt}`;
}

// 4. An object: a group of named values (properties).
const testCase: { id: number; title: string } = {
  id: 101,
  title: "Login with valid credentials",
};

console.log(browserName, retries);
console.log(buildTitle("Login", retries));
console.log(testCase.title);
```

```bash
chromium 1
Login - attempt 1
Login with valid credentials
```

- `: string`, `: number` after a name is a **type annotation**: a promise about what kind of value the name holds.
- The text between backticks (`` ` ``) is a **template literal**: `${...}` inserts a value inside the text.
- `console.log` prints values to the terminal.

---

### 1.1 Anatomy of the Runtime

#### Node.js and the V8 Engine

**Concept.** Picture a factory. **V8** is the engine room: it takes your JavaScript and turns it into machine instructions. **Node.js** is the rest of the factory built around that engine: the loading docks (network), the warehouse (file system), the clock (timers), and the logistics department (**libuv**, a library that talks to the operating system and handles everything that involves waiting).

**Under the hood.** V8 does not translate your whole program at once. It uses a technique called **JIT** (Just-In-Time compilation):

1. The **parser** reads the code and builds an AST, a tree that represents its structure.
2. **Ignition**, V8's interpreter, converts the AST into **bytecode**, a compact set of instructions, and starts running it immediately.
3. While the code runs, V8 watches which functions are called most often (**hot** functions). It compiles them into optimized machine code with its faster compilers: **Sparkplug**, **Maglev** and **TurboFan**.
4. The optimized code relies on assumptions, such as "this function always receives numbers". If an assumption breaks, V8 **deoptimizes**: it throws away the optimized code and goes back to bytecode.

The key fact for everything that follows: **V8 runs your JavaScript on a single thread.** A thread is a single line of execution; one thread means only one piece of your code runs at any moment. Waiting operations, such as network requests or timers, are handed to libuv, which uses the operating system and its own helper threads, so your code never sits idle waiting.

You can see the versions of these components:

```ts
// src/module-1/runtime-versions.ts
console.log(`Node.js: ${process.versions.node}`);
console.log(`V8:      ${process.versions.v8}`);
console.log(`libuv:   ${process.versions.uv}`);
```

```bash
Node.js: 26.13.1
V8:      14.6.202.34-node.40
libuv:   1.52.1
```

(Your exact versions may differ.)

> **SDET use case: never block the thread.** Playwright sends commands to the browser and receives answers through Node.js. If your code runs a long calculation, or a "busy wait" loop such as `while (Date.now() < end) {}`, the single thread is occupied, and Playwright cannot process the browser's answers until it finishes. Tests then hang or time out for no visible reason. Always wait with Playwright's own waiting methods, which release the thread while they wait.

#### The Call Stack

**Concept.** The **call stack** is a stack of plates. Each time a function is called, a new plate (a **stack frame**) is placed on top. The frame holds the function's parameters, its local variables, and the place to return to. When the function finishes, its plate is removed. The machine always works on the top plate. This order is called **LIFO**: Last In, First Out.

```ts
// src/module-1/call-stack.ts
function login(user: string): void {
  console.log(`  -> login("${user}") starts`);
  fillField("username", user);
  console.log(`  <- login("${user}") ends`);
}

function fillField(field: string, value: string): void {
  console.log(`    -> fillField("${field}") starts`);
  validate(value);
  console.log(`    <- fillField("${field}") ends`);
}

function validate(value: string): void {
  console.log(`      -> validate("${value}") runs on top of the stack`);
}

console.log("-> main script starts");
login("ana");
console.log("<- main script ends");
```

```bash
-> main script starts
  -> login("ana") starts
    -> fillField("username") starts
      -> validate("ana") runs on top of the stack
    <- fillField("username") ends
  <- login("ana") ends
<- main script ends
```

At the moment `validate` runs, the stack holds, from bottom to top: the main script, `login`, `fillField`, `validate`. Each function can only finish after every function above it has finished.

**Stack overflow.** The stack has a limited size. A function that calls itself forever (infinite **recursion**) keeps adding plates until the stack is full:

```ts
// src/module-1/stack-overflow.ts
function retryForever(attempt: number): number {
  // Mistake: there is no condition that stops the recursion.
  return retryForever(attempt + 1);
}

try {
  retryForever(1);
} catch (error) {
  if (error instanceof Error) {
    console.log(`${error.name}: ${error.message}`);
  }
}
```

```bash
RangeError: Maximum call stack size exceeded
```

> **SDET use case: reading a stack trace.** When a test fails, the error report includes a **stack trace**: the list of frames that were on the stack when the error happened. The **top line** is where the error was thrown; each line below is the function that called the one above it. Reading from top to bottom tells you the exact path that led to the failure: for example, from a page object's method down to the line of the test that called it.

#### The Memory Heap

**Concept.** If the stack is a small desk where you keep what you are working on right now, the **heap** is a large warehouse. Objects, arrays and functions live in the heap, because they can be big and can outlive the function that created them. A variable that holds an object does not contain the object itself: it contains a **reference**, which is the object's address in the warehouse.

**Under the hood.** This difference changes what happens when you copy a variable:

- **Primitive values** (numbers, text, booleans…) are copied: you get an independent copy.
- **Objects** are not copied: you copy the **reference**, so both variables point to the same object in the heap.

```ts
// src/module-1/value-vs-reference.ts
// Primitive: an independent copy.
let originalAttempts: number = 1;
let copiedAttempts: number = originalAttempts;
copiedAttempts = 99;
console.log(`originalAttempts: ${originalAttempts}`);

// Object: both names point to the SAME object in the heap.
const defaultUser: { name: string; role: string } = { name: "Ana", role: "viewer" };
const adminUser: { name: string; role: string } = defaultUser;
adminUser.role = "admin";
console.log(`defaultUser.role: ${defaultUser.role}`);
console.log(`Same object? ${defaultUser === adminUser}`);

// structuredClone creates a real, independent copy (a "deep copy").
const editorUser: { name: string; role: string } = structuredClone(defaultUser);
editorUser.role = "editor";
console.log(`defaultUser.role after cloning: ${defaultUser.role}`);
console.log(`Same object? ${defaultUser === editorUser}`);
```

```bash
originalAttempts: 1
defaultUser.role: admin
Same object? true
defaultUser.role after cloning: admin
Same object? false
```

`adminUser.role = "admin"` changed `defaultUser` too, because there is only one object.

> **Note:** The rule "primitives on the stack, objects on the heap" is a mental model. V8's real storage is more complex (for example, long strings also live in the heap), but the behavior you observe, copy for primitives and shared reference for objects, is exact.

> **SDET use case: shared test data causes flaky tests.** Imagine a shared `defaultUser` object used by many tests. One test changes its `role` to `"admin"`. Every test that runs after it now receives an admin user, so the results depend on the **order** the tests run in. When Playwright runs tests in parallel or in a different order, they start failing randomly. The fix: create fresh data for every test, with a function that returns a new object or with `structuredClone`.

#### Garbage Collection

**Concept.** You never delete objects manually. V8's **garbage collector** (GC) finds objects that your program can no longer use and frees their memory. An object is alive while it is **reachable**: while there is a chain of references to it starting from a **root**. Roots are the global variables, the module's top-level variables and the variables of the functions currently on the stack.

**Under the hood: mark and sweep.**

1. **Mark:** the GC starts from every root and follows every reference, marking each object it reaches as alive.
2. **Sweep:** every object that was not marked is unreachable, so its memory is freed.

V8 also uses a **generational** strategy, based on the observation that most objects die young:

- New objects are created in the **young generation**, a small area cleaned very often and very quickly.
- Objects that survive a couple of cleanups are moved to the **old generation**, which is larger and cleaned less often with a full mark-and-sweep (plus **compaction**, which moves objects together to avoid memory gaps).

Most of this work happens in small steps or on helper threads, so your program rarely pauses for long.

**Memory leaks.** The GC can only free **unreachable** objects. A **memory leak** happens when your code keeps a reference to data it no longer needs, a **dangling reference**, so the GC must keep it alive forever. Common causes:

- A global array or cache that only grows.
- Event listeners that are added but never removed.
- Timers created with `setInterval` that are never stopped.
- Closures (section 1.3) that capture large objects.

This experiment measures it. Run it with **`node`** instead of tsx, because it needs the `--expose-gc` flag, which allows the code to force a garbage collection before each measurement:

```ts
// src/module-1/memory-leak.ts
// A module-level array: it is reachable for the whole life of the program.
const responseLog: number[][] = [];

function heapUsedMb(): number {
  // gc exists only when Node.js runs with --expose-gc; "?.()" calls it only if it exists.
  globalThis.gc?.();
  return Math.round(process.memoryUsage().heapUsed / 1024 / 1024);
}

function runTest(testNumber: number, keepResponse: boolean): void {
  // A fake API response of 25,000 numbers.
  const fakeResponse: number[] = Array.from({ length: 25_000 }, () => testNumber);
  if (keepResponse) {
    // Storing it in the module-level array keeps it reachable after the function ends.
    responseLog.push(fakeResponse);
  }
  // Otherwise, when the function ends, nothing references fakeResponse: it becomes garbage.
}

console.log(`Start: ${heapUsedMb()} MB`);

for (let i: number = 0; i < 500; i++) runTest(i, false);
console.log(`After 500 tests without keeping responses: ${heapUsedMb()} MB`);

for (let i: number = 0; i < 500; i++) runTest(i, true);
console.log(`After 500 tests keeping every response: ${heapUsedMb()} MB`);

responseLog.length = 0; // Empty the array: the responses become unreachable.
console.log(`After clearing the log: ${heapUsedMb()} MB`);
```

```bash
node --expose-gc src/module-1/memory-leak.ts
```

```bash
Start: 7 MB
After 500 tests without keeping responses: 8 MB
After 500 tests keeping every response: 103 MB
After clearing the log: 8 MB
```

(Your numbers will differ slightly.) Memory stays flat when responses are discarded, grows by about 95 MB when they are kept, and returns to normal when the last reference is removed.

> **SDET use case: workers that run out of memory.** Playwright runs many test files in the same **worker** process. If a helper stores every API response, screenshot buffer or log line in a module-level array "for debugging", memory grows with each test, until the worker crashes with `JavaScript heap out of memory`. The crash appears in a random test, far from the real cause. Keep data inside the test that needs it, and clear any shared cache in a cleanup step.

#### The Event Loop

**Concept.** Picture a restaurant kitchen with **one chef**, the single thread. The chef cooks one dish at a time and never stops in the middle of a dish (a function always runs to completion). When a dish needs to wait, for example 10 minutes in the oven, the chef does not stand in front of the oven: an assistant (libuv and the operating system) watches it, and when it is ready, the assistant puts a ticket on a board. The chef picks the next ticket only after finishing the current dish.

There are two ticket boards:

- The **task queue** (or **macrotask queue**): normal tickets, such as an expired timer (`setTimeout`) or a network response that arrived.
- The **microtask queue**: urgent tickets, such as the continuation of a promise (`.then`, code after `await`) or a function scheduled with `queueMicrotask`. The chef handles **every** urgent ticket, including new urgent tickets added meanwhile, before taking the next normal one.

**Under the hood: the cycle.**

1. Run the current synchronous code until the call stack is empty.
2. Run **all** the microtasks, until the microtask queue is empty.
3. Take **one** macrotask from the task queue and run it.
4. Go back to step 2.

A **promise** is an object that represents a result that is not ready yet; Module 5 covers it in depth. For now: `Promise.resolve().then(callback)` schedules `callback` as a microtask.

```ts
// src/module-1/event-loop-order.ts
console.log("1. Synchronous code starts");

setTimeout(() => {
  console.log("5. Macrotask: setTimeout callback");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Microtask: promise .then callback");
});

queueMicrotask(() => {
  console.log("4. Microtask: queueMicrotask callback");
});

console.log("2. Synchronous code ends");
```

```bash
1. Synchronous code starts
2. Synchronous code ends
3. Microtask: promise .then callback
4. Microtask: queueMicrotask callback
5. Macrotask: setTimeout callback
```

`setTimeout(..., 0)` does not mean "run now": it means "put a ticket on the normal board as soon as possible". Synchronous code and all microtasks always run first.

**Microtasks always jump the queue.** A microtask that schedules another microtask still runs before any waiting macrotask:

```ts
// src/module-1/microtask-chain.ts
setTimeout(() => console.log("4. Timer finally runs"), 0);

queueMicrotask(() => {
  console.log("1. Microtask A");
  queueMicrotask(() => {
    console.log("2. Microtask B, scheduled by A");
    queueMicrotask(() => console.log("3. Microtask C, scheduled by B"));
  });
});
```

```bash
1. Microtask A
2. Microtask B, scheduled by A
3. Microtask C, scheduled by B
4. Timer finally runs
```

> **Note:** If microtasks keep scheduling new microtasks forever, the timer never runs. This is called **starvation**.

**Blocking the loop.** A timer's delay is a **minimum**, not a guarantee. If synchronous code keeps the chef busy, the ticket waits:

```ts
// src/module-1/blocked-timer.ts
const start: number = Date.now();

setTimeout(() => {
  console.log(`Timer scheduled for 0 ms fired after ${Date.now() - start} ms`);
}, 0);

// A busy loop: it keeps the single thread occupied for 200 ms.
while (Date.now() - start < 200) {
  // Doing nothing, but the thread cannot do anything else either.
}

console.log("Busy loop finished");
```

```bash
Busy loop finished
Timer scheduled for 0 ms fired after 200 ms
```

(The number may be one or two milliseconds higher.)

**Node.js's event loop phases.** Node.js organizes the task queue into **phases** that run in a fixed cycle:

| Phase | What runs there |
|---|---|
| **timers** | Callbacks of `setTimeout` and `setInterval` whose time has passed |
| **pending callbacks** | Some system callbacks delayed from the previous cycle |
| **poll** | Waits for and processes I/O: network responses, files |
| **check** | Callbacks of `setImmediate` |
| **close callbacks** | Cleanup callbacks, such as a closed connection |

Between every callback of every phase, Node.js empties the microtask queues.

Two details that surprise even experienced developers:

- **`process.nextTick`** has its own queue, with even higher priority than promises in older CommonJS code. But in an ES module (your project uses `"type": "module"`), promise callbacks run **before** `nextTick` callbacks, because the module itself runs inside a promise job.
- **`setTimeout(fn, 0)` versus `setImmediate(fn)`** in the main script: their order **changes between runs**, depending on how fast the process starts. Never write code that depends on it.

> **SDET use case: why `await` and Playwright's waits matter.** Every Playwright action, such as `page.click()`, sends a message to the browser and returns a promise. The answer arrives later, as a task in the event loop. If you forget `await`, the next line of your test runs **before** the click has happened: the classic flaky test, which passes when the browser is fast and fails when it is slow. And a "wait" built with `setTimeout` does not wait for the page to be ready; it only waits a fixed time. Playwright's auto-waiting locators and `expect` assertions retry until the condition is true, which is why they are reliable.

---

### 1.2 Primitive Types and Coercion

#### The Seven Primitive Types

A **primitive** is a basic value that is not an object. TypeScript has seven:

| Type | Example values | Notes |
|---|---|---|
| `string` | `"Ana"`, `'#login'`, `` `Hi ${name}` `` | Text |
| `number` | `42`, `3.14`, `-7`, `NaN`, `Infinity` | Every number, integer or decimal |
| `boolean` | `true`, `false` | Yes or no |
| `bigint` | `9007199254740993n` | Integers of any size; note the `n` at the end |
| `symbol` | `Symbol("id")` | A unique value, guaranteed different from any other |
| `undefined` | `undefined` | "No value was ever assigned" |
| `null` | `null` | "Intentionally empty" |

The `typeof` operator tells you the type of a value at runtime:

```ts
// src/module-1/primitives.ts
const userName: string = "Ana";
const price: number = 19.99;
const isVisible: boolean = true;
const orderId: bigint = 9007199254740993n;
const uniqueKey: symbol = Symbol("session");
const notAssigned: undefined = undefined;
const empty: null = null;

console.log(typeof userName);
console.log(typeof price);
console.log(typeof isVisible);
console.log(typeof orderId);
console.log(typeof uniqueKey);
console.log(typeof notAssigned);
console.log(typeof empty);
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

> **Note:** `typeof null` returns `"object"`. This is a bug from the first version of JavaScript in 1995, kept forever for compatibility. To check for `null`, compare directly: `value === null`.

**Primitives are immutable.** You cannot change a primitive; operations always create a new value. `"ana".toUpperCase()` returns a new string `"ANA"`, and the original stays `"ana"`.

#### Two Number Traps Every SDET Must Know

**1. Decimal precision.** `number` stores values in binary (the IEEE 754 format). Many decimal fractions, such as `0.1`, cannot be represented exactly in binary, just like 1/3 cannot be written exactly in decimal (0.3333…).

**2. Large integers.** `number` represents integers exactly only up to `Number.MAX_SAFE_INTEGER` (9,007,199,254,740,991). Beyond that, it silently rounds.

```ts
// src/module-1/number-traps.ts
const subtotal: number = 0.1 + 0.2;
console.log(`0.1 + 0.2 = ${subtotal}`);
console.log(`Is it 0.3? ${subtotal === 0.3}`);

// Fix 1 for prices: work in cents, which are integers.
const subtotalInCents: number = 10 + 20;
console.log(`In cents: ${subtotalInCents === 30}`);

// Fix 2: accept a tiny difference.
const isCloseEnough: boolean = Math.abs(subtotal - 0.3) < Number.EPSILON;
console.log(`Close enough: ${isCloseEnough}`);

// Large integers: the last digit is silently rounded.
const idAsNumber: number = 9007199254740993;
console.log(`Number ID: ${idAsNumber}`);

// bigint keeps every digit.
const idAsBigInt: bigint = 9007199254740993n;
console.log(`BigInt ID: ${idAsBigInt}`);
```

```bash
0.1 + 0.2 = 0.30000000000000004
Is it 0.3? false
In cents: true
Close enough: true
Number ID: 9007199254740992
BigInt ID: 9007199254740993
```

> **SDET use case:** An assertion like "the cart total equals 0.3" fails even though the application is correct. Compare prices in cents, or with a tolerance (Playwright's `expect(value).toBeCloseTo(0.3)` does exactly this). And when an API returns very large numeric IDs, keep them as strings or `bigint`; as a `number`, two different IDs can become equal.

#### Coercion: Explicit and Implicit

**Coercion** means converting a value from one type to another.

**Explicit coercion** is when you ask for the conversion yourself:

```ts
// src/module-1/explicit-coercion.ts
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

Each line teaches something:

- `Number(" 42 ")` ignores surrounding spaces.
- `Number("42px")` returns `NaN` ("Not a Number"): the whole text must be numeric.
- `Number("")` returns `0`, not `NaN`. An empty field silently becomes zero.
- `parseInt("42px", 10)` reads digits until the first non-digit. The `10` means base 10; always pass it.
- `Boolean("false")` is `true`: any non-empty text is "truthy" (explained below).

**Implicit coercion** is when JavaScript converts values automatically, without asking you. The `+` operator with a string joins instead of adding, and the **loose equality** operator `==` converts both sides before comparing:

```ts
// src/module-1/loose-equality.ts
// unknown means "any value, type not known yet" (section 1.5).
// TypeScript accepts == between unknown values, so we can observe JavaScript's raw behavior.
function looseEquals(a: unknown, b: unknown): boolean {
  return a == b;
}

function strictEquals(a: unknown, b: unknown): boolean {
  return a === b;
}

console.log(`"" == 0          -> ${looseEquals("", 0)}`);
console.log(`"0" == 0         -> ${looseEquals("0", 0)}`);
console.log(`"0" == false     -> ${looseEquals("0", false)}`);
console.log(`null == undefined -> ${looseEquals(null, undefined)}`);
console.log(`null == 0        -> ${looseEquals(null, 0)}`);
console.log(`NaN == NaN       -> ${looseEquals(NaN, NaN)}`);
console.log("---");
console.log(`"0" === 0        -> ${strictEquals("0", 0)}`);
console.log(`null === undefined -> ${strictEquals(null, undefined)}`);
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

The rules of `==` are long and inconsistent: `""` equals `0`, `"0"` equals `0`, but `null` does not equal `0`. The **strict equality** operator `===` never converts: values are equal only if they have the same type **and** the same value.

> **Note:** `NaN` is not equal to anything, not even to itself, with either operator. Check it with `Number.isNaN(value)`.

**What TypeScript does about it.** TypeScript does not forbid `==`, but it reports comparisons between types that can never be equal, with both `==` and `===`:

```ts
// src/module-1/ts-comparison-check.ts
const statusText: string = "200";
const statusCode: number = 200;

// @ts-expect-error: TS2367, a string and a number can never be equal
console.log(statusText == statusCode);

// The correct way: convert explicitly, then compare strictly.
console.log(Number(statusText) === statusCode);
```

```bash
true
true
```

Without the `@ts-expect-error` line, `npx tsc` reports:

```bash
error TS2367: This comparison appears to be unintentional because the types 'string' and 'number' have no overlap.
```

The protection disappears when the data has type `any`, and `JSON.parse`, the standard way to read JSON text, returns `any`:

```ts
// src/module-1/coercion-bug.ts
// The API should return the number 0, but a bug makes it return the text "0".
const responseBody = JSON.parse('{"itemsInCart": "0"}');

// TypeScript cannot check this: responseBody is "any".
if (responseBody.itemsInCart == 0) {
  console.log("Loose check: the cart is empty (the API bug is hidden)");
}

if (responseBody.itemsInCart === 0) {
  console.log("Strict check: the cart is empty");
} else {
  console.log(`Strict check: expected the number 0, got ${typeof responseBody.itemsInCart} "${responseBody.itemsInCart}"`);
}
```

```bash
Loose check: the cart is empty (the API bug is hidden)
Strict check: expected the number 0, got string "0"
```

> **SDET use case:** Your job is to **detect** bugs, not to hide them. An assertion built on `==` accepts `"0"`, `""`, `false` and `0` as the same value, so a contract bug (the API returns the wrong type) passes silently. Professional teams always use `===` and enforce it with the ESLint rule `eqeqeq`. Playwright's `expect(value).toBe(0)` is strict too.

#### Truthy and Falsy Values

When a value is used where a boolean is expected, such as in an `if`, JavaScript converts it to `true` or `false`. Values that become `false` are **falsy**. There are exactly eight:

| Falsy value | Type |
|---|---|
| `false` | boolean |
| `0` and `-0` | number |
| `0n` | bigint |
| `""` (empty string) | string |
| `null` | null |
| `undefined` | undefined |
| `NaN` | number |

**Everything else is truthy**, including some values that look "empty": `"0"`, `"false"`, `" "` (a space), `[]` (an empty array) and `{}` (an empty object).

```ts
// src/module-1/truthy-falsy.ts
// Each sample has a readable label and the real value to test.
const samples: { label: string; value: unknown }[] = [
  { label: "false", value: false },
  { label: "0", value: 0 },
  { label: "-0", value: -0 },
  { label: "0n", value: 0n },
  { label: '""', value: "" },
  { label: "null", value: null },
  { label: "undefined", value: undefined },
  { label: "NaN", value: NaN },
  { label: '"0"', value: "0" },
  { label: '"false"', value: "false" },
  { label: '" "', value: " " },
  { label: "[]", value: [] },
  { label: "{}", value: {} },
];

for (const sample of samples) {
  // Boolean(value) applies the same conversion that "if (value)" uses.
  const result: string = Boolean(sample.value) ? "truthy" : "falsy";
  console.log(`${sample.label.padEnd(9)} -> ${result}`);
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

`for (const sample of samples)` repeats the block once for each element of the array; Module 3 covers loops in depth. `padEnd(9)` adds spaces at the end of the label until it is 9 characters long, to align the output.

**The `||` trap and the `??` fix.** A common way to set a default value is `value || defaultValue`: if `value` is falsy, use the default. But `0` and `""` are falsy, even when they are valid values:

```ts
// src/module-1/default-values.ts
function getTimeoutWithOr(timeout: number | undefined): number {
  return timeout || 30_000;
}

function getTimeoutWithNullish(timeout: number | undefined): number {
  // ?? uses the default ONLY when the value is null or undefined.
  return timeout ?? 30_000;
}

console.log(`|| with 0:         ${getTimeoutWithOr(0)}`);
console.log(`?? with 0:         ${getTimeoutWithNullish(0)}`);
console.log(`?? with undefined: ${getTimeoutWithNullish(undefined)}`);
```

```bash
|| with 0:         30000
?? with 0:         0
?? with undefined: 30000
```

`number | undefined` means "a number, or `undefined`"; it is a **union type** (Module 6). The underscores in `30_000` are only visual separators; the value is `30000`.

> **SDET use case:** A test configures `timeout: 0` to mean "no timeout", or an API returns `quantity: 0` as a valid value. Code that uses `||` replaces both with a default, and the test checks the wrong thing. Use `??` for defaults, and when you check a number, compare it explicitly (`if (count > 0)`) instead of relying on truthiness (`if (count)`).

---

### 1.3 Scope, Lifecycle, and Closures

#### What Scope Is

**Concept.** **Scope** is the region of the code where a name can be used. Think of a building: a person inside a room can see things in that room and in the hallways that lead to it, but cannot see inside other rooms. In code, an inner block can use the names of the blocks that surround it, but not the other way around.

TypeScript uses **lexical scope**: what a piece of code can see depends on **where it is written**, not on where it is called from.

**The levels of scope:**

| Scope | Created by | Names visible… |
|---|---|---|
| **Global** | The runtime itself | Everywhere, such as `console`, `process`, `setTimeout` |
| **Module** | Each file, in an ES module | Everywhere inside that file only |
| **Function** | Each function | Only inside that function |
| **Block** | Each pair of `{ }`: `if`, `for`, `while`… | Only inside that block, for `let` and `const` |

```ts
// src/module-1/scopes.ts
// Module scope: visible in this whole file.
const baseUrl: string = "https://shop.example.com";

function buildUrl(path: string): string {
  // Function scope: visible only inside buildUrl.
  const fullUrl: string = `${baseUrl}${path}`;

  if (path.startsWith("/admin")) {
    // Block scope: visible only inside this if.
    const warning: string = "Admin pages require login";
    console.log(warning);
  }

  // console.log(warning); would be an error here: warning does not exist outside its block.
  return fullUrl;
}

console.log(buildUrl("/admin/users"));
// console.log(fullUrl); would be an error here: fullUrl exists only inside buildUrl.
```

```bash
Admin pages require login
https://shop.example.com/admin/users
```

#### `let` and `const` Versus `var`

`var` is the original way to declare variables in JavaScript. It is **function-scoped**: it ignores blocks, so a `var` declared inside an `if` or a `for` is visible in the whole function. `let` and `const` (added in 2015) are **block-scoped**.

The classic bug appears when a loop schedules work for later:

```ts
// src/module-1/var-vs-let.ts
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

With `var`, there is **one** variable `i` for the whole loop. The callbacks run after the loop finishes (they are macrotasks), when `i` is already `3`. With `let`, each iteration gets its **own** `j`, so each callback remembers its own value.

**Professional rule:** use `const` by default, `let` only when the value must change, and never `var`.

#### Hoisting and the Temporal Dead Zone

**Concept.** Before running a scope, the engine scans it and registers every declaration. This is called **hoisting**, because declarations behave as if they were "lifted" to the top of their scope. But each kind of declaration is registered differently:

| Declaration | Registered as | Use before the declaration line |
|---|---|---|
| `function name() {}` | The complete function | ✅ Works |
| `var name` | `undefined` | ⚠️ Gives `undefined`, silently |
| `let name` / `const name` | **Uninitialized** | ❌ `ReferenceError` |

The period between the start of the scope and the line where a `let` or `const` is declared is the **Temporal Dead Zone** (TDZ): the variable exists, but touching it is an error.

```ts
// src/module-1/hoisting.ts
// 1. Function declarations are fully hoisted: calling before the definition works.
console.log(formatSelector("submit"));

function formatSelector(id: string): string {
  return `#${id}`;
}

// 2. let in its Temporal Dead Zone.
try {
  // @ts-expect-error: TS2448, block-scoped variable used before its declaration
  console.log(maxRetries);
} catch (error) {
  if (error instanceof Error) {
    console.log(`${error.name}: ${error.message}`);
  }
}

let maxRetries: number = 3;
console.log(`maxRetries after its declaration: ${maxRetries}`);
```

```bash
#submit
ReferenceError: Cannot access 'maxRetries' before initialization
maxRetries after its declaration: 3
```

**Why the TDZ is a good thing.** With `var`, reading too early silently gives `undefined`, and the bug surfaces far away. With `let` and `const`, you get an immediate, explicit error, and TypeScript usually reports it even before you run the code (`error TS2448: Block-scoped variable 'maxRetries' used before its declaration`).

#### Closures

**Concept.** A **closure** is a function together with the variables it captured from the place where it was created. Picture a backpack: when a function is created inside another function, it packs a reference to the surrounding variables and carries that backpack wherever it goes, even after the outer function has finished.

**Under the hood.** Normally, when a function finishes, its stack frame is removed and its local variables disappear. But if an inner function uses those variables, V8 stores them in a **context object** on the **heap** instead of on the stack. The inner function keeps a reference to that context, so the GC considers the variables reachable, and they survive as long as the inner function exists.

```ts
// src/module-1/closure-counter.ts
function createCounter(): () => number {
  let count: number = 0; // Lives in a context object on the heap.

  return function increment(): number {
    count = count + 1; // Uses the captured variable.
    return count;
  };
}

const counterA: () => number = createCounter();
const counterB: () => number = createCounter();

console.log(counterA());
console.log(counterA());
console.log(counterA());
console.log(counterB());
```

```bash
1
2
3
1
```

- `() => number` is the type of a function that receives nothing and returns a number.
- `createCounter` has already finished, yet `count` is still alive: `increment` carries it in its backpack.
- `counterA` and `counterB` have **independent** backpacks, because each call to `createCounter` creates a new context.
- Nobody outside can read or change `count` directly. Closures are the simplest way to create **private state**.

**A practical closure for testing: a locator factory.** Many applications mark elements for tests with an attribute such as `data-testid`. A closure can capture the attribute name once and produce selectors for any element:

```ts
// src/module-1/locator-factory.ts
function createTestIdSelector(attribute: string): (testId: string) => string {
  // "attribute" is captured: every selector built later remembers it.
  return (testId: string): string => `[${attribute}="${testId}"]`;
}

const byTestId: (testId: string) => string = createTestIdSelector("data-testid");
const byQaId: (testId: string) => string = createTestIdSelector("data-qa");

console.log(byTestId("login-button"));
console.log(byTestId("password-input"));
console.log(byQaId("checkout"));
```

```bash
[data-testid="login-button"]
[data-testid="password-input"]
[data-qa="checkout"]
```

`(testId: string): string => ...` is an **arrow function**, a shorter way to write a function (section 1.4).

> **SDET use case:** Closures appear everywhere in automation code: generators of unique test data (`user-1`, `user-2`…), selector factories, retry helpers that remember how many attempts they made, and Playwright's own fixtures. Remember their cost: a closure keeps every captured variable alive. A closure that captures a large object, such as a full API response, keeps it in memory for as long as the closure exists.

---

### 1.4 The `this` Context and Functions

#### Four Ways to Write a Function

```ts
// src/module-1/function-forms.ts
// 1. Function declaration: hoisted, has a name.
function add(a: number, b: number): number {
  return a + b;
}

// 2. Function expression: a function stored in a variable.
const subtract = function (a: number, b: number): number {
  return a - b;
};

// 3. Arrow function: shorter syntax. With a single expression, the result is returned automatically.
const multiply = (a: number, b: number): number => a * b;

// 4. Method: a function stored as a property of an object.
const calculator = {
  divide(a: number, b: number): number {
    return a / b;
  },
};

console.log(add(6, 3), subtract(6, 3), multiply(6, 3), calculator.divide(6, 3));
```

```bash
9 3 18 2
```

They differ in one important way: how they handle `this`.

#### What `this` Is

**Concept.** `this` is a special word that, inside a function, refers to the object the function is working **for** in the current call. For normal functions and methods, `this` is not decided when the function is written, but **when it is called**: it depends on the **call site**, the exact way the call is written.

There are four binding rules.

##### Rule 1: Default Binding

A normal function called on its own, with nothing before the dot, has `this` set to `undefined`. (ES modules always run in **strict mode**; in old non-strict scripts, `this` was the global object instead, a frequent source of bugs.)

```ts
// src/module-1/this-default.ts
// "this: unknown" declares the type of this: TypeScript requires it to be explicit.
function showThis(this: unknown): void {
  console.log(`this is: ${this}`);
}

showThis();
```

```bash
this is: undefined
```

##### Rule 2: Implicit Binding

When a function is called as a method, `object.method()`, `this` is the object before the dot.

The danger is **losing the binding**: if you take the method out of its object and call it alone, there is no object before the dot anymore, so Rule 1 applies.

```ts
// src/module-1/this-implicit.ts
const cart = {
  items: 3,
  describe(): string {
    return `Cart has ${this.items} items`;
  },
};

// Called with "cart." before it: this === cart.
console.log(cart.describe());

// Detached: the function is copied without its object.
const detachedDescribe: () => string = cart.describe;

try {
  console.log(detachedDescribe());
} catch (error) {
  if (error instanceof Error) {
    console.log(`${error.name}: ${error.message}`);
  }
}
```

```bash
Cart has 3 items
TypeError: Cannot read properties of undefined (reading 'items')
```

> **Note:** TypeScript does **not** report this error at compile time. Detaching a method is legal; the problem only exists at runtime. This happens most often when you pass a method as a **callback**, a function that another function will call later, such as `setTimeout(cart.describe, 100)` or `array.forEach(cart.describe)`.

##### Rule 3: Explicit Binding: `call`, `apply` and `bind`

Every function has three methods that set `this` explicitly:

| Method | What it does |
|---|---|
| `fn.call(thisValue, arg1, arg2)` | Calls `fn` now, with `this` set and arguments listed one by one |
| `fn.apply(thisValue, [arg1, arg2])` | Calls `fn` now, with arguments in an array |
| `fn.bind(thisValue)` | Does **not** call `fn`: returns a new function with `this` permanently fixed |

```ts
// src/module-1/this-explicit.ts
function describeTester(this: { name: string }, role: string, years: number): string {
  return `${this.name} works as ${role} with ${years} years of experience`;
}

const ana: { name: string } = { name: "Ana" };
const luis: { name: string } = { name: "Luis" };

console.log(describeTester.call(ana, "QA Engineer", 4));
console.log(describeTester.apply(luis, ["SDET", 6]));

const describeAna: (role: string, years: number) => string = describeTester.bind(ana);
console.log(describeAna("Automation Lead", 8));

// Fixing the detached method from Rule 2 with bind:
const cart = {
  items: 3,
  describe(): string {
    return `Cart has ${this.items} items`;
  },
};
const safeDescribe: () => string = cart.describe.bind(cart);
console.log(safeDescribe());
```

```bash
Ana works as QA Engineer with 4 years of experience
Luis works as SDET with 6 years of experience
Ana works as Automation Lead with 8 years of experience
Cart has 3 items
```

TypeScript checks these calls: with `strict`, passing the wrong type of argument to `call`, `apply` or `bind` is a compile error.

##### Rule 4: `new` Binding

When a function is called with `new`, `this` is a brand-new object. This is how classes work; Module 4 covers it in depth.

#### Arrow Functions and Lexical `this`

**Concept.** Arrow functions do **not** have their own `this`. They use the `this` of the place where they were **written**, exactly like any other captured variable. This is called **lexical `this`**.

This solves the most common `this` bug: a callback inside a method.

```ts
// src/module-1/this-arrow.ts
const report = {
  title: "Smoke suite",
  results: ["login", "search", "checkout"],

  printWithFunction(): void {
    this.results.forEach(function (testName: string): void {
      try {
        // @ts-expect-error: TS2683, "this" here is the callback's own this, not report
        console.log(`[${this.title}] ${testName}`);
      } catch (error) {
        if (error instanceof Error) {
          console.log(`function callback failed: ${error.message}`);
        }
      }
    });
  },

  printWithArrow(): void {
    // The arrow function captures "this" from printWithArrow, which is report.
    this.results.forEach((testName: string): void => {
      console.log(`[${this.title}] ${testName}`);
    });
  },
};

report.printWithFunction();
report.printWithArrow();
```

```bash
function callback failed: Cannot read properties of undefined (reading 'title')
function callback failed: Cannot read properties of undefined (reading 'title')
function callback failed: Cannot read properties of undefined (reading 'title')
[Smoke suite] login
[Smoke suite] search
[Smoke suite] checkout
```

The normal `function` callback is called by `forEach` without an object before the dot, so its `this` is `undefined` (Rule 1). The arrow function has no `this` of its own, so it uses `report`.

> **Note:** For the same reason, do **not** use an arrow function as an object's method: its `this` would come from the surrounding code (the module, where `this` is `undefined`), not from the object.

> **SDET use case: why Playwright code is full of arrow functions.** Playwright's API is built on callbacks: `test("name", async ({ page }) => { ... })`, `page.on("response", (response) => { ... })`, `test.beforeEach(async ({ page }) => { ... })`. Arrow functions keep `this` predictable inside them, and they are shorter. In Page Object classes (Module 4), arrow functions also prevent the "lost binding" bug when a method is passed as a callback.

---

### 1.5 Basic Typing in TypeScript

#### Inference Versus Explicit Annotation

**Concept.** You can tell TypeScript the type of a value (an **annotation**), or let TypeScript deduce it from the value (**inference**).

```ts
// src/module-1/inference.ts
// Annotation: you state the type.
const explicitTitle: string = "Checkout page";

// Inference: TypeScript deduces the type from the initial value.
let inferredRetries = 3; // Inferred type: number

// The inferred type is enforced exactly like an annotated one.
// @ts-expect-error: TS2322, a string cannot be assigned to a number variable
inferredRetries = "three";

// "let" infers the general type; "const" infers the exact literal value.
let browser = "chromium"; // Inferred type: string
const environment = "staging"; // Inferred type: "staging"

browser = "firefox"; // Allowed: any string fits.

console.log(explicitTitle, inferredRetries, browser, environment);
```

```bash
Checkout page three firefox staging
```

(The `@ts-expect-error` line still runs, which is why `inferredRetries` prints `three`. In real code, the error would stop you before running.)

**Under the hood.** Inference is not a guess: the checker computes the type from the expression with strict rules. A `const` can never change, so TypeScript gives it the narrowest possible type, the **literal type** `"staging"`. A `let` can be reassigned, so TypeScript **widens** the type to the general `string`. With VS Code's inlay hints (Module 0), you can see every inferred type in gray.

**When to annotate.**

| Situation | Recommendation |
|---|---|
| Function parameters | Always annotate: TypeScript cannot infer them, and with `noImplicitAny` it reports an error |
| Function return types | Annotate in shared helpers and page objects: it documents the contract and catches mistakes inside the function |
| Variables with an initial value | Inference is usually enough; annotate when you want a different or wider type |
| Variables without an initial value | Annotate, such as `let token: string;` |

> **Note:** In the first modules of this manual, almost every variable is annotated explicitly, so you always see the type. As you advance, the examples rely more on inference, like professional code does.

#### `any`: the Safety Destroyer

**Concept.** `any` tells TypeScript "do not check this value". Everything is allowed on it: any property, any call, any assignment. And it is **contagious**: values derived from an `any` are `any` too.

```ts
// src/module-1/any-danger.ts
// JSON.parse returns "any": TypeScript stops checking.
const responseBody = JSON.parse('{"user": null}');

try {
  // Compiles without a single error, but user is null at runtime.
  const city: string = responseBody.user.address.city;
  console.log(city);
} catch (error) {
  if (error instanceof Error) {
    console.log(`${error.name}: ${error.message}`);
  }
}
```

```bash
TypeError: Cannot read properties of null (reading 'address')
```

TypeScript accepted `responseBody.user.address.city` because `any` switches off every check. The error appears only when the code runs.

> **SDET use case:** `any` enters test code through data from the outside world: `JSON.parse`, Playwright's `response.json()` (which returns `Promise<any>`), environment variables, or files. A test built on `any` crashes with `Cannot read properties of null` instead of failing with a clear message such as "the API returned no user". Never write `any` yourself, and treat incoming data as `unknown`.

#### `unknown`: Safety by Verification

**Concept.** `unknown` also accepts any value, but it allows **nothing** until you prove what the value is. You prove it with checks that TypeScript understands, called **type guards**. After each check, TypeScript **narrows** the type inside that block.

| Check | Proves that the value is… |
|---|---|
| `typeof value === "string"` | A string (also `"number"`, `"boolean"`, `"bigint"`, `"symbol"`, `"undefined"`, `"function"`) |
| `typeof value === "object" && value !== null` | An object (remember: `typeof null` is `"object"`) |
| `Array.isArray(value)` | An array |
| `"name" in value` | An object with a `name` property |
| `value instanceof Error` | An object created by a class, here `Error` |

```ts
// src/module-1/unknown-safety.ts
// The same kind of data, received as unknown.
const responseBody: unknown = JSON.parse('{"user": {"name": "Ana", "age": 31}}');

// Using it directly is not allowed:
// @ts-expect-error: TS18046, 'responseBody' is of type 'unknown'
const directAccess = responseBody.user;

function readUserName(body: unknown): string {
  if (typeof body !== "object" || body === null) {
    throw new Error("The response body is not an object");
  }
  // Here TypeScript knows: body is an object.

  if (!("user" in body) || typeof body.user !== "object" || body.user === null) {
    throw new Error("The response has no 'user' object");
  }
  // Here TypeScript knows: body.user is an object.

  if (!("name" in body.user) || typeof body.user.name !== "string") {
    throw new Error("The user has no 'name' string");
  }
  // Here TypeScript knows: body.user.name is a string.

  return body.user.name;
}

console.log(readUserName(responseBody));

try {
  readUserName(JSON.parse('{"user": null}'));
} catch (error) {
  if (error instanceof Error) {
    console.log(`Clear failure: ${error.message}`);
  }
}
```

```bash
Ana
Clear failure: The response has no 'user' object
```

Without the `@ts-expect-error` comment, `npx tsc` reports `error TS18046: 'responseBody' is of type 'unknown'`. With `unknown`, the invalid response produces a clear, specific failure message instead of a `TypeError`.

> **Note:** `throw new Error("message")` stops the function immediately and reports a failure with that message. Module 5 explains errors in depth. The `catch (error)` block receives the error as `unknown` too, which is why every example checks `error instanceof Error` before reading `error.message`.

**Under the hood.** Narrowing is pure compile-time analysis: the checker follows each `if`, `return` and `throw`, and computes the possible type of each variable at each line (**control-flow analysis**). The checks themselves (`typeof`, `in`, `===`) are ordinary JavaScript that runs at runtime. That combination is exactly what makes `unknown` safe: the compile-time type is only narrowed by checks that really happen when the code runs.

#### `void` and `never`

| Type | Meaning | Example |
|---|---|---|
| `void` | The function finishes normally, but returns nothing useful | `console.log`, a function that only clicks a button |
| `never` | The function **never finishes normally**: it always throws an error or loops forever | A function that always throws |

```ts
// src/module-1/void-never.ts
// void: it finishes, but returns nothing meaningful.
function logStep(step: string): void {
  console.log(`STEP: ${step}`);
}

// never: it always throws, so the code after a call to it is unreachable.
function failTest(message: string): never {
  throw new Error(`Test failed: ${message}`);
}

logStep("Open the login page");

try {
  failTest("the login button is not visible");
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}
```

```bash
STEP: Open the login page
Test failed: the login button is not visible
```

**Exhaustive checks with `never`.** `never` is also the type of a value that **cannot exist**. TypeScript uses that to guarantee you handled every case of a set of options.

A type made of specific text values separated by `|`, such as `"passed" | "failed"`, is a **union of literal types**: a value of this type must be exactly one of those texts. After a `switch` handles every option, nothing is left, so the remaining type is `never`:

```ts
// src/module-1/exhaustive-check.ts
type TestStatus = "passed" | "failed" | "skipped";

function assertNever(value: never): never {
  throw new Error(`Unhandled value: ${String(value)}`);
}

function statusIcon(status: TestStatus): string {
  switch (status) {
    case "passed":
      return "✔";
    case "failed":
      return "✘";
    case "skipped":
      return "↷";
    default:
      // Every option was handled, so here status has type never.
      return assertNever(status);
  }
}

console.log(statusIcon("passed"), statusIcon("failed"), statusIcon("skipped"));
```

```bash
✔ ✘ ↷
```

`type` gives a name to a type, so you can reuse it (Module 4 covers it in depth).

Now imagine someone adds a new status, `"timedOut"`, to `TestStatus`, but forgets to update `statusIcon`. In the `default` branch, `status` could now be `"timedOut"`, which is not `never`, so the code no longer compiles:

```bash
error TS2345: Argument of type '"timedOut"' is not assignable to parameter of type 'never'.
```

The message even names the exact value you forgot to handle.

> **SDET use case:** Test frameworks, CI pipelines and reports work with sets of states: test results, environments, browsers, HTTP methods. With an exhaustive check, adding a new state turns every place that forgot to handle it into a compile error, instead of a report that silently ignores the new state.

---

### Module 1 Exercises

Eight exercises. Each solution includes `assert` checks: if the solution is correct, the file runs without errors.

#### Exercise 1: Trace the Event Loop

Without running the code, write down the exact order in which the lines are printed. Then run it with `npx tsx` and compare.

```ts
// src/module-1/exercise-1.ts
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

**Expected result:** the 8 letters, one per line, in the order they are printed.

<details>
<summary>Solution</summary>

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

Step by step:

1. **Synchronous code:** `A`, then `H`. Meanwhile, two timers enter the task queue (`B`'s and `F`'s), and two microtasks enter the microtask queue (`C`'s and `E`'s).
2. **All microtasks:** `C` runs and schedules a third timer (`D`), placed at the end of the task queue. Then `E`.
3. **Macrotask `B`.** After it, the microtask queue is empty.
4. **Macrotask `F`.** It schedules microtask `G`, which runs immediately after `F`, before the next macrotask.
5. **Macrotask `D`**, the last timer in the queue.

</details>

#### Exercise 2: Trace `async` and `await`

`async` marks a function that can use `await`. When the function reaches an `await`, it **pauses**, returns control to the caller, and the rest of the function is scheduled as a **microtask**. Predict the order:

```ts
// src/module-1/exercise-2.ts
async function loadPage(): Promise<void> {
  console.log("2. loadPage starts");
  await Promise.resolve();
  console.log("?. loadPage continues after await");
}

console.log("1. Script starts");
setTimeout(() => console.log("?. Timer"), 0);
// "void" marks a promise that is intentionally not awaited.
void loadPage();
Promise.resolve().then(() => console.log("?. Promise callback"));
console.log("?. Script ends");
```

**Expected result:** replace each `?` with its position number (3 to 6).

<details>
<summary>Solution</summary>

```bash
1. Script starts
2. loadPage starts
3. Script ends
4. loadPage continues after await
5. Promise callback
6. Timer
```

- The part of `loadPage` **before** `await` runs synchronously, immediately when it is called: that is why `2` comes before `Script ends`.
- At `await`, the rest of `loadPage` is scheduled as a microtask. It was scheduled **before** the `.then` callback, so it runs first.
- The timer is a macrotask, so it runs last.

This is the precise reason why `await` matters in Playwright: without it, "the rest of the test" does not wait for the paused action.

</details>

#### Exercise 3: Refactor Dangerous Coercion

This assertion helper was written with `==` and `||`. It accepts wrong API responses. Rewrite `isValidCartResponse` so that it:

1. Returns `true` only when `itemCount` is a **number** greater than or equal to 0, and `currency` is a **non-empty string**.
2. Uses `===`, `typeof`, and no truthiness shortcuts.

```ts
// src/module-1/exercise-3.ts
import assert from "node:assert/strict";

function isValidCartResponse(itemCount: unknown, currency: unknown): boolean {
  // Buggy version: replace it.
  return (itemCount == 0 || Number(itemCount) > 0) && (currency || "USD") != "";
}

assert.equal(isValidCartResponse(0, "USD"), true);
assert.equal(isValidCartResponse(3, "EUR"), true);
assert.equal(isValidCartResponse("0", "USD"), false);
assert.equal(isValidCartResponse("", "USD"), false);
assert.equal(isValidCartResponse(-1, "USD"), false);
assert.equal(isValidCartResponse(2, ""), false);
assert.equal(isValidCartResponse(2, undefined), false);
assert.equal(isValidCartResponse(NaN, "USD"), false);
console.log("All cart checks passed");
```

**Expected result:** with the buggy version, the script fails at the third assertion. With your version, it prints `All cart checks passed`.

<details>
<summary>Solution</summary>

```ts
// src/module-1/exercise-3.ts
import assert from "node:assert/strict";

function isValidCartResponse(itemCount: unknown, currency: unknown): boolean {
  // typeof proves the type at runtime, without any conversion.
  const isValidCount: boolean =
    typeof itemCount === "number" && !Number.isNaN(itemCount) && itemCount >= 0;

  // Explicit length check instead of relying on "" being falsy.
  const isValidCurrency: boolean = typeof currency === "string" && currency.length > 0;

  return isValidCount && isValidCurrency;
}

assert.equal(isValidCartResponse(0, "USD"), true);
assert.equal(isValidCartResponse(3, "EUR"), true);
assert.equal(isValidCartResponse("0", "USD"), false);
assert.equal(isValidCartResponse("", "USD"), false);
assert.equal(isValidCartResponse(-1, "USD"), false);
assert.equal(isValidCartResponse(2, ""), false);
assert.equal(isValidCartResponse(2, undefined), false);
assert.equal(isValidCartResponse(NaN, "USD"), false);
console.log("All cart checks passed");
```

Why the original was wrong:

- `itemCount == 0` accepted `"0"` and `""`, because `==` converts both to `0`.
- `currency || "USD"` replaced an empty or missing currency with `"USD"`, so the check could never fail.
- `NaN` is a `number`, which is why the solution also checks `Number.isNaN`. Without it, `NaN >= 0` is `false` anyway, but making the rule explicit documents it.

</details>

#### Exercise 4: Scope and the Temporal Dead Zone

Predict what each section prints. Then run the file.

```ts
// src/module-1/exercise-4.ts
// Section 1
for (var a: number = 0; a < 2; a++) {
  setTimeout(() => console.log(`Section 1: ${a}`), 0);
}

// Section 2
for (let b: number = 0; b < 2; b++) {
  setTimeout(() => console.log(`Section 2: ${b}`), 0);
}

// Section 3
const environment: string = "production";
if (environment === "production") {
  const environment: string = "staging";
  console.log(`Section 3, inside the block: ${environment}`);
}
console.log(`Section 3, outside the block: ${environment}`);

// Section 4
try {
  // @ts-expect-error: TS2448, used before its declaration
  console.log(`Section 4: ${timeoutMs}`);
} catch (error) {
  if (error instanceof Error) {
    console.log(`Section 4: ${error.name}`);
  }
}
const timeoutMs: number = 5000;
```

**Expected result:** seven lines, in the order they are printed.

<details>
<summary>Solution</summary>

```bash
Section 3, inside the block: staging
Section 3, outside the block: production
Section 4: ReferenceError
Section 1: 2
Section 1: 2
Section 2: 0
Section 2: 1
```

- **Sections 3 and 4 print first**, because they are synchronous; the `setTimeout` callbacks of sections 1 and 2 are macrotasks.
- **Section 1:** one shared `var a`, already `2` when the callbacks run.
- **Section 2:** each iteration has its own `b`.
- **Section 3:** the inner `const environment` **shadows** the outer one: inside the block, the name refers to the inner variable. Outside, the outer one is untouched.
- **Section 4:** `timeoutMs` is in its Temporal Dead Zone.

</details>

#### Exercise 5: A Unique ID Generator With a Closure

Parallel tests that create users with the same email collide. Write `createIdGenerator(prefix: string): () => string`, which returns a function that produces `prefix-1`, `prefix-2`, `prefix-3`… Each generator must have its own independent counter.

**Expected results**, with `const nextUserId = createIdGenerator("user")` and `const nextOrderId = createIdGenerator("order")`:

| Call, in this order | Result |
|---|---|
| `nextUserId()` | `"user-1"` |
| `nextUserId()` | `"user-2"` |
| `nextOrderId()` | `"order-1"` |
| `nextUserId()` | `"user-3"` |

<details>
<summary>Solution</summary>

```ts
// src/module-1/exercise-5.ts
import assert from "node:assert/strict";

function createIdGenerator(prefix: string): () => string {
  // Each call to createIdGenerator creates a new, private counter.
  let counter: number = 0;

  return (): string => {
    counter = counter + 1;
    return `${prefix}-${counter}`;
  };
}

const nextUserId: () => string = createIdGenerator("user");
const nextOrderId: () => string = createIdGenerator("order");

assert.equal(nextUserId(), "user-1");
assert.equal(nextUserId(), "user-2");
assert.equal(nextOrderId(), "order-1");
assert.equal(nextUserId(), "user-3");
console.log("Generators are independent");
```

In a real suite, you would combine the counter with something unique to each run, such as a timestamp, so IDs do not repeat between runs either: `` `${prefix}-${Date.now()}-${counter}` ``.

</details>

#### Exercise 6: Fix the Lost `this`

The `retryPolicy` object works when you call `retryPolicy.nextDelay()`, but it breaks when its method is passed as a callback. Fix the code **three different ways**: with `bind`, with an arrow function wrapper, and by calling the method directly from inside the callback.

```ts
// src/module-1/exercise-6.ts
const retryPolicy = {
  baseDelayMs: 100,
  attempt: 0,
  nextDelay(): number {
    this.attempt = this.attempt + 1;
    return this.baseDelayMs * this.attempt;
  },
};

function runWithDelays(getDelay: () => number, times: number): number[] {
  const delays: number[] = [];
  for (let i: number = 0; i < times; i++) {
    delays.push(getDelay());
  }
  return delays;
}

// Breaks: TypeError, because nextDelay loses its "this".
console.log(runWithDelays(retryPolicy.nextDelay, 3));
```

**Expected result:** each fix returns `[100, 200, 300]` when run on a fresh policy.

<details>
<summary>Solution</summary>

```ts
// src/module-1/exercise-6.ts
import assert from "node:assert/strict";

function createRetryPolicy() {
  // A function that returns a fresh object, so each fix starts from attempt 0.
  return {
    baseDelayMs: 100,
    attempt: 0,
    nextDelay(): number {
      this.attempt = this.attempt + 1;
      return this.baseDelayMs * this.attempt;
    },
  };
}

function runWithDelays(getDelay: () => number, times: number): number[] {
  const delays: number[] = [];
  for (let i: number = 0; i < times; i++) {
    delays.push(getDelay());
  }
  return delays;
}

// Fix 1: bind fixes "this" permanently.
const policyA = createRetryPolicy();
assert.deepEqual(runWithDelays(policyA.nextDelay.bind(policyA), 3), [100, 200, 300]);

// Fix 2: an arrow function wrapper calls the method WITH its object before the dot.
const policyB = createRetryPolicy();
assert.deepEqual(runWithDelays(() => policyB.nextDelay(), 3), [100, 200, 300]);

// Fix 3: the same idea with a normal function: what matters is the call site.
const policyC = createRetryPolicy();
assert.deepEqual(
  runWithDelays(function (): number {
    return policyC.nextDelay();
  }, 3),
  [100, 200, 300],
);

console.log("All three fixes work");
```

`assert.deepEqual` compares the **content** of two arrays. A normal `===` would compare their references, which are always different for two separate arrays.

Fixes 2 and 3 show the key idea: `this` depends on how the method is **called**. Both wrappers call `policy.nextDelay()` with the object before the dot. The arrow version (Fix 2) is the one you will see in professional code.

</details>

#### Exercise 7: Validate an API Response With `unknown`

Write `parseUser(json: string): { name: string; age: number }`. It must:

1. Parse the text with `JSON.parse`, and store the result as `unknown`.
2. Verify with type guards that the result is an object, with a `name` that is a non-empty string and an `age` that is an integer between 0 and 150 (`Number.isInteger(value)` checks for an integer).
3. Return a new object with only `name` and `age`.
4. Throw an `Error` with a clear message for each invalid case.

**Expected results:**

| Input | Result |
|---|---|
| `'{"name": "Ana", "age": 31}'` | `{ name: "Ana", age: 31 }` |
| `'{"name": "Luis", "age": 40, "role": "admin"}'` | `{ name: "Luis", age: 40 }` (extra properties removed) |
| `'null'` | Error: `Expected an object` |
| `'{"age": 31}'` | Error: `Expected 'name' to be a non-empty string` |
| `'{"name": "Ana", "age": "31"}'` | Error: `Expected 'age' to be an integer between 0 and 150` |
| `'{"name": "Ana", "age": 31.5}'` | Error: `Expected 'age' to be an integer between 0 and 150` |

<details>
<summary>Solution</summary>

```ts
// src/module-1/exercise-7.ts
import assert from "node:assert/strict";

function parseUser(json: string): { name: string; age: number } {
  const data: unknown = JSON.parse(json);

  if (typeof data !== "object" || data === null) {
    throw new Error("Expected an object");
  }

  if (!("name" in data) || typeof data.name !== "string" || data.name.length === 0) {
    throw new Error("Expected 'name' to be a non-empty string");
  }

  if (
    !("age" in data) ||
    typeof data.age !== "number" ||
    !Number.isInteger(data.age) ||
    data.age < 0 ||
    data.age > 150
  ) {
    throw new Error("Expected 'age' to be an integer between 0 and 150");
  }

  // Build a new object: only the validated properties leave this function.
  return { name: data.name, age: data.age };
}

assert.deepEqual(parseUser('{"name": "Ana", "age": 31}'), { name: "Ana", age: 31 });
assert.deepEqual(parseUser('{"name": "Luis", "age": 40, "role": "admin"}'), {
  name: "Luis",
  age: 40,
});
assert.throws(() => parseUser("null"), { message: "Expected an object" });
assert.throws(() => parseUser('{"age": 31}'), {
  message: "Expected 'name' to be a non-empty string",
});
assert.throws(() => parseUser('{"name": "Ana", "age": "31"}'), {
  message: "Expected 'age' to be an integer between 0 and 150",
});
assert.throws(() => parseUser('{"name": "Ana", "age": 31.5}'), {
  message: "Expected 'age' to be an integer between 0 and 150",
});
console.log("parseUser validates every case");
```

`assert.throws(fn, { message })` passes only if calling `fn` throws an error with exactly that message.

This is a small version of what schema validation libraries do. Module 6 shows how to turn these checks into reusable type guards.

</details>

#### Exercise 8: Exhaustive Status Handling With `never`

Playwright reports five possible test outcomes. Write `summarize(status: TestOutcome): string` with a `switch` that handles every outcome and uses `assertNever` in the `default` branch.

```ts
// src/module-1/exercise-8.ts
type TestOutcome = "passed" | "failed" | "timedOut" | "skipped" | "interrupted";
```

| Status | Result |
|---|---|
| `"passed"` | `"✔ passed"` |
| `"failed"` | `"✘ failed"` |
| `"timedOut"` | `"⏱ timed out"` |
| `"skipped"` | `"↷ skipped"` |
| `"interrupted"` | `"■ interrupted"` |

Then do the experiment: add `"flaky"` to `TestOutcome` without changing `summarize`, run `npx tsc`, and write down the error. Finally, handle `"flaky"` (`"≈ flaky"`) so the file compiles again.

<details>
<summary>Solution</summary>

```ts
// src/module-1/exercise-8.ts
import assert from "node:assert/strict";

type TestOutcome = "passed" | "failed" | "timedOut" | "skipped" | "interrupted";

function assertNever(value: never): never {
  throw new Error(`Unhandled test outcome: ${String(value)}`);
}

function summarize(status: TestOutcome): string {
  switch (status) {
    case "passed":
      return "✔ passed";
    case "failed":
      return "✘ failed";
    case "timedOut":
      return "⏱ timed out";
    case "skipped":
      return "↷ skipped";
    case "interrupted":
      return "■ interrupted";
    default:
      return assertNever(status);
  }
}

assert.equal(summarize("passed"), "✔ passed");
assert.equal(summarize("failed"), "✘ failed");
assert.equal(summarize("timedOut"), "⏱ timed out");
assert.equal(summarize("skipped"), "↷ skipped");
assert.equal(summarize("interrupted"), "■ interrupted");
console.log("Every outcome is handled");
```

After adding `"flaky"` to the type, `npx tsc` reports:

```bash
error TS2345: Argument of type '"flaky"' is not assignable to parameter of type 'never'.
```

The fix is one more `case`:

```ts
// src/module-1/exercise-8-flaky.ts
import assert from "node:assert/strict";

type TestOutcome = "passed" | "failed" | "timedOut" | "skipped" | "interrupted" | "flaky";

function assertNever(value: never): never {
  throw new Error(`Unhandled test outcome: ${String(value)}`);
}

function summarize(status: TestOutcome): string {
  switch (status) {
    case "passed":
      return "✔ passed";
    case "failed":
      return "✘ failed";
    case "timedOut":
      return "⏱ timed out";
    case "skipped":
      return "↷ skipped";
    case "interrupted":
      return "■ interrupted";
    case "flaky":
      return "≈ flaky";
    default:
      return assertNever(status);
  }
}

assert.equal(summarize("flaky"), "≈ flaky");
console.log("The new outcome is handled");
```

The compiler found the exact place that needed updating. In a large framework, that place could be in a file you did not even know about.

</details>

---

## Module 2: Mastering Strings and Regular Expressions

**Priority for SDETs:** most of the work with user interfaces and APIs is text work. You read a label, a price, an error message or a confirmation code; you clean it; you extract the part you need; and you compare it with what you expected. A test that compares text carelessly is either **flaky** (it fails when the text has an extra space) or **blind** (it passes when the text is wrong). This module teaches you to handle text with precision.

> **How to run this module's examples:** Create a `src/module-2/` folder in your `ts-sdet-lab` project and run each file with `npx tsx src/module-2/<file>.ts`.

### 2.1 What a String Really Is

**Concept.** A string is a sequence of characters, written between quotes: `"Add to cart"`, `'#login'` or `` `Total: ${total}` ``. Each character has a position, called its **index**, starting at `0`.

**Under the hood.** Inside the engine, a string is not stored as "letters". It is a sequence of **UTF-16 code units**: numbers of 16 bits, each one between 0 and 65,535.

- Common characters (English letters, digits, accented letters such as `ñ` or `é`) use **one** code unit.
- Characters outside that range, such as most emoji, use **two** code units, called a **surrogate pair**.
- Some visible symbols are built by **combining** several characters: a family emoji is several people joined by invisible "joiner" characters.

The `length` property counts **code units**, not visible characters:

```ts
// src/module-2/string-length.ts
const plain: string = "ok";
const withEmoji: string = "ok😀";
const family: string = "👨‍👩‍👧";

console.log(`"ok" length: ${plain.length}`);
console.log(`"ok😀" length: ${withEmoji.length}`);
console.log(`Family emoji length: ${family.length}`);

// The spread operator [...text] splits by code points: it keeps surrogate pairs together.
console.log(`"ok😀" code points: ${[...withEmoji].length}`);

// Intl.Segmenter splits by graphemes: the characters a person actually sees.
const segmenter: Intl.Segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
console.log(`Family emoji visible characters: ${[...segmenter.segment(family)].length}`);
```

```bash
"ok" length: 2
"ok😀" length: 4
Family emoji length: 8
"ok😀" code points: 3
Family emoji visible characters: 1
```

| Unit | What it counts | How to get it |
|---|---|---|
| Code unit | 16-bit pieces | `text.length`, `text[i]` |
| Code point | Unicode characters | `[...text]`, `Array.from(text)` |
| Grapheme | What a person sees as one character | `Intl.Segmenter` with `granularity: "grapheme"` |

**Strings are immutable.** No string method changes the original string: every method returns a **new** string. Writing `title.toUpperCase()` alone does nothing useful; you must store the result.

> **SDET use case:** A form says "maximum 20 characters" and the test types 20 emoji. The application may count 20 (graphemes), the database may count 40 (code units), and the test fails in a confusing way. When you test length limits, know which unit the requirement means, and include at least one emoji and one accented letter in your test data.

---

### 2.2 Essential String Methods

#### Transformations

```ts
// src/module-2/transformations.ts
const rawLabel: string = "   Add to Cart \n";

console.log(`[${rawLabel.toUpperCase()}]`);
console.log(`[${rawLabel.toLowerCase()}]`);
console.log(`[${rawLabel.trim()}]`);
console.log(`[${rawLabel.trimStart()}]`);
console.log(`[${rawLabel.trimEnd()}]`);

// padStart and padEnd fill the text up to a target length.
console.log("7".padStart(6, "0"));
console.log(`${"Status".padEnd(10, ".")}PASSED`);
console.log(`${"Duration".padEnd(10, ".")}1.2s`);
```

```bash
[   ADD TO CART 
]
[   add to cart 
]
[Add to Cart]
[Add to Cart 
]
[   Add to Cart]
000007
Status....PASSED
Duration..1.2s
```

| Method | Returns |
|---|---|
| `toUpperCase()` / `toLowerCase()` | The text in capital or small letters |
| `trim()` | The text without whitespace at both ends (spaces, tabs, line breaks, non-breaking spaces) |
| `trimStart()` / `trimEnd()` | The text without whitespace at the start / at the end only |
| `padStart(length, filler)` | The text filled **on the left** until it reaches `length` |
| `padEnd(length, filler)` | The text filled **on the right** until it reaches `length` |

> **Note: language-sensitive case.** `toLowerCase()` uses universal rules. In a few languages, the rules differ: in Turkish, the capital `I` becomes a dotless `ı`. `"TITLE".toLocaleLowerCase("tr-TR")` returns `"tıtle"`. If your application is translated, compare text with the same locale the application uses.

**Unicode normalization.** The same visible text can be stored in different ways. `é` can be one character (`é`) or an `e` followed by a combining accent (`é`). They look identical, but they are different strings:

```ts
// src/module-2/normalization.ts
const composed: string = "Café"; // é as a single character
const decomposed: string = "Café"; // e + combining accent

console.log(`Look the same: ${composed} / ${decomposed}`);
console.log(`Equal: ${composed === decomposed}`);
console.log(`Lengths: ${composed.length} / ${decomposed.length}`);
console.log(`Equal after normalize: ${composed.normalize("NFC") === decomposed.normalize("NFC")}`);
```

```bash
Look the same: Café / Café
Equal: false
Lengths: 4 / 5
Equal after normalize: true
```

`normalize("NFC")` converts both forms into the composed form, so they can be compared.

> **SDET use case:** Text copied from a design document, typed on a Mac keyboard or returned by a different backend can use different forms. An assertion that compares `"Café"` with `"Café"` and fails is a real, hard-to-diagnose flaky test. Normalize both sides when comparing user-visible text that contains accents.

#### Searching and Extracting

```ts
// src/module-2/search-and-extract.ts
const url: string = "https://shop.example.com/checkout?step=payment";

console.log(url.includes("checkout"));
console.log(url.startsWith("https://"));
console.log(url.endsWith("payment"));

console.log(url.indexOf("?"));
console.log(url.indexOf("missing"));
console.log(url.lastIndexOf("/"));

console.log(url.slice(8, 24));
console.log(url.slice(url.indexOf("?") + 1));
console.log(url.slice(-7));
console.log(url.at(-1));
```

```bash
true
true
true
33
-1
24
shop.example.com
step=payment
payment
t
```

| Method | Returns |
|---|---|
| `includes(text)` | `true` if `text` appears anywhere |
| `startsWith(text)` / `endsWith(text)` | `true` if the string begins / ends with `text` |
| `indexOf(text)` | The index of the **first** occurrence, or `-1` if it is not found |
| `indexOf(text, from)` | The same, but starts searching at index `from` |
| `lastIndexOf(text)` | The index of the **last** occurrence, or `-1` |
| `slice(start, end)` | The part from `start` up to, but **not including**, `end` |
| `at(index)` | The character at `index`; negative values count from the end |

> **Note:** `indexOf` returns `-1` when it finds nothing, and `-1` is a valid argument for `slice`, where it means "the last character". Always check for `-1` before using the result as a position.

**`slice` versus `substring`.** Both extract a part of the string, but they treat unusual arguments differently:

```ts
// src/module-2/slice-vs-substring.ts
const word: string = "checkout";

// Negative arguments: slice counts from the end; substring treats them as 0.
console.log(`slice(-3):        "${word.slice(-3)}"`);
console.log(`substring(-3):    "${word.substring(-3)}"`);

// Start greater than end: slice returns ""; substring silently swaps them.
console.log(`slice(5, 2):      "${word.slice(5, 2)}"`);
console.log(`substring(5, 2):  "${word.substring(5, 2)}"`);
```

```bash
slice(-3):        "out"
substring(-3):    "checkout"
slice(5, 2):      ""
substring(5, 2):  "eck"
```

**Use `slice`.** Its behavior is predictable, it supports negative indices, and arrays have a `slice` method that works the same way.

#### Cleaning and Splitting

```ts
// src/module-2/split-join-replace.ts
const csvLine: string = "Ana, QA Engineer ,  Madrid";

// split cuts the string at each separator and returns an array of parts.
console.log(csvLine.split(","));

// A regular expression separator (section 2.4) also removes the spaces around each comma.
console.log(csvLine.split(/\s*,\s*/));

// join does the opposite: it glues the parts of an array with a separator.
console.log(["login", "cart", "checkout"].join(" > "));

// replace changes only the FIRST occurrence when the pattern is a string.
console.log("2026-11-27".replace("-", "/"));

// replaceAll changes every occurrence.
console.log("2026-11-27".replaceAll("-", "/"));
```

```bash
[ 'Ana', ' QA Engineer ', '  Madrid' ]
[ 'Ana', 'QA Engineer', 'Madrid' ]
login > cart > checkout
2026/11-27
2026/11/27
```

> **Note:** `"a,b,,c".split(",")` returns `["a", "b", "", "c"]`: two separators in a row produce an empty string. When you split real data, decide what an empty part means: a missing value, or something to filter out.

---

### 2.3 Practical String Algorithms

Libraries exist for many text tasks, but an SDET who can write these algorithms understands what the libraries do, can debug them, and passes technical interviews, where these exercises are classic.

An **algorithm** is a precise sequence of steps that solves a problem. Two styles appear throughout this section:

- **Procedural:** you write each step yourself, usually with a loop.
- **Functional:** you combine built-in methods, each of which does one transformation.

#### Counting Characters and Substrings

```ts
// src/module-2/count-occurrences.ts
// Procedural: walk through the text and count matches by hand.
function countChar(text: string, target: string): number {
  let count: number = 0;
  for (const char of text) {
    if (char === target) {
      count++;
    }
  }
  return count;
}

// Counting a longer substring with indexOf: jump past each match.
function countSubstring(text: string, target: string): number {
  if (target.length === 0) return 0;

  let count: number = 0;
  let position: number = text.indexOf(target);
  while (position !== -1) {
    count++;
    position = text.indexOf(target, position + target.length);
  }
  return count;
}

const log: string = "ERROR timeout. WARN retry. ERROR timeout. INFO done.";

console.log(countChar("mississippi", "s"));
console.log(countSubstring(log, "ERROR"));
console.log(countSubstring(log, "timeout"));
console.log(countSubstring(log, "FATAL"));
```

```bash
4
2
2
0
```

- `for (const char of text)` visits the string **one code point at a time**, so emoji are never split.
- `count++` is shorthand for `count = count + 1`.
- `while (condition) { ... }` repeats its block as long as the condition is `true`.

**Under the hood.** `countSubstring` performs one `indexOf` per match, and each `indexOf` scans forward from the previous position, so the whole text is read roughly once: the work grows in proportion to the text length. This is described as **O(n)** time ("linear time"), where *n* is the length of the text. An algorithm that rescans the text from the start for every match would be much slower on large logs.

#### Reversing a String

```ts
// src/module-2/reverse-string.ts
// Procedural: build the result by reading from the last character to the first.
function reverseProcedural(text: string): string {
  const characters: string[] = [...text];
  let result: string = "";
  for (let i: number = characters.length - 1; i >= 0; i--) {
    result += characters[i];
  }
  return result;
}

// Functional: split into code points, reverse the array, join it again.
function reverseFunctional(text: string): string {
  return [...text].reverse().join("");
}

// A common but broken version: split("") cuts emoji in half.
function reverseNaive(text: string): string {
  return text.split("").reverse().join("");
}

console.log(reverseProcedural("checkout"));
console.log(reverseFunctional("añb😀"));
console.log(reverseNaive("añb😀"));
```

```bash
tuokcehc
😀bña
��bña
```

The naive version splits the emoji into its two surrogate halves, reverses their order, and produces two invalid characters (`��`). `[...text]` splits by code points and keeps each emoji whole.

> **Note:** `result += characters[i]` builds a new string on every iteration, because strings are immutable. V8 optimizes this internally with **ropes**: it records "this string = left part + right part" and only joins them into one block of memory when needed. For very long texts, the functional version with `join` is still the clearer and safer choice.

#### Palindromes and Two Pointers

A **palindrome** reads the same forward and backward: `"level"`, `"Anita lava la tina"`. Real-world checks must ignore case, spaces, punctuation and accents, so the first step is always to **normalize** the text.

```ts
// src/module-2/palindrome.ts
function normalizeForComparison(text: string): string {
  return text
    .normalize("NFD") // Separate letters from their accents: "é" -> "e" + accent
    .replace(/\p{Diacritic}/gu, "") // Remove the accents
    .toLowerCase()
    .replace(/[^a-z0-9]/g, ""); // Keep only letters and digits
}

// Two pointers: compare the first and last characters, then move both toward the center.
function isPalindrome(text: string): boolean {
  const clean: string = normalizeForComparison(text);
  let left: number = 0;
  let right: number = clean.length - 1;

  while (left < right) {
    if (clean[left] !== clean[right]) {
      return false; // Stop at the first difference.
    }
    left++;
    right--;
  }
  return true;
}

console.log(isPalindrome("level"));
console.log(isPalindrome("Anita lava la tina"));
console.log(isPalindrome("Sé verlas al revés"));
console.log(isPalindrome("checkout"));
```

```bash
true
true
true
false
```

Chaining methods (`text.normalize(...).replace(...).toLowerCase()`) works because each method returns a new string, and the next method is called on that result.

**Why two pointers.** Reversing the whole string and comparing (`clean === reverseFunctional(clean)`) is shorter, but it always builds a full copy. Two pointers use no extra memory and stop at the first difference. Both are O(n); the two-pointer version does less work.

#### Character Frequency

An object can map each character to the number of times it appears. The type `{ [char: string]: number }` is an **index signature**: "an object whose keys are any strings and whose values are numbers" (Module 4 covers it in depth).

```ts
// src/module-2/char-frequency.ts
function charFrequency(text: string): { [char: string]: number } {
  const counts: { [char: string]: number } = {};
  for (const char of text) {
    // A key that does not exist yet reads as undefined, so start from 0.
    counts[char] = (counts[char] ?? 0) + 1;
  }
  return counts;
}

console.log(charFrequency("banana"));
console.log(charFrequency("aab😀😀"));
```

```bash
{ b: 1, a: 3, n: 2 }
{ a: 2, b: 1, '😀': 2 }
```

> **Note:** With the current `tsconfig.json`, TypeScript types `counts[char]` as `number`, even though a missing key really returns `undefined` at runtime. The `?? 0` protects you anyway. Module 8 shows the option `noUncheckedIndexedAccess`, which makes TypeScript include `undefined` in that type.

#### Normalizing Repeated Whitespace

```ts
// src/module-2/collapse-whitespace.ts
// Procedural: copy characters, skipping whitespace that follows other whitespace.
function collapseWhitespaceProcedural(text: string): string {
  let result: string = "";
  let previousWasSpace: boolean = false;

  for (const char of text.trim()) {
    const isSpace: boolean = char.trim() === ""; // Whitespace trims to an empty string.
    if (isSpace) {
      if (!previousWasSpace) {
        result += " ";
      }
    } else {
      result += char;
    }
    previousWasSpace = isSpace;
  }
  return result;
}

// Functional: one regular expression does the same job.
function collapseWhitespaceFunctional(text: string): string {
  return text.trim().replace(/\s+/g, " ");
}

const scraped: string = "  Total:\n\t  $ 59.99\u00A0USD  ";
console.log(`[${collapseWhitespaceProcedural(scraped)}]`);
console.log(`[${collapseWhitespaceFunctional(scraped)}]`);
```

```bash
[Total: $ 59.99 USD]
[Total: $ 59.99 USD]
```

> **SDET use case:** `textContent` read from the page includes every space, line break and indentation from the HTML. Normalizing whitespace before comparing is the difference between a stable assertion and one that breaks every time a developer reformats the HTML. Playwright's `toHaveText` already normalizes whitespace for you; when you read text manually with `textContent()`, it is your job.

---

### 2.4 Regular Expressions

#### What a Regular Expression Is

**Concept.** A **regular expression** (regex, or `RegExp`) is a small pattern language that describes a **shape** of text, instead of an exact text. `"482913"` matches one code; the pattern "exactly six digits" matches every possible code. Think of it as a stencil: you slide it over the text, and it fits wherever the text has the right shape.

**Under the hood.** V8 compiles each regular expression with its engine, **Irregexp**, into bytecode or machine code. The engine uses **backtracking**: it tries to match the pattern from a position, and when a path fails, it goes back and tries the next alternative. This makes regexes powerful, but some badly written patterns can try an enormous number of paths (see "Catastrophic backtracking" below).

#### Creating a Pattern

```ts
// src/module-2/regex-creation.ts
// 1. Literal syntax: the pattern goes between slashes, the flags after the last slash.
const sixDigits: RegExp = /\d{6}/;

// 2. Constructor: useful when the pattern is built from a variable.
//    Inside a normal string, every backslash must be doubled.
const fieldName: string = "email";
const fieldError: RegExp = new RegExp(`${fieldName} is (required|invalid)`, "i");

console.log(sixDigits.test("Your code is 482913"));
console.log(fieldError.test("EMAIL IS REQUIRED"));
console.log(fieldError.source, fieldError.flags);
```

```bash
true
true
email is (required|invalid) i
```

TypeScript checks the syntax of **literal** patterns at compile time, but it cannot check a pattern built from a string with `new RegExp`.

#### The Pattern Language

| Syntax | Meaning | Example | Matches |
|---|---|---|---|
| `abc` | The exact characters | `/cart/` | `"cart"` inside `"add to cart"` |
| `.` | Any character except a line break | `/c.t/` | `"cat"`, `"cut"` |
| `\d` / `\D` | A digit / anything but a digit | `/\d\d/` | `"42"` |
| `\w` / `\W` | A word character (`a-z`, `A-Z`, `0-9`, `_`) / anything else | `/\w+/` | `"user_1"` |
| `\s` / `\S` | Whitespace (including tabs, line breaks, non-breaking spaces) / anything else | `/\s+/` | `"  \n"` |
| `[abc]` | One of the listed characters | `/[aeiou]/` | `"e"` |
| `[a-z]` | One character in the range | `/[0-9a-f]/` | `"c"` |
| `[^abc]` | One character **not** listed | `/[^0-9]/` | `"$"` |
| `*` | 0 or more of the previous element | `/ab*/` | `"a"`, `"abbb"` |
| `+` | 1 or more | `/\d+/` | `"7"`, `"2026"` |
| `?` | 0 or 1 (optional) | `/colou?r/` | `"color"`, `"colour"` |
| `{n}` / `{n,m}` | Exactly `n` / between `n` and `m` | `/\d{4}/` | `"2026"` |
| `^` / `$` | Start / end of the text | `/^\d+$/` | `"123"`, but not `"a123"` |
| `\b` | A word boundary: between a word character and a non-word character | `/\bcart\b/` | `"cart"`, but not `"cartoon"` |
| `a\|b` | Either `a` or `b` | `/USD\|EUR/` | `"EUR"` |
| `( )` | A group: repeat or capture a part | `/(ab)+/` | `"abab"` |
| `(?<name> )` | A **named** capturing group | `/(?<year>\d{4})/` | `"2026"`, captured as `year` |
| `(?: )` | A group that does not capture | `/(?:https?):\/\//` | `"https://"` |
| `\.` `\$` `\(` | A special character taken literally | `/\$\d+/` | `"$15"` |

**Flags** change how the whole pattern behaves:

| Flag | Name | Effect |
|---|---|---|
| `g` | global | Find **every** match, not only the first |
| `i` | ignore case | `/cart/i` matches `"CART"` |
| `m` | multiline | `^` and `$` match at the start and end of **each line** |
| `s` | dotAll | `.` also matches line breaks |
| `u` | unicode | Treat the text as code points; required for `\p{...}` classes such as `\p{L}` (any letter in any language) |
| `y` | sticky | Match only at the exact position stored in `lastIndex` |
| `d` | indices | Also return the start and end position of each group |

> **Note:** A newer flag, `v`, extends `u` with set operations. TypeScript only accepts it when `target` is ES2024 or later, and this course uses ES2022: `error TS1501: This regular expression flag is only available when targeting 'es2024' or later.`

#### `test`, `match`, and `matchAll`

```ts
// src/module-2/regex-methods.ts
const message: string = "Order A-1001 shipped. Order B-2002 pending.";
const orderPattern: RegExp = /(?<letter>[A-Z])-(?<number>\d+)/;

// test: does the pattern appear? Returns a boolean.
console.log(orderPattern.test(message));

// match WITHOUT the g flag: the first match, with its groups and position.
const first: RegExpMatchArray | null = message.match(orderPattern);
if (first !== null && first.groups !== undefined) {
  console.log(first[0], first.groups.letter, first.groups.number, first.index);
}

// match WITH the g flag: every matched text, but WITHOUT groups.
console.log(message.match(/[A-Z]-\d+/g));

// matchAll (requires g): every match, each one WITH its groups.
for (const match of message.matchAll(/(?<letter>[A-Z])-(?<number>\d+)/g)) {
  console.log(`letter=${match.groups?.letter} number=${match.groups?.number} at ${match.index}`);
}

// No match: match returns null.
console.log("no orders here".match(/[A-Z]-\d+/g));
```

```bash
true
A-1001 A 1001 6
[ 'A-1001', 'B-2002' ]
letter=A number=1001 at 6
letter=B number=2002 at 28
null
```

| Method | Returns | Use it to |
|---|---|---|
| `regex.test(text)` | `boolean` | Validate: does the text have the shape? |
| `text.match(regex)` without `g` | The first match with its groups, or `null` | Extract one value |
| `text.match(regex)` with `g` | An array of matched texts, or `null` | List every match, without groups |
| `text.matchAll(regex)` with `g` | An iterator of matches, each with groups | Extract structured data from every match |
| `text.replace(regex, replacement)` | A new string | Transform matches |

- `RegExpMatchArray | null` means "a match result, or `null` if nothing matched". TypeScript forces you to check for `null` before using it.
- `match.groups?.letter` uses **optional chaining**: if `groups` is `undefined`, the whole expression becomes `undefined` instead of crashing.

> **Note: TypeScript does not know your group names.** It types `groups` as "an object with any string keys and string values". A typo such as `match.groups.nubmer` compiles without error and returns `undefined` at runtime. Copy group names carefully, and cover them with a test.

**Replacing with groups.** In the replacement text, `$<name>` inserts a named group:

```ts
// src/module-2/regex-replace.ts
const isoDate: string = "2026-11-27";
const usDate: string = isoDate.replace(/(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/, "$<month>/$<day>/$<year>");
console.log(usDate);

// A function as the replacement: it receives each match and returns the new text.
const masked: string = "Card 4111111111111111 approved".replace(/\d{12}(?=\d{4})/, (digits: string): string =>
  "*".repeat(digits.length),
);
console.log(masked);
```

```bash
11/27/2026
Card ************1111 approved
```

`(?=\d{4})` is a **lookahead**: it requires four digits to follow, but does not include them in the match, so they are not replaced.

#### Two Traps: Shared State and Special Characters

**1. A `g` regex remembers its position.** A regex with the `g` (or `y`) flag stores `lastIndex`, the position where the next search starts. `test` updates it, so reusing the same regex gives alternating results:

```ts
// src/module-2/regex-lastindex.ts
const hasDigits: RegExp = /\d+/g;

console.log(hasDigits.test("order 42"), hasDigits.lastIndex);
console.log(hasDigits.test("order 42"), hasDigits.lastIndex);
console.log(hasDigits.test("order 42"), hasDigits.lastIndex);

// Fix: do not use g for yes/no checks.
const hasDigitsNoFlag: RegExp = /\d+/;
console.log(hasDigitsNoFlag.test("order 42"), hasDigitsNoFlag.test("order 42"));
```

```bash
true 8
false 0
true 8
true true
```

The second call starts searching at position 8, the end of the text, finds nothing, returns `false` and resets `lastIndex` to 0.

> **SDET use case:** A shared helper `const ORDER_ID = /[A-Z]-\d+/g` used with `test()` in several assertions passes and fails alternately, depending on how many checks ran before. Never use the `g` flag with `test()`.

**2. Special characters must be escaped.** Characters such as `.`, `+`, `$`, `(`, `?` and `*` have special meanings. To build a pattern from text that may contain them, such as a product name typed by a user, escape them first:

```ts
// src/module-2/regex-escape.ts
function escapeRegExp(text: string): string {
  // $& in the replacement means "the matched text": each special character gets a backslash.
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const productName: string = "Plan Pro (12 months) + $5";
const unsafe: RegExp = new RegExp(productName);
const safe: RegExp = new RegExp(escapeRegExp(productName));

console.log(escapeRegExp(productName));
console.log(`Unsafe pattern matches itself: ${unsafe.test(productName)}`);
console.log(`Safe pattern matches itself:   ${safe.test(productName)}`);
```

```bash
Plan Pro \(12 months\) \+ \$5
Unsafe pattern matches itself: false
Safe pattern matches itself:   true
```

> **Note:** Recent runtimes, including Node.js 24 and later, include a built-in `RegExp.escape`. TypeScript only recognizes it when the `lib` option includes ES2025 (`error TS2550: Property 'escape' does not exist on type 'RegExpConstructor'`). The function above works everywhere.

#### Catastrophic Backtracking

**Concept.** Some patterns force the engine to try an exponential number of paths when a match **fails**. The classic shape is a repetition inside another repetition, such as `(a+)+`.

```ts
// src/module-2/catastrophic-backtracking.ts
const dangerous: RegExp = /^(a+)+$/;

// Warm-up: V8 first runs a new regex as bytecode, then compiles it to machine code.
dangerous.test("aaaa!");

for (const length of [22, 24, 26]) {
  const input: string = `${"a".repeat(length)}!`; // The final "!" makes the match fail.
  const start: number = performance.now();
  dangerous.test(input);
  console.log(`${length} characters: ${Math.round(performance.now() - start)} ms`);
}
```

```bash
22 characters: 38 ms
24 characters: 153 ms
26 characters: 618 ms
```

(Your times will differ, but each 2 extra characters multiply the time by about 4.) The warm-up call matters for the measurement: Irregexp first runs a new pattern as bytecode, which is slower, and compiles it to machine code after its first use. Without the warm-up, the first measurement includes that extra cost. At 40 characters, the check would take hours, and because the event loop is blocked (Module 1), nothing else in the process runs meanwhile. When it is triggered on purpose against a server, this is called a **ReDoS** (Regular expression Denial of Service) attack.

**How to avoid it:** never nest unlimited repetitions (`(a+)+`, `(\w*)*`), make alternatives mutually exclusive, and anchor patterns with `^` and `$`. `/^a+$/` matches the same texts with no risk.

#### Real SDET Cases

##### Extracting a One-Time Password (OTP)

```ts
// src/module-2/extract-otp.ts
function extractOtp(message: string): string | null {
  // \b on both sides: exactly six digits, not part of a longer number.
  const match: RegExpMatchArray | null = message.match(/\b(?<code>\d{6})\b/);
  return match?.groups?.code ?? null;
}

console.log(extractOtp("Your verification code is 482913. It expires in 10 minutes."));
console.log(extractOtp("Call 5550123456 for help. Code: 007421"));
console.log(extractOtp("No code in this message"));
```

```bash
482913
007421
null
```

The ten-digit phone number is ignored because `\b\d{6}\b` requires the six digits to stand alone.

> **SDET use case:** End-to-end tests of login, sign-up and password reset flows read the code from a test inbox or an SMS service API, extract it, and type it into the page. A robust extraction pattern is what keeps those tests from failing when the message wording changes.

##### Extracting a Money Value

```ts
// src/module-2/extract-money.ts
function parseUsdAmount(text: string): number {
  // Capture digits with optional thousands commas and an optional decimal part.
  const match: RegExpMatchArray | null = text.match(/(?<amount>\d{1,3}(?:,\d{3})*(?:\.\d+)?)/);
  if (match === null || match.groups === undefined) {
    throw new Error(`No amount found in "${text}"`);
  }
  // Remove the thousands separators before converting to a number.
  return Number(match.groups.amount.replaceAll(",", ""));
}

console.log(parseUsdAmount("$ 1,250.50 USD"));
console.log(parseUsdAmount("Total: $59.99"));
console.log(parseUsdAmount("Subtotal $ 1,000,000"));
```

```bash
1250.5
59.99
1000000
```

`1250.50` prints as `1250.5`: they are the same number, and JavaScript does not keep trailing zeros. To display it with two decimals, use `value.toFixed(2)`, which returns the text `"1250.50"`.

##### Validating Formats: UUID, Email, ISO 8601 Date

```ts
// src/module-2/format-validators.ts
// UUID: 8-4-4-4-12 hexadecimal digits; the version digit (1-8) and the variant digit (8, 9, a, b) have fixed positions.
const UUID_PATTERN: RegExp = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Email: a pragmatic check (text, one @, a domain with a dot), not the full official specification.
const EMAIL_PATTERN: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ISO 8601 date-time in UTC or with an offset, such as 2026-11-27T14:30:00Z.
const ISO_DATE_TIME_PATTERN: RegExp =
  /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})T(?<hour>\d{2}):(?<minute>\d{2}):(?<second>\d{2})(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/;

console.log(UUID_PATTERN.test("3f2b8c1e-9d4a-4b7e-a1c2-5e6f7a8b9c0d"));
console.log(UUID_PATTERN.test("3f2b8c1e-9d4a-0b7e-a1c2-5e6f7a8b9c0d"));
console.log(EMAIL_PATTERN.test("qa.team+signup@example.com"));
console.log(EMAIL_PATTERN.test("qa team@example.com"));
console.log(ISO_DATE_TIME_PATTERN.test("2026-11-27T14:30:00Z"));
console.log(ISO_DATE_TIME_PATTERN.test("2026-11-27T14:30:00.123-06:00"));
console.log(ISO_DATE_TIME_PATTERN.test("27/11/2026 14:30"));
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

**A regex checks shape, not meaning.** `2026-02-30T10:00:00Z` has the right shape, but February 30 does not exist. Worse, JavaScript's `Date` does not reject it: it silently **rolls over** to March 2.

```ts
// src/module-2/date-rollover.ts
const impossible: Date = new Date("2026-02-30T10:00:00Z");
console.log(impossible.toISOString());
console.log(String(new Date("2026-13-01T10:00:00Z")));
```

```bash
2026-03-02T10:00:00.000Z
Invalid Date
```

A month of `13` is rejected (`Invalid Date`), but day `30` in February is not. To validate a date completely, build it from its parts and check that the parts survive unchanged. Exercise 9 asks you to write that check.

> **SDET use case:** API contract tests check that every `id` is a UUID, every `email` looks like an email, and every `createdAt` is a real ISO 8601 date. These checks catch serialization bugs, such as a date returned as `"27/11/2026"` or an ID returned as a number, that functional tests never notice.

---

### Module 2 Exercises

Ten exercises. Each solution includes `assert` checks: a correct solution runs without errors and prints a confirmation message.

#### Exercise 1: Robust Text Comparison

Write `textMatches(actual: string, expected: string): boolean`. It returns `true` when both texts are equal after:

1. Normalizing Unicode to NFC.
2. Collapsing every run of whitespace (including non-breaking spaces and line breaks) into one space, and trimming both ends.
3. Ignoring the difference between capital and small letters.

**Expected results:**

| `actual` | `expected` | Result |
|---|---|---|
| `"  Add to Cart\n"` | `"add to cart"` | `true` |
| `"Café Menu"` | `"Café menu"` | `true` |
| `"Total:\u00A0$ 59.99"` | `"total: $ 59.99"` | `true` |
| `"Add to Cart"` | `"Add to Wishlist"` | `false` |
| `""` | `"   "` | `true` |

<details>
<summary>Solution</summary>

```ts
// src/module-2/exercise-1.ts
import assert from "node:assert/strict";

function canonical(text: string): string {
  return text.normalize("NFC").replace(/\s+/g, " ").trim().toLowerCase();
}

function textMatches(actual: string, expected: string): boolean {
  // Apply exactly the same transformation to both sides, then compare strictly.
  return canonical(actual) === canonical(expected);
}

assert.equal(textMatches("  Add to Cart\n", "add to cart"), true);
assert.equal(textMatches("Café Menu", "Café menu"), true);
assert.equal(textMatches("Total:\u00A0$ 59.99", "total: $ 59.99"), true);
assert.equal(textMatches("Add to Cart", "Add to Wishlist"), false);
assert.equal(textMatches("", "   "), true);
console.log("textMatches handles every case");
```

The key design decision: one `canonical` function, applied to **both** sides. Transforming only one side is a common bug.

</details>

#### Exercise 2: Formatting Order Numbers and Masking Cards

Write two functions:

1. `formatOrderNumber(sequence: number): string`, which returns `ORD-` followed by the number padded with zeros to 6 digits. It must throw an `Error` if the number is not an integer between 1 and 999999.
2. `maskCard(cardNumber: string): string`, which removes spaces and dashes, keeps only the last 4 digits, and returns them as `**** **** **** 1234`. It must throw an `Error` if the cleaned number does not have between 13 and 19 digits.

**Expected results:**

| Call | Result |
|---|---|
| `formatOrderNumber(7)` | `"ORD-000007"` |
| `formatOrderNumber(123456)` | `"ORD-123456"` |
| `formatOrderNumber(0)` | Error |
| `formatOrderNumber(1.5)` | Error |
| `maskCard("4111 1111 1111 1111")` | `"**** **** **** 1111"` |
| `maskCard("5500-0000-0000-0004")` | `"**** **** **** 0004"` |
| `maskCard("1234")` | Error |

<details>
<summary>Solution</summary>

```ts
// src/module-2/exercise-2.ts
import assert from "node:assert/strict";

function formatOrderNumber(sequence: number): string {
  if (!Number.isInteger(sequence) || sequence < 1 || sequence > 999_999) {
    throw new Error(`Invalid order sequence: ${sequence}`);
  }
  return `ORD-${String(sequence).padStart(6, "0")}`;
}

function maskCard(cardNumber: string): string {
  const digits: string = cardNumber.replace(/[\s-]/g, "");
  if (!/^\d{13,19}$/.test(digits)) {
    throw new Error("A card number must have between 13 and 19 digits");
  }
  return `**** **** **** ${digits.slice(-4)}`;
}

assert.equal(formatOrderNumber(7), "ORD-000007");
assert.equal(formatOrderNumber(123456), "ORD-123456");
assert.throws(() => formatOrderNumber(0));
assert.throws(() => formatOrderNumber(1.5));
assert.equal(maskCard("4111 1111 1111 1111"), "**** **** **** 1111");
assert.equal(maskCard("5500-0000-0000-0004"), "**** **** **** 0004");
assert.throws(() => maskCard("1234"));
console.log("Formatting and masking work");
```

`padStart` only works on strings, which is why the number is converted with `String(sequence)` first.

</details>

#### Exercise 3: Counting Occurrences, With and Without Overlap

Write `countOccurrences(text: string, target: string, overlapping: boolean): number` **without** regular expressions.

- Without overlap, `"aaaa"` contains `"aa"` **2** times (positions 0 and 2).
- With overlap, it contains `"aa"` **3** times (positions 0, 1 and 2).
- An empty `target` returns `0`.

**Expected results:**

| Call | Result |
|---|---|
| `countOccurrences("aaaa", "aa", false)` | `2` |
| `countOccurrences("aaaa", "aa", true)` | `3` |
| `countOccurrences("ERROR x ERROR y ERROR", "ERROR", false)` | `3` |
| `countOccurrences("abc", "d", true)` | `0` |
| `countOccurrences("abc", "", false)` | `0` |

<details>
<summary>Solution</summary>

```ts
// src/module-2/exercise-3.ts
import assert from "node:assert/strict";

function countOccurrences(text: string, target: string, overlapping: boolean): number {
  if (target.length === 0) return 0;

  // With overlap, the next search starts one position later.
  // Without overlap, it starts right after the whole match.
  const step: number = overlapping ? 1 : target.length;

  let count: number = 0;
  let position: number = text.indexOf(target);
  while (position !== -1) {
    count++;
    position = text.indexOf(target, position + step);
  }
  return count;
}

assert.equal(countOccurrences("aaaa", "aa", false), 2);
assert.equal(countOccurrences("aaaa", "aa", true), 3);
assert.equal(countOccurrences("ERROR x ERROR y ERROR", "ERROR", false), 3);
assert.equal(countOccurrences("abc", "d", true), 0);
assert.equal(countOccurrences("abc", "", false), 0);
console.log("countOccurrences handles overlap correctly");
```

Without the empty-target check, `indexOf("")` returns `0` at every position, and with a step of `0` the loop would never end.

</details>

#### Exercise 4: Unicode-Safe Reversal

Write two versions of a function that reverses a string by **code points**: `reverseLoop` (procedural, with a `for` loop that counts down) and `reverseChain` (functional, with method chaining). Both must keep emoji intact.

**Expected results:**

| Input | Result |
|---|---|
| `"checkout"` | `"tuokcehc"` |
| `"añb😀"` | `"😀bña"` |
| `""` | `""` |
| `"a"` | `"a"` |

Extra check: reversing twice must return the original text for every input.

<details>
<summary>Solution</summary>

```ts
// src/module-2/exercise-4.ts
import assert from "node:assert/strict";

function reverseLoop(text: string): string {
  const codePoints: string[] = [...text];
  let result: string = "";
  for (let i: number = codePoints.length - 1; i >= 0; i--) {
    result += codePoints[i];
  }
  return result;
}

function reverseChain(text: string): string {
  return [...text].reverse().join("");
}

const cases: { input: string; expected: string }[] = [
  { input: "checkout", expected: "tuokcehc" },
  { input: "añb😀", expected: "😀bña" },
  { input: "", expected: "" },
  { input: "a", expected: "a" },
];

for (const { input, expected } of cases) {
  assert.equal(reverseLoop(input), expected);
  assert.equal(reverseChain(input), expected);
  // Property check: reversing twice gives back the original.
  assert.equal(reverseChain(reverseLoop(input)), input);
}
console.log("Both reversals are Unicode-safe");
```

`const { input, expected } of cases` uses **destructuring**: it takes the `input` and `expected` properties of each object and stores them in variables with the same names. Module 4 covers it in depth.

The last assertion is a **property-based** check: instead of one expected value, it verifies a rule that must hold for every input. Professional test suites use this idea to find edge cases automatically.

</details>

#### Exercise 5: Sentence Palindromes

Write `isSentencePalindrome(text: string): boolean`. It must ignore capital letters, spaces, punctuation and accents, and treat `ñ` as `n`. If the text has no letters or digits at all, it returns `false`.

**Expected results:**

| Input | Result |
|---|---|
| `"A man, a plan, a canal: Panama!"` | `true` |
| `"Sé verlas al revés"` | `true` |
| `"Añora la roña"` | `true` |
| `"Playwright"` | `false` |
| `"!!!"` | `false` |

<details>
<summary>Solution</summary>

```ts
// src/module-2/exercise-5.ts
import assert from "node:assert/strict";

function isSentencePalindrome(text: string): boolean {
  const clean: string = text
    .normalize("NFD") // "ñ" -> "n" + tilde, "é" -> "e" + accent
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  if (clean.length === 0) return false;

  let left: number = 0;
  let right: number = clean.length - 1;
  while (left < right) {
    if (clean[left] !== clean[right]) return false;
    left++;
    right--;
  }
  return true;
}

assert.equal(isSentencePalindrome("A man, a plan, a canal: Panama!"), true);
assert.equal(isSentencePalindrome("Sé verlas al revés"), true);
assert.equal(isSentencePalindrome("Añora la roña"), true);
assert.equal(isSentencePalindrome("Playwright"), false);
assert.equal(isSentencePalindrome("!!!"), false);
console.log("Sentence palindromes detected correctly");
```

`NFD` decomposes `ñ` into `n` plus a combining tilde, and `\p{Diacritic}` (with the `u` flag) matches every accent mark in Unicode, so one replacement handles every language.

</details>

#### Exercise 6: The Most Frequent Character

Write `mostFrequentChar(text: string): { char: string; count: number } | null`. It ignores whitespace and case. If two characters have the same count, return the one that appears **first** in the text. For text with no non-whitespace characters, return `null`.

**Expected results:**

| Input | Result |
|---|---|
| `"banana"` | `{ char: "a", count: 3 }` |
| `"Mississippi"` | `{ char: "i", count: 4 }` |
| `"abab"` | `{ char: "a", count: 2 }` (tie, `a` appears first) |
| `"aA bB"` | `{ char: "a", count: 2 }` |
| `"   "` | `null` |

<details>
<summary>Solution</summary>

```ts
// src/module-2/exercise-6.ts
import assert from "node:assert/strict";

function mostFrequentChar(text: string): { char: string; count: number } | null {
  const counts: { [char: string]: number } = {};
  // Characters in order of first appearance, to resolve ties.
  const order: string[] = [];

  for (const char of text.toLowerCase()) {
    if (char.trim() === "") continue; // Skip whitespace.
    if (counts[char] === undefined) {
      counts[char] = 0;
      order.push(char);
    }
    counts[char]++;
  }

  let best: { char: string; count: number } | null = null;
  for (const char of order) {
    const count: number = counts[char] ?? 0;
    // Strictly greater: on a tie, the earlier character stays.
    if (best === null || count > best.count) {
      best = { char, count };
    }
  }
  return best;
}

assert.deepEqual(mostFrequentChar("banana"), { char: "a", count: 3 });
assert.deepEqual(mostFrequentChar("Mississippi"), { char: "i", count: 4 });
assert.deepEqual(mostFrequentChar("abab"), { char: "a", count: 2 });
assert.deepEqual(mostFrequentChar("aA bB"), { char: "a", count: 2 });
assert.equal(mostFrequentChar("   "), null);
console.log("mostFrequentChar resolves ties by first appearance");
```

- `continue` skips the rest of the current loop iteration and moves to the next character.
- `{ char, count }` is shorthand for `{ char: char, count: count }`.
- `"Mississippi"`: `i` and `s` both appear 4 times. `i` appears first (index 1, versus index 2 for `s`), so it wins the tie.

</details>

#### Exercise 7: Extract the OTP From Real Messages

Write `extractOtp(message: string): string | null`. The code can appear in three formats, and the function must return it as 6 digits without separators:

- `482913`
- `482-913` (with a dash in the middle)
- `482 913` (with a space in the middle)

It must ignore longer numbers (such as phone numbers), numbers that are part of a word (such as `ID123456X`), and amounts with decimals. If there is no code, return `null`.

**Expected results:**

| Message | Result |
|---|---|
| `"Your code is 482913."` | `"482913"` |
| `"Use 482-913 to sign in"` | `"482913"` |
| `"Código: 482 913"` | `"482913"` |
| `"Call 5550123456 now"` | `null` |
| `"Ref ID123456X"` | `null` |
| `"Charged 123456.78 to your card"` | `null` |
| `"Hello!"` | `null` |

<details>
<summary>Solution</summary>

```ts
// src/module-2/exercise-7.ts
import assert from "node:assert/strict";

function extractOtp(message: string): string | null {
  // (?<!...) is a lookbehind: the code must NOT be preceded by a word character, a dot or a comma.
  // (?!...) is a lookahead: it must NOT be followed by a word character, or a dot/comma plus a digit.
  const pattern: RegExp = /(?<![\w.,])(?<first>\d{3})[-\s]?(?<second>\d{3})(?![\w]|[.,]\d)/;
  const match: RegExpMatchArray | null = message.match(pattern);
  if (match === null || match.groups === undefined) {
    return null;
  }
  return `${match.groups.first}${match.groups.second}`;
}

assert.equal(extractOtp("Your code is 482913."), "482913");
assert.equal(extractOtp("Use 482-913 to sign in"), "482913");
assert.equal(extractOtp("Código: 482 913"), "482913");
assert.equal(extractOtp("Call 5550123456 now"), null);
assert.equal(extractOtp("Ref ID123456X"), null);
assert.equal(extractOtp("Charged 123456.78 to your card"), null);
assert.equal(extractOtp("Hello!"), null);
console.log("extractOtp handles every message format");
```

Why `\b` is not enough here: in `"Your code is 482913."`, the final dot must be allowed (it ends the sentence), but in `"123456.78"`, the dot followed by a digit means it is a decimal amount. The lookahead `(?![\w]|[.,]\d)` encodes exactly that rule.

</details>

#### Exercise 8: Parse Money in Two Formats

Write `parseMoney(text: string): number`. It must support:

- US format: `,` for thousands and `.` for decimals: `"$ 1,250.50 USD"`.
- European format: `.` for thousands and `,` for decimals: `"1.250,50 €"`.
- An optional minus sign anywhere before the digits: `"-$15.00"`, `"$ -15.00"`.
- No decimals: `"USD 99"`, `"€ 1.000"`.

Rule to decide the format: if the **last** separator (`.` or `,`) is followed by exactly 1 or 2 digits at the end of the number, it is the decimal separator; every other separator is a thousands separator. If the text contains no digits, throw an `Error`.

**Expected results:**

| Input | Result |
|---|---|
| `"$ 1,250.50 USD"` | `1250.5` |
| `"1.250,50 €"` | `1250.5` |
| `"-$15.00"` | `-15` |
| `"$ -15.00"` | `-15` |
| `"USD 99"` | `99` |
| `"€ 1.000"` | `1000` |
| `"$1,000,000"` | `1000000` |
| `"Free"` | Error |

<details>
<summary>Solution</summary>

```ts
// src/module-2/exercise-8.ts
import assert from "node:assert/strict";

function parseMoney(text: string): number {
  // The number: a first digit, then digits and separators, ending in a digit.
  const match: RegExpMatchArray | null = text.match(/(?<number>\d[\d.,]*\d|\d)/);
  if (match === null || match.groups === undefined || match.index === undefined) {
    throw new Error(`No amount found in "${text}"`);
  }

  const raw: string = match.groups.number;
  // Negative if a minus sign appears anywhere before the digits.
  const isNegative: boolean = text.slice(0, match.index).includes("-");

  const lastSeparator: number = Math.max(raw.lastIndexOf("."), raw.lastIndexOf(","));
  const digitsAfterLast: number = raw.length - lastSeparator - 1;

  let normalized: string;
  if (lastSeparator !== -1 && (digitsAfterLast === 1 || digitsAfterLast === 2)) {
    // The last separator is the decimal point; every other separator is a thousands separator.
    const integerPart: string = raw.slice(0, lastSeparator).replace(/[.,]/g, "");
    const decimalPart: string = raw.slice(lastSeparator + 1);
    normalized = `${integerPart}.${decimalPart}`;
  } else {
    // No decimals: every separator is a thousands separator.
    normalized = raw.replace(/[.,]/g, "");
  }

  const value: number = Number(normalized);
  return isNegative ? -value : value;
}

assert.equal(parseMoney("$ 1,250.50 USD"), 1250.5);
assert.equal(parseMoney("1.250,50 €"), 1250.5);
assert.equal(parseMoney("-$15.00"), -15);
assert.equal(parseMoney("$ -15.00"), -15);
assert.equal(parseMoney("USD 99"), 99);
assert.equal(parseMoney("€ 1.000"), 1000);
assert.equal(parseMoney("$1,000,000"), 1000000);
assert.throws(() => parseMoney("Free"), { message: 'No amount found in "Free"' });
console.log("parseMoney handles US and European formats");
```

- `let normalized: string;` declares the variable without a value; TypeScript checks that every path through the `if`/`else` assigns it before it is used.
- `\d[\d.,]*\d|\d` means "a digit, then any digits or separators, ending in a digit; or a single digit". Requiring a digit at both ends keeps a final period, as in `"Total: $5."`, out of the number.

> **Note:** A text like `"1,250"` is ambiguous: 1250 in the US, 1.25 in some European countries. This solution follows the rule in the statement (three digits after the separator means thousands). In a real project, read the expected locale from the test configuration instead of guessing.

</details>

#### Exercise 9: Complete Format Validators

Write three validators:

1. `isUuid(value: string): boolean`: UUID versions 1 to 8, case-insensitive.
2. `isEmail(value: string): boolean`: the pragmatic rule from section 2.4, plus: the domain must not start or end with a dot or contain two dots in a row, and the whole address has at most 254 characters.
3. `isIsoDateTime(value: string): boolean`: the shape from section 2.4, **and** a real calendar date and time (no February 30, no hour 24, no minute 60). Use `Date.UTC(year, monthIndex, day, hour, minute, second)` to build the date, where `monthIndex` starts at `0` for January, then check that the parts did not roll over.

**Expected results:**

| Call | Result |
|---|---|
| `isUuid("3F2B8C1E-9D4A-4B7E-A1C2-5E6F7A8B9C0D")` | `true` |
| `isUuid("3f2b8c1e9d4a4b7ea1c25e6f7a8b9c0d")` | `false` |
| `isEmail("qa.team+signup@example.com")` | `true` |
| `isEmail("qa@example..com")` | `false` |
| `isEmail("qa@.example.com")` | `false` |
| `isIsoDateTime("2026-11-27T14:30:00Z")` | `true` |
| `isIsoDateTime("2028-02-29T00:00:00+01:00")` | `true` (2028 is a leap year) |
| `isIsoDateTime("2026-02-29T00:00:00Z")` | `false` (2026 is not) |
| `isIsoDateTime("2026-04-31T10:00:00Z")` | `false` (April has 30 days) |
| `isIsoDateTime("2026-11-27T24:00:00Z")` | `false` |

<details>
<summary>Solution</summary>

```ts
// src/module-2/exercise-9.ts
import assert from "node:assert/strict";

const UUID_PATTERN: RegExp = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const EMAIL_PATTERN: RegExp = /^[^\s@]+@(?<domain>[^\s@]+\.[^\s@]+)$/;
const ISO_DATE_TIME_PATTERN: RegExp =
  /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})T(?<hour>\d{2}):(?<minute>\d{2}):(?<second>\d{2})(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/;

function isUuid(value: string): boolean {
  return UUID_PATTERN.test(value);
}

function isEmail(value: string): boolean {
  if (value.length > 254) return false;
  const match: RegExpMatchArray | null = value.match(EMAIL_PATTERN);
  if (match === null || match.groups === undefined) return false;

  const domain: string = match.groups.domain;
  return !domain.startsWith(".") && !domain.endsWith(".") && !domain.includes("..");
}

function isIsoDateTime(value: string): boolean {
  const match: RegExpMatchArray | null = value.match(ISO_DATE_TIME_PATTERN);
  if (match === null || match.groups === undefined) return false;

  const year: number = Number(match.groups.year);
  const month: number = Number(match.groups.month);
  const day: number = Number(match.groups.day);
  const hour: number = Number(match.groups.hour);
  const minute: number = Number(match.groups.minute);
  const second: number = Number(match.groups.second);

  // Date.UTC rolls invalid values over (Feb 30 -> Mar 2, hour 24 -> next day).
  // If any part changed, the original value was not a real date and time.
  const date: Date = new Date(Date.UTC(year, month - 1, day, hour, minute, second));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day &&
    date.getUTCHours() === hour &&
    date.getUTCMinutes() === minute &&
    date.getUTCSeconds() === second
  );
}

assert.equal(isUuid("3F2B8C1E-9D4A-4B7E-A1C2-5E6F7A8B9C0D"), true);
assert.equal(isUuid("3f2b8c1e9d4a4b7ea1c25e6f7a8b9c0d"), false);
assert.equal(isEmail("qa.team+signup@example.com"), true);
assert.equal(isEmail("qa@example..com"), false);
assert.equal(isEmail("qa@.example.com"), false);
assert.equal(isIsoDateTime("2026-11-27T14:30:00Z"), true);
assert.equal(isIsoDateTime("2028-02-29T00:00:00+01:00"), true);
assert.equal(isIsoDateTime("2026-02-29T00:00:00Z"), false);
assert.equal(isIsoDateTime("2026-04-31T10:00:00Z"), false);
assert.equal(isIsoDateTime("2026-11-27T24:00:00Z"), false);
console.log("All format validators pass");
```

The validator checks the date parts as written, before applying the offset (`+01:00`): it answers "is this a real calendar date and time?", which is the question a contract test asks.

</details>

#### Exercise 10: Scrape a Table and Assert Its Totals

Your test reads the text of an orders table with `textContent()`. It arrives as one block of text, with inconsistent spacing:

```ts
// src/module-2/exercise-10-data.ts
export const ordersTableText: string = `
  Order   | Date       | Amount      | Status
  A-1001  | 2026-11-20 | $ 59.99     | Shipped
  A-1002  | 2026-11-21 |   $1,250.00 | Pending
  B-2001  | 2026-11-22 | $ 15.50     |  Shipped
  Totals: 3 orders, $ 1,325.49
`;
```

Write, in `src/module-2/exercise-10.ts`:

1. `parseOrders(text: string)`, which uses `matchAll` with named groups to return an array of objects `{ id: string; date: string; amountCents: number; status: string }`. Ignore the header and the totals line. Store amounts in **cents** (integers) to avoid decimal errors.
2. `parseFooter(text: string)`, which returns `{ count: number; totalCents: number }` from the totals line.
3. Assertions that verify: there are 3 orders, the footer count equals the number of rows, the footer total equals the sum of the rows, and exactly 2 orders are `"Shipped"`.

**Expected results:**

| Check | Expected |
|---|---|
| First order | `{ id: "A-1001", date: "2026-11-20", amountCents: 5999, status: "Shipped" }` |
| Number of orders | `3` |
| Sum of `amountCents` | `132549` |
| Footer | `{ count: 3, totalCents: 132549 }` |
| Orders with status `"Shipped"` | `2` |

<details>
<summary>Solution</summary>

```ts
// src/module-2/exercise-10.ts
import assert from "node:assert/strict";
import { ordersTableText } from "./exercise-10-data.ts";

type Order = { id: string; date: string; amountCents: number; status: string };

function toCents(amount: string): number {
  // "1,250.00" -> "1250.00" -> 1250 -> 125000. Math.round removes floating-point noise.
  return Math.round(Number(amount.replaceAll(",", "")) * 100);
}

function parseOrders(text: string): Order[] {
  // The m flag makes ^ and $ match at each line; each row must start with an order ID.
  const rowPattern: RegExp =
    /^\s*(?<id>[A-Z]-\d{4})\s*\|\s*(?<date>\d{4}-\d{2}-\d{2})\s*\|\s*\$\s*(?<amount>[\d,]+\.\d{2})\s*\|\s*(?<status>\w+)\s*$/gm;

  const orders: Order[] = [];
  for (const match of text.matchAll(rowPattern)) {
    const groups: { [key: string]: string } | undefined = match.groups;
    if (groups === undefined) continue;
    orders.push({
      id: groups.id ?? "",
      date: groups.date ?? "",
      amountCents: toCents(groups.amount ?? "0"),
      status: groups.status ?? "",
    });
  }
  return orders;
}

function parseFooter(text: string): { count: number; totalCents: number } {
  const match: RegExpMatchArray | null = text.match(
    /Totals:\s*(?<count>\d+)\s+orders,\s*\$\s*(?<total>[\d,]+\.\d{2})/,
  );
  if (match === null || match.groups === undefined) {
    throw new Error("Totals line not found");
  }
  return { count: Number(match.groups.count), totalCents: toCents(match.groups.total ?? "0") };
}

const orders: Order[] = parseOrders(ordersTableText);
const footer: { count: number; totalCents: number } = parseFooter(ordersTableText);

let sumCents: number = 0;
let shippedCount: number = 0;
for (const order of orders) {
  sumCents += order.amountCents;
  if (order.status === "Shipped") shippedCount++;
}

assert.deepEqual(orders[0], { id: "A-1001", date: "2026-11-20", amountCents: 5999, status: "Shipped" });
assert.equal(orders.length, 3);
assert.equal(sumCents, 132549);
assert.deepEqual(footer, { count: 3, totalCents: 132549 });
assert.equal(footer.count, orders.length, "Footer count must match the rows");
assert.equal(footer.totalCents, sumCents, "Footer total must match the sum of the rows");
assert.equal(shippedCount, 2);
console.log(`Table verified: ${orders.length} orders, total $${(sumCents / 100).toFixed(2)}`);
```

```bash
Table verified: 3 orders, total $1325.49
```

- `type Order = { ... }` gives the object shape a name, so it is written only once.
- The third argument of `assert.equal` is the message shown if the assertion fails: in a real report, it says **what** went wrong instead of only "1 !== 2".
- The header row is skipped automatically because `Order` does not match the ID pattern `[A-Z]-\d{4}`.

Summing in cents makes the total exact for **any** amounts. In floating point, some sums happen to be exact (`59.99 + 1250 + 15.5` gives `1325.49`), and others are not (`0.1 + 0.2` gives `0.30000000000000004`, as Module 1 showed). An assertion should never depend on luck.

</details>

---

## Module 3: Arrays, Collections, Tuples, and Functional Methods

**Priority for SDETs:** automation code constantly works with **lists**. The rows of a web table, the items of a dropdown, the products in a search result, the objects in an API response, the files in a test report. This module teaches you to store, transform, search, validate and group lists precisely, without the subtle mutation bugs that make test suites unreliable.

> **How to run this module's examples:** Create a `src/module-3/` folder in your `ts-sdet-lab` project and run each file with `npx tsx src/module-3/<file>.ts`.

### 3.0 Update Your `tsconfig.json`: Target ES2023

This module uses `toSorted()` and `toReversed()`, two array methods added to JavaScript in **ES2023**. Node.js supports them, but with `"target": "ES2022"`, TypeScript does not know they exist:

```bash
error TS2550: Property 'toSorted' does not exist on type 'number[]'. Do you need to change your target library? Try changing the 'lib' compiler option to 'es2023' or later.
```

Open your `tsconfig.json` and change one line:

```json
{
  "compilerOptions": {
    "target": "ES2023"
  }
}
```

(Only the `target` line changes; keep every other option from Module 0.) Every Node.js version from 20 onward supports ES2023 completely, so nothing else is needed. From now on, every example in this manual assumes `"target": "ES2023"`.

> **Note:** `target` also decides which built-in features TypeScript knows about (its default **library**). Each new ECMAScript version adds methods; when TypeScript reports `TS2550` and suggests a newer library, the method exists in JavaScript but your configuration targets an older version.

---

### 3.1 Arrays

#### What an Array Is

**Concept.** An **array** is an ordered list of values. Each value is an **element**, and each element has a numeric position, its **index**, starting at `0`. Think of a row of numbered lockers: locker 0, locker 1, locker 2…

```ts
// src/module-3/array-basics.ts
// Two equivalent ways to write the type "array of strings".
const browsers: string[] = ["chromium", "firefox", "webkit"];
const statusCodes: Array<number> = [200, 201, 404];

console.log(browsers[0]);
console.log(browsers.length);
console.log(browsers.at(-1));
console.log(statusCodes.includes(404));
console.log(statusCodes.indexOf(201));

// An index that does not exist returns undefined, without an error.
console.log(browsers[10]);
```

```bash
chromium
3
webkit
true
1
undefined
```

| Syntax | Meaning |
|---|---|
| `string[]` | An array of strings. The most common form |
| `Array<string>` | Exactly the same type, in **generic** syntax: `Array` is a type that receives another type between `< >`. Module 6 explains generics |
| `(string \| number)[]` | An array whose elements can be strings or numbers |

Both forms are identical to the compiler. Most teams use `string[]` for simple types and `Array<...>` when the element type is long.

> **Note:** With the current configuration, `browsers[10]` has type `string` for TypeScript, even though it is `undefined` at runtime. Module 8 shows the option `noUncheckedIndexedAccess`, which adds `undefined` to every index access. Until then, prefer methods that are honest about missing values, such as `at()` and `find()`, whose result type includes `undefined`.

**Under the hood.** An array is a special kind of object. V8 stores its elements in a contiguous block of memory, called the **backing store**, and tracks what kind of elements it contains, its **elements kind**:

| Elements kind | Contains | Speed |
|---|---|---|
| `PACKED_SMI_ELEMENTS` | Only small integers, no gaps | Fastest |
| `PACKED_DOUBLE_ELEMENTS` | Numbers, including decimals | Fast |
| `PACKED_ELEMENTS` | Any values: strings, objects, mixtures | Normal |
| `HOLEY_...` | Any of the above, with **holes** (missing positions) | Slower: every access must check for a hole |

Transitions only go toward more general kinds: once an array contains a string or a hole, it never becomes "small integers only" again. Holes appear when you create an array with `new Array(5)` or assign far beyond the end (`list[100] = x`). You do not need to memorize these kinds; the practical rule is to **create arrays with their values** (`[1, 2, 3]` or `Array.from`) and keep each array's elements of one type.

**Big-O cost of common operations.** **Big-O** notation describes how the work grows as the array grows (n = number of elements):

| Operation | Cost | Why |
|---|---|---|
| `list[i]`, `list.at(i)`, `list.length` | O(1), constant | Direct jump to the position |
| `push`, `pop` (at the end) | O(1) on average | Nothing else moves |
| `shift`, `unshift` (at the start) | O(n) | Conceptually, every other element must move one position |
| `includes`, `indexOf`, `find` | O(n) | May need to check every element |
| `sort`, `toSorted` | O(n log n) | Sorting algorithms compare each element about log n times |

> **SDET use case:** Checking "is this ID in the list?" with `includes` inside another loop over a large list multiplies the costs: 10,000 × 10,000 = 100 million comparisons. Section 3.5 shows how `Set` and `Map` make that lookup O(1).

#### Mutating Versus Immutable Methods

**Concept.** Some array methods **mutate** (change) the original array. Others are **immutable**: they leave the original untouched and return a **new** array. Mixing them up is one of the most common sources of bugs.

**Mutating methods:**

```ts
// src/module-3/mutating-methods.ts
const queue: string[] = ["login", "search"];

queue.push("checkout"); // Adds to the end. Returns the new length.
console.log(queue);

const last: string | undefined = queue.pop(); // Removes from the end and returns it.
console.log(last, queue);

queue.unshift("setup"); // Adds to the start.
console.log(queue);

const first: string | undefined = queue.shift(); // Removes from the start and returns it.
console.log(first, queue);

// splice(start, deleteCount, ...newItems): removes and/or inserts at any position.
const steps: string[] = ["open", "fill", "submit", "verify"];
const removed: string[] = steps.splice(1, 2, "fill-email", "fill-password", "submit");
console.log(removed, steps);

const scores: number[] = [30, 10, 20];
scores.sort((a: number, b: number): number => a - b); // Sorts IN PLACE.
console.log(scores);

scores.reverse(); // Reverses IN PLACE.
console.log(scores);
```

```bash
[ 'login', 'search', 'checkout' ]
checkout [ 'login', 'search' ]
[ 'setup', 'login', 'search' ]
setup [ 'login', 'search' ]
[ 'fill', 'submit' ] [ 'open', 'fill-email', 'fill-password', 'submit', 'verify' ]
[ 10, 20, 30 ]
[ 30, 20, 10 ]
```

`pop` and `shift` return `string | undefined`: on an empty array, there is nothing to remove, and they return `undefined`.

**Immutable alternatives:**

```ts
// src/module-3/immutable-methods.ts
const original: number[] = [30, 10, 20];

const sorted: number[] = original.toSorted((a: number, b: number): number => a - b);
const reversed: number[] = original.toReversed();
const extended: number[] = original.concat([40, 50]);
const withSpread: number[] = [5, ...original, 60]; // The spread operator "..." expands the elements.
const copy: number[] = [...original];
const middle: number[] = original.slice(1, 2);

console.log(`original:   ${original}`);
console.log(`sorted:     ${sorted}`);
console.log(`reversed:   ${reversed}`);
console.log(`extended:   ${extended}`);
console.log(`withSpread: ${withSpread}`);
console.log(`copy is a new array: ${copy !== original}`);
console.log(`middle:     ${middle}`);
```

```bash
original:   30,10,20
sorted:     10,20,30
reversed:   20,10,30
extended:   30,10,20,40,50
withSpread: 5,30,10,20,60
copy is a new array: true
middle:     10
```

`original` is unchanged after every operation. (Inside a template literal, an array is converted to text with commas between the elements.)

| Mutates the original | Immutable alternative |
|---|---|
| `push(x)` | `[...list, x]` or `list.concat([x])` |
| `unshift(x)` | `[x, ...list]` |
| `pop()` / `shift()` | `list.slice(0, -1)` / `list.slice(1)` |
| `splice(...)` | `toSpliced(...)` (ES2023) or a combination of `slice` |
| `sort(compare)` | `toSorted(compare)` (ES2023) |
| `reverse()` | `toReversed()` (ES2023) |

**Under the hood: why mutation is dangerous.** Module 1 showed that variables hold **references** to objects, and arrays are objects. When a function receives an array and mutates it, it mutates the caller's array too, because there is only one array in the heap:

```ts
// src/module-3/mutation-bug.ts
const expectedOrder: number[] = [30, 10, 20];

function isSortedAscending(values: number[]): boolean {
  // Bug: sort() changes the caller's array.
  const sorted: number[] = values.sort((a: number, b: number): number => a - b);
  return values.every((value: number, index: number): boolean => value === sorted[index]);
}

console.log(`Sorted? ${isSortedAscending(expectedOrder)}`);
console.log(`Caller's array after the check: ${expectedOrder}`);
```

```bash
Sorted? true
Caller's array after the check: 10,20,30
```

The check answers `true` for an array that was **not** sorted, because it sorted the array it was supposed to inspect and then compared it with itself. With `toSorted`, the original stays intact and the check is correct.

> **SDET use case:** A helper that sorts a list of prices to verify the page's "sort by price" feature must never modify the list it received. If it does, the assertion compares the list with itself and always passes: a **blind test**. Use immutable methods in assertion helpers by default.

#### Sorting Correctly

`sort()` and `toSorted()` without a **compare function** convert every element to a **string** and compare them character by character:

```ts
// src/module-3/sorting.ts
console.log([10, 9, 1, 100].toSorted());
console.log([10, 9, 1, 100].toSorted((a: number, b: number): number => a - b));
console.log([10, 9, 1, 100].toSorted((a: number, b: number): number => b - a));

const names: string[] = ["b", "a", "C", "á"];
console.log(names.toSorted());
console.log(names.toSorted((a: string, b: string): number => a.localeCompare(b)));

const files: string[] = ["item10", "item2", "item1"];
console.log(files.toSorted((a: string, b: string): number => a.localeCompare(b, undefined, { numeric: true })));
```

```bash
[ 1, 10, 100, 9 ]
[ 1, 9, 10, 100 ]
[ 100, 10, 9, 1 ]
[ 'C', 'a', 'b', 'á' ]
[ 'a', 'á', 'b', 'C' ]
[ 'item1', 'item2', 'item10' ]
```

**How the compare function works.** `sort` calls it with two elements, `a` and `b`:

| Return value | Meaning |
|---|---|
| Negative | `a` goes before `b` |
| Positive | `a` goes after `b` |
| `0` | Keep their current relative order |

`a - b` sorts numbers ascending; `b - a` sorts descending.

- **Default text order** compares UTF-16 code units: every capital letter comes before every small letter, and accented letters come after `z`.
- **`localeCompare`** compares like a dictionary of the user's language.
- **`{ numeric: true }`** compares digit sequences as numbers, so `item2` comes before `item10`.

**Stability.** Since ES2019, sorting is **stable**: elements that compare as equal keep their original relative order. That allows sorting by several criteria safely:

```ts
// src/module-3/stable-sort.ts
const tests: { name: string; priority: number }[] = [
  { name: "login", priority: 2 },
  { name: "search", priority: 1 },
  { name: "checkout", priority: 2 },
  { name: "logout", priority: 1 },
];

const byPriority: { name: string; priority: number }[] = tests.toSorted(
  (a: { priority: number }, b: { priority: number }): number => a.priority - b.priority,
);

for (const test of byPriority) {
  console.log(`${test.priority} ${test.name}`);
}
```

```bash
1 search
1 logout
2 login
2 checkout
```

Within priority 1, `search` stays before `logout`, as in the original list.

> **SDET use case:** To verify that a web table is correctly sorted by a column, read the values, build the expected order with `toSorted` and the **same rules the application uses** (numeric, locale-aware, case-insensitive), and compare. Using the default sort to check a price column is a classic false failure: `[100, 9]` is "sorted" as text.

---

### 3.2 Tuples

#### What a Tuple Is

**Concept.** A **tuple** is an array with a **fixed length** where **each position has its own type**. `string[]` means "any number of strings"; `[string, number]` means "exactly a string, then a number".

```ts
// src/module-3/tuples.ts
const user: [string, number] = ["Ana", 31];
const name: string = user[0];
const age: number = user[1];
console.log(`${name} is ${age}`);

// @ts-expect-error: TS2322, the tuple allows only 2 elements
const tooLong: [string, number] = ["Ana", 31, 2026];

// @ts-expect-error: TS2493, there is no element at index 2
const missing = user[2];

// Destructuring: take the elements by position.
const [userName, userAge] = user;
console.log(userName, userAge);
```

```bash
Ana is 31
Ana 31
```

**Under the hood.** A tuple exists only in the type system. At runtime, `user` is an ordinary JavaScript array with two elements. The compiler uses the tuple type to know the length and the type at each index.

> **Note: a hole in the safety net.** A normal (mutable) tuple still has every array method, including `push`. `user.push(2026)` compiles without an error and produces an array of length 3 at runtime, while the type still claims there are 2 elements. Readonly tuples, below, close this gap.

#### Labeled Tuples

Labels document what each position means. They do not change the behavior; they appear in editor hints and error messages:

```ts
// src/module-3/labeled-tuples.ts
type Coordinate = [lat: number, lng: number];
type HttpCheck = [method: string, path: string, expectedStatus: number];

const office: Coordinate = [19.4326, -99.1332];
const healthCheck: HttpCheck = ["GET", "/health", 200];

function describeCheck(check: HttpCheck): string {
  const [method, path, expectedStatus] = check;
  return `${method} ${path} -> ${expectedStatus}`;
}

console.log(`Office at ${office[0]}, ${office[1]}`);
console.log(describeCheck(healthCheck));
```

```bash
Office at 19.4326, -99.1332
GET /health -> 200
```

#### Readonly Tuples and `as const`

`readonly` removes every mutating method from the type. `as const` goes further: it turns an array literal into a **readonly tuple of literal types**, keeping the exact values as types (like `const` did for strings in Module 1):

```ts
// src/module-3/readonly-tuples.ts
const viewport: readonly [width: number, height: number] = [1280, 720];

// @ts-expect-error: TS2339, a readonly tuple has no push method
viewport.push(1);

const browsers = ["chromium", "firefox", "webkit"] as const;
// Type of browsers: readonly ["chromium", "firefox", "webkit"]

type BrowserName = (typeof browsers)[number];
// Type of BrowserName: "chromium" | "firefox" | "webkit"

function launch(browser: BrowserName): string {
  return `Launching ${browser}`;
}

console.log(launch("firefox"));
// @ts-expect-error: TS2345, "edge" is not one of the listed browsers
console.log(launch("edge"));

const readonlyScores: readonly number[] = [90, 85];
// @ts-expect-error: TS2542, a readonly array only permits reading
readonlyScores[0] = 100;
```

```bash
Launching firefox
Launching edge
```

(The lines marked with `@ts-expect-error` still run, which is why `Launching edge` is printed and the mutations happen at runtime. In real code, the compile errors would stop you first.)

- `typeof browsers` (in a type position) means "the type of the variable `browsers`".
- `[number]` means "the type of any element at a numeric index". Together, `(typeof browsers)[number]` turns the list into a union of its values. Module 7 explains both operators in depth.

> **Note:** `readonly` and `as const` protect only at **compile time**. At runtime, the array is still a normal, mutable JavaScript array. Module 4 compares this with `Object.freeze`, which protects at runtime.

> **SDET use case:** Define your supported browsers, environments or user roles once, `as const`, and derive the type from the list. Adding a value to the list automatically updates the type everywhere, and a typo such as `"chromeum"` becomes a compile error instead of a test that silently runs against nothing.

---

### 3.3 Functional Iteration Methods

#### The Idea: Describe What, Not How

**Concept.** A **callback** is a function you pass to another function, so that it can call it for you. The functional array methods all take a callback and apply it to every element. Instead of writing a loop that manages an index and an accumulator, you describe **what** to do with each element.

Each callback receives up to three arguments: the **element**, its **index**, and the whole **array**. You can declare only the ones you need.

**Under the hood.** These methods are implemented inside V8 (mostly in its own language, Torque) and are themselves loops. When a callback is small and called many times, the optimizing compiler can **inline** it: copy its body into the loop to avoid the cost of each call. They are not magic, and they are not slow; they trade a small amount of raw speed (measured in section 3.4) for clarity and safety.

#### `map`: Transform Every Element

`map` returns a **new array of the same length**, where each element is the callback's result for the original element.

```ts
// src/module-3/map.ts
// Simulated result of reading a table's rows: each row is an array of cell texts.
const rows: string[][] = [
  ["A-1001", "Ana Ruiz", "$ 59.99"],
  ["A-1002", "Luis Gómez", "$ 1,250.00"],
];

type Order = { id: string; customer: string; amountCents: number };

function toCents(text: string): number {
  return Math.round(Number(text.replace(/[^\d.]/g, "")) * 100);
}

const orders: Order[] = rows.map((cells: string[]): Order => ({
  id: cells[0] ?? "",
  customer: cells[1] ?? "",
  amountCents: toCents(cells[2] ?? ""),
}));

console.log(orders);

const ids: string[] = orders.map((order: Order): string => order.id);
console.log(ids);
```

```bash
[
  { id: 'A-1001', customer: 'Ana Ruiz', amountCents: 5999 },
  { id: 'A-1002', customer: 'Luis Gómez', amountCents: 125000 }
]
[ 'A-1001', 'A-1002' ]
```

- `string[][]` is an array of arrays of strings: a table.
- `(...): Order => ({ ... })`: an arrow function that returns an object literal must wrap it in parentheses. Without them, `{` would start a function body.
- `cells[0] ?? ""`: a row may have fewer cells than expected. `??` gives a safe default (Module 1).

#### `filter`: Keep the Elements That Pass a Test

`filter` returns a **new array** with only the elements for which the callback returns `true`. The callback is a **predicate**: a function that answers yes or no.

```ts
// src/module-3/filter.ts
const results: { name: string; status: string; durationMs: number }[] = [
  { name: "login", status: "passed", durationMs: 1200 },
  { name: "search", status: "failed", durationMs: 3400 },
  { name: "checkout", status: "passed", durationMs: 8100 },
  { name: "logout", status: "skipped", durationMs: 0 },
];

const failed = results.filter((result: { status: string }): boolean => result.status === "failed");
const slow = results.filter((result: { durationMs: number }): boolean => result.durationMs > 5000);

console.log(failed.map((result: { name: string }): string => result.name));
console.log(slow.map((result: { name: string }): string => result.name));
```

```bash
[ 'search' ]
[ 'checkout' ]
```

#### `find` and `findIndex`: Search Safely

`find` returns the **first** element that passes the test, or `undefined` if none does. `findIndex` returns its index, or `-1`. Both stop as soon as they find a match.

```ts
// src/module-3/find.ts
const users: { email: string; role: string }[] = [
  { email: "ana@example.com", role: "viewer" },
  { email: "luis@example.com", role: "admin" },
];

const admin: { email: string; role: string } | undefined = users.find(
  (user: { role: string }): boolean => user.role === "admin",
);
const owner: { email: string; role: string } | undefined = users.find(
  (user: { role: string }): boolean => user.role === "owner",
);

// TypeScript forces you to handle undefined before using the result.
if (admin !== undefined) {
  console.log(`Admin found: ${admin.email}`);
}
console.log(`Owner: ${owner?.email ?? "none"}`);

console.log(users.findIndex((user: { role: string }): boolean => user.role === "admin"));
console.log(users.findIndex((user: { role: string }): boolean => user.role === "owner"));
```

```bash
Admin found: luis@example.com
Owner: none
1
-1
```

> **SDET use case:** `find` returning `undefined` is the honest answer to "the element is not in the list". A test should turn that into a **clear failure** ("no admin user in the response") instead of letting `undefined.email` crash with a `TypeError` three lines later.

#### `some` and `every`: Assertions Over a Whole List

`some` answers "does **at least one** element pass?". `every` answers "do **all** elements pass?". Both stop as soon as the answer is certain.

```ts
// src/module-3/some-every.ts
const prices: number[] = [19.99, 5.5, 120];

console.log(prices.every((price: number): boolean => price > 0));
console.log(prices.some((price: number): boolean => price > 100));
console.log(prices.some((price: number): boolean => price < 0));

// Edge case: on an empty array, every is true and some is false.
const empty: number[] = [];
console.log(empty.every((price: number): boolean => price > 1000));
console.log(empty.some((price: number): boolean => price > 0));
```

```bash
true
true
false
true
false
```

**The empty-list trap.** `every` on an empty array returns `true`: "all zero elements pass" is logically true (it is called **vacuous truth**). If a page loads no products at all, `products.every(hasPrice)` passes. A robust assertion checks the length first: `products.length > 0 && products.every(hasPrice)`.

#### `reduce`: Combine Everything Into One Result

`reduce` walks through the array carrying an **accumulator**: a value that the callback updates at each step. The callback receives the current accumulator and the current element, and returns the next accumulator. The second argument of `reduce` is the **initial value**.

```ts
// src/module-3/reduce.ts
const amountsCents: number[] = [5999, 125000, 1550];

// Sum: the accumulator starts at 0, and each step adds one amount.
const totalCents: number = amountsCents.reduce((sum: number, amount: number): number => sum + amount, 0);
console.log(totalCents);

// Count by status: the accumulator is an object.
const statuses: string[] = ["passed", "failed", "passed", "skipped", "passed"];
const initialCounts: { [status: string]: number } = {};
const counts = statuses.reduce((acc: { [status: string]: number }, status: string) => {
  acc[status] = (acc[status] ?? 0) + 1;
  return acc;
}, initialCounts);
console.log(counts);

// Without an initial value, reduce uses the first element, and fails on an empty array.
try {
  const noItems: number[] = [];
  noItems.reduce((sum: number, amount: number): number => sum + amount);
} catch (error) {
  if (error instanceof Error) {
    console.log(`${error.name}: ${error.message}`);
  }
}
```

```bash
132549
{ passed: 3, failed: 1, skipped: 1 }
TypeError: Reduce of empty array with no initial value
```

Step by step, the sum goes: `0` → `5999` → `130999` → `132549`.

**Rule:** always pass an initial value. It documents the type of the result, and it makes `reduce` safe on empty arrays.

**Grouping with `reduce`.** The most common professional use: turning a flat list into groups.

```ts
// src/module-3/group-by.ts
type Product = { name: string; category: string; priceCents: number };

const products: Product[] = [
  { name: "Mouse", category: "electronics", priceCents: 2500 },
  { name: "Notebook", category: "office", priceCents: 300 },
  { name: "Keyboard", category: "electronics", priceCents: 4500 },
  { name: "Pen", category: "office", priceCents: 150 },
];

const initialGroups: { [category: string]: Product[] } = {};

const byCategory = products.reduce((groups: { [category: string]: Product[] }, product: Product) => {
  const group: Product[] = groups[product.category] ?? [];
  group.push(product);
  groups[product.category] = group;
  return groups;
}, initialGroups);

for (const category of Object.keys(byCategory)) {
  const names: string[] = (byCategory[category] ?? []).map((product: Product): string => product.name);
  console.log(`${category}: ${names.join(", ")}`);
}
```

```bash
electronics: Mouse, Keyboard
office: Notebook, Pen
```

`Object.keys(obj)` returns an array with the object's property names.

> **Note:** ES2024 added `Object.groupBy(list, callback)`, which does exactly this in one line. It requires `"target": "ES2024"` or later in `tsconfig.json`; this course uses ES2023, and writing it with `reduce` teaches you how grouping really works.

> **Note:** Mutating the accumulator inside `reduce` (`group.push`, `acc[status] = ...`) is safe and fast here, because the accumulator is a new object created for this `reduce` call only. What you must never mutate is the **input** array.

#### `flat` and `flatMap`: Flatten Nested Lists

`flat` removes one level of nesting (or more, with a depth argument). `flatMap` is `map` followed by `flat(1)`: use it when each element produces **several** results.

```ts
// src/module-3/flat.ts
// Simulated API: each page of results contains several items.
const pages: { page: number; items: string[] }[] = [
  { page: 1, items: ["A-1", "A-2"] },
  { page: 2, items: ["A-3"] },
  { page: 3, items: [] },
];

const nestedIds: string[][] = pages.map((page: { items: string[] }): string[] => page.items);
console.log(nestedIds);
console.log(nestedIds.flat());

const allIds: string[] = pages.flatMap((page: { items: string[] }): string[] => page.items);
console.log(allIds);

// flatMap can also produce zero results for an element: filter and map in one step.
const tags: string[] = ["smoke regression", "", "api"].flatMap((text: string): string[] =>
  text === "" ? [] : text.split(" "),
);
console.log(tags);

// flat with a depth: Infinity flattens every level.
const deep: unknown[] = [1, [2, [3, [4]]]];
console.log(deep.flat(), deep.flat(Infinity));
```

```bash
[ [ 'A-1', 'A-2' ], [ 'A-3' ], [] ]
[ 'A-1', 'A-2', 'A-3' ]
[ 'A-1', 'A-2', 'A-3' ]
[ 'smoke', 'regression', 'api' ]
[ 1, 2, [ 3, [ 4 ] ] ] [ 1, 2, 3, 4 ]
```

#### Chaining

Because `map`, `filter` and `flatMap` return arrays, you can chain them into a **pipeline**, where each step does one thing:

```ts
// src/module-3/chaining.ts
const cellTexts: string[] = [" $ 59.99 ", "N/A", "$1,250.00", "", " $15.50"];

const totalCents: number = cellTexts
  .map((text: string): string => text.trim())
  .filter((text: string): boolean => text.startsWith("$"))
  .map((text: string): number => Math.round(Number(text.replace(/[$,\s]/g, "")) * 100))
  .reduce((sum: number, cents: number): number => sum + cents, 0);

console.log(totalCents);
```

```bash
132549
```

Each step creates a new intermediate array. For lists of hundreds or thousands of items, such as UI tables or API pages, that cost is negligible, and the clarity is worth it.

---

### 3.4 Loops: `for`, `for...of`, and `forEach`

```ts
// src/module-3/loop-forms.ts
const steps: string[] = ["open", "fill", "submit"];

// 1. Classic for: you control the index.
for (let i: number = 0; i < steps.length; i++) {
  console.log(`for:      ${i} ${steps[i]}`);
}

// 2. for...of: visits each element directly.
for (const step of steps) {
  console.log(`for...of: ${step}`);
}

// 3. entries() gives the index too, as a [index, element] tuple.
for (const [index, step] of steps.entries()) {
  console.log(`entries:  ${index} ${step}`);
}

// 4. forEach: a method that calls a callback for each element.
steps.forEach((step: string, index: number): void => {
  console.log(`forEach:  ${index} ${step}`);
});
```

```bash
for:      0 open
for:      1 fill
for:      2 submit
for...of: open
for...of: fill
for...of: submit
entries:  0 open
entries:  1 fill
entries:  2 submit
forEach:  0 open
forEach:  1 fill
forEach:  2 submit
```

#### Comparison

| | Classic `for` | `for...of` | `forEach` |
|---|---|---|---|
| **Readability** | Low: index management, risk of off-by-one errors | High | High |
| **Can stop early** (`break`, `return`) | ✅ | ✅ | ❌ It always visits every element |
| **Works with `await`** | ✅ Waits at each step | ✅ Waits at each step | ❌ Does **not** wait |
| **Works with any iterable** (`Set`, `Map`, strings) | Only with indexes | ✅ | Only arrays, `Set` and `Map` |
| **Raw speed** | Fastest | Fast | Fast |

#### Performance, Measured

```ts
// src/module-3/loop-performance.ts
const values: number[] = Array.from({ length: 10_000_000 }, (_: unknown, i: number): number => i % 100);

function measure(label: string, sum: () => number): void {
  sum(); // Warm-up: let V8 optimize the function before measuring.
  const start: number = performance.now();
  const result: number = sum();
  console.log(`${label.padEnd(12)} ${Math.round(performance.now() - start)} ms (sum ${result})`);
}

measure("classic for", (): number => {
  let total: number = 0;
  for (let i: number = 0; i < values.length; i++) total += values[i] ?? 0;
  return total;
});

measure("for...of", (): number => {
  let total: number = 0;
  for (const value of values) total += value;
  return total;
});

measure("forEach", (): number => {
  let total: number = 0;
  values.forEach((value: number): void => {
    total += value;
  });
  return total;
});

measure("reduce", (): number => values.reduce((total: number, value: number): number => total + value, 0));
```

```bash
classic for  10 ms (sum 495000000)
for...of     86 ms (sum 495000000)
forEach      82 ms (sum 495000000)
reduce       87 ms (sum 495000000)
```

(Your times will differ.) `Array.from({ length: n }, callback)` creates an array of `n` elements by calling the callback for each index; `_` is a conventional name for a parameter you do not use.

**How to read these numbers.** On **10 million** elements, the classic `for` is several times faster. Per element, the difference is a few **nanoseconds** (billionths of a second). A UI table with 200 rows, or an API response with 1,000 items, takes microseconds with any form. In test code, choose for **readability and correctness**; reserve the classic `for` for proven hot paths, such as processing very large files.

#### `forEach` Does Not Wait for `await`

This is the most important difference for automation code. `forEach` calls the callback and ignores whatever it returns. An `async` callback returns a promise, so `forEach` starts every callback and moves on immediately, without waiting for any of them:

```ts
// src/module-3/foreach-await.ts
// A promise that resolves after "ms" milliseconds (Module 5 explains how it works).
function delay(ms: number): Promise<void> {
  return new Promise((resolve: () => void): void => {
    setTimeout(resolve, ms);
  });
}

async function fillField(name: string, ms: number): Promise<string> {
  await delay(ms);
  console.log(`  filled ${name}`);
  return name;
}

const fields: { name: string; ms: number }[] = [
  { name: "email", ms: 30 },
  { name: "password", ms: 10 },
];

console.log("forEach:");
fields.forEach(async (field: { name: string; ms: number }): Promise<void> => {
  await fillField(field.name, field.ms);
});
console.log("  forEach finished (but nothing was filled yet)");

await delay(50); // Wait so the outputs do not mix.

console.log("for...of:");
for (const field of fields) {
  await fillField(field.name, field.ms);
}
console.log("  for...of finished (every field was filled, in order)");
```

```bash
forEach:
  forEach finished (but nothing was filled yet)
  filled password
  filled email
for...of:
  filled email
  filled password
  for...of finished (every field was filled, in order)
```

With `forEach`, the "finished" message appears **before** any field is filled, and the fields finish in the wrong order (the faster one first). With `for...of`, each `await` really pauses the loop.

> **SDET use case:** `items.forEach(async (item) => { await page.click(item) })` is a classic Playwright bug. The test moves to the next step, or even ends, while the clicks are still pending. Playwright may report an error about actions after the test finished, or the assertions run against a page that has not changed yet. Use `for...of` when steps must happen in order. Module 5 shows `Promise.all` for when they can safely run in parallel.

---

### 3.5 Advanced Collections: `Set` and `Map`

#### `Set<T>`: Unique Values

**Concept.** A `Set` is a collection where each value appears **at most once**. Adding a value that is already present does nothing.

```ts
// src/module-3/set-basics.ts
const visitedPages: Set<string> = new Set<string>();
visitedPages.add("/home");
visitedPages.add("/cart");
visitedPages.add("/home"); // Already present: ignored.

console.log(visitedPages.size);
console.log(visitedPages.has("/cart"));
console.log(visitedPages.has("/admin"));

visitedPages.delete("/cart");
console.log([...visitedPages]);

// Deduplication: array -> Set -> array. Keeps the order of first appearance.
const tags: string[] = ["smoke", "api", "smoke", "ui", "api"];
const uniqueTags: string[] = [...new Set(tags)];
console.log(uniqueTags);
```

```bash
2
true
false
[ '/home' ]
[ 'smoke', 'api', 'ui' ]
```

`Set<string>` uses the same generic syntax as `Array<string>`: the type between `< >` is the type of the values.

**Under the hood.** V8 implements `Set` with a **hash table**: it converts each value into a number (a **hash**) that points almost directly to where the value is stored. That is why `has`, `add` and `delete` take about the same time whether the set has 10 or 10 million values: O(1) on average. `array.includes` must scan the elements one by one: O(n). A `Set` also remembers the order in which values were inserted.

**Equality in a `Set`.** A `Set` compares values with the **SameValueZero** algorithm: like `===`, except that `NaN` equals `NaN`. Objects are compared by **reference**, not by content:

```ts
// src/module-3/set-equality.ts
const numbers: Set<number> = new Set<number>([NaN, NaN, 0, -0]);
console.log(numbers.size);

const users: Set<{ id: number }> = new Set<{ id: number }>();
users.add({ id: 1 });
users.add({ id: 1 }); // A different object with the same content.
console.log(users.size);
```

```bash
2
2
```

`NaN` is stored once, and `0` and `-0` count as the same value, so the first set has 2 elements. The two `{ id: 1 }` objects are different objects in the heap, so both are stored. To deduplicate objects, deduplicate by a **key**, such as their `id` (Exercise 3).

#### `Map<K, V>`: Key-Value Collections

**Concept.** A `Map` stores **pairs**: a **key** and its **value**. You look up a value by its key, like a word in a dictionary.

```ts
// src/module-3/map-basics.ts
const responseTimes: Map<string, number> = new Map<string, number>();
responseTimes.set("/api/users", 120);
responseTimes.set("/api/orders", 340);
responseTimes.set("/api/users", 95); // Same key: the value is replaced.

console.log(responseTimes.get("/api/users"));
console.log(responseTimes.get("/api/missing"));
console.log(responseTimes.has("/api/orders"));
console.log(responseTimes.size);

for (const [endpoint, ms] of responseTimes) {
  console.log(`${endpoint}: ${ms} ms`);
}

// Build a Map from an array of [key, value] tuples.
const statusNames: Map<number, string> = new Map<number, string>([
  [200, "OK"],
  [404, "Not Found"],
]);
console.log(statusNames.get(404));
```

```bash
95
undefined
true
2
/api/users: 95 ms
/api/orders: 340 ms
Not Found
```

`Map<string, number>` means "keys are strings, values are numbers". `get` returns `number | undefined`, because the key may not exist.

#### `Map` Versus Plain Objects

Plain objects (`{ [key: string]: number }`) can also store key-value pairs, as you did with `reduce`. They are perfect for fixed shapes known in advance, such as `{ name, age }`. For **dynamic collections**, where keys are added and removed while the program runs, `Map` is safer and clearer:

```ts
// src/module-3/map-vs-object.ts
// 1. Object keys are always strings: the number 1 and the string "1" collide.
const objectStore: { [key: string]: string } = {};
objectStore[1] = "number key";
objectStore["1"] = "string key";
console.log(Object.keys(objectStore));

const mapStore: Map<number | string, string> = new Map<number | string, string>();
mapStore.set(1, "number key");
mapStore.set("1", "string key");
console.log(mapStore.size);

// 2. Objects reorder integer-like keys; a Map keeps insertion order.
console.log(Object.keys({ b: 1, 20: 1, a: 1, 3: 1 }));
console.log([...new Map<string, number>([["b", 1], ["20", 1], ["a", 1], ["3", 1]]).keys()]);

// 3. Objects inherit properties: "toString" looks present in an empty object.
const emptyObject: { [key: string]: unknown } = {};
console.log("toString" in emptyObject);
console.log(new Map<string, unknown>().has("toString"));

// 4. Objects can be keys of a Map (compared by reference).
const page: { url: string } = { url: "/checkout" };
const visits: Map<{ url: string }, number> = new Map<{ url: string }, number>([[page, 3]]);
console.log(visits.get(page));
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

| Need | Plain object | `Map` |
|---|---|---|
| Key types | Strings (and symbols) only | Any value, including numbers and objects |
| Order of keys | Integer-like keys first, sorted; then insertion order | Always insertion order |
| Size | `Object.keys(obj).length` (O(n)) | `map.size` (O(1)) |
| Inherited properties | Yes: `toString`, `constructor`… | No |
| Frequent additions and deletions | Slower: V8 may switch the object to a slow "dictionary mode" | Designed for it |
| Convert to JSON | Direct: `JSON.stringify(obj)` | Needs conversion first |
| Fixed, known shape (`{ name, age }`) | ✅ Best choice | ❌ |

**Under the hood.** V8 optimizes plain objects with **hidden classes** (also called **shapes**): objects created with the same properties in the same order share a description of their layout, which makes property access very fast. Adding and deleting arbitrary keys at runtime breaks that optimization. `Map` is a hash table designed for exactly that workload.

> **SDET use case:** Use a `Map` to count status codes by endpoint, cache API tokens per user, or index records by ID to join two data sets (Exercise 10). Use plain objects for structured data with known properties, such as a test user or an API payload you will send as JSON.

---

### Module 3 Exercises

Ten exercises. Each solution includes `assert` checks: a correct solution runs without errors and prints a confirmation message.

#### Exercise 1: Convert a Scraped Table Into Typed Rows

A test reads a product table with Playwright. The result arrives as an array of rows, each an array of cell texts. The first row is the header, and some cells have extra spaces:

```ts
// src/module-3/exercise-1-data.ts
export const scrapedRows: string[][] = [
  ["SKU", "Product", "Price", "Stock"],
  [" SKU-001 ", "Wireless Mouse", "$ 25.00", "12"],
  ["SKU-002", " Mechanical Keyboard ", "$ 89.90", "0"],
  ["SKU-003", "USB-C Hub", "$ 1,045.50", " 7 "],
];
```

Write `parseProducts(rows: string[][]): Product[]`, where `type Product = { sku: string; name: string; priceCents: number; inStock: boolean }`. Skip the header row, trim every cell, convert the price to cents and `inStock` to `true` when the stock is greater than 0. Do not mutate the input.

**Expected results:**

| Check | Expected |
|---|---|
| Number of products | `3` |
| First product | `{ sku: "SKU-001", name: "Wireless Mouse", priceCents: 2500, inStock: true }` |
| Second product's `inStock` | `false` |
| Third product's `priceCents` | `104550` |
| `scrapedRows.length` after parsing | Still `4` |

<details>
<summary>Solution</summary>

```ts
// src/module-3/exercise-1.ts
import assert from "node:assert/strict";
import { scrapedRows } from "./exercise-1-data.ts";

type Product = { sku: string; name: string; priceCents: number; inStock: boolean };

function toCents(text: string): number {
  return Math.round(Number(text.replace(/[$,\s]/g, "")) * 100);
}

function parseProducts(rows: string[][]): Product[] {
  return rows
    .slice(1) // Skip the header without mutating the input (shift would mutate it).
    .map((cells: string[]): string[] => cells.map((cell: string): string => cell.trim()))
    .map((cells: string[]): Product => ({
      sku: cells[0] ?? "",
      name: cells[1] ?? "",
      priceCents: toCents(cells[2] ?? "0"),
      inStock: Number(cells[3] ?? "0") > 0,
    }));
}

const products: Product[] = parseProducts(scrapedRows);

assert.equal(products.length, 3);
assert.deepEqual(products[0], { sku: "SKU-001", name: "Wireless Mouse", priceCents: 2500, inStock: true });
assert.equal(products[1]?.inStock, false);
assert.equal(products[2]?.priceCents, 104550);
assert.equal(scrapedRows.length, 4, "The input must not be mutated");
console.log("Table parsed into typed products");
```

`products[1]?.inStock` uses optional chaining: if the element did not exist, the expression would be `undefined` and the assertion would fail with a clear message instead of a `TypeError`.

</details>

#### Exercise 2: Verify a Column Is Sorted, Without Mutating It

Write `isSorted(values: number[], direction: "asc" | "desc"): boolean` that returns `true` if `values` is already in the requested order. Rules:

- It must not modify `values`.
- Equal consecutive values are allowed (`[1, 2, 2, 3]` is ascending).
- Empty arrays and single-element arrays count as sorted.

Then write `isSortedByText(values: string[]): boolean` that checks ascending order the way a user reads a list: ignoring case and accents, and with numbers inside text compared numerically (`"Item 2"` before `"Item 10"`).

**Expected results:**

| Call | Result |
|---|---|
| `isSorted([5, 10, 10, 99], "asc")` | `true` |
| `isSorted([5, 100, 9], "asc")` | `false` |
| `isSorted([300, 20, 1], "desc")` | `true` |
| `isSorted([], "asc")` | `true` |
| `isSortedByText(["apple", "Banana", "cherry"])` | `true` |
| `isSortedByText(["Item 2", "Item 10"])` | `true` |
| `isSortedByText(["Item 10", "Item 2"])` | `false` |

<details>
<summary>Solution</summary>

```ts
// src/module-3/exercise-2.ts
import assert from "node:assert/strict";

function isSorted(values: number[], direction: "asc" | "desc"): boolean {
  // Compare each element with the previous one: O(n), no copy needed, no mutation possible.
  return values.every((value: number, index: number): boolean => {
    if (index === 0) return true;
    const previous: number = values[index - 1] ?? value;
    return direction === "asc" ? previous <= value : previous >= value;
  });
}

const collator: Intl.Collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });

function isSortedByText(values: string[]): boolean {
  return values.every((value: string, index: number): boolean => {
    if (index === 0) return true;
    return collator.compare(values[index - 1] ?? value, value) <= 0;
  });
}

const prices: number[] = [5, 100, 9];
assert.equal(isSorted([5, 10, 10, 99], "asc"), true);
assert.equal(isSorted(prices, "asc"), false);
assert.deepEqual(prices, [5, 100, 9], "The input must not be mutated");
assert.equal(isSorted([300, 20, 1], "desc"), true);
assert.equal(isSorted([], "asc"), true);
assert.equal(isSortedByText(["apple", "Banana", "cherry"]), true);
assert.equal(isSortedByText(["Item 2", "Item 10"]), true);
assert.equal(isSortedByText(["Item 10", "Item 2"]), false);
console.log("Sort order verified without mutation");
```

- Comparing each element with its neighbor is faster (O(n)) than sorting a copy and comparing (O(n log n)), and it cannot mutate anything.
- `Intl.Collator` is the reusable object behind `localeCompare`. `sensitivity: "base"` ignores case and accents; `numeric: true` compares digit sequences as numbers. Creating it once and reusing it is faster than calling `localeCompare` with options for every pair.

</details>

#### Exercise 3: Remove Duplicates

Write two functions:

1. `uniqueEmails(emails: string[]): string[]`: removes duplicates **ignoring case and surrounding spaces**, keeps the first occurrence, and returns the emails trimmed and in lowercase.
2. `uniqueById(users: User[]): User[]`, with `type User = { id: number; name: string }`: removes users whose `id` already appeared, keeping the **first** one.

**Expected results:**

| Call | Result |
|---|---|
| `uniqueEmails(["Ana@Example.com", " ana@example.com", "luis@example.com"])` | `["ana@example.com", "luis@example.com"]` |
| `uniqueEmails([])` | `[]` |
| `uniqueById([{ id: 1, name: "Ana" }, { id: 2, name: "Luis" }, { id: 1, name: "Ana (copy)" }])` | `[{ id: 1, name: "Ana" }, { id: 2, name: "Luis" }]` |

<details>
<summary>Solution</summary>

```ts
// src/module-3/exercise-3.ts
import assert from "node:assert/strict";

type User = { id: number; name: string };

function uniqueEmails(emails: string[]): string[] {
  const normalized: string[] = emails.map((email: string): string => email.trim().toLowerCase());
  return [...new Set(normalized)];
}

function uniqueById(users: User[]): User[] {
  const seenIds: Set<number> = new Set<number>();
  return users.filter((user: User): boolean => {
    if (seenIds.has(user.id)) return false;
    seenIds.add(user.id);
    return true;
  });
}

assert.deepEqual(uniqueEmails(["Ana@Example.com", " ana@example.com", "luis@example.com"]), [
  "ana@example.com",
  "luis@example.com",
]);
assert.deepEqual(uniqueEmails([]), []);
assert.deepEqual(
  uniqueById([
    { id: 1, name: "Ana" },
    { id: 2, name: "Luis" },
    { id: 1, name: "Ana (copy)" },
  ]),
  [
    { id: 1, name: "Ana" },
    { id: 2, name: "Luis" },
  ],
);
console.log("Duplicates removed");
```

`uniqueById` uses a `Set` of IDs as a "seen" register. Checking with `seenIds.has` is O(1), so the whole function is O(n). Using `users.findIndex` inside `filter` instead would work but be O(n²).

</details>

#### Exercise 4: Find the Duplicates

Write `findDuplicates(values: string[]): Map<string, number>` that returns a `Map` with only the values that appear **more than once**, and how many times each appears. The keys must follow the order of first appearance.

**Expected results:**

| Input | Result (as `[key, count]` pairs) |
|---|---|
| `["A-1", "A-2", "A-1", "A-3", "A-2", "A-1"]` | `[["A-1", 3], ["A-2", 2]]` |
| `["x", "y"]` | `[]` |
| `[]` | `[]` |

<details>
<summary>Solution</summary>

```ts
// src/module-3/exercise-4.ts
import assert from "node:assert/strict";

function findDuplicates(values: string[]): Map<string, number> {
  const counts: Map<string, number> = new Map<string, number>();
  for (const value of values) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }

  const duplicates: Map<string, number> = new Map<string, number>();
  for (const [value, count] of counts) {
    if (count > 1) duplicates.set(value, count);
  }
  return duplicates;
}

assert.deepEqual([...findDuplicates(["A-1", "A-2", "A-1", "A-3", "A-2", "A-1"])], [
  ["A-1", 3],
  ["A-2", 2],
]);
assert.deepEqual([...findDuplicates(["x", "y"])], []);
assert.deepEqual([...findDuplicates([])], []);
console.log("Duplicates found with their counts");
```

`[...map]` converts a `Map` into an array of `[key, value]` tuples, which is easy to compare with `deepEqual` and to print in a test report.

> **SDET use case:** "Every order ID in the export must be unique." When this assertion fails, a message such as `Duplicated IDs: A-1 (3 times), A-2 (2 times)` saves a lot of debugging compared with a bare `expected true, got false`.

</details>

#### Exercise 5: Group Test Results by Status With `reduce`

Given a list of test results, write `groupByStatus(results: TestResult[])` using `reduce`, where `type TestResult = { title: string; status: "passed" | "failed" | "skipped"; durationMs: number }`. It returns an object with a key for **every** status (even if its list is empty), each containing the titles of its tests.

Then write `summaryLine(results: TestResult[]): string`, which returns a line such as `"5 tests: 3 passed, 1 failed, 1 skipped in 7.5s"`.

**Expected results** with the data in the solution:

| Check | Expected |
|---|---|
| `groupByStatus(results).failed` | `["checkout"]` |
| `groupByStatus(results).passed` | `["login", "search", "logout"]` |
| `groupByStatus([]).skipped` | `[]` |
| `summaryLine(results)` | `"5 tests: 3 passed, 1 failed, 1 skipped in 7.5s"` |

<details>
<summary>Solution</summary>

```ts
// src/module-3/exercise-5.ts
import assert from "node:assert/strict";

type Status = "passed" | "failed" | "skipped";
type TestResult = { title: string; status: Status; durationMs: number };
type Groups = { passed: string[]; failed: string[]; skipped: string[] };

const results: TestResult[] = [
  { title: "login", status: "passed", durationMs: 1200 },
  { title: "search", status: "passed", durationMs: 900 },
  { title: "checkout", status: "failed", durationMs: 4300 },
  { title: "profile", status: "skipped", durationMs: 0 },
  { title: "logout", status: "passed", durationMs: 1100 },
];

function groupByStatus(list: TestResult[]): Groups {
  // A fresh initial value for every call: all three keys always exist.
  const initial: Groups = { passed: [], failed: [], skipped: [] };
  return list.reduce((groups: Groups, result: TestResult): Groups => {
    groups[result.status].push(result.title);
    return groups;
  }, initial);
}

function summaryLine(list: TestResult[]): string {
  const groups: Groups = groupByStatus(list);
  const totalMs: number = list.reduce((sum: number, result: TestResult): number => sum + result.durationMs, 0);
  return (
    `${list.length} tests: ${groups.passed.length} passed, ${groups.failed.length} failed, ` +
    `${groups.skipped.length} skipped in ${(totalMs / 1000).toFixed(1)}s`
  );
}

assert.deepEqual(groupByStatus(results).failed, ["checkout"]);
assert.deepEqual(groupByStatus(results).passed, ["login", "search", "logout"]);
assert.deepEqual(groupByStatus([]).skipped, []);
assert.equal(summaryLine(results), "5 tests: 3 passed, 1 failed, 1 skipped in 7.5s");
console.log(summaryLine(results));
```

```bash
5 tests: 3 passed, 1 failed, 1 skipped in 7.5s
```

`groups[result.status]` works without an index signature because `result.status` can only be `"passed"`, `"failed"` or `"skipped"`, exactly the keys of `Groups`. TypeScript verifies that.

</details>

#### Exercise 6: Price Statistics in a Labeled Tuple

Write `priceStats(pricesCents: number[]): readonly [min: number, max: number, average: number]`, which computes the minimum, maximum and average (rounded to the nearest cent) **in a single `reduce` pass**. For an empty array, throw an `Error` with the message `"Cannot compute statistics of an empty list"`.

**Expected results:**

| Input | Result |
|---|---|
| `[2500, 8990, 104550]` | `[2500, 104550, 38680]` |
| `[999]` | `[999, 999, 999]` |
| `[]` | Error |

<details>
<summary>Solution</summary>

```ts
// src/module-3/exercise-6.ts
import assert from "node:assert/strict";

type Stats = readonly [min: number, max: number, average: number];
type Accumulator = { min: number; max: number; sum: number };

function priceStats(pricesCents: number[]): Stats {
  if (pricesCents.length === 0) {
    throw new Error("Cannot compute statistics of an empty list");
  }

  const initial: Accumulator = { min: Infinity, max: -Infinity, sum: 0 };
  const totals: Accumulator = pricesCents.reduce(
    (acc: Accumulator, price: number): Accumulator => ({
      min: Math.min(acc.min, price),
      max: Math.max(acc.max, price),
      sum: acc.sum + price,
    }),
    initial,
  );

  return [totals.min, totals.max, Math.round(totals.sum / pricesCents.length)];
}

assert.deepEqual(priceStats([2500, 8990, 104550]), [2500, 104550, 38680]);
assert.deepEqual(priceStats([999]), [999, 999, 999]);
assert.throws(() => priceStats([]), { message: "Cannot compute statistics of an empty list" });

const [min, max, average] = priceStats([2500, 8990, 104550]);
console.log(`min ${min}, max ${max}, average ${average}`);
```

```bash
min 2500, max 104550, average 38680
```

- `Infinity` and `-Infinity` are the correct starting values: any real price is smaller than `Infinity` and larger than `-Infinity`.
- The callback returns a **new** accumulator object each time instead of mutating it. Both styles are valid inside `reduce`; this one makes each step easy to reason about.
- `Math.min(...prices)` would also work, but spreading a very large array into function arguments can exceed the engine's argument limit. `reduce` has no such limit.

</details>

#### Exercise 7: Validate an API Payload With `some`, `every`, and `find`

Write `validateUsers(users: ApiUser[]): string[]`, with `type ApiUser = { id: number; email: string; role: string; active: boolean }`. It returns a list of **problems** (an empty list means the payload is valid):

1. If the list is empty: `"No users returned"` (and no other checks).
2. If not every user has an email containing `@`: `"Invalid email for user <id>"`, using the **first** invalid user.
3. If there is no user with role `"admin"`: `"No admin user"`.
4. If any user is inactive: `"Inactive users: <ids separated by commas>"`.

**Expected results:**

| Payload | Result |
|---|---|
| `[]` | `["No users returned"]` |
| 2 valid, active users, one of them admin | `[]` |
| User 7 has email `"bad-email"`, no admin, users 7 and 9 inactive | `["Invalid email for user 7", "No admin user", "Inactive users: 7, 9"]` |

<details>
<summary>Solution</summary>

```ts
// src/module-3/exercise-7.ts
import assert from "node:assert/strict";

type ApiUser = { id: number; email: string; role: string; active: boolean };

function validateUsers(users: ApiUser[]): string[] {
  if (users.length === 0) return ["No users returned"];

  const problems: string[] = [];
  const hasValidEmail = (user: ApiUser): boolean => user.email.includes("@");

  if (!users.every(hasValidEmail)) {
    const firstInvalid: ApiUser | undefined = users.find((user: ApiUser): boolean => !hasValidEmail(user));
    problems.push(`Invalid email for user ${firstInvalid?.id}`);
  }

  if (!users.some((user: ApiUser): boolean => user.role === "admin")) {
    problems.push("No admin user");
  }

  const inactiveIds: number[] = users
    .filter((user: ApiUser): boolean => !user.active)
    .map((user: ApiUser): number => user.id);
  if (inactiveIds.length > 0) {
    problems.push(`Inactive users: ${inactiveIds.join(", ")}`);
  }

  return problems;
}

assert.deepEqual(validateUsers([]), ["No users returned"]);
assert.deepEqual(
  validateUsers([
    { id: 1, email: "ana@example.com", role: "admin", active: true },
    { id: 2, email: "luis@example.com", role: "viewer", active: true },
  ]),
  [],
);
assert.deepEqual(
  validateUsers([
    { id: 7, email: "bad-email", role: "viewer", active: false },
    { id: 8, email: "eva@example.com", role: "editor", active: true },
    { id: 9, email: "max@example.com", role: "viewer", active: false },
  ]),
  ["Invalid email for user 7", "No admin user", "Inactive users: 7, 9"],
);
console.log("Payload validation reports every problem");
```

Collecting **every** problem, instead of failing at the first one, is a pattern called **soft assertions**: one test run tells you everything that is wrong with the payload. Playwright supports it directly with `expect.soft`.

</details>

#### Exercise 8: Flatten a Paginated API

An API returns orders in pages. Write `collectOrderIds(pages: Page[]): string[]` with `flatMap`, where `type Page = { page: number; orders: { id: string; status: string }[] }`. It returns the IDs of every order across every page, **except** cancelled ones (`status === "cancelled"`), sorted ascending with `toSorted` and `localeCompare` with `numeric: true`. Also write `hasGaps(pages: Page[]): boolean`, which returns `true` if the page numbers are not exactly `1, 2, 3…` in order.

**Expected results** with the data in the solution:

| Check | Expected |
|---|---|
| `collectOrderIds(pages)` | `["A-2", "A-3", "A-10", "A-11"]` |
| `hasGaps(pages)` | `false` |
| `hasGaps` with pages `1, 3` | `true` |

<details>
<summary>Solution</summary>

```ts
// src/module-3/exercise-8.ts
import assert from "node:assert/strict";

type Order = { id: string; status: string };
type Page = { page: number; orders: Order[] };

const pages: Page[] = [
  {
    page: 1,
    orders: [
      { id: "A-10", status: "paid" },
      { id: "A-2", status: "cancelled" },
    ],
  },
  { page: 2, orders: [{ id: "A-3", status: "paid" }] },
  {
    page: 3,
    orders: [
      { id: "A-11", status: "shipped" },
      { id: "A-2", status: "paid" },
    ],
  },
];

function collectOrderIds(list: Page[]): string[] {
  return list
    .flatMap((page: Page): Order[] => page.orders)
    .filter((order: Order): boolean => order.status !== "cancelled")
    .map((order: Order): string => order.id)
    .toSorted((a: string, b: string): number => a.localeCompare(b, undefined, { numeric: true }));
}

function hasGaps(list: Page[]): boolean {
  return list.some((page: Page, index: number): boolean => page.page !== index + 1);
}

assert.deepEqual(collectOrderIds(pages), ["A-2", "A-3", "A-10", "A-11"]);
assert.equal(hasGaps(pages), false);
assert.equal(
  hasGaps([
    { page: 1, orders: [] },
    { page: 3, orders: [] },
  ]),
  true,
);
console.log("Paginated orders collected");
```

`A-2` appears twice in the data: cancelled on page 1 and paid on page 3. Only the paid one survives the filter, so it appears once in the result.

</details>

#### Exercise 9: Fix the `forEach` and `await` Bug

This function should submit forms one after another and return the confirmation codes **in order**. It returns an empty array instead. Fix it without changing `submitForm`.

```ts
// src/module-3/exercise-9-bug.ts
function delay(ms: number): Promise<void> {
  return new Promise((resolve: () => void): void => {
    setTimeout(resolve, ms);
  });
}

async function submitForm(formId: string, ms: number): Promise<string> {
  await delay(ms);
  return `CONF-${formId}`;
}

async function submitAll(forms: { id: string; ms: number }[]): Promise<string[]> {
  const codes: string[] = [];
  forms.forEach(async (form: { id: string; ms: number }): Promise<void> => {
    codes.push(await submitForm(form.id, form.ms));
  });
  return codes;
}

const codes: string[] = await submitAll([
  { id: "A", ms: 30 },
  { id: "B", ms: 10 },
  { id: "C", ms: 20 },
]);
console.log(codes);
```

**Expected results:**

| Version | Output |
|---|---|
| Buggy | `[]` |
| Fixed | `[ 'CONF-A', 'CONF-B', 'CONF-C' ]` |

<details>
<summary>Solution</summary>

```ts
// src/module-3/exercise-9.ts
import assert from "node:assert/strict";

function delay(ms: number): Promise<void> {
  return new Promise((resolve: () => void): void => {
    setTimeout(resolve, ms);
  });
}

async function submitForm(formId: string, ms: number): Promise<string> {
  await delay(ms);
  return `CONF-${formId}`;
}

async function submitAll(forms: { id: string; ms: number }[]): Promise<string[]> {
  const codes: string[] = [];
  // for...of really waits at each await, so the forms run one after another, in order.
  for (const form of forms) {
    codes.push(await submitForm(form.id, form.ms));
  }
  return codes;
}

const codes: string[] = await submitAll([
  { id: "A", ms: 30 },
  { id: "B", ms: 10 },
  { id: "C", ms: 20 },
]);
assert.deepEqual(codes, ["CONF-A", "CONF-B", "CONF-C"]);
console.log(codes);
```

```bash
[ 'CONF-A', 'CONF-B', 'CONF-C' ]
```

Why the bug returned `[]`: `forEach` started the three callbacks and returned immediately, so `return codes` ran while every `submitForm` was still waiting. Even if you waited longer, the buggy version would fill the array in the order the forms **finished** (`B`, `C`, `A`), not in the order they were submitted.

</details>

#### Exercise 10: Join Two Data Sets With a `Map`

A report test receives orders from one API and customers from another. Write `enrichOrders(orders: Order[], customers: Customer[])`, which returns `{ rows: EnrichedOrder[]; missingCustomerIds: number[] }`:

- `type Order = { id: string; customerId: number; totalCents: number }`
- `type Customer = { id: number; name: string; country: string }`
- `type EnrichedOrder = { orderId: string; customerName: string; country: string; totalCents: number }`

Build a `Map` from customer ID to customer **once**, then look up each order's customer in O(1). Orders whose customer does not exist must not appear in `rows`; their customer IDs go to `missingCustomerIds` (without duplicates). Finally, compute the total in cents per country with a `Map<string, number>`.

**Expected results** with the data in the solution:

| Check | Expected |
|---|---|
| `rows.length` | `3` |
| `rows[0]` | `{ orderId: "A-1", customerName: "Ana Ruiz", country: "MX", totalCents: 5999 }` |
| `missingCustomerIds` | `[99]` |
| Totals by country | `[["MX", 7549], ["ES", 125000]]` |

<details>
<summary>Solution</summary>

```ts
// src/module-3/exercise-10.ts
import assert from "node:assert/strict";

type Order = { id: string; customerId: number; totalCents: number };
type Customer = { id: number; name: string; country: string };
type EnrichedOrder = { orderId: string; customerName: string; country: string; totalCents: number };

const orders: Order[] = [
  { id: "A-1", customerId: 1, totalCents: 5999 },
  { id: "A-2", customerId: 2, totalCents: 125000 },
  { id: "A-3", customerId: 99, totalCents: 800 },
  { id: "A-4", customerId: 1, totalCents: 1550 },
  { id: "A-5", customerId: 99, totalCents: 300 },
];

const customers: Customer[] = [
  { id: 1, name: "Ana Ruiz", country: "MX" },
  { id: 2, name: "Luis Gómez", country: "ES" },
];

function enrichOrders(
  orderList: Order[],
  customerList: Customer[],
): { rows: EnrichedOrder[]; missingCustomerIds: number[] } {
  // Index the customers once: O(m). Each lookup afterwards is O(1).
  const customersById: Map<number, Customer> = new Map<number, Customer>(
    customerList.map((customer: Customer): [number, Customer] => [customer.id, customer]),
  );

  const rows: EnrichedOrder[] = [];
  const missing: Set<number> = new Set<number>();

  for (const order of orderList) {
    const customer: Customer | undefined = customersById.get(order.customerId);
    if (customer === undefined) {
      missing.add(order.customerId);
      continue;
    }
    rows.push({
      orderId: order.id,
      customerName: customer.name,
      country: customer.country,
      totalCents: order.totalCents,
    });
  }

  return { rows, missingCustomerIds: [...missing] };
}

function totalsByCountry(rows: EnrichedOrder[]): Map<string, number> {
  const totals: Map<string, number> = new Map<string, number>();
  for (const row of rows) {
    totals.set(row.country, (totals.get(row.country) ?? 0) + row.totalCents);
  }
  return totals;
}

const { rows, missingCustomerIds } = enrichOrders(orders, customers);

assert.equal(rows.length, 3);
assert.deepEqual(rows[0], { orderId: "A-1", customerName: "Ana Ruiz", country: "MX", totalCents: 5999 });
assert.deepEqual(missingCustomerIds, [99]);
assert.deepEqual([...totalsByCountry(rows)], [
  ["MX", 7549],
  ["ES", 125000],
]);
console.log(`Joined ${rows.length} orders; missing customers: ${missingCustomerIds.join(", ")}`);
```

```bash
Joined 3 orders; missing customers: 99
```

- `(customer: Customer): [number, Customer] => [customer.id, customer]` returns a **tuple**: exactly the `[key, value]` pair that the `Map` constructor expects.
- The `Map` makes the join O(n + m). Searching the customer array with `find` for every order would be O(n × m): with 10,000 orders and 10,000 customers, that is 100 million comparisons instead of 20,000.
- Using a `Set` for `missing` removes the duplicate `99` automatically.

</details>

---

## Module 4: Data Modeling, Advanced Functions, and OOP in TypeScript

Test automation is modeling. A user, an order, an API response, a page of the application: each one becomes a shape in your code. This module teaches you to describe those shapes precisely, to write functions that are flexible without being loose, and to build classes, the foundation of the **Page Object Model** (POM), the standard architecture of professional Playwright suites.

> **How to run this module's examples:** Create a `src/module-4/` folder in your `ts-sdet-lab` project and run each file with `npx tsx src/module-4/<file>.ts`. Use **tsx**, not `node`: several examples use parameter properties, which native Node.js rejects (`ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX: TypeScript parameter property is not supported in strip-only mode`).

### 4.1 Objects in Memory

#### Object Shapes, Optional Properties and Index Signatures

**Concept.** An object groups named values, called **properties**. Its **type** describes its shape: which properties exist and what type each one has.

```ts
// src/module-4/object-shapes.ts
// A property marked with ? is optional: it may be missing.
const user: { name: string; email: string; nickname?: string } = {
  name: "Ana",
  email: "ana@example.com",
};

// Dot notation reads a property with a fixed name.
console.log(user.name);

// An optional property may be undefined, so TypeScript makes you handle that case.
console.log(user.nickname ?? "(no nickname)");

// Bracket notation reads a property whose name is in a variable.
const field: "name" | "email" = "email";
console.log(user[field]);

// @ts-expect-error: TS2353, the type does not declare a "role" property
const admin: { name: string } = { name: "Luis", role: "admin" };
console.log(admin.name);
```

```bash
Ana
(no nickname)
ana@example.com
Luis
```

The last error is called an **excess property check**: when you write an object literal directly, TypeScript rejects properties that the type does not declare, because they are usually typos.

**Index signatures.** Sometimes you do not know the property names in advance: a map of HTTP headers, of test results by name, of translations by language. An **index signature** describes "any number of keys of this type, each with values of that type":

```ts
// src/module-4/index-signatures.ts
// Any string key, every value a string.
const headers: { [headerName: string]: string } = {
  "content-type": "application/json",
  authorization: "Bearer abc123",
};

headers["x-request-id"] = "req-42"; // New keys are allowed.

console.log(headers["content-type"]);
console.log(headers["missing-header"]);

// Record<K, V> is a built-in shorthand for the same idea.
const durationsMs: Record<string, number> = { login: 1200, checkout: 3400 };
console.log(durationsMs.checkout);
```

```bash
application/json
undefined
3400
```

> **Note:** `headers["missing-header"]` returns `undefined` at runtime, but with the current `tsconfig.json`, TypeScript types it as `string`. Always handle a possibly missing key, for example with `??`. Module 8 shows `noUncheckedIndexedAccess`, which makes TypeScript include `undefined` in the type.

| Use | When |
|---|---|
| A fixed shape (`{ name: string; email: string }`) | You know every property name: users, orders, configuration |
| An index signature / `Record` | Keys are data, not structure: headers, results by test name, counts by category |

#### Destructuring and Spread

**Concept.** **Destructuring** takes values out of an object or array and stores them in variables in one step. **Spread** (`...`) does the opposite: it copies the contents of an object or array into a new one.

```ts
// src/module-4/destructuring.ts
const response: { status: number; body: { id: string; role: string }; headers: { [name: string]: string } } = {
  status: 201,
  body: { id: "u-17", role: "viewer" },
  headers: { "content-type": "application/json" },
};

// Object destructuring: variables named after the properties.
const { status, body } = response;
console.log(status, body.id);

// Rename (status -> httpStatus), give a default (retries = 3), and go into nested objects.
const { status: httpStatus, body: { role }, retries = 3 }: { status: number; body: { role: string }; retries?: number } = response;
console.log(httpStatus, role, retries);

// Array destructuring: by position. Skip a position with an empty slot.
const [firstBrowser, , thirdBrowser] = ["chromium", "firefox", "webkit"];
console.log(firstBrowser, thirdBrowser);

// Rest: collect "everything else" into a new object or array.
const { headers, ...withoutHeaders } = response;
console.log(withoutHeaders);
const [primary, ...others] = ["chromium", "firefox", "webkit"];
console.log(primary, others);

// Destructuring directly in the parameters of a function.
function describeUser({ id, role }: { id: string; role: string }): string {
  return `${id} (${role})`;
}
console.log(describeUser(response.body), Object.keys(headers).length);
```

```bash
201 u-17
201 viewer 3
chromium webkit
{ status: 201, body: { id: 'u-17', role: 'viewer' } }
chromium [ 'firefox', 'webkit' ]
u-17 (viewer) 1
```

**Spread creates shallow copies.** `{ ...object }` copies the **top-level** properties into a new object. Nested objects are not copied: the copy and the original share them (Module 1, value versus reference).

```ts
// src/module-4/spread-copies.ts
const defaults: { timeout: number; retries: number; viewport: { width: number; height: number } } = {
  timeout: 30_000,
  retries: 0,
  viewport: { width: 1280, height: 720 },
};

// Later properties win: retries is overridden.
const ciConfig = { ...defaults, retries: 2 };
console.log(ciConfig.retries, defaults.retries);

// The nested viewport object is SHARED between both objects.
ciConfig.viewport.width = 800;
console.log(defaults.viewport.width);

// Array spread works the same way.
const browsers: string[] = ["chromium", "firefox"];
const allBrowsers: string[] = [...browsers, "webkit"];
console.log(allBrowsers, browsers.length);
```

```bash
2 0
800
[ 'chromium', 'firefox', 'webkit' ] 2
```

> **SDET use case:** `{ ...defaults, ...overrides }` is the standard way to build test data and configuration: a base object plus the few properties each test needs to change. Remember that it is shallow: if a test modifies a nested object of its copy, it modifies the defaults of every other test. Use `structuredClone(defaults)` first when nested data will be changed.

#### The Prototype Chain

**Concept.** Every object has a hidden link to another object, its **prototype**. The specification calls this link `[[Prototype]]`. When you read a property that the object does not have, the engine asks its prototype; if the prototype does not have it either, it asks the prototype's prototype, and so on until the chain ends at `null`. Think of asking a question in a company: if your colleague does not know, they ask their manager, who asks their own manager, up to the director.

**Under the hood.** This is how objects share behavior without copying it. `"text".toUpperCase()` works because every string's prototype chain includes `String.prototype`, where `toUpperCase` lives once, shared by every string in the program. **Own** properties live in the object itself; **inherited** properties are found through the chain.

```ts
// src/module-4/prototype-chain.ts
const baseLocator = {
  describe(this: { selector: string }): string {
    return `Locator(${this.selector})`;
  },
};

// Object.create makes a new object whose prototype is baseLocator.
const loginButton: { selector: string; describe(): string } = Object.create(baseLocator);
loginButton.selector = "#login";

console.log(loginButton.describe());

// describe is not an own property: it is found through the prototype.
console.log(Object.hasOwn(loginButton, "selector"), Object.hasOwn(loginButton, "describe"));
console.log("describe" in loginButton);

// Walk the chain.
console.log(Object.getPrototypeOf(loginButton) === baseLocator);
console.log(Object.getPrototypeOf(baseLocator) === Object.prototype);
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

| Check | Looks at |
|---|---|
| `Object.hasOwn(object, "name")` | Only the object's **own** properties |
| `"name" in object` | The object **and** its whole prototype chain |

Classes (section 4.4) are built on exactly this mechanism: methods are stored once, in the class's `prototype` object, and every instance finds them through the chain.

#### `Object.keys`, `values`, `entries` and `assign`

```ts
// src/module-4/object-static-methods.ts
const results: Record<string, "passed" | "failed"> = {
  login: "passed",
  search: "failed",
  checkout: "passed",
};

console.log(Object.keys(results));
console.log(Object.values(results));
console.log(Object.entries(results));

// entries + destructuring: the most common way to loop over an object.
for (const [testName, status] of Object.entries(results)) {
  console.log(`${testName.padEnd(9)} ${status}`);
}

// Object.assign copies properties INTO the first object, modifying it, and returns it.
const target: Record<string, number> = { a: 1 };
const returned: Record<string, number> = Object.assign(target, { a: 2, b: 3 }, { c: 4 });
console.log(target, returned === target);
```

```bash
[ 'login', 'search', 'checkout' ]
[ 'passed', 'failed', 'passed' ]
[
  [ 'login', 'passed' ],
  [ 'search', 'failed' ],
  [ 'checkout', 'passed' ]
]
login     passed
search    failed
checkout  passed
{ a: 2, b: 3, c: 4 } true
```

| Method | Returns |
|---|---|
| `Object.keys(obj)` | An array of the own property **names** |
| `Object.values(obj)` | An array of the own property **values** |
| `Object.entries(obj)` | An array of `[name, value]` pairs |
| `Object.assign(target, ...sources)` | `target`, after copying every source's properties into it (later sources win) |

> **Note:** Prefer spread (`{ ...a, ...b }`) to `Object.assign` when you want a **new** object: `Object.assign` modifies its first argument, which is a common source of shared-state bugs.

**Why `Object.keys` returns `string[]`.** You might expect `Object.keys(user)` to return the exact property names of the type. It returns plain `string[]` on purpose: TypeScript's types are **structural** (Module 8), so an object can legally have more properties than its type declares. TypeScript cannot promise that every key is one it knows about:

```ts
// src/module-4/object-keys-typing.ts
const user: { name: string; role: string } = { name: "Ana", role: "admin" };

for (const key of Object.keys(user)) {
  // @ts-expect-error: TS7053, a plain string cannot index this specific type
  console.log(key, user[key]);
}

// Object.entries avoids the problem: it returns each value together with its key.
for (const [key, value] of Object.entries(user)) {
  console.log(key, value);
}
```

```bash
name Ana
role admin
name Ana
role admin
```

#### Immutability: `Object.freeze` Versus `readonly` and `as const`

Two very different tools prevent changes:

```ts
// src/module-4/immutability.ts
// 1. readonly: a compile-time rule. It disappears at runtime (type erasure).
const config: { readonly baseUrl: string } = { baseUrl: "https://staging.example.com" };
// @ts-expect-error: TS2540, cannot assign to a read-only property
config.baseUrl = "https://prod.example.com";
console.log(`readonly at runtime: ${config.baseUrl}`);

// 2. as const: every property becomes readonly AND keeps its literal type.
const ENVIRONMENTS = { staging: "https://staging.example.com", production: "https://example.com" } as const;
const stagingUrl: "https://staging.example.com" = ENVIRONMENTS.staging;
console.log(stagingUrl);

// 3. Object.freeze: a runtime rule. Changes throw a TypeError (in strict mode, which ES modules always use).
const frozen = Object.freeze({ timeout: 30_000, viewport: { width: 1280 } });
try {
  // Casting to "any" removes the compile-time check, to show what happens at runtime.
  (frozen as any).timeout = 1;
} catch (error) {
  if (error instanceof Error) console.log(`freeze: ${error.message}`);
}

// Object.freeze is SHALLOW: nested objects can still be changed.
frozen.viewport.width = 640;
console.log(`nested object changed: ${frozen.viewport.width}`);
console.log(Object.isFrozen(frozen), Object.isFrozen(frozen.viewport));
```

```bash
readonly at runtime: https://prod.example.com
https://staging.example.com
freeze: Cannot assign to read only property 'timeout' of object '#<Object>'
nested object changed: 640
true false
```

| Tool | When it acts | Depth | Cost |
|---|---|---|---|
| `readonly` | Compile time only | The marked property | None at runtime |
| `as const` | Compile time only | Every level, and literal types | None at runtime |
| `Object.freeze` | Runtime | **Shallow**: only the top level | A real check on every write |

> **Note:** `as any` is a **type assertion**: it tells TypeScript to treat a value as a different type. It is used here only to demonstrate runtime behavior; in real code it hides errors exactly like `any` does (Module 1).

> **SDET use case:** Shared test configuration and fixture data should be immutable: `as const` gives you compile-time protection everywhere at zero cost, and `Object.freeze` protects you at runtime from code that bypasses types (JavaScript files, `any` data). For nested data, freeze recursively; Exercise 2 asks you to write `deepFreeze`.

---

### 4.2 Interfaces Versus Type Aliases

#### Two Ways to Name a Shape

```ts
// src/module-4/interface-vs-type.ts
// An interface describes the shape of an object.
interface User {
  readonly id: string;
  name: string;
  email?: string;
  describe(): string; // A method signature.
}

// A type alias gives a name to ANY type, including object shapes.
type Product = {
  readonly sku: string;
  priceCents: number;
};

// Only a type alias can name unions, primitives and tuples.
type Browser = "chromium" | "firefox" | "webkit";
type Viewport = [width: number, height: number];
type Id = string;

const ana: User = { id: "u-1", name: "Ana", describe: () => "Ana (u-1)" };
const mouse: Product = { sku: "MS-01", priceCents: 1999 };
const browser: Browser = "webkit";
const viewport: Viewport = [1280, 720];
const orderId: Id = "o-9";

console.log(ana.describe(), mouse.sku, browser, viewport, orderId);
```

```bash
Ana (u-1) MS-01 webkit [ 1280, 720 ] o-9
```

For plain object shapes, both are interchangeable in most code. The differences appear in three places.

#### Difference 1: Declaration Merging

Two `interface` declarations with the same name **merge** into one. Two `type` aliases with the same name are an error (`error TS2300: Duplicate identifier`).

```ts
// src/module-4/declaration-merging.ts
interface TestConfig {
  baseUrl: string;
}

// A second declaration ADDS properties to the same interface.
interface TestConfig {
  retries: number;
}

const config: TestConfig = { baseUrl: "https://staging.example.com", retries: 2 };
console.log(config);
```

```bash
{ baseUrl: 'https://staging.example.com', retries: 2 }
```

Merging is how libraries let you extend their types. For example, Playwright lets you add your own custom `expect` matchers and fixture types by declaring additional interfaces (Module 8, module augmentation).

#### Difference 2: `extends` Versus Intersection (`&`)

Both combine shapes, but they react differently to conflicts:

```ts
// src/module-4/extends-vs-intersection.ts
interface Entity {
  id: string;
}

// extends: the new interface includes every property of Entity, plus its own.
interface Customer extends Entity {
  email: string;
}

// &: an intersection type, "both shapes at once".
type Order = Entity & { totalCents: number };

const customer: Customer = { id: "c-1", email: "c@example.com" };
const order: Order = { id: "o-1", totalCents: 5999 };
console.log(customer.id, order.totalCents);

// A conflict: id is a string in one shape and a number in the other.
type Broken = { id: string } & { id: number };

// No error on the line above: the conflict silently produces id: never (no value can be both).
// The error only appears when you try to create a value:
// @ts-expect-error: TS2322, no value is both a string and a number
const impossible: Broken = { id: "x" };
console.log(impossible.id);
```

```bash
c-1 5999
x
```

With `extends`, the same conflict is reported immediately, at the declaration: `interface Broken extends Entity { id: number }` gives `error TS2430: Interface 'Broken' incorrectly extends interface 'Entity'.`

#### Difference 3: What Each One Can Express

| Capability | `interface` | `type` |
|---|---|---|
| Object shapes | ✅ | ✅ |
| Unions (`"a" \| "b"`) | ❌ | ✅ |
| Primitives, tuples, function types | ❌ (functions only as call signatures) | ✅ |
| Declaration merging | ✅ | ❌ |
| `extends` with early conflict errors | ✅ | ❌ (uses `&`, conflicts become `never`) |
| Implemented by classes (`implements`) | ✅ | ✅ (if it is an object shape) |

**Convention used in this manual and in most Playwright codebases:** `interface` for object contracts, especially the ones classes implement (page objects, reporters, API clients); `type` for unions, tuples, function types and composed or computed types (Modules 6 and 7).

> **SDET use case:** An `interface ApiUser` documents the **contract** an API promises. When the backend team changes the contract, updating the interface turns every test that depends on the old shape into a compile error, so you find the impact before running anything.

---

### 4.3 Professional Functions

#### Default, Optional and Rest Parameters

```ts
// src/module-4/parameters.ts
// Default parameter: used when the argument is missing or undefined.
// Optional parameter (?): may be missing; its type includes undefined.
// Rest parameter (...): collects any number of remaining arguments into an array.
function buildTestTitle(feature: string, priority: string = "P2", ticket?: string, ...tags: string[]): string {
  const ticketPart: string = ticket === undefined ? "" : ` [${ticket}]`;
  const tagPart: string = tags.length === 0 ? "" : ` ${tags.map((tag: string): string => `@${tag}`).join(" ")}`;
  return `${priority} ${feature}${ticketPart}${tagPart}`;
}

console.log(buildTestTitle("Login"));
console.log(buildTestTitle("Login", "P1"));
console.log(buildTestTitle("Login", undefined, "QA-101"));
console.log(buildTestTitle("Checkout", "P1", "QA-202", "smoke", "regression"));

// Spread passes an array as separate arguments.
const tags: string[] = ["smoke", "mobile"];
console.log(buildTestTitle("Search", "P3", "QA-303", ...tags));
```

```bash
P2 Login
P1 Login
P2 Login [QA-101]
P1 Checkout [QA-202] @smoke @regression
P3 Search [QA-303] @smoke @mobile
```

`tags.map(...)` creates a new array by transforming every element (Module 3 covers it in depth).

**Rules:**

- Optional and default parameters go **after** required ones, and the rest parameter always goes **last**.
- A default is used for `undefined`, but **not** for `null`: `buildTestTitle("Login", null)` is a compile error, and at runtime it would print `null`.

**Options objects.** With more than two or three optional parameters, positional arguments become unreadable (`createUser("Ana", undefined, undefined, true)`). Professional code uses a single **options object**, destructured with defaults:

```ts
// src/module-4/options-object.ts
interface CreateUserOptions {
  name: string;
  role?: "viewer" | "editor" | "admin";
  active?: boolean;
  locale?: string;
}

function createUser({ name, role = "viewer", active = true, locale = "en-US" }: CreateUserOptions): string {
  return `${name} | ${role} | ${active ? "active" : "inactive"} | ${locale}`;
}

console.log(createUser({ name: "Ana" }));
console.log(createUser({ name: "Luis", active: false }));
console.log(createUser({ name: "Mia", role: "admin", locale: "es-MX" }));
```

```bash
Ana | viewer | active | en-US
Luis | viewer | inactive | en-US
Mia | admin | active | es-MX
```

Each argument is named at the call site, the order does not matter, and adding a new option later does not break existing calls. Playwright's own API uses this pattern everywhere: `page.click(selector, { timeout: 5000, force: true })`.

#### Function Overloads

**Concept.** Some functions return different types depending on what they receive. **Overloads** describe each valid combination as a separate signature, so the caller gets a precise return type instead of a vague union.

```ts
// src/module-4/overloads.ts
// Overload signatures: what callers see.
function normalizeLabel(label: string): string;
function normalizeLabel(labels: string[]): string[];

// Implementation signature: must accept every overload. Callers cannot see it.
function normalizeLabel(input: string | string[]): string | string[] {
  if (typeof input === "string") {
    return input.trim().toLowerCase();
  }
  return input.map((label: string): string => label.trim().toLowerCase());
}

const one: string = normalizeLabel("  Add to Cart ");
const many: string[] = normalizeLabel(["  Login", "SIGN UP  "]);
console.log(one, many);

try {
  // @ts-expect-error: TS2769, no overload accepts a number
  normalizeLabel(42);
} catch (error) {
  if (error instanceof TypeError) console.log(`At runtime: ${error.message}`);
}
```

```bash
add to cart [ 'login', 'sign up' ]
At runtime: input.map is not a function
```

The last call shows why the compile-time error matters: without it, a number would reach the array branch of the implementation and crash.

**Under the hood.** Overloads exist only at compile time. After type erasure, there is a single JavaScript function: the implementation. TypeScript checks each **call** against the overload signatures, in order, and picks the first one that matches. It also checks that the implementation signature is compatible with every overload, but it cannot check that the implementation really returns a `string` for a `string` input: that logic is your responsibility.

> **SDET use case:** Helpers such as "get the text of one element or of a list of elements", or "find a user by ID or by email", read naturally with overloads. Without them, every caller would receive `string | string[]` and need an extra check.

#### Typing `this` in a Function Signature

Module 1 showed that a normal function's `this` depends on the call site. TypeScript lets you declare it as a **fake first parameter** named `this`. It is erased at runtime and does not count as an argument:

```ts
// src/module-4/this-parameter.ts
interface Step {
  name: string;
  durationMs: number;
}

function formatStep(this: Step, prefix: string): string {
  return `${prefix} ${this.name} (${this.durationMs} ms)`;
}

const loginStep: Step = { name: "Login", durationMs: 820 };

console.log(formatStep.call(loginStep, "✔"));

// Attaching the function as a method gives it the right "this".
const step = { ...loginStep, format: formatStep };
console.log(step.format("•"));

try {
  // @ts-expect-error: TS2684, called without a Step as "this"
  formatStep("✘");
} catch (error) {
  if (error instanceof TypeError) console.log(`At runtime: ${error.message}`);
}
```

```bash
✔ Login (820 ms)
• Login (820 ms)
At runtime: Cannot read properties of undefined (reading 'name')
```

With the `this` parameter, the "lost `this`" bug from Module 1 becomes a compile-time error instead of a runtime crash.

**The polymorphic `this` type.** Inside a class, a method can return `this`, meaning "the same type as the object it was called on". This enables **fluent** interfaces, where calls are chained, which are common in test data builders:

```ts
// src/module-4/fluent-builder.ts
class UserBuilder {
  private name: string = "Test User";
  private role: string = "viewer";
  private verified: boolean = false;

  withName(name: string): this {
    this.name = name;
    return this;
  }

  asAdmin(): this {
    this.role = "admin";
    return this;
  }

  verifiedEmail(): this {
    this.verified = true;
    return this;
  }

  build(): { name: string; role: string; verified: boolean } {
    return { name: this.name, role: this.role, verified: this.verified };
  }
}

console.log(new UserBuilder().build());
console.log(new UserBuilder().withName("Ana").asAdmin().verifiedEmail().build());
```

```bash
{ name: 'Test User', role: 'viewer', verified: false }
{ name: 'Ana', role: 'admin', verified: true }
```

Returning `this` instead of `UserBuilder` matters when another class extends the builder: the chain keeps the subclass's type and its extra methods.

---

### 4.4 Object-Oriented Programming

#### Classes, Constructors and Instances

**Concept.** A **class** is a blueprint for creating objects that share the same shape and behavior. Each object created from it with `new` is an **instance**. The **constructor** is a special method that runs once, when the instance is created, to set its initial state.

```ts
// src/module-4/classes.ts
class TestRun {
  // Fields: properties that every instance has.
  readonly suite: string;
  passed: number = 0;
  failed: number = 0;

  // The constructor receives the initial values.
  constructor(suite: string) {
    this.suite = suite;
  }

  // Methods: functions that work with the instance's data through "this".
  record(status: "passed" | "failed"): void {
    if (status === "passed") this.passed++;
    else this.failed++;
  }

  summary(): string {
    return `${this.suite}: ${this.passed} passed, ${this.failed} failed`;
  }
}

const smoke: TestRun = new TestRun("smoke");
const regression: TestRun = new TestRun("regression");

smoke.record("passed");
smoke.record("failed");
regression.record("passed");

console.log(smoke.summary());
console.log(regression.summary());
console.log(smoke);
```

```bash
smoke: 1 passed, 1 failed
regression: 1 passed, 0 failed
TestRun { suite: 'smoke', passed: 1, failed: 1 }
```

**Under the hood.** A class is a function plus a prototype object (section 4.1):

1. `new TestRun("smoke")` creates an empty object whose `[[Prototype]]` is `TestRun.prototype`.
2. It creates every declared field, in declaration order: `suite` (still `undefined`), `passed = 0`, `failed = 0`. That is why `suite` is printed first.
3. It runs the constructor body, with `this` pointing to the new object (Module 1, Rule 4), which assigns `suite`.
4. It returns the object.

**Fields** are stored in each instance; **methods** are stored once, in `TestRun.prototype`, and shared by every instance:

```ts
// src/module-4/class-prototype.ts
class Counter {
  count: number = 0;
  increment(): void {
    this.count++;
  }
}

const a: Counter = new Counter();
const b: Counter = new Counter();

console.log(Object.keys(a));
console.log(Object.hasOwn(a, "increment"), Object.hasOwn(Counter.prototype, "increment"));
console.log(a.increment === b.increment);
console.log(Object.getPrototypeOf(a) === Counter.prototype);
console.log(typeof Counter);
```

```bash
[ 'count' ]
false true
true
true
function
```

**Strict property initialization.** With `strict`, every field must receive a value, either where it is declared or in the constructor:

```ts
// src/module-4/property-initialization.ts
class Session {
  // @ts-expect-error: TS2564, the property has no initializer and is not assigned in the constructor
  token: string;

  userId: string;

  constructor(userId: string) {
    this.userId = userId;
  }
}

console.log(new Session("u-1"));
```

```bash
Session { token: undefined, userId: 'u-1' }
```

This check catches the classic page object bug: a locator field that is declared but never assigned, which crashes with `Cannot read properties of undefined` the first time a test uses it.

#### Parameter Properties

Declaring a field, receiving a parameter and assigning it is so common that TypeScript has a shortcut: an access modifier (`public`, `private`, `protected` or `readonly`) in front of a constructor parameter declares **and** assigns the field.

```ts
// src/module-4/parameter-properties.ts
// Long form.
class ApiClientLong {
  private readonly baseUrl: string;
  private readonly token: string;

  constructor(baseUrl: string, token: string) {
    this.baseUrl = baseUrl;
    this.token = token;
  }

  describe(): string {
    return `${this.baseUrl} (token: ${this.token.slice(0, 3)}...)`;
  }
}

// Parameter properties: exactly the same result.
class ApiClient {
  constructor(
    private readonly baseUrl: string,
    private readonly token: string,
  ) {}

  describe(): string {
    return `${this.baseUrl} (token: ${this.token.slice(0, 3)}...)`;
  }
}

console.log(new ApiClientLong("https://api.example.com", "abc123").describe());
console.log(new ApiClient("https://api.example.com", "abc123").describe());
```

```bash
https://api.example.com (token: abc...)
https://api.example.com (token: abc...)
```

> **Note:** Parameter properties are not erasable syntax: TypeScript must **generate** the assignment code. That is why they need tsx, and why the `erasableSyntaxOnly` option from Module 0 forbids them. Many Playwright page objects use them (`constructor(private readonly page: Page) {}`).

#### Access Modifiers Versus `#private` Fields

| Modifier | Accessible from | Enforced |
|---|---|---|
| `public` (the default) | Everywhere | — |
| `protected` | The class and its subclasses | Compile time only |
| `private` | Only inside the class | Compile time only |
| `readonly` | Everywhere for reading; assignable only in the declaration or constructor | Compile time only |
| `#name` (ECMAScript private field) | Only inside the class | **Runtime**, by the JavaScript engine |

The difference between `private` and `#private` is critical:

```ts
// src/module-4/private-vs-hash.ts
class Credentials {
  private password: string = "s3cr3t-password";
  #apiKey: string = "key-abc-123";

  constructor(readonly username: string) {}

  hasApiKey(): boolean {
    return this.#apiKey.length > 0;
  }
}

const credentials: Credentials = new Credentials("qa-bot");

// @ts-expect-error: TS2341, 'password' is private
console.log(credentials.password);

// Bracket notation is a deliberate escape hatch: TypeScript allows it.
console.log(credentials["password"]);

// TypeScript's private disappears at runtime (type erasure), so the value leaks:
console.log(credentials);
console.log(JSON.stringify(credentials));
console.log(Object.keys(credentials));

// #apiKey is truly private: invisible to logging, JSON and Object.keys.
console.log(credentials.hasApiKey());
```

```bash
s3cr3t-password
s3cr3t-password
Credentials { username: 'qa-bot', password: 's3cr3t-password' }
{"username":"qa-bot","password":"s3cr3t-password"}
[ 'username', 'password' ]
true
```

Accessing `credentials.#apiKey` from outside the class is not even valid JavaScript syntax: the engine refuses it, and TypeScript reports `error TS18013: Property '#apiKey' is not accessible outside class 'Credentials' because it has a private identifier.`

> **SDET use case:** Test frameworks log objects constantly: failure messages, traces, HTML reports and CI logs. A `private password` field in a user fixture or API client is printed in plain text in every one of them, and CI logs are often visible to the whole company. Store secrets in `#private` fields, which never appear in `console.log` or `JSON.stringify`. Use TypeScript's `private` only for design intent, never for security.

#### Static Members

A `static` member belongs to the **class itself**, not to each instance. It is useful for constants, counters shared by every instance, and factory methods:

```ts
// src/module-4/static-members.ts
class TestUser {
  static readonly DEFAULT_PASSWORD: string = "Test#2026";
  static #created: number = 0;

  readonly email: string;

  private constructor(email: string) {
    this.email = email;
    TestUser.#created++;
  }

  // A static factory: the only way to create instances, because the constructor is private.
  static unique(prefix: string): TestUser {
    return new TestUser(`${prefix}+${TestUser.#created + 1}@example.com`);
  }

  static get createdCount(): number {
    return TestUser.#created;
  }
}

console.log(TestUser.unique("qa").email);
console.log(TestUser.unique("qa").email);
console.log(TestUser.createdCount, TestUser.DEFAULT_PASSWORD);
```

```bash
qa+1@example.com
qa+2@example.com
2 Test#2026
```

#### Inheritance, `super` and `protected`

A class can **extend** another class: it inherits every field and method, and can add new ones or **override** existing ones. `super(...)` calls the parent's constructor, and `super.method()` calls the parent's version of a method.

```ts
// src/module-4/inheritance.ts
class HttpError extends Error {
  constructor(
    message: string,
    protected readonly status: number,
  ) {
    super(message); // Must run before "this" is used.
    this.name = "HttpError";
  }

  isServerError(): boolean {
    return this.status >= 500;
  }
}

class ApiContractError extends HttpError {
  constructor(
    readonly endpoint: string,
    status: number,
  ) {
    super(`Contract violated on ${endpoint}`, status);
    this.name = "ApiContractError";
  }

  // Override: replaces the parent's method; super.isServerError() still calls the original.
  override isServerError(): boolean {
    return super.isServerError() || this.status === 422;
  }

  describe(): string {
    // protected: accessible here, in a subclass.
    return `${this.name} ${this.status} at ${this.endpoint}`;
  }
}

const error: ApiContractError = new ApiContractError("/api/users", 422);
console.log(error.message);
console.log(error.describe());
console.log(error.isServerError());
console.log(error instanceof ApiContractError, error instanceof HttpError, error instanceof Error);
```

```bash
Contract violated on /api/users
ApiContractError 422 at /api/users
true
true true true
```

`override` marks a method that replaces a parent's method; if the parent's method is renamed later, TypeScript reports the orphaned override. Module 8 shows the `noImplicitOverride` option, which makes the keyword mandatory. Module 5 builds a full error hierarchy with this technique.

#### Abstract Classes Versus Interfaces

Both define what a family of classes must provide, but they are different tools:

- An **interface** is a pure **contract**: a list of members, with no code. A class promises to satisfy it with `implements`. A class can implement **many** interfaces.
- An **abstract class** is a **partial implementation**: it can contain real fields and methods, plus **abstract** members that subclasses must implement. It cannot be instantiated directly. A class can extend only **one** class.

```ts
// src/module-4/abstract-vs-interface.ts
interface Reporter {
  report(message: string): string;
}

interface Closable {
  close(): string;
}

// A class can implement several interfaces.
class ConsoleReporter implements Reporter, Closable {
  report(message: string): string {
    return `[console] ${message}`;
  }
  close(): string {
    return "console reporter closed";
  }
}

// An abstract class: shared code + abstract "holes" for subclasses.
abstract class FileExporter {
  constructor(protected readonly fileName: string) {}

  // Abstract: no body here; every subclass must provide it.
  protected abstract serialize(rows: string[]): string;

  // Concrete: shared by every subclass. It calls the abstract method (template method pattern).
  export(rows: string[]): string {
    return `${this.fileName}:\n${this.serialize(rows)}`;
  }
}

class CsvExporter extends FileExporter {
  protected serialize(rows: string[]): string {
    return rows.join("\n");
  }
}

class JsonExporter extends FileExporter {
  protected serialize(rows: string[]): string {
    return JSON.stringify(rows);
  }
}

const reporter: Reporter = new ConsoleReporter();
console.log(reporter.report("3 tests passed"));

const exporters: FileExporter[] = [new CsvExporter("results.csv"), new JsonExporter("results.json")];
for (const exporter of exporters) {
  console.log(exporter.export(["login,passed", "search,failed"]));
}

// @ts-expect-error: TS2511, an abstract class cannot be instantiated
new FileExporter("x.txt");
```

```bash
[console] 3 tests passed
results.csv:
login,passed
search,failed
results.json:
["login,passed","search,failed"]
```

`FileExporter[]` holds instances of different classes, and the loop treats them all the same way. This is **polymorphism**: one interface, many implementations.

> **Note:** The `@ts-expect-error` line still runs, because `abstract` is erased at runtime: JavaScript itself has no abstract classes. Only TypeScript prevents the instantiation.

| Question | Interface | Abstract class |
|---|---|---|
| Contains real code? | No | Yes |
| Exists at runtime? | No, fully erased | Yes, as a normal class |
| How many per class? | Many (`implements A, B`) | One (`extends`) |
| Use it for | Contracts between parts of the system | Sharing code across a family of classes |

#### Getters and Setters

A **getter** (`get`) is a method that is read like a property; a **setter** (`set`) is a method that runs when a property is assigned. They let a class compute values on demand and validate changes:

```ts
// src/module-4/getters-setters.ts
class RetryPolicy {
  #maxRetries: number = 0;

  constructor(private readonly baseDelayMs: number) {}

  get maxRetries(): number {
    return this.#maxRetries;
  }

  // The setter validates every assignment.
  set maxRetries(value: number) {
    if (!Number.isInteger(value) || value < 0 || value > 5) {
      throw new RangeError(`maxRetries must be an integer from 0 to 5, got ${value}`);
    }
    this.#maxRetries = value;
  }

  // A getter without a setter is read-only, and computed every time it is read.
  get totalWaitMs(): number {
    let total: number = 0;
    for (let attempt: number = 1; attempt <= this.#maxRetries; attempt++) {
      total += this.baseDelayMs * attempt;
    }
    return total;
  }
}

const policy: RetryPolicy = new RetryPolicy(100);
policy.maxRetries = 3; // Looks like an assignment, runs the setter.
console.log(policy.maxRetries, policy.totalWaitMs);

try {
  policy.maxRetries = 10;
} catch (error) {
  if (error instanceof RangeError) console.log(error.message);
}

try {
  // @ts-expect-error: TS2540, totalWaitMs has no setter, so it is read-only
  policy.totalWaitMs = 0;
} catch (error) {
  if (error instanceof TypeError) console.log(error.message);
}
```

```bash
3 600
maxRetries must be an integer from 0 to 5, got 10
Cannot set property totalWaitMs of #<RetryPolicy> which has only a getter
```

A getter without a setter is protected twice: TypeScript reports the assignment at compile time, and in strict mode the engine also throws a `TypeError` at runtime.

---

### 4.5 A Typed, Reusable Page Object Model

#### What a Page Object Is

**Concept.** A **Page Object** is a class that represents one page (or one component) of the application. It hides **how** to interact with the page (selectors, clicks, waits) behind methods that describe **what** the user does: `loginPage.login("ana", "secret")`. Tests then read like business scenarios, and when a selector changes, you fix it in one place instead of in every test.

| Without POM | With POM |
|---|---|
| Selectors repeated in every test | Each selector defined once, in its page class |
| A UI change breaks dozens of tests | A UI change is fixed in one class |
| Tests describe clicks and fields | Tests describe user intentions |

#### A Fake Browser to Practice Without Playwright

To keep every example runnable without a browser, this module defines a tiny in-memory imitation of Playwright's `Page` and `Locator`. The method names and signatures follow the real ones, so the page objects you write here move to real Playwright almost unchanged.

```ts
// src/module-4/fake-browser.ts
// The subset of Playwright's Locator that this module uses.
export interface Locator {
  click(): Promise<void>;
  fill(value: string): Promise<void>;
  textContent(): Promise<string | null>;
  isVisible(): Promise<boolean>;
}

// The subset of Playwright's Page that this module uses.
export interface Page {
  goto(url: string): Promise<void>;
  locator(selector: string): Locator;
  url(): string;
}

// What the fake site contains: for each URL, the text of each selector.
export type FakeSite = { [url: string]: { [selector: string]: string } };

export class FakePage implements Page {
  readonly actions: string[] = [];
  #currentUrl: string = "about:blank";
  #values: { [selector: string]: string } = {};

  constructor(
    private readonly site: FakeSite,
    // Clicking one of these selectors navigates to the given URL.
    private readonly links: { [selector: string]: string } = {},
  ) {}

  async goto(url: string): Promise<void> {
    this.actions.push(`goto ${url}`);
    this.#currentUrl = url;
  }

  url(): string {
    return this.#currentUrl;
  }

  locator(selector: string): Locator {
    // Arrow functions keep "this" pointing to the FakePage (Module 1).
    return {
      click: async (): Promise<void> => {
        this.actions.push(`click ${selector}`);
        const target: string | undefined = this.links[selector];
        if (target !== undefined) this.#currentUrl = target;
      },
      fill: async (value: string): Promise<void> => {
        this.actions.push(`fill ${selector}`);
        this.#values[selector] = value;
      },
      textContent: async (): Promise<string | null> => this.site[this.#currentUrl]?.[selector] ?? null,
      isVisible: async (): Promise<boolean> => this.site[this.#currentUrl]?.[selector] !== undefined,
    };
  }
}
```

This file only defines code; running it prints nothing.

- `async` before a function makes it return a **promise**: its result arrives later, and the caller must `await` it (Module 1 introduced the idea; Module 5 explains it in depth). Every interaction with a real browser is asynchronous, so every page object method is `async`.
- `this.site[this.#currentUrl]?.[selector]` uses optional chaining on bracket access: if the URL is unknown, the result is `undefined` instead of a crash.

**How it maps to real Playwright:**

| This module | Real Playwright |
|---|---|
| `import { type Page, type Locator } from "./fake-browser.ts"` | `import { type Page, type Locator } from "@playwright/test"` |
| `page.goto(url)` returns `Promise<void>` | Returns `Promise<Response \| null>`, the HTTP response of the navigation |
| `locator.textContent()` returns `Promise<string \| null>` | The same |
| `new FakePage(site)` | Playwright creates the `page` for you and passes it to each test as a fixture: `test("...", async ({ page }) => { ... })` |

#### The Base Page and Concrete Pages

```ts
// src/module-4/pom.ts
import { FakePage, type Locator, type Page } from "./fake-browser.ts";

// The base class: shared behavior for every page.
abstract class BasePage {
  // Every page must say where it lives.
  protected abstract readonly path: string;

  constructor(
    protected readonly page: Page,
    protected readonly baseUrl: string,
  ) {}

  async open(): Promise<this> {
    await this.page.goto(`${this.baseUrl}${this.path}`);
    return this;
  }

  isCurrent(): boolean {
    return this.page.url() === `${this.baseUrl}${this.path}`;
  }

  protected async readText(locator: Locator): Promise<string> {
    // Normalize null and whitespace in one place (Module 2).
    return ((await locator.textContent()) ?? "").replace(/\s+/g, " ").trim();
  }
}

class LoginPage extends BasePage {
  protected readonly path: string = "/login";

  // Locators as getters: created on demand, defined in one place.
  private get usernameInput(): Locator {
    return this.page.locator("#username");
  }
  private get passwordInput(): Locator {
    return this.page.locator("#password");
  }
  private get submitButton(): Locator {
    return this.page.locator("#login-button");
  }

  // A user intention, not a list of clicks. It returns the next page.
  async login(username: string, password: string): Promise<DashboardPage> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
    return new DashboardPage(this.page, this.baseUrl);
  }
}

class DashboardPage extends BasePage {
  protected readonly path: string = "/dashboard";

  async welcomeMessage(): Promise<string> {
    return this.readText(this.page.locator("[data-testid=welcome]"));
  }
}

// A "test", written only with user intentions.
const BASE_URL: string = "https://shop.example.com";
const fakePage: FakePage = new FakePage(
  {
    [`${BASE_URL}/login`]: { "#username": "", "#password": "", "#login-button": "Sign in" },
    [`${BASE_URL}/dashboard`]: { "[data-testid=welcome]": "  Welcome back,\n  Ana!  " },
  },
  { "#login-button": `${BASE_URL}/dashboard` },
);

const loginPage: LoginPage = await new LoginPage(fakePage, BASE_URL).open();
const dashboard: DashboardPage = await loginPage.login("ana", "s3cr3t");

console.log(dashboard.isCurrent());
console.log(await dashboard.welcomeMessage());
console.log(fakePage.actions);
```

```bash
true
Welcome back, Ana!
[
  'goto https://shop.example.com/login',
  'fill #username',
  'fill #password',
  'click #login-button'
]
```

Design decisions, one by one:

- **`abstract class BasePage`**: shared code (`open`, `isCurrent`, `readText`) lives once. `path` is abstract, so forgetting it in a new page is a compile error.
- **`protected readonly page`**: subclasses can use the page; tests cannot reach into it, which forces them to use the page object's methods.
- **`Promise<this>` in `open()`**: `await new LoginPage(...).open()` returns a `LoginPage`, not a `BasePage`, so the next call (`login`) is available with full autocompletion.
- **`login` returns `DashboardPage`**: navigation is modeled in the types. The test cannot call dashboard methods on the login page by mistake.
- **`await` at the top level** works because the project is an ES module (Module 0).

> **SDET use case:** This is the structure of a real Playwright suite: a `pages/` folder with one class per page, a base class for shared behavior, and tests that call intention-level methods. Module 5 adds robust waiting and error handling; Module 8 shows how to plug page objects into Playwright fixtures.

---

### Module 4 Exercises

Eight exercises. Each solution includes `assert` checks: a correct solution runs without errors and prints a confirmation message.

#### Exercise 1: Summarize Results With Destructuring and Index Signatures

Write `summarizeResults(results: Record<string, "passed" | "failed" | "skipped">)`, which returns an object `{ total: number; passed: number; failed: number; failedTests: string[] }`. Use `Object.entries` with destructuring in the loop.

**Expected results** for `{ login: "passed", search: "failed", checkout: "passed", profile: "skipped", logout: "failed" }`:

| Property | Value |
|---|---|
| `total` | `5` |
| `passed` | `2` |
| `failed` | `2` |
| `failedTests` | `["search", "logout"]` |

For an empty object, every number is `0` and `failedTests` is `[]`.

<details>
<summary>Solution</summary>

```ts
// src/module-4/exercise-1.ts
import assert from "node:assert/strict";

type Status = "passed" | "failed" | "skipped";

interface Summary {
  total: number;
  passed: number;
  failed: number;
  failedTests: string[];
}

function summarizeResults(results: Record<string, Status>): Summary {
  const summary: Summary = { total: 0, passed: 0, failed: 0, failedTests: [] };

  for (const [testName, status] of Object.entries(results)) {
    summary.total++;
    if (status === "passed") summary.passed++;
    if (status === "failed") {
      summary.failed++;
      summary.failedTests.push(testName);
    }
  }
  return summary;
}

assert.deepEqual(
  summarizeResults({ login: "passed", search: "failed", checkout: "passed", profile: "skipped", logout: "failed" }),
  { total: 5, passed: 2, failed: 2, failedTests: ["search", "logout"] },
);
assert.deepEqual(summarizeResults({}), { total: 0, passed: 0, failed: 0, failedTests: [] });
console.log("summarizeResults counts every status");
```

`Object.entries` returns the keys in insertion order, which is why `failedTests` keeps the order of the original object.

</details>

#### Exercise 2: `deepFreeze`

`Object.freeze` is shallow. Write `deepFreeze(value: unknown): void`, which freezes an object **and every object nested inside it**, at any depth, including objects inside arrays. Primitives are ignored.

**Expected results** for `const config = { baseUrl: "https://x.com", retries: 2, viewport: { width: 1280 }, users: [{ name: "Ana" }] }` after `deepFreeze(config)`:

| Check | Result |
|---|---|
| `Object.isFrozen(config)` | `true` |
| `Object.isFrozen(config.viewport)` | `true` |
| `Object.isFrozen(config.users)` | `true` |
| `Object.isFrozen(config.users[0])` | `true` |
| Assigning `config.viewport.width = 1` | Throws `TypeError` |
| `deepFreeze(42)` | Does nothing, no error |

<details>
<summary>Solution</summary>

```ts
// src/module-4/exercise-2.ts
import assert from "node:assert/strict";

function deepFreeze(value: unknown): void {
  // Primitives (and null) cannot be frozen and contain nothing to freeze.
  if (typeof value !== "object" || value === null) return;

  // Freeze the children first, then the object itself.
  // Object.values also works for arrays: it returns their elements.
  for (const child of Object.values(value)) {
    deepFreeze(child);
  }
  Object.freeze(value);
}

const config = {
  baseUrl: "https://x.com",
  retries: 2,
  viewport: { width: 1280 },
  users: [{ name: "Ana" }],
};

deepFreeze(config);

assert.equal(Object.isFrozen(config), true);
assert.equal(Object.isFrozen(config.viewport), true);
assert.equal(Object.isFrozen(config.users), true);
assert.equal(Object.isFrozen(config.users[0]), true);
assert.throws(() => {
  config.viewport.width = 1;
}, TypeError);
assert.doesNotThrow(() => deepFreeze(42));
console.log("deepFreeze protects every level");
```

`deepFreeze` calls itself for each child: this is **recursion** (Module 1's call stack). Unlike the infinite recursion example in Module 1, it always ends, because each call goes one level deeper into finite data.

> **Note:** If an object contains a reference to itself (a **cycle**), this version visits it again and again, and ends with `RangeError: Maximum call stack size exceeded`. To support cycles, freeze each object **before** visiting its children, and return immediately when `Object.isFrozen(value)` is already `true`.

</details>

#### Exercise 3: A Reporter Contract

Define an interface `TestReporter` with two methods: `onTestEnd(name: string, status: "passed" | "failed", durationMs: number): void` and `summary(): string`. Implement it twice:

1. `TextReporter`: `summary()` returns `"2 passed, 1 failed (1500 ms)"`.
2. `JsonReporter`: `summary()` returns a JSON string `{"passed":2,"failed":1,"durationMs":1500,"failures":["search"]}`.

Then write `runSuite(reporters: TestReporter[])`, which sends the same three results to every reporter: `login` passed in 500 ms, `search` failed in 700 ms, `logout` passed in 300 ms.

<details>
<summary>Solution</summary>

```ts
// src/module-4/exercise-3.ts
import assert from "node:assert/strict";

type Outcome = "passed" | "failed";

interface TestReporter {
  onTestEnd(name: string, status: Outcome, durationMs: number): void;
  summary(): string;
}

class TextReporter implements TestReporter {
  #passed: number = 0;
  #failed: number = 0;
  #durationMs: number = 0;

  onTestEnd(_name: string, status: Outcome, durationMs: number): void {
    if (status === "passed") this.#passed++;
    else this.#failed++;
    this.#durationMs += durationMs;
  }

  summary(): string {
    return `${this.#passed} passed, ${this.#failed} failed (${this.#durationMs} ms)`;
  }
}

class JsonReporter implements TestReporter {
  #passed: number = 0;
  #failed: number = 0;
  #durationMs: number = 0;
  #failures: string[] = [];

  onTestEnd(name: string, status: Outcome, durationMs: number): void {
    if (status === "passed") {
      this.#passed++;
    } else {
      this.#failed++;
      this.#failures.push(name);
    }
    this.#durationMs += durationMs;
  }

  summary(): string {
    return JSON.stringify({
      passed: this.#passed,
      failed: this.#failed,
      durationMs: this.#durationMs,
      failures: this.#failures,
    });
  }
}

function runSuite(reporters: TestReporter[]): void {
  const results: { name: string; status: Outcome; durationMs: number }[] = [
    { name: "login", status: "passed", durationMs: 500 },
    { name: "search", status: "failed", durationMs: 700 },
    { name: "logout", status: "passed", durationMs: 300 },
  ];
  for (const { name, status, durationMs } of results) {
    for (const reporter of reporters) {
      reporter.onTestEnd(name, status, durationMs);
    }
  }
}

const text: TextReporter = new TextReporter();
const json: JsonReporter = new JsonReporter();
runSuite([text, json]);

assert.equal(text.summary(), "2 passed, 1 failed (1500 ms)");
assert.equal(json.summary(), '{"passed":2,"failed":1,"durationMs":1500,"failures":["search"]}');
console.log("Both reporters satisfy the same contract");
```

The underscore in `_name` is a convention for "this parameter is required by the contract, but this implementation does not use it".

`runSuite` depends only on the `TestReporter` interface. You can add an HTML reporter tomorrow without touching `runSuite`: this is exactly how Playwright's own reporter system is designed.

</details>

#### Exercise 4: Overloaded Duration Formatter

Write `formatDuration` with two overloads:

- `formatDuration(ms: number): string`
- `formatDuration(ms: number[]): string[]`

Format rule: below 1000 ms, `"<n> ms"`; from 1000 ms, seconds with two decimals, `"<n.nn> s"`. Negative values throw a `RangeError`.

**Expected results:**

| Call | Result |
|---|---|
| `formatDuration(250)` | `"250 ms"` |
| `formatDuration(1000)` | `"1.00 s"` |
| `formatDuration(12345)` | `"12.35 s"` |
| `formatDuration([80, 1500])` | `["80 ms", "1.50 s"]` |
| `formatDuration(-1)` | `RangeError` |

<details>
<summary>Solution</summary>

```ts
// src/module-4/exercise-4.ts
import assert from "node:assert/strict";

function formatOne(ms: number): string {
  if (ms < 0) throw new RangeError(`Duration cannot be negative: ${ms}`);
  return ms < 1000 ? `${ms} ms` : `${(ms / 1000).toFixed(2)} s`;
}

function formatDuration(ms: number): string;
function formatDuration(ms: number[]): string[];
function formatDuration(ms: number | number[]): string | string[] {
  return typeof ms === "number" ? formatOne(ms) : ms.map(formatOne);
}

// The return types are precise: no union, no extra checks.
const single: string = formatDuration(250);
const list: string[] = formatDuration([80, 1500]);

assert.equal(single, "250 ms");
assert.equal(formatDuration(1000), "1.00 s");
assert.equal(formatDuration(12345), "12.35 s");
assert.deepEqual(list, ["80 ms", "1.50 s"]);
assert.throws(() => formatDuration(-1), RangeError);
console.log("formatDuration returns precise types");
```

`ms.map(formatOne)` passes the function itself as the callback. That is safe here because `formatOne` does not use `this` (Module 1).

</details>

#### Exercise 5: A Test Data Factory With Defaults and Rest Parameters

Write `createOrder(options: OrderOptions, ...items: OrderItem[]): Order`:

- `OrderOptions` has `customer: string` (required), and optional `currency` (default `"USD"`) and `express` (default `false`).
- `OrderItem` is `{ sku: string; priceCents: number; quantity?: number }`, where `quantity` defaults to `1`.
- `Order` contains `customer`, `currency`, `express`, `items` (each with its final `quantity`), and `totalCents`. Express orders add 1500 cents.
- With no items, throw an `Error` with the message `"An order needs at least one item"`.

**Expected results:**

| Call | `totalCents` | `currency` | `express` |
|---|---|---|---|
| `createOrder({ customer: "Ana" }, { sku: "A", priceCents: 1000 })` | `1000` | `"USD"` | `false` |
| `createOrder({ customer: "Luis", currency: "EUR", express: true }, { sku: "A", priceCents: 1000, quantity: 2 }, { sku: "B", priceCents: 250 })` | `3750` | `"EUR"` | `true` |
| `createOrder({ customer: "Mia" })` | Error | | |

<details>
<summary>Solution</summary>

```ts
// src/module-4/exercise-5.ts
import assert from "node:assert/strict";

interface OrderOptions {
  customer: string;
  currency?: string;
  express?: boolean;
}

interface OrderItem {
  sku: string;
  priceCents: number;
  quantity?: number;
}

interface Order {
  customer: string;
  currency: string;
  express: boolean;
  items: Required<OrderItem>[];
  totalCents: number;
}

const EXPRESS_FEE_CENTS: number = 1500;

function createOrder({ customer, currency = "USD", express = false }: OrderOptions, ...items: OrderItem[]): Order {
  if (items.length === 0) {
    throw new Error("An order needs at least one item");
  }

  // Fill in the default quantity for every item.
  const finalItems: Required<OrderItem>[] = items.map(({ sku, priceCents, quantity = 1 }) => ({
    sku,
    priceCents,
    quantity,
  }));

  let totalCents: number = express ? EXPRESS_FEE_CENTS : 0;
  for (const { priceCents, quantity } of finalItems) {
    totalCents += priceCents * quantity;
  }

  return { customer, currency, express, items: finalItems, totalCents };
}

const simple: Order = createOrder({ customer: "Ana" }, { sku: "A", priceCents: 1000 });
assert.equal(simple.totalCents, 1000);
assert.equal(simple.currency, "USD");
assert.equal(simple.express, false);
assert.equal(simple.items[0]?.quantity, 1);

const express: Order = createOrder(
  { customer: "Luis", currency: "EUR", express: true },
  { sku: "A", priceCents: 1000, quantity: 2 },
  { sku: "B", priceCents: 250 },
);
assert.equal(express.totalCents, 3750);
assert.equal(express.currency, "EUR");
assert.equal(express.express, true);

assert.throws(() => createOrder({ customer: "Mia" }), { message: "An order needs at least one item" });
console.log("createOrder applies every default");
```

- `Required<OrderItem>` is a built-in type that makes every optional property required: after filling in defaults, every item really has a `quantity`. Module 7 shows how `Required` is built.
- The arrow function in `map` returns an object literal, so it is wrapped in parentheses: `=> ({ ... })`. Without them, the braces would be read as a function body.

</details>

#### Exercise 6: A Shopping Cart Domain Class

Write a class `ShoppingCart` that models the business rules your UI tests verify:

- Private state with `#` fields.
- `addItem(sku: string, priceCents: number, quantity: number = 1): this`, which adds the quantity if the SKU already exists. `priceCents` and `quantity` must be positive integers; otherwise throw a `RangeError`.
- `removeItem(sku: string): boolean`, which returns `true` if the item existed.
- Getter `itemCount`: the sum of all quantities.
- Getter `subtotalCents`.
- Getter and setter `discountPercent`: an integer from 0 to 100; otherwise `RangeError`.
- Getter `totalCents`: the subtotal minus the discount, rounded to the nearest cent.

**Expected results:**

| Steps | Check | Result |
|---|---|---|
| `addItem("A", 1000, 2).addItem("B", 550)` | `itemCount` / `subtotalCents` | `3` / `2550` |
| Then `addItem("A", 1000)` | `itemCount` | `4` |
| Then `discountPercent = 10` | `totalCents` | `3195` |
| Then `removeItem("B")` | Returns / `totalCents` | `true` / `2700` |
| `removeItem("Z")` | Returns | `false` |
| `discountPercent = 150` | — | `RangeError` |
| `addItem("C", -5)` | — | `RangeError` |

<details>
<summary>Solution</summary>

```ts
// src/module-4/exercise-6.ts
import assert from "node:assert/strict";

class ShoppingCart {
  #items: { [sku: string]: { priceCents: number; quantity: number } } = {};
  #discountPercent: number = 0;

  addItem(sku: string, priceCents: number, quantity: number = 1): this {
    if (!Number.isInteger(priceCents) || priceCents <= 0) {
      throw new RangeError(`Invalid price for ${sku}: ${priceCents}`);
    }
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new RangeError(`Invalid quantity for ${sku}: ${quantity}`);
    }

    const existing: { priceCents: number; quantity: number } | undefined = this.#items[sku];
    if (existing === undefined) {
      this.#items[sku] = { priceCents, quantity };
    } else {
      existing.quantity += quantity;
    }
    return this;
  }

  removeItem(sku: string): boolean {
    if (!Object.hasOwn(this.#items, sku)) return false;
    delete this.#items[sku];
    return true;
  }

  get itemCount(): number {
    let count: number = 0;
    for (const { quantity } of Object.values(this.#items)) count += quantity;
    return count;
  }

  get subtotalCents(): number {
    let subtotal: number = 0;
    for (const { priceCents, quantity } of Object.values(this.#items)) subtotal += priceCents * quantity;
    return subtotal;
  }

  get discountPercent(): number {
    return this.#discountPercent;
  }

  set discountPercent(value: number) {
    if (!Number.isInteger(value) || value < 0 || value > 100) {
      throw new RangeError(`Discount must be an integer from 0 to 100, got ${value}`);
    }
    this.#discountPercent = value;
  }

  get totalCents(): number {
    return Math.round(this.subtotalCents * (1 - this.#discountPercent / 100));
  }
}

const cart: ShoppingCart = new ShoppingCart();
cart.addItem("A", 1000, 2).addItem("B", 550);
assert.equal(cart.itemCount, 3);
assert.equal(cart.subtotalCents, 2550);

cart.addItem("A", 1000);
assert.equal(cart.itemCount, 4);

cart.discountPercent = 10;
assert.equal(cart.totalCents, 3195);

assert.equal(cart.removeItem("B"), true);
assert.equal(cart.totalCents, 2700);
assert.equal(cart.removeItem("Z"), false);

assert.throws(() => {
  cart.discountPercent = 150;
}, RangeError);
assert.throws(() => cart.addItem("C", -5), RangeError);
console.log("ShoppingCart enforces every business rule");
```

`delete this.#items[sku]` removes a property from an object. For collections that change often, Module 3's `Map` is usually a better fit; an object is used here to practice index signatures.

> **SDET use case:** A domain class like this is a **test oracle**: your UI test adds products through the page, and the cart model computes what the page **should** show. Comparing both catches calculation bugs in the application.

</details>

#### Exercise 7: An Abstract Notification Family

Write an abstract class `Notification` with:

- A constructor that receives `recipient: string` as a `protected readonly` parameter property.
- An abstract method `protected format(message: string): string`.
- An abstract getter `channel` that returns a string.
- A concrete method `send(message: string): string`, which returns `"[<channel>] to <recipient>: <formatted message>"`.

Then write two subclasses:

- `EmailNotification`: channel `"email"`; format adds a signature: `"<message> -- QA Bot"`.
- `SmsNotification`: channel `"sms"`; format cuts the message to at most 20 characters, ending with `"..."` when it was cut.

**Expected results:**

| Call | Result |
|---|---|
| `new EmailNotification("ana@example.com").send("Build passed")` | `"[email] to ana@example.com: Build passed -- QA Bot"` |
| `new SmsNotification("+15550100").send("Build passed")` | `"[sms] to +15550100: Build passed"` |
| `new SmsNotification("+15550100").send("Build failed: 3 tests broken")` | `"[sms] to +15550100: Build failed: 3 t..."` |

<details>
<summary>Solution</summary>

```ts
// src/module-4/exercise-7.ts
import assert from "node:assert/strict";

abstract class Notification {
  constructor(protected readonly recipient: string) {}

  protected abstract format(message: string): string;
  abstract get channel(): string;

  // Template method: the algorithm is fixed; subclasses fill in the variable steps.
  send(message: string): string {
    return `[${this.channel}] to ${this.recipient}: ${this.format(message)}`;
  }
}

class EmailNotification extends Notification {
  get channel(): string {
    return "email";
  }

  protected format(message: string): string {
    return `${message} -- QA Bot`;
  }
}

class SmsNotification extends Notification {
  static readonly MAX_LENGTH: number = 20;

  get channel(): string {
    return "sms";
  }

  protected format(message: string): string {
    if (message.length <= SmsNotification.MAX_LENGTH) return message;
    // Keep room for the three dots inside the limit.
    return `${message.slice(0, SmsNotification.MAX_LENGTH - 3)}...`;
  }
}

assert.equal(
  new EmailNotification("ana@example.com").send("Build passed"),
  "[email] to ana@example.com: Build passed -- QA Bot",
);
assert.equal(new SmsNotification("+15550100").send("Build passed"), "[sms] to +15550100: Build passed");
assert.equal(
  new SmsNotification("+15550100").send("Build failed: 3 tests broken"),
  "[sms] to +15550100: Build failed: 3 t...",
);

// Polymorphism: the same call, different behavior.
const notifications: Notification[] = [new EmailNotification("qa@example.com"), new SmsNotification("+15550199")];
for (const notification of notifications) {
  assert.ok(notification.send("Deploy done").startsWith(`[${notification.channel}]`));
}
console.log("Every notification follows the template");
```

`assert.ok(value)` passes when `value` is truthy.

</details>

#### Exercise 8: A Mini POM Framework

Using `fake-browser.ts` from section 4.5, build a small page object framework for a product search flow.

1. An abstract `BasePage` with: a `protected readonly page`, a `protected readonly baseUrl`, an abstract `path`, `open(): Promise<this>`, and a protected helper `readText(selector: string): Promise<string>` that normalizes whitespace and treats `null` as `""`.
2. `SearchPage` (path `/search`) with `searchFor(term: string): Promise<ResultsPage>`: fill `#search-input`, click `#search-button`.
3. `ResultsPage` (path `/results`) with `resultCount(): Promise<number>`, which reads `[data-testid=result-count]` (text like `"  3 results found "`) and extracts the number with a regular expression, throwing an `Error` if there is no number; and `firstResultTitle(): Promise<string>`, which reads `[data-testid=result-0]`.
4. A "test" that opens the search page, searches for `"keyboard"`, and asserts: the count is `3`, the first title is `"Mechanical Keyboard"`, the current URL ends in `/results`, and the recorded actions are exactly: goto search, fill input, click button.

<details>
<summary>Solution</summary>

```ts
// src/module-4/exercise-8.ts
import assert from "node:assert/strict";
import { FakePage, type Page } from "./fake-browser.ts";

abstract class BasePage {
  protected abstract readonly path: string;

  constructor(
    protected readonly page: Page,
    protected readonly baseUrl: string,
  ) {}

  async open(): Promise<this> {
    await this.page.goto(this.baseUrl + this.path);
    return this;
  }

  protected async readText(selector: string): Promise<string> {
    const raw: string | null = await this.page.locator(selector).textContent();
    return (raw ?? "").replace(/\s+/g, " ").trim();
  }
}

class SearchPage extends BasePage {
  protected readonly path: string = "/search";

  async searchFor(term: string): Promise<ResultsPage> {
    await this.page.locator("#search-input").fill(term);
    await this.page.locator("#search-button").click();
    return new ResultsPage(this.page, this.baseUrl);
  }
}

class ResultsPage extends BasePage {
  protected readonly path: string = "/results";

  async resultCount(): Promise<number> {
    const text: string = await this.readText("[data-testid=result-count]");
    const match: RegExpMatchArray | null = text.match(/(?<count>\d+)/);
    if (match === null || match.groups === undefined) {
      throw new Error(`No result count in "${text}"`);
    }
    return Number(match.groups.count);
  }

  async firstResultTitle(): Promise<string> {
    return this.readText("[data-testid=result-0]");
  }
}

const BASE_URL: string = "https://shop.example.com";
const fakePage: FakePage = new FakePage(
  {
    [`${BASE_URL}/search`]: { "#search-input": "", "#search-button": "Search" },
    [`${BASE_URL}/results`]: {
      "[data-testid=result-count]": "  3 results found ",
      "[data-testid=result-0]": "\n  Mechanical   Keyboard ",
    },
  },
  { "#search-button": `${BASE_URL}/results` },
);

// The test: only user intentions.
const searchPage: SearchPage = await new SearchPage(fakePage, BASE_URL).open();
const results: ResultsPage = await searchPage.searchFor("keyboard");

assert.equal(await results.resultCount(), 3);
assert.equal(await results.firstResultTitle(), "Mechanical Keyboard");
assert.ok(fakePage.url().endsWith("/results"));
assert.deepEqual(fakePage.actions, [
  "goto https://shop.example.com/search",
  "fill #search-input",
  "click #search-button",
]);
console.log("Search flow verified through page objects");
```

Notice what the test does **not** contain: no selectors, no whitespace handling, no regular expressions. If the result count moves to a different element, only `ResultsPage` changes.

</details>

---

## Module 5: Asynchrony, Concurrency, and Robust Error Handling

Almost everything an automated test does involves **waiting**: for a page to load, for a button to appear, for an API to answer. Module 1 showed the machinery underneath: one thread, an event loop, and queues of tasks and microtasks. This module teaches the tools built on top of that machinery: promises, `async`/`await`, concurrency patterns, generators, and a disciplined way to handle errors. These are the tools that separate a flaky test suite from a reliable one.

> **How to run this module's examples:** Create a `src/module-5/` folder in your `ts-sdet-lab` project and run each file with `npx tsx src/module-5/<file>.ts`. Every example simulates network or browser work with timers, so it runs offline.

### 5.1 The Modern Asynchronous Model

#### From Callback Hell to `Promise<T>`

**Concept.** A **callback** is a function you pass to another function, so it can call you back when its work is done. Before promises existed, every asynchronous operation reported its result through a callback. The Node.js convention was an **error-first callback**: the first parameter is an error (or `null`), and the second is the result.

The problem appears when one step depends on the previous one. Each step must be written **inside** the callback of the previous step, and the code drifts to the right. This shape is called **callback hell** or the **pyramid of doom**:

```ts
// src/module-5/callback-hell.ts
type Callback<T> = (error: Error | null, result?: T) => void;

function findUser(email: string, callback: Callback<number>): void {
  setTimeout(() => callback(null, 42), 10);
}

function findCart(userId: number, callback: Callback<string>): void {
  setTimeout(() => callback(null, `cart-of-${userId}`), 10);
}

function countItems(cartId: string, callback: Callback<number>): void {
  setTimeout(() => callback(null, 3), 10);
}

findUser("ana@example.com", (userError, userId) => {
  if (userError || userId === undefined) {
    console.log("Could not find the user");
    return;
  }
  findCart(userId, (cartError, cartId) => {
    if (cartError || cartId === undefined) {
      console.log("Could not find the cart");
      return;
    }
    countItems(cartId, (countError, count) => {
      if (countError || count === undefined) {
        console.log("Could not count the items");
        return;
      }
      console.log(`User ${userId} has ${count} items in ${cartId}`);
    });
  });
});
```

```bash
User 42 has 3 items in cart-of-42
```

Three steps already need three levels of nesting and three separate error checks. Real flows have ten steps.

**A promise** is an object that represents a value that is **not ready yet**. Instead of passing a callback **into** the function, the function **returns** a promise immediately, and you attach what should happen next. The type `Promise<T>` means "a promise that will eventually produce a value of type `T`": `Promise<number>` produces a number, `Promise<string>` a string.

> **Note:** The `<T>` syntax is called a **generic**: a type with a parameter, like a function has parameters. `Callback<T>` above is a generic type too. Module 6 explains generics in depth; for now, read `Promise<T>` as "a promise of a `T`".

The same flow with promises:

```ts
// src/module-5/promise-chain.ts
function findUser(email: string): Promise<number> {
  return new Promise<number>((resolve) => setTimeout(() => resolve(42), 10));
}

function findCart(userId: number): Promise<string> {
  return new Promise<string>((resolve) => setTimeout(() => resolve(`cart-of-${userId}`), 10));
}

function countItems(cartId: string): Promise<number> {
  return new Promise<number>((resolve) => setTimeout(() => resolve(3), 10));
}

findUser("ana@example.com")
  .then((userId: number) => findCart(userId))
  .then((cartId: string) => countItems(cartId))
  .then((count: number) => console.log(`The cart has ${count} items`))
  .catch((error: unknown) => console.log("One of the steps failed:", error));
```

```bash
The cart has 3 items
```

The chain is flat, and **one** `.catch` at the end handles an error from any step. Each `.then` returns a new promise, which is what makes chaining possible.

#### The States of a Promise

**Concept.** A promise is always in exactly one of three states:

| State | Meaning |
|---|---|
| `pending` | The work is still running; there is no result yet |
| `fulfilled` | The work finished successfully, with a **value** |
| `rejected` | The work failed, with a **reason** (normally an `Error`) |

A promise that is fulfilled or rejected is **settled**. Once settled, a promise never changes again: calling `resolve` or `reject` a second time does nothing.

You create a promise with `new Promise(executor)`. The **executor** is a function that runs immediately and receives two functions: `resolve(value)` to fulfill the promise, and `reject(reason)` to reject it.

```ts
// src/module-5/promise-states.ts
const pending: Promise<number> = new Promise<number>(() => {
  // Never calls resolve or reject: stays pending forever.
});
const fulfilled: Promise<number> = Promise.resolve(42);

console.log(pending);
console.log(fulfilled);

const settledOnce: Promise<string> = new Promise<string>((resolve, reject) => {
  resolve("first value");
  resolve("second value"); // Ignored: the promise is already settled.
  reject(new Error("too late")); // Ignored too.
});

settledOnce.then((value: string) => console.log(`Settled with: ${value}`));

const rejected: Promise<number> = Promise.reject(new Error("Element not found"));
rejected.catch((reason: unknown) => {
  if (reason instanceof Error) {
    console.log(`Rejected with: ${reason.message}`);
  }
});
```

```bash
Promise { <pending> }
Promise { 42 }
Settled with: first value
Rejected with: Element not found
```

**Under the hood.** A promise stores its state, its value or reason, and a list of **reactions**: the callbacks registered with `.then` and `.catch`. When the promise settles, the engine does not call those reactions immediately. It places each one in the **microtask queue** (Module 1), so they run as soon as the current synchronous code finishes. This is why `.then` callbacks always run after the code that follows them, even when the promise is already settled.

> **Note: unhandled rejections crash Node.js.** If a promise is rejected and nothing handles the rejection, Node.js prints the error and **terminates the process** with exit code 1. In a test runner, that can abort a whole worker. Every promise must end in an `await` inside a `try`/`catch`, or in a `.catch`.

> **Note:** TypeScript types the parameter of a `.catch` callback as `any`, not `unknown`. Writing `.catch((reason) => reason.message)` compiles without any check. Always annotate it explicitly, as these examples do: `.catch((reason: unknown) => ...)`.

#### `async` and `await`

**Concept.** `async` and `await` let you write promise-based code that **reads like synchronous code**, top to bottom.

- `async` before a function means: this function always returns a promise. If it returns `42`, the caller receives `Promise<number>`.
- `await` before a promise means: pause this function until the promise settles. If it is fulfilled, `await` gives you the value. If it is rejected, `await` **throws** the reason, so a normal `try`/`catch` handles it.

```ts
// src/module-5/async-await.ts
function delay(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function findUser(email: string): Promise<number> {
  await delay(10);
  if (!email.includes("@")) {
    throw new Error(`Invalid email: ${email}`);
  }
  return 42;
}

async function main(): Promise<void> {
  const userId: number = await findUser("ana@example.com");
  console.log(`Found user ${userId}`);

  try {
    await findUser("not-an-email");
  } catch (error) {
    if (error instanceof Error) {
      console.log(`Caught: ${error.message}`);
    }
  }
}

await main();
```

```bash
Found user 42
Caught: Invalid email: not-an-email
```

The last line uses **top-level `await`**: `await` directly in the module, outside any function. It works because the project is an ES module (`"type": "module"`, Module 0).

**Under the hood: how `await` desugars.** "Desugar" means rewriting convenient syntax ("syntactic sugar") into the simpler constructs it stands for. An `async` function is equivalent to a chain of `.then` calls: everything after each `await` becomes the callback of a `.then`.

```ts
// src/module-5/await-desugared.ts
function fetchName(id: number): Promise<string> {
  return new Promise<string>((resolve) => setTimeout(() => resolve(`user-${id}`), 10));
}

// Written with async/await.
async function greetAsync(id: number): Promise<string> {
  const name: string = await fetchName(id);
  const upper: string = name.toUpperCase();
  return `Hello, ${upper}`;
}

// What it means: the code after "await" becomes a .then callback.
function greetDesugared(id: number): Promise<string> {
  return fetchName(id).then((name: string) => {
    const upper: string = name.toUpperCase();
    return `Hello, ${upper}`;
  });
}

console.log(await greetAsync(1));
console.log(await greetDesugared(2));
```

```bash
Hello, USER-1
Hello, USER-2
```

The engine does not literally rewrite your code into `.then` calls. Internally, an `async` function works like a **generator** (section 5.3): a function that can pause and keep its local variables alive. When it reaches `await`, the engine suspends the function, saves its stack frame on the heap, and registers a reaction on the awaited promise. When that promise settles, the reaction (a microtask) resumes the function exactly where it stopped. You can build this mechanism yourself with a generator and a small "runner":

```ts
// src/module-5/await-as-generator.ts
function fetchName(id: number): Promise<string> {
  return new Promise<string>((resolve) => setTimeout(() => resolve(`user-${id}`), 10));
}

// The runner: it resumes the generator each time a yielded promise is fulfilled.
// (A complete runner would also pass rejections back with generator.throw.)
function run(generatorFunction: () => Generator<Promise<string>, string, string>): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const generator: Generator<Promise<string>, string, string> = generatorFunction();

    function step(input: string): void {
      const result: IteratorResult<Promise<string>, string> = generator.next(input);
      if (result.done) {
        resolve(result.value);
        return;
      }
      result.value.then(step, reject);
    }

    step("");
  });
}

// "yield" plays the role of "await".
const greeting: string = await run(function* () {
  const first: string = yield fetchName(1);
  const second: string = yield fetchName(2);
  return `${first} and ${second}`;
});

console.log(greeting);
```

```bash
user-1 and user-2
```

Before `async`/`await` became part of the language in 2017, libraries used exactly this technique.

#### Sequential Versus Parallel Waiting

`await` pauses the function, so two `await` lines in a row run **one after the other**. If the operations do not depend on each other, start them all first and wait for them together.

```ts
// src/module-5/sequential-vs-parallel.ts
function delay(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function loadWidget(name: string): Promise<string> {
  await delay(100); // Each widget takes about 100 ms to load.
  return name;
}

function roundTo100(ms: number): number {
  return Math.round(ms / 100) * 100;
}

let start: number = performance.now();
await loadWidget("header");
await loadWidget("cart");
await loadWidget("footer");
console.log(`Sequential: about ${roundTo100(performance.now() - start)} ms`);

start = performance.now();
// The three calls start immediately; Promise.all waits for all of them.
await Promise.all([loadWidget("header"), loadWidget("cart"), loadWidget("footer")]);
console.log(`Parallel:   about ${roundTo100(performance.now() - start)} ms`);
```

```bash
Sequential: about 300 ms
Parallel:   about 100 ms
```

(Times are rounded to the nearest 100 ms; the real values are a few milliseconds higher.)

> **SDET use case: `await` in Playwright.** Every Playwright test is an `async` function, and almost every Playwright method returns a promise: `page.goto()`, `locator.click()`, `expect(locator).toBeVisible()`. Each `await` makes the test wait for that step before the next one, which is what you want for steps in a user flow. But for **independent** work, such as creating five test users through the API before a test, waiting sequentially makes the setup five times slower than necessary. Knowing when to wait in sequence and when to wait in parallel directly controls how long your suite takes.

---

### 5.2 Concurrency and Orchestration Patterns

**Concurrency** means several operations are **in progress** at the same time. In Node.js, your JavaScript still runs on one thread (Module 1); the operations overlap because their **waiting** happens outside that thread. The `Promise` object provides four functions that combine several promises into one. They differ in **when** the combined promise settles and **with what**.

#### `Promise.all`: Everything, or Fail Fast

`Promise.all` fulfills when **every** promise is fulfilled, with an array of their values **in the same order as the input**, regardless of which one finished first. It rejects as soon as **any** promise rejects: this is called **fail fast**.

```ts
// src/module-5/promise-all.ts
function delay(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function fetchProduct(id: number, ms: number): Promise<string> {
  await delay(ms);
  return `product-${id}`;
}

async function failAfter(ms: number, message: string): Promise<string> {
  await delay(ms);
  throw new Error(message);
}

// Values come back in input order, even though product 3 finishes first.
const products: string[] = await Promise.all([
  fetchProduct(1, 60),
  fetchProduct(2, 40),
  fetchProduct(3, 20),
]);
console.log(products);

// Fail fast: the rejection at 20 ms ends the wait; the slow task is NOT cancelled.
const slowTask: Promise<string> = delay(80).then(() => {
  console.log("Slow task finished anyway, after Promise.all had already failed");
  return "slow";
});

try {
  await Promise.all([slowTask, failAfter(20, "Inventory service is down")]);
} catch (error) {
  if (error instanceof Error) {
    console.log(`Promise.all rejected: ${error.message}`);
  }
}

await slowTask;
```

```bash
[ 'product-1', 'product-2', 'product-3' ]
Promise.all rejected: Inventory service is down
Slow task finished anyway, after Promise.all had already failed
```

> **Note:** A promise represents a result, not a process you can stop. When `Promise.all` fails fast, the other operations **keep running**. Real cancellation uses an `AbortController`, which APIs such as `fetch` accept.

#### `Promise.allSettled`: Wait for Everything, Whatever Happens

`Promise.allSettled` never rejects. It waits for **every** promise to settle, and fulfills with an array of result objects in input order. Each object says how its promise ended:

- `{ status: "fulfilled", value }`
- `{ status: "rejected", reason }`

```ts
// src/module-5/promise-all-settled.ts
function delay(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function checkService(name: string, healthy: boolean): Promise<string> {
  await delay(10);
  if (!healthy) {
    throw new Error(`${name} did not respond`);
  }
  return `${name} OK`;
}

const results: PromiseSettledResult<string>[] = await Promise.allSettled([
  checkService("auth", true),
  checkService("payments", false),
  checkService("search", true),
  checkService("emails", false),
]);

for (const result of results) {
  if (result.status === "fulfilled") {
    console.log(`✔ ${result.value}`);
  } else {
    const reason: string = result.reason instanceof Error ? result.reason.message : String(result.reason);
    console.log(`✘ ${reason}`);
  }
}
```

```bash
✔ auth OK
✘ payments did not respond
✔ search OK
✘ emails did not respond
```

Checking `result.status` narrows the type: inside the `if`, TypeScript knows `value` exists; inside the `else`, it knows `reason` exists. Module 6 explains this mechanism, called a **discriminated union**.

> **SDET use case:** Use `allSettled` when the operations are **independent** and you need the full picture: pre-test health checks of several services, cleanup of several test accounts, or a batch of independent API checks. With `Promise.all`, the first failure hides every other failure, and you fix one problem per run instead of seeing them all at once.

#### `Promise.race` and `Promise.any`: The First One Wins

| Function | Settles when… | With… |
|---|---|---|
| `Promise.race` | The **first** promise settles, fulfilled **or** rejected | That promise's value or reason |
| `Promise.any` | The **first** promise **fulfills** | Its value; it rejects only if **all** reject, with an `AggregateError` |

`race` is the standard building block for **timeouts**: race the real operation against a timer that rejects.

```ts
// src/module-5/promise-race-timeout.ts
function delay(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function withTimeout<T>(operation: Promise<T>, ms: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout: Promise<never> = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms} ms`)), ms);
  });

  try {
    return await Promise.race([operation, timeout]);
  } finally {
    // Always stop the timer: a pending timer keeps the process alive and wastes resources.
    clearTimeout(timer);
  }
}

async function loadPage(ms: number): Promise<string> {
  await delay(ms);
  return "page loaded";
}

console.log(await withTimeout(loadPage(20), 100, "Fast page"));

try {
  await withTimeout(loadPage(200), 50, "Slow page");
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}
```

```bash
page loaded
Slow page timed out after 50 ms
```

New syntax in this example:

- `withTimeout<T>` is a **generic function**: it works for any type of operation, and returns a promise of the **same** type `T`.
- `Promise<never>`: the timeout promise never fulfills, it can only reject (Module 1 explained `never`).
- `ReturnType<typeof setTimeout>` means "whatever type `setTimeout` returns", which differs between Node.js and browsers. Module 7 explains how it works.
- `(_, reject)`: an underscore is the convention for a parameter you must declare but do not use.
- `finally` runs after the `try` block, whether it succeeded or threw. It is the right place for cleanup.

`any` is the building block for **fallbacks**: try several sources and take the first that works.

```ts
// src/module-5/promise-any-fallback.ts
function delay(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function download(mirror: string, ms: number, works: boolean): Promise<string> {
  await delay(ms);
  if (!works) {
    throw new Error(`${mirror} failed`);
  }
  return `report from ${mirror}`;
}

// The fastest mirror fails at 10 ms; any() ignores it and waits for the first success.
const report: string = await Promise.any([
  download("mirror-eu", 10, false),
  download("mirror-us", 30, true),
  download("mirror-asia", 50, true),
]);
console.log(report);

try {
  await Promise.any([download("mirror-eu", 10, false), download("mirror-us", 20, false)]);
} catch (error) {
  if (error instanceof AggregateError) {
    console.log(`${error.message}: ${error.errors.length} errors`);
  }
}
```

```bash
report from mirror-us
All promises were rejected: 2 errors
```

> **SDET use case:** Playwright already applies timeouts to its own actions and assertions. You build your own `withTimeout` around **your** asynchronous helpers: polling an email inbox for a verification message, waiting for a background job through an API, or any third-party call that might hang forever. Without a timeout, a hanging call blocks the test until the global test timeout, and the report only says "Test timeout exceeded" instead of naming the operation that hung.

#### Retries With Exponential Backoff

**Concept.** Some failures are **transient**: a service is restarting, a rate limit is reached, the network drops a packet. Retrying immediately usually fails again and adds load to a system that is already struggling. **Exponential backoff** waits longer before each retry: the delay doubles every time.

`delay = baseDelay × 2^(attempt − 1)` → with a base of 100 ms: 100 ms, 200 ms, 400 ms, 800 ms…

Production systems also add **jitter**, a small random amount added to each delay, so that hundreds of clients that failed at the same moment do not all retry at the same moment. The example below omits jitter, so its output is predictable.

```ts
// src/module-5/retry-backoff.ts
function delay(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

// A fake service that fails on its first two calls, then works.
let calls: number = 0;
async function flakyService(): Promise<string> {
  calls++;
  await delay(5);
  if (calls < 3) {
    throw new Error(`Service unavailable (call ${calls})`);
  }
  return "OK";
}

async function retryWithBackoff(maxAttempts: number, baseDelayMs: number): Promise<string> {
  for (let attempt: number = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await flakyService();
    } catch (error) {
      const message: string = error instanceof Error ? error.message : String(error);
      if (attempt === maxAttempts) {
        throw new Error(`Gave up after ${maxAttempts} attempts: ${message}`);
      }
      const waitMs: number = baseDelayMs * 2 ** (attempt - 1);
      console.log(`Attempt ${attempt} failed (${message}). Retrying in ${waitMs} ms`);
      await delay(waitMs);
    }
  }
  throw new Error("Unreachable");
}

console.log(`Result: ${await retryWithBackoff(5, 10)}`);
```

```bash
Attempt 1 failed (Service unavailable (call 1)). Retrying in 10 ms
Attempt 2 failed (Service unavailable (call 2)). Retrying in 20 ms
Result: OK
```

`2 ** 3` is the exponent operator: 2 to the power of 3, which is 8. The final `throw` after the loop is never reached, but TypeScript requires every path of a function that returns `Promise<string>` to return or throw.

> **SDET use case: retry the setup, not the assertion.** Retrying **test setup** that depends on unstable infrastructure, such as creating data through a slow API, makes a suite more robust. Retrying an **assertion** until it passes hides real bugs; Playwright's `expect` already retries web assertions for a limited time, and its test-level `retries` setting should be a temporary measure while you fix flaky tests, not a solution.

---

### 5.3 Iterators and Generators

#### The Iterable and Iterator Protocols

**Concept.** A `for...of` loop works with arrays, strings, `Map`, `Set`, and many other objects. It works because they all follow the same agreement, called the **iteration protocol**:

- An **iterable** is an object with a method stored under the special key `Symbol.iterator`. Calling that method returns an **iterator**.
- An **iterator** is an object with a `next()` method. Each call returns `{ value, done }`: the next value and `done: false`, or `done: true` when there are no more values.

`Symbol.iterator` is a built-in **symbol** (Module 1), used as a property name that cannot collide with any normal property.

```ts
// src/module-5/iterator-protocol.ts
const browsers: string[] = ["chromium", "firefox", "webkit"];

// What for...of does behind the scenes:
const iterator: Iterator<string> = browsers[Symbol.iterator]();
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());

// Any object can become iterable by implementing the protocol.
const retryDelays: Iterable<number> = {
  [Symbol.iterator](): Iterator<number> {
    let delay: number = 100;
    return {
      next(): IteratorResult<number> {
        if (delay > 800) {
          return { value: undefined, done: true };
        }
        const current: number = delay;
        delay *= 2;
        return { value: current, done: false };
      },
    };
  },
};

for (const delay of retryDelays) {
  console.log(`Wait ${delay} ms`);
}
console.log([...retryDelays]);
```

```bash
{ value: 'chromium', done: false }
{ value: 'firefox', done: false }
{ value: 'webkit', done: false }
{ value: undefined, done: true }
Wait 100 ms
Wait 200 ms
Wait 400 ms
Wait 800 ms
[ 100, 200, 400, 800 ]
```

`delay *= 2` is shorthand for `delay = delay * 2`. The spread operator `[...retryDelays]` also uses the iteration protocol, which is why it works on any iterable.

#### Generator Functions

Writing an iterator by hand means managing its state manually. A **generator function**, written `function*`, does it for you.

**Concept.** A generator function does not run when you call it. It returns a **generator object**, which is an iterator. Each call to `next()` runs the function until the next `yield`, which hands out a value and **pauses** the function, keeping all its local variables. The next `next()` resumes right after that `yield`.

```ts
// src/module-5/generator-basics.ts
function* retryDelays(baseMs: number, maxAttempts: number): Generator<number> {
  console.log("  (generator starts)");
  for (let attempt: number = 1; attempt <= maxAttempts; attempt++) {
    console.log(`  (computing delay ${attempt})`);
    yield baseMs * 2 ** (attempt - 1);
  }
  console.log("  (generator finishes)");
}

const delays: Generator<number> = retryDelays(100, 3);
console.log("Generator created; nothing has run yet");

for (const delay of delays) {
  console.log(`Consumer received ${delay}`);
}
```

```bash
Generator created; nothing has run yet
  (generator starts)
  (computing delay 1)
Consumer received 100
  (computing delay 2)
Consumer received 200
  (computing delay 3)
Consumer received 400
  (generator finishes)
```

The output alternates between the generator and the consumer: each value is computed only when it is requested. This is called **lazy evaluation**.

**Under the hood.** A normal function's stack frame is destroyed when it returns. A generator's frame is instead stored in the generator object on the **heap**, so it can be suspended and resumed. This is exactly the mechanism that `async` functions use to pause at each `await`.

Because values are computed on demand, a generator can even be **infinite**, as long as the consumer stops:

```ts
// src/module-5/infinite-generator.ts
function* uniqueEmails(domain: string): Generator<string> {
  let counter: number = 1;
  while (true) {
    yield `tester${counter}@${domain}`;
    counter++;
  }
}

const emails: Generator<string> = uniqueEmails("example.com");
console.log(emails.next().value);
console.log(emails.next().value);
console.log(emails.next().value);
```

```bash
tester1@example.com
tester2@example.com
tester3@example.com
```

#### Async Generators and `for await...of`

An **async generator**, written `async function*`, combines both ideas: it can `await` inside, and it `yield`s values one at a time. Its consumer uses **`for await...of`**, which awaits each value before running the loop body.

This is the natural tool for **paginated APIs**, which return results in pages: the generator fetches page after page, and the consumer simply sees a stream of items.

```ts
// src/module-5/async-generator-pagination.ts
type Page = { items: string[]; nextPage: number | null };

// A fake paginated API: 3 pages of test results.
const pages: Page[] = [
  { items: ["login ✔", "logout ✔"], nextPage: 2 },
  { items: ["search ✔", "filter ✘"], nextPage: 3 },
  { items: ["checkout ✔"], nextPage: null },
];

async function fetchPage(pageNumber: number): Promise<Page> {
  await new Promise<void>((resolve) => setTimeout(resolve, 10));
  console.log(`  (fetched page ${pageNumber})`);
  const page: Page | undefined = pages[pageNumber - 1];
  if (page === undefined) {
    throw new Error(`Page ${pageNumber} does not exist`);
  }
  return page;
}

async function* allResults(): AsyncGenerator<string> {
  let pageNumber: number | null = 1;
  try {
    while (pageNumber !== null) {
      const page: Page = await fetchPage(pageNumber);
      yield* page.items; // yield* hands out every item of an iterable, one by one.
      pageNumber = page.nextPage;
    }
  } finally {
    console.log("  (pagination closed)");
  }
}

console.log("Reading every result:");
for await (const result of allResults()) {
  console.log(result);
}

console.log("Stopping at the first failure:");
for await (const result of allResults()) {
  if (result.endsWith("✘")) {
    console.log(`First failure: ${result}`);
    break; // Stops the generator: page 3 is never fetched.
  }
}
```

```bash
Reading every result:
  (fetched page 1)
login ✔
logout ✔
  (fetched page 2)
search ✔
filter ✘
  (fetched page 3)
checkout ✔
  (pagination closed)
Stopping at the first failure:
  (fetched page 1)
  (fetched page 2)
First failure: filter ✘
  (pagination closed)
```

When the consumer uses `break`, the loop calls the generator's `return()` method, which jumps to the generator's `finally` block. That makes `finally` the right place to release resources, such as closing a connection.

> **SDET use case:** API tests often need to verify **every** record of a paginated endpoint ("no user has an empty email"), or find one specific record. An async generator hides the pagination logic in one place, fetches only the pages that are really needed, and lets each test read like a simple loop. The same pattern fits polling: a generator that yields the status of a background job every few seconds until it finishes.

---

### 5.4 Typed Error Handling

#### Why `catch (error)` Is `unknown`

**Concept.** In JavaScript, `throw` accepts **any** value, not only `Error` objects: `throw "timeout"`, `throw 404` and `throw { code: 1 }` are all legal. Promises can be rejected with any value too. Therefore, the value received by `catch` could be anything.

With `strict: true`, TypeScript enables the option `useUnknownInCatchVariables`, which types the `catch` variable as `unknown` (Module 1). You must prove what it is before using it:

```ts
// src/module-5/catch-unknown.ts
function riskyOperation(kind: number): void {
  if (kind === 1) throw new Error("A real Error object");
  if (kind === 2) throw "a plain string";
  throw 404;
}

for (const kind of [1, 2, 3]) {
  try {
    riskyOperation(kind);
  } catch (error) {
    // @ts-expect-error: TS18046, 'error' is of type 'unknown'
    const unsafe: string = error.message;

    if (error instanceof Error) {
      console.log(`Error object: ${error.message} (unsafe read: ${unsafe})`);
    } else {
      console.log(`Not an Error: ${typeof error} ${String(error)} (unsafe read: ${unsafe})`);
    }
  }
}
```

```bash
Error object: A real Error object (unsafe read: A real Error object)
Not an Error: string a plain string (unsafe read: undefined)
Not an Error: number 404 (unsafe read: undefined)
```

Without the `@ts-expect-error` line, `npx tsc` reports `error TS18046: 'error' is of type 'unknown'`. The `unsafe` column shows what would happen without that protection: for anything that is not an `Error`, `error.message` is silently `undefined`.

A small helper converts any thrown value into a real `Error`, so the rest of your code can rely on `message` and `stack`:

```ts
// src/module-5/to-error.ts
function toError(value: unknown): Error {
  if (value instanceof Error) {
    return value;
  }
  return new Error(`Non-Error value thrown: ${String(value)}`);
}

console.log(toError(new Error("timeout")).message);
console.log(toError("timeout").message);
console.log(toError(undefined).message);
```

```bash
timeout
Non-Error value thrown: timeout
Non-Error value thrown: undefined
```

#### A Hierarchy of Custom Errors

**Concept.** A generic `Error("Something failed")` tells you very little. A **custom error class** gives each kind of failure its own name and its own **context properties**: the selector that was not found, the endpoint that broke its contract, the value that was received. Code that catches the error can then decide what to do based on its class, and the test report shows exactly what happened.

A **class** is a template for creating objects; `extends Error` means "a special kind of `Error`" (Module 4 covers classes in depth).

```ts
// src/module-5/custom-errors.ts
// Base class for every error of our test framework.
class TestFrameworkError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    // new.target is the class actually being created, so each subclass gets its own name.
    this.name = new.target.name;
  }
}

class SelectorTimeoutError extends TestFrameworkError {
  readonly selector: string;
  readonly timeoutMs: number;

  constructor(selector: string, timeoutMs: number, options?: ErrorOptions) {
    super(`Selector "${selector}" not visible after ${timeoutMs} ms`, options);
    this.selector = selector;
    this.timeoutMs = timeoutMs;
  }
}

class ApiContractError extends TestFrameworkError {
  readonly endpoint: string;
  readonly field: string;
  readonly expected: string;
  readonly received: unknown;

  constructor(endpoint: string, field: string, expected: string, received: unknown) {
    super(`${endpoint}: field "${field}" should be ${expected}, received ${JSON.stringify(received)}`);
    this.endpoint = endpoint;
    this.field = field;
    this.expected = expected;
    this.received = received;
  }
}

function describeFailure(error: unknown): string {
  if (error instanceof SelectorTimeoutError) {
    return `UI problem at ${error.selector} (waited ${error.timeoutMs} ms)`;
  }
  if (error instanceof ApiContractError) {
    return `Contract broken by ${error.endpoint}, field ${error.field}`;
  }
  if (error instanceof Error) {
    return `Unexpected ${error.name}: ${error.message}`;
  }
  return `Unknown failure: ${String(error)}`;
}

const uiError: SelectorTimeoutError = new SelectorTimeoutError("#checkout", 5000);
const apiError: ApiContractError = new ApiContractError("GET /api/cart", "total", "a number", "59.99");

console.log(uiError.name, "|", uiError.message);
console.log(apiError.name, "|", apiError.message);
console.log(uiError instanceof SelectorTimeoutError, uiError instanceof TestFrameworkError, uiError instanceof Error);
console.log(describeFailure(uiError));
console.log(describeFailure(apiError));
console.log(describeFailure(new RangeError("Invalid array length")));
```

```bash
SelectorTimeoutError | Selector "#checkout" not visible after 5000 ms
ApiContractError | GET /api/cart: field "total" should be a number, received "59.99"
true true true
UI problem at #checkout (waited 5000 ms)
Contract broken by GET /api/cart, field total
Unexpected RangeError: Invalid array length
```

- `readonly` properties can be set in the constructor, but never changed afterwards.
- `super(...)` calls the constructor of the parent class.
- `instanceof` follows the **prototype chain** (Module 4): a `SelectorTimeoutError` is also a `TestFrameworkError` and an `Error`.

> **Note:** Old tutorials add `Object.setPrototypeOf(this, MyError.prototype)` inside every custom error. That workaround was needed when TypeScript compiled classes down to ES5. With `target: "ES2022"`, classes are native and `instanceof` works without it.

#### Wrapping Errors With `cause`

When a low-level error happens inside a higher-level operation, you want to report the high-level meaning **without losing** the original error. Since ES2022, every `Error` accepts an options object with a **`cause`**:

```ts
// src/module-5/error-cause.ts
async function readTestUsersFile(): Promise<string> {
  throw new Error("ENOENT: no such file or directory, open 'users.json'");
}

async function loadTestUsers(): Promise<string> {
  try {
    return await readTestUsersFile();
  } catch (error) {
    // The new error explains WHAT failed; the cause keeps WHY.
    throw new Error("Could not load the test users fixture", { cause: error });
  }
}

try {
  await loadTestUsers();
} catch (error) {
  if (error instanceof Error) {
    console.log(`Error: ${error.message}`);
    if (error.cause instanceof Error) {
      console.log(`Caused by: ${error.cause.message}`);
    }
  }
}
```

```bash
Error: Could not load the test users fixture
Caused by: ENOENT: no such file or directory, open 'users.json'
```

`cause` is typed as `unknown`, for the same reason as `catch` variables, so it is checked with `instanceof` too.

> **SDET use case:** A failure report that says `TypeError: Cannot read properties of undefined` forces someone to debug the test. A report that says `ApiContractError: GET /api/cart: field "total" should be a number, received "59.99"` tells them immediately which team must fix what. Custom errors with context, plus `cause` chains, turn test failures into precise bug reports.

#### The `Result<T, E>` Pattern

**Concept.** Exceptions are invisible in function signatures: `parseUser(json: string): User` does not tell you it can throw, so callers forget to handle it. The **`Result`** pattern makes failure part of the **return type**. A function returns either a success with a value, or a failure with an error, and TypeScript forces the caller to check which one it received.

In functional programming languages, the same idea is called **`Either`**: a value is either `Left` (by convention, the error) or `Right` (the success).

```ts
// src/module-5/result-pattern.ts
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

function ok<T>(value: T): { ok: true; value: T } {
  return { ok: true, value };
}

function err<E>(error: E): { ok: false; error: E } {
  return { ok: false, error };
}

function parseAge(text: string): Result<number, string> {
  const age: number = Number(text);
  if (text.trim() === "" || !Number.isInteger(age)) {
    return err(`"${text}" is not an integer`);
  }
  if (age < 0 || age > 150) {
    return err(`${age} is outside the range 0-150`);
  }
  return ok(age);
}

for (const input of ["31", "abc", "200", ""]) {
  const result: Result<number, string> = parseAge(input);
  if (result.ok) {
    // TypeScript knows: result.value exists here.
    console.log(`✔ age ${result.value}`);
  } else {
    // TypeScript knows: result.error exists here.
    console.log(`✘ ${result.error}`);
  }
}
```

```bash
✔ age 31
✘ "abc" is not an integer
✘ 200 is outside the range 0-150
✘ "" is not an integer
```

`Result<T, E>` is a generic type with **two** parameters: `T` for the success value and `E` for the error. The `|` makes it a union of two object shapes, and checking `result.ok` tells TypeScript which shape it is (Module 6 explains this narrowing in depth).

**Pipelines with `Result`.** A function such as `andThen` connects steps that each return a `Result`: if a step fails, the following steps are skipped, and the failure passes through to the end. This is the same short-circuit behavior as a `.then` chain, but without exceptions.

```ts
// src/module-5/result-pipeline.ts
type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

// Runs the next step only if the previous one succeeded.
function andThen<T, U, E>(result: Result<T, E>, next: (value: T) => Result<U, E>): Result<U, E> {
  return result.ok ? next(result.value) : result;
}

type User = { email: string; age: number };

function splitLine(line: string): Result<string[], string> {
  const parts: string[] = line.split(",").map((part: string) => part.trim());
  return parts.length === 2 ? ok(parts) : err(`expected 2 columns, got ${parts.length}`);
}

function buildUser(parts: string[]): Result<User, string> {
  const [email = "", ageText = ""] = parts;
  const age: number = Number(ageText);
  if (!email.includes("@")) return err(`invalid email "${email}"`);
  if (!Number.isInteger(age)) return err(`invalid age "${ageText}"`);
  return ok({ email, age });
}

function parseLine(line: string): Result<User, string> {
  return andThen(splitLine(line), buildUser);
}

for (const line of ["ana@example.com, 31", "luis@example.com", "bad-email, 40", "eva@example.com, x"]) {
  const result: Result<User, string> = parseLine(line);
  console.log(result.ok ? `✔ ${JSON.stringify(result.value)}` : `✘ ${result.error}`);
}
```

```bash
✔ {"email":"ana@example.com","age":31}
✘ expected 2 columns, got 1
✘ invalid email "bad-email"
✘ invalid age "x"
```

- `parts.map(...)` creates a new array by transforming each element (Module 3).
- `const [email = "", ageText = ""] = parts` is **array destructuring** with default values: it takes the first two elements, using `""` if one is missing.
- `Result<T, never>` describes a success that can never be a failure. Because `never` fits into any type, `ok(...)` can be returned wherever any `Result<T, E>` is expected.

**When to use each approach:**

| Situation | Use |
|---|---|
| A bug or an unexpected condition: the test cannot continue | **Throw** an `Error` (preferably a custom one) |
| An expected, recoverable outcome: invalid data in a file of 500 rows | **Return** a `Result`, and collect every failure |
| Code that must report several problems at once | `Result` (or `allSettled` for promises) |

> **SDET use case:** When a data-driven test reads a CSV of 500 test users, throwing at the first invalid row hides the other 20 invalid rows, and you fix one per run. Returning a `Result` per row lets the test report every invalid row, with its line number, in a single run. Playwright tests themselves still fail by throwing, so a common design is: use `Result` while processing data, and throw one clear custom error at the boundary of the test.

---

### Module 5 Exercises

Ten exercises. Each solution includes `assert` checks: a correct solution runs without errors and prints a confirmation message. Timing checks use generous margins, so they pass on any reasonable machine.

#### Exercise 1: Promisify a Callback API

A legacy helper reads configuration with an error-first callback. Write `readConfigAsync(name: string): Promise<Config>`, which wraps it in a promise: fulfill with the configuration, or reject with the error.

```ts
// src/module-5/exercise-1-legacy.ts
export type Config = { baseUrl: string; retries: number };

export function readConfig(name: string, callback: (error: Error | null, config?: Config) => void): void {
  setTimeout(() => {
    if (name === "staging") {
      callback(null, { baseUrl: "https://staging.example.com", retries: 2 });
    } else {
      callback(new Error(`Unknown environment: ${name}`));
    }
  }, 10);
}
```

**Expected results:**

| Call | Result |
|---|---|
| `await readConfigAsync("staging")` | `{ baseUrl: "https://staging.example.com", retries: 2 }` |
| `await readConfigAsync("production")` | Rejects with `Unknown environment: production` |

<details>
<summary>Solution</summary>

```ts
// src/module-5/exercise-1.ts
import assert from "node:assert/strict";
import { readConfig, type Config } from "./exercise-1-legacy.ts";

function readConfigAsync(name: string): Promise<Config> {
  return new Promise<Config>((resolve, reject) => {
    readConfig(name, (error, config) => {
      if (error !== null) {
        reject(error);
        return;
      }
      if (config === undefined) {
        reject(new Error("The callback returned neither an error nor a config"));
        return;
      }
      resolve(config);
    });
  });
}

assert.deepEqual(await readConfigAsync("staging"), {
  baseUrl: "https://staging.example.com",
  retries: 2,
});
await assert.rejects(readConfigAsync("production"), { message: "Unknown environment: production" });
console.log("readConfigAsync wraps the callback API correctly");
```

- `import { readConfig, type Config }` imports a function and a type; `type` marks an import that only exists for the type checker and is erased at runtime.
- `assert.rejects(promise, { message })` is the asynchronous version of `assert.throws`, and must be awaited.
- Node.js includes a generic helper for this, `util.promisify`, but writing the wrapper once teaches you exactly what it does.

</details>

#### Exercise 2: Trace `async` Code Through the Event Loop

Without running it, write down the order of the printed numbers. Then run it and compare.

```ts
// src/module-5/exercise-2.ts
async function step(label: string): Promise<void> {
  console.log(`${label}-start`);
  await null;
  console.log(`${label}-end`);
}

console.log("1");
setTimeout(() => console.log("timer"), 0);
void step("A");
void step("B");
Promise.resolve()
  .then(() => console.log("then-1"))
  .then(() => console.log("then-2"));
console.log("2");
```

**Expected result:** the 9 lines in the order they are printed.

<details>
<summary>Solution</summary>

```bash
1
A-start
B-start
2
A-end
B-end
then-1
then-2
timer
```

1. Synchronous code: `1`, then each `step` runs **synchronously up to its first `await`**: `A-start`, `B-start`. Then `2`.
2. Microtasks, in the order they were queued: the rest of `A` (`A-end`), the rest of `B` (`B-end`), and the first `.then` (`then-1`). `then-1` finishing queues the second `.then`, which runs in the same microtask round (`then-2`).
3. Only when the microtask queue is empty does the timer macrotask run.

`await null` works on any value: a non-promise value is wrapped in an already-fulfilled promise, so the function still pauses until the next microtask.

</details>

#### Exercise 3: Health Checks That Report Every Failure

Write `runHealthChecks(checks: { name: string; run: () => Promise<void> }[])`, which runs every check **in parallel** and returns `{ passed: string[]; failed: { name: string; reason: string }[] }`. Every check must run, even if others fail, and the names must keep the input order.

Use these fake checks:

| Name | Behavior |
|---|---|
| `"database"` | Succeeds after 30 ms |
| `"payments"` | Rejects after 10 ms with `Error("HTTP 503")` |
| `"search"` | Succeeds after 20 ms |
| `"emails"` | Rejects after 40 ms with the string `"connection reset"` (not an `Error`) |

**Expected results:**

| Field | Value |
|---|---|
| `passed` | `["database", "search"]` |
| `failed` | `[{ name: "payments", reason: "HTTP 503" }, { name: "emails", reason: "connection reset" }]` |
| Total time | Less than 100 ms (about 40 ms, because the checks run in parallel) |

<details>
<summary>Solution</summary>

```ts
// src/module-5/exercise-3.ts
import assert from "node:assert/strict";

type HealthCheck = { name: string; run: () => Promise<void> };
type HealthReport = { passed: string[]; failed: { name: string; reason: string }[] };

function delay(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function runHealthChecks(checks: HealthCheck[]): Promise<HealthReport> {
  const results: PromiseSettledResult<void>[] = await Promise.allSettled(
    checks.map((check: HealthCheck) => check.run()),
  );

  const report: HealthReport = { passed: [], failed: [] };
  results.forEach((result: PromiseSettledResult<void>, index: number) => {
    const name: string = checks[index]?.name ?? `check-${index}`;
    if (result.status === "fulfilled") {
      report.passed.push(name);
    } else {
      // The reason can be anything: normalize it to a string.
      const reason: string = result.reason instanceof Error ? result.reason.message : String(result.reason);
      report.failed.push({ name, reason });
    }
  });
  return report;
}

const checks: HealthCheck[] = [
  { name: "database", run: () => delay(30) },
  {
    name: "payments",
    run: async () => {
      await delay(10);
      throw new Error("HTTP 503");
    },
  },
  { name: "search", run: () => delay(20) },
  {
    name: "emails",
    run: () => delay(40).then(() => Promise.reject("connection reset")),
  },
];

const start: number = performance.now();
const report: HealthReport = await runHealthChecks(checks);
const elapsed: number = performance.now() - start;

assert.deepEqual(report.passed, ["database", "search"]);
assert.deepEqual(report.failed, [
  { name: "payments", reason: "HTTP 503" },
  { name: "emails", reason: "connection reset" },
]);
assert.ok(elapsed < 100, `Checks should run in parallel, took ${Math.round(elapsed)} ms`);
console.log("Every check ran and every failure was reported");
```

`allSettled` keeps input order, so `results[index]` always belongs to `checks[index]`. `checks.map(...)` starts every check immediately, which is what makes them run in parallel.

</details>

#### Exercise 4: A Reusable Typed Timeout

Write `withTimeout<T>(operation: () => Promise<T>, ms: number, label: string): Promise<T>` and a custom error class `OperationTimeoutError` with the properties `label` and `timeoutMs`.

1. If the operation finishes in time, return its value, with its original type.
2. If it takes longer than `ms`, reject with an `OperationTimeoutError` whose message is `"<label> timed out after <ms> ms"`.
3. If the operation rejects in time, pass its error through unchanged.
4. Always clear the timer.

**Expected results:**

| Operation | `ms` | Result |
|---|---|---|
| Resolves `"inbox ready"` after 10 ms | 100 | `"inbox ready"` |
| Resolves `42` after 10 ms | 100 | `42` (typed as `number`) |
| Resolves after 200 ms | 30 | `OperationTimeoutError`, message `"Email poll timed out after 30 ms"`, `timeoutMs` = 30 |
| Rejects with `Error("401 Unauthorized")` after 10 ms | 100 | The same `Error("401 Unauthorized")` |

<details>
<summary>Solution</summary>

```ts
// src/module-5/exercise-4.ts
import assert from "node:assert/strict";

class OperationTimeoutError extends Error {
  readonly label: string;
  readonly timeoutMs: number;

  constructor(label: string, timeoutMs: number) {
    super(`${label} timed out after ${timeoutMs} ms`);
    this.name = "OperationTimeoutError";
    this.label = label;
    this.timeoutMs = timeoutMs;
  }
}

function delay(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function withTimeout<T>(operation: () => Promise<T>, ms: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout: Promise<never> = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new OperationTimeoutError(label, ms)), ms);
  });

  try {
    return await Promise.race([operation(), timeout]);
  } finally {
    clearTimeout(timer);
  }
}

const text: string = await withTimeout(
  async () => {
    await delay(10);
    return "inbox ready";
  },
  100,
  "Inbox",
);
assert.equal(text, "inbox ready");

const count: number = await withTimeout(() => delay(10).then(() => 42), 100, "Counter");
assert.equal(count, 42);

await assert.rejects(
  withTimeout(() => delay(200), 30, "Email poll"),
  (error: unknown) => {
    assert.ok(error instanceof OperationTimeoutError);
    assert.equal(error.message, "Email poll timed out after 30 ms");
    assert.equal(error.timeoutMs, 30);
    return true;
  },
);

const authError: Error = new Error("401 Unauthorized");
await assert.rejects(
  withTimeout(() => delay(10).then(() => Promise.reject(authError)), 100, "Login"),
  (error: unknown) => error === authError,
);

console.log("withTimeout keeps types, times out and passes errors through");
```

- Receiving a **function** (`() => Promise<T>`) instead of a promise lets `withTimeout` decide when the operation starts.
- `assert.rejects` also accepts a validation function: it must return `true` for the error to be accepted. `assert.ok(condition)` fails if the condition is false, and it also narrows the type, so `error.timeoutMs` is allowed after it.
- The slow operation in the third case keeps running in the background for 200 ms after the timeout. The program waits for it before exiting, which is harmless here; in real code, pass an `AbortSignal` to operations that support cancellation.

</details>

#### Exercise 5: The First Mirror That Works

Write `downloadFromFirstAvailable(mirrors: Mirror[]): Promise<{ mirror: string; content: string }>` with `Promise.any`, where:

```ts
// src/module-5/exercise-5-types.ts
export type Mirror = { name: string; latencyMs: number; online: boolean };
```

A fake `download(mirror)` waits `latencyMs` and then returns `"build-artifact"` if `online`, or rejects with `Error("<name> offline")`. If **every** mirror fails, throw an `Error` with the message `"All mirrors failed: <name1> offline; <name2> offline"`, listing the reasons in input order.

**Expected results:**

| Mirrors | Result |
|---|---|
| `eu` (10 ms, offline), `us` (30 ms, online), `asia` (20 ms, online) | `{ mirror: "asia", content: "build-artifact" }` |
| `eu` (10 ms, offline), `us` (20 ms, offline) | Error: `"All mirrors failed: eu offline; us offline"` |

<details>
<summary>Solution</summary>

```ts
// src/module-5/exercise-5.ts
import assert from "node:assert/strict";
import type { Mirror } from "./exercise-5-types.ts";

async function download(mirror: Mirror): Promise<{ mirror: string; content: string }> {
  await new Promise<void>((resolve) => setTimeout(resolve, mirror.latencyMs));
  if (!mirror.online) {
    throw new Error(`${mirror.name} offline`);
  }
  return { mirror: mirror.name, content: "build-artifact" };
}

async function downloadFromFirstAvailable(mirrors: Mirror[]): Promise<{ mirror: string; content: string }> {
  try {
    return await Promise.any(mirrors.map((mirror: Mirror) => download(mirror)));
  } catch (error) {
    if (error instanceof AggregateError) {
      // errors keeps the input order, not the order of failure.
      const reasons: string = error.errors
        .map((reason: unknown) => (reason instanceof Error ? reason.message : String(reason)))
        .join("; ");
      throw new Error(`All mirrors failed: ${reasons}`, { cause: error });
    }
    throw error;
  }
}

assert.deepEqual(
  await downloadFromFirstAvailable([
    { name: "eu", latencyMs: 10, online: false },
    { name: "us", latencyMs: 30, online: true },
    { name: "asia", latencyMs: 20, online: true },
  ]),
  { mirror: "asia", content: "build-artifact" },
);

await assert.rejects(
  downloadFromFirstAvailable([
    { name: "eu", latencyMs: 10, online: false },
    { name: "us", latencyMs: 20, online: false },
  ]),
  { message: "All mirrors failed: eu offline; us offline" },
);
console.log("Promise.any picks the fastest working mirror");
```

`asia` wins because it is the fastest mirror that is **online**; `eu` is faster, but its rejection is ignored by `Promise.any`. `import type` imports only a type, and is removed completely at runtime.

</details>

#### Exercise 6: A Generic, Typed Retry Function

Write a reusable `retry<T>` function:

```ts
// src/module-5/exercise-6-types.ts
export type RetryOptions = {
  maxAttempts: number;
  baseDelayMs: number;
  // Decide whether an error is worth retrying. Default: retry every error.
  shouldRetry?: (error: unknown) => boolean;
  // Called before each wait, for logging.
  onRetry?: (attempt: number, delayMs: number, error: unknown) => void;
};
```

`retry<T>(operation: (attempt: number) => Promise<T>, options: RetryOptions): Promise<T>` must:

1. Call `operation` with the attempt number (1, 2, 3…), and return its value as soon as it succeeds.
2. Wait `baseDelayMs × 2^(attempt − 1)` between attempts.
3. Stop immediately, rethrowing the original error, if `shouldRetry` returns `false`.
4. After the last attempt, throw `Error("Failed after <n> attempts")` with the last error as its `cause`.

**Expected results:**

| Scenario | Result |
|---|---|
| Fails twice, then returns `"token-123"`; `maxAttempts` 5, `baseDelayMs` 10 | `"token-123"`; `onRetry` receives delays `[10, 20]` |
| Always fails with `Error("HTTP 500")`; `maxAttempts` 3 | Error `"Failed after 3 attempts"`, whose `cause` has message `"HTTP 500"`; 3 calls in total |
| Fails with `Error("HTTP 401")`; `shouldRetry` returns `false` for 401 | The original `"HTTP 401"` error after 1 call |

<details>
<summary>Solution</summary>

```ts
// src/module-5/exercise-6.ts
import assert from "node:assert/strict";
import type { RetryOptions } from "./exercise-6-types.ts";

function delay(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function retry<T>(operation: (attempt: number) => Promise<T>, options: RetryOptions): Promise<T> {
  const shouldRetry: (error: unknown) => boolean = options.shouldRetry ?? (() => true);
  let lastError: unknown;

  for (let attempt: number = 1; attempt <= options.maxAttempts; attempt++) {
    try {
      return await operation(attempt);
    } catch (error) {
      lastError = error;
      if (!shouldRetry(error)) {
        throw error; // Not retryable: fail immediately with the original error.
      }
      if (attempt < options.maxAttempts) {
        const delayMs: number = options.baseDelayMs * 2 ** (attempt - 1);
        options.onRetry?.(attempt, delayMs, error);
        await delay(delayMs);
      }
    }
  }
  throw new Error(`Failed after ${options.maxAttempts} attempts`, { cause: lastError });
}

// Scenario 1: fails twice, then succeeds.
const delays: number[] = [];
const token: string = await retry(
  async (attempt: number) => {
    if (attempt < 3) throw new Error("HTTP 503");
    return "token-123";
  },
  { maxAttempts: 5, baseDelayMs: 10, onRetry: (_attempt, delayMs) => delays.push(delayMs) },
);
assert.equal(token, "token-123");
assert.deepEqual(delays, [10, 20]);

// Scenario 2: always fails.
let calls: number = 0;
await assert.rejects(
  retry(
    async () => {
      calls++;
      throw new Error("HTTP 500");
    },
    { maxAttempts: 3, baseDelayMs: 5 },
  ),
  (error: unknown) => {
    assert.ok(error instanceof Error);
    assert.equal(error.message, "Failed after 3 attempts");
    assert.ok(error.cause instanceof Error);
    assert.equal(error.cause.message, "HTTP 500");
    return true;
  },
);
assert.equal(calls, 3);

// Scenario 3: a non-retryable error stops at once.
let authCalls: number = 0;
await assert.rejects(
  retry(
    async () => {
      authCalls++;
      throw new Error("HTTP 401");
    },
    {
      maxAttempts: 5,
      baseDelayMs: 5,
      shouldRetry: (error: unknown) => !(error instanceof Error && error.message.includes("401")),
    },
  ),
  { message: "HTTP 401" },
);
assert.equal(authCalls, 1);

console.log("retry<T> handles success, exhaustion and non-retryable errors");
```

- `options.onRetry?.(...)` calls the function only if it was provided.
- `lastError` is declared as `unknown`, because it stores whatever was thrown.
- `shouldRetry` matters in practice: retrying a `401 Unauthorized` or a `400 Bad Request` never helps, and only delays the failure report.

</details>

#### Exercise 7: A Concurrency-Limited Task Pool

Creating 100 test users with `Promise.all` sends 100 requests at the same instant, which can trip rate limits or overload a test environment. Write:

`runWithConcurrency<T, R>(items: T[], limit: number, worker: (item: T) => Promise<R>): Promise<R[]>`

1. Never runs more than `limit` workers at the same time.
2. Starts a new item as soon as a running one finishes.
3. Returns the results **in input order**.
4. If any worker fails, rejects with that error.

**Expected results**, for 10 items, `limit` 3, and a worker that waits a variable time and returns `item * 10`:

| Check | Expected |
|---|---|
| Results | `[0, 10, 20, 30, 40, 50, 60, 70, 80, 90]` |
| Maximum workers running at the same time | Exactly `3` |
| A worker that rejects for item 5 | `runWithConcurrency` rejects with that error |

<details>
<summary>Solution</summary>

```ts
// src/module-5/exercise-7.ts
import assert from "node:assert/strict";

async function runWithConcurrency<T, R>(
  items: T[],
  limit: number,
  worker: (item: T) => Promise<R>,
): Promise<R[]> {
  const results: R[] = new Array<R>(items.length);
  let nextIndex: number = 0;

  // Each "lane" takes the next unclaimed item until none are left.
  async function lane(): Promise<void> {
    while (nextIndex < items.length) {
      const index: number = nextIndex;
      nextIndex++; // Safe: JavaScript runs one piece of code at a time, so no two lanes take the same index.
      const item: T = items[index] as T;
      results[index] = await worker(item);
    }
  }

  const laneCount: number = Math.min(limit, items.length);
  await Promise.all(Array.from({ length: laneCount }, () => lane()));
  return results;
}

let active: number = 0;
let maxActive: number = 0;

async function createUser(id: number): Promise<number> {
  active++;
  maxActive = Math.max(maxActive, active);
  // Variable durations, so the lanes finish in a mixed order.
  await new Promise<void>((resolve) => setTimeout(resolve, 5 + (id % 4) * 5));
  active--;
  return id * 10;
}

const ids: number[] = Array.from({ length: 10 }, (_, index: number) => index);
const created: number[] = await runWithConcurrency(ids, 3, createUser);

assert.deepEqual(created, [0, 10, 20, 30, 40, 50, 60, 70, 80, 90]);
assert.equal(maxActive, 3);

await assert.rejects(
  runWithConcurrency(ids, 3, async (id: number) => {
    if (id === 5) throw new Error("User 5 rejected by the API");
    return id;
  }),
  { message: "User 5 rejected by the API" },
);
console.log("The pool respects the limit and keeps the input order");
```

- `items[index] as T` is a **type assertion**: it tells TypeScript "trust me, this is a `T`". It is safe here because `index` is always smaller than `items.length`. Use assertions rarely: they turn off checking.
- `Array.from({ length: n }, fn)` builds an array of `n` elements by calling `fn` for each position.
- Writing `results[index]` instead of `results.push(...)` is what keeps the input order, since workers finish in any order.

</details>

#### Exercise 8: A Test Matrix Generator

Cross-browser suites run every test on every combination of browser and environment. Write a generator function `testMatrix(browsers: string[], environments: string[]): Generator<string>` that yields `"<browser>@<environment>"` for every combination, browsers in the outer loop. Then write an object `smokeMatrix` that implements `Iterable<string>` with `[Symbol.iterator]`, reusing the generator, so that it can be used with `for...of` and spread more than once.

**Expected results**, with browsers `["chromium", "firefox"]` and environments `["staging", "production"]`:

| Check | Result |
|---|---|
| `[...testMatrix(...)]` | `["chromium@staging", "chromium@production", "firefox@staging", "firefox@production"]` |
| Number of combinations | `4` |
| `[...smokeMatrix]` spread twice | The same 4 values both times |
| A generator object spread twice | 4 values the first time, `[]` the second time |

<details>
<summary>Solution</summary>

```ts
// src/module-5/exercise-8.ts
import assert from "node:assert/strict";

function* testMatrix(browsers: string[], environments: string[]): Generator<string> {
  for (const browser of browsers) {
    for (const environment of environments) {
      yield `${browser}@${environment}`;
    }
  }
}

const browsers: string[] = ["chromium", "firefox"];
const environments: string[] = ["staging", "production"];

// An iterable creates a NEW generator every time someone iterates it.
const smokeMatrix: Iterable<string> = {
  [Symbol.iterator](): Iterator<string> {
    return testMatrix(browsers, environments);
  },
};

const expected: string[] = ["chromium@staging", "chromium@production", "firefox@staging", "firefox@production"];

assert.deepEqual([...testMatrix(browsers, environments)], expected);
assert.equal([...testMatrix(browsers, environments)].length, 4);
assert.deepEqual([...smokeMatrix], expected);
assert.deepEqual([...smokeMatrix], expected);

// A generator object is a one-time iterator: once finished, it stays finished.
const oneShot: Generator<string> = testMatrix(browsers, environments);
assert.equal([...oneShot].length, 4);
assert.deepEqual([...oneShot], []);

console.log("The matrix is complete and reusable");
```

The last two assertions show an important difference: a **generator object** can be consumed only once, while an **iterable** whose `[Symbol.iterator]` creates a fresh generator can be consumed any number of times.

</details>

#### Exercise 9: Paginated Search With an Async Generator

A fake API returns users in pages of 3, with a total of 8 users. Write:

1. `async function* allUsers(pageSize: number): AsyncGenerator<User>`, which requests page after page and yields each user.
2. `findFirstInactive(): Promise<User | undefined>`, which uses `for await...of` and stops as soon as it finds a user with `active: false`.

Count the requests the fake API receives. A correct, lazy solution must not request pages it does not need.

```ts
// src/module-5/exercise-9-api.ts
export type User = { id: number; active: boolean };

const users: User[] = Array.from({ length: 8 }, (_, index: number) => ({
  id: index + 1,
  active: index + 1 !== 5, // Only user 5 is inactive.
}));

export let requestCount: number = 0;

export async function fetchUsers(page: number, pageSize: number): Promise<{ users: User[]; hasMore: boolean }> {
  requestCount++;
  await new Promise<void>((resolve) => setTimeout(resolve, 5));
  const start: number = (page - 1) * pageSize;
  return { users: users.slice(start, start + pageSize), hasMore: start + pageSize < users.length };
}

export function resetRequestCount(): void {
  requestCount = 0;
}
```

**Expected results:**

| Check | Result |
|---|---|
| Collecting every user from `allUsers(3)` | 8 users, IDs `1` to `8`; 3 requests |
| `findFirstInactive()` with page size 3 | `{ id: 5, active: false }`; only 2 requests (user 5 is on page 2) |

<details>
<summary>Solution</summary>

```ts
// src/module-5/exercise-9.ts
import assert from "node:assert/strict";
import { fetchUsers, requestCount, resetRequestCount, type User } from "./exercise-9-api.ts";

async function* allUsers(pageSize: number): AsyncGenerator<User> {
  let page: number = 1;
  let hasMore: boolean = true;
  while (hasMore) {
    const response: { users: User[]; hasMore: boolean } = await fetchUsers(page, pageSize);
    yield* response.users;
    hasMore = response.hasMore;
    page++;
  }
}

async function findFirstInactive(): Promise<User | undefined> {
  for await (const user of allUsers(3)) {
    if (!user.active) {
      return user; // Returning also stops the generator: no more pages are requested.
    }
  }
  return undefined;
}

const everyone: User[] = [];
for await (const user of allUsers(3)) {
  everyone.push(user);
}
assert.deepEqual(
  everyone.map((user: User) => user.id),
  [1, 2, 3, 4, 5, 6, 7, 8],
);
assert.equal(requestCount, 3);

resetRequestCount();
assert.deepEqual(await findFirstInactive(), { id: 5, active: false });
assert.equal(requestCount, 2);

console.log("Pagination is lazy: only the needed pages were requested");
```

`requestCount` is imported, yet it reflects every change made inside the API module. ES module imports are **live bindings**: they point to the exported variable itself, not to a copy of its value. That is why the API module needs `resetRequestCount()`: the importing module cannot assign to an imported variable.

</details>

#### Exercise 10: Validate an API Response Batch With `Result` and Custom Errors

A test receives a batch of order objects from an API, as `unknown` values. Write:

1. A custom error class `ApiContractError` with the properties `index` (position in the batch), `field`, and `received`.
2. `validateOrder(value: unknown, index: number): Result<Order, ApiContractError>`, where `Order` is `{ id: string; total: number; status: "paid" | "pending" }`. Check the fields in this order: the value is an object, `id` is a non-empty string, `total` is a finite number of at least 0, `status` is `"paid"` or `"pending"`. Return the **first** problem found.
3. `validateBatch(values: unknown[])`, which returns `{ valid: Order[]; errors: ApiContractError[] }` without throwing.
4. Finally, if there are errors, throw **one** `Error` whose message lists every problem on its own line, as a test would at its boundary.

**Expected results** for this batch:

```ts
// src/module-5/exercise-10-data.ts
export const batch: unknown[] = [
  { id: "A-1", total: 59.99, status: "paid" },
  { id: "", total: 10, status: "paid" },
  { id: "A-3", total: "15.50", status: "pending" },
  null,
  { id: "A-5", total: 0, status: "pending" },
  { id: "A-6", total: 20, status: "shipped" },
];
```

| Check | Result |
|---|---|
| Valid order IDs | `["A-1", "A-5"]` |
| Error messages | `[1] id: expected a non-empty string, received ""`<br>`[2] total: expected a number >= 0, received "15.50"`<br>`[3] (root): expected an object, received null`<br>`[5] status: expected "paid" or "pending", received "shipped"` |
| Final error message | `4 of 6 orders broke the contract:` followed by the four messages, one per line |

<details>
<summary>Solution</summary>

```ts
// src/module-5/exercise-10.ts
import assert from "node:assert/strict";
import { batch } from "./exercise-10-data.ts";

type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };
type Order = { id: string; total: number; status: "paid" | "pending" };

class ApiContractError extends Error {
  readonly index: number;
  readonly field: string;
  readonly received: unknown;

  constructor(index: number, field: string, expected: string, received: unknown) {
    super(`[${index}] ${field}: expected ${expected}, received ${JSON.stringify(received)}`);
    this.name = "ApiContractError";
    this.index = index;
    this.field = field;
    this.received = received;
  }
}

function fail(index: number, field: string, expected: string, received: unknown): Result<never, ApiContractError> {
  return { ok: false, error: new ApiContractError(index, field, expected, received) };
}

function validateOrder(value: unknown, index: number): Result<Order, ApiContractError> {
  if (typeof value !== "object" || value === null) {
    return fail(index, "(root)", "an object", value);
  }
  const id: unknown = "id" in value ? value.id : undefined;
  if (typeof id !== "string" || id.length === 0) {
    return fail(index, "id", "a non-empty string", id);
  }
  const total: unknown = "total" in value ? value.total : undefined;
  if (typeof total !== "number" || !Number.isFinite(total) || total < 0) {
    return fail(index, "total", "a number >= 0", total);
  }
  const status: unknown = "status" in value ? value.status : undefined;
  if (status !== "paid" && status !== "pending") {
    return fail(index, "status", '"paid" or "pending"', status);
  }
  return { ok: true, value: { id, total, status } };
}

function validateBatch(values: unknown[]): { valid: Order[]; errors: ApiContractError[] } {
  const valid: Order[] = [];
  const errors: ApiContractError[] = [];
  values.forEach((value: unknown, index: number) => {
    const result: Result<Order, ApiContractError> = validateOrder(value, index);
    if (result.ok) {
      valid.push(result.value);
    } else {
      errors.push(result.error);
    }
  });
  return { valid, errors };
}

const { valid, errors } = validateBatch(batch);

assert.deepEqual(
  valid.map((order: Order) => order.id),
  ["A-1", "A-5"],
);
assert.deepEqual(
  errors.map((error: ApiContractError) => error.message),
  [
    '[1] id: expected a non-empty string, received ""',
    '[2] total: expected a number >= 0, received "15.50"',
    "[3] (root): expected an object, received null",
    '[5] status: expected "paid" or "pending", received "shipped"',
  ],
);

// At the boundary of the test: one clear failure that lists everything.
assert.throws(
  () => {
    if (errors.length > 0) {
      const lines: string = errors.map((error: ApiContractError) => error.message).join("\n");
      throw new Error(`${errors.length} of ${batch.length} orders broke the contract:\n${lines}`);
    }
  },
  {
    message: [
      "4 of 6 orders broke the contract:",
      '[1] id: expected a non-empty string, received ""',
      '[2] total: expected a number >= 0, received "15.50"',
      "[3] (root): expected an object, received null",
      '[5] status: expected "paid" or "pending", received "shipped"',
    ].join("\n"),
  },
);
console.log("Every contract violation was collected and reported at once");
```

- `JSON.stringify` makes the received value unambiguous in the message: `"15.50"` (a string, with quotes) is clearly different from `15.5` (a number).
- `const { valid, errors } = validateBatch(batch)` is **object destructuring**: it extracts both properties into variables at once.
- After `status !== "paid" && status !== "pending"` returns early, TypeScript narrows `status` to `"paid" | "pending"`, so the final object matches `Order` without any assertion.

This is the full pattern of the module in one place: `unknown` input, narrowing, a custom error with context, `Result` to collect every failure, and one precise exception at the boundary of the test.

</details>

---

## Module 6: The Intermediate Type System

In the previous modules, types described single values: a `string`, a `number`, an object with fixed properties. Real test code works with values that can take **several shapes**: an API response that is either a success or an error, a selector that is either a CSS string or a test ID, a page state that is loading, loaded or failed. This module teaches the tools TypeScript gives you to model those shapes precisely, to prove at each line which shape you have, and to write code that works for many types at once without losing safety.

> **How to run this module's examples:** Create a `src/module-6/` folder in your `ts-sdet-lab` project and run each file with `npx tsx src/module-6/<file>.ts`.

### 6.1 Unions and Intersections: Set Algebra Applied to Types

#### A Type Is a Set of Values

**Concept.** The most useful mental model of TypeScript is this: **a type is a set of possible values**.

| Type | The set it describes |
|---|---|
| `"passed"` | A set with exactly one value: the text `"passed"` |
| `boolean` | A set with two values: `true` and `false` |
| `string` | The infinite set of every possible text |
| `unknown` | The set of **every** value: the universal set |
| `never` | The **empty** set: no value belongs to it |

With this model, every type operation becomes a set operation, the same ones you learned in school with Venn diagrams:

| Operator | Set operation | A value belongs to the result if… |
|---|---|---|
| `A \| B` (union) | Union: A ∪ B | It belongs to A **or** to B |
| `A & B` (intersection) | Intersection: A ∩ B | It belongs to A **and** to B |

**Assignability is the subset relation.** "Can I assign a value of type `X` to a variable of type `Y`?" means "is the set `X` contained in the set `Y`?". `"passed"` is assignable to `string` because the one-value set `{"passed"}` is inside the set of all strings. `string` is not assignable to `"passed"`, because most strings are not `"passed"`.

#### Unions of Primitives

```ts
// src/module-6/union-primitives.ts
type TestStatus = "passed" | "failed" | "skipped";
type Timeout = number | "none";

function formatTimeout(timeout: Timeout): string {
  // A union means "either one", so the code must handle both possibilities.
  if (timeout === "none") {
    return "no timeout";
  }
  return `${timeout} ms`;
}

const status: TestStatus = "passed";
console.log(status);
console.log(formatTimeout(5000));
console.log(formatTimeout("none"));

// @ts-expect-error: TS2322, "pending" is not in the set "passed" | "failed" | "skipped"
const invalidStatus: TestStatus = "pending";
```

```bash
passed
5000 ms
no timeout
```

Without the `@ts-expect-error` line, `npx tsc` reports:

```bash
error TS2322: Type '"pending"' is not assignable to type 'TestStatus'.
```

#### Why `string & number` Is `never`

An intersection keeps only the values that belong to **both** sets. No value is a string and a number at the same time, so the intersection is the empty set: `never`.

```ts
// src/module-6/impossible-intersection.ts
type Impossible = string & number;

// @ts-expect-error: TS2322, no value can be a string and a number at once
const value: Impossible = "a";

console.log("The line above never compiles: Impossible is never.");
```

```bash
The line above never compiles: Impossible is never.
```

Without the `@ts-expect-error` line, `npx tsc` reports:

```bash
error TS2322: Type '"a"' is not assignable to type 'never'.
```

#### Unions and Intersections of Object Types

With object types, the set model produces a result that surprises beginners at first:

- A **union** of object types gives you **fewer** guaranteed properties: only the ones that exist in **every** member.
- An **intersection** of object types gives you **more** properties: all of them combined.

**Under the hood.** Think about which values are in each set. A value of type `Button | Link` might be a `Button` or might be a `Link`. The checker can only allow what is safe for **both** possibilities, so it allows only the common properties. A value of type `Entity & Timestamps` must satisfy both descriptions at once, so it must have every property of both.

```ts
// src/module-6/object-union-intersection.ts
type Button = { kind: "button"; label: string; disabled: boolean };
type Link = { kind: "link"; label: string; href: string };

function describeElement(element: Button | Link): string {
  // "label" and "kind" exist in both members: always safe.
  const base: string = `${element.kind}: ${element.label}`;

  // @ts-expect-error: TS2339, "href" exists only in Link, not in Button
  const unsafe = element.href;

  return base;
}

type Entity = { id: string };
type Timestamps = { createdAt: string; updatedAt: string };

// The intersection requires every property of both types.
type StoredUser = Entity & Timestamps & { email: string };

const user: StoredUser = {
  id: "u-1",
  email: "ana@example.com",
  createdAt: "2026-11-20T10:00:00Z",
  updatedAt: "2026-11-27T09:30:00Z",
};

console.log(describeElement({ kind: "button", label: "Save", disabled: false }));
console.log(describeElement({ kind: "link", label: "Help", href: "/help" }));
console.log(`${user.id} ${user.email} ${user.updatedAt}`);
```

```bash
button: Save
link: Help
u-1 ana@example.com 2026-11-27T09:30:00Z
```

Without the `@ts-expect-error` line, `npx tsc` reports:

```bash
error TS2339: Property 'href' does not exist on type 'Button | Link'.
  Property 'href' does not exist on type 'Button'.
```

> **Note:** If two intersected object types declare the **same** property with incompatible types, such as `{ a: string } & { a: number }`, that property becomes `string & number`, which is `never`. The type still exists, but no real object can satisfy it.

> **SDET use case:** Unions model the variety of real data: a locator that can be a CSS string or a test ID object, a configuration value that is a number or `"none"`, an API field that is a string or `null`. Intersections compose reusable pieces: a `TestUser` built as `Credentials & Profile & { role: Role }`. Both keep test helpers honest: a helper that receives a union is **forced** to handle every possibility.

---

### 6.2 Type Narrowing Strategies

**Concept.** When a value has a union type, you must find out which member it really is before using member-specific features. **Narrowing** is the process of refining a wide type into a more specific one, inside a block of code, by using a runtime check that TypeScript understands. Module 1 introduced it with `unknown`; this section covers every strategy systematically.

**Under the hood.** The checker performs **control-flow analysis**: it follows every `if`, `else`, `return`, `throw` and `switch`, and computes the possible type of each variable **at each point** of the code. A check like `typeof value === "string"` splits the flow in two: inside the `if`, the type is the string member; after the block (if the block returned), the type is everything else.

#### `typeof`: For Primitives

```ts
// src/module-6/narrow-typeof.ts
function formatCell(value: string | number | boolean | null): string {
  if (value === null) {
    return "—"; // Equality narrowing: here value is null.
  }
  if (typeof value === "number") {
    return value.toFixed(2); // Here value is number.
  }
  if (typeof value === "boolean") {
    return value ? "Yes" : "No"; // Here value is boolean.
  }
  return value.trim(); // Only string is left.
}

console.log(formatCell(19.5));
console.log(formatCell(true));
console.log(formatCell("  Shipped "));
console.log(formatCell(null));
```

```bash
19.50
Yes
Shipped
—
```

The last line needs no check: after `null`, `number` and `boolean` were handled and returned, the checker knows only `string` remains.

#### `instanceof`: For Class Instances

`instanceof` checks whether an object was created by a class (or a class that extends it). It is the standard way to narrow errors:

```ts
// src/module-6/narrow-instanceof.ts
class TimeoutError extends Error {
  readonly timeoutMs: number;

  constructor(message: string, timeoutMs: number) {
    super(message);
    this.name = "TimeoutError";
    this.timeoutMs = timeoutMs;
  }
}

class ElementNotFoundError extends Error {
  readonly selector: string;

  constructor(selector: string) {
    super(`No element matches ${selector}`);
    this.name = "ElementNotFoundError";
    this.selector = selector;
  }
}

function explainFailure(error: unknown): string {
  if (error instanceof TimeoutError) {
    return `Timed out after ${error.timeoutMs} ms`; // error is TimeoutError here.
  }
  if (error instanceof ElementNotFoundError) {
    return `Missing element: ${error.selector}`;
  }
  if (error instanceof Error) {
    return `Unexpected error: ${error.message}`;
  }
  return `Something that is not an Error was thrown: ${String(error)}`;
}

console.log(explainFailure(new TimeoutError("Page did not load", 30_000)));
console.log(explainFailure(new ElementNotFoundError("#checkout")));
console.log(explainFailure(new Error("disk full")));
console.log(explainFailure("a plain string"));
```

```bash
Timed out after 30000 ms
Missing element: #checkout
Unexpected error: disk full
Something that is not an Error was thrown: a plain string
```

The order of the checks matters: `TimeoutError` is also an `Error`, so the specific classes must be checked **before** the general `Error`.

#### The `in` Operator: For Object Shapes

When the members of a union are plain objects without a common tag, `"property" in value` narrows to the members that declare that property:

```ts
// src/module-6/narrow-in.ts
type CssLocator = { css: string };
type RoleLocator = { role: string; name: string };
type TextLocator = { text: string; exact: boolean };

type Locator = CssLocator | RoleLocator | TextLocator;

function describeLocator(locator: Locator): string {
  if ("css" in locator) {
    return `CSS ${locator.css}`;
  }
  if ("role" in locator) {
    return `role=${locator.role} name="${locator.name}"`;
  }
  return `text "${locator.text}"${locator.exact ? " (exact)" : ""}`;
}

console.log(describeLocator({ css: "#login" }));
console.log(describeLocator({ role: "button", name: "Sign in" }));
console.log(describeLocator({ text: "Welcome back", exact: true }));
```

```bash
CSS #login
role=button name="Sign in"
text "Welcome back" (exact)
```

#### Summary of Narrowing Strategies

| Strategy | Example | Best for |
|---|---|---|
| Equality | `value === null`, `status === "failed"` | `null`, `undefined`, literal types |
| `typeof` | `typeof value === "string"` | Primitives |
| `instanceof` | `error instanceof TimeoutError` | Class instances, especially errors |
| `in` | `"role" in locator` | Unions of object shapes |
| Truthiness | `if (value)` | Removing `null` and `undefined`, but careful: it also removes `0` and `""` (Module 1) |
| Discriminant property | `switch (state.status)` | Discriminated unions (section 6.3) |
| Type predicate | `if (isUser(value))` | Your own reusable checks (section 6.4) |
| Assertion function | `assertIsUser(value)` | Checks that throw on failure (section 6.5) |

---

### 6.3 Discriminated Unions

#### What They Are

**Concept.** A **discriminated union** (also called a **tagged union**) is a union of object types that all share one property, the **discriminant** or **tag**, whose type is a different **literal** in each member. Checking the tag tells you exactly which member you have, like the label on a box tells you what is inside before you open it.

```ts
// src/module-6/request-state.ts
// T is a type parameter: "the type of the data". Section 6.6 explains generics in depth.
type LoadingState = { status: "loading" };
type SuccessState<T> = { status: "success"; data: T; receivedAt: string };
type ErrorState = { status: "error"; message: string; httpStatus: number };

type RequestState<T> = LoadingState | SuccessState<T> | ErrorState;

type Product = { name: string; price: number };

function assertNever(value: never): never {
  throw new Error(`Unhandled state: ${JSON.stringify(value)}`);
}

function renderProducts(state: RequestState<Product[]>): string {
  switch (state.status) {
    case "loading":
      return "Loading products...";
    case "success":
      // Here TypeScript knows state is SuccessState<Product[]>: data exists.
      return `${state.data.length} products (received ${state.receivedAt})`;
    case "error":
      // Here state is ErrorState: message and httpStatus exist.
      return `Error ${state.httpStatus}: ${state.message}`;
    default:
      return assertNever(state);
  }
}

console.log(renderProducts({ status: "loading" }));
console.log(
  renderProducts({
    status: "success",
    data: [
      { name: "Keyboard", price: 49.99 },
      { name: "Mouse", price: 19.99 },
    ],
    receivedAt: "10:42:07",
  }),
);
console.log(renderProducts({ status: "error", message: "Service unavailable", httpStatus: 503 }));
```

```bash
Loading products...
2 products (received 10:42:07)
Error 503: Service unavailable
```

**Under the hood.** When the checker sees `state.status === "success"` (or a `case "success":`), it **filters** the union: it keeps only the members whose `status` type can be `"success"`. Only `SuccessState<T>` qualifies, so `state` becomes `SuccessState<T>` in that branch. Before any check, accessing a member-specific property is an error:

```ts
// src/module-6/discriminant-required.ts
type LoadingState = { status: "loading" };
type SuccessState = { status: "success"; data: number };
type ErrorState = { status: "error"; message: string };
type State = LoadingState | SuccessState | ErrorState;

function readData(state: State): number {
  // @ts-expect-error: TS2339, data exists only on SuccessState
  const unchecked = state.data;

  if (state.status === "success") {
    return state.data; // Safe: narrowed by the discriminant.
  }
  return -1;
}

console.log(readData({ status: "success", data: 42 }));
console.log(readData({ status: "loading" }));
```

```bash
42
-1
```

Without the `@ts-expect-error` line, `npx tsc` reports:

```bash
error TS2339: Property 'data' does not exist on type 'State'.
  Property 'data' does not exist on type 'ErrorState'.
```

#### Making Impossible States Impossible

Compare the discriminated union with the "bag of optional properties" that many codebases use:

```ts
// src/module-6/impossible-states.ts
// A bag of optional properties: every combination is allowed, including nonsense.
type LooseState = {
  isLoading: boolean;
  data?: string[];
  error?: string;
};

// Compiles, but it is loading, successful AND failed at the same time.
const nonsense: LooseState = { isLoading: true, data: ["a"], error: "timeout" };

// A discriminated union: only real states can be written.
type StrictState =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; error: string };

const valid: StrictState = { status: "success", data: ["a"] };

// @ts-expect-error: TS2353, a success state cannot carry an error
const rejected: StrictState = { status: "success", data: ["a"], error: "timeout" };

console.log(nonsense.isLoading, valid.status);
```

```bash
true success
```

Without the `@ts-expect-error` line, `npx tsc` reports:

```bash
error TS2353: Object literal may only specify known properties, and 'error' does not exist in type '{ status: "success"; data: string[]; }'.
```

> **SDET use case:** Test frameworks are full of states: a test result is passed, failed or skipped; an API call succeeded or failed; a page is loading or ready. When test helpers return discriminated unions, the compiler forces every caller to handle every outcome, and with `assertNever` (Module 1), adding a new outcome turns every place that ignores it into a compile error. It also documents the API: reading the type tells you every possible result.

---

### 6.4 Custom Type Predicates

#### What They Are

**Concept.** A **type predicate** is a function that returns a `boolean` and also tells the compiler what that boolean means. Its return type is written `value is SomeType`: "if this function returns `true`, then `value` is a `SomeType`". It turns a group of checks into a reusable, named type guard.

```ts
// src/module-6/type-predicate.ts
type User = { id: string; email: string };

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "email" in value &&
    typeof value.email === "string"
  );
}

const fromApi: unknown = JSON.parse('{"id": "u-7", "email": "luis@example.com"}');

if (isUser(fromApi)) {
  // Narrowed: fromApi is User inside this block.
  console.log(`Valid user ${fromApi.id} <${fromApi.email}>`);
}

// Predicates also narrow arrays when used with filter.
const mixed: unknown[] = [
  { id: "u-1", email: "a@example.com" },
  { id: 2, email: "b@example.com" },
  null,
  { id: "u-3", email: "c@example.com" },
];
const users: User[] = mixed.filter(isUser);
console.log(`${users.length} valid users: ${users.map((user: User): string => user.id).join(", ")}`);
```

```bash
Valid user u-7 <luis@example.com>
2 valid users: u-1, u-3
```

`mixed.filter(isUser)` returns `User[]`, not `unknown[]`: `filter` understands predicates. Since TypeScript 5.5, the compiler even **infers** a predicate from simple arrow functions, so `values.filter((v) => v !== null)` returns an array without `null`.

#### The Compiler Trusts You

**Under the hood.** TypeScript does **not** verify that the body of a predicate matches its declared promise. A predicate is a contract you write; if the body is wrong, the compiler narrows anyway, and the error appears at runtime:

```ts
// src/module-6/lying-predicate.ts
type User = { id: string; email: string };

// Wrong body: it only checks that the value is an object.
function isUserLoose(value: unknown): value is User {
  return typeof value === "object" && value !== null;
}

const data: unknown = { id: "u-1" }; // No email.

if (isUserLoose(data)) {
  try {
    console.log(data.email.toUpperCase());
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

#### Why the Parameter Must Be `unknown`, Not `any`

You will find predicates written like `function isSuccess(res: any): res is ApiResponse`. With `any`, the compiler checks **nothing** inside the predicate, so the predicate itself can crash on exactly the bad data it was supposed to reject:

```ts
// src/module-6/predicate-any-vs-unknown.ts
type SuccessResponse = { status: "success"; data: string };

// With any: compiles, but crashes when the response is null.
function isSuccessAny(res: any): res is SuccessResponse {
  return res.status === "success";
}

// With unknown: the compiler forces every check before each access.
function isSuccess(res: unknown): res is SuccessResponse {
  return (
    typeof res === "object" &&
    res !== null &&
    "status" in res &&
    res.status === "success" &&
    "data" in res &&
    typeof res.data === "string"
  );
}

const badResponse: unknown = null;

try {
  console.log(isSuccessAny(badResponse));
} catch (error) {
  if (error instanceof Error) {
    console.log(`any version: ${error.message}`);
  }
}
console.log(`unknown version: ${isSuccess(badResponse)}`);
console.log(`unknown version, valid data: ${isSuccess({ status: "success", data: "ok" })}`);
```

```bash
any version: Cannot read properties of null (reading 'status')
unknown version: false
unknown version, valid data: true
```

With `unknown`, writing `res.status` before proving that `res` is a non-null object is a compile error (`TS18046`). The compiler guides you to write the complete check.

> **SDET use case:** Type predicates are the bridge between untyped data (API bodies, JSON fixtures, environment variables, messages from the browser) and typed test code. Write one predicate per important payload, cover it with unit tests (because the compiler trusts it blindly), and reuse it in every test that reads that payload.

---

### 6.5 Assertion Functions

**Concept.** An **assertion function** is a function that **throws** if a condition is false, and tells the compiler that, if it returns normally, the condition is true. There are two forms:

| Signature | Meaning after the call returns |
|---|---|
| `asserts condition` | The `condition` argument was truthy |
| `asserts value is SomeType` | `value` is a `SomeType` |

A type predicate is used inside an `if`; an assertion function **is** the check: after the call, the rest of the code is narrowed, with no `if` and no extra indentation.

```ts
// src/module-6/assertion-functions.ts
function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

function assertIsString(value: unknown, name: string): asserts value is string {
  if (typeof value !== "string") {
    throw new Error(`Expected ${name} to be a string, got ${typeof value}`);
  }
}

const env: { [key: string]: string | undefined } = { BASE_URL: "https://staging.example.com" };

const baseUrl: string | undefined = env.BASE_URL;
assert(baseUrl !== undefined, "BASE_URL must be defined");
// From here on, baseUrl is string: no "if" needed.
console.log(baseUrl.toUpperCase());

const token: unknown = JSON.parse('"abc123"');
assertIsString(token, "token");
console.log(token.length);

try {
  assertIsString(42, "userId");
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}
```

```bash
HTTPS://STAGING.EXAMPLE.COM
6
Expected userId to be a string, got number
```

**Under the hood.** For control-flow analysis, a call to an assertion function behaves exactly like `if (!condition) throw ...`: the checker knows that execution only continues past the call when the assertion held.

#### The Explicit Type Annotation Rule

To apply that analysis, the checker must know **while building the control flow** that the call is an assertion. It does not run full type inference at that stage, so every name in the call must have an **explicitly declared** type. A function declaration qualifies; an arrow function stored in a `const` without a type annotation does not:

```ts
// src/module-6/assertion-annotation.ts
// An arrow function without an explicit type on the variable.
const assertNumberInferred = (value: unknown): asserts value is number => {
  if (typeof value !== "number") throw new Error("Not a number");
};

// The same arrow function, with the variable's type written explicitly.
const assertNumber: (value: unknown) => asserts value is number = (value: unknown): asserts value is number => {
  if (typeof value !== "number") throw new Error("Not a number");
};

const input: unknown = 7;

// @ts-expect-error: TS2775, the call target has no explicit type annotation
assertNumberInferred(input);

assertNumber(input);
console.log(input + 1);
```

```bash
8
```

Without the `@ts-expect-error` line, `npx tsc` reports:

```bash
error TS2775: Assertions require every name in the call target to be declared with an explicit type annotation.
```

The simplest way to avoid the problem: write assertion functions as **function declarations** (`function assertX(...)`), as in the previous example.

> **Note:** Node.js's built-in `assert.ok(value)` (and `assert(value)`) is declared as `asserts value`. After `assert.ok(user)`, TypeScript knows that `user` is not `null` or `undefined`.

> **SDET use case:** Test code reads values that "must" exist: an environment variable, an element's attribute, an item returned by `find`. An assertion function turns "it must exist" into a clear failure message at the exact line, **and** removes `undefined` from the type, so the rest of the test needs no `?.` or `!`. Playwright's `expect(...)` assertions do not narrow types, so custom assertion functions are a common complement in API and data-heavy tests.

---

### 6.6 Generics From the Root

#### The Problem Generics Solve

**Concept.** Imagine a function that returns the first element of a list. It should work for a list of users, a list of numbers, or a list of selectors. Without generics, you have three bad options:

```ts
// src/module-6/generics-problem.ts
// Option 1: one function per type. Duplicated code.
function firstNumber(items: number[]): number | undefined {
  return items[0];
}

// Option 2: any. Works for everything, but the result loses its type.
function firstAny(items: any[]): any {
  return items[0];
}

// Option 3: unknown. Safe, but the caller must re-check a type it already knew.
function firstUnknown(items: unknown[]): unknown {
  return items[0];
}

const fromAny = firstAny(["#login", "#submit"]);
// Compiles (any), crashes at runtime: strings have no toFixed method.
try {
  console.log(fromAny.toFixed(2));
} catch (error) {
  if (error instanceof Error) {
    console.log(`any lost the type: ${error.message}`);
  }
}

const fromUnknown: unknown = firstUnknown(["#login", "#submit"]);
console.log(typeof fromUnknown === "string" ? fromUnknown.toUpperCase() : "not a string");
console.log(firstNumber([10, 20]));
```

```bash
any lost the type: fromAny.toFixed is not a function
#LOGIN
10
```

**Generics** solve it with a **type parameter**: a variable that stands for a type, exactly like a function parameter stands for a value. The caller decides the actual type, and the function keeps it.

```ts
// src/module-6/generic-functions.ts
// <T> declares a type parameter. T is filled in at each call.
function first<T>(items: T[]): T | undefined {
  return items[0];
}

function identity<T>(value: T): T {
  return value;
}

function wrapInArray<T>(value: T): T[] {
  return [value];
}

// T is inferred from the arguments.
const selector: string | undefined = first(["#login", "#submit"]);
const retryCount: number | undefined = first([3, 5]);

// T can also be given explicitly, between angle brackets.
const explicit: string = identity<string>("staging");

console.log(selector?.toUpperCase());
console.log(retryCount);
console.log(explicit);
console.log(wrapInArray({ browser: "chromium" }));

// @ts-expect-error: TS2345, T was set to string, so a number is rejected
identity<string>(5);
```

```bash
#LOGIN
3
staging
[ { browser: 'chromium' } ]
```

Without the `@ts-expect-error` line, `npx tsc` reports:

```bash
error TS2345: Argument of type 'number' is not assignable to parameter of type 'string'.
```

#### How the Compiler Infers Type Arguments

**Under the hood.** At each call, the checker compares the types of the arguments with the types of the parameters, and solves for the type parameters: if the parameter is `T[]` and the argument is `string[]`, then `T` is `string`. When the elements have different types, it combines them into a union:

```ts
// src/module-6/generic-inference.ts
function first<T>(items: T[]): T | undefined {
  return items[0];
}

// T is inferred as string | number.
const mixedFirst = first([1, "a"]);

// @ts-expect-error: TS2322, the result may also be a string or undefined
const onlyNumber: number = mixedFirst;

console.log(mixedFirst);
```

```bash
1
```

Without the `@ts-expect-error` line, `npx tsc` reports:

```bash
error TS2322: Type 'string | number | undefined' is not assignable to type 'number'.
  Type 'undefined' is not assignable to type 'number'.
```

**Generics are erased.** Like every type, `T` disappears when the code runs (Module 0). Inside a generic function you cannot ask "what is `T`?" at runtime: there is no `typeof T`. If you need to check a value's type at runtime, you still need a type guard.

#### Generic Interfaces and Classes

Interfaces and classes (Module 4) can also take type parameters. The classic example in test automation is a wrapper for API responses:

```ts
// src/module-6/generic-interface-class.ts
interface ApiResponse<T> {
  status: number;
  data: T;
  durationMs: number;
}

type Product = { sku: string; price: number };
type Order = { id: string; total: number };

const productResponse: ApiResponse<Product[]> = {
  status: 200,
  data: [{ sku: "KB-01", price: 49.99 }],
  durationMs: 120,
};

const orderResponse: ApiResponse<Order> = {
  status: 201,
  data: { id: "ORD-000007", total: 49.99 },
  durationMs: 340,
};

// A generic class: a typed, in-memory store for responses captured during a test.
class ResponseRecorder<T> {
  private readonly records: ApiResponse<T>[] = [];

  record(response: ApiResponse<T>): void {
    this.records.push(response);
  }

  slowest(): ApiResponse<T> | undefined {
    let result: ApiResponse<T> | undefined = undefined;
    for (const response of this.records) {
      if (result === undefined || response.durationMs > result.durationMs) {
        result = response;
      }
    }
    return result;
  }

  get count(): number {
    return this.records.length;
  }
}

const orders: ResponseRecorder<Order> = new ResponseRecorder<Order>();
orders.record(orderResponse);
orders.record({ status: 201, data: { id: "ORD-000008", total: 15.5 }, durationMs: 95 });

console.log(productResponse.data[0]?.sku);
console.log(orders.count);
console.log(orders.slowest()?.data.id);
```

```bash
KB-01
2
ORD-000007
```

`ResponseRecorder<Order>` accepts only `ApiResponse<Order>`: recording a product response in it is a compile error.

#### Generic Constraints

Inside a generic function, `T` could be **anything**, so you can do almost nothing with it: you cannot read `item.id`, because not every type has an `id`. A **constraint**, written `T extends Something`, limits `T` to types that are assignable to `Something`, and in exchange lets you use what `Something` guarantees.

```ts
// src/module-6/generic-constraints.ts
// T must have at least an id of type string. It can have more properties.
function findById<T extends { id: string }>(items: T[], id: string): T | undefined {
  for (const item of items) {
    if (item.id === id) {
      return item;
    }
  }
  return undefined;
}

type TestUser = { id: string; email: string; role: "admin" | "viewer" };
type Coupon = { id: string; discountPercent: number };

const users: TestUser[] = [
  { id: "u-1", email: "ana@example.com", role: "admin" },
  { id: "u-2", email: "luis@example.com", role: "viewer" },
];
const coupons: Coupon[] = [{ id: "WELCOME10", discountPercent: 10 }];

// The result keeps the full type: TestUser, not just { id: string }.
const viewer: TestUser | undefined = findById(users, "u-2");
console.log(viewer?.email);
console.log(findById(coupons, "WELCOME10")?.discountPercent);

const names: { name: string }[] = [{ name: "no id here" }];
// @ts-expect-error: TS2345, { name: string } does not satisfy the constraint
findById(names, "x");
```

```bash
luis@example.com
10
```

Without the `@ts-expect-error` line, `npx tsc` reports:

```bash
error TS2345: Argument of type '{ name: string; }[]' is not assignable to parameter of type '{ id: string; }[]'.
  Property 'id' is missing in type '{ name: string; }' but required in type '{ id: string; }'.
```

#### `K extends keyof T`: Constraining One Type Parameter by Another

`keyof T` is the union of the property names of `T` (Module 7 covers it in depth). `keyof TestUser` is `"id" | "email" | "role"`. A second type parameter constrained with `K extends keyof T` accepts only real property names, and `T[K]` (an **indexed access type**) is the type of that property:

```ts
// src/module-6/keyof-constraint.ts
function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  const values: T[K][] = [];
  for (const item of items) {
    values.push(item[key]);
  }
  return values;
}

type TestUser = { id: string; email: string; age: number };

const ana: TestUser = { id: "u-1", email: "ana@example.com", age: 31 };
const team: TestUser[] = [ana, { id: "u-2", email: "luis@example.com", age: 40 }];

const email: string = getProperty(ana, "email"); // T[K] is string
const age: number = getProperty(ana, "age"); // T[K] is number
const emails: string[] = pluck(team, "email");

console.log(email, age);
console.log(emails);

// @ts-expect-error: TS2345, "phone" is not a property of TestUser
getProperty(ana, "phone");
```

```bash
ana@example.com 31
[ 'ana@example.com', 'luis@example.com' ]
```

Without the `@ts-expect-error` line, `npx tsc` reports:

```bash
error TS2345: Argument of type '"phone"' is not assignable to parameter of type 'keyof TestUser'.
```

A misspelled property name, the kind of bug that silently returns `undefined` in plain JavaScript, becomes a compile error.

#### Default Type Parameters

A type parameter can have a **default**, used when the caller does not provide one and it cannot be inferred:

```ts
// src/module-6/generic-defaults.ts
// Without a type argument, data is unknown: safe by default.
interface ApiResponse<T = unknown> {
  status: number;
  data: T;
}

type Pagination = { page: number; total: number };

// Two type parameters, the second with a default.
interface PagedResponse<T, M = Pagination> {
  items: T[];
  meta: M;
}

const raw: ApiResponse = { status: 200, data: JSON.parse('{"ok": true}') };
const typed: ApiResponse<{ ok: boolean }> = { status: 200, data: { ok: true } };
const paged: PagedResponse<string> = { items: ["a", "b"], meta: { page: 1, total: 2 } };
const cursor: PagedResponse<string, { nextCursor: string | null }> = {
  items: ["c"],
  meta: { nextCursor: null },
};

// raw.data is unknown: it must be checked before use.
console.log(typeof raw.data === "object" && raw.data !== null && "ok" in raw.data);
console.log(typed.data.ok);
console.log(paged.meta.total, cursor.meta.nextCursor);
```

```bash
true
true
2 null
```

Choosing `unknown` as the default is a deliberate safety decision: anyone who forgets to specify the type gets a value they must validate, instead of an `any` that hides bugs.

#### Generics Do Not Validate Data

A common and dangerous pattern in API test helpers is a "typed" fetch function that only **claims** a type:

```ts
// src/module-6/generic-validation.ts
type User = { id: string; email: string };

// Dangerous: "as T" is a type assertion. It tells the compiler to trust you, and checks nothing.
function parseJsonUnsafe<T>(text: string): T {
  return JSON.parse(text) as T;
}

// Safe: the caller must provide a type predicate that really checks the data.
function parseJson<T>(text: string, isValid: (value: unknown) => value is T, label: string): T {
  const value: unknown = JSON.parse(text);
  if (!isValid(value)) {
    throw new Error(`Response does not match ${label}: ${text}`);
  }
  return value;
}

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "email" in value &&
    typeof value.email === "string"
  );
}

const brokenBody: string = '{"id": 42}';

const unsafeUser: User = parseJsonUnsafe<User>(brokenBody);
console.log(`Unsafe: email is ${unsafeUser.email}`);

try {
  parseJson(brokenBody, isUser, "User");
} catch (error) {
  if (error instanceof Error) {
    console.log(`Safe: ${error.message}`);
  }
}

console.log(`Valid: ${parseJson('{"id": "u-1", "email": "a@example.com"}', isUser, "User").email}`);
```

```bash
Unsafe: email is undefined
Safe: Response does not match User: {"id": 42}
Valid: a@example.com
```

`T` in `parseJson` is inferred from the predicate: passing `isUser` makes `T` equal to `User`.

> **SDET use case:** Generics are what make test infrastructure reusable without losing types: a single `findById` for every entity, a single `ResponseRecorder<T>` for every endpoint, a single `parseJson<T>` for every payload. Playwright itself is built on them: fixtures are declared with `test.extend<MyFixtures>()`, and `page.evaluate<R>()` returns the type of the function you pass. The golden rule: a generic type is a promise about **code**; only a runtime check can make a promise about **data**.

---

### Module 6 Exercises

Ten exercises. Each solution includes `assert` checks: a correct solution runs without errors and prints a confirmation message.

#### Exercise 1: Narrowing a Flexible Selector

Playwright-style helpers often accept selectors in several forms. Write `toPlaywrightSelector(selector: Selector): string`:

```ts
// src/module-6/exercise-1-types.ts
export type Selector = string | { testId: string } | { role: string; name?: string } | { text: string; exact: boolean };
```

| Input | Output |
|---|---|
| `"#login"` | `"#login"` |
| `{ testId: "submit" }` | `"[data-testid=\"submit\"]"` |
| `{ role: "button", name: "Save" }` | `"role=button[name=\"Save\"]"` |
| `{ role: "dialog" }` | `"role=dialog"` |
| `{ text: "Welcome", exact: true }` | `"text=\"Welcome\""` |
| `{ text: "Welcome", exact: false }` | `"text=Welcome"` |

<details>
<summary>Solution</summary>

```ts
// src/module-6/exercise-1.ts
import assert from "node:assert/strict";
import type { Selector } from "./exercise-1-types.ts";

function toPlaywrightSelector(selector: Selector): string {
  if (typeof selector === "string") {
    return selector;
  }
  if ("testId" in selector) {
    return `[data-testid="${selector.testId}"]`;
  }
  if ("role" in selector) {
    // name is optional: check it before using it.
    return selector.name === undefined ? `role=${selector.role}` : `role=${selector.role}[name="${selector.name}"]`;
  }
  return selector.exact ? `text="${selector.text}"` : `text=${selector.text}`;
}

assert.equal(toPlaywrightSelector("#login"), "#login");
assert.equal(toPlaywrightSelector({ testId: "submit" }), '[data-testid="submit"]');
assert.equal(toPlaywrightSelector({ role: "button", name: "Save" }), 'role=button[name="Save"]');
assert.equal(toPlaywrightSelector({ role: "dialog" }), "role=dialog");
assert.equal(toPlaywrightSelector({ text: "Welcome", exact: true }), 'text="Welcome"');
assert.equal(toPlaywrightSelector({ text: "Welcome", exact: false }), "text=Welcome");
console.log("Every selector form is converted");
```

`import type` imports only a type: it is erased completely at runtime, which makes clear that no code is loaded from that file.

</details>

#### Exercise 2: Classifying Thrown Values With `instanceof`

Create the classes `TimeoutError` (with a `timeoutMs` property) and `AssertionFailure` (with `expected` and `actual` properties, both `unknown`), both extending `Error`. Then write `classifyFailure(thrown: unknown): string`:

| Thrown value | Output |
|---|---|
| `new TimeoutError("slow", 5000)` | `"timeout after 5000 ms"` |
| `new AssertionFailure("mismatch", 3, 4)` | `"expected 3 but got 4"` |
| `new TypeError("x is undefined")` | `"TypeError: x is undefined"` |
| `"boom"` | `"non-error value: boom"` |
| `null` | `"non-error value: null"` |

<details>
<summary>Solution</summary>

```ts
// src/module-6/exercise-2.ts
import assert from "node:assert/strict";

class TimeoutError extends Error {
  readonly timeoutMs: number;

  constructor(message: string, timeoutMs: number) {
    super(message);
    this.name = "TimeoutError";
    this.timeoutMs = timeoutMs;
  }
}

class AssertionFailure extends Error {
  readonly expected: unknown;
  readonly actual: unknown;

  constructor(message: string, expected: unknown, actual: unknown) {
    super(message);
    this.name = "AssertionFailure";
    this.expected = expected;
    this.actual = actual;
  }
}

function classifyFailure(thrown: unknown): string {
  // Most specific classes first: both are also instances of Error.
  if (thrown instanceof TimeoutError) {
    return `timeout after ${thrown.timeoutMs} ms`;
  }
  if (thrown instanceof AssertionFailure) {
    return `expected ${String(thrown.expected)} but got ${String(thrown.actual)}`;
  }
  if (thrown instanceof Error) {
    return `${thrown.name}: ${thrown.message}`;
  }
  return `non-error value: ${String(thrown)}`;
}

assert.equal(classifyFailure(new TimeoutError("slow", 5000)), "timeout after 5000 ms");
assert.equal(classifyFailure(new AssertionFailure("mismatch", 3, 4)), "expected 3 but got 4");
assert.equal(classifyFailure(new TypeError("x is undefined")), "TypeError: x is undefined");
assert.equal(classifyFailure("boom"), "non-error value: boom");
assert.equal(classifyFailure(null), "non-error value: null");
console.log("Every thrown value is classified");
```

`TypeError` is a built-in subclass of `Error`, so it reaches the generic branch, and its `name` is already `"TypeError"`.

</details>

#### Exercise 3: A Discriminated Union for Test Steps

Model the result of a test step as a discriminated union with the tag `outcome`:

- `"passed"` with `durationMs: number`
- `"failed"` with `durationMs: number` and `error: string`
- `"skipped"` with `reason: string`

Write `summarizeSteps(steps: StepResult[]): string` that returns `"<passed> passed, <failed> failed, <skipped> skipped, <total> ms"`, where the total time counts only passed and failed steps. Use a `switch` with `assertNever`.

| Input | Output |
|---|---|
| A passed step of 120 ms, a failed step of 300 ms, a skipped step | `"1 passed, 1 failed, 1 skipped, 420 ms"` |
| An empty array | `"0 passed, 0 failed, 0 skipped, 0 ms"` |

<details>
<summary>Solution</summary>

```ts
// src/module-6/exercise-3.ts
import assert from "node:assert/strict";

type StepResult =
  | { outcome: "passed"; durationMs: number }
  | { outcome: "failed"; durationMs: number; error: string }
  | { outcome: "skipped"; reason: string };

function assertNever(value: never): never {
  throw new Error(`Unhandled step: ${JSON.stringify(value)}`);
}

function summarizeSteps(steps: StepResult[]): string {
  let passed: number = 0;
  let failed: number = 0;
  let skipped: number = 0;
  let totalMs: number = 0;

  for (const step of steps) {
    switch (step.outcome) {
      case "passed":
        passed++;
        totalMs += step.durationMs;
        break;
      case "failed":
        failed++;
        totalMs += step.durationMs;
        break;
      case "skipped":
        // step.durationMs does not exist here: skipped steps have no duration.
        skipped++;
        break;
      default:
        assertNever(step);
    }
  }
  return `${passed} passed, ${failed} failed, ${skipped} skipped, ${totalMs} ms`;
}

const steps: StepResult[] = [
  { outcome: "passed", durationMs: 120 },
  { outcome: "failed", durationMs: 300, error: "Expected 3 items, got 2" },
  { outcome: "skipped", reason: "Feature flag disabled" },
];

assert.equal(summarizeSteps(steps), "1 passed, 1 failed, 1 skipped, 420 ms");
assert.equal(summarizeSteps([]), "0 passed, 0 failed, 0 skipped, 0 ms");
console.log("Step summary is correct");
```

`break` ends the current `case`; without it, execution would continue into the next case.

</details>

#### Exercise 4: A Generic Request State Machine

Using `RequestState<T>` from section 6.3, write `nextState<T>(current: RequestState<T>, event: RequestEvent<T>): RequestState<T>`, where:

```ts
// src/module-6/exercise-4-types.ts
export type RequestState<T> =
  | { status: "idle" }
  | { status: "loading"; attempt: number }
  | { status: "success"; data: T }
  | { status: "error"; message: string; attempt: number };

export type RequestEvent<T> = { type: "start" } | { type: "resolve"; data: T } | { type: "reject"; message: string } | { type: "retry" };
```

Rules:

| Current status | Event | Next state |
|---|---|---|
| `idle` | `start` | `loading`, attempt `1` |
| `loading` | `resolve` | `success` with the data |
| `loading` | `reject` | `error` with the message, keeping the attempt number |
| `error` | `retry` | `loading`, attempt + 1 |
| Any other combination | — | The current state, unchanged |

Test: `idle → start → reject("503") → retry → resolve(["a"])` must end in `{ status: "success", data: ["a"] }`, and the intermediate `loading` state after `retry` must have `attempt: 2`.

<details>
<summary>Solution</summary>

```ts
// src/module-6/exercise-4.ts
import assert from "node:assert/strict";
import type { RequestEvent, RequestState } from "./exercise-4-types.ts";

function nextState<T>(current: RequestState<T>, event: RequestEvent<T>): RequestState<T> {
  if (current.status === "idle" && event.type === "start") {
    return { status: "loading", attempt: 1 };
  }
  if (current.status === "loading") {
    // Both checks narrow at once: current is loading, event is resolve or reject.
    if (event.type === "resolve") {
      return { status: "success", data: event.data };
    }
    if (event.type === "reject") {
      return { status: "error", message: event.message, attempt: current.attempt };
    }
  }
  if (current.status === "error" && event.type === "retry") {
    return { status: "loading", attempt: current.attempt + 1 };
  }
  return current; // Invalid transition: ignore the event.
}

let state: RequestState<string[]> = { status: "idle" };
state = nextState(state, { type: "start" });
state = nextState(state, { type: "reject", message: "503" });
assert.deepEqual(state, { status: "error", message: "503", attempt: 1 });

state = nextState(state, { type: "retry" });
assert.deepEqual(state, { status: "loading", attempt: 2 });

state = nextState(state, { type: "resolve", data: ["a"] });
assert.deepEqual(state, { status: "success", data: ["a"] });

// Invalid transition: a success state ignores "retry".
assert.deepEqual(nextState(state, { type: "retry" }), { status: "success", data: ["a"] });
console.log("The state machine follows every rule");
```

Modeling flows as states and events is how many UIs work internally. Writing the transitions as a typed function lets you unit-test every path of a flow, including the invalid ones, without opening a browser.

</details>

#### Exercise 5: A Product Type Predicate

Write `isProduct(value: unknown): value is Product`, where `Product = { sku: string; name: string; price: number; tags: string[] }`. Rules: `sku` matches `/^[A-Z]{2}-\d{2,}$/`, `name` is non-empty, `price` is a finite number greater than 0 (`Number.isFinite`), and `tags` is an array where every element is a string (`Array.isArray` and `.every`).

Then use it with `filter` on the catalog below, and assert that only the 2 valid products remain.

```ts
// src/module-6/exercise-5-data.ts
export const catalog: unknown[] = [
  { sku: "KB-01", name: "Keyboard", price: 49.99, tags: ["usb"] },
  { sku: "kb-02", name: "Lowercase SKU", price: 10, tags: [] },
  { sku: "MS-02", name: "Mouse", price: 19.99, tags: ["wireless", "usb"] },
  { sku: "HD-03", name: "", price: 5, tags: [] },
  { sku: "CB-04", name: "Cable", price: -1, tags: [] },
  { sku: "PD-05", name: "Pad", price: 9.99, tags: ["desk", 3] },
  null,
  "KB-01",
];
```

<details>
<summary>Solution</summary>

```ts
// src/module-6/exercise-5.ts
import assert from "node:assert/strict";
import { catalog } from "./exercise-5-data.ts";

type Product = { sku: string; name: string; price: number; tags: string[] };

function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) return false;

  const hasValidSku: boolean = "sku" in value && typeof value.sku === "string" && /^[A-Z]{2}-\d{2,}$/.test(value.sku);
  const hasValidName: boolean = "name" in value && typeof value.name === "string" && value.name.length > 0;
  const hasValidPrice: boolean =
    "price" in value && typeof value.price === "number" && Number.isFinite(value.price) && value.price > 0;
  const hasValidTags: boolean =
    "tags" in value &&
    Array.isArray(value.tags) &&
    value.tags.every((tag: unknown): boolean => typeof tag === "string");

  return hasValidSku && hasValidName && hasValidPrice && hasValidTags;
}

const products: Product[] = catalog.filter(isProduct);

assert.equal(products.length, 2);
assert.deepEqual(
  products.map((product: Product): string => product.sku),
  ["KB-01", "MS-02"],
);
console.log("Only valid products survived the filter");
```

`Array.isArray(value.tags)` narrows `value.tags` to `any[]`, a historical quirk of its type declaration. Typing the callback parameter as `unknown` (`(tag: unknown) => ...`) keeps the check strict anyway.

</details>

#### Exercise 6: Assertion Functions for Test Data

Write two checking functions as **function declarations**:

1. `assertDefined<T>(value: T | null | undefined, name: string): asserts value is T`, which throws `"<name> is missing"` for `null` or `undefined`.
2. `assertStatus(status: number, expected: number[]): void`, which throws `"Unexpected status <status>, expected one of <list>"` when `status` is not in the list. (Decide whether this one needs an `asserts` signature; the solution explains the answer.)

Then use them with the data below so that the final line compiles **without** any `?.`, `!` or `if`:

```ts
// src/module-6/exercise-6-data.ts
export type Account = { id: string; balanceCents: number };
export const accounts: Account[] = [
  { id: "acc-1", balanceCents: 5_000 },
  { id: "acc-2", balanceCents: 125_050 },
];
export const response: { status: number; body: Account[] } = { status: 200, body: accounts };
```

| Check | Expected |
|---|---|
| `assertDefined(undefined, "acc-9")` | Throws `"acc-9 is missing"` |
| `assertStatus(404, [200, 201])` | Throws `"Unexpected status 404, expected one of 200, 201"` |
| Account `acc-2` found with `find` and asserted | `balanceCents` is `125050` |

<details>
<summary>Solution</summary>

```ts
// src/module-6/exercise-6.ts
import assert from "node:assert/strict";
import { response } from "./exercise-6-data.ts";
import type { Account } from "./exercise-6-data.ts";

function assertDefined<T>(value: T | null | undefined, name: string): asserts value is T {
  if (value === null || value === undefined) {
    throw new Error(`${name} is missing`);
  }
}

function assertStatus(status: number, expected: number[]): void {
  if (!expected.includes(status)) {
    throw new Error(`Unexpected status ${status}, expected one of ${expected.join(", ")}`);
  }
}

assert.throws(() => assertDefined(undefined, "acc-9"), { message: "acc-9 is missing" });
assert.throws(() => assertStatus(404, [200, 201]), {
  message: "Unexpected status 404, expected one of 200, 201",
});

assertStatus(response.status, [200]);
const account: Account | undefined = response.body.find((item: Account): boolean => item.id === "acc-2");
assertDefined(account, "acc-2");

// No ?. and no if: after assertDefined, account is Account.
assert.equal(account.balanceCents, 125_050);
console.log(`Account ${account.id} has ${account.balanceCents} cents`);
```

`assertStatus` returns `void`: it checks a value but does not need to narrow a type, so a normal function is enough. Use `asserts` only when the caller benefits from the narrowing.

</details>

#### Exercise 7: Generic Collection Helpers

Write three generic functions:

1. `findById<T extends { id: string }>(items: T[], id: string): T | undefined`
2. `pluck<T, K extends keyof T>(items: T[], key: K): T[K][]`
3. `groupBy<T, K extends keyof T>(items: T[], key: K): Map<T[K], T[]>`, which groups the items by the value of a property. `Map` stores key-value pairs with keys of any type (Module 3).

Data and expected results:

```ts
// src/module-6/exercise-7-data.ts
export type TestCase = { id: string; suite: "smoke" | "regression"; priority: number };
export const testCases: TestCase[] = [
  { id: "TC-1", suite: "smoke", priority: 1 },
  { id: "TC-2", suite: "regression", priority: 2 },
  { id: "TC-3", suite: "smoke", priority: 3 },
];
```

| Call | Result |
|---|---|
| `findById(testCases, "TC-3")?.priority` | `3` |
| `findById(testCases, "TC-9")` | `undefined` |
| `pluck(testCases, "id")` | `["TC-1", "TC-2", "TC-3"]` |
| `groupBy(testCases, "suite").get("smoke")?.length` | `2` |
| `groupBy(testCases, "priority").size` | `3` |

<details>
<summary>Solution</summary>

```ts
// src/module-6/exercise-7.ts
import assert from "node:assert/strict";
import { testCases } from "./exercise-7-data.ts";

function findById<T extends { id: string }>(items: T[], id: string): T | undefined {
  for (const item of items) {
    if (item.id === id) return item;
  }
  return undefined;
}

function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  const values: T[K][] = [];
  for (const item of items) {
    values.push(item[key]);
  }
  return values;
}

function groupBy<T, K extends keyof T>(items: T[], key: K): Map<T[K], T[]> {
  const groups: Map<T[K], T[]> = new Map<T[K], T[]>();
  for (const item of items) {
    const groupKey: T[K] = item[key];
    const group: T[] | undefined = groups.get(groupKey);
    if (group === undefined) {
      groups.set(groupKey, [item]);
    } else {
      group.push(item);
    }
  }
  return groups;
}

assert.equal(findById(testCases, "TC-3")?.priority, 3);
assert.equal(findById(testCases, "TC-9"), undefined);
assert.deepEqual(pluck(testCases, "id"), ["TC-1", "TC-2", "TC-3"]);
assert.equal(groupBy(testCases, "suite").get("smoke")?.length, 2);
assert.equal(groupBy(testCases, "priority").size, 3);
console.log("Generic helpers keep every type");
```

`groupBy(testCases, "suite")` returns `Map<"smoke" | "regression", TestCase[]>`: the key type comes from the property itself, so `.get("smok")` (a typo) is a compile error.

</details>

#### Exercise 8: A Generic Test Data Pool

Parallel tests must not use the same account at the same time. Write a generic class `TestDataPool<T extends { id: string }>` with:

- `constructor(items: T[])`
- `acquire(): T`: removes and returns the first available item; throws `"Pool exhausted"` if none is left.
- `release(item: T): void`: returns an item to the pool; throws `"<id> was not acquired from this pool"` if the item is not currently acquired.
- `get available(): number`

| Scenario | Expected |
|---|---|
| Pool of 2 accounts, `acquire()` twice | The two accounts, in order; `available` is `0` |
| Third `acquire()` | Throws `"Pool exhausted"` |
| `release` of the first account, then `acquire()` | Returns the first account again |
| `release` of an account that was never acquired | Throws `"acc-9 was not acquired from this pool"` |

<details>
<summary>Solution</summary>

```ts
// src/module-6/exercise-8.ts
import assert from "node:assert/strict";

class TestDataPool<T extends { id: string }> {
  private readonly free: T[];
  private readonly inUse: Map<string, T> = new Map<string, T>();

  constructor(items: T[]) {
    this.free = [...items]; // Copy, so the caller's array is never modified.
  }

  acquire(): T {
    const item: T | undefined = this.free.shift();
    if (item === undefined) {
      throw new Error("Pool exhausted");
    }
    this.inUse.set(item.id, item);
    return item;
  }

  release(item: T): void {
    // The constraint guarantees that item.id exists.
    if (!this.inUse.has(item.id)) {
      throw new Error(`${item.id} was not acquired from this pool`);
    }
    this.inUse.delete(item.id);
    this.free.push(item);
  }

  get available(): number {
    return this.free.length;
  }
}

type Account = { id: string; email: string };

const pool: TestDataPool<Account> = new TestDataPool<Account>([
  { id: "acc-1", email: "one@example.com" },
  { id: "acc-2", email: "two@example.com" },
]);

const first: Account = pool.acquire();
const second: Account = pool.acquire();
assert.equal(first.id, "acc-1");
assert.equal(second.id, "acc-2");
assert.equal(pool.available, 0);
assert.throws(() => pool.acquire(), { message: "Pool exhausted" });

pool.release(first);
assert.equal(pool.acquire().id, "acc-1");
assert.throws(() => pool.release({ id: "acc-9", email: "x@example.com" }), {
  message: "acc-9 was not acquired from this pool",
});
console.log("The pool hands out each account to one test at a time");
```

`shift()` removes and returns the first element of an array, or `undefined` if it is empty (Module 3).

</details>

#### Exercise 9: Transforming Generic Responses

Write two generic functions over `ApiResponse<T = unknown>`:

```ts
// src/module-6/exercise-9-types.ts
export interface ApiResponse<T = unknown> {
  status: number;
  data: T;
  headers: { [name: string]: string };
}
```

1. `mapData<T, U>(response: ApiResponse<T>, transform: (data: T) => U): ApiResponse<U>`: returns a **new** response with the same status and headers and the transformed data. The original must not change.
2. `header<T>(response: ApiResponse<T>, name: string): string | undefined`: reads a header ignoring case (`"Content-Type"` and `"content-type"` are the same header).

| Check | Expected |
|---|---|
| `mapData` of `{ data: [{ price: 10 }, { price: 5.5 }] }` with a function that sums the prices | `data` is `15.5`; status and headers unchanged |
| The original response after `mapData` | Its `data` is still the array |
| `header(response, "content-type")` when the header is `"Content-Type"` | `"application/json"` |
| `header(response, "x-missing")` | `undefined` |

<details>
<summary>Solution</summary>

```ts
// src/module-6/exercise-9.ts
import assert from "node:assert/strict";
import type { ApiResponse } from "./exercise-9-types.ts";

function mapData<T, U>(response: ApiResponse<T>, transform: (data: T) => U): ApiResponse<U> {
  return {
    status: response.status,
    headers: { ...response.headers }, // A copy: the new response does not share the object.
    data: transform(response.data),
  };
}

function header<T>(response: ApiResponse<T>, name: string): string | undefined {
  const wanted: string = name.toLowerCase();
  for (const key of Object.keys(response.headers)) {
    if (key.toLowerCase() === wanted) {
      return response.headers[key];
    }
  }
  return undefined;
}

type Item = { price: number };

const original: ApiResponse<Item[]> = {
  status: 200,
  data: [{ price: 10 }, { price: 5.5 }],
  headers: { "Content-Type": "application/json" },
};

// T is inferred as Item[] and U as number, from the arguments.
const totals: ApiResponse<number> = mapData(original, (items: Item[]): number => {
  let sum: number = 0;
  for (const item of items) sum += item.price;
  return sum;
});

assert.equal(totals.data, 15.5);
assert.equal(totals.status, 200);
assert.deepEqual(totals.headers, original.headers);
assert.equal(Array.isArray(original.data), true);
assert.equal(header(original, "content-type"), "application/json");
assert.equal(header(original, "x-missing"), undefined);
console.log("Responses are transformed without mutation");
```

`{ ...response.headers }` is the **spread** syntax: it copies every property into a new object (Module 3).

</details>

#### Exercise 10: A Typed HTTP Response Validator

The final exercise combines the whole module. Your test receives raw responses as `unknown` and must classify each one into a discriminated union:

```ts
// src/module-6/exercise-10-types.ts
export type HttpResult<T> =
  | { kind: "success"; status: number; body: T }
  | { kind: "client-error"; status: number; message: string }
  | { kind: "server-error"; status: number }
  | { kind: "invalid"; reason: string };
```

Write:

1. `validateResponse<T>(raw: unknown, isBody: (body: unknown) => body is T): HttpResult<T>` with these rules, checked in this order:
   - `raw` is not an object with a numeric `status` and a `body` property → `invalid`, reason `"Malformed response"`.
   - Status 200–299 and `isBody(body)` → `success`.
   - Status 200–299 and the body fails `isBody` → `invalid`, reason `"Body does not match the contract"`.
   - Status 400–499 → `client-error`, with `body.message` if it is a string, otherwise `"No message"`.
   - Status 500–599 → `server-error`.
   - Any other status → `invalid`, reason `"Unexpected status <status>"`.
2. `describeResult<T>(result: HttpResult<T>, describeBody: (body: T) => string): string`, exhaustive with `assertNever`.

Test with a `User` body (`{ id: string; email: string }`) and these inputs:

| Raw response | `describeResult` output |
|---|---|
| `{ status: 200, body: { id: "u-1", email: "a@example.com" } }` | `"200 OK: u-1 <a@example.com>"` |
| `{ status: 200, body: { id: 1 } }` | `"Invalid: Body does not match the contract"` |
| `{ status: 404, body: { message: "User not found" } }` | `"404 Client error: User not found"` |
| `{ status: 422, body: "oops" }` | `"422 Client error: No message"` |
| `{ status: 503, body: null }` | `"503 Server error"` |
| `{ status: 302, body: null }` | `"Invalid: Unexpected status 302"` |
| `"not a response"` | `"Invalid: Malformed response"` |

<details>
<summary>Solution</summary>

```ts
// src/module-6/exercise-10.ts
import assert from "node:assert/strict";
import type { HttpResult } from "./exercise-10-types.ts";

type User = { id: string; email: string };

function isUser(value: unknown): value is User {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "email" in value &&
    typeof value.email === "string"
  );
}

function assertNever(value: never): never {
  throw new Error(`Unhandled result: ${JSON.stringify(value)}`);
}

function readMessage(body: unknown): string {
  if (typeof body === "object" && body !== null && "message" in body && typeof body.message === "string") {
    return body.message;
  }
  return "No message";
}

function validateResponse<T>(raw: unknown, isBody: (body: unknown) => body is T): HttpResult<T> {
  if (typeof raw !== "object" || raw === null || !("status" in raw) || typeof raw.status !== "number" || !("body" in raw)) {
    return { kind: "invalid", reason: "Malformed response" };
  }

  const status: number = raw.status;
  const body: unknown = raw.body;

  if (status >= 200 && status <= 299) {
    return isBody(body)
      ? { kind: "success", status, body }
      : { kind: "invalid", reason: "Body does not match the contract" };
  }
  if (status >= 400 && status <= 499) {
    return { kind: "client-error", status, message: readMessage(body) };
  }
  if (status >= 500 && status <= 599) {
    return { kind: "server-error", status };
  }
  return { kind: "invalid", reason: `Unexpected status ${status}` };
}

function describeResult<T>(result: HttpResult<T>, describeBody: (body: T) => string): string {
  switch (result.kind) {
    case "success":
      return `${result.status} OK: ${describeBody(result.body)}`;
    case "client-error":
      return `${result.status} Client error: ${result.message}`;
    case "server-error":
      return `${result.status} Server error`;
    case "invalid":
      return `Invalid: ${result.reason}`;
    default:
      return assertNever(result);
  }
}

const describeUser = (user: User): string => `${user.id} <${user.email}>`;

function check(raw: unknown): string {
  // T is inferred as User from the isUser predicate.
  return describeResult(validateResponse(raw, isUser), describeUser);
}

assert.equal(check({ status: 200, body: { id: "u-1", email: "a@example.com" } }), "200 OK: u-1 <a@example.com>");
assert.equal(check({ status: 200, body: { id: 1 } }), "Invalid: Body does not match the contract");
assert.equal(check({ status: 404, body: { message: "User not found" } }), "404 Client error: User not found");
assert.equal(check({ status: 422, body: "oops" }), "422 Client error: No message");
assert.equal(check({ status: 503, body: null }), "503 Server error");
assert.equal(check({ status: 302, body: null }), "Invalid: Unexpected status 302");
assert.equal(check("not a response"), "Invalid: Malformed response");
console.log("Every response is classified and described");
```

What each part of the module contributes:

- **Narrowing** (`typeof`, `in`, equality) turns the `unknown` input into checked values.
- **A type predicate** (`isUser`) validates the body and drives the inference of `T`.
- **Generics** let the same validator work for any body type.
- **A discriminated union** (`HttpResult<T>`) makes each outcome explicit, and **`assertNever`** guarantees that `describeResult` handles them all.

This is the core of a real API testing layer: in a Playwright suite, `raw` would be built from `response.status()` and `await response.json()`.

</details>

---

## Module 7: Type-Level Manipulation and Metaprogramming

Until now, you wrote types by hand: `type User = { name: string; age: number }`. In this module, you learn to **compute** types from other types. A single source of truth (a configuration object, an API client, a list of test IDs) generates every type that depends on it, so when the source changes, the compiler updates the dependent types and reports every place that no longer fits.

This is called **type-level programming**, or **metaprogramming**: writing code that operates on types instead of on values. It is the technique behind Playwright's own typings, such as typed fixtures and `expect` matchers.

> **How to run this module's examples:** Create a `src/module-7/` folder. Most examples in this module are verified by the **compiler**, not by running them: run `npx tsc` after each file. Examples that also print something show their output, and you run them with `npx tsx src/module-7/<file>.ts`.

### 7.0 Types as a Programming Language

**Concept.** At the type level, TypeScript has its own small programming language:

| Value-level concept | Type-level equivalent |
|---|---|
| A function `f(x)` | A generic type `F<X>` |
| `if (condition) a else b` | A conditional type `X extends Y ? A : B` |
| A loop over an object's keys | A mapped type `{ [K in keyof T]: ... }` |
| A local variable extracted from a value | `infer` |
| String concatenation | A template literal type `` `get${Name}` `` |
| Recursion | A type that refers to itself |

**Under the hood.** The checker evaluates these types while it checks your code. It **instantiates** a generic type each time you use it with concrete arguments, caches the result, and **defers** the evaluation when an argument is still generic. Everything happens at compile time and is erased before running: type-level code has zero runtime cost, and it cannot read runtime data. To protect itself from infinite recursion, the checker limits how deep a recursive type can go. Tail-recursive conditional types can reach about 1000 levels; beyond that, you get:

```bash
error TS2589: Type instantiation is excessively deep and possibly infinite.
```

#### Testing Types at Compile Time

To verify that a computed type is exactly what you expect, this module uses two helper types. Create this file first; every other file in the module imports it:

```ts
// src/module-7/type-assertions.ts
// Equal<X, Y> is true only if X and Y are exactly the same type.
export type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2 ? true : false;

// Expect<T> only accepts the type true. Expect<false> is a compile error.
export type Expect<T extends true> = T;
```

Using them:

```ts
// src/module-7/type-tests-demo.ts
import type { Equal, Expect } from "./type-assertions.ts";

type Browser = "chromium" | "firefox" | "webkit";

type TestPasses = Expect<Equal<Browser, "chromium" | "firefox" | "webkit">>;

// @ts-expect-error: TS2344, the types are different, so Expect receives false
type TestFails = Expect<Equal<Browser, "chromium">>;

console.log("Type tests compiled");
```

```bash
Type tests compiled
```

Without the `@ts-expect-error` comment, `npx tsc` reports:

```bash
error TS2344: Type 'false' does not satisfy the constraint 'true'.
```

`import type` imports only types: it is erased completely, so it works with every runner.

**How `Equal` works.** A naive version would check that each type is assignable to the other:

```ts
// src/module-7/naive-equal.ts
import type { Equal, Expect } from "./type-assertions.ts";

type NaiveEqual<X, Y> = X extends Y ? (Y extends X ? true : false) : false;

// Problem 1: readonly does not affect assignability, so the naive check says "equal".
type FooledByReadonly = Expect<NaiveEqual<{ readonly id: string }, { id: string }>>;
// @ts-expect-error: TS2344, the real Equal detects the difference
type NotFooled = Expect<Equal<{ readonly id: string }, { id: string }>>;

// Problem 2: any takes both branches of a conditional type, so the answer is boolean.
type AnyAnswer = Expect<Equal<NaiveEqual<any, string>, boolean>>;

// Problem 3: a union in X is distributed (section 7.3), and the result becomes boolean.
type Distributed = NaiveEqual<string | number, string>;
type DistributedIsBoolean = Expect<Equal<Distributed, boolean>>;

console.log("Naive equality is unreliable");
```

```bash
Naive equality is unreliable
```

None of these answers is a clear `false`, so a naive test can pass when it should fail. The real `Equal` compares two **generic functions**: `<T>() => T extends X ? 1 : 2` and the same with `Y`. Because `T` is unknown, the checker cannot evaluate the conditional types inside them; it can only decide that the two functions are compatible if the deferred conditional types are **identical**, which requires `X` and `Y` to be identical. That internal identity rule is much stricter than assignability, which is exactly what a test needs.

> **Note:** `Equal` is strict about the **form** of a type: `{ a: 1 } & { b: 2 }` (an intersection) and `{ a: 1; b: 2 }` (one object) describe the same values, but `Equal` reports them as different. Section 7.2 shows `Simplify`, which flattens an intersection into one object.

> **SDET use case:** Type tests are unit tests for your framework's types. When you build typed helpers (a route builder, a fixture, a page object factory), a file of `Expect<Equal<...>>` checks runs in `npm run typecheck` and fails the CI pipeline if a refactor silently changes a type.

---

### 7.1 Type Operators

#### `keyof`

**Concept.** `keyof T` produces the **union of the property names** of `T`.

```ts
// src/module-7/keyof-operator.ts
import type { Equal, Expect } from "./type-assertions.ts";

type LoginForm = {
  email: string;
  password: string;
  rememberMe: boolean;
};

type LoginField = keyof LoginForm;
type Test1 = Expect<Equal<LoginField, "email" | "password" | "rememberMe">>;

// With an index signature, keyof is the type of the keys. Numeric keys are allowed
// because JavaScript converts them to strings, so the result includes number.
type Headers = { [name: string]: string };
type Test2 = Expect<Equal<keyof Headers, string | number>>;

function readField(form: LoginForm, field: LoginField): string | boolean {
  return form[field];
}

const form: LoginForm = { email: "qa@example.com", password: "secret", rememberMe: true };
console.log(readField(form, "email"));
// @ts-expect-error: TS2345, "username" is not a key of LoginForm
readField(form, "username");
```

```bash
qa@example.com
```

`keyof` is how a function accepts "any field of this form, and nothing else": a misspelled field name becomes a compile error.

#### `typeof` in a Type Position

**Concept.** JavaScript's `typeof` (Module 1) runs at runtime and returns a string such as `"number"`. TypeScript reuses the same word **in a type position** with a different meaning: `typeof value` gives the **type** of a variable. It lets you derive a type from a real value, instead of writing it twice.

```ts
// src/module-7/typeof-operator.ts
import type { Equal, Expect } from "./type-assertions.ts";

// The single source of truth: a real object used at runtime.
const SELECTORS = {
  loginButton: '[data-testid="login-button"]',
  emailInput: '[data-testid="email"]',
  errorBanner: '[role="alert"]',
} as const;

// Type position: the type of the SELECTORS object.
type Selectors = typeof SELECTORS;

// Combined with keyof: the union of its keys.
type SelectorName = keyof typeof SELECTORS;
type Test1 = Expect<Equal<SelectorName, "loginButton" | "emailInput" | "errorBanner">>;

// "as const" keeps each value as its exact literal type and makes it readonly.
type Test2 = Expect<Equal<Selectors["loginButton"], '[data-testid="login-button"]'>>;

function selector(name: SelectorName): string {
  return SELECTORS[name];
}

// Value position: the normal runtime typeof.
console.log(typeof SELECTORS);
console.log(selector("errorBanner"));
```

```bash
object
[role="alert"]
```

> **SDET use case:** A selector map, a list of environments or a test configuration exists once as a value. `typeof` and `keyof typeof` derive its types, so adding a new selector to the object makes it immediately available, and removing one turns every place that used it into a compile error.

#### Indexed Access Types

**Concept.** `T[K]` reads the **type of a property**, with the same bracket syntax you use to read a value. It can go deeper (`T[K1][K2]`), and with a union of keys, it returns the union of their types.

```ts
// src/module-7/indexed-access.ts
import type { Equal, Expect } from "./type-assertions.ts";

type ApiUser = {
  id: string;
  profile: {
    name: string;
    address: { city: string; zip: string };
  };
  roles: ("admin" | "editor" | "viewer")[];
};

type UserId = ApiUser["id"];
type City = ApiUser["profile"]["address"]["city"];
// A union of keys gives the union of their types.
type IdOrRoles = ApiUser["id" | "roles"];

// T[keyof T]: the union of every property type.
type Address = ApiUser["profile"]["address"];
type AddressValue = Address[keyof Address];

// T[number]: the type of an array's elements.
type Role = ApiUser["roles"][number];

// The classic pattern: a union type from a readonly array.
const BROWSERS = ["chromium", "firefox", "webkit"] as const;
type BrowserName = (typeof BROWSERS)[number];

type Test1 = Expect<Equal<UserId, string>>;
type Test2 = Expect<Equal<City, string>>;
type Test3 = Expect<Equal<AddressValue, string>>;
type Test4 = Expect<Equal<Role, "admin" | "editor" | "viewer">>;
type Test5 = Expect<Equal<BrowserName, "chromium" | "firefox" | "webkit">>;
type Test6 = Expect<Equal<IdOrRoles, string | ("admin" | "editor" | "viewer")[]>>;

const browser: BrowserName = "webkit";
console.log(`Running on ${browser}; supported: ${BROWSERS.join(", ")}`);
```

```bash
Running on webkit; supported: chromium, firefox, webkit
```

`(typeof BROWSERS)[number]` reads as "the type of any element at a numeric index of `BROWSERS`". Because of `as const`, that is the union of the three literal values. The runtime array and the type now come from the same line.

---

### 7.2 Mapped Types

#### The Base Syntax

**Concept.** A **mapped type** builds a new object type by walking through a union of keys, like a `for...of` loop that produces properties:

```ts
// src/module-7/mapped-shape.ts
// The shape of every mapped type.
type Mapped<T> = { [K in keyof T]: T[K] };
```

Read it as: "for each key `K` in `keyof T`, create a property `K` whose type is `T[K]`". This one copies `T` unchanged; changing the right side or the modifiers produces new types.

**Under the hood.** A mapped type over `keyof T` is called **homomorphic**: TypeScript knows it maps the properties of `T`, so it **preserves** their modifiers (`readonly` and `?`) automatically, and it maps arrays and tuples to arrays and tuples instead of to objects.

```ts
// src/module-7/mapped-basics.ts
import type { Equal, Expect } from "./type-assertions.ts";

type TestRun = {
  readonly id: string;
  title: string;
  durationMs?: number;
};

// Copy: modifiers are preserved.
type Copy<T> = { [K in keyof T]: T[K] };
type Test1 = Expect<Equal<Copy<TestRun>, TestRun>>;

// Change every property type: here, to a validation function.
// "-?" (next section) makes every validator required, even for optional fields.
type Validators<T> = { [K in keyof T]-?: (value: T[K]) => boolean };

const runValidators: Validators<TestRun> = {
  id: (value: string): boolean => value.length > 0,
  title: (value: string): boolean => value.trim() !== "",
  durationMs: (value: number | undefined): boolean => value === undefined || value >= 0,
};

console.log(runValidators.id("run-1"), runValidators.durationMs(-5));
```

```bash
true false
```

`Validators<TestRun>` forces you to write a validator for **every** field: if someone adds a field to `TestRun`, the `runValidators` object stops compiling until the new validator exists.

> **Note:** Without `-?`, the mapped type would copy the `?` of `durationMs`, so its validator would be optional, and calling `runValidators.durationMs(-5)` would fail with `error TS2722: Cannot invoke an object which is possibly 'undefined'`. With `-?`, the validator property is required. Its parameter is still `T[K]`, which for the optional `durationMs` is `number | undefined`, so the validator must handle a missing duration.

#### Modifiers: `+readonly`, `-readonly`, `+?`, `-?`

A mapped type can add (`+`) or remove (`-`) the two property modifiers. Writing `readonly` or `?` alone means `+readonly` or `+?`.

```ts
// src/module-7/mapped-modifiers.ts
import type { Equal, Expect } from "./type-assertions.ts";

type Config = {
  readonly baseUrl: string;
  retries?: number;
};

type Mutable<T> = { -readonly [K in keyof T]: T[K] };
type Frozen<T> = { +readonly [K in keyof T]: T[K] };
type AllRequired<T> = { [K in keyof T]-?: T[K] };
type AllOptional<T> = { [K in keyof T]+?: T[K] };

type Test1 = Expect<Equal<Mutable<Config>, { baseUrl: string; retries?: number }>>;
type Test2 = Expect<Equal<Frozen<Config>, { readonly baseUrl: string; readonly retries?: number }>>;
type Test3 = Expect<Equal<AllRequired<Config>, { readonly baseUrl: string; retries: number }>>;
type Test4 = Expect<Equal<AllOptional<Config>, { readonly baseUrl?: string; retries?: number }>>;

const resolved: AllRequired<Config> = { baseUrl: "https://staging.example.com", retries: 2 };
// @ts-expect-error: TS2540, baseUrl is still readonly
resolved.baseUrl = "https://prod.example.com";
console.log(resolved.retries);
```

```bash
2
```

(The `@ts-expect-error` line still runs, because `readonly` exists only at compile time.)

Notice in `Test3`: `-?` removes the `?` **and** the `undefined` it implied, so `retries` becomes a plain `number`.

#### Key Remapping With `as`

**Concept.** After `in keyof T`, an `as` clause gives each property a **new name**. The new name can be computed with a template literal type (section 7.5). If the `as` clause produces `never`, the property is **removed**.

```ts
// src/module-7/key-remapping.ts
import type { Equal, Expect } from "./type-assertions.ts";

type Product = { name: string; price: number; inStock: boolean };

// Rename: "name" -> "getName", and so on. Capitalize is built into TypeScript.
// "string & K" keeps only string keys: keyof can also contain number and symbol keys.
type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };

type ProductGetters = Getters<Product>;
type Test1 = Expect<
  Equal<ProductGetters, { getName: () => string; getPrice: () => number; getInStock: () => boolean }>
>;

// Filter: keep only the properties whose type is number.
type NumberFieldsOnly<T> = { [K in keyof T as T[K] extends number ? K : never]: T[K] };
type Test2 = Expect<Equal<NumberFieldsOnly<Product>, { price: number }>>;

// The runtime part: a function that really creates the getters.
function createGetters<T extends object>(source: T): Getters<T> {
  const result: { [key: string]: () => unknown } = {};
  for (const key of Object.keys(source)) {
    const getterName: string = `get${key.charAt(0).toUpperCase()}${key.slice(1)}`;
    result[getterName] = (): unknown => source[key as keyof T];
  }
  // The compiler cannot follow the string manipulation above, so we state the result type.
  return result as Getters<T>;
}

const product: ProductGetters = createGetters({ name: "Laptop", price: 1299, inStock: true });
console.log(product.getName(), product.getPrice(), product.getInStock());
```

```bash
Laptop 1299 true
```

> **Note:** The `as Getters<T>` assertion is a deliberate boundary: runtime code builds the object with strings, and the type-level code describes the result. Keep such assertions in one small, tested function, never scattered across tests.

#### Flattening Intersections With `Simplify`

```ts
// src/module-7/simplify.ts
import type { Equal, Expect } from "./type-assertions.ts";

type WithId = { id: string };
type WithTimestamps = { createdAt: string; updatedAt: string };

type Combined = WithId & WithTimestamps;

// A mapped type walks every key of the intersection and rebuilds a single object.
type Simplify<T> = { [K in keyof T]: T[K] } & {};

// @ts-expect-error: TS2344, an intersection is not identical to a single object type
type Test1 = Expect<Equal<Combined, { id: string; createdAt: string; updatedAt: string }>>;
type Test2 = Expect<Equal<Simplify<Combined>, { id: string; createdAt: string; updatedAt: string }>>;

console.log("Simplify flattens intersections");
```

```bash
Simplify flattens intersections
```

`& {}` forces the editor to display the result as one object instead of the name `Simplify<...>`. Besides making type tests work, `Simplify` makes hover tooltips in VS Code readable.

> **SDET use case:** Mapped types generate the boring, error-prone parts of a framework: a validator for every field of an API model, a getter for every element of a page, a `Partial` version of a model for test data overrides. When the model changes, everything generated from it changes with it.

---

### 7.3 Conditional Types

**Concept.** A **conditional type** chooses between two types depending on a condition:

```ts
// src/module-7/conditional-shape.ts
// The shape of every conditional type.
type Conditional<T> = T extends string ? "text" : "other";
```

`T extends U ? X : Y` reads: "if `T` is assignable to `U`, the result is `X`; otherwise, `Y`". It is the `if`/`else` of the type level.

```ts
// src/module-7/conditional-basics.ts
import type { Equal, Expect } from "./type-assertions.ts";

type Kind<T> = T extends string
  ? "text"
  : T extends number
    ? "number"
    : T extends unknown[]
      ? "list"
      : "other";

type Test1 = Expect<Equal<Kind<"hello">, "text">>;
type Test2 = Expect<Equal<Kind<42>, "number">>;
type Test3 = Expect<Equal<Kind<string[]>, "list">>;
type Test4 = Expect<Equal<Kind<{ id: 1 }>, "other">>;

// A conditional type in a function's return type.
function describe<T>(value: T): Kind<T> {
  if (typeof value === "string") return "text" as Kind<T>;
  if (typeof value === "number") return "number" as Kind<T>;
  if (Array.isArray(value)) return "list" as Kind<T>;
  return "other" as Kind<T>;
}

const kind: "list" = describe([1, 2, 3]);
console.log(kind, describe("x"), describe(7), describe({}));
```

```bash
list text number other
```

**Under the hood.** When `T` is still generic, as inside `describe`, the checker cannot decide the condition, so the conditional type stays **deferred**. That is why the function body needs `as Kind<T>`: TypeScript does not narrow a deferred conditional type from runtime checks. The caller, who passes a concrete value, gets the resolved type.

#### Distributivity Over Unions

**Concept.** When the checked type is a **naked type parameter** (just `T`, not wrapped in anything) and it receives a union, the conditional type is applied to **each member separately**, and the results are joined in a new union. This is **distributivity**.

```ts
// src/module-7/distributive.ts
import type { Equal, Expect } from "./type-assertions.ts";

// Naked T: distributes.
type ToArray<T> = T extends unknown ? T[] : never;
type Test1 = Expect<Equal<ToArray<string | number>, string[] | number[]>>;

// T wrapped in a one-element tuple: does NOT distribute.
type ToArrayNonDistributive<T> = [T] extends [unknown] ? T[] : never;
type Test2 = Expect<Equal<ToArrayNonDistributive<string | number>, (string | number)[]>>;

// Distribution is what makes filtering unions possible.
type TestStatus = "passed" | "failed" | "timedOut" | "skipped" | "interrupted";
type OnlyFailures<S> = S extends "failed" | "timedOut" | "interrupted" ? S : never;
type FailureStatus = OnlyFailures<TestStatus>;
type Test3 = Expect<Equal<FailureStatus, "failed" | "timedOut" | "interrupted">>;

console.log("Distribution checks compiled");
```

```bash
Distribution checks compiled
```

Step by step, `ToArray<string | number>`:

1. Split the union: `ToArray<string> | ToArray<number>`.
2. Evaluate each one: `string[] | number[]`.

With `[T] extends [unknown]`, `T` is no longer naked, so the union stays whole: `(string | number)[]`. The difference matters: `string[] | number[]` is "an array of only strings, or an array of only numbers", while `(string | number)[]` allows mixing.

#### The `never` Surprise

`never` is the **empty union**. A distributive conditional type applied to an empty union produces an empty union, without ever evaluating the condition:

```ts
// src/module-7/is-never.ts
import type { Equal, Expect } from "./type-assertions.ts";

type IsNeverNaive<T> = T extends never ? true : false;
type IsNever<T> = [T] extends [never] ? true : false;

// The naive version returns never, not true: there were no members to distribute over.
type Test1 = Expect<Equal<IsNeverNaive<never>, never>>;
type Test2 = Expect<Equal<IsNever<never>, true>>;
type Test3 = Expect<Equal<IsNever<string>, false>>;

console.log("IsNever needs the tuple wrapper");
```

```bash
IsNever needs the tuple wrapper
```

> **SDET use case:** Conditional types let one helper adapt to its input: a `waitForResponse` wrapper that returns parsed JSON for JSON endpoints and text for others, or a fixture that exists only for authenticated test projects. Distribution lets you derive sub-unions, such as "only the failure statuses", from one central union.

---

### 7.4 The `infer` Operator

**Concept.** Inside the condition of a conditional type, `infer X` declares a **type variable** that the checker fills in by pattern matching. Think of it as a capturing group in a regular expression (Module 2), but for types: "if `T` has this shape, capture this part of it as `X`".

```ts
// src/module-7/infer-basics.ts
import type { Equal, Expect } from "./type-assertions.ts";

// Unwrap a promise: capture what is inside.
type UnwrapPromise<T> = T extends Promise<infer Inner> ? Inner : T;
type Test1 = Expect<Equal<UnwrapPromise<Promise<string>>, string>>;
type Test2 = Expect<Equal<UnwrapPromise<number>, number>>;

// The element type of an array.
type ElementOf<T> = T extends (infer Item)[] ? Item : never;
type Test3 = Expect<Equal<ElementOf<("chromium" | "firefox")[]>, "chromium" | "firefox">>;

// A function's return type and parameters.
type ReturnOf<T> = T extends (...args: never[]) => infer Result ? Result : never;
type ParamsOf<T> = T extends (...args: infer Params) => unknown ? Params : never;

async function fetchOrder(orderId: string, includeItems: boolean): Promise<{ id: string; total: number }> {
  return { id: orderId, total: includeItems ? 59.99 : 0 };
}

type Test4 = Expect<Equal<ReturnOf<typeof fetchOrder>, Promise<{ id: string; total: number }>>>;
type Test5 = Expect<Equal<ParamsOf<typeof fetchOrder>, [orderId: string, includeItems: boolean]>>;

// Combined: the data the function resolves to.
type Order = UnwrapPromise<ReturnOf<typeof fetchOrder>>;
type Test6 = Expect<Equal<Order, { id: string; total: number }>>;

// infer with a constraint: capture a numeric literal from a string.
type ParseInt<T extends string> = T extends `${infer N extends number}` ? N : never;
type Test7 = Expect<Equal<ParseInt<"42">, 42>>;
type Test8 = Expect<Equal<ParseInt<"abc">, never>>;

const order: Order = await fetchOrder("A-1001", true);
console.log(order);
```

```bash
{ id: 'A-1001', total: 59.99 }
```

**Under the hood.** For `infer`, the checker compares the type against the pattern and records which type would make it match at each `infer` position. If the type does not fit the pattern, the false branch is chosen. `(...args: never[]) => infer Result` accepts any function: `never` is assignable to every parameter type, so every function signature fits.

> **SDET use case: types that follow the API client.** If tests declare `type Order = { id: string; total: number }` by hand, it drifts away from the real client. With `Awaited<ReturnType<typeof fetchOrder>>` (the built-in versions of `UnwrapPromise` and `ReturnOf`), the test's type **is** whatever the client returns; when the client changes, every test that uses it is re-checked.

---

### 7.5 Template Literal Types

**Concept.** A **template literal type** uses the same backtick syntax as template strings, but at the type level. It describes a **set of strings** with a specific shape.

```ts
// src/module-7/template-literal-basics.ts
import type { Equal, Expect } from "./type-assertions.ts";

// A shape: any string that starts with /api/v1/.
type ApiV1Route = `/api/v1/${string}`;

const usersRoute: ApiV1Route = "/api/v1/users";
// @ts-expect-error: TS2322, "/api/v2/users" does not have the shape
const wrongVersion: ApiV1Route = "/api/v2/users";

// Unions inside a template produce every combination.
type Method = "GET" | "POST";
type Resource = "users" | "orders";
type Endpoint = `${Method} /api/v1/${Resource}`;
type Test1 = Expect<
  Equal<Endpoint, "GET /api/v1/users" | "GET /api/v1/orders" | "POST /api/v1/users" | "POST /api/v1/orders">
>;

// Built-in string manipulation types.
type Test2 = Expect<Equal<Uppercase<"get">, "GET">>;
type Test3 = Expect<Equal<Lowercase<"POST">, "post">>;
type Test4 = Expect<Equal<Capitalize<"click">, "Click">>;
type Test5 = Expect<Equal<Uncapitalize<"Submit">, "submit">>;

// Event handler names: "click" | "submit" -> "onClick" | "onSubmit".
type DomEvent = "click" | "submit" | "keydown";
type HandlerName = `on${Capitalize<DomEvent>}`;
type Test6 = Expect<Equal<HandlerName, "onClick" | "onSubmit" | "onKeydown">>;

// Test locator strings.
type TestIdSelector = `[data-testid="${string}"]`;
const loginSelector: TestIdSelector = '[data-testid="login"]';
// @ts-expect-error: TS2322, a CSS id is not a test ID selector
const cssSelector: TestIdSelector = "#login";

console.log(usersRoute, loginSelector);
```

```bash
/api/v1/users [data-testid="login"]
```

The `@ts-expect-error` lines report:

```bash
error TS2322: Type '"/api/v2/users"' is not assignable to type '`/api/v1/${string}`'.
error TS2322: Type '"#login"' is not assignable to type '`[data-testid="${string}"]`'.
```

> **Note:** `Uppercase`, `Lowercase`, `Capitalize` and `Uncapitalize` are **intrinsic** types: they are implemented inside the compiler, not written in TypeScript, because the type language has no way to change the case of a character.

#### Parsing Strings at the Type Level

`infer` also works inside template literal types, which lets the checker **parse** a string literal. This route builder extracts parameter names from a route pattern, so a missing or misspelled parameter is a compile error:

```ts
// src/module-7/typed-routes.ts
import type { Equal, Expect } from "./type-assertions.ts";

// "/users/:userId/orders/:orderId" -> "userId" | "orderId"
type RouteParamNames<Route extends string> = Route extends `${string}:${infer Param}/${infer Rest}`
  ? Param | RouteParamNames<`/${Rest}`>
  : Route extends `${string}:${infer Param}`
    ? Param
    : never;

type RouteParams<Route extends string> = { [K in RouteParamNames<Route>]: string };

type Test1 = Expect<Equal<RouteParamNames<"/users/:userId/orders/:orderId">, "userId" | "orderId">>;
type Test2 = Expect<Equal<RouteParams<"/users/:userId">, { userId: string }>>;
type Test3 = Expect<Equal<RouteParamNames<"/health">, never>>;

function buildPath<Route extends string>(route: Route, params: RouteParams<Route>): string {
  const values: { [name: string]: string } = params;
  return route.replace(/:(\w+)/g, (_match: string, name: string): string => {
    const value: string | undefined = values[name];
    if (value === undefined) throw new Error(`Missing route parameter: ${name}`);
    return encodeURIComponent(value);
  });
}

console.log(buildPath("/users/:userId/orders/:orderId", { userId: "42", orderId: "A-1001" }));
console.log(buildPath("/health", {}));

try {
  // @ts-expect-error: TS2561, "orderID" is misspelled (the route expects orderId)
  buildPath("/users/:userId/orders/:orderId", { userId: "42", orderID: "A-1001" });
} catch (error) {
  if (error instanceof Error) console.log(`Runtime: ${error.message}`);
}
```

```bash
/users/42/orders/A-1001
/health
Runtime: Missing route parameter: orderId
```

Step by step, for `"/users/:userId/orders/:orderId"`:

1. The first pattern matches: everything up to the first `:` is `${string}`, `Param` = `"userId"`, `Rest` = `"orders/:orderId"`.
2. The type recurses with `"/orders/:orderId"`. The first pattern no longer matches (no `/` after the parameter), so the second one does: `Param` = `"orderId"`.
3. The result is the union `"userId" | "orderId"`.

> **Note:** The misspelled call still runs at runtime, where it throws `Missing route parameter: orderId`. With the error comment removed, `npx tsc` catches the typo before anything runs, which is the whole point.

> **SDET use case:** API test suites call dozens of endpoints. Typed routes, typed event names and typed test ID selectors turn whole categories of typos (a misspelled path parameter, a `data-testid` with the wrong prefix) from runtime 404s and "element not found" timeouts into instant compile errors.

---

### 7.6 Re-implementing the Utility Types From Scratch

TypeScript ships with **utility types**, generic types you have used since Module 4. They are not magic: almost all of them are a few lines of the type-level code you just learned. Writing them yourself is the best way to master that code.

Each implementation below uses a `My` prefix so it does not clash with the built-in, and a type test proves it produces exactly the same result.

```ts
// src/module-7/my-utility-types.ts
import type { Equal, Expect } from "./type-assertions.ts";

type User = {
  readonly id: string;
  name: string;
  email?: string;
};

// Partial: every property optional.
type MyPartial<T> = { [K in keyof T]?: T[K] };

// Required: remove every ? (and the undefined it implies).
type MyRequired<T> = { [K in keyof T]-?: T[K] };

// Readonly: every property readonly.
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };

// Pick: keep only the listed keys. "K extends keyof T" rejects keys that do not exist.
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };

// Record: an object with keys K, all of type V. "keyof any" is string | number | symbol.
type MyRecord<K extends keyof any, V> = { [P in K]: V };

// Exclude: remove from union T the members assignable to U (distributive).
type MyExclude<T, U> = T extends U ? never : T;

// Extract: keep from union T only the members assignable to U (distributive).
type MyExtract<T, U> = T extends U ? T : never;

// Omit: Pick every key except the listed ones.
type MyOmit<T, K extends keyof any> = MyPick<T, MyExclude<keyof T, K>>;

// NonNullable: remove null and undefined.
type MyNonNullable<T> = T extends null | undefined ? never : T;

// ReturnType and Parameters: infer from a function type.
type MyReturnType<T extends (...args: never[]) => unknown> = T extends (...args: never[]) => infer R ? R : never;
type MyParameters<T extends (...args: never[]) => unknown> = T extends (...args: infer P) => unknown ? P : never;

// Awaited: unwrap promises recursively (a promise of a promise of X is X).
type MyAwaited<T> = T extends PromiseLike<infer Inner> ? MyAwaited<Inner> : T;

function login(email: string, rememberMe?: boolean): Promise<{ token: string }> {
  return Promise.resolve({ token: rememberMe === true ? `long-${email}` : `short-${email}` });
}

type Tests = [
  Expect<Equal<MyPartial<User>, Partial<User>>>,
  Expect<Equal<MyRequired<User>, Required<User>>>,
  Expect<Equal<MyReadonly<User>, Readonly<User>>>,
  Expect<Equal<MyPick<User, "id" | "name">, Pick<User, "id" | "name">>>,
  Expect<Equal<MyRecord<"chromium" | "firefox", boolean>, Record<"chromium" | "firefox", boolean>>>,
  Expect<Equal<MyExclude<"a" | "b" | "c", "a">, Exclude<"a" | "b" | "c", "a">>>,
  Expect<Equal<MyExtract<string | number | boolean, string | boolean>, Extract<string | number | boolean, string | boolean>>>,
  Expect<Equal<MyOmit<User, "email">, Omit<User, "email">>>,
  Expect<Equal<MyNonNullable<string | null | undefined>, NonNullable<string | null | undefined>>>,
  Expect<Equal<MyReturnType<typeof login>, ReturnType<typeof login>>>,
  Expect<Equal<MyParameters<typeof login>, Parameters<typeof login>>>,
  Expect<Equal<MyAwaited<Promise<Promise<number>>>, Awaited<Promise<Promise<number>>>>>,
];

const session: MyAwaited<MyReturnType<typeof login>> = await login("qa@example.com", true);
console.log(session.token);
```

```bash
long-qa@example.com
```

`type Tests = [...]` groups many type tests in one tuple: if any element is `Expect<false>`, the whole file fails to compile.

**What each implementation teaches:**

| Utility | Technique | Key detail |
|---|---|---|
| `Partial`, `Required`, `Readonly` | Mapped type with modifiers | Homomorphic: other modifiers are preserved |
| `Pick` | Mapped type over a subset of keys | `K extends keyof T` rejects non-existent keys |
| `Record` | Mapped type over any key union | Not tied to an existing type |
| `Exclude`, `Extract` | Distributive conditional type | Works member by member on a union |
| `Omit` | `Pick` + `Exclude` | Composition of two utilities |
| `NonNullable` | Distributive conditional type | The built-in is now written as `T & {}`; both give the same results on concrete types |
| `ReturnType`, `Parameters` | `infer` on a function type | `never[]` parameters accept any function |
| `Awaited` | Recursive `infer` | Unwraps nested promises |

> **Note: `Omit` does not check its keys.** Look at the constraint: `K extends keyof any`, not `K extends keyof T`. The built-in `Omit` is defined the same way, so `Omit<User, "emial">` compiles silently and omits nothing. A stricter version is a one-line change, `type StrictOmit<T, K extends keyof T> = Omit<T, K>`, and Exercise 9 asks you to prove the difference with type tests.

> **Note:** The real `Awaited` also handles objects that are not promises but have a `then` method ("thenables"), and keeps `null` and `undefined` unchanged. `MyAwaited` covers the common case: real promises, nested or not.

---

### Module 7 Exercises

Ten type-engineering exercises. Each solution file contains its own type tests (verified by `npx tsc`) and, where there is runtime code, `assert` checks (verified by `npx tsx`). All solutions import `Equal` and `Expect` from `./type-assertions.ts` (section 7.0).

#### Exercise 1: `DeepReadonly`

Write `DeepReadonly<T>`, which makes every property readonly at **every** level of nesting. Arrays must become `readonly` arrays of deeply readonly elements, and functions must stay unchanged.

**Expected results**, for this type:

```ts
// src/module-7/exercise-1-model.ts
export type TestConfig = {
  baseUrl: string;
  retries: number;
  browsers: { name: string; headless: boolean }[];
  reporter: { type: string; options: { outputDir: string } };
  onFailure: (testName: string) => void;
};
```

| Check | Expected |
|---|---|
| `DeepReadonly<TestConfig>["reporter"]["options"]` | `{ readonly outputDir: string }` |
| `DeepReadonly<TestConfig>["browsers"]` | `readonly { readonly name: string; readonly headless: boolean }[]` |
| `DeepReadonly<TestConfig>["onFailure"]` | `(testName: string) => void` |
| Assigning `config.reporter.options.outputDir = "x"` | Compile error `TS2540` |
| Calling `config.browsers.push(...)` | Compile error `TS2339` |

<details>
<summary>Solution</summary>

```ts
// src/module-7/exercise-1.ts
import type { Equal, Expect } from "./type-assertions.ts";
import type { TestConfig } from "./exercise-1-model.ts";

type DeepReadonly<T> = T extends (...args: never[]) => unknown
  ? T // Functions stay unchanged.
  : T extends readonly (infer Item)[]
    ? readonly DeepReadonly<Item>[] // Arrays: readonly array of deeply readonly items.
    : T extends object
      ? { readonly [K in keyof T]: DeepReadonly<T[K]> } // Objects: recurse into every property.
      : T; // Primitives stay unchanged.

type Frozen = DeepReadonly<TestConfig>;

type Tests = [
  Expect<Equal<Frozen["reporter"]["options"], { readonly outputDir: string }>>,
  Expect<Equal<Frozen["browsers"], readonly { readonly name: string; readonly headless: boolean }[]>>,
  Expect<Equal<Frozen["onFailure"], (testName: string) => void>>,
  Expect<Equal<Frozen["retries"], number>>,
];

const config: Frozen = {
  baseUrl: "https://staging.example.com",
  retries: 2,
  browsers: [{ name: "chromium", headless: true }],
  reporter: { type: "html", options: { outputDir: "reports" } },
  onFailure: (testName: string): void => console.log(`Failed: ${testName}`),
};

// @ts-expect-error: TS2540, outputDir is readonly at the deepest level
config.reporter.options.outputDir = "other";
// @ts-expect-error: TS2339, push does not exist on a readonly array
config.browsers.push({ name: "webkit", headless: false });

console.log("DeepReadonly protects every level");
```

The order of the checks matters: functions are objects too, so they must be handled **before** the `T extends object` branch, or `DeepReadonly` would turn them into objects with readonly properties and they would no longer be callable.

</details>

#### Exercise 2: `DeepPartial` and a Test Data Builder

Test data builders create a valid default object and let each test override only what it cares about, even deep inside the object.

1. Write `DeepPartial<T>`: every property optional at every level (arrays are replaced as a whole, not merged).
2. Write `buildUser(overrides: DeepPartial<User>): User`, which merges the overrides into a default user, including the nested `address`.

```ts
// src/module-7/exercise-2-model.ts
export type User = {
  id: string;
  name: string;
  roles: string[];
  address: { city: string; zip: string; country: string };
};
```

**Expected results:**

| Call | Result |
|---|---|
| `buildUser({})` | The default user: `{ id: "user-1", name: "Ana", roles: ["viewer"], address: { city: "Madrid", zip: "28001", country: "ES" } }` |
| `buildUser({ address: { city: "Lisbon" } })` | The default user with `address.city` = `"Lisbon"`, and the default `zip` and `country` kept |
| `buildUser({ roles: ["admin"] })` | `roles` = `["admin"]` |
| `buildUser({ address: { street: "x" } })` | Compile error `TS2353` |

<details>
<summary>Solution</summary>

```ts
// src/module-7/exercise-2.ts
import assert from "node:assert/strict";
import type { Equal, Expect } from "./type-assertions.ts";
import type { User } from "./exercise-2-model.ts";

type DeepPartial<T> = T extends unknown[]
  ? T // Arrays are replaced as a whole.
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T;

type Tests = [
  Expect<Equal<DeepPartial<User>["address"], { city?: string; zip?: string; country?: string } | undefined>>,
  Expect<Equal<DeepPartial<User>["roles"], string[] | undefined>>,
];

function defaultUser(): User {
  return { id: "user-1", name: "Ana", roles: ["viewer"], address: { city: "Madrid", zip: "28001", country: "ES" } };
}

function buildUser(overrides: DeepPartial<User>): User {
  const base: User = defaultUser();
  return {
    ...base,
    ...overrides,
    // The spread above would replace the whole address; merge it explicitly instead.
    address: { ...base.address, ...overrides.address },
    roles: overrides.roles ?? base.roles,
  } as User;
}

assert.deepEqual(buildUser({}), defaultUser());
assert.deepEqual(buildUser({ address: { city: "Lisbon" } }).address, { city: "Lisbon", zip: "28001", country: "ES" });
assert.deepEqual(buildUser({ roles: ["admin"] }).roles, ["admin"]);

// @ts-expect-error: TS2353, "street" does not exist in the address type
buildUser({ address: { street: "x" } });

console.log("buildUser merges deep overrides");
```

- `...base` is the **spread operator** for objects (Module 4): it copies every property of `base` into the new object. Later properties overwrite earlier ones.
- Why `as User`: TypeScript computes the merged type from `DeepPartial<User>`, whose properties are optional, so it cannot prove that the result has every required property, even though `base` guarantees it. This is the single, controlled assertion in the builder.

</details>

#### Exercise 3: `PickByValue` and `OmitByValue`

Write `PickByValue<T, V>`, which keeps only the properties whose type is assignable to `V`, and `OmitByValue<T, V>`, which removes them. Use key remapping with `as`.

```ts
// src/module-7/exercise-3-model.ts
export type SignupForm = {
  email: string;
  password: string;
  age: number;
  acceptsTerms: boolean;
  newsletter?: boolean;
  referralCode?: string;
};
```

**Expected results:**

| Type | Result |
|---|---|
| `PickByValue<SignupForm, string>` | `{ email: string; password: string }` |
| `PickByValue<SignupForm, boolean>` | `{ acceptsTerms: boolean }` |
| `PickByValue<SignupForm, boolean \| undefined>` | `{ acceptsTerms: boolean; newsletter?: boolean }` |
| `OmitByValue<SignupForm, string \| undefined>` | `{ age: number; acceptsTerms: boolean; newsletter?: boolean }` |

<details>
<summary>Solution</summary>

```ts
// src/module-7/exercise-3.ts
import type { Equal, Expect } from "./type-assertions.ts";
import type { SignupForm } from "./exercise-3-model.ts";

type PickByValue<T, V> = { [K in keyof T as T[K] extends V ? K : never]: T[K] };
type OmitByValue<T, V> = { [K in keyof T as T[K] extends V ? never : K]: T[K] };

type Tests = [
  Expect<Equal<PickByValue<SignupForm, string>, { email: string; password: string }>>,
  Expect<Equal<PickByValue<SignupForm, boolean>, { acceptsTerms: boolean }>>,
  Expect<Equal<PickByValue<SignupForm, boolean | undefined>, { acceptsTerms: boolean; newsletter?: boolean }>>,
  Expect<Equal<OmitByValue<SignupForm, string | undefined>, { age: number; acceptsTerms: boolean; newsletter?: boolean }>>,
];

// A practical use: the checkbox fields of the form, derived from the model.
type CheckboxFields = keyof PickByValue<SignupForm, boolean | undefined>;
const checkboxes: CheckboxFields[] = ["acceptsTerms", "newsletter"];
console.log(`Checkboxes to toggle: ${checkboxes.join(", ")}`);
```

Optional properties need care: with `strict`, the type of `T["newsletter"]` is `boolean | undefined`, which is **not** assignable to `boolean`. That is why `PickByValue<SignupForm, boolean>` excludes `newsletter`. The `as` clause keeps modifiers, because the mapped type is still homomorphic (`K in keyof T`).

</details>

#### Exercise 4: Typed Accessors

Write `Accessors<T>`, which produces a getter `get{Key}(): T[Key]` and a setter `set{Key}(value: T[Key]): void` for each string key of `T`. Then write a runtime function `createAccessors<T extends object>(initial: T): Accessors<T>` whose getters and setters read and write a private copy of `initial`.

**Expected results**, with `const page = createAccessors({ title: "Home", visits: 0 })`:

| Code | Result |
|---|---|
| `page.getTitle()` | `"Home"` |
| `page.setVisits(3); page.getVisits()` | `3` |
| `page.setTitle(42)` | Compile error `TS2345` |
| `page.getUrl()` | Compile error `TS2339` |
| `keyof Accessors<{ title: string }>` | `"getTitle" \| "setTitle"` |

<details>
<summary>Solution</summary>

```ts
// src/module-7/exercise-4.ts
import assert from "node:assert/strict";
import type { Equal, Expect } from "./type-assertions.ts";

type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };
type Setters<T> = { [K in keyof T as `set${Capitalize<string & K>}`]: (value: T[K]) => void };
type Accessors<T> = Getters<T> & Setters<T>;

type Tests = [
  Expect<Equal<keyof Accessors<{ title: string }>, "getTitle" | "setTitle">>,
  Expect<Equal<Accessors<{ visits: number }>["setVisits"], (value: number) => void>>,
];

function capitalize(text: string): string {
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}`;
}

function createAccessors<T extends object>(initial: T): Accessors<T> {
  // A private copy: the caller's object is never modified.
  // Object.entries + Object.fromEntries copy the properties into a plain string-keyed object.
  const state: { [key: string]: unknown } = Object.fromEntries(Object.entries(initial));
  const accessors: { [name: string]: (...args: unknown[]) => unknown } = {};

  for (const key of Object.keys(state)) {
    accessors[`get${capitalize(key)}`] = (): unknown => state[key];
    accessors[`set${capitalize(key)}`] = (value: unknown): void => {
      state[key] = value;
    };
  }
  return accessors as Accessors<T>;
}

const page = createAccessors({ title: "Home", visits: 0 });
assert.equal(page.getTitle(), "Home");
page.setVisits(3);
assert.equal(page.getVisits(), 3);

// @ts-expect-error: TS2345, a number is not a valid title
page.setTitle(42);
// @ts-expect-error: TS2339, there is no "url" property, so there is no getUrl
assert.throws(() => page.getUrl());

console.log("Accessors are generated and typed");
```

`assert.throws(() => page.getUrl())` documents the runtime side too: without the type error, the call would fail with `TypeError: page.getUrl is not a function`.

</details>

#### Exercise 5: Route Parameters With Optional Segments

Extend the route builder from section 7.5. A parameter ending in `?` is optional: `"/search/:query/:page?"`.

1. Write `RouteParams<Route>`, where required parameters are `string` properties and optional ones are optional `string` properties. Use `Simplify` so the result is a single object.
2. Write `buildPath(route, params)`: optional parameters that are not provided are removed together with their `/`.

**Expected results:**

| Type or call | Result |
|---|---|
| `RouteParams<"/search/:query/:page?">` | `{ query: string; page?: string }` |
| `RouteParams<"/users/:id">` | `{ id: string }` |
| `RouteParams<"/health">` | `{}` |
| `buildPath("/search/:query/:page?", { query: "laptop", page: "2" })` | `"/search/laptop/2"` |
| `buildPath("/search/:query/:page?", { query: "laptop" })` | `"/search/laptop"` |
| `buildPath("/search/:query/:page?", { page: "2" })` | Compile error `TS2741` (missing `query`) |

<details>
<summary>Solution</summary>

```ts
// src/module-7/exercise-5.ts
import assert from "node:assert/strict";
import type { Equal, Expect } from "./type-assertions.ts";

type Simplify<T> = { [K in keyof T]: T[K] } & {};

type ParamNames<Route extends string> = Route extends `${string}:${infer Param}/${infer Rest}`
  ? Param | ParamNames<`/${Rest}`>
  : Route extends `${string}:${infer Param}`
    ? Param
    : never;

// Split the names: "page?" is optional, "query" is required.
type RequiredNames<Name extends string> = Name extends `${string}?` ? never : Name;
type OptionalNames<Name extends string> = Name extends `${infer Base}?` ? Base : never;

type RouteParams<Route extends string> = Simplify<
  { [K in RequiredNames<ParamNames<Route>>]: string } & { [K in OptionalNames<ParamNames<Route>>]?: string }
>;

type Tests = [
  Expect<Equal<RouteParams<"/search/:query/:page?">, { query: string; page?: string }>>,
  Expect<Equal<RouteParams<"/users/:id">, { id: string }>>,
  Expect<Equal<RouteParams<"/health">, {}>>,
];

function buildPath<Route extends string>(route: Route, params: RouteParams<Route>): string {
  const values: { [name: string]: string | undefined } = params;
  return route.replace(/\/:(\w+)(\??)/g, (_match: string, name: string, optionalMark: string): string => {
    const value: string | undefined = values[name];
    if (value === undefined) {
      if (optionalMark === "?") return ""; // Drop the optional segment, including its "/".
      throw new Error(`Missing route parameter: ${name}`);
    }
    return `/${encodeURIComponent(value)}`;
  });
}

assert.equal(buildPath("/search/:query/:page?", { query: "laptop", page: "2" }), "/search/laptop/2");
assert.equal(buildPath("/search/:query/:page?", { query: "laptop" }), "/search/laptop");
assert.equal(buildPath("/users/:id", { id: "A 1" }), "/users/A%201");

// @ts-expect-error: TS2741, the required "query" parameter is missing
assert.throws(() => buildPath("/search/:query/:page?", { page: "2" }));

console.log("Optional route parameters are supported");
```

`RequiredNames` and `OptionalNames` are distributive conditional types: they process each name of the union separately, so one route can mix both kinds.

</details>

#### Exercise 6: A Typed Event Handler Map

A test reporter emits events. Each event has its own payload type:

```ts
// src/module-7/exercise-6-model.ts
export type ReporterEvents = {
  testStart: { title: string };
  testEnd: { title: string; status: "passed" | "failed"; durationMs: number };
  runEnd: { total: number; failed: number };
};
```

1. Write `EventHandlers<Events>`: for each event `name`, an **optional** handler property `on{Name}` that receives that event's payload.
2. Write `emit(handlers, eventName, payload)`, typed so that the payload must match the event name.
3. Collect the output of a small simulated run.

**Expected results:**

| Check | Expected |
|---|---|
| `keyof EventHandlers<ReporterEvents>` | `"onTestStart" \| "onTestEnd" \| "onRunEnd"` |
| Type of the `onTestEnd` handler | `((payload: { title: string; status: "passed" \| "failed"; durationMs: number }) => void) \| undefined` |
| `emit(handlers, "runEnd", { total: 2 })` | Compile error `TS2741` (missing `failed`) |
| The simulated run's log | `["start: login", "end: login passed", "summary: 1/1 passed"]` |

<details>
<summary>Solution</summary>

```ts
// src/module-7/exercise-6.ts
import assert from "node:assert/strict";
import type { Equal, Expect } from "./type-assertions.ts";
import type { ReporterEvents } from "./exercise-6-model.ts";

type EventHandlers<Events> = {
  [K in keyof Events as `on${Capitalize<string & K>}`]?: (payload: Events[K]) => void;
};

type Tests = [
  Expect<Equal<keyof EventHandlers<ReporterEvents>, "onTestStart" | "onTestEnd" | "onRunEnd">>,
  Expect<
    Equal<
      EventHandlers<ReporterEvents>["onTestEnd"],
      ((payload: { title: string; status: "passed" | "failed"; durationMs: number }) => void) | undefined
    >
  >,
];

function emit<Name extends keyof ReporterEvents & string>(
  handlers: EventHandlers<ReporterEvents>,
  eventName: Name,
  payload: ReporterEvents[Name],
): void {
  const handlerName: string = `on${eventName.charAt(0).toUpperCase()}${eventName.slice(1)}`;
  const handler: unknown = (handlers as { [name: string]: unknown })[handlerName];
  if (typeof handler === "function") {
    handler(payload);
  }
}

const log: string[] = [];
const handlers: EventHandlers<ReporterEvents> = {
  onTestStart: (payload) => log.push(`start: ${payload.title}`),
  onTestEnd: (payload) => log.push(`end: ${payload.title} ${payload.status}`),
  onRunEnd: (payload) => log.push(`summary: ${payload.total - payload.failed}/${payload.total} passed`),
};

emit(handlers, "testStart", { title: "login" });
emit(handlers, "testEnd", { title: "login", status: "passed", durationMs: 1200 });
emit(handlers, "runEnd", { total: 1, failed: 0 });
// @ts-expect-error: TS2741, the runEnd payload is missing "failed"
emit(handlers, "runEnd", { total: 2 });

assert.deepEqual(log.slice(0, 3), ["start: login", "end: login passed", "summary: 1/1 passed"]);
console.log(log.slice(0, 3).join(" | "));
```

```bash
start: login | end: login passed | summary: 1/1 passed
```

- The handler parameters (`(payload) => ...`) need no annotation: TypeScript infers each one from `EventHandlers<ReporterEvents>` (**contextual typing**).
- `Name extends keyof ReporterEvents & string` ties the two arguments together: once `eventName` is `"runEnd"`, `payload` must be `ReporterEvents["runEnd"]`.
- The `@ts-expect-error` call still runs and adds a fourth line to `log` (with `NaN`), which is why the assertion compares only the first three entries.

</details>

#### Exercise 7: Parsing Endpoint Strings

API contracts are often listed as strings such as `"GET /api/v1/users/:id"`. Write:

1. `type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"`.
2. `Endpoint`: a template literal type for `` `${HttpMethod} /api/v1/${string}` ``.
3. `MethodOf<E>` and `PathOf<E>`, which extract the method and the path from an endpoint string with `infer`.
4. `EndpointsByMethod<List, M>`: given a union of endpoints, keep only those with method `M`.

**Expected results:**

| Type | Result |
|---|---|
| `MethodOf<"DELETE /api/v1/users/:id">` | `"DELETE"` |
| `PathOf<"GET /api/v1/orders">` | `"/api/v1/orders"` |
| `EndpointsByMethod<"GET /api/v1/a" \| "POST /api/v1/b" \| "GET /api/v1/c", "GET">` | `"GET /api/v1/a" \| "GET /api/v1/c"` |
| `const e: Endpoint = "FETCH /api/v1/users"` | Compile error `TS2322` |
| `const e: Endpoint = "GET /api/v2/users"` | Compile error `TS2322` |

<details>
<summary>Solution</summary>

```ts
// src/module-7/exercise-7.ts
import assert from "node:assert/strict";
import type { Equal, Expect } from "./type-assertions.ts";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
type Endpoint = `${HttpMethod} /api/v1/${string}`;

type MethodOf<E extends Endpoint> = E extends `${infer M extends HttpMethod} ${string}` ? M : never;
type PathOf<E extends Endpoint> = E extends `${HttpMethod} ${infer P}` ? P : never;

// Distributive: each endpoint in the union is checked separately.
type EndpointsByMethod<List extends Endpoint, M extends HttpMethod> = List extends `${M} ${string}` ? List : never;

type Tests = [
  Expect<Equal<MethodOf<"DELETE /api/v1/users/:id">, "DELETE">>,
  Expect<Equal<PathOf<"GET /api/v1/orders">, "/api/v1/orders">>,
  Expect<Equal<EndpointsByMethod<"GET /api/v1/a" | "POST /api/v1/b" | "GET /api/v1/c", "GET">, "GET /api/v1/a" | "GET /api/v1/c">>,
];

// @ts-expect-error: TS2322, FETCH is not an HTTP method in the union
const badMethod: Endpoint = "FETCH /api/v1/users";
// @ts-expect-error: TS2322, the path must start with /api/v1/
const badVersion: Endpoint = "GET /api/v2/users";

// Runtime counterpart: split a real endpoint string.
function splitEndpoint<E extends Endpoint>(endpoint: E): { method: MethodOf<E>; path: PathOf<E> } {
  const spaceIndex: number = endpoint.indexOf(" ");
  return {
    method: endpoint.slice(0, spaceIndex) as MethodOf<E>,
    path: endpoint.slice(spaceIndex + 1) as PathOf<E>,
  };
}

const parts = splitEndpoint("PATCH /api/v1/orders/:orderId");
const method: "PATCH" = parts.method;
assert.deepEqual(parts, { method: "PATCH", path: "/api/v1/orders/:orderId" });
console.log(`${method} -> ${parts.path}`);
```

```bash
PATCH -> /api/v1/orders/:orderId
```

`infer M extends HttpMethod` both captures the method and requires it to be one of the five valid methods.

</details>

#### Exercise 8: Resolved Types of an API Client

An API client is an object of async functions. Tests want the **resolved** data type of each method without writing it by hand.

```ts
// src/module-7/exercise-8-client.ts
export const apiClient = {
  async getUser(id: string): Promise<{ id: string; name: string }> {
    return { id, name: "Ana" };
  },
  async listOrders(userId: string, limit: number): Promise<{ orderId: string; userId: string }[]> {
    return Array.from({ length: limit }, (_value: unknown, index: number) => ({ orderId: `A-${index + 1}`, userId }));
  },
  async deleteUser(id: string): Promise<void> {
    console.log(`Deleted ${id}`);
  },
  version: "1.4.0",
};
```

Write:

1. `AsyncMethodNames<T>`: the keys of `T` whose value is a function returning a promise.
2. `ApiResults<T>`: for each async method, its resolved type; other properties are removed.
3. `ApiArgs<T>`: for each async method, its parameter tuple.

**Expected results:**

| Type | Result |
|---|---|
| `AsyncMethodNames<typeof apiClient>` | `"getUser" \| "listOrders" \| "deleteUser"` |
| `ApiResults<typeof apiClient>["getUser"]` | `{ id: string; name: string }` |
| `ApiResults<typeof apiClient>["deleteUser"]` | `void` |
| `ApiArgs<typeof apiClient>["listOrders"]` | `[userId: string, limit: number]` |
| `ApiResults<typeof apiClient>["version"]` | Compile error `TS2339` |

<details>
<summary>Solution</summary>

```ts
// src/module-7/exercise-8.ts
import assert from "node:assert/strict";
import type { Equal, Expect } from "./type-assertions.ts";
import { apiClient } from "./exercise-8-client.ts";

type AnyAsyncFunction = (...args: never[]) => Promise<unknown>;

type AsyncMethodNames<T> = { [K in keyof T]: T[K] extends AnyAsyncFunction ? K : never }[keyof T];

type ApiResults<T> = {
  [K in AsyncMethodNames<T>]: T[K] extends (...args: never[]) => Promise<infer Result> ? Result : never;
};

type ApiArgs<T> = {
  [K in AsyncMethodNames<T>]: T[K] extends (...args: infer Args) => Promise<unknown> ? Args : never;
};

type Client = typeof apiClient;

type Tests = [
  Expect<Equal<AsyncMethodNames<Client>, "getUser" | "listOrders" | "deleteUser">>,
  Expect<Equal<ApiResults<Client>["getUser"], { id: string; name: string }>>,
  Expect<Equal<ApiResults<Client>["deleteUser"], void>>,
  Expect<Equal<ApiArgs<Client>["listOrders"], [userId: string, limit: number]>>,
];

// @ts-expect-error: TS2339, version is not an async method
type NoVersion = ApiResults<Client>["version"];

// Runtime use: a typed snapshot of the data a test works with.
const user: ApiResults<Client>["getUser"] = await apiClient.getUser("u-7");
const orders: ApiResults<Client>["listOrders"] = await apiClient.listOrders(user.id, 2);

assert.equal(orders.length, 2);
console.log(`${user.name} has orders ${orders.map((order) => order.orderId).join(", ")}`);
```

```bash
Ana has orders A-1, A-2
```

`AsyncMethodNames` uses a common two-step trick: first map every key to **itself or `never`**, then read all the values with `[keyof T]`. Since `never` disappears from a union, only the matching keys remain.

</details>

#### Exercise 9: Detectors and a Strict `Omit`

Write four type-level utilities and prove them with type tests:

1. `IsNever<T>`: `true` only for `never`.
2. `IsUnion<T>`: `true` if `T` is a union of two or more members. `boolean` counts as a union (`true | false`).
3. `IsAny<T>`: `true` only for `any`.
4. `StrictOmit<T, K extends keyof T>`: like `Omit`, but rejects keys that do not exist in `T`.

**Expected results:**

| Type | Result |
|---|---|
| `IsNever<never>` / `IsNever<undefined>` | `true` / `false` |
| `IsUnion<"a" \| "b">` / `IsUnion<string>` / `IsUnion<boolean>` / `IsUnion<never>` | `true` / `false` / `true` / `false` |
| `IsAny<any>` / `IsAny<unknown>` / `IsAny<string>` | `true` / `false` / `false` |
| `Omit<User, "emial">` | Compiles (the typo is not detected) |
| `StrictOmit<User, "emial">` | Compile error `TS2344` |

<details>
<summary>Solution</summary>

```ts
// src/module-7/exercise-9.ts
import type { Equal, Expect } from "./type-assertions.ts";

type IsNever<T> = [T] extends [never] ? true : false;

// Distribute over T, and compare each member with the whole union (C, which is not distributed).
// For a single type, the member equals the whole: false. For a union, it never does: true.
type IsUnion<T, C = T> = IsNever<T> extends true ? false : T extends unknown ? ([C] extends [T] ? false : true) : never;

// 0 extends (1 & T) is only possible when T is any: any absorbs the intersection.
type IsAny<T> = 0 extends 1 & T ? true : false;

type StrictOmit<T, K extends keyof T> = Omit<T, K>;

type User = { id: string; email: string; name: string };

type Tests = [
  Expect<Equal<IsNever<never>, true>>,
  Expect<Equal<IsNever<undefined>, false>>,
  Expect<Equal<IsUnion<"a" | "b">, true>>,
  Expect<Equal<IsUnion<string>, false>>,
  Expect<Equal<IsUnion<boolean>, true>>,
  Expect<Equal<IsUnion<never>, false>>,
  Expect<Equal<IsAny<any>, true>>,
  Expect<Equal<IsAny<unknown>, false>>,
  Expect<Equal<IsAny<string>, false>>,
  Expect<Equal<Omit<User, "emial">, User>>, // The built-in silently omits nothing.
  Expect<Equal<StrictOmit<User, "email">, { id: string; name: string }>>,
];

// @ts-expect-error: TS2344, "emial" is not a key of User
type Caught = StrictOmit<User, "emial">;

console.log("Detectors and StrictOmit verified");
```

```bash
Detectors and StrictOmit verified
```

How `IsAny` works: `1 & T` is normally `1` or `never`, and `0` is assignable to neither. Only `any` turns the intersection into `any`, to which `0` is assignable.

</details>

#### Exercise 10: A Typed Test ID Registry

The application's test IDs live in one array:

```ts
// src/module-7/exercise-10-ids.ts
export const TEST_IDS = ["login-button", "email-input", "password-input", "order-summary-total"] as const;
```

Build a registry that converts each ID to a camelCase property whose value is its selector:

1. `KebabToCamel<S>`: `"order-summary-total"` → `"orderSummaryTotal"` (recursive, with `infer` and `Capitalize`).
2. `TestIdSelector<Id>`: `` `[data-testid="${Id}"]` ``.
3. `Registry<Ids>`: for each ID in the readonly array, a property `KebabToCamel<Id>` whose type is `TestIdSelector<Id>`.
4. `createRegistry(ids)`: the runtime implementation.

**Expected results:**

| Type or code | Result |
|---|---|
| `KebabToCamel<"order-summary-total">` | `"orderSummaryTotal"` |
| `KebabToCamel<"login">` | `"login"` |
| `Registry<typeof TEST_IDS>["emailInput"]` | `'[data-testid="email-input"]'` |
| `registry.loginButton` | `'[data-testid="login-button"]'` |
| `registry.signupButton` | Compile error `TS2339` |

<details>
<summary>Solution</summary>

```ts
// src/module-7/exercise-10.ts
import assert from "node:assert/strict";
import type { Equal, Expect } from "./type-assertions.ts";
import { TEST_IDS } from "./exercise-10-ids.ts";

type KebabToCamel<S extends string> = S extends `${infer Head}-${infer Tail}`
  ? `${Head}${Capitalize<KebabToCamel<Tail>>}`
  : S;

type TestIdSelector<Id extends string> = `[data-testid="${Id}"]`;

type Registry<Ids extends readonly string[]> = {
  [Id in Ids[number] as KebabToCamel<Id>]: TestIdSelector<Id>;
};

type Tests = [
  Expect<Equal<KebabToCamel<"order-summary-total">, "orderSummaryTotal">>,
  Expect<Equal<KebabToCamel<"login">, "login">>,
  Expect<Equal<Registry<typeof TEST_IDS>["emailInput"], '[data-testid="email-input"]'>>,
];

function kebabToCamel(text: string): string {
  return text.replace(/-(\w)/g, (_match: string, letter: string): string => letter.toUpperCase());
}

function createRegistry<const Ids extends readonly string[]>(ids: Ids): Registry<Ids> {
  const registry: { [name: string]: string } = {};
  for (const id of ids) {
    registry[kebabToCamel(id)] = `[data-testid="${id}"]`;
  }
  return registry as Registry<Ids>;
}

const registry = createRegistry(TEST_IDS);
const loginSelector: '[data-testid="login-button"]' = registry.loginButton;

assert.equal(loginSelector, '[data-testid="login-button"]');
assert.equal(registry.orderSummaryTotal, '[data-testid="order-summary-total"]');
// @ts-expect-error: TS2339, signup-button is not in TEST_IDS
assert.equal(registry.signupButton, undefined);

console.log(Object.keys(registry).join(", "));
```

```bash
loginButton, emailInput, passwordInput, orderSummaryTotal
```

- The mapped type iterates over `Ids[number]`, the union of the array's elements, and renames each one with `as KebabToCamel<Id>`. Unlike `keyof T`, iterating over a union of values still lets `TestIdSelector<Id>` use the **original** ID.
- `<const Ids extends ...>` is a **const type parameter**: it makes TypeScript infer the argument as if it had `as const`, keeping the literal IDs even if a caller passes an array literal directly.
- In a Playwright test, `page.locator(registry.loginButton)` now has autocompletion for every test ID, and a removed ID breaks the build instead of producing a "locator not found" timeout.

</details>

---

## Module 8: Architecture, the Compiler, and Expert Techniques

The previous modules taught you to write correct TypeScript. This module teaches you to design **systems** in TypeScript: frameworks that a whole team uses, configurations that catch bugs before review, and type definitions that stay fast as the code base grows. These are the topics that separate someone who writes tests from someone who builds the test platform.

> **How to run this module's examples:** Most examples go in `src/module-8/` and use the `tsconfig.json` from Module 0. A few sections need a different configuration; those examples live in their own folders (`strict-lab/`, `refs-lab/`, `legacy-lab/`), and the section shows the exact configuration to create. Run files with `npx tsx <path>`.

> **Verified versions:** Every example and every compiler message in this module was tested with TypeScript 7.0.2, tsx 4.23.15 and Node.js 26.13.1 (November 2026).

### 8.1 Type Variance

#### What Variance Is

**Concept.** You already know that a more specific type can be used where a more general one is expected: a `FailureEvent` (a test event that also has an error) can be used where any `TestEvent` is expected. That relationship is called **subtyping**: `FailureEvent` is a **subtype** of `TestEvent`.

**Variance** answers the next question: if `FailureEvent` is a subtype of `TestEvent`, what is the relationship between **types built from them**? Is a function that **returns** a `FailureEvent` a subtype of a function that returns a `TestEvent`? Is a function that **receives** a `FailureEvent` a subtype of one that receives a `TestEvent`?

The answer depends on what the container **does** with its type. Think of two boxes:

- A **producer** box only gives you things. A box that gives you specific events can replace one that gives you general events: whatever comes out is still an event.
- A **consumer** box only takes things. A box that accepts **any** event can replace one that accepts only failure events, but not the other way around: a box that only knows how to handle failures would break when given a plain event.

| Variance | The relationship of the containers | Where it appears |
|---|---|---|
| **Covariance** | Follows the subtype direction | Outputs: return types, read-only properties |
| **Contravariance** | Reverses the subtype direction | Inputs: function parameters |
| **Invariance** | No relationship in either direction | Types that are both read and written |
| **Bivariance** | Allowed in both directions (unsafe) | Method parameters declared with method syntax |

**Under the hood.** The checker decides assignability by comparing structures. To compare `Box<FailureEvent>` with `Box<TestEvent>`, it can either expand both types completely and compare every member, which is slow, or **measure the variance** of `Box`'s type parameter once, cache it, and from then on compare only `FailureEvent` with `TestEvent`. TypeScript measures variance automatically by checking `Box` with two marker types; you will see those markers (`sub-T`, `super-T`) in an error message below.

#### Covariance and Contravariance in Practice

```ts
// src/module-8/variance-basics.ts
type TestEvent = { testName: string };
type FailureEvent = { testName: string; error: string };

const lastFailure: FailureEvent = { testName: "checkout", error: "timeout" };

// COVARIANCE (outputs): a function that returns a FailureEvent can stand in
// for a function that returns any TestEvent. What it returns is still a TestEvent.
const getLastFailure: () => FailureEvent = () => lastFailure;
const getLastEvent: () => TestEvent = getLastFailure;
console.log(`Covariant output: ${getLastEvent().testName}`);

// CONTRAVARIANCE (inputs): a function that accepts ANY TestEvent can stand in
// for a function that only needs to accept FailureEvents.
const logAnyEvent: (event: TestEvent) => void = (event) => {
  console.log(`Contravariant input: ${event.testName}`);
};
const onFailure: (event: FailureEvent) => void = logAnyEvent;
onFailure(lastFailure);

// The opposite direction is unsafe, and with strictFunctionTypes TypeScript rejects it.
const printError: (event: FailureEvent) => void = (event) => {
  console.log(event.error.toUpperCase());
};
// @ts-expect-error: TS2322, printError would receive events that have no "error"
const onAnyEvent: (event: TestEvent) => void = printError;
```

```bash
Covariant output: checkout
Contravariant input: checkout
```

Without the `@ts-expect-error` comment, `npx tsc` reports:

```bash
error TS2322: Type '(event: FailureEvent) => void' is not assignable to type '(event: TestEvent) => void'.
  Types of parameters 'event' and 'event' are incompatible.
    Property 'error' is missing in type 'TestEvent' but required in type 'FailureEvent'.
```

If TypeScript allowed it, calling `onAnyEvent({ testName: "login" })` would run `undefined.toUpperCase()` and crash. The check is enabled by `strictFunctionTypes`, which is part of `strict: true`.

#### Bivariance: the Method-Syntax Loophole

`strictFunctionTypes` applies to function **types** and to properties written as `name: (param) => result`. It does **not** apply to **method syntax**, `name(param): result`. Method parameters are checked **bivariantly**: TypeScript accepts the assignment in either direction. This is a deliberate compromise from the early days of TypeScript, kept for compatibility with common JavaScript patterns, and it is unsafe:

```ts
// src/module-8/variance-bivariance.ts
type TestEvent = { testName: string };
type FailureEvent = { testName: string; error: string };

// Method syntax: the parameter is checked bivariantly.
type Reporter = {
  onEvent(event: TestEvent): void;
};

// Accepted by TypeScript, even though this handler needs "error".
const failureReporter: Reporter = {
  onEvent(event: FailureEvent): void {
    console.log(event.error.toUpperCase());
  },
};

try {
  failureReporter.onEvent({ testName: "login" });
} catch (error) {
  if (error instanceof Error) {
    console.log(`${error.name}: ${error.message}`);
  }
}

// Property syntax: the parameter is checked contravariantly, so the bug is caught.
type SafeReporter = {
  onEvent: (event: TestEvent) => void;
};

const safeReporter: SafeReporter = {
  // @ts-expect-error: TS2322, the handler needs a FailureEvent but receives any TestEvent
  onEvent(event: FailureEvent): void {
    console.log(event.error.toUpperCase());
  },
};
console.log(typeof safeReporter.onEvent);
```

```bash
TypeError: Cannot read properties of undefined (reading 'toUpperCase')
function
```

> **Professional rule:** when you design an interface whose members are **callbacks** (event handlers, hooks, reporters), declare them with property syntax, `onEvent: (event: TestEvent) => void`. You get the strict, contravariant check for free.

#### Mutable Arrays Are Covariant, Which Is Unsound

Arrays are both read **and** written, so the safe variance would be invariance. TypeScript makes them covariant anyway, because forbidding `FailureEvent[]` where `TestEvent[]` is expected would reject huge amounts of correct code. The cost is a hole in the type system:

```ts
// src/module-8/variance-arrays.ts
type TestEvent = { testName: string };
type FailureEvent = { testName: string; error: string };

const failures: FailureEvent[] = [{ testName: "checkout", error: "timeout" }];

// Allowed: arrays are covariant.
const events: TestEvent[] = failures;

// Allowed: a plain TestEvent is a valid TestEvent...
events.push({ testName: "login" });

// ...but "failures" and "events" are the SAME array, and it now contains an event without "error".
for (const failure of failures) {
  try {
    console.log(failure.error.toUpperCase());
  } catch (error) {
    if (error instanceof Error) {
      console.log(`${error.name}: ${error.message}`);
    }
  }
}

// The fix: when a function only reads, accept a ReadonlyArray. It is truly covariant and safe.
function countEvents(list: readonly TestEvent[]): number {
  // list.push(...) would be a compile error here.
  return list.length;
}
console.log(countEvents(failures));
```

```bash
TIMEOUT
TypeError: Cannot read properties of undefined (reading 'toUpperCase')
2
```

#### Invariance and Explicit Variance Annotations

A type that both **produces** and **consumes** `T` is invariant: you cannot substitute it in either direction.

Since TypeScript 4.7, you can **declare** the variance of a type parameter with `out` (covariant), `in` (contravariant) or `in out` (invariant). The annotations have two effects:

1. **Documentation and enforcement:** if the declared variance contradicts how the type uses `T`, TypeScript reports an error.
2. **Speed:** the checker uses the declared variance instead of measuring it, which matters for very large generic types.

```ts
// src/module-8/variance-annotations.ts
type TestEvent = { testName: string };
type FailureEvent = { testName: string; error: string };

// "out": T only appears in output positions.
interface EventSource<out T> {
  next: () => T;
}

// "in": T only appears in input positions.
interface EventSink<in T> {
  send: (event: T) => void;
}

// "in out": T is read and written.
interface EventChannel<in out T> {
  next: () => T;
  send: (event: T) => void;
}

const failureSource: EventSource<FailureEvent> = {
  next: () => ({ testName: "checkout", error: "timeout" }),
};
const eventSource: EventSource<TestEvent> = failureSource; // OK: covariant

const eventSink: EventSink<TestEvent> = { send: (event) => console.log(`sink: ${event.testName}`) };
const failureSink: EventSink<FailureEvent> = eventSink; // OK: contravariant

const failureChannel: EventChannel<FailureEvent> = {
  next: () => ({ testName: "checkout", error: "timeout" }),
  send: (event) => console.log(event.error),
};
// @ts-expect-error: TS2322, an invariant channel cannot be widened
const eventChannel: EventChannel<TestEvent> = failureChannel;

console.log(eventSource.next().testName);
failureSink.send({ testName: "login", error: "bad password" });
console.log(typeof eventChannel);
```

```bash
checkout
sink: login
object
```

A wrong annotation is caught where the type is declared:

```ts
// src/module-8/variance-wrong-annotation.ts
// @ts-expect-error: TS2636, T is used as an input, so it cannot be declared "out"
interface BrokenSource<out T> {
  send: (event: T) => void;
}

const sink: BrokenSource<string> = { send: (event) => console.log(event) };
sink.send("annotations are checked");
```

```bash
annotations are checked
```

```bash
error TS2636: Type 'BrokenSource<sub-T>' is not assignable to type 'BrokenSource<super-T>' as implied by variance annotation.
  Types of property 'send' are incompatible.
    Type '(event: sub-T) => void' is not assignable to type '(event: super-T) => void'.
      Types of parameters 'event' and 'event' are incompatible.
        Type 'super-T' is not assignable to type 'sub-T'.
```

`sub-T` and `super-T` are the two marker types the checker uses to measure variance.

> **Note:** If you write `send(event: T): void` with **method** syntax, the `out` annotation is **not** reported as wrong, because method parameters are bivariant. Use property syntax in types that carry variance annotations.

> **SDET use case:** Test frameworks are full of producers and consumers: fixtures produce values, hooks and reporters consume events, and `page.on("response", handler)` registers a consumer. When you build a shared hook system or a custom reporter, variance decides whether a teammate can register a handler that silently crashes on events it does not understand. Property-syntax callbacks and `readonly` arrays make those mistakes compile errors.

---

### 8.2 Structural Versus Nominal Typing

#### How TypeScript Escapes Nominal Typing

**Concept.** In languages such as Java or C#, types are **nominal**: two types are compatible only if they have the same **name**, or one explicitly extends the other. TypeScript is **structural**: two types are compatible if they have the same **shape**, whatever their names. This is often called **duck typing**: "if it walks like a duck and quacks like a duck, it is a duck".

**Under the hood.** Types are erased at runtime (Module 0), and JavaScript objects carry no record of which TypeScript type created them. A structural system is the natural fit: the checker can only reason about the shapes that really exist.

Structural typing is usually convenient, but it has one important blind spot: two values with the same **representation** but a different **meaning** are interchangeable.

```ts
// src/module-8/structural-problem.ts
type UserId = string;
type OrderId = string;

function cancelOrder(orderId: OrderId): string {
  return `Cancelled order ${orderId}`;
}

const userId: UserId = "usr_42";

// Compiles: UserId and OrderId are both just "string".
console.log(cancelOrder(userId));
```

```bash
Cancelled order usr_42
```

The test passed a user ID where an order ID was expected, and the compiler could not help: a type alias is only another name for the same structure.

#### Branded Types

**Concept.** A **branded type** (also called an **opaque** or **nominal** type) adds an invisible, compile-time-only property to a type, so that values of the same representation become incompatible.

```ts
// src/module-8/branded-ids.ts
// A symbol that only exists at compile time: "declare" emits no JavaScript.
declare const brand: unique symbol;

// Brand<T, Name> is T plus an invisible property that no real value can create by accident.
type Brand<T, Name extends string> = T & { readonly [brand]: Name };

type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

// Smart constructors: the ONLY place where a raw string becomes a branded ID.
function toUserId(raw: string): UserId {
  if (!/^usr_\d+$/.test(raw)) {
    throw new Error(`Invalid user ID: ${raw}`);
  }
  return raw as UserId;
}

function toOrderId(raw: string): OrderId {
  if (!/^ord_\d+$/.test(raw)) {
    throw new Error(`Invalid order ID: ${raw}`);
  }
  return raw as OrderId;
}

function cancelOrder(orderId: OrderId): string {
  return `Cancelled order ${orderId}`;
}

const userId: UserId = toUserId("usr_42");
const orderId: OrderId = toOrderId("ord_1001");

console.log(cancelOrder(orderId));

// @ts-expect-error: TS2345, a UserId is not an OrderId
console.log(cancelOrder(userId));

// @ts-expect-error: TS2345, a plain string has no brand
console.log(cancelOrder("ord_1001"));

// At runtime, a branded value is a completely normal string.
console.log(typeof orderId, orderId.toUpperCase());
```

```bash
Cancelled order ord_1001
Cancelled order usr_42
Cancelled order ord_1001
string ORD_1001
```

(The two lines marked with `@ts-expect-error` still run, which is why they print. In real code, they would never compile.)

Without the comments, `npx tsc` reports:

```bash
error TS2345: Argument of type 'UserId' is not assignable to parameter of type 'OrderId'.
  Type 'UserId' is not assignable to type '{ readonly [brand]: "OrderId"; }'.
    Types of property '[brand]' are incompatible.
      Type '"UserId"' is not assignable to type '"OrderId"'.
error TS2345: Argument of type 'string' is not assignable to parameter of type 'OrderId'.
  Type 'string' is not assignable to type '{ readonly [brand]: "OrderId"; }'.
```

**Under the hood.**

- `unique symbol` is a type that represents **one specific** symbol. No other symbol, and no string key, can ever match it, so no ordinary object can have the `[brand]` property by accident.
- `declare const brand` tells TypeScript the symbol exists without creating it: the brand costs **zero bytes** at runtime.
- `raw as UserId` is a **type assertion**: "trust me, this value has this type". It is the only unsafe step, which is why it is hidden inside a smart constructor that validates the value first.

#### Branded Money: Preventing Currency Mix-ups

```ts
// src/module-8/branded-money.ts
declare const currency: unique symbol;

// An amount in cents, branded with its currency code.
type Money<Currency extends string> = number & { readonly [currency]: Currency };

function usd(cents: number): Money<"USD"> {
  if (!Number.isInteger(cents)) throw new Error("Amounts are stored in whole cents");
  return cents as Money<"USD">;
}

function eur(cents: number): Money<"EUR"> {
  if (!Number.isInteger(cents)) throw new Error("Amounts are stored in whole cents");
  return cents as Money<"EUR">;
}

// A naive generic version: C is inferred from BOTH arguments.
function addMoneyNaive<C extends string>(a: Money<C>, b: Money<C>): Money<C> {
  return (a + b) as Money<C>;
}

// NoInfer: C is inferred ONLY from the first argument; the second must match it.
function addMoney<C extends string>(a: Money<C>, b: Money<NoInfer<C>>): Money<C> {
  return (a + b) as Money<C>;
}

const subtotal: Money<"USD"> = usd(5999);
const shipping: Money<"USD"> = usd(499);
console.log(addMoney(subtotal, shipping));

// Accepted! TypeScript infers C = "USD" | "EUR", and both amounts fit that union.
console.log(addMoneyNaive(subtotal, eur(1000)));

// @ts-expect-error: TS2345, USD and EUR cannot be added
console.log(addMoney(subtotal, eur(1000)));
```

```bash
6498
6999
6999
```

The naive version shows a subtle trap: when a type parameter appears in several arguments, TypeScript looks for a type that fits **all** of them, and a union (`"USD" | "EUR"`) always fits. `NoInfer<C>` (TypeScript 5.4+) tells the checker "do not use this position to infer `C`", so the second argument must match the currency of the first:

```bash
error TS2345: Argument of type 'Money<"EUR">' is not assignable to parameter of type 'Money<"USD">'.
```

> **SDET use case:** Integration tests juggle many IDs of the same representation: user IDs, order IDs, tenant IDs, session tokens. A helper that receives the wrong ID still sends a valid-looking request, and the test fails with a confusing `404` far away from the mistake. In financial tests, adding a dollar amount to a euro amount produces a plausible total that is simply wrong. Branded types turn both mistakes into compile errors, and their smart constructors validate the data where it enters the test.

---

### 8.3 A Production-Grade `tsconfig.json`

Module 0 built a configuration for learning. A shared framework, used by many people for years, deserves stricter options. Create a separate folder, `strict-lab/`, with this configuration:

```json
{
  "compilerOptions": {
    "target": "ES2022",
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

Save it as `strict-lab/tsconfig.json`, and run the checks from inside that folder with `npx tsc`.

#### `noUncheckedIndexedAccess`

**The problem.** Module 2 warned that `counts[char]` is typed as `number` even when the key does not exist and the real value is `undefined`. The same happens with arrays: `browsers[5]` is typed as `string`, even if the array has one element.

**The option.** It adds `undefined` to the type of every **index access** (`array[i]`, `object[key]` with an index signature), so you must handle the missing case.

```ts
// strict-lab/src/unchecked-index.ts
const browsers: string[] = ["chromium"];

// @ts-expect-error: TS2322, browsers[0] is now "string | undefined"
const first: string = browsers[0];

// The fix: handle the missing case explicitly.
const firstBrowser: string = browsers[0] ?? "chromium";

const counts: { [key: string]: number } = {};
// @ts-expect-error: TS2532, counts["a"] is possibly undefined
counts["a"] = counts["a"] + 1;

// The fix from Module 2 already handled it:
counts["b"] = (counts["b"] ?? 0) + 1;

console.log(first, firstBrowser, counts);
```

```bash
chromium chromium { a: NaN, b: 1 }
```

The unprotected line produced `NaN`, because `undefined + 1` is `NaN`: exactly the silent bug this option prevents. The real errors:

```bash
error TS2322: Type 'string | undefined' is not assignable to type 'string'.
  Type 'undefined' is not assignable to type 'string'.
error TS2532: Object is possibly 'undefined'.
```

> **Note:** `for...of` loops and array methods such as `map` are not affected: inside them, each element really exists, so its type stays `string`.

#### `exactOptionalPropertyTypes`

**The problem.** An optional property, `timeout?: number`, can mean two different things: "the property is **absent**", or "the property is **present** with the value `undefined`". By default, TypeScript treats them as the same. Many libraries do not: `{ timeout: undefined }` can override a default with `undefined`, while a missing `timeout` keeps the default.

**The option.** It makes `?` mean only "may be absent". To allow an explicit `undefined`, you must write it in the type.

```ts
// strict-lab/src/exact-optional.ts
type RequestOptions = {
  timeout?: number;
  retries?: number | undefined; // Explicitly allows undefined.
};

const defaults: Required<RequestOptions> = { timeout: 30_000, retries: 2 };

function withDefaults(options: RequestOptions): RequestOptions {
  // Object spread: later properties override earlier ones, even with undefined.
  return { ...defaults, ...options };
}

// @ts-expect-error: TS2379, an explicit undefined is not allowed for "timeout"
const broken: RequestOptions = withDefaults({ timeout: undefined });

const fine: RequestOptions = withDefaults({ retries: undefined });

console.log(broken, fine);
```

```bash
{ timeout: undefined, retries: 2 } { timeout: 30000, retries: undefined }
```

The output shows the real bug: `{ timeout: undefined }` **erased** the default timeout. With the option enabled, TypeScript rejects that call:

```bash
error TS2379: Argument of type '{ timeout: undefined; }' is not assignable to parameter of type 'RequestOptions' with 'exactOptionalPropertyTypes: true'. Consider adding 'undefined' to the types of the target's properties.
```

(When the value is assigned to a variable instead of passed as an argument, the same check reports `TS2375`, with "Type" instead of "Argument of type".)

`Required<RequestOptions>` is the utility type from Module 7: every property becomes mandatory.

#### `noImplicitOverride`

**The problem.** In a class hierarchy, such as a `BasePage` and its page objects, a subclass can redefine a method of its parent. If someone later renames the parent's method, the subclass method silently stops overriding anything, and the framework's behavior changes without a single error.

**The option.** Every method that overrides a parent method must be marked with the `override` keyword. TypeScript then checks that the parent method really exists.

```ts
// strict-lab/src/implicit-override.ts
class BasePage {
  open(): string {
    return "BasePage.open";
  }
}

class LoginPage extends BasePage {
  // @ts-expect-error: TS4114, overriding without the "override" keyword
  open(): string {
    return "LoginPage.open";
  }
}

class CheckoutPage extends BasePage {
  override open(): string {
    return "CheckoutPage.open";
  }
}

console.log(new LoginPage().open(), new CheckoutPage().open());
```

```bash
LoginPage.open CheckoutPage.open
```

```bash
error TS4114: This member must have an 'override' modifier because it overrides a member in the base class 'BasePage'.
```

If `BasePage.open` were renamed to `navigate`, `override open()` would become an error immediately (`TS4113: This member cannot have an 'override' modifier because it is not declared in the base class`).

#### `verbatimModuleSyntax` and `erasableSyntaxOnly`

These two options exist for the same reason: tools that run TypeScript **without the type checker**, such as Node.js type stripping, tsx and other fast compilers, process one file at a time and only remove types. They cannot know whether an imported name is a type or a value.

**A real failure.** In the Module 0 configuration (`src/`), this code passes `npx tsc` and runs with tsx, but crashes with native Node.js:

```ts
// src/module-8/types-only.ts
export type TestUser = { email: string };
export const DEFAULT_PASSWORD: string = "Secret123!";
```

```ts
// src/module-8/value-and-type-import.ts
// TestUser is a type, imported exactly like a value.
import { TestUser, DEFAULT_PASSWORD } from "./types-only.ts";

const user: TestUser = { email: "qa@example.com" };
console.log(`${user.email} / ${DEFAULT_PASSWORD.length} characters`);
```

```bash
npx tsx src/module-8/value-and-type-import.ts
```

```bash
qa@example.com / 10 characters
```

```bash
node src/module-8/value-and-type-import.ts
```

```bash
SyntaxError: The requested module './types-only.ts' does not provide an export named 'TestUser'
```

Node.js stripped the type annotations, but it kept `import { TestUser }`, because it cannot know `TestUser` is a type. At runtime, `types-only.ts` has no export called `TestUser`. tsx survived only because its compiler happens to remove unused imports.

**`verbatimModuleSyntax`** makes the rule explicit: every import or export is kept exactly as written, so type-only names must be marked with `type`:

```ts
// strict-lab/src/types-only.ts
export type TestUser = { email: string };
export const DEFAULT_PASSWORD: string = "Secret123!";
```

```ts
// strict-lab/src/type-imports.ts
// "type" marks the name as type-only: every tool removes it, and only the value import remains.
import { type TestUser, DEFAULT_PASSWORD } from "./types-only.ts";

const user: TestUser = { email: "qa@example.com" };
console.log(`${user.email} / ${DEFAULT_PASSWORD.length} characters`);
```

```bash
qa@example.com / 10 characters
```

This version also runs with native `node`. If you write the unmarked import, `import { TestUser, DEFAULT_PASSWORD }`, inside `strict-lab/`, `npx tsc` stops you before Node.js can crash:

```bash
error TS1484: 'TestUser' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
```

When a file only needs types from a module, `import type { TestUser } from "./types-only.ts"` marks the whole import as type-only.

**`erasableSyntaxOnly`** (introduced in Module 0) rejects TypeScript syntax that generates JavaScript, such as `enum` and parameter properties, so every file can be run by type stripping:

```ts
// strict-lab/src/erasable-only.ts
// @ts-expect-error: TS1294, enums generate JavaScript code
enum Browser {
  Chromium = "chromium",
}

// The erasable alternative:
const BrowserName = { Chromium: "chromium" } as const;

class ApiClient {
  // @ts-expect-error: TS1294, parameter properties generate JavaScript code
  constructor(private baseUrl: string) {}
}

console.log(Browser.Chromium, BrowserName.Chromium, typeof ApiClient);
```

```bash
chromium chromium function
```

That output comes from tsx, which can transform `enum`. Native Node.js refuses the file, which is exactly what the option warns you about. The compiler errors:

```bash
error TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled.
```

#### CommonJS Versus ES Modules

Module 0 promised a full explanation of the two module systems. Here it is.

**Concept.** A **module system** defines how one file shares code with another. JavaScript has two:

| | CommonJS (CJS) | ES Modules (ESM) |
|---|---|---|
| Origin | Node.js, 2009 | The JavaScript standard, 2015 |
| Export | `module.exports = { ... }` | `export const ...`, `export default ...` |
| Import | `const x = require("./x")` | `import { x } from "./x.js"` |
| When imports are resolved | While the code runs, line by line | Before any code runs: the whole import graph is analyzed first |
| Loading | Synchronous | Asynchronous (allows top-level `await`) |
| File extension in imports | Optional | Required |
| Current file path | `__dirname`, `__filename` | `import.meta.dirname`, `import.meta.filename` |

**How Node.js decides which system a file uses:**

| File | System |
|---|---|
| `.mjs` / `.mts` | Always ESM |
| `.cjs` / `.cts` | Always CommonJS |
| `.js` / `.ts` | ESM if the nearest `package.json` has `"type": "module"`; CommonJS otherwise |

**Under the hood.** In CommonJS, `require` is an ordinary function: Node.js reads the file, runs it immediately, and returns its `module.exports` object. In ESM, Node.js first **parses** every file in the import graph, connects every `import` to its `export` (this is why a missing export, as in the `TestUser` error above, fails before any code runs), and only then executes the modules in order. That static analysis is what makes top-level `await` possible, and it is also why ESM imports must name real files with their extensions.

**A trap the type checker does not catch.** `@types/node` declares `__dirname` globally, so TypeScript accepts it in **any** file. In an ES module, it does not exist:

```ts
// src/module-8/esm-paths.ts
// ESM: the module's own location comes from import.meta.
console.log(`import.meta.dirname is a ${typeof import.meta.dirname}`);
console.log(`Running file ends with esm-paths.ts: ${import.meta.filename.endsWith("esm-paths.ts")}`);

try {
  // Compiles without error, but __dirname does not exist in ES modules.
  console.log(__dirname);
} catch (error) {
  if (error instanceof Error) {
    console.log(`${error.name}: ${error.message}`);
  }
}
```

```bash
import.meta.dirname is a string
Running file ends with esm-paths.ts: true
ReferenceError: __dirname is not defined
```

(If the error is not caught, Node.js prints a more explicit message, with both `node` and tsx: `ReferenceError: __dirname is not defined in ES module scope`.)

> **SDET use case:** Test helpers that read fixture files (`path.join(__dirname, "fixtures", "user.json")`) break when a project moves from CommonJS to ESM, and `tsc` does not warn you. In ESM, use `path.join(import.meta.dirname, "fixtures", "user.json")`.

**Interoperability.** An ES module can import a CommonJS module. Recent Node.js versions (including Node.js 26) can also `require()` an ES module that does not use top-level `await`:

```js
// demo/lib.mjs
export const greeting = "hello from ESM";
```

```js
// demo/main.cjs
const lib = require("./lib.mjs");
console.log(lib.greeting);
```

```bash
node demo/main.cjs
```

```bash
hello from ESM
```

#### Module Resolution: `node16`, `nodenext`, and `bundler`

The `moduleResolution` option tells TypeScript **which runtime's rules** to follow when it looks for the file behind an import. Choosing the wrong mode means TypeScript accepts imports that fail at runtime, or rejects imports that work.

| Mode | Follows the rules of | Relative imports without extension | Use it when |
|---|---|---|---|
| `node16` | Node.js, frozen at the behavior of version 16 | ❌ Rejected in ESM files | You must support exactly those older rules |
| `nodenext` | The **current** Node.js rules, updated with each TypeScript version | ❌ Rejected in ESM files | Code that **Node.js** runs directly: test frameworks, CLIs, scripts. **This course.** |
| `bundler` | Tools such as Vite, esbuild or webpack, which are more permissive | ✅ Accepted | Front-end code that a bundler processes before it runs |

`bundler` is paired with `"module": "preserve"` (or `"esnext"`). This configuration accepts an import that Node.js cannot run:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "preserve",
    "moduleResolution": "bundler",
    "strict": true,
    "noEmit": true,
    "types": ["node"]
  }
}
```

```ts
// bundler-lab/src/config.ts
export const BASE_URL: string = "https://example.com";
```

```ts
// bundler-lab/src/main.ts
// Accepted by "bundler" resolution: no file extension.
import { BASE_URL } from "./config";

console.log(BASE_URL);
```

```bash
npx tsc            # passes: no errors
npx tsx src/main.ts   # works: https://example.com
node src/main.ts      # Error [ERR_MODULE_NOT_FOUND]: Cannot find module '.../src/config'
```

With `"module": "node16"` and `"moduleResolution": "node16"`, the same import is rejected, exactly like with `nodenext`:

```bash
error TS2835: Relative import paths need explicit file extensions in ECMAScript imports when '--moduleResolution' is 'node16' or 'nodenext'. Did you mean './config.js'?
```

> **SDET use case:** A Playwright suite runs on Node.js, so it should use `nodenext`. A component library tested by the same team may be built by Vite with `bundler`. Sharing one `tsconfig.json` between them is a classic source of "it compiles but does not run" bugs: give each part its own configuration, which is what project references are for.

#### Project References and Incremental Builds

**Concept.** A large repository often contains several TypeScript **projects**: shared test data, API clients, page objects, the end-to-end suite. **Project references** let each project have its own `tsconfig.json`, declare which projects it depends on, and be built in the correct order. Only the projects that changed are rebuilt.

**Under the hood.**

- **`composite: true`** marks a project as referenceable. It requires `declaration` files (enabled automatically) and a clear `rootDir`, so that other projects can use its **`.d.ts` outputs** instead of re-checking its source code.
- **`incremental: true`** (enabled automatically by `composite`) makes `tsc` save a **`.tsbuildinfo`** file: a record of every file's hash, its dependencies and its errors. On the next build, `tsc` compares hashes and skips everything that did not change.
- **`tsc -b`** (build mode) reads the `references`, sorts the projects in dependency order, and builds only those that are out of date.

Create this structure:

```bash
refs-lab/
├── tsconfig.json
└── packages/
    ├── test-data/
    │   ├── tsconfig.json
    │   └── src/users.ts
    └── e2e/
        ├── tsconfig.json
        └── src/login.ts
```

`refs-lab/packages/test-data/tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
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

`refs-lab/packages/e2e/tsconfig.json` is identical, plus a reference to `test-data`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "types": ["node"],
    "composite": true,
    "rootDir": "src",
    "outDir": "dist"
  },
  "include": ["src"],
  "references": [{ "path": "../test-data" }]
}
```

`refs-lab/tsconfig.json`, the **solution file**, contains no files of its own, only references:

```json
{
  "files": [],
  "references": [{ "path": "packages/test-data" }, { "path": "packages/e2e" }]
}
```

The source files:

```ts
// refs-lab/packages/test-data/src/users.ts
export type TestUser = { email: string; role: "admin" | "viewer" };

export function buildUser(role: TestUser["role"]): TestUser {
  return { email: `${role}@example.com`, role };
}
```

```ts
// refs-lab/packages/e2e/src/login.ts
// Import the other project's OUTPUT path; TypeScript maps it to the referenced project.
import { buildUser, type TestUser } from "../../test-data/dist/users.js";

const admin: TestUser = buildUser("admin");
console.log(`Logging in as ${admin.email}`);
```

These projects **emit** JavaScript (there is no `noEmit`), because a referenced project must produce `.d.ts` files for the projects that depend on it. Build everything from `refs-lab/`:

```bash
npx tsc -b --verbose
```

```bash
Projects in this build:
    * packages/test-data/tsconfig.json
    * packages/e2e/tsconfig.json
    * tsconfig.json

Project 'packages/test-data/tsconfig.json' is out of date because output file 'packages/test-data/tsconfig.tsbuildinfo' does not exist

Building project 'packages/test-data/tsconfig.json'...

Project 'packages/e2e/tsconfig.json' is out of date because output file 'packages/e2e/tsconfig.tsbuildinfo' does not exist

Building project 'packages/e2e/tsconfig.json'...
```

```bash
node packages/e2e/dist/login.js
```

```bash
Logging in as admin@example.com
```

Run `npx tsc -b --verbose` again without changes, and nothing is rebuilt:

```bash
Project 'packages/test-data/tsconfig.json' is up to date because newest input 'packages/test-data/src/users.ts' is older than output 'packages/test-data/tsconfig.tsbuildinfo'

Project 'packages/e2e/tsconfig.json' is up to date because newest input 'packages/e2e/src/login.ts' is older than output 'packages/e2e/tsconfig.tsbuildinfo'
```

Change `users.ts`, and `tsc -b` rebuilds `test-data` first, then `e2e`, because its input (`test-data/dist/users.d.ts`) changed:

```bash
Project 'packages/e2e/tsconfig.json' is out of date because output 'packages/e2e/tsconfig.tsbuildinfo' is older than input 'packages/test-data/dist/users.d.ts'
```

`npx tsc -b --clean` deletes every output of the build. (The `--verbose` lines also start with a timestamp, removed here.)

> **Note:** Do not import another project's `.ts` source with the `.ts` extension. With this configuration, TypeScript rejects it with `error TS5097: An import path can only end with a '.ts' extension when 'allowImportingTsExtensions' is enabled.` Adding `rewriteRelativeImportExtensions`, which rewrites `.ts` imports to `.js` when emitting, does not help across projects: TypeScript 7 then reports `error TS2878: This import path is unsafe to rewrite because it resolves to another project, and the relative path between the projects' output files is not the same as the relative path between its input files.` Import the output path (`dist/users.js`), as shown.

**`incremental` without project references.** You can also speed up the `noEmit` type check of a single project. Add these two options to its `tsconfig.json`:

```json
{
  "compilerOptions": {
    "incremental": true,
    "tsBuildInfoFile": ".cache/tsconfig.tsbuildinfo"
  }
}
```

`npx tsc` then writes `.cache/tsconfig.tsbuildinfo`, and later runs re-check only what changed. Add `.cache/` to `.gitignore`.

---

### 8.4 Ambient Declarations and Module Augmentation

#### `.d.ts` Files

**Concept.** A **declaration file** (`.d.ts`) contains only types: no code that runs. It describes code that exists somewhere else, such as a JavaScript library, a global variable injected by the environment, or a variable read from the environment. Declarations that describe existing values, without implementing them, are called **ambient declarations**, and they use the keyword `declare`.

You already used thousands of them: `@types/node` is a collection of `.d.ts` files that describe Node.js.

**Under the hood.** The checker loads `.d.ts` files like any other source, but it never emits anything for them, and it trusts them completely: if a declaration file says a function exists, TypeScript believes it. That is their power and their risk. A wrong declaration produces code that compiles and crashes.

#### `declare global`: Typing Environment Variables

`process.env.BASE_URL` is typed as `string | undefined`, for any name, including typos. A declaration file can describe the variables your suite really uses:

```ts
// src/module-8/env.d.ts
// Augments the global NodeJS.ProcessEnv interface defined by @types/node.
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      BASE_URL?: string;
      TEST_ENV?: "local" | "staging" | "production";
    }
  }
}

// An export makes this file a module, which "declare global" requires.
export {};
```

```ts
// src/module-8/env-usage.ts
// TEST_ENV is now a union of three literals, not any string.
const testEnv: "local" | "staging" | "production" = process.env.TEST_ENV ?? "local";

// @ts-expect-error: TS2322, BASE_URL is "string | undefined", not a number
const wrongType: number = process.env.BASE_URL;

console.log(`Environment: ${testEnv}`, typeof wrongType);
```

```bash
Environment: local undefined
```

- `namespace NodeJS { ... }` refers to the `NodeJS` group of types declared by `@types/node`. Inside a `.d.ts` file, a namespace only describes types, so it does not conflict with `erasableSyntaxOnly`.
- Interfaces with the same name **merge** (Module 4's declaration merging): your `ProcessEnv` adds properties to the existing one.

> **Note:** The declaration only describes the variable; it does not set or validate it. A shell can still define `TEST_ENV=prod`. Validate environment variables at startup (Exercise 4 does it) and let the types describe the validated result.

#### Declaring a Module That Has No Types

A JavaScript package without type definitions makes TypeScript report `error TS7016: Could not find a declaration file for module '...'`. A **shorthand ambient module** fixes it by describing the parts you use:

```ts
// src/module-8/legacy-reporter.d.ts
// Describes an untyped JavaScript package that the suite imports.
declare module "legacy-reporter" {
  export function report(testName: string, status: "passed" | "failed"): void;
}
```

From then on, `import { report } from "legacy-reporter"` is fully typed. (The package itself must still be installed for the code to run.)

#### Module Augmentation: Adding a Custom Matcher

**Concept.** **Module augmentation** adds members to an interface declared **inside another module**. Testing frameworks are designed for it: Playwright's `expect.extend` registers a custom matcher at runtime, and module augmentation teaches TypeScript that the new matcher exists.

To keep this module runnable without installing anything, here is a minimal assertion library with the same design:

```ts
// src/module-8/mini-expect.ts
export interface Matchers {
  toBe(expected: unknown): void;
}

type MatcherResult = { pass: boolean; message: string };
type MatcherImplementation = (received: unknown, ...args: unknown[]) => MatcherResult;

const customMatchers: { [name: string]: MatcherImplementation } = {};

// Registers new matchers at runtime, like Playwright's expect.extend.
export function extend(matchers: { [name: string]: MatcherImplementation }): void {
  Object.assign(customMatchers, matchers);
}

export function expect(received: unknown): Matchers {
  const matchers: { [name: string]: (...args: unknown[]) => void } = {
    toBe(expected: unknown): void {
      if (received !== expected) {
        throw new Error(`Expected ${String(expected)}, received ${String(received)}`);
      }
    },
  };

  for (const [name, implementation] of Object.entries(customMatchers)) {
    matchers[name] = (...args: unknown[]): void => {
      const result: MatcherResult = implementation(received, ...args);
      if (!result.pass) throw new Error(result.message);
    };
  }

  // The runtime object has every registered matcher; the Matchers interface describes them.
  return matchers as unknown as Matchers;
}
```

Now a separate file adds a `toBeUuid` matcher, at runtime **and** in the types:

```ts
// src/module-8/uuid-matcher.ts
import { expect, extend } from "./mini-expect.ts";

// Module augmentation: add a member to the Matchers interface of mini-expect.
declare module "./mini-expect.ts" {
  interface Matchers {
    toBeUuid(): void;
  }
}

// Runtime registration: the implementation behind the new type.
extend({
  toBeUuid(received: unknown) {
    const pass: boolean =
      typeof received === "string" &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(received);
    return { pass, message: `Expected ${String(received)} to be a UUID` };
  },
});

expect("3f2b8c1e-9d4a-4b7e-a1c2-5e6f7a8b9c0d").toBeUuid();
console.log("Valid UUID accepted");

try {
  expect(42).toBeUuid();
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}

try {
  // @ts-expect-error: TS2551, a typo in the matcher name is now a compile error
  expect("x").toBeUuidd();
} catch (error) {
  if (error instanceof Error) {
    console.log(error.name);
  }
}
```

```bash
Valid UUID accepted
Expected 42 to be a UUID
TypeError
```

```bash
error TS2551: Property 'toBeUuidd' does not exist on type 'Matchers'. Did you mean 'toBeUuid'?
```

> **Note:** The augmentation is global: once `uuid-matcher.ts` is part of the program, **every** file sees `toBeUuid` in its types. The runtime registration only happens when `uuid-matcher.ts` actually runs. Keep both in the same file, and import that file from a single setup point, so types and runtime never disagree.

> **SDET use case:** A shared framework adds domain matchers, such as `toHaveStatus(201)`, `toBeValidOrder()` or `toMatchSchema(schema)`, to Playwright's `expect`. With module augmentation, every test gets autocompletion and type checking for them, and a typo in a matcher name fails at compile time instead of at runtime in CI.

---

### 8.5 ECMAScript Decorators

#### What a Decorator Is

**Concept.** A **decorator** is a function that wraps a class or a class member to add behavior, written with `@name` just before the declaration. Think of it as a frame placed around a picture: the picture (your method) stays the same, but everything that looks at it now goes through the frame, which can log, measure, retry or validate.

**Two versions exist:**

| | Standard decorators | Legacy decorators (`experimentalDecorators`) |
|---|---|---|
| Specification | The official JavaScript proposal (stage 3), supported since TypeScript 5.0 | An older, TypeScript-specific design from 2015 |
| Enabled by | Nothing: available by default | `"experimentalDecorators": true` |
| Method decorator signature | `(method, context)` | `(target, propertyKey, descriptor)` |
| Parameter decorators | ❌ | ✅ |
| Used by | New code | Older frameworks (Angular, NestJS, TypeORM…) |

> **Note:** TypeScript 7 still supports `experimentalDecorators`, and tsx honors it from `tsconfig.json`. Without the flag, a legacy decorator fails with `error TS1241: Unable to resolve signature of method decorator when called as an expression. The runtime will invoke the decorator with 2 arguments, but the decorator expects 3.` New code should use standard decorators.

**Under the hood.** A standard method decorator is called **once, when the class is defined**, not on every call. It receives the original method and a **context** object (`name`, `kind`, `static`, `private`, `addInitializer`…). Whatever function it returns **replaces** the method. When several decorators are stacked, they are **applied** from the bottom up, so the decorator written on top produces the **outermost** wrapper, which runs first on every call.

> **Note:** Decorators generate real JavaScript, so native Node.js type stripping cannot run them (`SyntaxError: Invalid or unexpected token`). Run this section's examples with **tsx**.

#### `@LogStep` and `@RetryOnFailure`

```ts
// src/module-8/decorators.ts
// A generic method decorator: it keeps the exact parameter and return types of the method it wraps.
function LogStep<This, Args extends unknown[], Return>(
  method: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>,
): (this: This, ...args: Args) => Return {
  console.log(`[define] LogStep applied to ${String(context.name)}`);

  return function (this: This, ...args: Args): Return {
    console.log(`[step] ${String(context.name)}(${args.map((arg) => JSON.stringify(arg)).join(", ")})`);
    return method.apply(this, args);
  };
}

// A decorator FACTORY: called with options, it returns the real decorator.
function RetryOnFailure(maxAttempts: number) {
  return function <This, Args extends unknown[], Return>(
    method: (this: This, ...args: Args) => Promise<Return>,
    context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Promise<Return>>,
  ): (this: This, ...args: Args) => Promise<Return> {
    console.log(`[define] RetryOnFailure(${maxAttempts}) applied to ${String(context.name)}`);

    return async function (this: This, ...args: Args): Promise<Return> {
      let lastError: unknown;
      for (let attempt: number = 1; attempt <= maxAttempts; attempt++) {
        try {
          return await method.apply(this, args);
        } catch (error) {
          lastError = error;
          console.log(`[retry] ${String(context.name)} attempt ${attempt}/${maxAttempts} failed`);
        }
      }
      throw lastError;
    };
  };
}

class DashboardPage {
  private loadAttempts: number = 0;

  @LogStep
  @RetryOnFailure(3)
  async waitForWidgets(expected: number): Promise<string> {
    this.loadAttempts++;
    // Simulates a page that needs three attempts before its widgets appear.
    if (this.loadAttempts < 3) {
      throw new Error("Widgets not rendered yet");
    }
    return `${expected} widgets visible after ${this.loadAttempts} attempts`;
  }
}

console.log("[define] class DashboardPage is ready");
const dashboard: DashboardPage = new DashboardPage();
console.log(await dashboard.waitForWidgets(4));
```

```bash
[define] RetryOnFailure(3) applied to waitForWidgets
[define] LogStep applied to waitForWidgets
[define] class DashboardPage is ready
[step] waitForWidgets(4)
[retry] waitForWidgets attempt 1/3 failed
[retry] waitForWidgets attempt 2/3 failed
4 widgets visible after 3 attempts
```

Read the output carefully:

1. Both decorators run **before** any instance exists, while the class is being defined, from the bottom up: `RetryOnFailure` first, then `LogStep`.
2. On the call, `LogStep` (the outer wrapper) logs the step **once**, and `RetryOnFailure` (the inner wrapper) retries the original method.
3. `await` at the top level works because the project uses ES modules (Module 0).

**Typing.** `ClassMethodDecoratorContext<This, Method>` is the standard context type. Declaring the decorators generically (`This`, `Args`, `Return`) is what lets TypeScript check that `@RetryOnFailure` is only applied to methods that return a promise, and that the decorated method keeps its exact signature.

> **SDET use case:** Decorators move cross-cutting concerns out of page-object methods: logging each step for the report, retrying operations that are known to be eventually consistent, measuring duration, or taking a screenshot on failure. Use retries with care: they belong on operations that are **legitimately** slow to settle (an API that indexes asynchronously), never as a way to hide a flaky test.

#### Legacy Decorators, for Reference

If you maintain an older framework, you will see this style. It needs its own configuration (`legacy-lab/tsconfig.json`, with `"experimentalDecorators": true`):

```ts
// legacy-lab/src/legacy-decorator.ts
function LegacyLogStep(target: object, propertyKey: string, descriptor: PropertyDescriptor): void {
  const original = descriptor.value as (...args: unknown[]) => unknown;
  descriptor.value = function (this: unknown, ...args: unknown[]): unknown {
    console.log(`[legacy step] ${propertyKey}`);
    return original.apply(this, args);
  };
}

class LoginPage {
  @LegacyLogStep
  submit(): string {
    return "submitted";
  }
}

console.log(new LoginPage().submit());
```

```bash
[legacy step] submit
submitted
```

---

### 8.6 Type-Checker Performance

#### Measuring the Compiler

**Concept.** In a large code base, `tsc` and the editor can become slow. Before optimizing, measure. `--extendedDiagnostics` prints statistics about the last check:

```bash
npx tsc --extendedDiagnostics
```

```bash
Files:             196
Lines:          116507
Identifiers:     90562
Symbols:         62575
Types:             378
Instantiations:      3
Memory used:    51151K
Memory allocs:  107694
Config time:    0.000s
Parse time:     0.029s
Bind time:      0.007s
Check time:     0.000s
Emit time:      0.000s
Total time:     0.038s
```

(Your numbers depend on your project.)

| Line | What it tells you |
|---|---|
| `Files` / `Lines` | How much code is loaded, including every `.d.ts` file from `node_modules` |
| `Types` | How many distinct types the checker created |
| `Instantiations` | How many times a generic type was filled with concrete type arguments. A sudden jump points to an expensive generic type |
| `Memory used` | Memory used by the compiler |
| `Parse` / `Bind` / `Check` / `Emit time` | Time spent in each compiler stage (Module 0) |

Notice that almost all of these ~116,000 lines come from `@types/node`, and that the whole check takes milliseconds: TypeScript 7 is a native rewrite of the compiler, written in Go, that checks files in parallel. `--diagnostics` prints a shorter version of the same report.

For a detailed investigation, `--generateTrace <folder>` writes trace files (`trace.json`, `legend.json`, and several `types_*.json` files) that record which files and types the checker worked on and for how long.

#### The Limits of the Type Checker

The checker protects itself against infinite or exploding work with hard limits. Advanced type-level code (Module 7) can hit them:

```ts
// src/module-8/checker-limits.ts
type Digit = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

// 10 x 10 x 10 = 1,000 members: fine.
type ThreeDigits = `${Digit}${Digit}${Digit}`;

// 10^5 = 100,000 members: over the union limit.
// @ts-expect-error: TS2590, the union is too complex to represent
type FiveDigits = `${Digit}${Digit}${Digit}${Digit}${Digit}`;

// Tail-recursive: the recursive call is the whole result of the branch.
type BuildTuple<N extends number, Acc extends unknown[] = []> = Acc["length"] extends N
  ? Acc
  : BuildTuple<N, [...Acc, unknown]>;

type Tuple999 = BuildTuple<999>;
// @ts-expect-error: TS2589, too deep even for tail recursion
type Tuple1000 = BuildTuple<1000>;

// NOT tail-recursive: the recursive call is wrapped inside a tuple.
type BuildNested<N extends number, Acc extends unknown[] = []> = Acc["length"] extends N
  ? []
  : [unknown, ...BuildNested<N, [...Acc, unknown]>];

type Nested45 = BuildNested<45>;
// @ts-expect-error: TS2589, non-tail recursion hits the limit much earlier
type Nested100 = BuildNested<100>;

const code: ThreeDigits = "042";
const longTuple: Tuple999["length"] = 999;
const nestedTuple: Nested45["length"] = 45;
console.log(code, longTuple, nestedTuple);
```

```bash
042 999 45
```

The real errors:

```bash
error TS2590: Expression produces a union type that is too complex to represent.
error TS2589: Type instantiation is excessively deep and possibly infinite.
```

| Limit | Measured with TypeScript 7.0.2 |
|---|---|
| Members in a union | 100,000 is rejected; keep unions far smaller |
| Tail-recursive conditional types | 999 levels pass, 1,000 fail |
| Non-tail-recursive conditional types | About 50 levels: 45 pass, 60 and 100 fail |

The non-tail limit is approximate on purpose: the checker caches intermediate results, so a type that was already partly computed elsewhere in the program can go a little deeper. Never design a type that lives close to a limit.

**How to stay inside the limits:**

- Write recursive types in **tail position**, with an accumulator parameter (`Acc`), as `BuildTuple` does.
- Replace huge generated unions with a **pattern**: `` `${number}-${number}` `` describes every such string without listing them.
- Measure with `--extendedDiagnostics` before and after a type-level change.

#### Interfaces Versus Intersections

Both `interface B extends A { ... }` and `type B = A & { ... }` combine types, but the checker treats them differently:

| | `interface ... extends` | Intersection `&` |
|---|---|---|
| Identity | A **named** type, created once and cached | Recomputed where it is used, unless it is given a type alias name |
| Conflicting properties | Reported as an error, at the declaration | Silently merged; incompatible properties become `never` |
| Performance in large hierarchies | Faster: relationships between named interfaces are cached | Slower when the same large intersections are rebuilt and compared repeatedly |

```ts
// src/module-8/interface-vs-intersection.ts
interface BaseUser {
  id: string;
}

// The conflict is reported immediately, where the type is declared.
// @ts-expect-error: TS2430, id cannot change from string to number
interface AdminUser extends BaseUser {
  id: number;
}

// The same conflict with an intersection: no error here, "id" silently becomes never.
type MixedUser = { id: string } & { id: number };

// The problem only appears when you try to create a value.
// @ts-expect-error: TS2322, nothing is assignable to never
const mixed: MixedUser = { id: "usr_1" };

console.log(typeof mixed.id);
```

```bash
string
```

```bash
error TS2430: Interface 'AdminUser' incorrectly extends interface 'BaseUser'.
  Types of property 'id' are incompatible.
    Type 'number' is not assignable to type 'string'.
error TS2322: Type 'string' is not assignable to type 'never'.
```

> **Professional rule:** model object hierarchies, such as page objects, API models and fixture types, with `interface ... extends`. Use intersections for small, local combinations (adding a brand, mixing in an option or two), and give the result a name with `type`.

> **SDET use case:** A large Playwright framework with hundreds of page objects, generated API types and complex fixtures can make the editor lag for seconds after each keystroke, which slows the whole team down. Interfaces instead of deep intersections, tail-recursive utility types, and project references that check each package separately keep the feedback loop fast.

---

### Module 8 Exercises

Six architecture-level exercises. Each solution includes `assert` checks or compile-time checks: a correct solution type-checks with `npx tsc` and runs without errors.

#### Exercise 1: A Type-Safe Event Bus (Variance)

Design a small **event bus** for a test runner. Requirements:

1. Event types: `TestStarted = { type: "started"; testName: string }`, `TestFailed = { type: "failed"; testName: string; error: string }`, `TestPassed = { type: "passed"; testName: string; durationMs: number }`.
2. A `Listener<E>` type for a function that receives an event `E`, declared with an explicit variance annotation.
3. A function `createEventBus()` returning an object with `subscribe(listener)` and `publish(event)`, where listeners receive `TestEvent = TestStarted | TestFailed | TestPassed`.
4. A `Listener<TestEvent>` (it handles every event) **must** be accepted where a `Listener<TestFailed>` is expected, and a `Listener<TestFailed>` **must not** be accepted where a `Listener<TestEvent>` is expected. Prove both with code (`@ts-expect-error` for the forbidden one).

**Expected results:**

| Action | Result |
|---|---|
| Subscribe a listener that logs every event, publish 3 events | 3 log lines |
| Assign a `Listener<TestEvent>` to a `Listener<TestFailed>` variable | Compiles |
| Assign a `Listener<TestFailed>` to a `Listener<TestEvent>` variable | `TS2322` |
| Remove `in` from the type and change the parameter to method syntax | The forbidden assignment compiles (bivariance) |

<details>
<summary>Solution</summary>

```ts
// src/module-8/exercise-1.ts
import assert from "node:assert/strict";

type TestStarted = { type: "started"; testName: string };
type TestFailed = { type: "failed"; testName: string; error: string };
type TestPassed = { type: "passed"; testName: string; durationMs: number };
type TestEvent = TestStarted | TestFailed | TestPassed;

// "in": E is only consumed. Property syntax keeps the check contravariant.
type Listener<in E> = {
  handle: (event: E) => void;
};

function createEventBus() {
  const listeners: Listener<TestEvent>[] = [];
  return {
    subscribe(listener: Listener<TestEvent>): void {
      listeners.push(listener);
    },
    publish(event: TestEvent): void {
      for (const listener of listeners) {
        listener.handle(event);
      }
    },
  };
}

const received: string[] = [];
const logEverything: Listener<TestEvent> = {
  handle: (event) => received.push(`${event.type}:${event.testName}`),
};

const bus = createEventBus();
bus.subscribe(logEverything);
bus.publish({ type: "started", testName: "login" });
bus.publish({ type: "failed", testName: "login", error: "timeout" });
bus.publish({ type: "passed", testName: "search", durationMs: 120 });

assert.deepEqual(received, ["started:login", "failed:login", "passed:search"]);

// Allowed (contravariance): a listener for every event can handle failures.
const failureListener: Listener<TestFailed> = logEverything;

// Forbidden: this listener reads "error", which started and passed events do not have.
const onlyFailures: Listener<TestFailed> = {
  handle: (event) => received.push(event.error.toUpperCase()),
};
// @ts-expect-error: TS2322, a failure-only listener cannot receive every event
const unsafe: Listener<TestEvent> = onlyFailures;

console.log(`Events delivered: ${received.length}`, typeof failureListener, typeof unsafe);
```

```bash
Events delivered: 3 object object
```

With method syntax (`handle(event: E): void`) and no `in`, the forbidden assignment compiles, and publishing a `started` event to `onlyFailures` would crash with `Cannot read properties of undefined (reading 'toUpperCase')`.

</details>

#### Exercise 2: Branded IDs and Money in an API Helper

Build the types for a small payments test helper:

1. Branded `CustomerId` (format `cus_` + digits) and `InvoiceId` (format `inv_` + digits), each with a smart constructor that throws on invalid input.
2. A branded `Cents<C>` type for amounts in whole cents, with constructors `usdCents` and `mxnCents`.
3. A function `createInvoice(customerId: CustomerId, amount: Cents<"USD">): { id: InvoiceId; customerId: CustomerId; amount: Cents<"USD"> }`, which builds the invoice ID as `inv_` + the amount.
4. Prove with `@ts-expect-error` that: an `InvoiceId` cannot be passed as a `CustomerId`, a plain string cannot be passed as a `CustomerId`, and `Cents<"MXN">` cannot be passed where `Cents<"USD">` is expected.

**Expected results:**

| Call | Result |
|---|---|
| `toCustomerId("cus_7")` | `"cus_7"` (branded) |
| `toCustomerId("7")` | Error: `Invalid customer ID: 7` |
| `usdCents(10.5)` | Error: `Cents must be a non-negative integer: 10.5` |
| `createInvoice(toCustomerId("cus_7"), usdCents(2500))` | `{ id: "inv_2500", customerId: "cus_7", amount: 2500 }` |

<details>
<summary>Solution</summary>

```ts
// src/module-8/exercise-2.ts
import assert from "node:assert/strict";

declare const brand: unique symbol;
type Brand<T, Name extends string> = T & { readonly [brand]: Name };

type CustomerId = Brand<string, "CustomerId">;
type InvoiceId = Brand<string, "InvoiceId">;
type Cents<C extends string> = Brand<number, `Cents<${C}>`>;

function toCustomerId(raw: string): CustomerId {
  if (!/^cus_\d+$/.test(raw)) throw new Error(`Invalid customer ID: ${raw}`);
  return raw as CustomerId;
}

function toInvoiceId(raw: string): InvoiceId {
  if (!/^inv_\d+$/.test(raw)) throw new Error(`Invalid invoice ID: ${raw}`);
  return raw as InvoiceId;
}

function centsOf<C extends string>(value: number): Cents<C> {
  if (!Number.isInteger(value) || value < 0) {
    throw new Error(`Cents must be a non-negative integer: ${value}`);
  }
  return value as Cents<C>;
}

const usdCents = (value: number): Cents<"USD"> => centsOf<"USD">(value);
const mxnCents = (value: number): Cents<"MXN"> => centsOf<"MXN">(value);

type Invoice = { id: InvoiceId; customerId: CustomerId; amount: Cents<"USD"> };

function createInvoice(customerId: CustomerId, amount: Cents<"USD">): Invoice {
  return { id: toInvoiceId(`inv_${amount}`), customerId, amount };
}

const customer: CustomerId = toCustomerId("cus_7");
const invoice: Invoice = createInvoice(customer, usdCents(2500));

assert.deepEqual(invoice, { id: "inv_2500", customerId: "cus_7", amount: 2500 });
assert.throws(() => toCustomerId("7"), { message: "Invalid customer ID: 7" });
assert.throws(() => usdCents(10.5), { message: "Cents must be a non-negative integer: 10.5" });

function compileTimeChecks(): void {
  // @ts-expect-error: TS2345, an InvoiceId is not a CustomerId
  createInvoice(invoice.id, usdCents(100));
  // @ts-expect-error: TS2345, a plain string has no brand
  createInvoice("cus_7", usdCents(100));
  // @ts-expect-error: TS2345, pesos are not dollars
  createInvoice(customer, mxnCents(100));
}

console.log(`Invoice ${invoice.id} created`, typeof compileTimeChecks);
```

```bash
Invoice inv_2500 created function
```

Wrapping the forbidden calls in a function that is never called keeps them as **compile-time** proofs without running them.

</details>

#### Exercise 3: Migrate Code to the Production Configuration

This code type-checks with the Module 0 configuration. Copy it to `strict-lab/src/exercise-3.ts`, run `npx tsc` from `strict-lab/`, and fix every error **without** using `any`, `as`, `!` (the non-null assertion) or `@ts-ignore`.

```ts
// strict-lab/src/exercise-3-start.ts
// @ts-nocheck: remove this line inside strict-lab during the exercise
import { TestUser } from "./types-only.ts";

type RunOptions = { headless?: boolean; workers?: number };

class BaseSuite {
  setUp(): string {
    return "base setUp";
  }
}

class CheckoutSuite extends BaseSuite {
  setUp(): string {
    return "checkout setUp";
  }
}

function firstUserEmail(users: TestUser[]): string {
  return users[0].email;
}

function mergeOptions(overrides: RunOptions): RunOptions {
  const defaults: RunOptions = { headless: true, workers: 4 };
  return { ...defaults, ...overrides };
}

const options: RunOptions = mergeOptions({ workers: undefined });
console.log(firstUserEmail([{ email: "qa@example.com" }]), options, new CheckoutSuite().setUp());
```

**Expected results:**

| Error before the fix | Option that reports it |
|---|---|
| `TS1484` on the import | `verbatimModuleSyntax` |
| `TS4114` on `setUp` | `noImplicitOverride` |
| `TS2532: Object is possibly 'undefined'` on `users[0].email` | `noUncheckedIndexedAccess` |
| `TS2379` on `mergeOptions({ workers: undefined })` | `exactOptionalPropertyTypes` |

After the fix, `npx tsc` reports no errors, and the file prints:

```bash
qa@example.com { headless: true, workers: 4 } checkout setUp
```

<details>
<summary>Solution</summary>

```ts
// strict-lab/src/exercise-3.ts
import assert from "node:assert/strict";
// Fix 1 (verbatimModuleSyntax): a type-only import.
import type { TestUser } from "./types-only.ts";

type RunOptions = { headless?: boolean; workers?: number };

class BaseSuite {
  setUp(): string {
    return "base setUp";
  }
}

class CheckoutSuite extends BaseSuite {
  // Fix 2 (noImplicitOverride): declare the override.
  override setUp(): string {
    return "checkout setUp";
  }
}

function firstUserEmail(users: TestUser[]): string {
  // Fix 3 (noUncheckedIndexedAccess): handle the empty list explicitly.
  const first: TestUser | undefined = users[0];
  if (first === undefined) {
    throw new Error("Expected at least one test user");
  }
  return first.email;
}

function mergeOptions(overrides: RunOptions): RunOptions {
  const defaults: RunOptions = { headless: true, workers: 4 };
  return { ...defaults, ...overrides };
}

// Fix 4 (exactOptionalPropertyTypes): omit the property instead of passing undefined.
// The original call ALSO had a runtime bug: { workers: undefined } erased the default of 4.
const options: RunOptions = mergeOptions({});

assert.deepEqual(options, { headless: true, workers: 4 });
assert.throws(() => firstUserEmail([]), { message: "Expected at least one test user" });
console.log(firstUserEmail([{ email: "qa@example.com" }]), options, new CheckoutSuite().setUp());
```

```bash
qa@example.com { headless: true, workers: 4 } checkout setUp
```

Fix 4 shows why `exactOptionalPropertyTypes` matters: with the original code, the output would have been `{ headless: true, workers: undefined }`, and a test runner reading `workers` would have lost its default silently.

</details>

#### Exercise 4: Typed and Validated Environment Configuration

Extend the environment declarations of section 8.4 and write a startup validator:

1. Add `API_TOKEN?: string` and `WORKERS?: string` to `NodeJS.ProcessEnv` in a new declaration file.
2. Write `loadConfig(env: NodeJS.ProcessEnv)` that returns `{ baseUrl: string; testEnv: "local" | "staging" | "production"; workers: number; apiToken: string }`.
3. Rules: `BASE_URL` is required and must start with `http://` or `https://`; `TEST_ENV` defaults to `"local"` and must be one of the three values; `WORKERS` defaults to `2` and must be an integer from 1 to 16; `API_TOKEN` is required. Each problem throws an `Error` that names the variable.
4. Receive `env` as a parameter instead of reading `process.env` directly, so the function can be tested with any input.

**Expected results:**

| Input | Result |
|---|---|
| `{ BASE_URL: "https://staging.example.com", TEST_ENV: "staging", WORKERS: "4", API_TOKEN: "abc" }` | `{ baseUrl: "https://staging.example.com", testEnv: "staging", workers: 4, apiToken: "abc" }` |
| `{ BASE_URL: "http://localhost:3000", API_TOKEN: "abc" }` | `{ ..., testEnv: "local", workers: 2, ... }` |
| Missing `BASE_URL` | Error: `BASE_URL is required` |
| `BASE_URL: "staging.example.com"` | Error: `BASE_URL must start with http:// or https://` |
| `TEST_ENV: "prod"` | Error: `TEST_ENV must be one of: local, staging, production` |
| `WORKERS: "0"` | Error: `WORKERS must be an integer between 1 and 16` |

<details>
<summary>Solution</summary>

```ts
// src/module-8/exercise-4-env.d.ts
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      API_TOKEN?: string;
      WORKERS?: string;
    }
  }
}

export {};
```

```ts
// src/module-8/exercise-4.ts
import assert from "node:assert/strict";

type TestEnv = "local" | "staging" | "production";
type Config = { baseUrl: string; testEnv: TestEnv; workers: number; apiToken: string };

const TEST_ENVS: readonly TestEnv[] = ["local", "staging", "production"];

function isTestEnv(value: string): value is TestEnv {
  return (TEST_ENVS as readonly string[]).includes(value);
}

function loadConfig(env: NodeJS.ProcessEnv): Config {
  const baseUrl: string | undefined = env.BASE_URL;
  if (baseUrl === undefined || baseUrl === "") {
    throw new Error("BASE_URL is required");
  }
  if (!/^https?:\/\//.test(baseUrl)) {
    throw new Error("BASE_URL must start with http:// or https://");
  }

  const rawEnv: string = env.TEST_ENV ?? "local";
  if (!isTestEnv(rawEnv)) {
    throw new Error(`TEST_ENV must be one of: ${TEST_ENVS.join(", ")}`);
  }

  const workers: number = Number(env.WORKERS ?? "2");
  if (!Number.isInteger(workers) || workers < 1 || workers > 16) {
    throw new Error("WORKERS must be an integer between 1 and 16");
  }

  const apiToken: string | undefined = env.API_TOKEN;
  if (apiToken === undefined || apiToken === "") {
    throw new Error("API_TOKEN is required");
  }

  return { baseUrl, testEnv: rawEnv, workers, apiToken };
}

assert.deepEqual(
  loadConfig({ BASE_URL: "https://staging.example.com", TEST_ENV: "staging", WORKERS: "4", API_TOKEN: "abc" }),
  { baseUrl: "https://staging.example.com", testEnv: "staging", workers: 4, apiToken: "abc" },
);
assert.deepEqual(loadConfig({ BASE_URL: "http://localhost:3000", API_TOKEN: "abc" }), {
  baseUrl: "http://localhost:3000",
  testEnv: "local",
  workers: 2,
  apiToken: "abc",
});
assert.throws(() => loadConfig({ API_TOKEN: "abc" }), { message: "BASE_URL is required" });
assert.throws(() => loadConfig({ BASE_URL: "staging.example.com", API_TOKEN: "abc" }), {
  message: "BASE_URL must start with http:// or https://",
});
assert.throws(
  // @ts-expect-error: TS2322, "prod" is not one of the declared TEST_ENV values
  () => loadConfig({ BASE_URL: "https://x.example.com", TEST_ENV: "prod", API_TOKEN: "abc" }),
  { message: "TEST_ENV must be one of: local, staging, production" },
);
assert.throws(() => loadConfig({ BASE_URL: "https://x.example.com", WORKERS: "0", API_TOKEN: "abc" }), {
  message: "WORKERS must be an integer between 1 and 16",
});
console.log("Configuration loader validated");
```

```bash
Configuration loader validated
```

Two layers protect the configuration: the **declaration** makes a typo such as `env.BASE_ULR` or a literal `"prod"` a compile error, and the **validator** catches what only exists at runtime, such as a value typed in a CI settings page. `value is TestEnv` is a type predicate (Module 6).

</details>

#### Exercise 5: A Decorated Page Object

Write two standard decorators and apply them to a page object:

1. `@Step(description: string)`: a decorator factory. Before calling the method, it pushes `` `→ ${description}` `` to a shared `stepLog: string[]`; after the method's promise resolves, it pushes `` `✔ ${description}` ``; if it rejects, it pushes `` `✘ ${description}` `` and rethrows.
2. `@Bound`: a decorator that uses `context.addInitializer` to bind the method to each new instance, so the method keeps its `this` when passed as a callback (Module 1).
3. A class `CartPage` with `private items: string[] = []`, an `async addItem(name: string): Promise<number>` decorated with both, and an `async checkout(): Promise<string>` decorated with `@Step("Checkout")` that rejects with `Error("Cart is empty")` when there are no items.

**Expected results:**

| Action | `stepLog` after the action |
|---|---|
| `const add = cart.addItem; await add("Keyboard")` (detached!) | `["→ Add item", "✔ Add item"]` and returns `1` |
| `await new CartPage().checkout()` | `["→ Checkout", "✘ Checkout"]`, rejects with `Cart is empty` |

<details>
<summary>Solution</summary>

```ts
// src/module-8/exercise-5.ts
import assert from "node:assert/strict";

const stepLog: string[] = [];

function Step(description: string) {
  return function <This, Args extends unknown[], Return>(
    method: (this: This, ...args: Args) => Promise<Return>,
    _context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Promise<Return>>,
  ): (this: This, ...args: Args) => Promise<Return> {
    return async function (this: This, ...args: Args): Promise<Return> {
      stepLog.push(`→ ${description}`);
      try {
        const result: Return = await method.apply(this, args);
        stepLog.push(`✔ ${description}`);
        return result;
      } catch (error) {
        stepLog.push(`✘ ${description}`);
        throw error;
      }
    };
  };
}

function Bound<This extends object, Args extends unknown[], Return>(
  _method: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>,
): void {
  // Runs once per new instance, while the constructor runs.
  context.addInitializer(function (this: This): void {
    const name: string | symbol = context.name;
    // View the instance as a dictionary of methods, to read and replace one by name.
    const instance = this as unknown as { [key: string | symbol]: (this: This, ...args: Args) => Return };
    const original: ((this: This, ...args: Args) => Return) | undefined = instance[name];
    if (original !== undefined) {
      instance[name] = original.bind(this);
    }
  });
}

class CartPage {
  private items: string[] = [];

  @Bound
  @Step("Add item")
  async addItem(name: string): Promise<number> {
    this.items.push(name);
    return this.items.length;
  }

  @Step("Checkout")
  async checkout(): Promise<string> {
    if (this.items.length === 0) {
      throw new Error("Cart is empty");
    }
    return `Ordered ${this.items.length} items`;
  }
}

const cart: CartPage = new CartPage();
const add: (name: string) => Promise<number> = cart.addItem; // Detached on purpose.
assert.equal(await add("Keyboard"), 1);
assert.deepEqual(stepLog, ["→ Add item", "✔ Add item"]);

stepLog.length = 0;
await assert.rejects(() => new CartPage().checkout(), { message: "Cart is empty" });
assert.deepEqual(stepLog, ["→ Checkout", "✘ Checkout"]);

console.log("Decorated page object behaves correctly");
```

```bash
Decorated page object behaves correctly
```

- Parameters that start with `_`, such as `_context`, are a convention for "received but intentionally unused".
- `@Bound` is written **above** `@Step`, so it receives the method already wrapped by `@Step`, and the initializer binds that final, wrapped version.
- `assert.rejects` is the asynchronous version of `assert.throws`: it awaits the promise and checks that it rejects.

</details>

#### Exercise 6: Make an Exploding Type Scale

A teammate wrote these types for test-data generation. Both fail to compile when used with realistic sizes:

```ts
// src/module-8/exercise-6-start.ts
// Builds a string by repeating Text N times.
type RepeatSlow<Text extends string, N extends number, Count extends unknown[] = []> = Count["length"] extends N
  ? ""
  : `${Text}${RepeatSlow<Text, N, [...Count, unknown]>}`;

// Every valid four-digit PIN, followed by a four-letter suffix.
type Letter = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J";
type Digit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";

// @ts-expect-error: TS2589, the non-tail recursion is too deep
type Padding = RepeatSlow<"-", 60>;

// @ts-expect-error: TS2590, 10^4 x 10^4 = 100,000,000 members
type PinCode = `${Digit}${Digit}${Digit}${Digit}-${Letter}${Letter}${Letter}${Letter}`;
```

Rewrite them:

1. `Repeat<Text, N>`: a **tail-recursive** version with an accumulator, so `Repeat<"-", 60>` produces a string of 60 dashes, and `Repeat<"ab", 300>` also compiles.
2. `PinCode`: a type that accepts `"1234-ABCD"` and rejects `"12a4-ABCD"` **without** listing every combination. Use a pattern based on `${number}` and a runtime-validated branded type, or a template that checks each part separately.
3. Measure with `npx tsc --extendedDiagnostics` before and after, and compare the `Instantiations` line.

**Expected results:**

| Check | Result |
|---|---|
| `Repeat<"-", 3>` | `"---"` |
| `Repeat<"-", 60>["length"]` | `60` |
| `Repeat<"ab", 300>` | Compiles |
| `toPinCode("1234-ABCD")` | `"1234-ABCD"` (branded `PinCode`) |
| `toPinCode("12a4-ABCD")` | Error: `Invalid PIN code: 12a4-ABCD` |
| `toPinCode("1234-ABCK")` | Error (`K` is not an allowed letter) |

<details>
<summary>Solution</summary>

```ts
// src/module-8/exercise-6.ts
import assert from "node:assert/strict";

// Tail-recursive: the recursive call IS the result of the branch; the text grows in Acc.
type Repeat<
  Text extends string,
  N extends number,
  Count extends unknown[] = [],
  Acc extends string = "",
> = Count["length"] extends N ? Acc : Repeat<Text, N, [...Count, unknown], `${Acc}${Text}`>;

type ThreeDashes = Repeat<"-", 3>;
const dashes: ThreeDashes = "---";

// Compile-time proof that the length is exactly 60.
type LengthOf<S extends string, Count extends unknown[] = []> = S extends `${string}${infer Rest}`
  ? LengthOf<Rest, [...Count, unknown]>
  : Count["length"];
const sixty: LengthOf<Repeat<"-", 60>> = 60;

type Long = Repeat<"ab", 300>;
const longPrefix: Long extends `abab${string}` ? true : false = true;

// PinCode: a branded string validated at runtime, instead of a 100-million-member union.
declare const pinBrand: unique symbol;
type PinCode = `${string}-${string}` & { readonly [pinBrand]: true };

const PIN_PATTERN: RegExp = /^\d{4}-[A-J]{4}$/;

function toPinCode(raw: string): PinCode {
  if (!PIN_PATTERN.test(raw)) {
    throw new Error(`Invalid PIN code: ${raw}`);
  }
  return raw as PinCode;
}

assert.equal(dashes, "---");
assert.equal(sixty, 60);
assert.equal(longPrefix, true);
assert.equal(toPinCode("1234-ABCD"), "1234-ABCD");
assert.throws(() => toPinCode("12a4-ABCD"), { message: "Invalid PIN code: 12a4-ABCD" });
assert.throws(() => toPinCode("1234-ABCK"));
console.log("Types scale and PIN codes are validated");
```

```bash
Types scale and PIN codes are validated
```

- `Repeat` keeps the growing string in the `Acc` parameter, so the recursive call is in **tail position**, and the checker can evaluate it without stacking up nested work: it handles hundreds of levels instead of fewer than 50.
- `LengthOf` uses `infer` (Module 7) to remove one character per step, counting them in a tuple.
- `PinCode` moves the precise check to runtime, where a regular expression validates in microseconds what a union of 100,000,000 members cannot even represent, and the brand guarantees that only validated values reach the rest of the code.

</details>
