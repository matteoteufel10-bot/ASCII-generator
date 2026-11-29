// Baut die reveal.js-Präsentation als EINE Datei (offline lauffähig, alles eingebettet).
// Aufruf:  node src/build-reveal.mjs <pfad-zu-reveal.js-dist>
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { karten, quellen, abgerufen } from './inhalt/karteikarten.mjs';
import { chartBTW } from './inhalt/diagramm.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const dist = process.argv[2];
if (!dist || !fs.existsSync(path.join(dist, 'reveal.js'))) {
  console.error('Bitte Pfad zum reveal.js-"dist"-Ordner angeben.');
  process.exit(1);
}

const read = (p) => fs.readFileSync(p, 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---------- Schriften als data-URI ----------
const font = (file, family, weight, style = 'normal') => {
  const b64 = fs.readFileSync(path.join(here, 'assets/fonts', file)).toString('base64');
  return `@font-face{font-family:'${family}';font-style:${style};font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${b64}) format('woff2');}`;
};
const fonts = [
  font('bricolage-grotesque-latin-wght-normal.woff2', 'Bricolage Grotesque', '200 800'),
  font('figtree-latin-wght-normal.woff2', 'Figtree', '300 900'),
  font('figtree-latin-wght-italic.woff2', 'Figtree', '300 900', 'italic'),
].join('\n');

// ---------- Icons ----------
let idCounter = 0;
function icon(name, cls) {
  const file = path.join(here, 'assets/icons', name + '.svg');
  if (!fs.existsSync(file)) throw new Error('Icon fehlt: ' + name);
  let svg = read(file);
  // IDs eindeutig machen (Verläufe), damit mehrere Kopien sich nicht stören
  const ids = [...svg.matchAll(/id="([^"]+)"/g)].map((m) => m[1]);
  for (const id of ids) {
    const nid = `${id}-${++idCounter}`;
    svg = svg.split(`id="${id}"`).join(`id="${nid}"`).split(`url(#${id})`).join(`url(#${nid})`).split(`href="#${id}"`).join(`href="#${nid}"`);
  }
  const klass = ['ic', cls].filter(Boolean).join(' ');
  return svg.replace('<svg ', `<svg class="${klass}" aria-hidden="true" focusable="false" `);
}

// ---------- Notizen aus den Karteikarten ----------
function notesFor(nr, first) {
  const k = karten.find((c) => c.nr === nr);
  if (!k) return '';
  const sw = `<ul>${k.stichworte.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const head = `<p><strong>Karte ${k.nr} · ${esc(k.titel)} · ca. ${k.zeit} min</strong></p>`;
  const body = first
    ? `<p>${esc(k.text).replace(/\[([^\]]+)\]/g, '<em>[$1]</em>')}</p>`
    : `<p><em>(Fortsetzung von Karte ${k.nr})</em></p>`;
  return `<aside class="notes">${head}${sw}${body}</aside>`;
}

let html = read(path.join(here, 'reveal/template.html'));

// Notizen injizieren
const seen = new Set();
html = html.replace(/(<section[^>]*data-card="(\d+)"[^>]*>)([\s\S]*?)(<\/section>)/g, (m, open, nr, inner, close) => {
  const n = Number(nr);
  const first = !seen.has(n);
  seen.add(n);
  return open + inner + notesFor(n, first) + '\n' + close;
});

const quellenHtml = `<ol>${quellen.map(([t, u]) => `<li>${esc(t)}${u ? ` – <span class="url">${esc(u)}</span>` : ''}</li>`).join('')}</ol>`;

html = html
  .replace(/\{\{icon:([a-z0-9-]+)(?:\|([a-z0-9- ]+))?\}\}/g, (m, n, c) => icon(n, c))
  .replace('{{chart:btw}}', chartBTW())
  .replace('{{quellen}}', quellenHtml)
  .replace('{{abgerufen}}', abgerufen)
  .replace('/*__FONTS__*/', () => fonts)
  .replace('/*__REVEAL_CSS__*/', () => read(path.join(dist, 'reveal.css')))
  .replace('/*__THEME_CSS__*/', () => read(path.join(here, 'reveal/theme.css')))
  .replace('//__REVEAL_JS__', () => read(path.join(dist, 'reveal.js')))
  .replace('//__NOTES_JS__', () => read(path.join(dist, 'plugin/notes.js')))
  .replace('//__APP_JS__', () => read(path.join(here, 'reveal/app.js')));

const out = path.join(root, 'Praesentation-Gruene.html');
fs.writeFileSync(out, html);
console.log('geschrieben:', out, (fs.statSync(out).size / 1024).toFixed(0) + ' KB');
