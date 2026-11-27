# Playwright TS Full Course

Proyecto de práctica para aprender automatización de pruebas con **Playwright** y **TypeScript**.

## Contenido

- [Lecciones de TypeScript](ts-crash-course.md)

## Requisitos

- [Node.js](https://nodejs.org) 23.6 o superior, que ejecuta archivos `.ts` de forma nativa.

## Configuración inicial

### 1. Crear el archivo `package.json`

```bash
npm init -y
```

### 2. Instalar TypeScript

Instálalo de forma local en el proyecto, junto con los tipos de Node.js:

```bash
npm install -D typescript @types/node
```

> **Nota:** evita `npm install -g typescript`. En macOS suele fallar con el error `EACCES` por falta de permisos, y la instalación local garantiza que todos usen la misma versión.

### 3. Crear el archivo `tsconfig.json`

Este archivo le dice a TypeScript cómo debe revisar y compilar el código.

```bash
npx tsc --init
```

Opciones principales:

| Opción | Para qué sirve |
|---|---|
| `target` | A qué versión de JavaScript se convierte el código TS (ES2020, ESNext, etc.) |
| `module` | El sistema de módulos: `commonjs` (`require`) o `esnext` (`import`) |
| `strict` | Activa las revisiones estrictas de tipos. Recomendado: `true` |
| `outDir` | La carpeta donde se guardan los `.js` compilados (por ejemplo, `dist/`) |
| `rootDir` | La carpeta donde está el código `.ts` |
| `include` / `exclude` | Qué archivos revisa TS y cuáles ignora |
| `esModuleInterop` | Permite importar librerías CommonJS con `import x from '...'` |
| `noEmit` | Solo revisa los tipos, sin generar archivos `.js` |

### 4. Instalar Playwright

```bash
npm init playwright@latest
```

## Comandos

### Ejecutar un archivo `.ts`

Ejecuta el archivo directamente, sin compilarlo a `.js`:

```bash
node <filename>.ts
```

> **Nota:** Node.js no soporta `enum` ni `namespace` de forma nativa. Para esos archivos, usa:
>
> ```bash
> npx tsx <filename>.ts
> ```

### Revisar errores de tipos

```bash
npx tsc
```

### Ejecutar los tests de Playwright

```bash
npx playwright test
```

### Ver el reporte de resultados

```bash
npx playwright show-report
```
