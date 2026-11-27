# Higgsfield-Prompts und KI-Medien

Projekt: *Andalucía – Las huellas de al-Ándalus: ayer y hoy*
Erzeugt am 27.11.2026 über die Higgsfield-MCP-Schnittstelle (Konto: Starter-Tarif).

## Technische Prüfung zu Beginn

| Prüfpunkt | Ergebnis |
|---|---|
| Higgsfield-Verbindung | verbunden (MCP-Server erreichbar) |
| Guthaben vorher | 243,5 Credits |
| Verfügbare Bildmodelle (Auszug) | GPT Image 2.6 (Standardmodell), GPT Image 2.6 Flare, Nano Banana 2 / 2.1 / Pro, Soul 2.0, Seedream 5.5, Recraft V4.1, Soul Cinema, GPT Image 2, Cinema Studio Image 2.5, FLUX.2, FLUX 3, Kling Image 4.0, Ideogram 4.5/4.6 u. a. |
| Verfügbare Videomodelle (Auszug) | Seedance 2.5, Seedance 2.0, MAGI-2, Cinema Studio Video 3.0, FLUX 3 Video u. a. |
| Kostenvoranschläge Bild (16:9, 2K) | GPT Image 2.6 high: 2 Credits · medium: 1,75 · Cinema Studio Image 2.5: 2 · Nano Banana Pro: 2 · Seedream 5.5: 1,5 · Soul Cinema: 1 |
| Kostenvoranschläge Video (stumm) | MAGI-2 1080p 5 s: 12,5 · Cinema Studio Video 3.0 720p 5 s: 25 · Seedance 2.5 720p 6 s: 42 · Seedance 2.5 1080p 6 s: 96 |
| Eingesetzte Werkzeuge | `models_explore`, `estimate_image_cost`, `estimate_video_cost`, `generate_image`, `generate_image_batch`, `jobs_wait`, `balance`, `sandbox_exec` (Download der Wikimedia-Fotos), `media_upload`/`media_confirm` (Transfer ins Projekt) |

**Modellwahl:** Für alle verwendeten Bilder wurde **GPT Image 2.6** (Qualität *high*, 2K, 16:9) genutzt, weil es Prompts zu historischen Details am genauesten umsetzt. Der erste Versuch mit *Cinema Studio Image 2.5* wurde verworfen (siehe unten).

**Leitmotiv-Prinzip:** Zuerst entstand das Leitmotiv (KI_01). Es wurde anschließend allen weiteren Generierungen als Referenzbild mitgegeben – ausdrücklich *nur* für Farbpalette, Licht und Stimmung, nicht für Inhalt oder Komposition. Die Folienfarben (Nachtblau, Terrakotta, Sandstein, Türkis, Gold) entsprechen dem Leitmotiv.

---

## KI_01 – Leitmotiv „Bögen und Licht“ (verwendet: Folie 13, Farbwelt der ganzen Präsentation)

- **Datei:** `05_Assets/Higgsfield_generiert/KI_01_leitmotiv_arcos_luz.jpg`
- **Modell:** GPT Image 2.6 (`gpt_image_2_6`), quality high, resolution 2k, 16:9
- **Job-ID:** d6287bca-ddb1-4243-bc78-8d014badfcee · **Kosten:** 2 Credits
- **Kennzeichnung auf der Folie:** „Imagen atmosférica generada por IA“ / „KI-generiertes Stimmungsbild“

```text
Cinematic film still, 16:9, documentary realism. An empty Andalusian palace hall inspired by the architecture of al-Andalus: a receding perspective of slender marble columns and horseshoe arches with alternating terracotta-red brick and sandstone voussoirs, finely carved stucco, and a floor of geometric eight-pointed-star tiles. Golden late-afternoon sunlight streams in from the right through a carved wooden lattice window, drawing warm light beams with floating dust; the left third of the frame falls into deep night-blue shadow, calm negative space for a title. Colour grade: night blue (#142B3B) shadows, terracotta (#B65A3C) and sandstone beige (#E8DCC5) midtones, a few Andalusian turquoise (#247B7B) glazed tiles, muted gold (#C5A059) highlights. Anamorphic lens, shallow depth of field, subtle film grain, serene and timeless atmosphere. No people, no text, no letters, no logos, no watermark.
```

## KI_04 – Rekonstruktion: Markt in Córdoba um 950 (Folie 4)

- **Datei:** `05_Assets/Higgsfield_generiert/KI_04_reconstruccion_zoco_cordoba_950.jpg`
- **Modell:** GPT Image 2.6, quality high, 2k, 16:9, Referenzbild: KI_01 (nur Farbe/Licht)
- **Job-ID:** 3827816f-2186-4e7d-99a3-bd605aaab574 · **Kosten:** 2 Credits
- **Kennzeichnung:** „Reconstrucción histórica generada por IA · Zoco de Córdoba hacia el año 950“
- **Fachliche Kontrolle:** quadratisches Minarett (das Minarett Abd ar-Rahmans III. entstand 951–952), Alltagskleidung ohne Klischees, keine modernen Gegenstände. Die Szene ist eine plausible Veranschaulichung, keine Quelle.

