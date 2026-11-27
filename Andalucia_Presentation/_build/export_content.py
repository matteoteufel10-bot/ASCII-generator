# -*- coding: utf-8 -*-
"""Exportiert alle Inhalte nach content.json (fuer build_pptx.js) und leitet Karteikarten-Saetze ab."""
import json, os, re
from content import SLIDES
from content_cards import CARDS
import content_learning as LRN
import content_sources as SRC

HERE = os.path.dirname(os.path.abspath(__file__))
PHOTO_META = os.path.join(os.path.dirname(HERE), "05_Assets", "Originalfotografien", "metadata_wikimedia.json")

SENT_SPLIT = re.compile(r"(?<=[.!?…])\s+(?=[¿¡«„“A-ZÁÉÍÓÚÑÜ0-9])")


def spoken(text):
    t = re.sub(r"\([^)]*\)", " ", text)          # Regieanweisungen raus
    t = t.replace("{", "").replace("}", "")       # optionale Saetze bleiben drin
    return re.sub(r"\s+", " ", t).strip()


def sentences(text):
    return [s.strip() for s in SENT_SPLIT.split(spoken(text)) if s.strip()]


def entry_and_transition(text):
    ss = sentences(text)
    entry = ss[0]
    if len(entry.split()) < 7 and len(ss) > 1:
        entry = entry + " " + ss[1]
    trans = ss[-1]
    if len(trans.split()) < 5 and len(ss) > 1:
        trans = ss[-2] + " " + trans
    return entry, trans


def notes_for_pptx(text, lang, seconds):
    opt = "opcional" if lang == "es" else "optional"
    t = re.sub(r"\{([^}]*)\}", lambda m: "[%s: %s]" % (opt, m.group(1)), text)
    head = ("Tiempo previsto: %d s" if lang == "es" else "Geplante Sprechzeit: %d s") % seconds if seconds else ""
    return (head + "\n\n" + t).strip() if head else t


NBSP_RULES = [
    (re.compile(r"\b(siglo|siglos|año) "), "\\1\u00A0"),
    (re.compile(r"(\d+)\. (Jh\.|Jahrhunderts?)"), "\\1.\u00A0\\2"),
    (re.compile(r"(\d) (km|millones|Millionen|s)\b"), "\\1\u00A0\\2"),
    (re.compile(r"\b(de|desde|en|hasta|nach|seit|um|ab|von|bis) (\d{3,4})\b"), "\\1\u00A0\\2"),
    (re.compile(r"\bal-(Ándalus|Andalus)"), "al\u2011\\1"),
]


def nbsp(obj):
    if isinstance(obj, str):
        for rx, rep in NBSP_RULES:
            obj = rx.sub(rep, obj)
        return obj
    if isinstance(obj, list):
        return [nbsp(x) for x in obj]
    if isinstance(obj, dict):
        return {k: (nbsp(v) if k not in ("notes", "notes_pptx") else v) for k, v in obj.items()}
    return obj


def main():
    data = {"slides": [], "cards": {}, "learning": {}, "sources": {}, "photos_meta": {}}
    for s in SLIDES:
        s2 = json.loads(json.dumps(s))
        for L in ("es", "de"):
            if "notes" in s2[L]:
                s2[L]["notes_pptx"] = notes_for_pptx(s2[L]["notes"], L, s["time"])
        data["slides"].append(nbsp(s2))
    for sid, c in CARDS.items():
        note = next(x for x in SLIDES if x["id"] == sid)
        out = {}
        for L in ("es", "de"):
            e, t = entry_and_transition(note[L]["notes"])
            out[L] = dict(c[L], entry=e, transition=t, time=note["time"], title=note[L]["title"])
        data["cards"][str(sid)] = out
    data["learning"] = {"vocab": LRN.VOCAB, "phrases": LRN.PHRASES, "pron": LRN.PRONUNCIATION, "qa": LRN.QA,
                        "timeline": LRN.TIMELINE, "summary": LRN.SUMMARY}
    data["sources"] = {"access": SRC.ACCESS_DATE, "info": SRC.INFO_SOURCES, "photos": SRC.PHOTOS, "reserve": SRC.RESERVE_PHOTOS,
                       "ai": SRC.AI_MEDIA, "rejected": SRC.REJECTED_AI}
    if os.path.exists(PHOTO_META):
        data["photos_meta"] = json.load(open(PHOTO_META, encoding="utf-8"))
    json.dump(data, open(os.path.join(HERE, "content.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    # Kontrolle
    for sid in ("1", "4", "10", "13"):
        print(sid, "| E:", data["cards"][sid]["es"]["entry"][:80], "| T:", data["cards"][sid]["es"]["transition"][:80])
    print("ok")


if __name__ == "__main__":
    main()
