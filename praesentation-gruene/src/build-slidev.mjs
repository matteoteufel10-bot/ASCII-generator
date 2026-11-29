// Bereitet die Slidev-Version vor: setzt Diagramm, Quellen und Sprechernotizen in slides.md ein
// und schreibt das Ergebnis in einen Build-Ordner (dort liegen node_modules mit @slidev/cli).
// Aufruf:  node src/build-slidev.mjs <build-ordner>
// Danach im Build-Ordner:  npx slidev export deck/slides.md --format pdf|pptx-editable
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { karten, quellen, abgerufen } from './inhalt/karteikarten.mjs';
import { chartBTW } from './inhalt/diagramm.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const build = process.argv[2];
if (!build) { console.error('Build-Ordner angeben'); process.exit(1); }
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const deck = path.join(build, 'deck');
fs.mkdirSync(path.join(deck, 'public/icons'), { recursive: true });

// Diagramm als eigenständige SVG-Datei mit eingebetteten Schriften (für <img>)
const b64 = (f) => fs.readFileSync(path.join(here, 'assets/fonts', f)).toString('base64');
const fontStyle = `<style>@font-face{font-family:'Figtree';font-weight:300 900;src:url(data:font/woff2;base64,${b64('figtree-latin-wght-normal.woff2')}) format('woff2');}@font-face{font-family:'Bricolage Grotesque';font-weight:200 800;src:url(data:font/woff2;base64,${b64('bricolage-grotesque-latin-wght-normal.woff2')}) format('woff2');}</style>`;
const svg = chartBTW().replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(/(<svg[^>]*>)/, `$1${fontStyle}`);
fs.writeFileSync(path.join(deck, 'public/btw-chart.svg'), svg);
for (const f of fs.readdirSync(path.join(here, 'assets/icons'))) fs.copyFileSync(path.join(here, 'assets/icons', f), path.join(deck, 'public/icons', f));

let md = fs.readFileSync(path.join(here, 'slidev/slides.md'), 'utf8');
md = md
  .replace('{{chart:btw}}', '/btw-chart.svg')
  .replace(/\.\.\/assets\/icons\//g, '/icons/')
  .replace('{{quellen}}', `<ol>${quellen.map(([t, u]) => `<li>${esc(t)}${u ? ` – <span class="url">${esc(u)}</span>` : ''}</li>`).join('')}</ol>`)
  .replace('{{abgerufen}}', abgerufen)
  .replace(/\{\{notes:(\d+)\}\}/g, (m, n) => {
    const k = karten.find((c) => c.nr === Number(n));
    return `<!--\nKarte ${k.nr} · ${k.titel} · ca. ${k.zeit} min\nStichworte: ${k.stichworte.join(' · ')}\n\n${k.text}\n-->`;
  });

fs.writeFileSync(path.join(deck, 'slides.md'), md);
fs.copyFileSync(path.join(here, 'slidev/style.css'), path.join(deck, 'style.css'));
fs.cpSync(path.join(here, 'assets'), path.join(build, 'assets'), { recursive: true }); // Schriften für style.css
console.log('Slidev-Deck vorbereitet in', deck);
