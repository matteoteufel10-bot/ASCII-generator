# -*- coding: utf-8 -*-
"""Erzeugt HTML-Dateien fuer alle Druck-PDFs (Sprechtexte, Karteikarten, Lernmaterial, Quellen).
Die PDFs entstehen danach mit print_pdfs.js (Chromium/Playwright).
"""
import html, json, os, re
from urllib.parse import unquote

HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(HERE)
OUT = os.path.join(HERE, "html")
os.makedirs(OUT, exist_ok=True)
D = json.load(open(os.path.join(HERE, "content.json"), encoding="utf-8"))
IMG = "file://" + os.path.join(HERE, "img")

FONTS = """
@font-face { font-family: Head; src: url('file:///root/.fonts/Gelasio-VF.ttf'); font-weight: 100 900; }
@font-face { font-family: Head; src: url('file:///root/.fonts/Gelasio-Italic-VF.ttf'); font-style: italic; font-weight: 100 900; }
@font-face { font-family: Body; src: url('file:///usr/share/fonts/truetype/crosextra/Carlito-Regular.ttf'); }
@font-face { font-family: Body; src: url('file:///usr/share/fonts/truetype/crosextra/Carlito-Bold.ttf'); font-weight: bold; }
@font-face { font-family: Body; src: url('file:///usr/share/fonts/truetype/crosextra/Carlito-Italic.ttf'); font-style: italic; }
@font-face { font-family: Body; src: url('file:///usr/share/fonts/truetype/crosextra/Carlito-BoldItalic.ttf'); font-weight: bold; font-style: italic; }
"""
BASE_CSS = FONTS + """
:root { --navy:#142B3B; --terra:#B65A3C; --sand:#E8DCC5; --turq:#247B7B; --gold:#C5A059; --warm:#FAF7F0; --muted:#6E5E4A; --line:#D9CDB6; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body { font-family: Body, Calibri, sans-serif; color: var(--navy); font-size: 10.5pt; line-height: 1.42; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
h1 { font-family: Head, Georgia, serif; font-weight: 400; font-size: 25pt; line-height: 1.12; margin: 1mm 0 3mm; }
h2 { font-family: Head, Georgia, serif; font-weight: 400; font-size: 15.5pt; margin: 7mm 0 2.5mm; color: var(--navy); }
h3 { font-size: 10.5pt; margin: 4mm 0 1.5mm; color: var(--terra); letter-spacing: .04em; }
.kicker { font-size: 8.5pt; letter-spacing: .28em; text-transform: uppercase; color: var(--terra); font-weight: bold; }
.lead { font-family: Head, Georgia, serif; font-style: italic; font-size: 12pt; color: var(--muted); margin: 0 0 4mm; }
.star { display:inline-block; width: 3.2mm; height: 3.2mm; background: url('IMG/star_gold.png') center/contain no-repeat; vertical-align: -0.4mm; margin-right: 1.5mm; }
table { border-collapse: collapse; width: 100%; }
th { text-align: left; font-size: 8.8pt; letter-spacing: .06em; text-transform: uppercase; color: var(--navy); background: var(--sand); padding: 1.6mm 2mm; }
td { padding: 1.5mm 2mm; border-bottom: 0.3mm solid var(--line); vertical-align: top; }
tr { break-inside: avoid; }
.muted { color: var(--muted); }
.small { font-size: 8.8pt; }
.chip { display:inline-block; border-radius: 99px; padding: 0.4mm 2.6mm; font-size: 8.5pt; font-weight: bold; background: var(--navy); color: var(--warm); }
.chip.gold { background: var(--gold); color: var(--navy); }
.chip.terra { background: var(--terra); }
.chip.turq { background: var(--turq); }
.box { background: #F3EBDD; border-radius: 3mm; padding: 3mm 4mm; margin: 2mm 0 4mm; }
.cols2 { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; }
a { color: var(--turq); text-decoration: none; word-break: break-all; }
""".replace("IMG", IMG)


def esc(s):
    return html.escape(s, quote=False)


def md_bold(s):
    s = esc(s)
    return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)


def page(title, body, css="", lang="de"):
    return f"""<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><title>{esc(title)}</title>
<style>{BASE_CSS}{css}</style></head><body>{body}</body></html>"""


def write(name, content):
    p = os.path.join(OUT, name)
    open(p, "w", encoding="utf-8").write(content)
    return p


def spoken_words(text, include_optional=True):
    t = re.sub(r"\([^)]*\)", " ", text)
    if not include_optional:
        t = re.sub(r"\{[^}]*\}", " ", t)
    return len(t.replace("{", "").replace("}", "").split())


