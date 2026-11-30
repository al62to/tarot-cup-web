// Sprachen und Adressen der Website an einer Stelle (AP-SPR2). Ohne Abhängigkeiten, damit auch die Werkzeuge in tools/
// (etwa tools/texte_einspielen.mjs) sie lesen können, ohne die Texte zu laden.
//
// Je Seite die Adresse in jeder Sprache, in der es sie gibt. Deutsch ohne Vorsilbe, die anderen Sprachen unter
// /<code>/. Die Adressen sind in der jeweiligen Sprache gewählt (Suchbegriffe aus AP-SPR2, Teil A). Fehlt eine
// Sprache bei einer Seite, gibt es die Seite in dieser Sprache nicht; hreflang nennt dann nur die vorhandenen.

// Reihenfolge = Reihenfolge im Sprachumschalter.
export const SPRACHEN = ['de', 'tr', 'en', 'es', 'bs', 'hr', 'sr', 'ro', 'pt', 'fr', 'id', 'hi'];

// Ziel von hreflang="x-default": Englisch ist die Sprache für alle übrigen Länder.
export const STANDARD_SPRACHE = 'en';

// Sprachnamen in eigener Schreibweise (Sprachumschalter, Links zwischen den Fassungen) und als Kürzel.
export const SPRACHNAMEN = {
  de: 'Deutsch', tr: 'Türkçe', en: 'English', es: 'Español', bs: 'Bosanski', hr: 'Hrvatski', sr: 'Srpski',
  ro: 'Română', pt: 'Português', fr: 'Français', id: 'Bahasa Indonesia', hi: 'हिन्दी',
};
export const SPRACHKUERZEL = {
  de: 'DE', tr: 'TR', en: 'EN', es: 'ES', bs: 'BS', hr: 'HR', sr: 'SR', ro: 'RO', pt: 'PT', fr: 'FR', id: 'ID', hi: 'HI',
};

// Open Graph: og:locale je Sprache (Deutsch zusätzlich de_AT wie bisher). Spanisch seit AP-WS1 es_MX (Text neutral für
// Lateinamerika, Mexiko erster Markt; Entscheidung PL/Ali 27.11.2026).
export const OG_LOCALE = {
  de: 'de_DE', tr: 'tr_TR', en: 'en_US', es: 'es_MX', bs: 'bs_BA', hr: 'hr_HR', sr: 'sr_RS', ro: 'ro_RO',
  pt: 'pt_BR', fr: 'fr_FR', id: 'id_ID', hi: 'hi_IN',
};
export const OG_LOCALE_ZUSATZ = { de: ['de_AT'] };

