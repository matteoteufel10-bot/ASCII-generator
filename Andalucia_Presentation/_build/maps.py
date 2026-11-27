# -*- coding: utf-8 -*-
"""Karten: Folie 2 (Lage Andalusiens, ES/DE) und Folie 3 (al-Andalus um 1000/1150/1300, sprachneutral).

Daten: Natural Earth 1:10m (gemeinfrei). Projektion: abstandstreue Zylinderprojektion mit cos(phi0).
Aufruf: python3 maps.py <geo_ordner>
"""
import json, math, os, sys
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager
from matplotlib.patches import PathPatch, FancyBboxPatch
from matplotlib.path import Path
import matplotlib.patheffects as pe
from shapely.geometry import shape, Polygon, MultiPolygon, box, LineString
from shapely.ops import unary_union
from shapely import affinity

HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(HERE)
GEO = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "geo")
OUT_ASSETS = os.path.join(PROJ, "05_Assets", "Karten")
OUT_IMG = os.path.join(HERE, "img")
os.makedirs(OUT_ASSETS, exist_ok=True)

for f in ["/usr/share/fonts/truetype/crosextra/Carlito-Regular.ttf", "/usr/share/fonts/truetype/crosextra/Carlito-Bold.ttf",
          "/usr/share/fonts/truetype/crosextra/Carlito-Italic.ttf", os.path.expanduser("~/.fonts/Gelasio-Italic-VF.ttf"),
          os.path.expanduser("~/.fonts/Gelasio-VF.ttf")]:
    if os.path.exists(f):
        font_manager.fontManager.addfont(f)
SANS, SERIF = "Carlito", "Gelasio"

NAVY = "#142B3B"; TERRA = "#B65A3C"; SAND = "#E8DCC5"; TURQ = "#247B7B"; GOLD = "#C5A059"; WARM = "#FAF7F0"
SEA = "#D9E5E0"; LAND_OTHER = "#F2EBDD"; LAND_ES = "#E6D8BE"; BORDER = "#BFAE8E"

LABELS = {
    "es": {"PORTUGAL": "PORTUGAL", "SPAIN": "ESPAÑA", "MOROCCO": "MARRUECOS", "ATL": "Océano\nAtlántico", "MED": "Mar Mediterráneo",
           "STRAIT": "Estrecho de\nGibraltar", "EUROPE": "EUROPA", "AFRICA": "ÁFRICA", "CAPITAL": "Capital", "CITIES": "Ciudades de la presentación",
           "RIVER": "Guadalquivir", "INSET": "Península Ibérica"},
    "de": {"PORTUGAL": "PORTUGAL", "SPAIN": "SPANIEN", "MOROCCO": "MAROKKO", "ATL": "Atlantischer\nOzean", "MED": "Mittelmeer",
           "STRAIT": "Straße von\nGibraltar", "EUROPE": "EUROPA", "AFRICA": "AFRIKA", "CAPITAL": "Hauptstadt", "CITIES": "Städte der Präsentation",
           "RIVER": "Guadalquivir", "INSET": "Iberische Halbinsel"},
}


def load(name):
    return json.load(open(os.path.join(GEO, name), encoding="utf-8"))["features"]


countries = load("ne_10m_admin_0_countries.geojson")
admin1 = load("spain_admin1.geojson")
rivers = load("ne_10m_rivers.geojson")

C = {f["properties"]["ADMIN"]: shape(f["geometry"]) for f in countries}
PROVS_AND = {f["properties"]["name"]: shape(f["geometry"]) for f in admin1 if f["properties"].get("region") == "Andalucía"}
SPAIN = C["Spain"]
IBERIA = unary_union([C["Spain"], C["Portugal"], C["Gibraltar"], C["Andorra"]])
ANDALUSIA = unary_union(list(PROVS_AND.values()))
GUADALQUIVIR = [shape(f["geometry"]) for f in rivers if f["properties"].get("name") == "Guadalquivir"]


def proj_factory(phi0):
    k = math.cos(math.radians(phi0))
    return lambda g: affinity.scale(g, xfact=k, yfact=1.0, origin=(0, 0))


def xy(lon, lat, phi0):
    return lon * math.cos(math.radians(phi0)), lat


def add_geom(ax, g, **kw):
    if g.is_empty:
        return
    polys = [g] if isinstance(g, Polygon) else [p for p in getattr(g, "geoms", []) if isinstance(p, Polygon)]
    for p in polys:
        verts, codes = [], []
        for ring in [p.exterior] + list(p.interiors):
            cs = list(ring.coords)
            verts += cs
            codes += [Path.MOVETO] + [Path.LINETO] * (len(cs) - 2) + [Path.CLOSEPOLY]
        ax.add_patch(PathPatch(Path(verts, codes), **kw))