# ------------------------------------------------------------------ Sprechtexte
L10N = {
    "es": {"kicker": "Guion de la exposición", "doc": "Guion completo para la exposición oral",
           "meta": "Duración prevista: 15 minutos · 13 diapositivas + fuentes",
           "words": "palabras", "core": "sin frases opcionales", "legend_t": "Cómo leer este guion",
           "legend": ["<span class='dir'>(cursiva gris)</span> = indicación para ti: no se lee en voz alta",
                      "<span class='opt'>frase opcional</span> = puedes omitirla si te falta tiempo",
                      "Primera frase de cada diapositiva = inicio · última frase = transición a la siguiente"],
           "plan": "Plan de tiempo", "slide": "Diapositiva", "title": "Título", "time": "Tiempo", "cum": "Acumulado",
           "sources_note": "La diapositiva 14 (fuentes) no forma parte del tiempo de exposición.",
           "opt_label": "opcional", "secs": "s", "total": "Total"},
    "de": {"kicker": "Sprechtext", "doc": "Vollständiger Sprechtext für den Vortrag (deutsche Fassung)",
           "meta": "Geplante Dauer: 15 Minuten · 13 Folien + Quellen",
           "words": "Wörter", "core": "ohne optionale Sätze", "legend_t": "So liest du diesen Sprechtext",
           "legend": ["<span class='dir'>(graue Kursivschrift)</span> = Hinweis für dich, wird nicht vorgelesen",
                      "<span class='opt'>optionaler Satz</span> = kann wegfallen, wenn die Zeit knapp wird",
                      "Erster Satz jeder Folie = Einstieg · letzter Satz = Überleitung zur nächsten Folie"],
           "plan": "Zeitplan", "slide": "Folie", "title": "Titel", "time": "Zeit", "cum": "Summe",
           "sources_note": "Folie 14 (Quellen) gehört nicht zur Vortragszeit.",
           "opt_label": "optional", "secs": "s", "total": "Gesamt"},
}

SPEECH_CSS = """
@page { size: A4; margin: 15mm 17mm 17mm 17mm; }
.dir { color: #8C7F6C; font-style: italic; }
.opt { background: #F1E3C2; border-radius: 1.2mm; padding: 0.2mm 1.2mm; box-decoration-break: clone; -webkit-box-decoration-break: clone; }
.optlab { font-size: 7pt; font-weight: bold; letter-spacing: .08em; text-transform: uppercase; color: var(--terra); margin-right: 1mm; }
.slide { break-inside: avoid; margin: 0 0 5mm; padding: 3.2mm 0 0; border-top: 0.35mm solid var(--line); }
.slide .head { display: flex; align-items: baseline; gap: 3mm; margin-bottom: 1.8mm; }
.slide .num { font-family: Head, Georgia, serif; font-size: 20pt; color: var(--gold); min-width: 10mm; }
.slide .ttl { font-family: Head, Georgia, serif; font-size: 14pt; flex: 1; }
.slide .meta { font-size: 8.6pt; color: var(--muted); white-space: nowrap; }
.slide p { margin: 0; font-size: 11.6pt; line-height: 1.55; }
.legend li { margin: 0.6mm 0; }
.timeplan td, .timeplan th { font-size: 9.2pt; padding: 1.1mm 2mm; }
"""


def speech_html(text, lang):
    out = esc(text)
    out = re.sub(r"\(([^)]*)\)", r"<span class='dir'>(\1)</span>", out)
    lab = L10N[lang]["opt_label"]
    out = re.sub(r"\{([^}]*)\}", r"<span class='opt'><span class='optlab'>" + lab + r"</span>\1</span>", out)
    return out


