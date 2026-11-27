// Erzeugt die Praesentation in einer Sprache.
// Aufruf: SKILL_DIR=<pptx-skill> node build_pptx.js es|de <ausgabe.pptx>
const pptxgen = require("pptxgenjs");
const fs = require("fs");
const path = require("path");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const FA = require("react-icons/fa");
const { applyTheme } = require(path.join(process.env.SKILL_DIR, "scripts", "apply_theme.js"));

const LANG = process.argv[2] || "es";
const OUT = process.argv[3] || `deck_${LANG}.pptx`;
const D = JSON.parse(fs.readFileSync(path.join(__dirname, "content.json"), "utf8"));
const IMG = (f) => path.join(__dirname, "img", f);
const LTAG = LANG === "es" ? "es-ES" : "de-DE";
const SL = (id) => D.slides.find((s) => s.id === id)[LANG];
const SEC = (id) => D.slides.find((s) => s.id === id).section[LANG];

const THEME = {
  name: "Andalucia",
  headFontFace: "Georgia",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "142B3B", lt1: "FAF7F0", dk2: "3B5262", lt2: "E8DCC5",
    accent1: "B65A3C", accent2: "247B7B", accent3: "C5A059", accent4: "142B3B",
    accent5: "6E5E4A", accent6: "8FA9A3", hlink: "247B7B", folHlink: "B65A3C",
  },
};
const HEX = THEME.colors;
const HEAD = "+mj-lt"; // Georgia (Theme-Ueberschrift)
const W = 13.333, H = 7.5;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = LANG === "es" ? "Andalucía – Las huellas de al-Ándalus: ayer y hoy" : "Andalusien – Die Spuren der Mauren: damals und heute";
pres.subject = LANG === "es" ? "Presentación de Español, 10.º curso" : "Spanisch-Präsentation, Klasse 10";
pres.author = LANG === "es" ? "Presentación escolar" : "Schulpräsentation";
const C = pres.SchemeColor;

// ------------------------------------------------------------------ Icons
async function iconPng(Icon, hex, file) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Icon, { color: "#" + hex, size: 256 }));
  const buf = await sharp(Buffer.from(svg)).resize(256, 256).png().toBuffer();
  fs.writeFileSync(IMG(file), buf);
  return IMG(file);
}

// ------------------------------------------------------------------ Helfer
function T(slide, text, o) {
  slide.addText(text, Object.assign({ isTextBox: true, margin: 0, lang: LTAG, valign: "top", fit: "none" }, o));
}
function bullets(slide, items, o) {
  const size = o.fontSize || 17;
  const arr = items.map((t, i) => ({
    text: t,
    options: { bullet: { characterCode: "25CF", indent: 16 }, breakLine: i < items.length - 1, paraSpaceAfter: o.gap != null ? o.gap : 11 },
  }));
  const opts = Object.assign({ fontSize: size, color: C.text1, lineSpacingMultiple: 1.03 }, o);
  delete opts.gap;
  T(slide, arr, opts);
}
function pill(slide, x, y, w, h, fill, text, o = {}) {
  slide.addText(text, Object.assign({
    shape: pres.ShapeType.roundRect, rectRadius: h / 2, x, y, w, h, fill: { color: fill, transparency: o.transparency || 0 },
    color: o.color || C.background1, fontSize: o.fontSize || 11, bold: o.bold !== false, align: o.align || "center", valign: "middle",
    margin: [0, 6, 0, 6], lang: LTAG, charSpacing: o.charSpacing || 0, objectName: o.objectName,
  }, o.extra || {}));
}
function band(slide, x, y, w, h, line1, line2, o = {}) {
  slide.addShape(pres.ShapeType.rect, { x, y, w, h, fill: { color: C.text1, transparency: o.transparency != null ? o.transparency : 30 }, line: { type: "none" } });
  const runs = [{ text: line1, options: { bold: true, fontSize: o.size1 || 12, color: C.background1, breakLine: !!line2 } }];
  if (line2) runs.push({ text: line2, options: { fontSize: o.size2 || 9, color: C.background2 } });
  T(slide, runs, { x: x + 0.22, y: y + 0.06, w: w - 0.44, h: h - 0.1, valign: "middle" });
}
function credit(slide, text, x, y, w, o = {}) {
  T(slide, text, Object.assign({ x, y, w, h: 0.24, fontSize: 9, color: C.accent5 }, o));
}
function img(slide, file, x, y, w, h, alt) {
  slide.addImage({ path: IMG(file), x, y, w, h, altText: alt });
}
function notes(slide, id) {
  const s = SL(id);
  if (s.notes_pptx) slide.addNotes(s.notes_pptx);
  else if (s.notes) slide.addNotes(s.notes);
}

