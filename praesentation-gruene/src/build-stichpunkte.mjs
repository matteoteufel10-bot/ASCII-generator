// Erzeugt aus inhalt/stichpunkte.mjs:
//  1) Sprechtext-Stichpunkte.md          (zum Lesen/Üben)
//  2) src/marp/karteikarten-stichpunkte.md (Marp-Quelle für A6-Karteikarten)
//  3) <ordner>/notizen-stichpunkte.json   (Notizen je Folie für die PowerPoint)
// Aufruf: node src/build-stichpunkte.mjs [ordner-für-json]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { karten, titelDoc } from './inhalt/stichpunkte.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const jsonDir = process.argv[2] || here;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const html = (s) => esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]/g, '<span class="regie">[$1]</span>');
const mdRegie = (s) => s.replace(/\[([^\]]+)\]/g, '*[$1]*');
const plain = (s) => s.replace(/\*\*/g, '');
const label = (k) => { const n = [...new Set(k.folien.map((f) => f.nr))]; return n.length > 1 ? `${n[0]}–${n[n.length - 1]}` : `${n[0]}`; };

// Zeitbudget: Zwischenzeiten (Ende jeder Karte) für den Hauptteil
const sec = (t) => { const [m, s] = t.split(':').map(Number); return m * 60 + s; };
const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
let acc = 0;
for (const k of karten) if (!k.optional) { acc += sec(k.zeit); k.bis = fmt(acc); }
const gesamt = fmt(acc);

// ---------- 1) Markdown ----------
let md = `# ${titelDoc}\n\nGemeinschaftskunde 9 · Referat am 01.12.2026 · passend zu „Präsentation Grüne.pptx“ (18 Folien)\n\n`;
md += `> **Dauer: genau ${gesamt} Minuten** (Summe der Karten 1–12). Die Spalte „Zwischenzeit“ zeigt, wo ihr nach jeder Karte sein solltet – beim Üben die Stoppuhr mitlaufen lassen.\n>\n`;
md += `> **So benutzt ihr die Stichpunkte:** Sie sind fast ganze Sätze – so wisst ihr genau, was ihr sagen wollt. Beim Vortrag trotzdem möglichst frei sprechen und nur auf die **fetten** Zahlen und Schlagworte schauen. *[Kursives in eckigen Klammern]* = Regieanweisung. Die Zeiten passen zu ruhigem Sprechtempo (ca. 1.020 Wörter in 8 Minuten).\n>\n`;
md += `> **✂ = kann weg**, wenn ihr beim Üben über der Zeitmarke liegt (zusammen ca. 20 Sekunden).\n>\n`;
md += `> **Optional:** Karte 13 (Skandale) ist eine Tausch-Karte – wenn ihr sie benutzt, lasst dafür alle ✂-Punkte weg, dann bleibt es bei ${gesamt}. Karte 14 ist für Rückfragen nach dem Vortrag.\n\n`;
md += `| Karte | Folie | Thema | Zeit | Zwischenzeit |\n|---|---|---|---|---|\n`;
for (const k of karten) md += `| ${k.nr} | ${label(k)} | ${k.titel}${k.optional ? ' *(optional)*' : ''} | ${k.zeit} | ${k.bis ? `**${k.bis}**` : '–'} |\n`;
md += `| | | **Gesamt** | **${gesamt}** | |\n\n`;
for (const k of karten) {
  md += `---\n\n## Karte ${k.nr}: ${k.titel}\n\n*Folie ${label(k)} · ${k.zeit !== '–' ? `ca. ${k.zeit} Min.` : 'nach dem Vortrag'}${k.bis ? ` · Zwischenzeit: **${k.bis}**` : ''}*\n\n`;
  for (const f of k.folien) {
    md += `**${f.zusatz ? 'Zusatz zu Folie' : 'Folie'} ${f.nr}**\n\n`;
    for (const p of f.punkte) {
      if (Array.isArray(p)) { md += `- ${mdRegie(p[0])}\n`; for (const s of p[1]) md += `  - ${mdRegie(s)}\n`; }
      else md += `- ${mdRegie(p)}\n`;
    }
    md += '\n';
  }
}
fs.writeFileSync(path.join(root, 'Sprechtext-Stichpunkte.md'), md);

// ---------- 2) Marp-Karteikarten ----------
let mk = `---\nmarp: true\ntheme: karte-a6\npaginate: false\n---\n`;
karten.forEach((k, i) => {
  if (i > 0) mk += '\n---\n';
  let body = '';
  for (const f of k.folien) {
    body += `<div class="fgrp"><span class="fl">${f.zusatz ? '+' : 'F'}${f.nr}</span><ul class="pts">`;
    for (const p of f.punkte) {
      if (Array.isArray(p)) body += `<li>${html(p[0])}<ul>${p[1].map((s) => `<li>${html(s)}</li>`).join('')}</ul></li>`;
      else body += `<li>${html(p)}</li>`;
    }
    body += '</ul></div>';
  }
  const kw = k.folien.flatMap((f) => f.punkte.flat(2)).map((x) => plain(x).split(/\s+/).length).reduce((a, b) => a + b, 0);
  if (kw > 95) mk += `\n<!-- _class: dense -->\n`;
  mk += `\n<div class="top${k.optional ? ' opt' : ''}"><span class="nr">${k.nr}<small>/${karten.length}</small></span><span class="titel">${esc(k.titel)}</span><span class="meta">Folie ${label(k)}${k.zeit !== '–' ? ` · ⏱ ${k.zeit}` : ''}${k.bis ? ` · <b>bis ${k.bis}</b>` : ''}</span></div>\n${body}\n`;
});
fs.writeFileSync(path.join(here, 'marp/karteikarten-stichpunkte.md'), mk);

// ---------- 3) Notizen je Folie (ohne optionale Zusatzkarten) ----------
const notes = {};
for (const k of karten) for (const f of k.folien) {
  if (f.zusatz) continue;
  const lines = [];
  for (const p of f.punkte) {
    if (Array.isArray(p)) { lines.push('• ' + plain(p[0])); for (const s of p[1]) lines.push('   – ' + plain(s)); }
    else lines.push('• ' + plain(p));
  }
  notes[f.nr] = `Karte ${k.nr} · ${k.titel} · ca. ${k.zeit} min · Zwischenzeit ${k.bis}\n` + lines.join('\n');
}
fs.writeFileSync(path.join(jsonDir, 'notizen-stichpunkte.json'), JSON.stringify(notes, null, 2));
const bulletWords = karten.filter((k) => !k.optional).flatMap((k) => k.folien.flatMap((f) => f.punkte.flat(2)))
  .map((s) => plain(s).replace(/\[[^\]]+\]/g, '').split(/\s+/).filter(Boolean).length).reduce((a, b) => a + b, 0);
console.log('Karten:', karten.length, '· Folien mit Notizen:', Object.keys(notes).length, '· Gesamtzeit:', gesamt, '· Stichpunkt-Wörter:', bulletWords);
