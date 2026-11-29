// Zentrale Inhaltsdatei: Karteikarten (Stichworte + Fließtext).
// Daraus werden erzeugt: Sprechernotizen in der reveal.js-Präsentation,
// die Marp-Karteikarten (PDF) und Karteikarten-Fliesstext.md.
// [Eckige Klammern] = Regieanweisung, wird nicht vorgelesen.

export const karten = [
  {
    nr: 1, folien: '1', titel: 'Begrüßung', zeit: '0:15',
    stichworte: ['Begrüßung', 'Thema: Bündnis 90/Die Grünen', 'Protestbewegung → Regierungspartei'],
    text: `Hallo zusammen! Heute stellen wir euch eine Partei vor, zu der fast jeder eine Meinung hat: Bündnis 90/Die Grünen. Unser Untertitel verrät schon die Richtung – die Grünen haben als Protestbewegung angefangen und regieren heute sogar hier in Baden-Württemberg. Aber bevor wir loslegen, seid ihr dran.`,
  },
  {
    nr: 2, folien: '2', titel: 'Einstieg: Wortwolke', zeit: '0:50',
    stichworte: ['Frage: Was fällt euch ein?', '5–8 Begriffe eintippen (Enter)', 'Wortwolke für den Schluss aufheben'],
    text: `Was fällt euch spontan zu den Grünen ein? Ruft einfach rein – egal ob positiv, negativ oder lustig. Wir schreiben alles mit. [5–8 Begriffe sammeln und eintippen] Danke! Das ist ja eine ziemlich bunte Mischung. Diese Wortwolke heben wir uns auf: Ganz am Ende schauen wir noch mal drauf und prüfen, was davon stimmt – und was vielleicht nur ein Klischee ist.`,
  },
  {
    nr: 3, folien: '3–5', titel: 'Blitz-Quiz', zeit: '1:15',
    stichworte: ['Handzeichen A / B / C', 'Mehrheit anklicken → Lösung', '1) Karlsruhe  2) Turnschuhe  3) Özdemir'],
    text: `Jetzt testen wir euer Vorwissen mit einem Blitz-Quiz. Ihr stimmt per Handzeichen ab. Frage eins: In welcher Stadt wurden die Grünen 1980 gegründet? [abstimmen lassen, Mehrheit anklicken] Richtig ist Karlsruhe – also gar nicht weit weg von uns. Frage zwei: Was trug Joschka Fischer, als er 1985 als erster grüner Minister vereidigt wurde? [abstimmen] Turnschuhe! Die stehen heute sogar im Museum. Frage drei: Wer ist seit Mai 2026 Ministerpräsident von Baden-Württemberg? [abstimmen] Cem Özdemir – erst der zweite grüne Ministerpräsident überhaupt und der erste in Deutschland mit türkischen Wurzeln.`,
  },
  {
    nr: 4, folien: '6', titel: 'Ablauf', zeit: '0:10',
    stichworte: ['1 Geschichte', '2 Programm', '3 Besonderheiten & Skandale', '4 Wählerschaft'],
    text: `So geht es weiter: Zuerst schauen wir uns an, wie und warum die Grünen entstanden sind. Dann geht es um ihr Programm, danach um Besonderheiten und Skandale – und zum Schluss darum, wer die Grünen eigentlich wählt.`,
  },
  {
    nr: 5, folien: '7–8', titel: 'Wurzeln & Gründung', zeit: '1:00',
    stichworte: ['70er: Anti-Atom, Umwelt, Frieden, Frauen', 'Wyhl 1975 (BW)', 'große Parteien ignorieren Themen', '13.1.1980 Karlsruhe · 4 Säulen · Petra Kelly'],
    text: `Warum gibt es die Grünen überhaupt? In den 1970er-Jahren gingen in Westdeutschland viele Menschen auf die Straße: gegen Atomkraftwerke, gegen Umweltverschmutzung, gegen atomare Aufrüstung und für die Rechte von Frauen. Ein berühmtes Beispiel kommt aus Baden-Württemberg: 1975 besetzten Bürger in Wyhl am Kaiserstuhl den Bauplatz eines Atomkraftwerks – gebaut wurde es nie. Das Problem: Keine der großen Parteien nahm diese Themen damals ernst. Also gründeten die Aktivisten ihre eigene Partei – am 13. Januar 1980 in Karlsruhe. Die Grünen wollten ökologisch, sozial, basisdemokratisch und gewaltfrei sein. Mitgründerin Petra Kelly nannte sie sogar eine „Anti-Parteien-Partei“.`,
  },
  {
    nr: 6, folien: '9', titel: 'Zeitstrahl', zeit: '1:10',
    stichworte: ['1983 Bundestag (5,6 %) · 1985 Fischer', '1990 „Wetter“-Plakat → raus', '1998–2005 Rot-Grün · 2011 Kretschmann', '2021–24 Ampel · 2025 Opposition · 2026 Özdemir'],
    text: `Dann ging es schnell: 1983 zogen die Grünen mit 5,6 Prozent in den Bundestag ein. 1985 wurde Joschka Fischer in Hessen der erste grüne Minister. 1990, im Jahr der Wiedervereinigung, warben die Grünen mit dem Spruch „Alle reden von Deutschland. Wir reden vom Wetter.“ – und flogen im Westen aus dem Bundestag. [Klick] 1998 dann der Durchbruch: Zusammen mit der SPD regierten die Grünen erstmals im Bund, Fischer wurde Außenminister. 2011 wurde Winfried Kretschmann in Baden-Württemberg der erste grüne Ministerpräsident. Von 2021 bis 2024 saßen die Grünen in der Ampel-Regierung, seit 2025 sind sie im Bund in der Opposition. Und 2026 hat Cem Özdemir hier die Landtagswahl knapp gewonnen.`,
  },
  {
    nr: 7, folien: '10–11', titel: 'Bündnis 90 & Wahlergebnisse', zeit: '0:50',
    stichworte: ['DDR 1989: Bürgerrechtler (Neues Forum)', '1993 Fusion in Leipzig → Doppelname', 'Diagramm: Tief 1990 · Rekord 2021 (14,8 %) · 2025: 11,6 %'],
    text: `Vielleicht fragt ihr euch, woher der lange Name kommt. „Bündnis 90“ stammt aus der DDR: 1989 protestierten dort Bürgerrechtsgruppen wie das Neue Forum gegen die SED-Diktatur und stießen die friedliche Revolution mit an. 1993 schlossen sich die West-Grünen und das Ost-Bündnis in Leipzig zusammen – daher der Doppelname. [nächste Folie] Hier seht ihr die Ergebnisse bei Bundestagswahlen: das Tief 1990, den Rekord 2021 mit 14,8 Prozent und zuletzt 11,6 Prozent im Jahr 2025.`,
  },
  {
    nr: 8, folien: '12–13', titel: 'Wahlslogans', zeit: '0:40',
    stichworte: ['BTW 2025: „Ein Mensch. Ein Wort.“', 'Programm: „Zusammen wachsen“ (Wortspiel)', 'BW 2026: „Alles auf Ö“', 'Grundsatzprogramm: „Veränderung schafft Halt“'],
    text: `Kommen wir zum Programm – und zuerst zu den Slogans. Bei der Bundestagswahl 2025 stand auf den Plakaten „Ein Mensch. Ein Wort.“, bei Robert Habeck zum Beispiel das Wort „Zuversicht“. Das Wahlprogramm hieß „Zusammen wachsen“ – ein Wortspiel: Die Gesellschaft soll zusammenwachsen und die Wirtschaft wachsen. In Baden-Württemberg hieß es 2026 „Alles auf Ö“ – Ö wie Özdemir. Und das Grundsatzprogramm trägt den Titel „Veränderung schafft Halt“.`,
  },
  {
    nr: 9, folien: '14', titel: 'Probleme & Lösungen', zeit: '1:20',
    stichworte: ['Klima: Kohleausstieg 2030, klimaneutral 2045', 'Klimageld · Mindestlohn 15 €', 'D-Ticket 49 € · Mietpreisbremse', 'Investitionen, Schuldenbremse reformieren · Ukraine & Europa'],
    text: `Welche Probleme wollen die Grünen lösen? Ihr Kernthema ist der Klimaschutz: Bis 2030 raus aus der Kohle, viel mehr Wind- und Solarenergie und ein klimaneutrales Deutschland bis 2045 – zurück zur Atomkraft wollen sie nicht. Damit Klimaschutz nicht unsozial wird, fordern sie ein Klimageld: Die Einnahmen aus dem CO₂-Preis sollen an die Menschen zurückgezahlt werden. Dazu kommen ein Mindestlohn von 15 Euro, das Deutschlandticket wieder für 49 Euro und eine schärfere Mietpreisbremse. Für marode Schulen, Brücken und Bahnstrecken wollen sie mehr investieren – dafür soll die Schuldenbremse reformiert werden und sehr Reiche sollen mehr Steuern zahlen. Außenpolitisch stehen sie klar an der Seite der Ukraine und für ein starkes Europa.`,
  },
  {
    nr: 10, folien: '15', titel: 'Was schon erreicht wurde', zeit: '0:40',
    stichworte: ['März 2025: Klimaneutralität 2045 ins Grundgesetz', '100 Mrd. € für Klimaschutz – aus der Opposition', 'BW: Grün-Schwarz, „Baden-Württemberg kann es“'],
    text: `Haben die Grünen davon schon etwas umgesetzt? Ein spannendes Beispiel: Im März 2025 brauchten Union und SPD für ein Schuldenpaket von 500 Milliarden Euro die Stimmen der Grünen. Die stimmten nur zu, weil dafür das Ziel „Klimaneutralität bis 2045“ ins Grundgesetz kam und 100 Milliarden Euro in den Klimaschutz fließen – und das aus der Opposition heraus. In Baden-Württemberg regieren die Grünen mit der CDU. Ihr Programm hieß „Baden-Württemberg kann es“ – mit Wirtschaft, weniger Bürokratie und Bildung ganz vorne.`,
  },
  {
    nr: 11, folien: '16–17', titel: 'Besonderheiten', zeit: '0:55',
    stichworte: ['Doppelspitze: Brantner & Banaszak', 'Frauenquote: mind. 50 %', 'Basisdemokratie: Urabstimmung 2026 · früher Rotation', 'Wandel: Friedensbewegung → Waffen für Ukraine'],
    text: `Was ist besonders an den Grünen? Erstens die Doppelspitze: Es gibt immer zwei Vorsitzende, mindestens eine davon eine Frau – zurzeit Franziska Brantner und Felix Banaszak. Zweitens die Frauenquote: Mindestens die Hälfte aller Listenplätze und Ämter geht an Frauen. Drittens Basisdemokratie: Die Mitglieder entscheiden mit, 2026 zum Beispiel per Urabstimmung über eine Parteireform. Früher wechselten grüne Abgeordnete sogar mitten in der Wahlperiode, damit niemand an seinem Posten klebt. Und am stärksten verändert hat sich die Haltung zu Krieg und Frieden: Die Partei kommt aus der Friedensbewegung – heute unterstützt sie Waffenlieferungen an die Ukraine.`,
  },
  {
    nr: 12, folien: '18', titel: 'Skandale & Kritik', zeit: '1:15',
    stichworte: ['80er: Pädophilie-Debatte → 2013 aufgearbeitet', '1999 Kosovo: Farbbeutel · 2013 Veggie Day', '2021 Baerbock · 2023 Heizungsgesetz/Graichen', '2025 Fall Gelbhaar (Vorwürfe teils erfunden)'],
    text: `Natürlich gab es auch Skandale. Der schwerste Vorwurf betrifft die 1980er-Jahre: Damals forderten einzelne Gruppen in der Partei, sexuelle Handlungen mit Kindern straffrei zu machen. Als das 2013 öffentlich wurde, ließ die Partei es von der Uni Göttingen aufarbeiten und entschuldigte sich. 1999 stimmte die grüne Führung dem Kosovo-Einsatz der Bundeswehr zu – für eine Friedenspartei ein Schock; Joschka Fischer wurde auf einem Parteitag mit einem Farbbeutel beworfen. 2013 brachte der Vorschlag eines fleischfreien „Veggie Days“ den Ruf als „Verbotspartei“. 2021 musste Annalena Baerbock Nebeneinkünfte nachmelden und ihren Lebenslauf korrigieren. 2023 gab es Streit ums Heizungsgesetz, und Staatssekretär Graichen musste gehen, weil sein Trauzeuge einen Spitzenjob bekommen sollte. Und im Fall Gelbhaar stellten sich 2025 Belästigungsvorwürfe gegen einen Abgeordneten als teilweise erfunden heraus.`,
  },
  {
    nr: 13, folien: '19–20', titel: 'Wer wählt grün?', zeit: '0:45',
    stichworte: ['Abitur/Studium · Groß- & Unistadt', 'eher Frauen · eher gutes Einkommen', 'Beamte ≈ 19 % vs. Arbeiter ≈ 5 %', 'schwach: Land, Osten, Ältere'],
    text: `Zum letzten Teil: Wer wählt die Grünen? Der typische Grünen-Wähler hat Abitur oder ein Studium, wohnt in einer Groß- oder Unistadt wie Freiburg, Tübingen oder Berlin und verdient eher gut. Frauen wählen häufiger grün als Männer. Auch der Beruf macht einen großen Unterschied: 2025 wählten etwa 19 Prozent der Beamten grün, aber nur rund 5 Prozent der Arbeiter. Schwach sind die Grünen auf dem Land, im Osten und bei älteren Menschen.`,
  },
  {
    nr: 14, folien: '21', titel: 'Junge Wähler', zeit: '0:40',
    stichworte: ['BTW 2021: 23 % der 18–24-Jährigen', 'BTW 2025: nur 10 % (→ Linke, AfD)', 'BW 2026: 28 % der unter 30-Jährigen = Platz 1', 'BW: Frauen 34 %, Männer 29 %'],
    text: `Spannend sind die Jungen: 2021 waren die Grünen bei den 18- bis 24-Jährigen mit 23 Prozent die stärkste Partei. 2025 waren es nur noch 10 Prozent – viele junge Frauen wählten stattdessen die Linke, viele junge Männer die AfD. In Baden-Württemberg lief es 2026 ganz anders: Bei den unter 30-Jährigen kamen die Grünen auf 28 Prozent und waren wieder die Nummer eins. Und auch hier gilt: 34 Prozent der Frauen, aber nur 29 Prozent der Männer wählten grün.`,
  },
  {
    nr: 15, folien: '22', titel: 'Zielgruppe', zeit: '0:40',
    stichworte: ['kommende Generationen (Klima)', 'Familien, Mieter, Geringverdiener', 'BW: Wirtschaft, Handwerk, Autoindustrie', 'Kritik: „Partei für Besserverdiener“'],
    text: `Für wen machen die Grünen Politik? Nach eigener Aussage vor allem für die kommenden Generationen – beim Klimaschutz geht es schließlich um unsere Zukunft. Mit Klimageld, Mindestlohn und Mietpreisbremse wollen sie auch Familien, Mieter und Menschen mit wenig Geld erreichen. In Baden-Württemberg setzt Özdemir außerdem stark auf Wirtschaft, Handwerk und Autoindustrie. Kritiker sagen dagegen, die Grünen seien eine Partei für gut verdienende Städter – denn Klimaschutz, zum Beispiel eine neue Heizung, kann für Menschen mit wenig Geld teuer werden.`,
  },
  {
    nr: 16, folien: '23–24', titel: 'Fazit & Abschluss', zeit: '0:55',
    stichworte: ['3 Punkte: Protest → Regierung · Klima + Soziales · Wählerschaft', 'Umfragen ≈ 15 % · Parteitag ab Fr., 4.12.', 'Wortwolke: Fakt oder Klischee?', 'Danke – Fragen?'],
    text: `Unser Fazit in drei Punkten: Erstens, die Grünen sind aus Protestbewegungen entstanden und heute Regierungspartei – zum Beispiel hier in Baden-Württemberg. Zweitens, ihr Kernthema bleibt der Klimaschutz, den sie mit sozialen Themen verbinden wollen. Drittens, ihre Wähler sind eher gebildet, städtisch und weiblich – um die Jungen müssen sie kämpfen. Aktuell liegen die Grünen in Umfragen bei etwa 15 Prozent, und schon am Freitag beginnt ihr Parteitag in Berlin. [Wortwolke zeigen] Und jetzt zu euren Begriffen vom Anfang: Was davon stimmt – und was ist eher ein Klischee? [kurz diskutieren] Vielen Dank fürs Zuhören! Habt ihr noch Fragen?`,
  },
];