def make_speech(lang):
    L = L10N[lang]
    slides = [s for s in D["slides"] if s["id"] <= 13]
    total = sum(spoken_words(s[lang]["notes"]) for s in slides)
    core = sum(spoken_words(s[lang]["notes"], False) for s in slides)
    rows, cum = [], 0
    for s in slides:
        cum += s["time"]
        rows.append(f"<tr><td>{s['id']:02d}</td><td>{esc(s[lang]['title'])}</td><td>{s['time']} {L['secs']}</td><td>{cum // 60}:{cum % 60:02d} min</td></tr>")
    rows.append(f"<tr><td></td><td><strong>{L['total']}</strong></td><td><strong>{cum} {L['secs']}</strong></td><td><strong>{cum // 60}:{cum % 60:02d} min</strong></td></tr>")
    title = D["slides"][0][lang]["title"] + " – " + D["slides"][0][lang]["subtitle"]
    body = [f"<div class='kicker'>{L['kicker']}</div><h1>{esc(title)}</h1>",
            f"<p class='lead'>{L['doc']}</p>",
            f"<p><span class='chip'>{L['meta']}</span> &nbsp; <span class='chip gold'>{total} {L['words']} · {core} {L['core']}</span></p>",
            f"<h3>{L['legend_t']}</h3><ul class='legend small'>" + "".join(f"<li>{x}</li>" for x in L["legend"]) + "</ul>"
            f"<h3>{L['plan']}</h3><table class='timeplan'><tr><th>{L['slide']}</th><th>{L['title']}</th><th>{L['time']}</th><th>{L['cum']}</th></tr>{''.join(rows)}</table>"
            f"<p class='small muted'>{L['sources_note']}</p><div style='break-after: page'></div>"]
    for s in slides:
        n = s[lang]
        w = spoken_words(n["notes"])
        body.append(f"<div class='slide'><div class='head'><span class='num'>{s['id']:02d}</span><span class='ttl'>{esc(n['title'])}</span>"
                    f"<span class='meta'>{s['time']} {L['secs']} · {w} {L['words']}</span></div><p>{speech_html(n['notes'], lang)}</p></div>")
    name = "Sprechtext_ES.html" if lang == "es" else "Sprechtext_DE.html"
    return write(name, page(title, "".join(body), SPEECH_CSS, lang))


# ------------------------------------------------------------------ Karteikarten
CARD_L = {
    "es": {"entry": "Inicio", "points": "Ideas clave", "names": "Nombres y fechas", "image": "Imagen", "trans": "Transición",
           "notes": "Mis notas", "card": "Tarjeta", "cut": "Recortar por las líneas discontinuas"},
    "de": {"entry": "Einstieg", "points": "Stichpunkte", "names": "Namen und Daten", "image": "Bild", "trans": "Überleitung",
           "notes": "Eigene Notizen", "card": "Karte", "cut": "Entlang der gestrichelten Linien ausschneiden"},
}
CARD_CSS = """
@page { size: A4 landscape; margin: 0; }
body { font-size: 9.4pt; line-height: 1.3; }
.sheet { width: 297mm; height: 210mm; position: relative; page-break-after: always; overflow: hidden; }
.sheet:last-child { page-break-after: auto; }
.card { position: absolute; width: 148.5mm; height: 105mm; padding: 8mm 9mm 7mm 9mm; display: flex; flex-direction: column; }
.c0 { left: 0; top: 0; } .c1 { left: 148.5mm; top: 0; } .c2 { left: 0; top: 105mm; } .c3 { left: 148.5mm; top: 105mm; }
.cut-h { position: absolute; left: 0; top: 105mm; width: 297mm; border-top: 0.25mm dashed #BDB2A0; }
.cut-v { position: absolute; top: 0; left: 148.5mm; height: 210mm; border-left: 0.25mm dashed #BDB2A0; }
.tick { position: absolute; background: #9A8F7E; }
.top { display: flex; align-items: center; gap: 2.2mm; margin-bottom: 1.6mm; }
.num { font-family: Head, Georgia, serif; font-size: 19pt; color: var(--gold); line-height: 1; }
.ttl { font-family: Head, Georgia, serif; font-size: 12.4pt; flex: 1; line-height: 1.15; }
.time { font-size: 8pt; font-weight: bold; background: var(--navy); color: var(--warm); border-radius: 99px; padding: 0.5mm 2.4mm; white-space: nowrap; }
.lbl { font-size: 6.9pt; font-weight: bold; letter-spacing: .14em; text-transform: uppercase; color: var(--terra); margin: 1.4mm 0 0.5mm; }
.entry { font-style: italic; background: #F4ECDE; border-radius: 1.6mm; padding: 1.2mm 2mm; }
ul.pts { margin: 0; padding-left: 3.6mm; }
ul.pts li { margin: 0.35mm 0; }
ul.pts li::marker { color: var(--gold); }
.row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; }
.trans { font-style: italic; border: 0.3mm solid var(--gold); border-radius: 1.6mm; padding: 1.1mm 2mm; }
.spacer { flex: 1; }
.empty .lines { flex: 1; background-image: linear-gradient(to bottom, transparent 6.6mm, #E2D8C6 6.6mm); background-size: 100% 7mm; margin-top: 2mm; }
.footer { position: absolute; bottom: 2.6mm; right: 9mm; font-size: 6.4pt; color: #A79C8A; }
"""


