# -*- coding: utf-8 -*-
"""Quellen, Bildnachweise und KI-Medien. Abrufdatum aller Webquellen: 27.11.2026.

check = Pruefweg:
  "direct"  = Seite direkt abgerufen und gelesen
  "search"  = Seite blockiert automatische Abrufe (403/Cloudflare); Inhalt ueber Suchmaschinen-Auszuege
              der Originalseite bzw. offizielle Begleitdokumente geprueft
"""

ACCESS_DATE = "27.11.2026"

INFO_SOURCES = [
    {"inst": "Patronato de la Alhambra y Generalife", "title": "Historia", "url": "https://www.alhambra-patronato.es/descubrir/alhambra-y-generalife/historia", "slides": "1, 3, 6", "check": "direct",
     "use": {"es": "Nazaríes desde 1238; Muhammad V (1362–1391)", "de": "Nasriden ab 1238; Muhammad V. (1362–1391)"}},
    {"inst": "Cabildo de la Catedral de Córdoba", "title": "La historia | Web Oficial Mezquita-Catedral de Córdoba", "url": "https://mezquita-catedraldecordoba.es/descubre-el-monumento/la-historia/", "slides": "5, 12", "check": "direct",
     "use": {"es": "786–788, ampliaciones, 1236, crucero de 1523", "de": "786–788, Erweiterungen, 1236, Querschiff ab 1523"}},
    {"inst": "Real Alcázar de Sevilla", "title": "Historia - Real Alcázar de Sevilla", "url": "https://alcazarsevilla.org/historia/", "slides": "7", "check": "direct",
     "use": {"es": "Palacio mudéjar de Pedro I (mediados del siglo XIV)", "de": "Mudéjar-Palast Peters I. (Mitte 14. Jh.)"}},
    {"inst": "Catedral de Sevilla", "title": "La Giralda | Web Oficial Catedral de Sevilla", "url": "https://www.catedraldesevilla.es/la-catedral/edificio/la-giralda/", "slides": "7, 12", "check": "direct",
     "use": {"es": "Alminar almohade, remate renacentista, Giraldillo", "de": "Almohadisches Minarett, Renaissance-Aufsatz, Giraldillo"}},
    {"inst": "Ayuntamiento de Málaga", "title": "Historia – Alcazaba y Castillo de Gibralfaro", "url": "https://alcazabaygibralfaro.malaga.eu/es/alcazaba/historia/", "slides": "8", "check": "direct",
     "use": {"es": "Obras del siglo XI, reformas nazaríes (Yusuf I, Muhammad V)", "de": "Bauten des 11. Jh., nasridische Umbauten (Yusuf I., Muhammad V.)"}},
    {"inst": "UNESCO World Heritage Centre", "title": "Historic Centre of Cordoba", "url": "https://whc.unesco.org/en/list/313/", "slides": "5", "check": "search",
     "use": {"es": "Mezquita inscrita en 1984, ampliación 1994", "de": "Mezquita 1984 eingetragen, 1994 erweitert"}},
    {"inst": "UNESCO World Heritage Centre", "title": "Alhambra, Generalife and Albayzín, Granada", "url": "https://whc.unesco.org/en/list/314/", "slides": "6", "check": "search",
     "use": {"es": "Inscripción 1984, ampliación 1994", "de": "Eintragung 1984, Erweiterung 1994"}},
    {"inst": "UNESCO World Heritage Centre", "title": "Cathedral, Alcázar and Archivo de Indias in Seville", "url": "https://whc.unesco.org/en/list/383/", "slides": "7", "check": "search",
     "use": {"es": "Inscripción 1987", "de": "Eintragung 1987"}},
    {"inst": "UNESCO Intangible Cultural Heritage", "title": "Flamenco", "url": "https://ich.unesco.org/en/RL/flamenco-00363", "slides": "12", "check": "direct",
     "use": {"es": "Papel esencial del pueblo gitano (2010)", "de": "Wesentliche Rolle der Gitanos (2010)"}},
    {"inst": "Real Academia Española", "title": "Diccionario de la lengua española: aceite, azúcar, aceituna, almohada, alcalde, ojalá, almendra, mesa", "url": "https://dle.rae.es/", "slides": "10, 11", "check": "search",
     "use": {"es": "Etimologías de las ocho palabras", "de": "Etymologien der acht Wörter"}},
    {"inst": "Fundación Pública Andaluza El legado andalusí", "title": "Itinerarios Culturales del Consejo de Europa", "url": "https://www.legadoandalusi.es/itinerarios-culturales-del-consejo-de-europa/", "slides": "12", "check": "direct",
     "use": {"es": "Itinerario Cultural del Consejo de Europa desde 1997", "de": "Kulturroute des Europarats seit 1997"}},
    {"inst": "Instituto Nacional de Estadística (INE)", "title": "España en cifras: Población", "url": "https://ine.es/prodyser/espa_cifras/02_POBLACION.pdf", "slides": "2", "check": "direct",
     "use": {"es": "Andalucía: 8.676.713 habitantes (1-1-2025)", "de": "Andalusien: 8.676.713 Einwohner (1.1.2025)"}},
    {"inst": "Boletín Oficial del Estado (BOE)", "title": "Ley Orgánica 2/2007, de reforma del Estatuto de Autonomía para Andalucía", "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2007-5825", "slides": "2", "check": "direct",
     "use": {"es": "Art. 2: ocho provincias · Art. 4: capital Sevilla", "de": "Art. 2: acht Provinzen · Art. 4: Hauptstadt Sevilla"}},
    {"inst": "Agencia Espacial Europea (ESA)", "title": "El estrecho de Gibraltar", "url": "https://www.esa.int/Space_in_Member_States/Spain/El_estrecho_de_Gibraltar", "slides": "2", "check": "search",
     "use": {"es": "Anchura mínima: unos 13 km (Tarifa–Cires)", "de": "Engste Stelle: rund 13 km (Tarifa–Cires)"}},
    {"inst": "Encyclopaedia Britannica", "title": "Caliphate of Córdoba", "url": "https://www.britannica.com/place/Caliphate-of-Cordoba", "slides": "3", "check": "search",
     "use": {"es": "Califato: 929–1031", "de": "Kalifat: 929–1031"}},
    {"inst": "Universidad de Granada, Miscelánea de Estudios Árabes y Hebraicos", "title": "Averroes (1126-1198) y Maimónides (1135-1204), dos glorias de Córdoba", "url": "https://revistaseug.ugr.es/index.php/meahhebreo/article/view/13295", "slides": "11", "check": "search",
     "use": {"es": "Fechas de Averroes y Maimónides", "de": "Lebensdaten von Averroes und Maimonides"}},
    {"inst": "Real Academia de la Historia", "title": "Diccionario Biográfico Español: Maimónides", "url": "https://dbe.rah.es/biografias/12679/maimonides", "slides": "11", "check": "search",
     "use": {"es": "Biografía; monumento de Córdoba (1964)", "de": "Biografie; Denkmal in Córdoba (1964)"}},
    {"inst": "Consejo Superior de Investigaciones Científicas (CSIC)", "title": "Acequias de careo de Sierra Nevada (Digital.CSIC)", "url": "https://digital.csic.es/bitstream/10261/273472/1/Careos.pdf", "slides": "9", "check": "search",
     "use": {"es": "Acequias de época andalusí todavía en uso", "de": "Acequias aus maurischer Zeit noch in Betrieb"}},
    {"inst": "Natural Earth", "title": "Free vector and raster map data (1:10m)", "url": "https://www.naturalearthdata.com/", "slides": "2, 3", "check": "direct",
     "use": {"es": "Datos de los mapas (dominio público)", "de": "Kartendaten (gemeinfrei)"}},
]

