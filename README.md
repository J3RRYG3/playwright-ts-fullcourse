# Playwright TS Full Course

A practice project for learning test automation with **Playwright** and **TypeScript**, from zero programming experience to professional SDET level.

## Contents

| Document | What it is |
|---|---|
| [TypeScript for SDETs: The Ultimate Course](ts-course/typescript-ultimate-course.md) | The main TypeScript manual: 9 modules with exercises and solutions |
| [Ultimate TypeScript Manual (PDF)](ts-course/UltimateTSManual.pdf) | The same manual as a printable PDF, with bookmarks and every solution visible |
| [Playwright Ultimate Course](ts-course/playwright-ultimate-course.md) | The corporate Playwright reference book in Spanish: 7 parts, 22 modules (including 10.B: real-time networking, mTLS, component testing and flakiness governance) and an appendix ([PDF](ts-course/playwright-ultimate-course.pdf)) |
| [TypeScript para SDETs: El curso definitivo](ts-course/manual-definitivo-ts.md) | The full manual in Latin American Spanish, including the code |
| [Manual definitivo de TypeScript (PDF)](ts-course/manual-definitivo-TS.pdf) | The Spanish manual as a printable PDF |
| [TypeScript Quick Lessons](ts-course/ts-crash-course.md) | Short personal notes with the TypeScript basics |
| [Manual requirements](requerimiento.md) | The specification the manual was written from (in Spanish) |

> **New to TypeScript?** This course assumes you know the TypeScript basics. If you don't, start with the [TypeScript for SDETs: The Ultimate Course](ts-course/typescript-ultimate-course.md). It starts from zero and covers everything you'll need for the rest of the course: the development environment, how the runtime executes your code, strings and regular expressions, arrays and collections, classes and Page Objects, async code, and the type system from the basics to expert level, with exercises and solutions in every module.

### Course Modules