def card_html(cid, lang, pos):
    c = D["cards"][str(cid)][lang]
    L = CARD_L[lang]
    pts = "".join(f"<li>{md_bold(p)}</li>" for p in c["points"])
    t = c["time"]
    return (f"<div class='card c{pos}'><div class='top'><span class='num'>{cid:02d}</span><span class='ttl'>{esc(c['title'])}</span>"
            f"<span class='time'>{t // 60}:{t % 60:02d} min</span></div>"
            f"<div class='lbl'>{L['entry']}</div><div class='entry'>{esc(c['entry'])}</div>"
            f"<div class='lbl'>{L['points']}</div><ul class='pts'>{pts}</ul>"
            f"<div class='row2'><div><div class='lbl'>{L['names']}</div><div>{esc(c['names'])}</div></div>"
            f"<div><div class='lbl'>{L['image']}</div><div>{esc(c['image'])}</div></div></div>"
            f"<div class='spacer'></div><div class='lbl'>{L['trans']}</div><div class='trans'>{esc(c['transition'])}</div></div>")


def empty_card(lang, pos):
    L = CARD_L[lang]
    return f"<div class='card c{pos} empty'><div class='top'><span class='num'>✎</span><span class='ttl'>{L['notes']}</span></div><div class='lines'></div></div>"


def ticks():
    out = []
    for x in (148.5,):
        out.append(f"<div class='tick' style='left:{x - 0.15}mm;top:6mm;width:0.3mm;height:4mm'></div>")
        out.append(f"<div class='tick' style='left:{x - 0.15}mm;top:200mm;width:0.3mm;height:4mm'></div>")
    out.append("<div class='tick' style='left:6mm;top:104.85mm;width:4mm;height:0.3mm'></div>")
    out.append("<div class='tick' style='left:287mm;top:104.85mm;width:4mm;height:0.3mm'></div>")
    return "".join(out)


def make_cards(lang):
    ids = list(range(1, 14))
    sheets = []
    for i in range(0, len(ids), 4):
        group = ids[i:i + 4]
        cards = "".join(card_html(cid, lang, k) for k, cid in enumerate(group))
        cards += "".join(empty_card(lang, k) for k in range(len(group), 4))
        sheets.append(f"<div class='sheet'><div class='cut-h'></div><div class='cut-v'></div>{ticks()}{cards}"
                      f"<div class='footer'>{CARD_L[lang]['cut']} · {i // 4 + 1}/4</div></div>")
    name = "Karteikarten_ES.html" if lang == "es" else "Karteikarten_DE.html"
    title = "Karteikarten (ES)" if lang == "es" else "Karteikarten (DE)"
    return write(name, page(title, "".join(sheets), CARD_CSS, lang))


# ------------------------------------------------------------------ Lernmaterial
LM_CSS = """
@page { size: A4; margin: 15mm 16mm 17mm 16mm; }
td.es { font-weight: bold; width: 30%; }
td.ex { font-style: italic; color: var(--muted); }
.qa { break-inside: avoid; display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; padding: 2.6mm 0; border-bottom: 0.3mm solid var(--line); }
.qa .q { font-weight: bold; margin-bottom: 0.8mm; }
.qa .de { color: #4E5E68; }
.qa .n { font-family: Head, Georgia, serif; color: var(--gold); font-size: 13pt; margin-right: 1.5mm; }
.tl td.y { font-family: Head, Georgia, serif; font-size: 12pt; color: var(--terra); white-space: nowrap; width: 22mm; }
.key { break-inside: avoid; display: grid; grid-template-columns: 9mm 1fr 1fr; gap: 4mm; padding: 2.4mm 0; border-bottom: 0.3mm solid var(--line); }
.key .n { font-family: Head, Georgia, serif; font-size: 18pt; color: var(--gold); line-height: 1; }
.key .es { font-weight: bold; }
"""


def lm_header(kicker, title, lead):
    return f"<div class='kicker'>{kicker}</div><h1>{title}</h1><p class='lead'>{lead}</p>"


