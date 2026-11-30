// Sprechtext in ausführlichen Stichpunkten – passend zu „Präsentation Grüne.pptx“ (18 Folien).
// Zeitbudget: Hauptteil 8:00 Minuten (≈ 1.020 Wörter ≈ 128 Wörter/Minute, ruhiges Tempo). Optionale Karten zählen nicht mit.
// Ein Punkt ist entweder ein Text oder [Text, [Unterpunkte]].
// [Eckige Klammern] = Regieanweisung · „✂ “ am Anfang = kann bei Zeitnot weg.

export const titelDoc = 'Bündnis 90/Die Grünen – Sprechtext in ausführlichen Stichpunkten (8 Minuten)';

export const karten = [
  {
    nr: 1, titel: 'Begrüßung', zeit: '0:20',
    folien: [
      { nr: 1, punkte: [
        '„Hallo zusammen! Heute stellen wir euch **Bündnis 90/Die Grünen** vor.“',
        '[auf Logo zeigen] Die **Sonnenblume** ist ihr Markenzeichen',
        'Unser roter Faden: Wie wurde aus einer **Protestbewegung** eine **Regierungspartei**, die heute sogar Baden-Württemberg regiert?',
      ] },
      { nr: 2, punkte: ['Überleitung: „Dafür fangen wir ganz vorne an – bei der Geschichte.“'] },
    ],
  },
  {
    nr: 2, titel: 'Von Protest zu Partei', zeit: '0:55',
    folien: [
      { nr: 3, punkte: [
        'In den **1970er-Jahren** gingen in Westdeutschland immer mehr Menschen auf die Straße',
        ['[auf die vier Kästen zeigen] Vier Protestbewegungen kamen zusammen:', [
          '**Anti-Atomkraft:** 1975 besetzten Bürger in **Wyhl am Kaiserstuhl** – also hier in BW – den Bauplatz eines Atomkraftwerks. Mit Erfolg: Es wurde nie gebaut',
          '**Umwelt:** Luft und Flüsse waren stark verschmutzt, man sprach vom **Waldsterben**',
          '**Frieden:** Viele hatten Angst vor einem Atomkrieg und protestierten gegen neue Atomraketen in Europa',
          '**Frauen:** Sie forderten Gleichberechtigung und Selbstbestimmung',
        ]],
        '**Das Problem:** CDU/CSU, SPD und FDP nahmen diese Themen kaum ernst',
        '**Die Lösung:** eine eigene Partei – gegründet am **13. Januar 1980 in Karlsruhe**',
        '✂ Ihre vier Grundwerte: **ökologisch, sozial, basisdemokratisch und gewaltfrei**',
        '[aufs Foto zeigen] So sahen die Grünen in ihren Anfangsjahren aus – ganz bewusst anders als die anderen Parteien',
      ] },
    ],
  },
  {
    nr: 3, titel: 'Zeitstrahl', zeit: '0:55',
    folien: [
      { nr: 4, punkte: [
        '„Danach ging es ziemlich schnell:“',
        '**1983:** Die Grünen zogen mit **5,6 %** in den Bundestag ein',
        '**1985:** **Joschka Fischer** wurde in Hessen der erste grüne Minister – und kam in **Turnschuhen** zur Vereidigung',
        '**1990:** Im Jahr der Wiedervereinigung flogen die West-Grünen aus dem Bundestag. ✂ Ihr Wahlspruch: „Alle reden von Deutschland. Wir reden vom Wetter.“',
        '**1993:** Zusammenschluss mit **Bündnis 90** aus dem Osten',
        '**1998–2005:** Zusammen mit der SPD regierten die Grünen zum ersten Mal im Bund, Fischer wurde Außenminister',
        '**2011:** Kurz nach der Atomkatastrophe von Fukushima wurde **Winfried Kretschmann** in BW der erste grüne Ministerpräsident',
        '**2021–2024:** Ampelkoalition mit SPD und FDP',
        '**2025:** Nur **11,6 %** bei der Bundestagswahl → seitdem Opposition im Bund',
        '**2026:** Landtagswahl in BW mit **30,2 %** gewonnen → **Cem Özdemir** ist seit Mai Ministerpräsident',
      ] },
    ],
  },
  {
    nr: 4, titel: 'Vereinigung Grüne & Bündnis 90', zeit: '0:35',
    folien: [
      { nr: 5, punkte: [
        'Frage an die Klasse (rhetorisch): „Warum heißt die Partei eigentlich so kompliziert?“',
        '**West, 1980:** Die Grünen – entstanden aus Umwelt-, Anti-Atom- und Friedensbewegung',
        '**Ost, 1989/90:** **Bündnis 90** – DDR-Bürgerrechtler, z. B. vom **Neuen Forum**. Sie protestierten gegen die SED-Diktatur und waren Teil der **friedlichen Revolution**',
        '**1993 in Leipzig:** Beide schlossen sich zusammen → deshalb bis heute der **Doppelname**',
        'Spannender Fakt: Nach der Wahl 1990 saßen nur die **8 Abgeordneten von Bündnis 90** im Bundestag',
      ] },
    ],
  },
  {
    nr: 5, titel: 'Womit die Grünen werben', zeit: '0:30',
    folien: [
      { nr: 6, punkte: ['Überleitung: „Damit kommen wir zu Teil 2: Was wollen die Grünen eigentlich?“'] },
      { nr: 7, punkte: [
        ['[auf die drei Kästen zeigen] In ihren Wahlkämpfen setzen sie auf drei große Themen:', [
          '**Klima, Umwelt und nachhaltige Wirtschaft** – also Wirtschaft, die der Umwelt nicht schadet',
          '**Soziale Gerechtigkeit** und ein **bezahlbares Leben** für alle',
          '**Frieden, Sicherheit und Demokratie**',
        ]],
        'Passende Slogans: Bundestagswahl 2025 **„Ein Mensch. Ein Wort.“** – in BW 2026 **„Alles auf Ö“**, Ö wie Özdemir',
      ] },
    ],
  },
  {
    nr: 6, titel: 'Problem → grüne Lösung', zeit: '0:55',
    folien: [
      { nr: 8, punkte: [
        '„Was heißt das konkret? Hier seht ihr die wichtigsten Pläne aus dem Wahlprogramm 2025.“',
        '**Klimakrise:** Bis **2030** raus aus der Kohle, viel mehr Wind- und Solarenergie, Deutschland bis **2045 klimaneutral** – zurück zur Atomkraft wollen sie nicht',
        '**Geldsorgen:** **Klimageld** – die Einnahmen aus dem CO₂-Preis auf Benzin und Heizöl gehen an alle zurück, damit Klimaschutz nicht unsozial wird. Dazu **Mindestlohn 15 €**',
        '**Teure Mobilität:** Das Deutschlandticket soll wieder **49 €** kosten – heute sind es 63 €',
        '**Hohe Mieten:** Die **Mietpreisbremse** soll verlängert und verschärft werden',
        '**Marode Infrastruktur:** Mehr Geld für Schulen, Brücken und Bahn – dafür die **Schuldenbremse reformieren** und sehr Reiche stärker besteuern',
        '**Krieg in Europa:** Die Ukraine weiter unterstützen und Europa stärken',
      ] },
    ],
  },
  {
    nr: 7, titel: 'Größter Erfolg', zeit: '0:35',
    folien: [
      { nr: 9, punkte: [
        '„Und was haben die Grünen schon erreicht? Ihr größter Erfolg kam ausgerechnet **aus der Opposition**.“',
        '**März 2025:** Union und SPD wollten ein **Sondervermögen von 500 Milliarden €** – also zusätzliche Kredite für Brücken, Schienen und Schulen',
        'Dafür musste das **Grundgesetz** geändert werden → Zweidrittelmehrheit nötig → sie brauchten die **Stimmen der Grünen**',
        'Die Grünen stellten Bedingungen: **„Klimaneutralität bis 2045“** kommt ins Grundgesetz, und **100 Milliarden €** fließen in den Klimaschutz',
      ] },
    ],
  },
  {
    nr: 8, titel: 'Eine Partei, die anders sein wollte', zeit: '0:50',
    folien: [
      { nr: 10, punkte: ['Überleitung: „Teil 3: Was macht die Grünen anders als andere Parteien?“'] },
      { nr: 11, punkte: [
        '**Doppelspitze:** Es gibt immer zwei Vorsitzende, mindestens eine davon eine Frau – zurzeit **Franziska Brantner und Felix Banaszak**',
        '**Frauenquote:** Seit 1986 geht mindestens **die Hälfte** aller Listenplätze und Ämter an Frauen',
        '**Basisdemokratie:** Die Mitglieder sollen bei wichtigen Fragen mitentscheiden',
        '**Macht begrenzen:** In den 1980ern gab es eine **Rotation** – Abgeordnete räumten zur Halbzeit ihren Platz, damit niemand zu mächtig wird',
        '✂ **Anders auftreten:** Turnschuhe, Strickzeug und Sonnenblumen im Bundestag – bewusste Provokation',
        '**Großer Wandel:** Die Partei kommt aus der Friedensbewegung – heute ist sie wegen Russlands Angriffskrieg **für Waffenlieferungen an die Ukraine**',
      ] },
    ],
  },
  {
    nr: 9, titel: 'Die Wählerschaft', zeit: '0:45',
    folien: [
      { nr: 12, punkte: ['Überleitung: „Letzter Teil: Wer wählt die Grünen?“'] },
      { nr: 13, punkte: [
        'Der typische Grünen-Wähler hat **Abitur oder ein Studium**, wohnt in **Groß- oder Unistädten** wie Freiburg oder Tübingen, ist eher **weiblich** und verdient eher **gut** – oft im öffentlichen Dienst',
        '[rechte Box zeigen] Beim Beruf ist der Unterschied riesig: 2025 wählten **ca. 19 % der Beamten** grün, aber nur **ca. 5 % der Arbeiter**',
        '**Schwach** sind die Grünen auf dem Land, im Osten und bei über 70-Jährigen',
        '**Für wen machen sie Politik?** Vor allem für **kommende Generationen**, weil es beim Klimaschutz um die Zukunft geht – mit Klimageld und Mietpreisbremse aber auch für Familien und Mieter',
      ] },
    ],
  },
  {
    nr: 10, titel: 'Junge Wähler', zeit: '0:35',
    folien: [
      { nr: 14, punkte: [
        'Spannend ist die Entwicklung bei den **Jungen**:',
        '**2021:** **23 %** der 18- bis 24-Jährigen wählten grün → bei den Jungen die stärkste Partei',
        '**2025:** nur noch **10 %** → viele junge Frauen wählten die Linke, viele junge Männer die AfD',
        '**BW 2026:** ganz anders – **28 %** der unter 30-Jährigen → wieder **Platz 1**, vor AfD und CDU',
        '[Balken zeigen] Auch hier wählten mehr **Frauen (34 %)** als **Männer (29 %)** grün',
      ] },
    ],
  },
  {
    nr: 11, titel: 'Wahlergebnisse im Lauf der Jahre', zeit: '0:25',
    folien: [
      { nr: 15, punkte: [
        'Hier seht ihr alle Bundestagswahlen seit 1990 (Grafik von Infratest dimap):',
        '**1990:** Tiefpunkt mit **5,1 %** – West und Ost zusammengerechnet',
        '✂ Danach lange stabil **zwischen 7 und 11 %**',
        '**2021:** Rekord mit knapp **15 %** – dann **2025** der Rückgang auf **11,6 %**',
        'In aktuellen Umfragen liegen sie wieder bei **ca. 15 %**',
      ] },
    ],
  },
  {
    nr: 12, titel: 'Fazit & Dank', zeit: '0:40',
    folien: [
      { nr: 16, punkte: [
        '„Unser Fazit in vier Punkten:“',
        '**1.** Aus Protestbewegungen entstanden – heute eine **Regierungspartei**, z. B. hier in BW',
        '**2.** Kernthema bleibt der **Klimaschutz** – verbunden mit sozialen Fragen wie Klimageld und Mindestlohn',
        '**3.** Ihre Wähler haben meist einen **höheren Bildungsabschluss** und ein **gutes Einkommen**; bei den Jungen schwanken sie stark',
        '**4.** Der größte Wandel: von der **Friedensbewegung** zur **militärischen Unterstützung** der Ukraine',
        '✂ Ausblick: Schon diese Woche, vom **4. bis 6. Dezember**, ist ihr Parteitag in Berlin',
      ] },
      { nr: 17, punkte: ['„Vielen Dank fürs Zuhören! Habt ihr noch Fragen?“'] },
      { nr: 18, punkte: ['[Quellenfolie nur zeigen, wenn jemand nachfragt]'] },
    ],
  },
  {
    nr: 13, titel: 'Skandale (Tausch-Karte)', zeit: '0:20', optional: true,
    folien: [
      { nr: 11, zusatz: true, punkte: [
        '[Nur einsetzen, wenn ihr Skandale doch ansprecht. Damit es bei 8 Minuten bleibt, dafür alle ✂-Punkte weglassen.]',
        '**1980er:** Einzelne Gruppen forderten Straffreiheit für sexuelle Handlungen mit Kindern → 2013 aufgearbeitet, Entschuldigung',
        '**1999:** Zustimmung zum Kosovo-Einsatz → Farbbeutel gegen Fischer',
        '**2023:** Streit ums Heizungsgesetz; Staatssekretär Graichen muss gehen (Trauzeugen-Affäre)',
      ] },
    ],
  },
  {
    nr: 14, titel: 'Mögliche Fragen (nach dem Vortrag)', zeit: '–', optional: true,
    folien: [
      { nr: 17, zusatz: true, punkte: [
        '**Warum 2025 verloren?** → Streit in der Ampel, Ärger ums Heizungsgesetz, viele Junge zur Linken',
        '**Warum heute für Waffenlieferungen?** → wegen Russlands Angriffskrieg gegen die Ukraine (seit 2022)',
        '**Wer führt die Partei?** → Brantner & Banaszak; in BW regiert Cem Özdemir',
        '**Wie viele Mitglieder?** → über 180.000 (Rekord Ende 2025)',
      ] },
    ],
  },
];
