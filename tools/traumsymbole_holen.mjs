// Holt Namen und Linienformen der Traumsymbole, die auf der Themenseite Traumdeutung stehen (AP-WT2), aus dem
// Code-Repo der App und schreibt sie nach src/daten/traum_symbole.json. So zeigt die Website dieselben Namen und
// dieselben Formen (Raster 28 x 28, Linie 1,5) wie die App; die kurzen Sätze dazu stehen in src/daten/texte/traum.mjs.
// Welche Symbole gebraucht werden, liest das Skript aus den Abschnitten "symbole" aller Sprachen in traum.mjs.
// Quelle ist ein Stand im Git des Code-Repos (Standard origin/main, also das freigegebene 0.20.0), nicht der
// Arbeitsordner, weil dort gerade ein anderer Zweig ausgecheckt sein kann.
// Aufruf (aus tarot-cup-web): node tools/traumsymbole_holen.mjs [--stand origin/main] [--repo ../deutung]
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { traum } from '../src/daten/texte/traum.mjs';

const WURZEL = join(dirname(fileURLToPath(import.meta.url)), '..');
const argumente = process.argv.slice(2);
const wert = (name, standard) => {
  const stelle = argumente.indexOf(name);
  return stelle >= 0 ? argumente[stelle + 1] : standard;
};
const STAND = wert('--stand', 'origin/main');
// Standard: das Code-Repo neben tarot-cup-web (~/Projekte/TarotCup/deutung); aus einem Arbeitsbaum mit --repo angeben.
const REPO = resolve(wert('--repo', join(WURZEL, '..', 'deutung')));
const git = (pfad) => execFileSync('git', ['-C', REPO, 'show', `${STAND}:${pfad}`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

const daten = JSON.parse(git('daten/traum_symbole.json'));
const nachId = new Map(daten.symbole.map((symbol) => [symbol.id, symbol]));
const formen = {};
for (const datei of git('app/werkzeuge/traumformen/').split('\n').filter((zeile) => zeile.endsWith('.json'))) {
  Object.assign(formen, JSON.parse(git(`app/werkzeuge/traumformen/${datei}`)));
}

const ids = [...new Set(Object.values(traum).flatMap((texte) => texte.abschnitte.filter((a) => a.art === 'symbole').flatMap((a) => a.symbole.map((s) => s.id))))];
const symbole = ids.map((id) => {
  const symbol = nachId.get(id);
  if (!symbol) throw new Error(`${id} fehlt in daten/traum_symbole.json (${STAND})`);
  if (!formen[id]) throw new Error(`${id} hat keine Linienform in app/werkzeuge/traumformen (${STAND})`);
  return { id, name: symbol.name, pfade: formen[id].pfade };
});

const ziel = join(WURZEL, 'src', 'daten', 'traum_symbole.json');
writeFileSync(ziel, `${JSON.stringify({
  _hinweis: 'Erzeugt mit node tools/traumsymbole_holen.mjs aus dem Code-Repo der App (daten/traum_symbole.json, app/werkzeuge/traumformen). Nicht von Hand ändern.',
  quelle: { stand: STAND, version: daten.version, datum: daten.stand, symbole_gesamt: daten.symbole.length },
  symbole,
}, null, 2)}\n`, 'utf8');
console.log(`${symbole.length} Symbole aus ${STAND} (Version ${daten.version}, ${daten.symbole.length} Symbole gesamt) nach ${ziel}`);