```text
Use the attached reference image ONLY as a guide for colour palette, warm golden light and cinematic mood. Do not copy its architecture or composition. Historically careful reconstruction, photorealistic documentary still, 16:9: a lively market street (zoco) in Córdoba, capital of al-Andalus, around the year 950. A narrow street with whitewashed and ochre houses, wooden balconies, cloth awnings and small open shops: a potter selling green-and-brown glazed ceramics with geometric designs, a cloth merchant with silk and wool fabrics, a spice seller with baskets of saffron, cumin and dried figs, a coppersmith at work. Ordinary townspeople in simple 10th-century Andalusi clothing: long tunics, cloaks, some men in caps or small turbans, women with headscarves, adults and children, a donkey carrying baskets. In the background, above the roofs, the square stone minaret of the Great Mosque of Córdoba. Morning sunlight, warm earthy colours, night-blue shadows, small turquoise accents. Natural, calm and believable, not romanticized or exotic. No weapons, no fantasy elements, no modern objects, no text, no letters, no signs.
```

## KI_08 – Rekonstruktion: nasridisches Málaga im 14. Jahrhundert (Folie 8)

- **Datei:** `05_Assets/Higgsfield_generiert/KI_08_reconstruccion_malaga_nazari.jpg`
- **Modell:** GPT Image 2.6, quality high, 2k, 16:9, Referenzbild: KI_01 (nur Farbe/Licht)
- **Job-ID:** b94d7c80-eea5-4e4e-8eaa-3a9c2924aa7c · **Kosten:** 2 Credits
- **Kennzeichnung:** „Reconstrucción histórica generada por IA“ / „KI-generierte historische Rekonstruktion“
- **Fachliche Kontrolle:** Alcazaba mit Doppelmauer (Coracha) zum Castillo de Gibralfaro (laut Stadt Málaga unter Yusuf I. begonnen, unter Muhammad V. vollendet), keine Kathedrale (erst ab 1528), Hafen mit Lateinsegeln.

```text
Use the attached reference image ONLY as a guide for colour palette, light and cinematic mood. Do not copy its architecture or composition. Historically careful reconstruction, photorealistic documentary illustration, 16:9, elevated view from the sea: the Nasrid port city of Málaga in the 14th century at golden hour. On a hill above the harbour stands the Alcazaba, a palace-fortress of tawny stone and brick walls with square towers in several rings; a long double wall climbs from it up to the castle of Gibralfaro on the higher hilltop. Below spreads the walled medina: dense whitewashed and ochre houses with flat and tiled roofs, narrow winding lanes, small interior courtyards with trees, a mosque with a square minaret, city gates and the sea wall; a few wooden merchant ships with lateen sails in the harbour. Warm evening light, deep night-blue sky towards the top, terracotta and sand tones, calm turquoise sea. Historically plausible, not romanticized. No modern buildings, no cathedral, no text, no letters.
```

## KI_09 – Illustration: Bewässerungstechnik (Grundlage der Infografik auf Folie 9)

- **Datei:** `05_Assets/Higgsfield_generiert/KI_09_ilustracion_riego_base.jpg`
- **Modell:** GPT Image 2.6, quality high, 2k, 16:9, Referenzbild: KI_01 (nur Farbe/Licht)
- **Job-ID:** 3f21f92d-9df5-4c26-9b59-9b45052ef187 · **Kosten:** 2 Credits
- **Kennzeichnung:** „Ilustración generada por IA · esquema simplificado“ / „KI-generierte Illustration · vereinfachtes Schema“
- **Weiterverarbeitung:** bewusst ohne Text erzeugt; Nummern 1–6 und Legende wurden in PowerPoint je Sprache ergänzt (editierbar). Fertige Infografiken: `05_Assets/Infografiken/`.

```text
Use the attached reference image ONLY as a guide for colour palette and warm light. Clear educational illustration in a refined editorial style, like a museum exhibition panel or a high-quality magazine infographic, 16:9, with absolutely NO text, NO letters, NO numbers, NO labels, NO arrows. A side-view landscape in medieval al-Andalus that explains irrigation from left to right: on the left, a river with a large wooden water wheel (noria) turned by the current, lifting water in clay pots and pouring it into a raised stone channel on arches; the water flows into a wide irrigation canal (acequia) with a small wooden sluice gate that divides it into smaller channels; the channels run through terraced gardens and orchards with orange and lemon trees, a flooded rice field at the lowest level and vegetable beds; a white village and dry mountains in the background. Clean, uncluttered shapes, gentle shading, soft natural colours harmonised with night blue, terracotta, sand, turquoise water and muted gold. Leave a calm, plain sky area across the top fifth of the image for labels to be added later.
```

---

## Verworfen

| Datei | Modell | Job-ID | Kosten | Grund |
|---|---|---|---|---|
| `_build/verworfen/KI_verworfen_cinematic_studio_2_5.jpg` | Cinema Studio Image 2.5, 2K, 16:9 | 24c46d81-4968-4475-9ee9-eca80a15999f | 2 Credits | Das Modell ignorierte den Prompt (identisch mit KI_01) und lieferte eine leere Betonhalle. Nicht verwendet. |

## Bewusst nicht generiert

- **Einführungsvideo (optional laut Auftrag):** nicht erzeugt. Gründe: (1) Ein eingebettetes Video startet in PowerPoint und Keynote nicht zuverlässig automatisch und erscheint im PDF nur als Standbild; (2) die günstigste stumme Variante hätte mit 12,5 Credits mehr gekostet als alle Bilder zusammen. Auf Wunsch kann ein 5-Sekunden-Clip (MAGI-2, 1080p, stumm, ca. 12,5 Credits) nachträglich erzeugt und als separate Datei abgelegt werden.
- **Fotos realer Monumente:** nicht per KI erzeugt, sondern als authentische, frei lizenzierte Fotografien von Wikimedia Commons verwendet (siehe `Bildnachweise.md`).