def add_line(ax, g, **kw):
    lines = [g] if isinstance(g, LineString) else list(getattr(g, "geoms", []))
    for l in lines:
        xs, ys = zip(*l.coords)
        ax.plot(xs, ys, **kw)


# ------------------------------------------------------------------ Karte Folie 2
def map_slide2(lang, w_in=8.33, h_in=7.5, dpi=220):
    L = LABELS[lang]
    phi0 = 37.15
    P = proj_factory(phi0)
    lon0, lon1 = -8.35, -1.45
    lat0 = 34.72
    lat1 = lat0 + (lon1 - lon0) * math.cos(math.radians(phi0)) * h_in / w_in
    view = box(lon0 - 1, lat0 - 1, lon1 + 1, lat1 + 1)

    fig = plt.figure(figsize=(w_in, h_in), dpi=dpi)
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_xlim(*[v * math.cos(math.radians(phi0)) for v in (lon0, lon1)])
    ax.set_ylim(lat0, lat1)
    ax.set_aspect("equal")
    ax.axis("off")
    fig.patch.set_facecolor(SEA)

    for name in ("Portugal", "Morocco", "Gibraltar", "France", "Algeria"):
        if name in C:
            add_geom(ax, P(C[name].intersection(view)), facecolor=LAND_OTHER, edgecolor=BORDER, lw=0.6, zorder=1)
    add_geom(ax, P(SPAIN.intersection(view)), facecolor=LAND_ES, edgecolor=BORDER, lw=0.6, zorder=2)
    for n, g in PROVS_AND.items():
        add_geom(ax, P(g), facecolor=TERRA, edgecolor=WARM, lw=1.1, zorder=3)
    add_geom(ax, P(ANDALUSIA), facecolor="none", edgecolor=NAVY, lw=1.3, zorder=4)
    for r in GUADALQUIVIR:
        add_line(ax, P(r.intersection(view)), color="#7FC0B8", lw=1.6, zorder=5, solid_capstyle="round")

    def T(lon, lat, s, **kw):
        x, y = xy(lon, lat, phi0)
        return ax.text(x, y, s, **kw)

    # Provinzen (Kapitaelchen, weiss)
    prov_pos = {"Huelva": (-6.88, 37.72), "Sevilla": (-5.78, 37.86), "Cádiz": (-5.78, 36.62), "Córdoba": (-4.72, 38.28),
                "Málaga": (-4.66, 36.95), "Jaén": (-3.38, 38.02), "Granada": (-2.88, 37.55), "Almería": (-2.22, 37.18)}
    for n, (lo, la) in prov_pos.items():
        T(lo, la, n.upper(), fontsize=10.5, fontfamily=SANS, fontweight="bold", color=WARM, alpha=0.88, ha="center", va="center", zorder=6)

    # Laender, Meere, Kontinente
    T(-7.85, 38.32, L["PORTUGAL"], fontsize=13, fontfamily=SANS, fontweight="bold", color=NAVY, alpha=0.55, ha="center", zorder=6)
    T(-4.55, 39.02, L["SPAIN"], fontsize=15, fontfamily=SANS, fontweight="bold", color=NAVY, alpha=0.55, ha="center", zorder=6)
    T(-4.85, 35.22, L["MOROCCO"], fontsize=14, fontfamily=SANS, fontweight="bold", color=NAVY, alpha=0.55, ha="center", zorder=6)
    T(-7.55, 36.35, L["ATL"], fontsize=15, fontfamily=SERIF, style="italic", color=TURQ, ha="center", va="center", zorder=6, linespacing=1.1)
    T(-3.05, 36.12, L["MED"], fontsize=15, fontfamily=SERIF, style="italic", color=TURQ, ha="center", va="center", zorder=6)
    T(-4.55, 39.47, " ".join(L["EUROPE"]), fontsize=17, fontfamily=SANS, fontweight="bold", color=NAVY, alpha=0.30, ha="center", zorder=6)
    T(-3.55, 34.93, " ".join(L["AFRICA"]), fontsize=17, fontfamily=SANS, fontweight="bold", color=NAVY, alpha=0.30, ha="center", zorder=6)
    T(-4.12, 38.19, L["RIVER"], fontsize=10.5, fontfamily=SERIF, style="italic", color=WARM, rotation=6, ha="center", zorder=6)

    # Meerenge: Doppelpfeil Tarifa - Punta Cires + Label
    xa, ya = xy(-5.606, 36.005, phi0)
    xb, yb = xy(-5.475, 35.915, phi0)
    ax.annotate("", xy=(xb, yb), xytext=(xa, ya), arrowprops=dict(arrowstyle="<->", color=NAVY, lw=1.6, shrinkA=0, shrinkB=0), zorder=8)
    T(-6.5, 36.12, L["STRAIT"], fontsize=11.5, fontfamily=SERIF, style="italic", color=NAVY, ha="center", va="center", zorder=8, linespacing=1.05)
    bx, by = xy(-4.88, 35.76, phi0)
    ax.text(bx, by, "< 15 km", fontsize=12.5, fontfamily=SANS, fontweight="bold", color=WARM, ha="center", va="center", zorder=9,
            bbox=dict(boxstyle="round,pad=0.35,rounding_size=0.6", fc=NAVY, ec="none"))
    ax.annotate("", xy=xy(-5.50, 35.95, phi0), xytext=(bx - 0.36, by + 0.02), arrowprops=dict(arrowstyle="-", color=NAVY, lw=0.9), zorder=8)

    # Staedte
    cities = {"Sevilla": (-5.9845, 37.3891, True, (-0.08, -0.26)), "Córdoba": (-4.7794, 37.8882, False, (0.10, -0.24)),
              "Granada": (-3.5986, 37.1773, False, (0.12, -0.24)), "Málaga": (-4.4214, 36.7213, False, (0.05, -0.25))}
    for n, (lo, la, cap, (dx, dy)) in cities.items():
        x, y = xy(lo, la, phi0)
        if cap:
            ax.plot([x], [y], marker="*", ms=20, mfc=GOLD, mec=NAVY, mew=1.2, zorder=10)
        else:
            ax.plot([x], [y], marker="o", ms=11, mfc=WARM, mec=NAVY, mew=2.0, zorder=10)
            ax.plot([x], [y], marker="o", ms=17, mfc="none", mec=GOLD, mew=1.6, zorder=10)
        ax.text(x + dx, y + dy, n, fontsize=14, fontfamily=SANS, fontweight="bold", color=NAVY, ha="center", va="center", zorder=11,
                bbox=dict(boxstyle="round,pad=0.28,rounding_size=0.5", fc=WARM, ec=GOLD, lw=1.0))
    # andere Provinzhauptstaedte (klein)
    for lo, la in [(-6.9447, 37.2614), (-6.2886, 36.5271), (-3.7849, 37.7796), (-2.4637, 36.834)]:
        x, y = xy(lo, la, phi0)
        ax.plot([x], [y], marker="o", ms=5, mfc=WARM, mec=NAVY, mew=1.0, zorder=10)

    # Legende (unten links, im Atlantik)
    lx, ly = xy(-8.24, 35.18, phi0)
    ax.add_patch(FancyBboxPatch((lx, ly - 0.34), 1.72 if lang == "es" else 1.6, 0.62, boxstyle="round,pad=0.02,rounding_size=0.08",
                                fc=WARM, ec=GOLD, lw=1.0, alpha=0.95, zorder=12))
    ax.plot([lx + 0.15], [ly + 0.12], marker="*", ms=15, mfc=GOLD, mec=NAVY, mew=1.0, zorder=13)
    ax.text(lx + 0.33, ly + 0.12, L["CAPITAL"], fontsize=10.5, fontfamily=SANS, color=NAVY, va="center", zorder=13)
    ax.plot([lx + 0.15], [ly - 0.16], marker="o", ms=8, mfc=WARM, mec=NAVY, mew=1.6, zorder=13)
    ax.plot([lx + 0.15], [ly - 0.16], marker="o", ms=13, mfc="none", mec=GOLD, mew=1.3, zorder=13)
    ax.text(lx + 0.33, ly - 0.16, L["CITIES"], fontsize=10.5, fontfamily=SANS, color=NAVY, va="center", zorder=13)

    # Uebersichtskarte (oben rechts)
    iax = fig.add_axes([0.70, 0.745, 0.28, 0.235])
    phi1 = 40.0
    P1 = proj_factory(phi1)
    k1 = math.cos(math.radians(phi1))
    iax.set_xlim(-9.9 * k1, 3.6 * k1)
    iax.set_ylim(35.4, 45.2)
    iax.set_aspect("equal")
    iax.set_xticks([]); iax.set_yticks([])
    for s in iax.spines.values():
        s.set_edgecolor(GOLD); s.set_linewidth(1.2)
    iax.set_facecolor(WARM)
    vbox = box(-11, 35, 5, 45)
    add_geom(iax, P1(C["Portugal"].intersection(vbox)), facecolor=LAND_OTHER, edgecolor=BORDER, lw=0.5)
    add_geom(iax, P1(C["France"].intersection(vbox)), facecolor=LAND_OTHER, edgecolor=BORDER, lw=0.5)
    add_geom(iax, P1(C["Morocco"].intersection(vbox)), facecolor=LAND_OTHER, edgecolor=BORDER, lw=0.5)
    add_geom(iax, P1(SPAIN.intersection(vbox)), facecolor=LAND_ES, edgecolor=BORDER, lw=0.5)
    add_geom(iax, P1(ANDALUSIA), facecolor=TERRA, edgecolor=NAVY, lw=0.6)
    # Ausschnittsrahmen der Hauptkarte
    rb = box(lon0, lat0, lon1, lat1)
    add_geom(iax, P1(rb), facecolor="none", edgecolor=NAVY, lw=1.0, linestyle="--")
    iax.text(0.5, 0.885, L["INSET"], transform=iax.transAxes, fontsize=9.5, fontfamily=SANS, fontweight="bold", color=NAVY, ha="center")

    out = os.path.join(OUT_ASSETS, "Karte_Andalucia_%s.png" % lang.upper())
    fig.savefig(out, dpi=dpi, facecolor=SEA)
    fig.savefig(os.path.join(OUT_IMG, "s02_map_%s.png" % lang), dpi=dpi, facecolor=SEA)
    plt.close(fig)
    return out


