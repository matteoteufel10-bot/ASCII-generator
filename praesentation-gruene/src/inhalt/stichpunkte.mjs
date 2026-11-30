// Sprechtext in ausführlichen Stichpunkten – passend zu „Präsentation Grüne.pptx“ (18 Folien).
// Zeitbudget: Hauptteil genau 8:00 Minuten. Optionale Karten zählen nicht mit.
// Ein Punkt ist entweder ein Text oder [Text, [Unterpunkte]].
// [Eckige Klammern] = Regieanweisung · „✂ “ am Anfang = kann bei Zeitnot weg.

export const titelDoc = 'Bündnis 90/Die Grünen – Sprechtext in Stichpunkten (8 Minuten)';

export const karten = [
  {
    nr: 1, titel: 'Begrüßung', zeit: '0:20',
    folien: [
      { nr: 1, punkte: [
        '„Hallo zusammen!“ – Thema: **Bündnis 90/Die Grünen**',
        '[auf Logo zeigen] **Sonnenblume** = Markenzeichen der Grünen',
        'Roter Faden: **von der Protestbewegung zur Regierungspartei** – regiert heute sogar BW',
      ] },
      { nr: 2, punkte: ['Überleitung: „Wir starten mit der Geschichte.“'] },
    ],
  },
  {
    nr: 2, titel: 'Von Protest zu Partei', zeit: '1:00',
    folien: [
      { nr: 3, punkte: [
        '**1970er:** viele Menschen in Westdeutschland gehen auf die Straße',
        ['[auf die vier Kästen zeigen] Vier Protestbewegungen:', [
          '**Anti-Atomkraft:** 1975 Bauplatz-Besetzung in **Wyhl am Kaiserstuhl (BW)** → AKW nie gebaut',
          '**Umwelt:** Luft- und Wasserverschmutzung, **Waldsterben**',
          '**Frieden:** gegen neue Atomraketen in Europa',
          '**Frauen:** Gleichberechtigung und Selbstbestimmung',
        ]],
        '**Problem:** CDU/CSU, SPD und FDP nehmen diese Themen kaum ernst',
        '**Lösung:** eigene Partei → **13. Januar 1980 in Karlsruhe**',
        '✂ Ziele damals: **ökologisch, sozial, basisdemokratisch, gewaltfrei**',
        '[aufs Foto zeigen] Grüne der Anfangszeit – bewusst anders als die anderen Parteien',
      ] },
    ],
  },
  {
    nr: 3, titel: 'Zeitstrahl', zeit: '1:00',
    folien: [
      { nr: 4, punkte: [
        '**1983:** Einzug in den Bundestag mit **5,6 %**',
        '**1985:** **Joschka Fischer** erster grüner Minister (Hessen) – in **Turnschuhen** vereidigt',
        '**1990:** Jahr der Wiedervereinigung → West-Grüne fliegen aus dem Bundestag',
        '✂ **1993:** Vereinigung mit **Bündnis 90** → gleich mehr dazu',
        '**1998–2005:** Rot-Grün mit der SPD → erstmals im Bund an der Regierung',
        '**2011:** **Winfried Kretschmann** (BW) = erster grüner Ministerpräsident',
        '**2021–2024:** Ampelkoalition mit SPD und FDP',
        '**2025:** **11,6 %** bei der Bundestagswahl → Opposition',
        '**2026:** Landtagswahl BW **30,2 %** → **Cem Özdemir** Ministerpräsident',
      ] },
    ],
  },
  {
    nr: 4, titel: 'Vereinigung Grüne & Bündnis 90', zeit: '0:30',
    folien: [
      { nr: 5, punkte: [
        '„Warum eigentlich der lange Name?“',
        '**West, 1980:** Die Grünen – aus Umwelt-, Anti-Atom- und Friedensbewegung',
        '**Ost, 1989/90:** **Bündnis 90** – DDR-Bürgerrechtler (z. B. **Neues Forum**), Teil der **friedlichen Revolution**',
        '**1993 in Leipzig:** Zusammenschluss → **Doppelname**',
        'Fakt: Nach 1990 saßen nur die **8 Abgeordneten von Bündnis 90** im Bundestag',
      ] },
    ],
  },
  {
    nr: 5, titel: 'Womit die Grünen werben', zeit: '0:30',
    folien: [
      { nr: 6, punkte: ['Überleitung: „Teil 2 – was wollen die Grünen?“'] },
      { nr: 7, punkte: [
        ['[auf die drei Kästen zeigen] Drei Kernthemen:', [
          '**Klima, Umwelt, nachhaltige Wirtschaft**',
          '**soziale Gerechtigkeit**, bezahlbares Leben',
          '**Frieden, Sicherheit, Demokratie**',
        ]],
        'Slogans (mündlich): BTW 2025 **„Ein Mensch. Ein Wort.“** · BW 2026 **„Alles auf Ö“** – Ö wie Özdemir',
      ] },
    ],
  },
  {
    nr: 6, titel: 'Problem → grüne Lösung', zeit: '1:00',
    folien: [
      { nr: 8, punkte: [
        '„Was heißt das konkret?“ (Wahlprogramm 2025)',
        '**Klimakrise →** Kohleausstieg **2030**, Wind & Sonne ausbauen, **klimaneutral 2045**, keine Atomkraft',
        '**Geldsorgen →** **Klimageld:** CO₂-Einnahmen gehen an alle zurück · **Mindestlohn 15 €**',
        '**Teure Mobilität →** Deutschlandticket für **49 €** (heute 63 €)',
        '**Hohe Mieten →** Mietpreisbremse verlängern und verschärfen',
        '**Marode Infrastruktur →** mehr investieren, **Schuldenbremse reformieren**, sehr Reiche stärker besteuern',
        '**Krieg in Europa →** Ukraine unterstützen, starkes Europa',
      ] },
    ],
  },
  {
    nr: 7, titel: 'Größter Erfolg', zeit: '0:30',
    folien: [
      { nr: 9, punkte: [
        'Erfolg **aus der Opposition** heraus',
        '**März 2025:** Union & SPD brauchen für ein **500-Mrd.-Sondervermögen** (Infrastruktur) die Stimmen der Grünen',
        'Bedingung: **„Klimaneutralität 2045“ ins Grundgesetz** + **100 Mrd. € für Klimaschutz**',
      ] },
    ],
  },
  {
    nr: 8, titel: 'Eine Partei, die anders sein wollte', zeit: '0:50',
    folien: [
      { nr: 10, punkte: ['Überleitung: „Teil 3 – was ist anders bei den Grünen?“'] },
      { nr: 11, punkte: [
        '**Doppelspitze:** immer zwei Vorsitzende, mind. eine Frau → **Franziska Brantner & Felix Banaszak**',
        '**Frauenquote:** mind. **die Hälfte** der Listenplätze und Ämter für Frauen (seit 1986)',
        '**Basisdemokratie:** Mitglieder entscheiden bei wichtigen Fragen mit',
        '**Macht begrenzen:** früher **Rotation** – Abgeordnete wechselten zur Halbzeit',
        '✂ **Anders auftreten:** Turnschuhe, Strickzeug, Sonnenblumen im Bundestag',
        '**Großer Wandel:** aus der Friedensbewegung → heute **für Waffenlieferungen an die Ukraine**',
      ] },
    ],
  },
  {
    nr: 9, titel: 'Die Wählerschaft', zeit: '0:40',
    folien: [
      { nr: 12, punkte: ['Überleitung: „Letzter Teil – wer wählt grün?“'] },
      { nr: 13, punkte: [
        'Typisch: **Abitur oder Studium**, **Groß- & Unistädte** (Freiburg, Tübingen), eher **Frauen**, eher **gutes Einkommen**',
        '[rechte Box] BTW 2025: **≈ 19 % der Beamten**, aber nur **≈ 5 % der Arbeiter**',
        '**Schwach:** auf dem Land, im Osten, bei über 70-Jährigen',
        '**Für wen Politik?** vor allem **kommende Generationen** (Klima) – auch Familien und Mieter',
      ] },
    ],
  },
  {
    nr: 10, titel: 'Junge Wähler', zeit: '0:30',
    folien: [
      { nr: 14, punkte: [
        '**BTW 2021:** **23 %** der 18–24-Jährigen → stärkste Partei bei den Jungen',
        '**BTW 2025:** nur **10 %** → junge Frauen oft Linke, junge Männer oft AfD',
        '**LTW BW 2026:** **28 %** der unter 30-Jährigen → wieder **Platz 1**',
        '[Balken] BW: **Frauen 34 %, Männer 29 %**',
      ] },
    ],
  },
  {
    nr: 11, titel: 'Wahlergebnisse im Lauf der Jahre', zeit: '0:25',
    folien: [
      { nr: 15, punkte: [
        'Diagramm: Bundestagswahlen **1990–2025** (Infratest dimap)',
        '**1990:** Tiefpunkt, **5,1 %** (West und Ost zusammen)',
        '✂ danach lange **zwischen 7 und 11 %**',
        '**2021:** Rekord, knapp **15 %** · **2025:** **11,6 %** · aktuell in Umfragen ca. **15 %**',
      ] },
    ],
  },
  {
    nr: 12, titel: 'Fazit & Dank', zeit: '0:45',
    folien: [
      { nr: 16, punkte: [
        '„Unser Fazit in vier Punkten:“',
        '**1.** Aus Protestbewegungen entstanden → heute **Regierungspartei** (BW)',
        '**2.** Kernthema **Klimaschutz** – verbunden mit sozialen Fragen',
        '**3.** Wähler: **gebildet, gutes Einkommen, eher Stadt**; bei Jungen schwankend',
        '**4.** Von der **Friedensbewegung** zur **militärischen Unterstützung** der Ukraine',
        '✂ Ausblick: Parteitag schon diese Woche, **4.–6. Dezember in Berlin**',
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