// ------------------------------------------------------------------ Layouts
function numberBadge(dark) {
  return [
    { text: { text: "", options: { shape: pres.ShapeType.roundRect, rectRadius: 0.16, x: 12.02, y: 6.96, w: 0.82, h: 0.32, fill: { color: dark ? C.text1 : C.background1, transparency: 12 }, line: { color: C.accent3, width: 0.75 } } } },
    { image: { x: 12.13, y: 7.05, w: 0.14, h: 0.14, path: IMG("star_gold.png") } },
  ];
}
const SN = (dark) => ({ x: 12.3, y: 6.96, w: 0.48, h: 0.32, fontFace: "Calibri", fontSize: 11, bold: true, color: dark ? C.accent3 : C.text1, valign: "middle", align: "left" });

function kickerPh(x, w, dark) {
  return { placeholder: { options: { name: "kicker", type: "body", x, y: 0.42, w, h: 0.32, fontSize: 12, bold: true, charSpacing: 4, color: dark ? C.accent3 : C.accent1, margin: 0, valign: "top", align: "left" }, text: "" } };
}
function titlePh(x, y, w, h, size, dark) {
  return { placeholder: { options: { name: "title", type: "title", x, y, w, h, fontSize: size, color: dark ? C.background1 : C.text1, margin: 0, valign: "top", align: "left", bold: false }, text: "" } };
}
pres.defineSlideMaster({ title: "TITULO_OSCURO", background: { color: C.text1 }, objects: [] });
pres.defineSlideMaster({ title: "CLARO_ANCHO", background: { color: C.background1 }, objects: [kickerPh(0.6, 9, false), titlePh(0.6, 0.74, 9.0, 0.85, 34, false), ...numberBadge(false)], slideNumber: SN(false) });
pres.defineSlideMaster({ title: "CLARO_IZQUIERDA", background: { color: C.background1 }, objects: [kickerPh(0.6, 4.2, false), titlePh(0.6, 0.74, 4.25, 1.25, 32, false), ...numberBadge(false)], slideNumber: SN(false) });
pres.defineSlideMaster({ title: "CLARO_DERECHA", background: { color: C.background1 }, objects: [kickerPh(8.45, 4.3, false), titlePh(8.45, 0.74, 4.3, 1.25, 32, false), ...numberBadge(false)], slideNumber: SN(false) });
pres.defineSlideMaster({ title: "CLARO_CENTRO", background: { color: C.background1 }, objects: [kickerPh(5.0, 4.2, false), titlePh(5.0, 0.74, 4.2, 1.25, 32, false), ...numberBadge(false)], slideNumber: SN(false) });
pres.defineSlideMaster({ title: "OSCURO_IZQUIERDA", background: { color: C.text1 }, objects: [], slideNumber: SN(true) });
pres.defineSlideMaster({ title: "OSCURO_ANCHO", background: { color: C.text1 }, objects: [kickerPh(0.6, 9, true), titlePh(0.6, 0.74, 12.1, 0.85, 34, true), ...numberBadge(true)], slideNumber: SN(true) });

let currentSection = null;
function newSlide(id, master) {
  const sec = SEC(id);
  if (sec !== currentSection) { pres.addSection({ title: sec }); currentSection = sec; }
  return pres.addSlide({ masterName: master, sectionTitle: sec });
}
function kickerTitle(slide, s) {
  slide.addText(s.kicker.toUpperCase(), { placeholder: "kicker", lang: LTAG });
  slide.addText(s.title, { placeholder: "title", lang: LTAG });
}
// Fuer Folien mit Vollbild: Kicker/Titel als Textfelder ueber dem Bild (Ebene ueber Bild + Verlauf)
function kickerTitleFree(slide, s, x, w, dark, size) {
  T(slide, s.kicker.toUpperCase(), { x, y: 0.42, w, h: 0.32, fontSize: 12, bold: true, charSpacing: 4, color: dark ? C.accent3 : C.accent1 });
  T(slide, s.title, { x, y: 0.74, w, h: 1.25, fontSize: size || 36, fontFace: HEAD, color: dark ? C.background1 : C.text1 });
}
// Auf Folien, deren Bilder die Layout-Ebene verdecken, Nummer + Badge direkt auf die Folie legen
function onSlideBadge(slide, dark) {
  slide.addText("", { shape: pres.ShapeType.roundRect, rectRadius: 0.16, x: 12.02, y: 6.96, w: 0.82, h: 0.32, fill: { color: dark ? C.text1 : C.background1, transparency: 12 }, line: { color: C.accent3, width: 0.75 } });
  slide.addImage({ path: IMG("star_gold.png"), x: 12.13, y: 7.05, w: 0.14, h: 0.14 });
  slide.slideNumber = SN(dark);
}

