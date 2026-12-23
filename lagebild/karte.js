// Lagekarte der Startseite und die Zeichen der Module.
// Formen angelehnt an die taktischen Zeichen (DV 102): Raute = Person, Rechteck = Einheit, Kreis = Stelle, Dreieck = Gefahr.
import { esc } from './text.js';

const FORM = {
  raute: '<path class="zf" d="M0-23 23 0 0 23-23 0Z"/>',
  recht: '<path class="zf" d="M-25-16H25V16H-25Z"/>',
  kreis: '<circle class="zf" r="21"/>',
  dreieck: '<path class="zf" d="M-24-19H24L0 23Z"/>',
  wagen: '<path class="zf" d="M-25-16Q0-8 25-16V16H-25Z"/>',
};
const punkte = (n) => Array.from({ length: n }, (_, i) => `<circle class="zp" cx="${(i - (n - 1) / 2) * 9}" cy="-23" r="3"/>`).join('');
export const ZEICHEN = {
  malteser: FORM.kreis + '<path class="zl" d="M-10 9V-2L0-10 10-2V9Z"/>',
  recht: FORM.dreieck + '<path class="zl" d="M0-13V2"/><circle class="zv" cy="9" r="2.4"/>',
  koerper: FORM.raute + '<path class="zv" d="M0 10C-14 0-9-10-3-8 -1-7 0-5 0-4 0-5 1-7 3-8 9-10 14 0 0 10Z"/>',
  beurteilen: FORM.raute + '<path class="zl" d="M-12 0Q0-11 12 0 0 11-12 0Z"/><circle class="zv" r="3.4"/>',
  rea: FORM.raute + '<path class="zv" d="M3-13-8 2H-1L-3 13 8-3H1Z"/>',
  atmung: FORM.raute + '<path class="zl" d="M0-13V-3M-3-5C-12-3-11 9-9 9-4 9-3 6-3-5ZM3-5C12-3 11 9 9 9 4 9 3 6 3-5Z"/>',
  kreislauf: FORM.raute + '<path class="zl" d="M-14 1H-6L-3-8 1 9 4-2 6 1H14"/>',
  neuro: FORM.raute + '<circle class="zl" cx="-6" r="5.5"/><circle class="zv" cx="-6" r="1.6"/><circle class="zl" cx="7" r="5.5"/><circle class="zv" cx="7" r="3.8"/>',
  trauma: FORM.raute + '<path class="zl" d="M-9-5-5-9 9 5 5 9ZM9-5 5-9-9 5-5 9Z"/>',
  spezial: FORM.raute + '<circle class="zl" r="5"/><path class="zl" d="M0-12V-8M0 8V12M-12 0H-8M8 0H12M-8-8-6-6M8 8 6 6M-8 8-6 6M8-8 6-6"/>',
  sanitaetsdienst: FORM.recht + '<path class="zl" d="M0-16V16M-25 0H25"/>' + punkte(1),
  rettungsdienst: FORM.wagen + '<path class="zl" d="M0-12V16M-25 0H25"/><circle class="zl" cx="-14" cy="20" r="3.4"/><circle class="zl" cx="14" cy="20" r="3.4"/>',
  kats: FORM.recht + '<path class="zl" d="M-9 8 0-8 9 8Z"/>' + punkte(3),
  manv: FORM.kreis + '<path class="zl" d="M0-21V21M-21 0H21"/>',
  betreuung: FORM.recht + '<path class="zl" d="M-25 16 0-6 25 16"/>' + punkte(2),
  entschluss: '<path class="zl aussen" d="M-10 24V-24"/><path class="zf" d="M-10-23H18L10-12 18-1H-10Z"/>',
};
export const zeichen = (id, groesse = 52) => `<svg class="zeichen" viewBox="-28 -28 56 56" width="${groesse}" height="${groesse}" aria-hidden="true">${ZEICHEN[id] || ''}</svg>`;

const ORT = {
  malteser: [70, 112, 'Die Malteser'], recht: [198, 92, 'Eigenschutz'], koerper: [328, 122, 'Der Körper'],
  beurteilen: [322, 246, 'Beurteilen'], rea: [196, 232, 'Reanimation'], atmung: [74, 262, 'Atemnot'],
  kreislauf: [72, 388, 'Herz und Schock'], neuro: [202, 374, 'Bewusstsein'], trauma: [328, 402, 'Verletzungen'],
  spezial: [320, 526, 'Besonderes'], sanitaetsdienst: [196, 514, 'Sanitätsdienst'], rettungsdienst: [76, 542, 'Rettungsdienst'],
  kats: [80, 668, 'Katastrophenschutz'], manv: [208, 654, 'Viele Verletzte'], betreuung: [326, 684, 'Betreuung, Funk'],
  entschluss: [204, 788, 'Dein Entschluss'],
};
const folge = Object.keys(ORT);
const P = folge.map((k) => ORT[k]);
const abschnitt = (i) => {
  const a = P[Math.max(i - 1, 0)], b = P[i], c = P[i + 1], d = P[Math.min(i + 2, P.length - 1)], t = 0.17;
  const f = (n) => n.toFixed(1);
  return `C${f(b[0] + (c[0] - a[0]) * t)} ${f(b[1] + (c[1] - a[1]) * t)} ${f(c[0] - (d[0] - b[0]) * t)} ${f(c[1] - (d[1] - b[1]) * t)} ${c[0]} ${c[1]}`;
};
const strasse = (bis) => `M${P[0][0]} ${P[0][1]}` + Array.from({ length: bis }, (_, i) => abschnitt(i)).join('');

