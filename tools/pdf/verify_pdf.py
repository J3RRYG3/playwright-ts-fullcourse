"""Verifica que un PDF contenga físicamente todas las partes, módulos y soluciones de su Markdown.

Uso: python verify_pdf.py <manual.md> <manual.pdf>

1. Módulos y partes: para cada encabezado "# Parte ...", "## Module/Módulo N ..." y "## Apéndice/Appendix ..."
   del Markdown, busca el marcador del PDF con ese título y reporta la página donde empieza.
2. Soluciones: cuenta los bloques <summary>…</summary> del Markdown y las líneas del PDF que contienen
   exactamente ese texto (el título visible de cada solución), y exige que ambos números coincidan.

Sale con código 1 si falta algún módulo o parte, o si el número de soluciones no coincide.
"""
import re
import sys

from pypdf import PdfReader

md_path, pdf_path = sys.argv[1:3]
markdown = open(md_path, encoding="utf-8").read()

# 1. Encabezados de partes, módulos y apéndice (fuera de los bloques de código).
expected, in_code = [], False
for line in markdown.splitlines():
    if line.startswith("```"):
        in_code = not in_code
        continue
    if in_code:
        continue
    m = re.match(r"^# (Parte .+)$|^## ((?:Module|Módulo) \d+.*|Apéndice.*|Appendix.*)$", line)
    if m:
        expected.append((m.group(1) or m.group(2)).strip())

reader = PdfReader(pdf_path)
pages = {}


def walk(items):
    for item in items:
        if isinstance(item, list):
            walk(item)
        else:
            pages.setdefault(item.title.strip(), reader.get_destination_page_number(item) + 1)


walk(reader.outline)

missing = [title for title in expected if title not in pages]
for title in expected:
    print(f"  p.{pages.get(title, '???'):>4}  {title}")

# 2. Soluciones: el texto de <summary> aparece como una línea propia en el PDF.
summaries = re.findall(r"<summary>(.*?)</summary>", markdown)
labels = set(summaries)
found_solutions, last_solution_page = 0, None
for number, page in enumerate(reader.pages, start=1):
    for line in (page.extract_text() or "").splitlines():
        if line.strip() in labels:
            found_solutions += 1
            last_solution_page = number

print(f"  {len(reader.pages)} páginas; {len(expected) - len(missing)}/{len(expected)} partes y módulos encontrados")
print(f"  {found_solutions}/{len(summaries)} soluciones encontradas; la última en la p.{last_solution_page}")

errors = []
if missing:
    errors.append("Faltan partes o módulos:\n    " + "\n    ".join(missing))
if found_solutions != len(summaries):
    errors.append(f"El PDF tiene {found_solutions} soluciones y el Markdown {len(summaries)}")
if errors:
    print("ERROR:", *errors, sep="\n  ")
    sys.exit(1)