export const ADRESSEN = {
  start: { de: '/', tr: '/tr/', en: '/en/', es: '/es/',
    bs: '/bs/', hr: '/hr/', sr: '/sr/', ro: '/ro/', pt: '/pt/', fr: '/fr/', id: '/id/', hi: '/hi/',
  },
  tarot: { de: '/tarot/', tr: '/tr/tarot/', en: '/en/tarot/', es: '/es/tarot/',
    bs: '/bs/tarot/', hr: '/hr/tarot/', sr: '/sr/tarot/', ro: '/ro/tarot/', pt: '/pt/tarot/', fr: '/fr/tarot/', id: '/id/tarot/', hi: '/hi/tarot/',
  },
  kaffeesatz: { de: '/kaffeesatz-lesen/', tr: '/tr/kahve-fali/', en: '/en/coffee-cup-reading/', es: '/es/lectura-de-posos-de-cafe/',
    bs: '/bs/gledanje-u-soljicu/', hr: '/hr/gledanje-u-salicu/', sr: '/sr/gledanje-u-solju/', ro: '/ro/ghicit-in-cafea/', pt: '/pt/leitura-da-borra-de-cafe/', fr: '/fr/lire-le-marc-de-cafe/', id: '/id/membaca-ampas-kopi/', hi: '/hi/coffee-reading/',
  },
  // Themenseite Traumdeutung (AP-WT2): Knoten für alle Traum-Seiten, wie Tarot und Kaffeesatz lesen. Die Adresse trägt
  // den Hauptbegriff des Landes (Texte in src/daten/texte/traum.mjs).
  traum: { de: '/traumdeutung/', tr: '/tr/ruya-tabirleri/', en: '/en/dream-interpretation/', es: '/es/significado-de-los-suenos/',
    bs: '/bs/tumacenje-snova/', hr: '/hr/tumacenje-snova/', sr: '/sr/tumacenje-snova/', ro: '/ro/interpretarea-viselor/', pt: '/pt/significado-dos-sonhos/', fr: '/fr/interpretation-des-reves/', id: '/id/arti-mimpi/', hi: '/hi/dream-interpretation/',
  },
  sogehts: { de: '/so-gehts/', tr: '/tr/nasil-kullanilir/', en: '/en/how-it-works/', es: '/es/como-funciona/',
    bs: '/bs/kako-funkcionise/', hr: '/hr/kako-funkcionira/', sr: '/sr/kako-funkcionise/', ro: '/ro/cum-functioneaza/', pt: '/pt/como-funciona/', fr: '/fr/comment-ca-marche/', id: '/id/cara-kerja/', hi: '/hi/how-it-works/',
  },
  fragen: { de: '/fragen/', tr: '/tr/sorular/', en: '/en/faq/', es: '/es/preguntas/',
    bs: '/bs/pitanja/', hr: '/hr/pitanja/', sr: '/sr/pitanja/', ro: '/ro/intrebari/', pt: '/pt/perguntas/', fr: '/fr/questions/', id: '/id/pertanyaan/', hi: '/hi/faq/',
  },
  ueber: { de: '/ueber-tarot-cup/', tr: '/tr/hakkinda/', en: '/en/about/', es: '/es/acerca-de/',
    bs: '/bs/o-nama/', hr: '/hr/o-nama/', sr: '/sr/o-nama/', ro: '/ro/despre/', pt: '/pt/sobre/', fr: '/fr/a-propos/', id: '/id/tentang/', hi: '/hi/about/',
  },
  bildnachweis: {
    de: '/bildnachweis-und-lizenzen/', tr: '/tr/gorsel-kaynaklari-ve-lisanslar/',
    en: '/en/image-credits-and-licenses/', es: '/es/creditos-de-imagenes-y-licencias/',
    bs: '/bs/izvori-slika-i-licence/', hr: '/hr/izvori-slika-i-licence/', sr: '/sr/izvori-slika-i-licence/', ro: '/ro/surse-imagini-si-licente/', pt: '/pt/creditos-de-imagens-e-licencas/', fr: '/fr/credits-images-et-licences/', id: '/id/kredit-gambar-dan-lisensi/', hi: '/hi/image-credits-and-licenses/',
  },
  // Rechtstexte: nur die gültige Fassung (seit AP-40D keine Seiten einzelner Fassungen /<text>/<nummer>/ mehr).
  datenschutz: { de: '/datenschutz/', tr: '/tr/gizlilik/', en: '/en/privacy/', es: '/es/privacidad/',
    bs: '/bs/privatnost/', hr: '/hr/privatnost/', sr: '/sr/privatnost/', ro: '/ro/confidentialitate/', pt: '/pt/privacidade/', fr: '/fr/confidentialite/', id: '/id/privasi/', hi: '/hi/privacy/',
  },
  nutzungsbedingungen: { de: '/nutzungsbedingungen/', tr: '/tr/kullanim-kosullari/', en: '/en/terms/', es: '/es/condiciones-de-uso/',
    bs: '/bs/uslovi-koristenja/', hr: '/hr/uvjeti-koristenja/', sr: '/sr/uslovi-koriscenja/', ro: '/ro/termeni-de-utilizare/', pt: '/pt/termos-de-uso/', fr: '/fr/conditions-d-utilisation/', id: '/id/ketentuan-penggunaan/', hi: '/hi/terms/',
  },
  // Übersicht aller Erklärseiten (AP-25E). Gebaut wird sie nur in Sprachen mit mindestens einer Erklärseite, die live
  // ist (src/daten/erklaer.mjs, uebersichtSprachen); eine weitere Sprache bekommt hier ihre Adresse.
  wissen: { de: '/wissen/', tr: '/tr/bilgi/', en: '/en/learn/', es: '/es/aprende/', pt: '/pt/aprenda/' },
  // Erklärseiten (AP-25). Weitere Sprachen trägt die Hauptsitzung nach, sobald die Übersetzung da ist; en, es und pt seit
  // AP-WS1 (Suchbegriffe: deutung-unterlagen/arbeit/apws1/suche/).
  kaffeeHerkunft: { de: '/kaffeesatz-lesen/herkunft/', tr: '/tr/kahve-fali/tarihi/', en: '/en/coffee-cup-reading/origin/', es: '/es/lectura-de-posos-de-cafe/origen/', pt: '/pt/leitura-da-borra-de-cafe/origem/' },
  kaffeeZubereitung: { de: '/kaffeesatz-lesen/tuerkischen-kaffee-zubereiten/', tr: '/tr/kahve-fali/turk-kahvesi-yapimi/' },
  kaffeeBrauchtum: { de: '/kaffeesatz-lesen/brauchtum/', tr: '/tr/kahve-fali/gelenekler/' },
  kaffeeZeichen: { de: '/kaffeesatz-lesen/zeichen/', tr: '/tr/kahve-fali/semboller/' },
  tarotGeschichte: { de: '/tarot/geschichte/', tr: '/tr/tarot/tarihi/', en: '/en/tarot/history/', es: '/es/tarot/historia/', pt: '/pt/tarot/historia/' },
  tarotArkana: { de: '/tarot/grosse-und-kleine-arkana/', tr: '/tr/tarot/buyuk-ve-kucuk-arkana/', en: '/en/tarot/major-and-minor-arcana/', es: '/es/tarot/arcanos-mayores-y-menores/', pt: '/pt/tarot/arcanos-maiores-e-menores/' },
  tarotFarben: { de: '/tarot/vier-farben/', tr: '/tr/tarot/dort-takim/', en: '/en/tarot/tarot-suits/', es: '/es/tarot/palos-del-tarot/', pt: '/pt/tarot/naipes-do-taro/' },
  tarotUmgekehrt: { de: '/tarot/umgekehrte-karten/', tr: '/tr/tarot/ters-kartlar/', en: '/en/tarot/reversed-tarot-cards/', es: '/es/tarot/cartas-invertidas/', pt: '/pt/tarot/cartas-invertidas/' },
  tarotSmith: { de: '/tarot/pamela-colman-smith/', tr: '/tr/tarot/pamela-colman-smith/', en: '/en/tarot/pamela-colman-smith/', es: '/es/tarot/pamela-colman-smith/', pt: '/pt/tarot/pamela-colman-smith/' },
  traumGeschichte: { de: '/traumdeutung-geschichte/', tr: '/tr/ruya-tabirinin-tarihi/', en: '/en/history-of-dream-interpretation/', es: '/es/historia-de-la-interpretacion-de-los-suenos/', pt: '/pt/historia-da-interpretacao-dos-sonhos/' },
  traumErinnern: { de: '/traeume-erinnern/', tr: '/tr/ruyalari-hatirlamak/', en: '/en/how-to-remember-dreams/', es: '/es/como-recordar-los-suenos/', pt: '/pt/como-lembrar-dos-sonhos/' },
  traumSymbole: { de: '/traumsymbole/', tr: '/tr/ruya-sembolleri/', en: '/en/dream-symbols/', es: '/es/simbolos-de-los-suenos/', pt: '/pt/simbolos-dos-sonhos/' },
  traumWelt: { de: '/wovon-die-welt-traeumt/', tr: '/tr/dunya-ne-ruya-goruyor/', en: '/en/what-the-world-dreams-about/', es: '/es/que-suena-el-mundo/', pt: '/pt/com-o-que-o-mundo-sonha/' },
  mondPhasen: { de: '/mondphasen/', tr: '/tr/ay-evreleri/' },
  mondBrauchtum: { de: '/neumond-und-vollmond/', tr: '/tr/yeni-ay-ve-dolunay/' },
  frageStellen: { de: '/gute-frage-stellen/', tr: '/tr/iyi-bir-soru-sormak/' },
  vergleich: { de: '/kaffeesatz-tarot-traum/', tr: '/tr/kahve-fali-tarot-ve-ruya/' },
  deutungKann: { de: '/was-eine-deutung-kann/', tr: '/tr/yorum-neyi-yapabilir/', en: '/en/what-a-reading-can-do/', es: '/es/lo-que-puede-una-lectura/', pt: '/pt/o-que-uma-leitura-pode-fazer/' },
  // Nur Deutsch; die anderen Sprachen verlinken darauf mit übersetzter Beschriftung.
  offenlegung: { de: '/offenlegung/' },
  // Nur Portugiesisch (AP-AS2): Kurzfassung der Folgenabschätzung mit Meldekanal (ECA Digital), src/daten/avaliacao.mjs.
  avaliacao: { pt: '/pt/avaliacao-de-impacto/' },
  // Kurzlink und 404: je eine Seite für alle Sprachen (Teile je Sprache mit lang).
  app: { de: '/app/' },
  404: { de: '/404.html' },
};

// Schlüssel einer Seite zu einer Adresse (ohne Sprungmarke), oder null.
export function schluesselVon(pfad) {
  for (const [schluessel, adressen] of Object.entries(ADRESSEN)) {
    if (Object.values(adressen).includes(pfad)) return schluessel;
  }
  return null;
}

// Adresse derselben Seite in einer anderen Sprache. Sprungmarken (#…) bleiben. Gibt es die Seite in der Zielsprache
// nicht, bleibt die Adresse, wie sie ist (zum Beispiel /offenlegung/).
export function adresseIn(pfad, sprache) {
  const [ohne, marke] = pfad.split('#');
  const schluessel = schluesselVon(ohne);
  const ziel = schluessel ? ADRESSEN[schluessel][sprache] : null;
  if (!ziel) return pfad;
  return marke === undefined ? ziel : `${ziel}#${marke}`;
}

export const startVon = (sprache) => ADRESSEN.start[sprache];
