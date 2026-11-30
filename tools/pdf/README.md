# Generador de PDF de los manuales

Convierte cada manual de `ts-course/` de Markdown a PDF con calidad editorial: portada, índice con enlaces internos, una página nueva por parte y por módulo, código resaltado, soluciones abiertas, marcadores y pie con número de página.

## Uso

Desde la raíz del repositorio:

```bash
npm run pdf:playwright   # ts-course/playwright-ultimate-course.pdf
npm run pdf:ts-en        # ts-course/UltimateTSManual.pdf
npm run pdf:ts-es        # ts-course/manual-definitivo-TS.pdf
npm run pdf:all          # los tres
```

Regenera el PDF cada vez que cambies su Markdown.

## Instalación (una sola vez)

Necesita las dependencias del proyecto raíz (`npm install`, que trae Playwright y su Chromium) más las de esta carpeta:

```bash
cd tools/pdf
npm install                       # marked 15.0.12 y highlight.js 11.12.0
python3 -m venv .venv             # entorno de Python local, ignorado por Git
.venv/bin/pip install -r requirements.txt   # pypdf 7.2.0
```

Si `.venv` no existe, `build.mjs` usa el `python3` del sistema, que entonces necesita `pypdf` instalado.

## Cómo funciona

1. **`build.mjs`** lee la configuración del libro en `books.json` y convierte el Markdown a HTML con `marked`:
   - Genera anclas estilo GitHub, para que los enlaces del índice funcionen dentro del PDF.
   - Resalta el código con `highlight.js` (TypeScript, Bash, JSON, YAML, Gherkin, Dockerfile).
   - Abre todos los `<details>`, porque en papel no se puede hacer clic.
   - Asigna clases a las partes (`# Parte …`) y a los módulos (`## Módulo N …`, `## Module N …`, `## Apéndice …`) para los saltos de página.
2. **Guarda de desbordamiento:** antes de imprimir, mide el HTML al ancho útil de la hoja carta. Si algún elemento es más ancho que la hoja, el proceso **falla** e indica cuál y en qué sección. Sin esta guarda, Chromium encoge todo el documento en silencio para que ese elemento quepa: el texto se ve más chico y el PDF tiene menos páginas. `styles.css` evita la mayoría de los casos (`overflow-wrap: anywhere` en código y celdas, `white-space: break-spaces` en bloques de código).
3. Imprime el HTML con `page.pdf()` del Chromium de Playwright: tamaño carta, `outline: true` para los marcadores y `tagged: true` para la accesibilidad.
4. **`fix_outline.py`** restaura los títulos de los marcadores (Chromium elimina el espacio donde un título se corta de línea) y fija el título del documento.
5. **`verify_pdf.py`** comprueba el PDF final contra su Markdown y termina con error si algo no cuadra:
   - **Partes y módulos:** cada uno debe tener su marcador en el PDF. Imprime la página donde empieza cada uno.
   - **Soluciones:** cuenta los `<summary>` del Markdown y los títulos de solución ("Solution"/"Solución") del PDF; los dos números deben coincidir. Imprime también la página de la última solución.

> **Nota:** Algunos visores integrados en chats y editores dejan de leer un PDF grande alrededor de la página 200, por límite de búfer, y el documento *parece* truncado. Antes de sospechar del generador, corre `verify_pdf.py`: lee el archivo completo y reporta exactamente qué contiene.

## Archivos

| Archivo | Para qué |
|---|---|
| `books.json` | Un libro por entrada: Markdown de entrada, PDF de salida, idioma, textos de portada y colores |
| `build.mjs` | El generador |
| `styles.css` | Estilos de impresión; los colores de cada libro llegan como variables CSS |
| `fix_outline.py` | Corrige los títulos de los marcadores |
| `verify_pdf.py` | Verifica que no falte ninguna parte, módulo ni solución |
| `package.json`, `package-lock.json`, `requirements.txt` | Versiones exactas de las dependencias |

`node_modules/`, `.venv/` y `.build/` (HTML y PDF intermedios) están en `.gitignore`.

## Agregar un libro nuevo

Agrega una entrada a `books.json` con los mismos campos que las existentes y ejecuta `node tools/pdf/build.mjs <nombre>`. El primer `# Título` del Markdown se usa como título de la portada y del pie de página.
