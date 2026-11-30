// Genera el PDF de un manual: Markdown -> HTML (marked + highlight.js) -> PDF (Chromium de Playwright),
// luego restaura los títulos de los marcadores y verifica que el PDF contenga todas las partes y módulos.
//
// Uso (desde la raíz del repositorio):
//   node tools/pdf/build.mjs playwright        (o typescript-en, typescript-es, all)
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";
import hljs from "highlight.js";

const toolsDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(toolsDir, "..", "..");
const books = JSON.parse(readFileSync(path.join(toolsDir, "books.json"), "utf8"));
// Playwright es una dependencia del proyecto raíz: se usa su Chromium ya instalado.
const { chromium } = createRequire(path.join(repoRoot, "package.json"))("playwright");

const requested = process.argv[2];
if (!requested || (requested !== "all" && !books[requested])) {
  console.error(`Uso: node tools/pdf/build.mjs <${[...Object.keys(books), "all"].join("|")}>`);
  process.exit(1);
}

const languageMap = {
  ts: "typescript",
  js: "javascript",
  bash: "bash",
  json: "json",
  yaml: "yaml",
  yml: "yaml",
  gherkin: "gherkin",
  dockerfile: "dockerfile",
  text: "plaintext",
};

function python() {
  const venv = path.join(toolsDir, ".venv", "bin", "python");
  return existsSync(venv) ? venv : "python3";
}

function renderHtml(book) {
  // Anclas estilo GitHub (minúsculas, sin puntuación, acentos conservados), con sufijo -1, -2 si se repiten.
  const slugCounts = new Map();
  const slugify = (text) => {
    const base = text.trim().toLowerCase().replace(/<[^>]+>/g, "").replace(/[^\p{L}\p{N}_\- ]/gu, "").replace(/ /g, "-");
    const n = slugCounts.get(base) ?? 0;
    slugCounts.set(base, n + 1);
    return n === 0 ? base : `${base}-${n}`;
  };

  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth, text }) {
        const id = slugify(text);
        const inner = this.parser.parseInline(tokens);
        let cls = "";
        if (depth === 1 && /^Parte /.test(text)) cls = ' class="part"';
        if (depth === 2 && /^(Module \d|Módulo \d|Apéndice|Appendix)/.test(text)) cls = ' class="module"';
        return `<h${depth} id="${id}"${cls}>${inner}</h${depth}>\n`;
      },
      code({ text, lang }) {
        const language = languageMap[lang] ?? lang;
        const highlighted =
          language && hljs.getLanguage(language)
            ? hljs.highlight(text, { language }).value
            : hljs.highlightAuto(text).value;
        const label = lang ? `<span class="lang">${lang}</span>` : "";
        return `<pre class="code">${label}<code class="hljs">${highlighted}</code></pre>\n`;
      },
    },
  });

  let markdown = readFileSync(path.join(repoRoot, book.input), "utf8");
  // En papel no hay clics: todas las soluciones desplegables se imprimen abiertas.
  markdown = markdown.replaceAll("<details>", '<details open class="solution">');
  // El primer H1 es el título de la portada; se quita del cuerpo.
  const title = markdown.match(/^# (.+)$/m)?.[1] ?? "Manual";
  markdown = markdown.replace(/^# .+$/m, "");
  slugCounts.set(slugify(title), 1);

  const css = readFileSync(path.join(toolsDir, "styles.css"), "utf8");
  const vars = `:root { --accent: ${book.accent}; --accent-dark: ${book.accentDark}; --accent-soft: ${book.accentSoft}; }`;
  const date = new Date().toLocaleDateString(book.locale, { year: "numeric", month: "long" });
  const html = `<!doctype html><html lang="${book.lang}"><head><meta charset="utf-8"><title>${title}</title><style>${vars}\n${css}</style></head>
<body>
<section class="cover">
  <div class="kicker">${book.kicker}</div>
  <h1>${title}</h1>
  <div class="subtitle">${book.subtitle}</div>
  <div class="meta">${book.meta}<br>${date}</div>
</section>
${marked.parse(markdown)}
</body></html>`;
  return { html, title };
}

// Si un elemento es más ancho que el área imprimible, Chromium encoge TODO el documento para que quepa
// (el texto se ve más chico y el PDF tiene menos páginas), sin avisar. Esta guarda mide el HTML al ancho
// útil de la hoja carta y falla mostrando qué elementos desbordan.
async function assertNoOverflow(page, name) {
  const printableWidth = Math.round(8.5 * 96 - (32 / 25.4) * 96); // 8.5in menos 16 mm por lado, a 96 dpi
  await page.setViewportSize({ width: printableWidth, height: 1000 });
  await page.emulateMedia({ media: "print" });
  const offenders = await page.evaluate((limit) => {
    const found = [];
    for (const el of document.querySelectorAll("body *")) {
      if (el.closest(".cover")) continue;
      const parentOverflows = el.parentElement && el.parentElement.getBoundingClientRect().right > limit + 1;
      if (el.getBoundingClientRect().right > limit + 1 && !parentOverflows) {
        const heading = [...document.querySelectorAll("h2, h3, h4")].filter((h) => h.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING).pop();
        found.push(`${el.tagName} (${Math.round(el.getBoundingClientRect().right)}px > ${limit}px) en "${heading?.textContent ?? "?"}": ${(el.textContent ?? "").replace(/\s+/g, " ").slice(0, 80)}`);
      }
    }
    return found;
  }, printableWidth);
  await page.emulateMedia({ media: null });
  if (offenders.length > 0) {
    throw new Error(`${name}: ${offenders.length} elemento(s) más anchos que la hoja; Chromium encogería todo el PDF:\n  ${offenders.join("\n  ")}`);
  }
}

async function build(name, browser) {
  const book = books[name];
  const workDir = path.join(toolsDir, ".build");
  mkdirSync(workDir, { recursive: true });
  const htmlPath = path.join(workDir, `${name}.html`);
  const rawPdf = path.join(workDir, `${name}.raw.pdf`);
  const output = path.join(repoRoot, book.output);

  const { html, title } = renderHtml(book);
  writeFileSync(htmlPath, html);

  const page = await browser.newPage();
  await page.goto(`file://${htmlPath}`, { waitUntil: "load" });
  await assertNoOverflow(page, name);
  await page.pdf({
    path: rawPdf,
    format: "Letter",
    printBackground: true,
    outline: true,
    tagged: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: `<div style="width:100%;font-size:8px;color:#8c959f;padding:0 16mm;display:flex;justify-content:space-between;font-family:Arial,sans-serif;">
      <span>${title}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
    margin: { top: "16mm", bottom: "18mm", left: "16mm", right: "16mm" },
  });
  await page.close();

  // Chromium pierde el espacio donde un título se corta de línea al crear los marcadores: se restauran.
  execFileSync(python(), [path.join(toolsDir, "fix_outline.py"), htmlPath, rawPdf, output, title], { stdio: "inherit" });
  // Comprueba que cada parte y módulo del Markdown esté en el PDF final; falla si falta alguno.
  execFileSync(python(), [path.join(toolsDir, "verify_pdf.py"), path.join(repoRoot, book.input), output], { stdio: "inherit" });
  console.log(`OK ${name} -> ${book.output}`);
}

const browser = await chromium.launch();
try {
  for (const name of requested === "all" ? Object.keys(books) : [requested]) {
    await build(name, browser);
  }
} finally {
  await browser.close();
}
