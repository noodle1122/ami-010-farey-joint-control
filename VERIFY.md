# Reproduce AMI-010

Run from the report directory with Node.js (tested on Node 24; no dependencies):

    node verification/verify-base-determinant.js
    node verification/verify-positive-loops.js
    node verification/verify-lift-determinants.js
    node verification/verify-lift-independent.js

These reproduce the 122-row determinant 47 modulo 61; all 122 closed words and two solved targets at each of precisions 61, 61² and 61³; and four lift receipts 34, 43, 12 and 26 by two independently written calculations. See [the replay output](verification/results.txt). The exact checks are finite inputs to the proof, not a substitute for the all-order induction or the ergodic proof.

Compile the PDF with tectonic paper.tex. Regenerate the searchable HTML with python verification/render-html.py (standard library, Python 3.10+). Optional client-side MathJax typesets the equations; raw TeX is visible without it.

Run sha256sum -c SHA256SUMS from the report directory to verify distributed bytes. Rebuilding with a different TeX installation need not reproduce identical PDF bytes.
