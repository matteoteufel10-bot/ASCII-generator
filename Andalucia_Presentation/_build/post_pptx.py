# -*- coding: utf-8 -*-
"""Nachbearbeitung einer von PptxGenJS geschriebenen PPTX-Datei.

1. Aufzaehlungszeichen goldfarben (#C5A059), 80 % Groesse, Schrift Arial.
2. Folie mit Formen "reveal_*": Klick-Animation (Einblenden, alle gleichzeitig).
3. ZIP ohne Ordner-Eintraege neu schreiben ([Content_Types].xml zuerst).
Aufruf: python3 post_pptx.py deck.pptx
"""
import re, sys, zipfile, shutil, os

BU_OLD = '<a:buSzPct val="100000"/><a:buChar char="&#x25CF;"/>'
BU_NEW = '<a:buClr><a:srgbClr val="C5A059"/></a:buClr><a:buSzPct val="80000"/><a:buFont typeface="Arial"/><a:buChar char="&#x25CF;"/>'


def timing_xml(targets):
    """targets: Liste (spid, hat_fuellung)"""
    parts, cid = [], 5
    for k, (spid, filled) in enumerate(targets):
        node = "clickEffect" if k == 0 else "withEffect"
        parts.append(
            f'<p:par><p:cTn id="{cid}" presetID="10" presetClass="entr" presetSubtype="0" fill="hold" grpId="0" nodeType="{node}">'
            f'<p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
            f'<p:set><p:cBhvr><p:cTn id="{cid + 1}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>'
            f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr>'
            f'<p:to><p:strVal val="visible"/></p:to></p:set>'
            f'<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{cid + 2}" dur="500"/>'
            f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:animEffect>'
            f'</p:childTnLst></p:cTn></p:par>')
        cid += 3
    bld = "".join(f'<p:bldP spid="{spid}" grpId="0"{" animBg=\"1\"" if filled else ""}/>' for spid, filled in targets)
    return ('<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
            '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
            '<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst><p:childTnLst>'
            '<p:par><p:cTn id="4" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
            + "".join(parts) +
            '</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>'
            '</p:childTnLst></p:cTn>'
            '<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
            '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst>'
            '</p:seq></p:childTnLst></p:cTn></p:par></p:tnLst>'
            f'<p:bldLst>{bld}</p:bldLst></p:timing>')


def process(path):
    tmp = path + ".tmp"
    zin = zipfile.ZipFile(path)
    names = [n for n in zin.namelist() if not n.endswith("/")]
    names.sort(key=lambda n: (n != "[Content_Types].xml", n))
    stats = {"bullets": 0, "anim": 0}
    with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
        for n in names:
            data = zin.read(n)
            if re.match(r"ppt/slides/slide\d+\.xml$", n):
                x = data.decode("utf-8")
                stats["bullets"] += x.count(BU_OLD)
                x = x.replace(BU_OLD, BU_NEW)
                found = re.findall(r'<p:cNvPr id="(\d+)" name="(reveal_[^"]+)"', x)
                if found and "<p:timing>" not in x:
                    targets = []
                    for spid, name in found:
                        # Form mit Fuellung? (Pillen haben solidFill im spPr)
                        m = re.search(r'<p:cNvPr id="%s" name="%s".*?</p:sp>' % (spid, re.escape(name)), x, re.S)
                        filled = bool(m and "<a:solidFill>" in m.group(0).split("<p:txBody>")[0])
                        targets.append((spid, filled))
                    t = timing_xml(targets)
                    if "</p:clrMapOvr>" in x:
                        x = x.replace("</p:clrMapOvr>", "</p:clrMapOvr>" + t, 1)
                    else:
                        x = x.replace("</p:cSld>", "</p:cSld>" + t, 1)
                    stats["anim"] += len(targets)
                data = x.encode("utf-8")
            zout.writestr(zin.getinfo(n), data)
    zin.close()
    shutil.move(tmp, path)
    print(os.path.basename(path), stats)


if __name__ == "__main__":
    for p in sys.argv[1:]:
        process(p)