def make_vocab():
    L = D["learning"]
    rows = "".join(f"<tr><td>{i + 1}</td><td class='es'>{esc(es)}</td><td>{esc(de)}</td><td class='ex'>{esc(ex)}</td></tr>" for i, (es, de, ex) in enumerate(L["vocab"]))
    ph = "".join(f"<tr><td>{i + 1}</td><td class='es'>{esc(es)}</td><td>{esc(de)}</td></tr>" for i, (es, de) in enumerate(L["phrases"]))
    pr = "".join(f"<tr><td class='es'>{esc(w)}</td><td>[{esc(p)}]</td><td class='muted'>{esc(h)}</td></tr>" for (w, p, h) in L["pron"])
    body = (lm_header("Lernblatt · Spanisch – Deutsch", "Wortschatz, Redemittel und Aussprache", "Andalucía – Las huellas de al-Ándalus: ayer y hoy")
            + "<h2><span class='star'></span>30 wichtige Vokabeln</h2>"
            + f"<table><tr><th>#</th><th>Español</th><th>Deutsch</th><th>Beispiel aus der Präsentation</th></tr>{rows}</table>"
            + "<h2><span class='star'></span>15 Formulierungen für die Präsentation</h2>"
            + f"<table><tr><th>#</th><th>Español</th><th>Deutsch</th></tr>{ph}</table>"
            + "<h2><span class='star'></span>Aussprache schwieriger Namen und Begriffe</h2>"
            + "<p class='small muted'>Großbuchstaben = betonte Silbe. In Spanien klingen z und c vor e/i wie das englische „th“ (in Lateinamerika wie „s“); j und g vor e/i klingen wie das deutsche „ch“ in „Bach“; v klingt wie ein weiches b; h ist stumm.</p>"
            + f"<table><tr><th>Wort</th><th>Aussprache</th><th>Hinweis</th></tr>{pr}</table>")
    return write("Vokabeln_ES_DE.html", page("Vokabeln ES–DE", body, LM_CSS))


def make_qa():
    L = D["learning"]
    items = "".join(f"<div class='qa'><div><div class='q'><span class='n'>{i + 1:02d}</span>{esc(qe)}</div><div>{esc(ae)}</div></div>"
                    f"<div class='de'><div class='q'>{esc(qd)}</div><div>{esc(ad)}</div></div></div>"
                    for i, (qe, ae, qd, ad) in enumerate(L["qa"]))
    body = (lm_header("Lernblatt · Spanisch – Deutsch", "Mögliche Rückfragen der Lehrerin", "Zwölf Fragen mit spanischen Musterantworten (links) und deutscher Übersetzung (rechts)")
            + "<div class='box small'><strong>Tipp:</strong> Lerne die Antworten nicht Wort für Wort auswendig. Merke dir die zwei bis drei Kernaussagen und sprich frei. "
              "Wenn du etwas nicht weißt: «Es una buena pregunta. No estoy seguro/segura, pero creo que…»</div>"
            + items)
    return write("Fragen_und_Antworten_ES_DE.html", page("Fragen und Antworten ES–DE", body, LM_CSS))


def make_summary():
    L = D["learning"]
    tl = "".join(f"<tr><td class='y'>{esc(y)}</td><td><strong>{esc(es)}</strong></td><td class='muted'>{esc(de)}</td></tr>" for (y, es, de) in L["timeline"])
    keys = "".join(f"<div class='key'><div class='n'>{i + 1}</div><div class='es'>{esc(es)}</div><div class='muted'>{esc(de)}</div></div>" for i, (es, de) in enumerate(L["summary"]))
    body = (lm_header("Lernblatt · Spanisch – Deutsch", "Zeitleiste und Kernaussagen", "Das Wichtigste auf einen Blick")
            + "<h2><span class='star'></span>Kompakte Zeitleiste</h2>"
            + f"<table class='tl'><tr><th>Jahr / Año</th><th>Español</th><th>Deutsch</th></tr>{tl}</table>"
            + "<h2><span class='star'></span>Die fünf wichtigsten Aussagen</h2>" + keys
            + "<div class='box small' style='margin-top:6mm'><strong>Leitfrage:</strong> ¿Cómo sigue presente el legado de al-Ándalus en la Andalucía de hoy? "
              "<span class='muted'>(Wie lebt das Erbe von al-Andalus im heutigen Andalusien weiter?)</span><br><strong>Kurzantwort:</strong> "
              "En los monumentos, en la lengua, en el agua y la agricultura, en la ciencia y en la cocina. "
              "<span class='muted'>(In Monumenten, Sprache, Wasser und Landwirtschaft, Wissenschaft und Küche.)</span></div>")
    return write("Zusammenfassung_ES_DE.html", page("Zusammenfassung ES–DE", body, LM_CSS))