// Höhenlinien: verformte Ringe um ein Zentrum
const hoehen = (x, y, r, n, s) => Array.from({ length: n }, (_, k) => {
  const rr = r * (1 - k / (n + 0.6));
  const q = Array.from({ length: 9 }, (_, i) => { const w = (i / 9) * Math.PI * 2; const v = rr * (1 + 0.17 * Math.sin(w * 2 + s) + 0.09 * Math.cos(w * 3 + s * 2)); return [x + v * 1.25 * Math.cos(w), y + v * 0.85 * Math.sin(w)]; });
  const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2].map((z) => z.toFixed(1)).join(' ');
  return `<path d="M${m(q[8], q[0])}${q.map((p, i) => `Q${p.map((z) => z.toFixed(1)).join(' ')} ${m(p, q[(i + 1) % 9])}`).join('')}Z"/>`;
}).join('');

const BAHN = 'M-400-60L-10 30C90 50 120 160 260 160S420 60 420 60L800-200';

export function karteZeichnen(module, anteil, imWeg = () => true) {
  const erste = module.findIndex((m) => imWeg(m) && anteil(m) < 1);
  const jetzt = erste < 0 ? module.length : erste;
  const orte = folge.map((id, i) => {
    const [x, y, name] = ORT[id];
    const m = module.find((q) => q.id === id);
    const a = m ? anteil(m) : (erste < 0 ? 1 : 0);
    const u = i === jetzt ? 51 : 43, spaeter = m && !imWeg(m);
    const ziel = m ? `#/modul/${id}` : '#/fuermich';
    const text = m ? `${m.titel}, ${Math.round(a * 100)} Prozent gelesen${spaeter ? ', nicht auf deinem Lernweg' : ''}` : name;
    return `<a class="ort${a >= 1 ? ' fertig' : ''}${i === jetzt ? ' jetzt' : ''}${spaeter ? ' spaeter' : ''}" href="${ziel}" aria-label="${esc(text)}" transform="translate(${x} ${y})">
      <circle class="treffer" r="44"/>${i === jetzt ? '<circle class="puls" r="33"/>' : ''}
      <g class="z">${ZEICHEN[id]}</g>
      <text class="halo" y="${u}">${name}</text><text y="${u}">${name}</text>
      ${spaeter && !a ? `<text class="halo klein" y="${u + 15}">später</text><text class="klein" y="${u + 15}">später</text>` : ''}
      ${m && a > 0 && a < 1 ? `<path class="bg" d="M-20 ${u + 8}H20"/><path class="fg" d="M-20 ${u + 8}H${(-20 + 40 * a).toFixed(1)}"/>` : ''}
      ${m && a >= 1 ? '<path class="ok" d="M18-27 23-22 32-32"/>' : ''}</a>`;
  }).join('');
  const gitter = [100, 200, 300].map((x) => `<path d="M${x} 0V850"/>`).join('') + Array.from({ length: 8 }, (_, i) => `<path d="M-400 ${(i + 1) * 100 - 50}H800"/>`).join('');
  return `<svg class="lagekarte" viewBox="0 0 400 850" role="group" aria-label="Lagekarte mit allen Modulen">
    <g class="wald"><path d="M-400 160H-10Q40 150 60 190T130 200Q140 240 90 236T20 330Q-20 330-400 330Z"/><path d="M250 290Q300 280 340 320T410 330H800V470H410Q370 480 350 450T270 370Q230 330 250 290Z"/><path d="M110 580Q170 560 190 590T270 600Q280 640 220 628T140 640Q90 620 110 580Z"/><path d="M-400 720H-10Q60 720 90 760T150 850H-400Z"/></g>
    <g class="hoehen">${hoehen(318, 372, 92, 5, 1)}${hoehen(40, 236, 80, 4, 2.6)}${hoehen(40, 800, 88, 4, 0.4)}${hoehen(230, 604, 66, 3, 3.4)}${hoehen(268, 30, 74, 3, 5)}</g>
    <path class="fluss" d="M800 120C660 90 500 130 420 160C340 190 290 180 262 196S150 300 130 318 40 330-20 350S-240 340-400 380"/><path class="fluss schmal" d="M130 318C150 420 110 460 140 470S260 440 262 480 250 590 420 610S640 600 800 630"/>
    <g class="gitter">${gitter}</g>
    <path class="bahn" d="${BAHN}"/><path class="bahn s" d="${BAHN}"/>
    <path class="str rand" d="${strasse(P.length - 1)}"/><path class="str" d="${strasse(P.length - 1)}"/>
    ${jetzt > 0 ? `<path class="weg" pathLength="1" d="${strasse(Math.min(jetzt, P.length - 1))}"/>` : ''}
    ${orte}</svg>`;
}
