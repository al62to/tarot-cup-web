// Fremdsprachige Wörter und Namen, die im fertigen Bau ein lang-Attribut bekommen (tools/sprache_setzen.mjs), damit
// die Sprachausgabe sie richtig liest. "nur": nur auf Seiten dieser Sprachen (türkische Wörter auf deutschen Seiten).
// Die türkischen Begriffe kommen aus den Textdateien (Feld tuerkischeBegriffe, je Sprache; Englisch und Spanisch
// übernehmen das Feld aus dem Deutschen, tools/texte_einspielen.mjs).
import { kaffeesatz } from './texte/kaffeesatz.mjs';
import { tarot } from './texte/tarot.mjs';
import { traum } from './texte/traum.mjs';
import { erklaerKaffeesatz } from './texte/erklaer_kaffeesatz.mjs';
import { erklaerTarot } from './texte/erklaer_tarot.mjs';
import { erklaerTraum } from './texte/erklaer_traum.mjs';
import { erklaerMond } from './texte/erklaer_mond.mjs';
import { erklaerAllgemein } from './texte/erklaer_allgemein.mjs';

const fest = [
  { text: 'Google Play', lang: 'en' },
  { text: 'GitHub Pages', lang: 'en' },
  { text: 'SIL Open Font License', lang: 'en' },
  { text: 'Wikimedia Commons', lang: 'en' },
  // Sprachnamen in der jeweils anderen Sprache.
  { text: 'Türkçe', lang: 'tr', nur: ['de', 'en', 'es', 'bs', 'hr', 'sr', 'ro', 'pt', 'fr', 'id', 'hi'] },
  { text: 'Deutsch', lang: 'de', nur: ['tr', 'en', 'es', 'bs', 'hr', 'sr', 'ro', 'pt', 'fr', 'id', 'hi'] },
  { text: 'English', lang: 'en', nur: ['de', 'tr', 'es', 'bs', 'hr', 'sr', 'ro', 'pt', 'fr', 'id', 'hi'] },
  { text: 'Español', lang: 'es', nur: ['de', 'tr', 'en', 'bs', 'hr', 'sr', 'ro', 'pt', 'fr', 'id', 'hi'] },
  { text: 'Bosanski', lang: 'bs', nur: ['de', 'tr', 'en', 'es', 'hr', 'sr', 'ro', 'pt', 'fr', 'id', 'hi'] },
  { text: 'Hrvatski', lang: 'hr', nur: ['de', 'tr', 'en', 'es', 'bs', 'sr', 'ro', 'pt', 'fr', 'id', 'hi'] },
  { text: 'Srpski', lang: 'sr', nur: ['de', 'tr', 'en', 'es', 'bs', 'hr', 'ro', 'pt', 'fr', 'id', 'hi'] },
  { text: 'Română', lang: 'ro', nur: ['de', 'tr', 'en', 'es', 'bs', 'hr', 'sr', 'pt', 'fr', 'id', 'hi'] },
  { text: 'Português', lang: 'pt', nur: ['de', 'tr', 'en', 'es', 'bs', 'hr', 'sr', 'ro', 'fr', 'id', 'hi'] },
  { text: 'Français', lang: 'fr', nur: ['de', 'tr', 'en', 'es', 'bs', 'hr', 'sr', 'ro', 'pt', 'id', 'hi'] },
  { text: 'Bahasa Indonesia', lang: 'id', nur: ['de', 'tr', 'en', 'es', 'bs', 'hr', 'sr', 'ro', 'pt', 'fr', 'hi'] },
  { text: 'हिन्दी', lang: 'hi', nur: ['de', 'tr', 'en', 'es', 'bs', 'hr', 'sr', 'ro', 'pt', 'fr', 'id'] },
  { text: 'Offenlegung', lang: 'de', nur: ['tr', 'en', 'es', 'bs', 'hr', 'sr', 'ro', 'pt', 'fr', 'id', 'hi'] },
  // Deutsche Namen im Wortlaut der englischen und spanischen Rechtstexte (Behörde, Anschrift; AP-SPR2).
  { text: 'Datenschutzbehörde', lang: 'de', nur: ['en', 'es', 'bs', 'hr', 'sr', 'ro', 'pt', 'fr', 'id', 'hi'] },
  { text: 'Bundesstraße', lang: 'de', nur: ['en', 'es', 'bs', 'hr', 'sr', 'ro', 'pt', 'fr', 'id', 'hi'] },
  { text: 'kısmet', lang: 'tr', nur: ['de', 'en', 'es', 'bs', 'hr', 'sr', 'ro', 'pt', 'fr', 'id', 'hi'] },
  { text: 'Kısmet', lang: 'tr', nur: ['de', 'en', 'es', 'bs', 'hr', 'sr', 'ro', 'pt', 'fr', 'id', 'hi'] },
  { text: 'Österreich', lang: 'de', nur: ['tr', 'en', 'es', 'bs', 'hr', 'sr', 'ro', 'pt', 'fr', 'id', 'hi'] },
  { text: 'Höchst', lang: 'de', nur: ['en', 'es', 'bs', 'hr', 'sr', 'ro', 'pt', 'fr', 'id', 'hi'] },
  // Standort des Servers in den Rechtstexten 1.7 (AP-31): Eigenname, in mehreren Übersetzungen in deutscher Schreibung.
  { text: 'Nürnberg', lang: 'de', nur: ['tr', 'en', 'es', 'ro', 'pt', 'fr', 'id', 'hi'] },
  // bs, hr, sr beugen den Namen („u Nürnbergu“)
  { text: 'Nürnbergu', lang: 'de', nur: ['bs', 'hr', 'sr'] },
];

