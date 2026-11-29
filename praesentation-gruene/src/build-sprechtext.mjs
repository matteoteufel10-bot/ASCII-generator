// Erzeugt aus inhalt/sprechtext-8min.mjs:
//  1) Sprechtext-8-Minuten.md                 (zum Lesen/Üben)
//  2) src/marp/karteikarten-8min.md           (Marp-Quelle der A6-Karteikarten)
//  3) <ausgabe>/notizen-8min.json             (Notizen je Folie, für die PowerPoint)
// Aufruf: node src/build-sprechtext.mjs [ordner-für-json]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { karten, titelDeck } from './inhalt/sprechtext-8min.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const jsonDir = process.argv[2] || here;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const regie = (s) => esc(s).replace(/\[([^\]]+)\]/g, '<span class="regie">[$1]</span>');
const words = (s) => s.replace(/\[[^\]]+\]/g, '').split(/\s+/).filter(Boolean).length;
const folienLabel = (k) => { const n = k.folien.map((f) => f.nr); return n.length > 1 ? `${n[0]}–${n[n.length - 1]}` : `${n[0]}`; };
const kartenText = (k) => k.folien.map((f) => f.text).join(' ');

const total = karten.reduce((a, k) => a + words(kartenText(k)), 0);
const min = (wpm) => (total / wpm).toFixed(1).replace('.', ',');

// ---------- 1) Markdown ----------
let md = `# ${titelDeck}\n\nGemeinschaftskunde 9 · Referat am 01.12.2026 · passend zur verbesserten Präsentation (19 Folien)\n\n`;
md += `> **Länge:** ${total} Wörter ≈ **${min(125)} Minuten** bei ruhigem Sprechtempo (125 Wörter/Min.) bzw. ${min(140)} Minuten bei etwas schnellerem Tempo.\n>\n`;
md += `> **So übt ihr:** Text 3–4 × laut lesen und dabei die Zeit stoppen. Beim Vortrag nur noch auf die **Stichworte** schauen (Arbeitsblatt: „frei sprechen mit Stichworten“). *[Kursives in eckigen Klammern]* ist eine Regieanweisung und wird nicht vorgelesen.\n>\n`;
md += `> **Zu lang?** Bei den Skandalen den „Veggie Day“ weglassen und beim Zeitstrahl nur 1983, 1998, 2011 und 2026 nennen. **Zu kurz?** Auf Folie 4 den Wahlspruch von 1990 ergänzen: „Alle reden von Deutschland. Wir reden vom Wetter.“\n\n`;
md += `| Karte | Folie | Thema | Zeit |\n|---|---|---|---|\n`;
for (const k of karten) md += `| ${k.nr} | ${folienLabel(k)} | ${k.titel} | ${k.zeit} |\n`;
md += `\n`;
for (const k of karten) {
  md += `---\n\n## Karte ${k.nr}: ${k.titel}\n\n*Folie ${folienLabel(k)} · ca. ${k.zeit} Min.*\n\n**Stichworte:** ${k.stichworte.join(' · ')}\n\n`;
  for (const f of k.folien) md += `**[Folie ${f.nr}]** ${f.text.replace(/\[([^\]]+)\]/g, '*[$1]*')}\n\n`;
}
fs.writeFileSync(path.join(root, 'Sprechtext-8-Minuten.md'), md);

// ---------- 2) Marp-Karteikarten ----------
let mk = `---\nmarp: true\ntheme: karte-a6\npaginate: false\n---\n`;
karten.forEach((k, i) => {
  if (i > 0) mk += '\n---\n';
  const body = k.folien.map((f) => `<span class="fl">F${f.nr}</span> ${regie(f.text)}`).join(' ');
  mk += `
<div class="top"><span class="nr">${k.nr}<small>/${karten.length}</small></span><span class="titel">${esc(k.titel)}</span><span class="meta">Folie ${folienLabel(k)} · ⏱ ${k.zeit}</span></div>
<ul class="sw">${k.stichworte.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
<p class="txt">${body}</p>
`;
});
fs.writeFileSync(path.join(here, 'marp/karteikarten-8min.md'), mk);

// ---------- 3) Notizen je Folie ----------
const notes = {};
for (const k of karten) for (const f of k.folien) notes[f.nr] = `Karte ${k.nr} · ${k.titel} · ca. ${k.zeit} min\nStichworte: ${k.stichworte.join(' · ')}\n\n${f.text}`;
fs.writeFileSync(path.join(jsonDir, 'notizen-8min.json'), JSON.stringify(notes, null, 2));

console.log(`Wörter: ${total} → ${min(125)} min (125 wpm) / ${min(140)} min (140 wpm)`);
karten.forEach((k) => console.log(`  K${k.nr} ${k.titel}: ${words(kartenText(k))} Wörter`));