# Fotos: key = Dateiname in 05_Assets/Originalfotografien (ohne Endung)
PHOTOS = [
    {"key": "S01_T2_alhambra_sierra_nevada", "slides": "1", "subject": {"es": "La Alhambra y la Sierra Nevada", "de": "Alhambra und Sierra Nevada"}},
    {"key": "S05_M3_mezquita_arcos", "slides": "5", "subject": {"es": "Sala de oración de la Mezquita-Catedral de Córdoba", "de": "Gebetssaal der Mezquita-Catedral von Córdoba"}},
    {"key": "S05_M4_mezquita_capilla", "slides": "5", "subject": {"es": "Arcos islámicos y capilla cristiana, Córdoba", "de": "Islamische Bögen und christliche Kapelle, Córdoba"}},
    {"key": "S06_L2_patio_leones", "slides": "6", "subject": {"es": "Patio de los Leones, Alhambra", "de": "Löwenhof, Alhambra"}},
    {"key": "S06_D1_cupula_dos_hermanas", "slides": "6", "subject": {"es": "Cúpula de mocárabes, Sala de las Dos Hermanas", "de": "Muqarnas-Kuppel, Saal der zwei Schwestern"}},
    {"key": "S07_G1_giralda", "slides": "7", "subject": {"es": "La Giralda, Sevilla", "de": "Giralda, Sevilla"}},
    {"key": "S07_A1_patio_doncellas", "slides": "7", "subject": {"es": "Patio de las Doncellas, Real Alcázar de Sevilla", "de": "Patio de las Doncellas, Real Alcázar von Sevilla"}},
    {"key": "S08_K4_malaga_teatro_alcazaba", "slides": "8", "subject": {"es": "Teatro romano y Alcazaba de Málaga", "de": "Römisches Theater und Alcazaba von Málaga"}},
    {"key": "S09_N1_noria_albolafia", "slides": "9", "subject": {"es": "Noria de la Albolafia, Córdoba", "de": "Noria de la Albolafia, Córdoba"}},
    {"key": "S09_Q1_patio_acequia", "slides": "9", "subject": {"es": "Patio de la Acequia, Generalife", "de": "Patio de la Acequia, Generalife"}},
    {"key": "S11_AV1_averroes", "slides": "11", "subject": {"es": "Estatua de Averroes, Córdoba", "de": "Averroes-Statue, Córdoba"}},
    {"key": "S11_AST_astrolabio", "slides": "11", "subject": {"es": "Astrolabio andalusí, Toledo 1067 (Museo Arqueológico Nacional)", "de": "Andalusisches Astrolabium, Toledo 1067 (Museo Arqueológico Nacional)"}},
    {"key": "S11_MA1_maimonides", "slides": "11", "subject": {"es": "Estatua de Maimónides, Córdoba", "de": "Maimonides-Statue, Córdoba"}},
    {"key": "S12_O1_naranjos_campanario", "slides": "12", "subject": {"es": "Patio de los Naranjos y campanario, Córdoba", "de": "Orangenhof und Glockenturm, Córdoba"}},
]
# nicht in den Folien verwendet, aber als Reserve im Asset-Ordner:
RESERVE_PHOTOS = ["S06_L1_fuente_leones", "S12_O2_olivar", "S13_T3_alhambra_alcazaba"]

