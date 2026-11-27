// Druckt die HTML-Dokumente aus _build/html als PDF (Chromium via Playwright).
const { chromium } = require("playwright");
const path = require("path");

const H = (f) => "file://" + path.join(__dirname, "html", f);
const P = (d, f) => path.join(__dirname, "..", d, f);

const footer = (label) => `<div style="width:100%;font-family:Carlito,Calibri,sans-serif;font-size:7.5pt;color:#8C7F6C;padding:0 16mm;display:flex;justify-content:space-between;">
  <span>${label}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;

const JOBS = [
  { html: "Sprechtext_ES.html", pdf: P("02_Speaking_Notes", "Sprechtext_ES.pdf"), foot: "Andalucía – Las huellas de al-Ándalus · Guion (ES)" },
  { html: "Sprechtext_DE.html", pdf: P("02_Speaking_Notes", "Sprechtext_DE.pdf"), foot: "Andalusien – Die Spuren der Mauren · Sprechtext (DE)" },
  { html: "Karteikarten_ES.html", pdf: P("03_Flashcards", "Karteikarten_ES.pdf"), landscape: true, nofoot: true },
  { html: "Karteikarten_DE.html", pdf: P("03_Flashcards", "Karteikarten_DE.pdf"), landscape: true, nofoot: true },
  { html: "Vokabeln_ES_DE.html", pdf: P("04_Learning_Materials", "Vokabeln_ES_DE.pdf"), foot: "Lernblatt · Vokabeln, Redemittel, Aussprache" },
  { html: "Fragen_und_Antworten_ES_DE.html", pdf: P("04_Learning_Materials", "Fragen_und_Antworten_ES_DE.pdf"), foot: "Lernblatt · Rückfragen und Musterantworten" },
  { html: "Zusammenfassung_ES_DE.html", pdf: P("04_Learning_Materials", "Zusammenfassung_ES_DE.pdf"), foot: "Lernblatt · Zeitleiste und Kernaussagen" },
  { html: "Quellenverzeichnis.html", pdf: P("06_Sources", "Quellenverzeichnis.pdf"), landscape: true, foot: "Quellenverzeichnis · Abrufdatum 27.11.2026" },
];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const j of JOBS) {
    await page.goto(H(j.html), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path: j.pdf,
      format: "A4",
      landscape: !!j.landscape,
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: !j.nofoot,
      headerTemplate: "<div></div>",
      footerTemplate: j.nofoot ? "<div></div>" : footer(j.foot),
    });
    console.log("pdf", path.basename(j.pdf));
  }
  await browser.close();
})();