# ------------------------------------------------------------------ Mini-Karten Folie 3
FRONTIERS = {
    "1000": [(-10.5, 41.05), (-8.75, 41.05), (-7.8, 41.15), (-7.0, 41.1), (-6.6, 41.0), (-5.7, 40.9), (-4.9, 40.7), (-4.0, 40.85),
             (-3.4, 41.2), (-2.9, 41.35), (-2.4, 41.55), (-2.0, 41.75), (-1.75, 42.05), (-1.45, 42.3), (-0.95, 42.35), (-0.45, 42.3),
             (0.15, 42.2), (0.6, 42.0), (1.0, 41.75), (1.25, 41.45), (1.3, 41.15), (1.6, 40.9), (5.5, 40.9), (5.5, 34.5), (-10.5, 34.5)],
    "1150": [(-10.5, 38.55), (-8.95, 38.55), (-8.6, 38.85), (-8.2, 39.15), (-7.6, 39.3), (-7.0, 39.45), (-6.3, 39.55), (-5.6, 39.7),
             (-4.8, 39.75), (-4.0, 39.65), (-3.4, 39.75), (-2.8, 39.95), (-2.3, 40.25), (-1.9, 40.55), (-1.3, 40.55), (-0.7, 40.65),
             (0.0, 40.75), (0.4, 40.7), (0.75, 40.55), (5.5, 40.55), (5.5, 34.5), (-10.5, 34.5)],
    "1300": [(-5.75, 35.9), (-5.55, 36.06), (-5.55, 36.35), (-5.42, 36.6), (-5.22, 36.88), (-4.85, 37.12), (-4.45, 37.27), (-4.05, 37.42),
             (-3.75, 37.52), (-3.42, 37.62), (-3.0, 37.8), (-2.6, 37.92), (-2.2, 37.86), (-1.95, 37.62), (-1.72, 37.45), (-1.55, 37.32),
             (-1.2, 36.9), (-2.5, 36.2), (-4.5, 35.95)],
}


