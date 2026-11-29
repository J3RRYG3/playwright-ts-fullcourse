import re, html, sys
from pypdf import PdfReader, PdfWriter
from pypdf.generic import TextStringObject, NameObject

# Usage: python fix_outline.py <rendered.html> <input.pdf> <output.pdf> "<document title>"
# Chromium drops the space where a heading wraps when it builds bookmark titles;
# this restores each bookmark title from the original heading text.
src_html, src_pdf, out_pdf, meta_title = sys.argv[1:5]
src = open(src_html, encoding="utf-8").read()
headings = [html.unescape(re.sub(r"<[^>]+>", "", h)).strip() for h in re.findall(r"<h[1-6][^>]*>(.*?)</h[1-6]>", src, re.S)]
key = lambda s: re.sub(r"\s+", "", s)
by_key = {}
for h in headings:
    by_key.setdefault(key(h), h)
writer = PdfWriter(clone_from=src_pdf)
stats = {"fixed": 0, "unmatched": 0}


def walk(node):
    while node is not None:
        node = node.get_object()
        title = str(node.get("/Title", ""))
        real = by_key.get(key(title))
        if real is None:
            stats["unmatched"] += 1
        elif real != title:
            node[NameObject("/Title")] = TextStringObject(real)
            stats["fixed"] += 1
        if "/First" in node:
            walk(node["/First"])
        node = node.get("/Next")


walk(writer._root_object["/Outlines"]["/First"])
writer.add_metadata({"/Title": meta_title})
writer.page_mode = "/UseOutlines"
with open(out_pdf, "wb") as f:
    writer.write(f)
print(stats, "pages:", len(PdfReader(out_pdf).pages))
