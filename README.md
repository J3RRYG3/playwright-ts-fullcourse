#Playwright TS full Course

## configuracion inicial
- Creating package json file: 

` npm init -y `

- Instalando TypeScript

`npm install -g typescript`

si no deja instalarlo de forma global (mac) hazlo de forma local de esta forma:

`nmp install -D typescript`


- Creando archivo tsconfig.json

se archivo le dice a TypeScript cómo debe revisar y compilar tu código.

`npx tsc --init`

| Opción | Para qué sirve |
|---|---|
| `target` | A qué versión de JavaScript se convierte tu TS (ES2020, ESNext, etc.) |
| `module` | El sistema de módulos: `commonjs` (`require`) o `esnext` (`import`) |
| `strict` | Activa las revisiones estrictas de tipos. Recomendado: `true` |
| `outDir` | La carpeta donde se guardan los `.js` compilados (por ejemplo `dist/`) |
| `rootDir` | La carpeta donde está tu código `.ts` |
| `include` / `exclude` | Qué archivos revisa TS y cuáles ignora |
| `esModuleInterop` | Permite importar librerías CommonJS con `import x from '...'` |

- instalando Playwright

`npm init playwright@latest`

## comando para ejecutar archivos .ts
- para ejecutar archivos .ts sin compilar a .js que no es lo recomendado ejecutar siempre lo sigueiente:

`node <filename>.ts`

