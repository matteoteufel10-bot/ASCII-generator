# -*- coding: utf-8 -*-
"""Erzeugt 06_Sources/Bildnachweise.md aus content.json (Wikimedia-Metadaten + KI-Liste)."""
import json, os
from urllib.parse import unquote

HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, "content.json"), encoding="utf-8"))
pm, S = D["photos_meta"], D["sources"]
L = ["# Bildnachweise\n",
     "Projekt: *Andalucía – Las huellas de al-Ándalus: ayer y hoy* · Stand: 27.11.2026\n",
     "Alle Fotografien stammen von **Wikimedia Commons** und stehen unter freien Lizenzen. "
     "Sie wurden für die Folien zugeschnitten; die Fotos auf Folie 5 (Säulenwald) und Folie 8 (Alcazaba) wurden farblich leicht angeglichen. "
     "Bei CC-BY- und CC-BY-SA-Lizenzen sind Namensnennung, Lizenzangabe und Link zur Lizenz Pflicht (auf jeder Folie und im Quellenverzeichnis erfüllt).\n",
     "## 1. Verwendete Fotografien\n",
     "| Folie | Motiv | Urheber/in | Lizenz | Quelle (Dateiseite) | Datei im Projekt |",
     "|---|---|---|---|---|---|"]
for p in S["photos"]:
    m = pm[p["key"]]
    author = "Luis García (Zaqarbal)" if p["key"] == "S11_AST_astrolabio" else m["artist"]
    lic = f"[{m['license']}]({m['license_url']})" if m.get("license_url") else m["license"]
    name = unquote(m["file_page"]).split("File:")[1]
    L.append(f"| {p['slides']} | {p['subject']['de']} | {author} | {lic} | [{name}]({m['file_page']}) | `05_Assets/Originalfotografien/{p['key']}.jpg` |")
L += ["\nHinweis zum Astrolabium (Folie 11): Das Objekt selbst schuf Ibrāhīm ibn Saʿīd al-Sahlī (Toledo, 1067; heute Museo Arqueológico Nacional, Madrid). Das Foto stammt von Luis García (Zaqarbal).\n",
      "## 2. Reservefotos (im Asset-Ordner, nicht auf den Folien)\n",
      "| Motiv | Urheber/in | Lizenz | Quelle |", "|---|---|---|---|"]
for k in S["reserve"]:
    m = pm[k]
    L.append(f"| {unquote(m['file_page']).split('File:')[1]} | {m['artist']} | {m['license']} | {m['file_page']} |")
L += ["\n## 3. KI-generierte Bilder (Higgsfield)\n",
      "Alle KI-Bilder sind auf den Folien gekennzeichnet („Reconstrucción histórica generada por IA“ / „KI-generierte historische Rekonstruktion“ bzw. „Imagen atmosférica generada por IA“). "
      "Sie sind **keine historischen Quellen**, sondern plausible Veranschaulichungen. Modelle, Prompts und Job-IDs: `Higgsfield_Prompts.md`.\n",
      "| Datei | Folie | Modell | Kennzeichnung (ES / DE) |", "|---|---|---|---|"]
for a in S["ai"]:
    L.append(f"| `05_Assets/Higgsfield_generiert/{a['file']}` | {a['slides']} | {a['model']} | {a['label']['es']} / {a['label']['de']} |")
L += ["\n## 4. Karten, Infografiken, Icons und Ornamente\n",
      "| Element | Folie | Herkunft | Lizenz |", "|---|---|---|---|",
      "| Karte Andalusien (ES/DE) | 2 | eigene Darstellung (Python/Matplotlib) mit Daten von [Natural Earth](https://www.naturalearthdata.com/) | Natural Earth: gemeinfrei |",
      "| Drei Karten al-Andalus um 1000/1150/1300 | 3 | eigene schematische Darstellung, Grenzen vereinfacht nach den Eroberungsdaten der Quellen | gemeinfreie Basisdaten |",
      "| Beschriftete Bewässerungs-Infografik | 9 | KI-Illustration (siehe oben) + eigene Nummern und Legende in PowerPoint | – |",
      "| Icons Architektur/Sprache/Tourismus/Identität | 12 | Font Awesome Free über react-icons | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |",
      "| Achtzackiger Stern, Ornamentmuster, Bogenrahmen | alle | eigene Gestaltung (Python/Pillow) | – |"]
open(os.path.join(os.path.dirname(HERE), "06_Sources", "Bildnachweise.md"), "w", encoding="utf-8").write("\n".join(L) + "\n")
print("Bildnachweise.md:", len(L), "Zeilen")
