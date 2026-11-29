// Erzeugt aus inhalt/karteikarten.mjs:
//  1) src/marp/karteikarten.md  (Marp-Quelle für die druckbaren A6-Karteikarten)
//  2) Karteikarten-Fliesstext.md (zum Lesen/Üben am Handy oder PC)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { karten } from './inhalt/karteikarten.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const regie = (s) => esc(s).replace(/\[([^\]]+)\]/g, '<span class="regie">[$1]</span>');
const words = (s) => s.replace(/\[[^\]]+\]/g, '').split(/\s+/).filter(Boolean).length;

// ---------- 1) Marp-Karteikarten ----------
let md = `---\nmarp: true\ntheme: karte-a6\npaginate: false\n---\n`;
karten.forEach((k, i) => {
  if (i > 0) md += '\n---\n';
  md += `
<div class="top"><span class="nr">${k.nr}<small>/${karten.length}</small></span><span class="titel">${esc(k.titel)}</span><span class="meta">Folie ${k.folien} · ⏱ ${k.zeit}</span></div>
<ul class="sw">${k.stichworte.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
<p class="txt">${regie(k.text)}</p>
`;
});
fs.writeFileSync(path.join(here, 'marp/karteikarten.md'), md);

// ---------- 2) Fließtext als Markdown ----------
const total = karten.reduce((a, k) => a + words(k.text), 0);
let out = `# Karteikarten – Fließtext\n\n**Referat: Bündnis 90/Die Grünen** · Gemeinschaftskunde 9A · 01.12.2026\n\n`;
out += `> Sprechtext zum Üben: ca. ${total} Wörter ≈ ${Math.round(total / 125)} Minuten reine Sprechzeit (bei ca. 125 Wörtern pro Minute) + ca. 2 Minuten für Wortwolke, Quiz und Abschlussfrage = **ca. ${Math.round(total / 125) + 2} Minuten** (Vorgabe: 10–15 Minuten).\n>\n`;
out += `> Tipp: Laut Arbeitsblatt sollt ihr **frei mit Stichworten** sprechen. Lest den Fließtext zum Üben ein paar Mal laut – beim Vortrag schaut ihr dann nur noch auf die **Stichworte** oben auf jeder Karte. *[Kursives in eckigen Klammern]* ist eine Regieanweisung und wird nicht vorgelesen.\n\n`;
for (const k of karten) {
  out += `---\n\n## Karte ${k.nr}: ${k.titel}\n\n*Folie ${k.folien} · ca. ${k.zeit} Min.*\n\n`;
  out += `**Stichworte:** ${k.stichworte.join(' · ')}\n\n`;
  out += k.text.replace(/\[([^\]]+)\]/g, '*[$1]*') + '\n\n';
}
fs.writeFileSync(path.join(root, 'Karteikarten-Fliesstext.md'), out);
console.log('Karten:', karten.length, '· Wörter gesamt:', total, '· ≈', (total / 125).toFixed(1), 'min Sprechzeit');
karten.forEach((k) => console.log(`  K${k.nr}: ${words(k.text)} Wörter`));
