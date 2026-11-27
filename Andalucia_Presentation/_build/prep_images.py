# -*- coding: utf-8 -*-
"""Bildaufbereitung: Asset-Kopien, foliengenaue Zuschnitte, Bogenrahmen, Verlaeufe, Ornamente.

Aufruf:  python3 prep_images.py <ordner_mit_wikimedia_fotos>
"""
import json, math, os, shutil, sys
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance, ImageChops

HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(HERE)
SRC_PHOTOS = sys.argv[1] if len(sys.argv) > 1 else os.path.join(PROJ, "05_Assets", "Originalfotografien")
ASSETS = os.path.join(PROJ, "05_Assets")
AI_DIR = os.path.join(ASSETS, "Higgsfield_generiert")
OUT = os.path.join(HERE, "img")
os.makedirs(OUT, exist_ok=True)

NAVY = (20, 43, 59)
TERRA = (182, 90, 60)
SAND = (232, 220, 197)
TURQ = (36, 123, 123)
GOLD = (197, 160, 89)
WARM = (250, 247, 240)

PX_PER_IN = 160  # Zielaufloesung fuer Folienbilder


def load_photo(key):
    for ext in (".jpg", ".JPG", ".jpeg", ".png"):
        p = os.path.join(SRC_PHOTOS, key + ext)
        if os.path.exists(p):
            return Image.open(p).convert("RGB")
    raise FileNotFoundError(key)


def load_ai(name):
    for ext in (".jpg", ".png"):
        p = os.path.join(AI_DIR, name + ext)
        if os.path.exists(p):
            return Image.open(p).convert("RGB")
    raise FileNotFoundError(name)


def crop_rel(im, box):
    """box = (x0, y0, x1, y1) relativ 0..1"""
    W, H = im.size
    return im.crop((int(box[0] * W), int(box[1] * H), int(box[2] * W), int(box[3] * H)))


def cover(im, w_in, h_in, focus=(0.5, 0.5), zoom=1.0, ppi=PX_PER_IN):
    """Schneidet im auf das Seitenverhaeltnis w_in:h_in zu (Fokuspunkt relativ) und skaliert."""
    tw, th = int(w_in * ppi), int(h_in * ppi)
    W, H = im.size
    target = tw / th
    if W / H > target:  # zu breit
        ch = H / zoom
        cw = ch * target
    else:
        cw = W / zoom
        ch = cw / target
    cx = min(max(focus[0] * W, cw / 2), W - cw / 2)
    cy = min(max(focus[1] * H, ch / 2), H - ch / 2)
    box = (int(cx - cw / 2), int(cy - ch / 2), int(cx + cw / 2), int(cy + ch / 2))
    return im.crop(box).resize((tw, th), Image.LANCZOS)


def save_jpg(im, name, q=82):
    p = os.path.join(OUT, name)
    im.convert("RGB").save(p, "JPEG", quality=q, optimize=True, progressive=True)
    return p


def arch_mask(w, h, ss=3, jamb_ratio=0.86):
    """Hufeisenbogen-Silhouette (weiss = sichtbar)."""
    W, H = w * ss, h * ss
    m = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(m)
    r = W / 2
    d.ellipse((0, 0, W - 1, 2 * r), fill=255)
    jw = W * jamb_ratio
    d.rectangle(((W - jw) / 2, r, (W + jw) / 2, H), fill=255)
    return m


def arch_image(im, w_in, h_in, focus=(0.5, 0.5), zoom=1.0, ppi=220, stroke_px=3):
    """Foto im Hufeisenbogen mit Goldkontur -> RGBA."""
    w, h = int(w_in * ppi), int(h_in * ppi)
    ss = 3
    base = cover(im, w_in, h_in, focus, zoom, ppi).resize((w * ss, h * ss), Image.LANCZOS)
    m = arch_mask(w, h, ss)
    out = Image.new("RGBA", (w * ss, h * ss), (0, 0, 0, 0))
    out.paste(base, (0, 0), m)
    # Goldkontur: Maske minus erodierte Maske
    er = m.filter(ImageFilter.MinFilter(stroke_px * ss * 2 + 1))
    ring = ImageChops.subtract(m, er)
    gold = Image.new("RGBA", m.size, GOLD + (255,))
    out.paste(gold, (0, 0), ring)
    return out.resize((w, h), Image.LANCZOS)


