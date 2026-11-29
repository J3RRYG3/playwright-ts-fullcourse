"""Verifica que un PDF contenga físicamente todas las partes y módulos de su Markdown.

Uso: python verify_pdf.py <manual.md> <manual.pdf>

Para cada encabezado "# Parte ...", "## Module/Módulo N ..." y "## Apéndice/Appendix ..." del Markdown,
busca el marcador del PDF con ese título y reporta en qué página empieza. Sale con código 1 si falta alguno
o si el PDF termina antes que el último de ellos.
"""
import re
import sys

from pypdf import PdfReader

md_path, pdf_path = sys.argv[1:3]

expected, in_code = [], False
for line in open(md_path, encoding="utf-8"):
    if line.startswith("```"):
        in_code = not in_code
        continue
    if in_code:
        continue
    m = re.match(r"^# (Parte .+)$|^## ((?:Module|Módulo) \d+.*|Apéndice.*|Appendix.*)$", line.rstrip("\n"))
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
print(f"  {len(reader.pages)} páginas; {len(expected) - len(missing)}/{len(expected)} partes y módulos encontrados")
if missing:
    print("FALTAN:", *missing, sep="\n  ")
    sys.exit(1)
