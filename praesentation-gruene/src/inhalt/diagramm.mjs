// Säulendiagramm: Ergebnisse der Grünen bei Bundestagswahlen (Quelle: Die Bundeswahlleiterin)
// ---------- Diagramm: Bundestagswahlergebnisse ----------
export function chartBTW(font = 'Figtree, sans-serif', headFont = 'Bricolage Grotesque, sans-serif') {
  const data = [
    [1980, 1.5], [1983, 5.6], [1987, 8.3], [1990, 3.8], [1994, 7.3], [1998, 6.7], [2002, 8.6],
    [2005, 8.1], [2009, 10.7], [2013, 8.4], [2017, 8.9], [2021, 14.8], [2025, 11.6],
  ];
  const labelled = new Set([1983, 1990, 2021, 2025]);
  const W = 1090, H = 400, L = 44, R = 112, T = 30, B = 40;
  const iw = W - L - R, ih = H - T - B, max = 16;
  const band = iw / data.length, bw = 24;
  const y = (v) => T + ih - (v / max) * ih;
  const ink = '#15221C', grid = '#E6E0D2', axis = '#56635C', bar = '#1E8A4F';
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="btw-t btw-d">`;
  s += `<title id="btw-t">Ergebnisse der Grünen bei Bundestagswahlen 1980 bis 2025</title>`;
  s += `<desc id="btw-d">${data.map(([j, v]) => `${j}: ${String(v).replace('.', ',')} Prozent`).join('; ')}</desc>`;
  for (const t of [0, 5, 10, 15]) {
    s += `<line x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" stroke="${t === 0 ? '#BDB5A3' : grid}" stroke-width="1"/>`;
    s += `<text x="${L - 10}" y="${y(t) + 6}" text-anchor="end" font-size="17" fill="${axis}" font-family="${font}">${t}</text>`;
  }
  // 5-%-Hürde
  s += `<line x1="${L}" x2="${W - R + 4}" y1="${y(5)}" y2="${y(5)}" stroke="#B83A33" stroke-width="1.5"/>`;
  s += `<text x="${W - R + 10}" y="${y(5) + 6}" text-anchor="start" font-size="17" font-weight="700" fill="#B83A33" font-family="${font}">5-%-Hürde</text>`;
  data.forEach(([j, v], i) => {
    const cx = L + band * i + band / 2, x = cx - bw / 2, top = y(v), base = y(0), r = 4;
    const d = `M${x},${base} V${top + r} Q${x},${top} ${x + r},${top} H${x + bw - r} Q${x + bw},${top} ${x + bw},${top + r} V${base} Z`;
    s += `<path class="bar" d="${d}" fill="${bar}"><title>${j}: ${String(v).replace('.', ',')} %</title></path>`;
    s += `<text x="${cx}" y="${H - 12}" text-anchor="middle" font-size="16.5" fill="${axis}" font-family="${font}">${j}</text>`;
    if (labelled.has(j)) {
      s += `<text x="${cx}" y="${top - 9}" text-anchor="middle" font-size="21" font-weight="800" fill="${ink}" font-family="${headFont}">${String(v).replace('.', ',')}</text>`;
    }
  });
  // Anmerkungen
  const ax = (j) => L + band * data.findIndex((d) => d[0] === j) + band / 2;
  s += `<text x="${ax(1990)}" y="${y(3.8) - 36}" text-anchor="middle" font-size="15" fill="${axis}" font-family="${font}">raus (West)</text>`;
  s += `<text x="${ax(2021) - 22}" y="${y(14.8) + 4}" text-anchor="end" font-size="15" fill="${axis}" font-family="${font}">Rekord</text>`;
  s += `<text x="${ax(1983)}" y="${y(5.6) - 36}" text-anchor="middle" font-size="15" fill="${axis}" font-family="${font}">erstmals drin</text>`;
  s += `</svg>`;
  return s;
}

