# -*- coding: utf-8 -*-
"""Fuehrt alle Inhaltsquellen zusammen (eine einzige Wahrheit fuer PPTX, PDFs und Karteikarten)."""
import copy
from content_slides import SLIDES as _SLIDES
from content_notes import NOTES

SLIDES = copy.deepcopy(_SLIDES)
for _s in SLIDES:
    if _s["id"] in NOTES:
        for _L in ("es", "de"):
            _s[_L]["notes"] = NOTES[_s["id"]][_L]
