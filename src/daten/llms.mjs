// Inhalt von /llms.txt (Deutsch) und /<sprache>/llms.txt (Türkisch, Englisch, Spanisch) nach dem Format von
// llmstxt.org: Überschrift, ein Absatz als Zitat, kurze Angaben, was die App ist und was nicht, dann die wichtigsten
// Seiten mit ihrer Beschreibung. Nur Seiten im Index; die rechtlichen Seiten tragen noindex und stehen nicht darin
// (AP-W3). Am Ende die Links zu llms.txt in den anderen Sprachen, mit dem Sprachnamen in eigener Schreibweise (AP-SPR2).
import { seite, store } from './seite.mjs';
import { SEITEN } from './seiten.mjs';
import { start } from './texte/start.mjs';
import { llmsTexte } from './texte/llms.mjs';
import { SPRACHNAMEN, startVon } from './adressen.mjs';

function wissenZeilen(sprache, T, link) {
  const liste = SEITEN.filter((eintrag) => eintrag.erklaer && eintrag.sprache === sprache && eintrag.index)
    .sort((a, b) => a.erklaer.nr - b.erklaer.nr);
  if (!liste.length) return [];
  if (!T.wissen) throw new Error(`llms.txt: Überschrift „wissen“ fehlt für ${sprache} (src/daten/texte/llms.mjs)`);
  // Zuerst die Übersicht /wissen/ (AP-25E), wo es sie gibt, dann die Seiten.
  const uebersicht = SEITEN.some((eintrag) => eintrag.schluessel === 'wissen' && eintrag.sprache === sprache) ? ['wissen'] : [];
  return [`## ${T.wissen}`, ...[...uebersicht, ...liste.map((eintrag) => eintrag.schluessel)].map(link), ''];
}

export const llmsPfad = (sprache) => `${startVon(sprache)}llms.txt`;

export function llmsText(sprache) {
  const T = llmsTexte[sprache];
  const link = (schluessel) => {
    const eintrag = SEITEN.find((kandidat) => kandidat.schluessel === schluessel && kandidat.sprache === sprache);
    if (!eintrag.index) throw new Error(`llms.txt: ${eintrag.pfad} ist nicht im Index`);
    return `- [${eintrag.titel}](${seite.adresse}${eintrag.pfad}): ${eintrag.beschreibung}`;
  };
  const zeilen = [
    `# ${seite.name}`,
    '',
    `> ${start[sprache].wasIst.text}`,
    '',
    ...T.angaben.map((angabe) => `- ${angabe}`),
    ...(store.oeffentlich ? [`- ${T.store}: ${store.adresse}`] : []),
    '',
    `## ${T.seiten}`,
    // Traumdeutung (AP-WT2) nur, wo es die Themenseite schon gibt.
    ...['start', 'tarot', 'kaffeesatz', 'traum', 'sogehts', 'fragen', 'ueber']
      .filter((schluessel) => SEITEN.some((kandidat) => kandidat.schluessel === schluessel && kandidat.sprache === sprache)).map(link),
    '',
    // Erklärseiten (AP-25), in der Reihenfolge des Auftrags; nur die, die es in der Sprache gibt.
    ...wissenZeilen(sprache, T, link),
    `## ${T.weitereSprachen}`,
    ...seite.sprachen.filter((andere) => andere !== sprache).map((andere) => `- [${SPRACHNAMEN[andere]}](${seite.adresse}${llmsPfad(andere)})`),
    '',
  ];
  return zeilen.join('\n');
}