# ------------------------------------------------------------------ Quellenverzeichnis
SRC_CSS = """
@page { size: A4 landscape; margin: 13mm 14mm 15mm 14mm; }
body { font-size: 9pt; }
td, th { font-size: 8.6pt; }
td.url { width: 30%; }
"""


def make_sources():
    S = D["sources"]
    pm = D["photos_meta"]
    chk = {"direct": "direkt abgerufen", "search": "über Suchmaschinen-Auszüge der Originalseite geprüft (Seite blockiert automatische Abrufe)"}
    info = "".join(f"<tr><td>{i + 1}</td><td><strong>{esc(e['inst'])}</strong></td><td>{esc(e['title'])}</td><td class='url'><a>{esc(e['url'])}</a></td>"
                   f"<td>{S['access']}</td><td>{e['slides']}</td><td>{esc(e['use']['de'])}</td><td class='muted'>{chk[e['check']]}</td></tr>"
                   for i, e in enumerate(S["info"]))
    ph = ""
    for i, p in enumerate(S["photos"]):
        m = pm.get(p["key"], {})
        author = "Luis García (Zaqarbal)" if p["key"] == "S11_AST_astrolabio" else m.get("artist", "")
        ph += (f"<tr><td>{i + 1}</td><td>{p['slides']}</td><td>{esc(p['subject']['de'])}</td><td>{esc(author)}</td><td>{esc(m.get('license', ''))}</td>"
               f"<td class='url'><a>{esc(unquote(m.get('file_page', '')))}</a></td><td class='muted'>05_Assets/Originalfotografien/{p['key']}.jpg</td></tr>")
    ai = "".join(f"<tr><td>{esc(a['file'])}</td><td>{esc(a['slides'])}</td><td>{esc(a['model'])}</td><td class='small'>{esc(a['job'])}</td><td>{esc(a['label']['de'])}</td></tr>" for a in S["ai"])
    body = ("<div class='kicker'>Quellenverzeichnis</div><h1>Andalucía – Las huellas de al-Ándalus: ayer y hoy</h1>"
            f"<p class='lead'>Alle Webquellen abgerufen am {S['access']}. Folie = Folie, auf der die Information verwendet wird.</p>"
            "<h2><span class='star'></span>Informationsquellen</h2>"
            f"<table><tr><th>#</th><th>Institution</th><th>Titel der Seite</th><th>URL</th><th>Abruf</th><th>Folie</th><th>Verwendet für</th><th>Prüfweg</th></tr>{info}</table>"
            "<h2><span class='star'></span>Fotografien (Wikimedia Commons, freie Lizenzen)</h2>"
            "<p class='small muted'>Alle Fotos wurden für die Folien zugeschnitten; einzelne Fotos (Folien 5, 8) wurden farblich leicht an die Gestaltung angepasst. Bei CC-BY-SA-Lizenzen gilt: Namensnennung, Lizenzangabe und Weitergabe unter gleichen Bedingungen.</p>"
            f"<table><tr><th>#</th><th>Folie</th><th>Motiv</th><th>Urheber/in</th><th>Lizenz</th><th>Quelle</th><th>Datei im Projekt</th></tr>{ph}</table>"
            "<h2><span class='star'></span>KI-generierte Medien (Higgsfield)</h2>"
            "<p class='small muted'>Erzeugt am 27.11.2026 über die Higgsfield-MCP-Schnittstelle. Alle KI-Bilder sind auf den Folien gekennzeichnet. Vollständige Prompts: 06_Sources/Higgsfield_Prompts.md.</p>"
            f"<table><tr><th>Datei</th><th>Folie</th><th>Modell und Einstellungen</th><th>Job-ID</th><th>Kennzeichnung</th></tr>{ai}</table>"
            "<h2><span class='star'></span>Kartendaten und eigene Darstellungen</h2>"
            "<p>Karten (Folien 2 und 3): eigene Darstellung mit Daten von Natural Earth (gemeinfrei). Die historischen Grenzen auf Folie 3 sind schematisch und vereinfacht. "
            "Ornamente, Icons (react-icons, Font Awesome Free, CC BY 4.0) und die Infografik-Beschriftungen auf Folie 9 sind eigene Gestaltung.</p>")
    return write("Quellenverzeichnis.html", page("Quellenverzeichnis", body, SRC_CSS))


if __name__ == "__main__":
    files = [make_speech("es"), make_speech("de"), make_cards("es"), make_cards("de"), make_vocab(), make_qa(), make_summary(), make_sources()]
    print("\n".join(files))