AI_MEDIA = [
    {"file": "KI_01_leitmotiv_arcos_luz.jpg", "slides": "13 (Farbwelt der gesamten Präsentation)", "model": "GPT Image 2.6 (gpt_image_2_6), quality high, 2K, 16:9",
     "job": "d6287bca-ddb1-4243-bc78-8d014badfcee", "label": {"es": "Imagen atmosférica generada por IA", "de": "KI-generiertes Stimmungsbild"}, "ref": None},
    {"file": "KI_04_reconstruccion_zoco_cordoba_950.jpg", "slides": "4", "model": "GPT Image 2.6 (gpt_image_2_6), quality high, 2K, 16:9",
     "job": "3827816f-2186-4e7d-99a3-bd605aaab574", "label": {"es": "Reconstrucción histórica generada por IA", "de": "KI-generierte historische Rekonstruktion"}, "ref": "KI_01 (nur Farbe und Licht)"},
    {"file": "KI_08_reconstruccion_malaga_nazari.jpg", "slides": "8", "model": "GPT Image 2.6 (gpt_image_2_6), quality high, 2K, 16:9",
     "job": "b94d7c80-eea5-4e4e-8eaa-3a9c2924aa7c", "label": {"es": "Reconstrucción histórica generada por IA", "de": "KI-generierte historische Rekonstruktion"}, "ref": "KI_01 (nur Farbe und Licht)"},
    {"file": "KI_09_ilustracion_riego_base.jpg", "slides": "9", "model": "GPT Image 2.6 (gpt_image_2_6), quality high, 2K, 16:9",
     "job": "3f21f92d-9df5-4c26-9b59-9b45052ef187", "label": {"es": "Ilustración generada por IA (esquema simplificado)", "de": "KI-generierte Illustration (vereinfachtes Schema)"}, "ref": "KI_01 (nur Farbe und Licht)"},
]
REJECTED_AI = [
    {"file": "KI_verworfen_cinematic_studio_2_5.jpg", "model": "Cinema Studio Image 2.5 (cinematic_studio_2_5), 2K, 16:9", "job": "24c46d81-4968-4475-9ee9-eca80a15999f",
     "reason": "Modell ignorierte den Prompt (leere Betonhalle statt andalusischer Bögen) – nicht verwendet."},
]