def gradient(w_px, h_px, direction, stops, color=NAVY):
    """stops: Liste (position 0..1, alpha 0..1); direction 'lr' (links->rechts) oder 'bt' (unten->oben) oder 'tb'."""
    g = Image.new("L", (w_px if direction == "lr" else 1, h_px if direction != "lr" else 1))
    n = g.size[0] if direction == "lr" else g.size[1]
    vals = []
    for i in range(n):
        t = i / (n - 1)
        if direction == "bt":
            t = 1 - t
        for k in range(len(stops) - 1):
            p0, a0 = stops[k]
            p1, a1 = stops[k + 1]
            if p0 <= t <= p1:
                u = 0 if p1 == p0 else (t - p0) / (p1 - p0)
                u = u * u * (3 - 2 * u)  # weich
                vals.append(int(255 * (a0 + (a1 - a0) * u)))
                break
        else:
            vals.append(int(255 * stops[-1][1]))
    g.putdata(vals)
    g = g.resize((w_px, h_px))
    out = Image.new("RGBA", (w_px, h_px), color + (0,))
    out.putalpha(g)
    return out


def star_points(cx, cy, r_out, r_in, n=8, rot=-math.pi / 2):
    pts = []
    for i in range(2 * n):
        r = r_out if i % 2 == 0 else r_in
        a = rot + i * math.pi / n
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts


def star_icon(size_px, color, inner=0.42, ss=4):
    S = size_px * ss
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.polygon(star_points(S / 2, S / 2, S * 0.49, S * 0.49 * inner), fill=color + (255,))
    return im.resize((size_px, size_px), Image.LANCZOS)


def rub_el_hizb(size_px, color, line=2, ss=4, alpha=255):
    """Achtzackiger Stern aus zwei Quadraten (Linien) mit Innenkreis."""
    S = size_px * ss
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    c = S / 2
    r = S * 0.46
    for rot in (0, math.pi / 4):
        pts = [(c + r * math.cos(rot + k * math.pi / 2), c + r * math.sin(rot + k * math.pi / 2)) for k in range(4)]
        d.line(pts + [pts[0]], fill=color + (alpha,), width=line * ss, joint="curve")
    d.ellipse((c - r * 0.42, c - r * 0.42, c + r * 0.42, c + r * 0.42), outline=color + (alpha,), width=line * ss)
    return im.resize((size_px, size_px), Image.LANCZOS)