def mini_map(key, w_in=2.2, h_in=1.75, dpi=300):
    phi0 = 40.0
    P = proj_factory(phi0)
    k = math.cos(math.radians(phi0))
    lon0, lon1 = -9.75, 4.45
    lat_c = 39.85
    half_h = (lon1 - lon0) * k * h_in / w_in / 2
    fig = plt.figure(figsize=(w_in, h_in), dpi=dpi)
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_xlim(lon0 * k, lon1 * k)
    ax.set_ylim(lat_c - half_h, lat_c + half_h)
    ax.set_aspect("equal")
    ax.axis("off")
    vbox = box(-12, 33, 7, 46)
    for name in ("France", "Morocco", "Algeria"):
        add_geom(ax, P(C[name].intersection(vbox)), facecolor="#EFE7D8", edgecolor="none", zorder=1)
    add_geom(ax, P(IBERIA.intersection(vbox)), facecolor="#E3D4B8", edgecolor="#B9A684", lw=0.4, zorder=2)
    andalus = IBERIA.intersection(Polygon(FRONTIERS[key]))
    add_geom(ax, P(andalus), facecolor=TERRA, edgecolor="none", zorder=3)
    add_geom(ax, P(ANDALUSIA), facecolor="none", edgecolor=NAVY, lw=0.9, linestyle=(0, (2.2, 1.4)), zorder=4)
    out = os.path.join(OUT_IMG, "s03_map_%s.png" % key)
    fig.savefig(out, dpi=dpi, transparent=True)
    fig.savefig(os.path.join(OUT_ASSETS, "Mapa_al-Andalus_%s.png" % key), dpi=dpi, transparent=True)
    plt.close(fig)
    return out


if __name__ == "__main__":
    for lang in ("es", "de"):
        print(map_slide2(lang))
    for key in ("1000", "1150", "1300"):
        print(mini_map(key))
