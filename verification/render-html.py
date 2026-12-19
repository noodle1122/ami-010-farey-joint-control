"""Render the AMI-010 LaTeX source as searchable HTML (Python stdlib)."""
from html import escape
from pathlib import Path
import json
import re

base = Path(__file__).resolve().parents[1]
tex = (base / "paper.tex").read_text(encoding="utf-8")
title = "Farey Steering of Hecke–Mahler Baselines: Joint Jet Control and Continued-Fraction Frequencies"
desc = "Positive Farey refinements independently prescribe simultaneous finite Hasse jets of rational Hecke–Mahler baselines at 2/11 and 3/11 modulo each power of 61, with exact frequencies for continued-fraction-normal slopes."
site = "https://noodle1122.github.io/ami-010-farey-joint-control/"
repo = "https://github.com/noodle1122/ami-010-farey-joint-control"
esc = escape
def inline(t):
    t = esc(t, quote=False).replace("~", " ").replace("---", "—").replace("--", "–")
    t = re.sub(r"\\emph\{([^{}]*)\}", r"<em>\1</em>", t)
    t = re.sub(r"\\href\{([^{}]*)\}\{([^{}]*)\}", r'<a href="\1">\2</a>', t)
    t = re.sub(r"\\ref\{thm:(steer|freq)\}", lambda m: '<a href="#thm-'+m[1]+'">'+str(1 if m[1]=='steer' else 2)+'</a>', t)
    t = re.sub(r"\\cite\{(\w+)\}", lambda m: '<a href="#ref-'+m[1]+'">['+str(['vandehey','fs','rs'].index(m[1])+1)+']</a>', t)
    return t
def markup(t):
    parts = re.split(r"(\$[^$]+\$|\\\[[\s\S]*?\\\])", t)
    out = []
    for i, p in enumerate(parts):
        if i % 2:
            p = p.replace(r"\Fp",r"\mathbb{F}_p").replace(r"\Z",r"\mathbb{Z}").replace(r"\RR",r"\mathcal{R}")
            if p.startswith("$"):
                out.append(r'\(' + esc(p[1:-1],quote=False) + r'\)')
            else:
                out.append('</p><div class="equation">' + esc(p,quote=False) + '</div><p>')
        else:
            out.append(inline(p))
    return "".join(out)

src = tex.split(r"\maketitle",1)[1].split(r"\begin{thebibliography}",1)
body = src[0]
refs = re.findall(r"\\bibitem\{(\w+)\} ([^\n]+)",src[1])
s = re.compile(r"(\\begin\{abstract\}|\\end\{abstract\}|\\section\*?\{[^{}]+\}|\\begin\{theorem\}\[[^\]]+\]\\label\{[^{}]+\}|\\end\{theorem\})")
sections = []
for part in s.split(body):
    part = part.strip()
    if not part:
        continue
    if part == r"\begin{abstract}":
        sections.append('<section aria-labelledby="abstract"><h2 id="abstract">Abstract</h2>')
    elif part in (r"\end{abstract}",r"\end{theorem}"):
        sections.append('</section>')
    elif part.startswith(r"\section"):
        sections.append('<h2>'+inline(part.split("{",1)[1][:-1])+'</h2>')
    elif part.startswith(r"\begin{theorem}"):
        name, tag = re.match(r"\\begin\{theorem\}\[([^\]]+)\]\\label\{thm:(\w+)\}",part).groups()
        sections.append(f'<section class="theorem" id="thm-{tag}"><h3>Theorem {1 if tag=="steer" else 2}. {esc(name)}</h3>')
    else:
        for p in re.split(r"\n\s*\n", part):
            p = markup(p)
            sections.append(('<p>'+p+'</p>').replace('<p></p>',''))
sections.append("<h2>References</h2><ol>"+''.join('<li id="ref-'+a+'">'+inline(b)+'</li>' for a,b in refs)+"</ol>")
article = '\n'.join(sections)
assert not re.search(r"\\(?:begin|end|section|label|cite|ref|bibitem)\b",article), "Unconverted LaTeX structure"
metadata = {"@context":"https://schema.org","@type":"ScholarlyArticle","name":title,
            "description":desc,"url":site,"identifier":"AMI-010","version":"1.0",
            "publisher":{"@type":"Organization","name":"Attention Mathematics Research Institute"},
            "encoding":{"@type":"MediaObject","encodingFormat":"application/pdf","contentUrl":site+"paper.pdf"}}
page = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)} | AMI-010</title>
<meta name="description" content="{esc(desc)}">
<meta name="robots" content="index,follow">
<link rel="canonical" href="{site}">
<meta name="citation_title" content="{esc(title)}">
<meta name="citation_pdf_url" content="{site}paper.pdf">
<meta name="citation_technical_report_institution" content="Attention Mathematics Research Institute">
<meta name="citation_technical_report_number" content="AMI-010">
<script type="application/ld+json">{json.dumps(metadata,ensure_ascii=False)}</script>
<script defer src="https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-chtml.js"></script>
<style>body{{margin:auto;max-width:820px;padding:30px 20px 70px;color:#202723;background:#faf9f4;font:17px/1.65 system-ui,sans-serif}}header{{border-top:5px solid #275a4a;padding-top:15px}}h1,h2,h3{{font-family:Georgia,serif;line-height:1.2}}h1{{font-size:clamp(2rem,5vw,3.2rem)}}a{{color:#155744;text-underline-offset:.18em}}article{{border-top:1px solid #bdc8bf;margin-top:25px}}.theorem{{border-left:3px solid #89ae9f;padding:2px 1rem;background:#f0f4ee}}.equation{{overflow:auto}}footer{{border-top:1px solid #bdc8bf;margin-top:32px;padding-top:12px}}</style>
</head><body>
<header><a href="https://noodle1122.github.io/ami-research/">Attention Mathematics Research Institute</a>
<h1>{esc(title)}</h1><p>AMI-010 · Research report v1.0 · Not externally peer reviewed</p>
<nav aria-label="Report resources"><a href="paper.pdf">PDF</a> · <a href="paper.tex">LaTeX source</a> · <a href="SUMMARY-ZH.md" lang="zh-CN">中文摘要</a> · <a href="VERIFY.md">Reproduction</a> · <a href="CITATION.bib">BibTeX</a> · <a href="RESEARCH-STATEMENT.md">Research statement</a></nav></header>
<main><article>{article}</article></main>
<footer><a href="{repo}/issues">Report a mathematical concern or suggest a reference</a></footer>
</body></html>
"""
(base / "index.html").write_text(page, encoding="utf-8", newline="\n")
