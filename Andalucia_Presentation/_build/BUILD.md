# Build-Ordner (Quellcode der Präsentation)

Dieser Ordner enthält die Skripte, mit denen alle Dateien des Projekts erzeugt wurden. Er gehört nicht zur Abgabe und ist nicht in der ZIP-Datei enthalten.

| Datei | Zweck |
|---|---|
| `content_slides.py` | Folientexte ES/DE (eine Quelle für beide Sprachen) |
| `content_notes.py` | Sprechtexte ES/DE; `(…)` = Regieanweisung, `{…}` = optionaler Satz |
| `content_cards.py` | Stichpunkte der Karteikarten (Einstieg/Überleitung kommen automatisch aus den Sprechtexten) |
| `content_learning.py` | Vokabeln, Redemittel, Aussprache, Rückfragen, Zeitleiste, Kernaussagen |
| `content_sources.py` | Quellen, Fotos, KI-Medien |
| `export_content.py` | führt alles in `content.json` zusammen |
| `prep_images.py` | Bildzuschnitte, Bogenrahmen, Verläufe, Ornamente |
| `maps.py` | Karten (Natural-Earth-Daten nötig) |
| `build_pptx.js` | erzeugt die PowerPoint-Dateien (PptxGenJS) |
| `post_pptx.py` | goldene Aufzählungszeichen, Klick-Animation auf Folie 10, ZIP-Bereinigung |
| `make_docs.py` + `print_pdfs.js` | Sprechtexte, Karteikarten, Lernmaterial und Quellenverzeichnis als PDF |
| `make_bildnachweise.py` | erzeugt `06_Sources/Bildnachweise.md` |
| `build_all.sh` | baut und validiert beide Präsentationen |

Neu bauen (nach Textänderungen): `bash build_all.sh`, danach `python3 make_docs.py && node print_pdfs.js`.
Benötigt: Node.js mit `pptxgenjs`, `react-icons`, `sharp`, `playwright` sowie Python mit `Pillow`, `matplotlib`, `shapely`; LibreOffice für die Vorschau.