| Module | Topic | Exercises |
|---|---|---|
| [0](ts-course/typescript-ultimate-course.md#module-0-development-environment-tools-and-running-code-without-manual-compilation) | Development environment, tools, and running code without compiling | 5 |
| [1](ts-course/typescript-ultimate-course.md#module-1-language-fundamentals-memory-and-the-execution-engine) | Language fundamentals, memory, and the execution engine | 8 |
| [2](ts-course/typescript-ultimate-course.md#module-2-mastering-strings-and-regular-expressions) | Strings and regular expressions | 10 |
| [3](ts-course/typescript-ultimate-course.md#module-3-arrays-collections-tuples-and-functional-methods) | Arrays, collections, tuples, and functional methods | 10 |
| [4](ts-course/typescript-ultimate-course.md#module-4-data-modeling-advanced-functions-and-oop-in-typescript) | Data modeling, advanced functions, and OOP (Page Object Model) | 8 |
| [5](ts-course/typescript-ultimate-course.md#module-5-asynchrony-concurrency-and-robust-error-handling) | Asynchrony, concurrency, and error handling | 10 |
| [6](ts-course/typescript-ultimate-course.md#module-6-the-intermediate-type-system) | Unions, narrowing, and generics | 10 |
| [7](ts-course/typescript-ultimate-course.md#module-7-type-level-manipulation-and-metaprogramming) | Type-level manipulation and metaprogramming | 10 |
| [8](ts-course/typescript-ultimate-course.md#module-8-architecture-the-compiler-and-expert-techniques) | Architecture, the compiler, and expert techniques | 6 |

## Requirements

- [Node.js](https://nodejs.org) **24 or later** (an LTS version is recommended). These versions run `.ts` files natively.
- npm, which is installed together with Node.js.
- [Git](https://git-scm.com).
- [VS Code](https://code.visualstudio.com) (recommended), with the extensions listed in [Recommended VS Code Extensions](#recommended-vs-code-extensions).

Check your versions:

```bash
node -v
npm -v
```

## Quick Start

To work with this repository on a new machine:

```bash
git clone https://github.com/J3RRYG3/playwright-ts-fullcourse.git
cd playwright-ts-fullcourse
npm ci
npx playwright install
npx playwright test
```

| Command | What it does |
|---|---|
| `npm ci` | Installs the exact dependency versions recorded in `package-lock.json` |
| `npx playwright install` | Downloads the browsers Playwright uses (Chromium, Firefox and WebKit) |
| `npx playwright test` | Runs every test in the `tests/` folder |

## Project Structure

```
playwright-ts-fullcourse/
├── CLAUDE.md                    # Project guide for Claude Code (kept up to date on every change)
├── tests/                       # Playwright tests (*.spec.ts)
│   └── example.spec.ts
├── playwright.config.ts         # Playwright configuration: browsers, reporter, retries
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Project definition and dependencies
├── package-lock.json            # Exact dependency versions (commit it, never edit it by hand)
├── ts-course/                    # TypeScript course materials
│   ├── typescript-ultimate-course.md  # The TypeScript manual
│   ├── UltimateTSManual.pdf           # The manual as a PDF
│   ├── manual-definitivo-ts.md        # The manual in Spanish
│   ├── manual-definitivo-TS.pdf       # The Spanish manual as a PDF
│   ├── playwright-ultimate-course.md  # The Playwright book (in Spanish)
│   ├── playwright-ultimate-course.pdf # The Playwright book as a PDF
│   └── ts-crash-course.md             # Quick TypeScript notes
├── tools/pdf/                   # PDF generator for the manuals (see tools/pdf/README.md)
├── requerimiento.md             # Requirements for the manual
└── README.md
```

Practice code from the TypeScript manual goes in a `src/` folder, which `tsconfig.json` already includes.

## Setup From Scratch

These are the steps that were used to build this project. You only need them to create a similar project yourself; to work with this repository, follow [Quick Start](#quick-start).

### 1. Create the `package.json` file

```bash
npm init -y
npm pkg set type=module
```

`"type": "module"` makes the project use **ES modules**, the modern `import`/`export` syntax.

### 2. Install TypeScript

Install it locally in the project, along with the Node.js type definitions:

```bash
npm install -D typescript @types/node
```

> **Note:** Avoid `npm install -g typescript`. On macOS it often fails with an `EACCES` permission error, and a local install ensures everyone uses the same version.

### 3. Create the `tsconfig.json` file

This file tells TypeScript which files to check and which rules to apply. Create it by hand with this content:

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
  "include": ["src/**/*", "tests/**/*", "playwright.config.ts"]
}
```

> **Note:** Avoid generating this file with `npx tsc --init`. In TypeScript 7, it creates a template with very strict options (`verbatimModuleSyntax`, `exactOptionalPropertyTypes`) and `"types": []`, which cause confusing errors in a project like this one.

What each option does:

| Option | Purpose |
|---|---|
| `target` | The JavaScript version the code is written for. ES2023 includes array methods such as `toSorted()` and `toReversed()` |
| `lib` | The built-in type definitions to load. `DOM` adds browser types (`document`, `window`) for code that runs inside `page.evaluate()` |
| `module` | The module system. `NodeNext` follows Node.js's rules, which read `"type"` from `package.json` |
| `moduleResolution` | How imports are found. With `NodeNext`, relative imports need the file extension: `./utils.ts` |
| `strict` | Enables the whole family of strict type checks. Always `true` |
| `noImplicitAny` | Reports any value whose type cannot be determined, instead of silently using `any` |
| `types` | Loads the Node.js type definitions (`process`, `node:test`…). Since TypeScript 6, they do not load unless listed here |
| `noEmit` | Only checks types and never generates `.js` files. Playwright and tsx run the `.ts` files directly |
| `allowImportingTsExtensions` | Allows imports that end in `.ts`. It requires `noEmit` |
| `skipLibCheck` | Skips checking the type files inside `node_modules`, which is faster and avoids errors you cannot fix |
| `include` | The files TypeScript checks |

The [TypeScript manual](ts-course/typescript-ultimate-course.md#05-the-base-tsconfigjson-line-by-line) explains each option in depth.

### 4. Install Playwright

```bash
npm init playwright@latest
```

When asked, choose **TypeScript**, put the tests in **tests**, and install the browsers. This creates `playwright.config.ts`, an example test, and installs `@playwright/test`.

## Commands

### TypeScript

| Command | What it does |
|---|---|
| `npx tsc` | Checks the types of the whole project, without generating any file |
| `npx tsx <file>.ts` | Runs a `.ts` file. Supports all TypeScript syntax |
| `node <file>.ts` | Runs a `.ts` file with Node.js's native support. Faster, but does not support `enum`, `namespace`, parameter properties or decorators |

> **Note:** Running a file does **not** check its types: `node` and `tsx` run the code even if it has type errors. Always run `npx tsc` as well.

### Playwright

| Command | What it does |
|---|---|
| `npx playwright test` | Runs every test in every configured browser |
| `npx playwright test tests/example.spec.ts` | Runs a single test file |
| `npx playwright test --project=chromium` | Runs the tests in one browser only |
| `npx playwright test --headed` | Runs the tests with a visible browser window |
| `npx playwright test --ui` | Opens UI mode: run, watch and debug tests step by step |
| `npx playwright test --debug` | Runs the tests with the Playwright Inspector, pausing on each action |
| `npx playwright test --list` | Lists the tests without running them |
| `npx playwright show-report` | Opens the HTML report of the last run |
| `npx playwright codegen <url>` | Records your actions in a browser and generates test code |

### PDF manuals

| Command | What it does |
|---|---|
| `npm run pdf:playwright` | Regenerates `ts-course/playwright-ultimate-course.pdf` |
| `npm run pdf:ts-en` | Regenerates `ts-course/UltimateTSManual.pdf` |
| `npm run pdf:ts-es` | Regenerates `ts-course/manual-definitivo-TS.pdf` |
| `npm run pdf:all` | Regenerates all three and verifies that every part and module is in each PDF |

The generator lives in [`tools/pdf/`](tools/pdf/README.md); its README explains the one-time setup.

## Recommended VS Code Extensions

| Extension | ID | Why |
|---|---|---|
| Playwright Test for VSCode | `ms-playwright.playwright` | Run and debug tests from the editor, record tests, pick locators |
| Prettier | `esbenp.prettier-vscode` | Formats the code automatically on save |
| Error Lens | `usernamehw.errorlens` | Shows errors at the end of the line where they happen |
| Pretty TypeScript Errors | `yoavbls.pretty-ts-errors` | Makes long TypeScript error messages readable |
| ESLint | `dbaeumer.vscode-eslint` | Reports dangerous code patterns, such as a missing `await` |

Install any of them from the terminal:

```bash
code --install-extension ms-playwright.playwright
```

> **Note:** As of November 2026, `typescript-eslint` only supports TypeScript versions below 6.1, so ESLint is not configured in this project, which uses TypeScript 7. See [Module 0](ts-course/typescript-ultimate-course.md#essential-extensions) for details.

## Troubleshooting

| Problem | Cause | Fix |
|---|---|---|
| `npm error code EACCES` when installing | A global install (`-g`) tries to write to a system folder | Install locally with `npm install -D <package>` and run it with `npx` |
| `zsh: command not found: tsc` | The tool is installed in the project, not globally | Prefix the command with `npx`: `npx tsc` |
| `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX` | Native Node.js does not support `enum`, `namespace`, parameter properties or decorators | Run the file with `npx tsx <file>.ts` |
| `error TS2835: Relative import paths need explicit file extensions` | With `NodeNext`, relative imports need the extension | Write the import with `.ts`: `import { x } from "./utils.ts"` |
| `error TS2591: Cannot find name 'process'` | The Node.js types are not loaded | Install `@types/node` and keep `"types": ["node"]` in `tsconfig.json` |
| `error TS5112: tsconfig.json is present but will not be loaded` | A file name was passed to `tsc` | Run `npx tsc` without a file name |
| `.js` files appear next to the `.ts` files | `tsc` ran without `noEmit` | Delete them and keep `"noEmit": true` in `tsconfig.json` |
| `ts-node` crashes with `Cannot read properties of undefined (reading 'fileExists')` | ts-node does not work with TypeScript 7 | Use `npx tsx <file>.ts` instead |