def star_pattern(w_px, h_px, cell, color, alpha, line=2, ss=2):
    """Kachelmuster aus achtzackigen Sternen und verbindenden Linien (dezentes Ornament)."""
    W, H = w_px * ss, h_px * ss
    C = cell * ss
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    col = color + (alpha,)
    lw = max(1, line * ss)
    for gy in range(-1, H // C + 2):
        for gx in range(-1, W // C + 2):
            cx, cy = gx * C + C / 2, gy * C + C / 2
            r = C * 0.36
            for rot in (0, math.pi / 4):
                pts = [(cx + r * math.cos(rot + k * math.pi / 2), cy + r * math.sin(rot + k * math.pi / 2)) for k in range(4)]
                d.line(pts + [pts[0]], fill=col, width=lw)
            # kleine Rauten an den Zellecken
            q = C * 0.11
            x0, y0 = gx * C, gy * C
            d.polygon([(x0, y0 - q), (x0 + q, y0), (x0, y0 + q), (x0 - q, y0)], outline=col, width=lw)
    return im.resize((w_px, h_px), Image.LANCZOS)


def fade_corner(im, corner="tr", power=1.6):
    """Blendet ein Ornament zur gegenueberliegenden Ecke hin aus."""
    w, h = im.size
    a = im.split()[3]
    mask = Image.new("L", (w, h))
    px = []
    for y in range(h):
        for x in range(w):
            fx = x / (w - 1)
            fy = y / (h - 1)
            if corner == "tr":
                dx, dy = 1 - fx, fy
            elif corner == "tl":
                dx, dy = fx, fy
            elif corner == "br":
                dx, dy = 1 - fx, 1 - fy
            else:
                dx, dy = fx, 1 - fy
            dist = min(1.0, math.sqrt(dx * dx + dy * dy) / 1.0)
            px.append(int(255 * max(0.0, 1 - dist) ** power))
    mask.putdata(px)
    out = im.copy()
    out.putalpha(Image.composite(a, Image.new("L", (w, h), 0), mask))
    return out


def grade_warm(im, amount=0.06):
    """Sehr leichte Angleichung an die Leitmotiv-Palette (waermere Mitteltoene)."""
    r, g, b = im.split()
    r = r.point(lambda v: min(255, int(v * (1 + amount))))
    b = b.point(lambda v: int(v * (1 - amount * 0.6)))
    out = Image.merge("RGB", (r, g, b))
    return ImageEnhance.Contrast(out).enhance(1.03)


def main():
    mp = os.path.join(SRC_PHOTOS, "metadata.json")
    if not os.path.exists(mp):
        mp = os.path.join(SRC_PHOTOS, "metadata_wikimedia.json")
    meta = json.load(open(mp, encoding="utf-8"))

    # ---------- 1) Asset-Kopien der Originalfotos (max. 2000 px, JPEG) ----------
    dst = os.path.join(ASSETS, "Originalfotografien")
    os.makedirs(dst, exist_ok=True)
    same = os.path.abspath(SRC_PHOTOS) == os.path.abspath(dst)
    for key in ([] if same else meta):  # nicht ueber sich selbst speichern (verlustbehaftet)
        im = load_photo(key)
        im.thumbnail((2000, 2000), Image.LANCZOS)
        im.save(os.path.join(dst, key + ".jpg"), "JPEG", quality=84, optimize=True, progressive=True)
    if not same:
        json.dump(meta, open(os.path.join(dst, "metadata_wikimedia.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

    # ---------- 2) KI-Bilder: PNG -> JPEG (verlustarm, platzsparend) ----------
    for f in sorted(os.listdir(AI_DIR)):
        if f.endswith(".png"):
            im = Image.open(os.path.join(AI_DIR, f)).convert("RGB")
            im.save(os.path.join(AI_DIR, f[:-4] + ".jpg"), "JPEG", quality=90, optimize=True, progressive=True)
            os.remove(os.path.join(AI_DIR, f))

    # ---------- 3) Folienbilder ----------
    # S1 Titel: Alhambra, leicht hineingezoomt, Fokus rechts
    t2 = load_photo("S01_T2_alhambra_sierra_nevada")
    save_jpg(cover(t2, 13.333, 7.5, focus=(0.5, 0.5), zoom=1.0, ppi=150), "s01_bg.jpg", 84)
    gradient(2000, 1125, "tb", [(0, 0.0), (0.36, 0.0), (0.55, 0.58), (0.72, 0.86), (1, 0.94)]).save(os.path.join(OUT, "grad_title.png"))
    gradient(2000, 400, "tb", [(0, 0.0), (0.55, 0.0), (1, 0.55)]).save(os.path.join(OUT, "grad_bottom.png"))

    # S4 Markt (KI) linke Haelfte
    ai4 = load_ai("KI_04_reconstruccion_zoco_cordoba_950")
    save_jpg(cover(ai4, 7.9, 7.5, focus=(0.52, 0.5)), "s04_ai.jpg")

    # S5 Mezquita
    m3 = load_photo("S05_M3_mezquita_arcos")
    save_jpg(grade_warm(cover(m3, 7.33, 7.5, focus=(0.42, 0.5))), "s05_main.jpg")
    m4 = load_photo("S05_M4_mezquita_capilla")
    arch_image(m4, 2.05, 2.55, focus=(0.5, 0.48), zoom=1.25).save(os.path.join(OUT, "s05_arch.png"))

    # S6 Alhambra Loewenhof (vollflaechig) + Muqarnas im Bogen
    l2 = load_photo("S06_L2_patio_leones")
    save_jpg(cover(l2, 13.333, 7.5, focus=(0.5, 0.5), ppi=150), "s06_bg.jpg", 84)
    gradient(2000, 1125, "lr", [(0, 0.92), (0.30, 0.82), (0.47, 0.45), (0.62, 0.0), (1, 0.0)]).save(os.path.join(OUT, "grad_lr_s06.png"))
    d1 = load_photo("S06_D1_cupula_dos_hermanas")
    arch_image(d1, 2.25, 2.95, focus=(0.5, 0.5), zoom=1.15).save(os.path.join(OUT, "s06_arch.png"))

    # S7 Giralda (links, volle Hoehe) + Patio de las Doncellas im Bogen
    g1 = load_photo("S07_G1_giralda")
    save_jpg(cover(g1, 4.55, 7.5, focus=(0.5, 0.42)), "s07_giralda.jpg")
    a1 = load_photo("S07_A1_patio_doncellas")
    arch_image(a1, 3.3, 4.75, focus=(0.5, 0.6), zoom=1.0).save(os.path.join(OUT, "s07_arch.png"))

    # S8 Malaga damals (KI) / heute (Foto)
    ai8 = load_ai("KI_08_reconstruccion_malaga_nazari")
    save_jpg(cover(ai8, 5.95, 3.55, focus=(0.55, 0.45)), "s08_ayer.jpg")
    k4 = load_photo("S08_K4_malaga_teatro_alcazaba")
    save_jpg(grade_warm(cover(k4, 5.95, 3.55, focus=(0.5, 0.78))), "s08_hoy.jpg")

    # S9 Infografik-Basis + zwei Fotos von heute
    ai9 = load_ai("KI_09_ilustracion_riego_base")
    save_jpg(cover(ai9, 8.0, 4.5, focus=(0.5, 0.5)), "s09_info.jpg", 86)
    n1 = load_photo("S09_N1_noria_albolafia")
    save_jpg(cover(n1, 1.8, 1.3, focus=(0.4, 0.4), zoom=1.15, ppi=220), "s09_noria.jpg")
    q1 = load_photo("S09_Q1_patio_acequia")
    save_jpg(cover(q1, 1.8, 1.3, focus=(0.55, 0.62), zoom=1.1, ppi=220), "s09_acequia.jpg")

    # S11 drei Boegen
    av = load_photo("S11_AV1_averroes")
    arch_image(av, 1.95, 3.35, focus=(0.5, 0.33), zoom=1.45).save(os.path.join(OUT, "s11_averroes.png"))
    ast = load_photo("S11_AST_astrolabio")
    arch_image(ast, 1.95, 3.35, focus=(0.5, 0.5), zoom=1.0).save(os.path.join(OUT, "s11_astrolabio.png"))
    ma = load_photo("S11_MA1_maimonides")
    arch_image(ma, 1.95, 3.35, focus=(0.5, 0.4), zoom=1.35).save(os.path.join(OUT, "s11_maimonides.png"))

    # S12 Orangenbaeume + Glockenturm (rechts, volle Hoehe)
    o1 = load_photo("S12_O1_naranjos_campanario")
    save_jpg(cover(o1, 3.6, 7.5, focus=(0.6, 0.5)), "s12_naranjos.jpg")

    # S13 Leitmotiv
    ai1 = load_ai("KI_01_leitmotiv_arcos_luz")
    save_jpg(cover(ai1, 13.333, 7.5, focus=(0.5, 0.5), ppi=150), "s13_bg.jpg", 84)
    gradient(2000, 1125, "lr", [(0, 0.86), (0.36, 0.70), (0.55, 0.20), (0.72, 0.0), (1, 0.0)]).save(os.path.join(OUT, "grad_lr_s13.png"))

    # ---------- 4) Ornamente ----------
    orn = os.path.join(ASSETS, "Ornamente")
    os.makedirs(orn, exist_ok=True)
    star_icon(96, GOLD).save(os.path.join(OUT, "star_gold.png"))
    star_icon(96, TERRA).save(os.path.join(OUT, "star_terra.png"))
    star_icon(96, TURQ).save(os.path.join(OUT, "star_turq.png"))
    star_icon(96, WARM).save(os.path.join(OUT, "star_warm.png"))
    rub_el_hizb(240, GOLD, line=3).save(os.path.join(OUT, "rub_gold.png"))
    pat_light = fade_corner(star_pattern(900, 640, 120, GOLD, 70, line=2), "tr", 1.5)
    pat_light.save(os.path.join(OUT, "pattern_corner_light.png"))
    pat_dark = star_pattern(2000, 1125, 150, GOLD, 22, line=2)
    pat_dark.save(os.path.join(OUT, "pattern_full_dark.png"))
    for f in ("star_gold.png", "rub_gold.png", "pattern_corner_light.png", "pattern_full_dark.png"):
        shutil.copy(os.path.join(OUT, f), os.path.join(orn, f))
    print("done:", sorted(os.listdir(OUT)))


if __name__ == "__main__":
    main()
