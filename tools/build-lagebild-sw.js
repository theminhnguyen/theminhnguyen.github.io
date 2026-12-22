// Trägt alle Dateien von lagebild/ samt Prüfsumme in lagebild/sw.js ein.
// Ändert sich eine Datei, ändert sich die Fassung, und installierte Apps laden sie nach.
// Läuft im Deploy-Workflow; lokal: node tools/build-lagebild-sw.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..', 'lagebild');
const liste = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? liste(path.join(d, e.name)) : [path.join(d, e.name)]));
const dateien = liste(ROOT).map((f) => path.relative(ROOT, f).split(path.sep).join('/'))
  .filter((f) => f !== 'sw.js' && !/(^|\/)\.|LICENSE/.test(f)).sort();

const sw = path.join(ROOT, 'sw.js');
const vorlage = fs.readFileSync(sw, 'utf8');
const rahmen = /\/\* <erzeugt> \*\/[\s\S]*?\/\* <\/erzeugt> \*\//;
if (!rahmen.test(vorlage)) throw new Error('Markierung in lagebild/sw.js fehlt');

const h = crypto.createHash('sha256').update(vorlage.replace(rahmen, ''));
for (const f of dateien) h.update(f).update(fs.readFileSync(path.join(ROOT, f)));
const fassung = h.digest('hex').slice(0, 10);
const eintraege = dateien.map((f) => (f === 'index.html' ? './' : f));

fs.writeFileSync(sw, vorlage.replace(rahmen, `/* <erzeugt> */\nconst FASSUNG = '${fassung}';\nconst DATEIEN = ${JSON.stringify(eintraege, null, 2)};\n/* </erzeugt> */`));
console.log(`lagebild: Fassung ${fassung}, ${dateien.length} Dateien`);