const tuerkisch = ['de', 'en', 'es', 'bs', 'hr', 'sr', 'ro', 'pt', 'fr', 'id', 'hi'].flatMap((sprache) =>
  [...(kaffeesatz[sprache]?.tuerkischeBegriffe ?? []), ...(tarot[sprache]?.tuerkischeBegriffe ?? []), ...(traum[sprache]?.tuerkischeBegriffe ?? []),
    // Erklärseiten (AP-25): Feld tuerkischeBegriffe je Seite.
    ...[erklaerKaffeesatz, erklaerTarot, erklaerTraum, erklaerMond, erklaerAllgemein].flatMap((modul) =>
      Object.values(modul[sprache] ?? {}).flatMap((seite) => seite?.tuerkischeBegriffe ?? [])),
  ].map((text) => ({ text, lang: 'tr', nur: [sprache] })));

// Fremdsprachige Teile in den übersetzten Erklärseiten (AP-WS1, Feld fremdeBegriffe aus tools/erklaer_einspielen.mjs):
// deutsche und türkische Titel und Namen in den Quellen, nur auf Seiten der jeweiligen Sprache. Seit AP-BL1 in allen
// Sprachen (Suchformen wie „sonhar com …“ auf der Seite „Wovon die Welt träumt“).
const fremd = ['de', 'tr', 'en', 'es', 'pt', 'bs', 'hr', 'sr', 'ro', 'fr', 'id', 'hi'].flatMap((sprache) =>
  [erklaerKaffeesatz, erklaerTarot, erklaerTraum, erklaerMond, erklaerAllgemein].flatMap((modul) =>
    Object.values(modul[sprache] ?? {}).flatMap((seite) => seite?.fremdeBegriffe ?? []))
    .map(({ text, lang }) => ({ text, lang, nur: [sprache] })));

// Gleiche Begriffe zusammenfassen (Sprachen der Seiten vereinigt); längere Begriffe zuerst, damit ein ganzer Satz vor
// einem Teil daraus greift.
const zusammen = new Map();
for (const eintrag of [...fest, ...tuerkisch, ...fremd]) {
  const schluessel = `${eintrag.text}|${eintrag.lang}`;
  const vorher = zusammen.get(schluessel);
  if (!vorher) zusammen.set(schluessel, { ...eintrag });
  else if (vorher.nur && eintrag.nur) vorher.nur = [...new Set([...vorher.nur, ...eintrag.nur])];
  else vorher.nur = undefined;
}
export const begriffe = [...zusammen.values()].sort((a, b) => b.text.length - a.text.length);