export const quellen = [
  ['Bundeszentrale für politische Bildung (bpb): Parteiprofil „Bündnis 90/Die Grünen“ zur Bundestagswahl 2025 und zur Landtagswahl BW 2026', 'https://www.bpb.de/themen/parteien/wer-steht-zur-wahl/'],
  ['bpb: Hintergrund aktuell – Landtagswahl Baden-Württemberg 2026: Grüne mit den meisten Stimmen', 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/575886/'],
  ['bpb: „Wie wählen junge Menschen?“ (APuZ „Jugend“, 2025)', 'https://www.bpb.de/shop/zeitschriften/apuz/jugend-2025/570141/'],
  ['bpb: Grundgesetzänderung für Verteidigung und Sondervermögen (März 2025)', 'https://www.bpb.de/kurz-knapp/hintergrund-aktuell/560839/'],
  ['Bündnis 90/Die Grünen: Wahlprogramm „Zusammen wachsen“ (2025) – Parteiquelle, Achtung Eigenwerbung!', 'https://www.gruene.de'],
  ['Grüne Baden-Württemberg: Wahlprogramm „Baden-Württemberg kann es“ (2026) – Parteiquelle, Achtung Eigenwerbung!', 'https://www.gruene-bw.de'],
  ['Landesregierung BW: Vorläufiges amtliches Ergebnis der Landtagswahl 2026; „Cem Özdemir ist neuer Ministerpräsident“', 'https://www.baden-wuerttemberg.de'],
  ['Forschungsgruppe Wahlen: Wahlanalyse Landtagswahl BW 2026 (via ZDFheute) und Politbarometer vom 27.11.2026', 'https://www.zdfheute.de'],
  ['Infratest dimap / ARD: Wahlanalyse Bundestagswahl 2025 (u. a. via Statista, taz)', 'https://www.tagesschau.de/wahl/'],
  ['Die Bundeswahlleiterin: Repräsentative Wahlstatistik zur Bundestagswahl 2025', 'https://www.bundeswahlleiterin.de'],
  ['Friedrich-Ebert-Stiftung: Analyse der Bundestagswahl 2025', 'https://www.fes.de'],
  ['ZDFheute, Tagesspiegel, Stuttgarter Zeitung, Berliner Zeitung: Berichte zu Fall Gelbhaar, Urabstimmung 2026, Özdemir-Wahl, Kampagne „Alles auf Ö“', ''],
];

export const abgerufen = '29.11.2026';