// ------------------------------------------------------------------ Folien
async function build() {
  const ic = {
    arq: await iconPng(FA.FaLandmark, HEX.lt1, "ic_arq.png"),
    len: await iconPng(FA.FaComments, HEX.lt1, "ic_len.png"),
    tur: await iconPng(FA.FaCameraRetro, HEX.lt1, "ic_tur.png"),
    ide: await iconPng(FA.FaUsers, HEX.lt1, "ic_ide.png"),
  };

  // ---------------- 1 Titel
  {
    const s = SL(1), sl = newSlide(1, "TITULO_OSCURO");
    img(sl, "s01_bg.jpg", 0, 0, W, H, LANG === "es" ? "La Alhambra de Granada al atardecer, con la Sierra Nevada nevada al fondo" : "Die Alhambra in Granada im Abendlicht, dahinter die verschneite Sierra Nevada");
    img(sl, "grad_title.png", 0, 0, W, H, "");
    T(sl, s.kicker.toUpperCase(), { x: 0.6, y: 4.2, w: 8, h: 0.3, fontSize: 12, bold: true, charSpacing: 4, color: C.accent3 });
    T(sl, s.title, { x: 0.6, y: 4.45, w: 9, h: 1.1, fontSize: 66, fontFace: HEAD, color: C.background1 });
    T(sl, s.subtitle, { x: 0.6, y: 5.52, w: 9.5, h: 0.5, fontSize: 25, fontFace: HEAD, italic: true, color: C.background2 });
    T(sl, s.question_label.toUpperCase(), { x: 0.6, y: 6.2, w: 4, h: 0.26, fontSize: 11, bold: true, charSpacing: 3, color: C.accent3 });
    T(sl, s.question, { x: 0.6, y: 6.46, w: 8.3, h: 0.66, fontSize: 17, color: C.background1 });
    T(sl, s.presenter, { x: 9.0, y: 6.55, w: 3.73, h: 0.3, fontSize: 13, color: C.background2, align: "right" });
    T(sl, s.credit, { x: 7.7, y: 6.92, w: 5.03, h: 0.24, fontSize: 9, color: C.background2, align: "right", transparency: 25 });
    notes(sl, 1);
  }

  // ---------------- 2 Karte
  {
    const s = SL(2), sl = newSlide(2, "CLARO_IZQUIERDA");
    img(sl, `s02_map_${LANG}.png`, 5.0, 0, 8.333, 7.5, LANG === "es" ? "Mapa de Andalucía con sus ocho provincias, las ciudades de Sevilla, Córdoba, Granada y Málaga y el estrecho de Gibraltar" : "Karte Andalusiens mit acht Provinzen, den Städten Sevilla, Córdoba, Granada und Málaga und der Straße von Gibraltar");
    kickerTitle(sl, s);
    bullets(sl, s.bullets, { x: 0.6, y: 2.2, w: 4.05, h: 3.1, fontSize: 17, gap: 12 });
    sl.addText("", { shape: pres.ShapeType.roundRect, rectRadius: 0.12, x: 0.6, y: 5.45, w: 4.05, h: 1.0, fill: { color: C.background2 }, line: { type: "none" } });
    img(sl, "rub_gold.png", 0.78, 5.6, 0.7, 0.7, "");
    T(sl, s.takeaway, { x: 1.65, y: 5.45, w: 2.9, h: 1.0, fontSize: 19, fontFace: HEAD, italic: true, color: C.accent1, valign: "middle" });
    credit(sl, s.credit, 0.6, 6.62, 4.1, { h: 0.42 });
    onSlideBadge(sl, false);
    notes(sl, 2);
  }

  // ---------------- 3 Zeitstrahl + Karten
  {
    const s = SL(3), sl = newSlide(3, "CLARO_ANCHO");
    img(sl, "pattern_corner_light.png", 9.33, 0, 4.0, 2.84, "");
    kickerTitle(sl, s);
    sl.addShape(pres.ShapeType.line, { x: 0.9, y: 2.55, w: 11.53, h: 0, line: { color: C.accent3, width: 1.5 } });
    const xs = [1.6, 3.626, 5.652, 7.678, 9.704, 11.73];
    s.timeline.forEach(([yr, lab], i) => {
      const cx = xs[i];
      img(sl, "star_gold.png", cx - 0.15, 2.4, 0.3, 0.3, "");
      T(sl, yr, { x: cx - 1.0, y: 1.72, w: 2.0, h: 0.6, fontSize: 27, fontFace: HEAD, color: i === 5 ? C.text1 : C.accent1, align: "center", bold: true });
      T(sl, lab, { x: cx - 0.97, y: 2.84, w: 1.94, h: 0.8, fontSize: 13.5, color: C.text1, align: "center" });
    });
    sl.addText("", { shape: pres.ShapeType.roundRect, rectRadius: 0.12, x: 0.6, y: 3.95, w: 5.25, h: 2.85, fill: { color: C.background2 }, line: { type: "none" } });
    T(sl, s.def_title, { x: 0.88, y: 4.12, w: 4.8, h: 0.5, fontSize: 23, fontFace: HEAD, color: C.text1 });
    T(sl, s.def_text, { x: 0.88, y: 4.68, w: 4.75, h: 1.15, fontSize: 15, color: C.text1 });
    T(sl, s.people, { x: 0.88, y: 5.85, w: 4.75, h: 0.85, fontSize: 13.5, italic: true, color: C.accent5 });
    const mx = [6.15, 8.37, 10.59];
    ["1000", "1150", "1300"].forEach((k, i) => {
      img(sl, `s03_map_${k}.png`, mx[i], 3.95, 2.12, 1.686, (LANG === "es" ? "Mapa esquemático de al-Ándalus " : "Schematische Karte von al-Andalus ") + s.maps[i]);
      T(sl, s.maps[i], { x: mx[i], y: 5.68, w: 2.12, h: 0.3, fontSize: 13, bold: true, color: C.text1, align: "center" });
    });
    sl.addShape(pres.ShapeType.rect, { x: 6.2, y: 6.17, w: 0.22, h: 0.16, fill: { color: C.accent1 }, line: { type: "none" } });
    T(sl, s.legend[0], { x: 6.5, y: 6.1, w: 1.6, h: 0.3, fontSize: 12, color: C.text1, valign: "middle" });
    sl.addShape(pres.ShapeType.line, { x: 8.15, y: 6.25, w: 0.38, h: 0, line: { color: C.text1, width: 1.25, dashType: "dash" } });
    T(sl, s.legend[1], { x: 8.62, y: 6.1, w: 2.4, h: 0.3, fontSize: 12, color: C.text1, valign: "middle" });
    T(sl, s.map_note, { x: 6.2, y: 6.45, w: 6.5, h: 0.28, fontSize: 10, italic: true, color: C.accent5 });
    notes(sl, 3);
  }

  // ---------------- 4 Leben in al-Andalus
  {
    const s = SL(4), sl = newSlide(4, "CLARO_DERECHA");
    img(sl, "s04_ai.jpg", 0, 0, 7.9, 7.5, s.ai_label);
    pill(sl, 0.35, 6.74, 7.2, 0.42, C.text1, s.ai_label, { transparency: 20, fontSize: 11, bold: false });
    kickerTitle(sl, s);
    bullets(sl, s.bullets, { x: 8.45, y: 2.15, w: 4.3, h: 3.0, fontSize: 16.5, gap: 10 });
    sl.addText("", { shape: pres.ShapeType.roundRect, rectRadius: 0.12, x: 8.45, y: 5.3, w: 4.3, h: 1.48, fill: { color: C.accent1, transparency: 86 }, line: { type: "none" } });
    T(sl, s.nuance_title, { x: 8.68, y: 5.42, w: 3.9, h: 0.32, fontSize: 15, bold: true, color: C.accent1 });
    T(sl, s.nuance, { x: 8.68, y: 5.76, w: 3.92, h: 0.95, fontSize: 13.5, color: C.text1 });
    notes(sl, 4);
  }

  // ---------------- 5 Cordoba
  {
    const s = SL(5), sl = newSlide(5, "CLARO_IZQUIERDA");
    img(sl, "s05_main.jpg", 6.0, 0, 7.333, 7.5, s.cap_main);
    band(sl, 6.0, 6.74, 7.333, 0.76, s.cap_main, s.credit_main, { size1: 12.5 });
    kickerTitle(sl, s);
    bullets(sl, s.bullets, { x: 0.6, y: 2.15, w: 5.15, h: 2.5, fontSize: 17.5, gap: 12 });
    img(sl, "s05_arch.png", 0.6, 4.72, 1.85, 2.3, s.cap_small);
    T(sl, s.cap_small, { x: 2.7, y: 5.62, w: 3.0, h: 0.66, fontSize: 14.5, italic: true, fontFace: HEAD, color: C.text1 });
    credit(sl, s.credit_small, 2.7, 6.36, 3.0);
    onSlideBadge(sl, false);
    notes(sl, 5);
  }

  // ---------------- 6 Alhambra
  {
    const s = SL(6), sl = newSlide(6, "OSCURO_IZQUIERDA");
    img(sl, "s06_bg.jpg", 0, 0, W, H, s.cap_main);
    img(sl, "grad_lr_s06.png", 0, 0, W, H, "");
    kickerTitleFree(sl, s, 0.6, 6.2, true, 40);
    bullets(sl, s.bullets, { x: 0.6, y: 2.2, w: 5.4, h: 3.4, fontSize: 17.5, gap: 12, color: C.background1 });
    T(sl, s.cap_main, { x: 0.6, y: 6.32, w: 5.4, h: 0.3, fontSize: 12.5, bold: true, color: C.accent3 });
    T(sl, s.credit_main + " · " + s.credit_small, { x: 0.6, y: 6.62, w: 6.5, h: 0.4, fontSize: 9, color: C.background2 });
    img(sl, "s06_arch.png", 10.25, 3.45, 2.25, 2.95, s.cap_small);
    pill(sl, 9.55, 6.5, 3.65, 0.36, C.text1, s.cap_small, { transparency: 15, fontSize: 11, bold: false });
    onSlideBadge(sl, true);
    notes(sl, 6);
  }

  // ---------------- 7 Sevilla
  {
    const s = SL(7), sl = newSlide(7, "CLARO_CENTRO");
    img(sl, "s07_giralda.jpg", 0, 0, 4.55, 7.5, s.cap_main);
    band(sl, 0, 6.62, 4.55, 0.88, s.cap_main, s.credit_main, { size1: 11.5 });
    kickerTitle(sl, s);
    bullets(sl, s.bullets, { x: 5.0, y: 2.2, w: 4.2, h: 4.0, fontSize: 17.5, gap: 16 });
    img(sl, "s07_arch.png", 9.55, 0.9, 3.3, 4.75, s.cap_small);
    T(sl, s.cap_small, { x: 9.35, y: 5.78, w: 3.7, h: 0.6, fontSize: 13.5, italic: true, fontFace: HEAD, color: C.text1, align: "center" });
    credit(sl, s.credit_small, 9.35, 6.42, 3.7, { align: "center" });
    notes(sl, 7);
  }

  // ---------------- 8 Malaga
  {
    const s = SL(8), sl = newSlide(8, "CLARO_ANCHO");
    img(sl, "s08_ayer.jpg", 0.6, 1.7, 5.95, 3.55, s.ai_label + ": " + s.cap_ayer);
    img(sl, "s08_hoy.jpg", 6.78, 1.7, 5.95, 3.55, s.cap_hoy);
    pill(sl, 0.78, 1.87, 2.1, 0.38, C.accent1, s.label_ayer, { fontSize: 12, charSpacing: 2 });
    pill(sl, 6.96, 1.87, 1.05, 0.38, C.accent2, s.label_hoy, { fontSize: 12, charSpacing: 2 });
    band(sl, 0.6, 4.67, 5.95, 0.58, s.cap_ayer, s.ai_label, { size1: 11.5, size2: 9.5 });
    band(sl, 6.78, 4.67, 5.95, 0.58, s.cap_hoy, s.credit_hoy, { size1: 11.5 });
    kickerTitle(sl, s);
    bullets(sl, s.bullets.slice(0, 2), { x: 0.6, y: 5.45, w: 5.95, h: 1.4, fontSize: 15, gap: 8 });
    bullets(sl, s.bullets.slice(2), { x: 6.78, y: 5.45, w: 5.2, h: 1.4, fontSize: 15, gap: 8 });
    notes(sl, 8);
  }

  // ---------------- 9 Wasser
  {
    const s = SL(9), sl = newSlide(9, "CLARO_ANCHO");
    kickerTitle(sl, s);
    const ix = 0.6, iy = 1.6, iw = 8.0, ih = 4.5;
    img(sl, "s09_info.jpg", ix, iy, iw, ih, s.ai_label);
    const marks = [[0.07, 0.88], [0.12, 0.13], [0.33, 0.33], [0.52, 0.42], [0.645, 0.42], [0.76, 0.66]];
    const circle = (cx, cy, n, d, objectName) => {
      sl.addText(String(n), { shape: pres.ShapeType.ellipse, x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: { color: C.text1 }, line: { color: C.accent3, width: 1.5 }, color: C.background1, fontSize: d > 0.33 ? 14 : 12, bold: true, align: "center", valign: "middle", margin: 0, objectName });
    };
    marks.forEach(([rx, ry], i) => circle(ix + rx * iw, iy + ry * ih, i + 1, 0.38));
    pill(sl, ix + iw - 4.55, iy + 0.14, 4.4, 0.34, C.text1, s.ai_label, { transparency: 20, fontSize: 10, bold: false });
    s.legend.forEach((t, i) => {
      const y = 1.66 + i * 0.5;
      circle(9.13, y + 0.17, i + 1, 0.32);
      T(sl, t, { x: 9.42, y, w: 3.35, h: 0.45, fontSize: 13.5, color: C.text1, valign: "middle" });
    });
    pill(sl, 8.95, 4.78, 1.0, 0.32, C.accent2, s.today_label, { fontSize: 11, charSpacing: 2 });
    img(sl, "s09_noria.jpg", 8.95, 5.18, 1.8, 1.15, s.cap_1);
    img(sl, "s09_acequia.jpg", 10.93, 5.18, 1.8, 1.15, s.cap_2);
    T(sl, [{ text: s.cap_1, options: { breakLine: true } }, { text: s.credit_1, options: { fontSize: 8.5, color: C.accent5 } }], { x: 8.95, y: 6.37, w: 1.85, h: 0.6, fontSize: 9.5, color: C.text1 });
    T(sl, [{ text: s.cap_2, options: { breakLine: true } }, { text: s.credit_2, options: { fontSize: 8.5, color: C.accent5 } }], { x: 10.93, y: 6.37, w: 1.85, h: 0.6, fontSize: 9.5, color: C.text1 });
    T(sl, [{ text: s.note, options: { italic: true, breakLine: true, color: C.accent5 } }, { text: s.crops, options: { bold: true, color: C.text1 } }], { x: 0.6, y: 6.22, w: 8.0, h: 0.75, fontSize: 13, paraSpaceAfter: 3 });
    notes(sl, 9);
  }

  // ---------------- 10 Woerter (interaktiv)
  {
    const s = SL(10), sl = newSlide(10, "OSCURO_ANCHO");
    img(sl, "pattern_full_dark.png", 0, 0, W, H, "");
    kickerTitle(sl, s);
    T(sl, s.question, { x: 0.6, y: 1.62, w: 12.1, h: 0.45, fontSize: 19, fontFace: HEAD, italic: true, color: C.background2 });
    const cw = 2.85, ch = 1.95, gx = (12.13 - 4 * cw) / 3, y0 = 2.25, gy = 0.12;
    s.cards.forEach(([word, translit, arabic, kind], i) => {
      const col = i % 4, row = Math.floor(i / 4);
      const x = 0.6 + col * (cw + gx), y = y0 + row * (ch + gy);
      sl.addText("", { shape: pres.ShapeType.roundRect, rectRadius: 0.12, x, y, w: cw, h: ch, fill: { color: C.background1 }, line: { color: C.accent3, width: 1 }, shadow: { type: "outer", color: "0A1720", opacity: 0.35, blur: 6, offset: 2, angle: 90 } });
      T(sl, word, { x: x + 0.1, y: y + 0.16, w: cw - 0.2, h: 0.62, fontSize: 30, fontFace: HEAD, color: C.text1, align: "center", valign: "middle" });
      const isAr = kind === "ar";
      pill(sl, x + cw / 2 - 0.62, y + 0.86, 1.24, 0.28, isAr ? C.accent2 : C.accent1, isAr ? s.badge_ar : s.badge_lat, { fontSize: 10, charSpacing: 2, objectName: `reveal_badge_${i}` });
      const pre = isAr ? s.origin_prefix_ar : s.origin_prefix_lat;
      T(sl, [{ text: pre + " ", options: { color: C.accent5 } }, { text: translit, options: { italic: true, bold: true, color: C.text1 } }],
        { x: x + 0.1, y: y + 1.18, w: cw - 0.2, h: 0.44, fontSize: 11, align: "center", objectName: `reveal_origin_${i}` });
      if (arabic) T(sl, arabic, { x: x + 0.1, y: y + 1.6, w: cw - 0.2, h: 0.3, fontSize: 15, fontFace: "Arial", color: C.accent5, align: "center", objectName: `reveal_arabic_${i}` });
    });
    pill(sl, 0.6, 6.42, 12.13, 0.42, C.accent3, s.solution, { color: C.text1, fontSize: 15, objectName: "reveal_solution" });
    T(sl, s.source, { x: 0.6, y: 6.96, w: 9.5, h: 0.24, fontSize: 9, color: C.background2, transparency: 25 });
    onSlideBadge(sl, true);
    notes(sl, 10);
  }

  // ---------------- 11 Wissenschaft
  {
    const s = SL(11), sl = newSlide(11, "CLARO_IZQUIERDA");
    kickerTitle(sl, s);
    bullets(sl, s.bullets, { x: 0.6, y: 2.15, w: 5.3, h: 2.95, fontSize: 16.5, gap: 10 });
    sl.addText("", { shape: pres.ShapeType.roundRect, rectRadius: 0.12, x: 0.6, y: 5.3, w: 5.3, h: 1.05, fill: { color: C.accent2, transparency: 86 }, line: { type: "none" } });
    img(sl, "star_turq.png", 0.82, 5.62, 0.36, 0.36, "");
    T(sl, s.nuance, { x: 1.35, y: 5.3, w: 4.42, h: 1.05, fontSize: 14, color: C.text1, valign: "middle" });
    const files = ["s11_averroes.png", "s11_astrolabio.png", "s11_maimonides.png"];
    const ax = [6.35, 8.5, 10.65];
    s.people.forEach(([name, dates, role], i) => {
      img(sl, files[i], ax[i], 0.72, 1.95, 3.35, name + ", " + dates);
      T(sl, name, { x: ax[i] - 0.1, y: 4.2, w: 2.15, h: 0.38, fontSize: 18, fontFace: HEAD, color: C.text1, align: "center" });
      T(sl, dates, { x: ax[i] - 0.1, y: 4.58, w: 2.15, h: 0.3, fontSize: 13.5, bold: true, color: C.accent1, align: "center" });
      T(sl, role, { x: ax[i] - 0.1, y: 4.9, w: 2.15, h: 0.55, fontSize: 12.5, color: C.accent5, align: "center" });
    });
    credit(sl, s.credits, 6.35, 6.5, 5.5, { h: 0.4 });
    notes(sl, 11);
  }

  // ---------------- 12 Gestern / Heute
  {
    const s = SL(12), sl = newSlide(12, "CLARO_ANCHO");
    img(sl, "s12_naranjos.jpg", 9.73, 0, 3.6, 7.5, s.cap);
    band(sl, 9.73, 6.55, 3.6, 0.95, s.cap, s.credit, { size1: 11 });
    kickerTitle(sl, s);
    pill(sl, 2.65, 1.72, 1.25, 0.34, C.text1, s.col_ayer, { fontSize: 11.5, charSpacing: 3 });
    pill(sl, 6.15, 1.72, 1.25, 0.34, C.accent1, s.col_hoy, { fontSize: 11.5, charSpacing: 3 });
    const icons = [ic.arq, ic.len, ic.tur, ic.ide];
    s.rows.forEach(([theme, ayer, hoy], i) => {
      const y = 2.2 + i * 0.98, h = 0.88;
      sl.addShape(pres.ShapeType.ellipse, { x: 0.6, y: y + h / 2 - 0.22, w: 0.44, h: 0.44, fill: { color: C.accent2 }, line: { type: "none" } });
      sl.addImage({ path: icons[i], x: 0.71, y: y + h / 2 - 0.11, w: 0.22, h: 0.22 });
      T(sl, theme, { x: 1.14, y, w: 1.42, h, fontSize: 13, bold: true, color: C.text1, valign: "middle" });
      sl.addText("", { shape: pres.ShapeType.roundRect, rectRadius: 0.1, x: 2.65, y, w: 3.15, h, fill: { color: C.text1 }, line: { type: "none" } });
      T(sl, ayer, { x: 2.8, y, w: 2.88, h, fontSize: 12.5, color: C.background1, valign: "middle" });
      T(sl, "→", { x: 5.83, y: y + h / 2 - 0.2, w: 0.3, h: 0.4, fontSize: 20, bold: true, color: C.accent3, align: "center", valign: "middle" });
      sl.addText("", { shape: pres.ShapeType.roundRect, rectRadius: 0.1, x: 6.15, y, w: 3.28, h, fill: { color: C.background2 }, line: { type: "none" } });
      T(sl, hoy, { x: 6.3, y, w: 3.02, h, fontSize: 12.5, color: C.text1, valign: "middle" });
    });
    const [mythHead, ...mythRest] = s.myth.split(/(?<=\.|»|“)\s/);
    sl.addText("", { shape: pres.ShapeType.roundRect, rectRadius: 0.1, x: 0.6, y: 6.2, w: 8.83, h: 0.66, fill: { color: C.accent1, transparency: 86 }, line: { type: "none" } });
    T(sl, [{ text: mythHead + " ", options: { bold: true, color: C.accent1 } }, { text: mythRest.join(" "), options: { color: C.text1 } }], { x: 0.8, y: 6.2, w: 8.5, h: 0.66, fontSize: 12.5, valign: "middle" });
    onSlideBadge(sl, false);
    notes(sl, 12);
  }

  // ---------------- 13 Fazit
  {
    const s = SL(13), sl = newSlide(13, "OSCURO_IZQUIERDA");
    img(sl, "s13_bg.jpg", 0, 0, W, H, s.ai_label);
    img(sl, "grad_lr_s13.png", 0, 0, W, H, "");
    kickerTitleFree(sl, s, 0.6, 6.6, true, 34);
    T(sl, s.answer, { x: 0.6, y: 1.72, w: 6.4, h: 1.0, fontSize: 20, fontFace: HEAD, italic: true, color: C.background2 });
    bullets(sl, s.bullets, { x: 0.6, y: 2.85, w: 6.2, h: 2.2, fontSize: 17, gap: 9, color: C.background1 });
    sl.addText("", { shape: pres.ShapeType.roundRect, rectRadius: 0.14, x: 0.6, y: 5.2, w: 6.7, h: 1.3, fill: { color: C.text1, transparency: 25 }, line: { color: C.accent3, width: 1.25 } });
    T(sl, s.final_question, { x: 0.85, y: 5.2, w: 6.25, h: 1.3, fontSize: 22, fontFace: HEAD, italic: true, color: C.accent3, valign: "middle" });
    T(sl, s.ai_label, { x: 0.6, y: 6.85, w: 5, h: 0.25, fontSize: 9, color: C.background2, transparency: 30 });
    onSlideBadge(sl, true);
    notes(sl, 13);
  }

  // ---------------- 14 Quellen
  {
    const s = SL(14), sl = newSlide(14, "CLARO_ANCHO");
    img(sl, "pattern_corner_light.png", 9.33, 0, 4.0, 2.84, "");
    sl.addText(LANG === "es" ? "ANEXO" : "ANHANG", { placeholder: "kicker", lang: LTAG });
    sl.addText(s.title, { placeholder: "title", lang: LTAG });
    const info = D.sources.info;
    const entry = (e) => [
      { text: e.inst + " – ", options: { bold: true } },
      { text: e.title + ". ", options: {} },
      { text: e.url, options: { color: C.accent2 } },
      { text: "  [" + (LANG === "es" ? "diap. " : "Folie ") + e.slides + "]", options: { color: C.accent5, breakLine: true } },
    ];
    const half = Math.ceil(info.length / 2);
    const colRuns = (list) => list.flatMap(entry);
    T(sl, s.h_info, { x: 0.6, y: 1.62, w: 4.2, h: 0.3, fontSize: 13, bold: true, color: C.accent1 });
    T(sl, colRuns(info.slice(0, half)), { x: 0.6, y: 1.95, w: 4.15, h: 4.9, fontSize: 8.5, color: C.text1, paraSpaceAfter: 3.5 });
    T(sl, colRuns(info.slice(half)), { x: 4.95, y: 1.95, w: 4.15, h: 4.9, fontSize: 8.5, color: C.text1, paraSpaceAfter: 3.5 });
    // Fotos
    const pm = D.photos_meta;
    const photoRuns = D.sources.photos.map((p, i) => {
      const m = pm[p.key] || {};
      const author = p.key === "S11_AST_astrolabio" ? "Luis García (Zaqarbal)" : m.artist;
      return { text: `${LANG === "es" ? "D" : "F"}${p.slides}: ${p.subject[LANG]} – ${author}, ${m.license}`, options: { breakLine: true } };
    });
    T(sl, s.h_photos, { x: 9.3, y: 1.62, w: 3.45, h: 0.3, fontSize: 13, bold: true, color: C.accent1 });
    T(sl, photoRuns, { x: 9.3, y: 1.95, w: 3.45, h: 3.6, fontSize: 8.5, color: C.text1, paraSpaceAfter: 2 });
    T(sl, s.h_ai, { x: 9.3, y: 5.6, w: 3.45, h: 0.3, fontSize: 13, bold: true, color: C.accent1 });
    T(sl, s.ai_text, { x: 9.3, y: 5.92, w: 3.45, h: 0.95, fontSize: 8.5, color: C.text1 });
    T(sl, s.footer, { x: 0.6, y: 6.98, w: 9.0, h: 0.24, fontSize: 9.5, italic: true, color: C.accent5 });
    notes(sl, 14);
  }

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("written", OUT);
}

build().catch((e) => { console.error(e); process.exit(1); });
