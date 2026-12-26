// Abbildungen und kleine Interaktionen innerhalb der Lektionen (@@ name).
import { RHYTHMEN, monitor } from './ekg.js';
import { ZEICHEN } from './karte.js';
import { tafel } from './anatomie.js';
import { folge } from './geraete.js';
import { zeile } from './text.js';
import { TYPISCH } from './inhalt/typisch.js';

const svg = (w, h, inhalt, titel) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${titel}">${inhalt}</svg>`;
const unter = (t) => `<figcaption>${t}</figcaption>`;
const T = (x, y, t, k = '') => `<text x="${x}" y="${y}" class="${k}">${t}</text>`;
const pfeil = '<defs><marker id="pf" viewBox="0 0 8 8" refX="6.5" refY="4" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto-start-reverse"><path d="M0 0 8 4 0 8Z" class="fv"/></marker></defs>';

const ABCDE = [
  ['x', 'Starke Blutung', 'Spritzt oder strömt es?', 'Druck, Tourniquet, Wunde ausstopfen'],
  ['A', 'Atemweg', 'Frei? Schnarchen, Gurgeln, Stridor?', 'Freimachen, absaugen, Esmarch-Handgriff'],
  ['B', 'Belüftung', 'Frequenz, Tiefe, Seiten, SpO₂', 'Oberkörper hoch, Sauerstoff, beatmen'],
  ['C', 'Kreislauf', 'Puls, Haut, Rekapillarisierung, Blutdruck', 'Flach lagern, Blutung stillen, Wärme'],
  ['D', 'Neurologie', 'WASB, Pupillen, Kraft, Blutzucker', 'Atemweg schützen, Ursache suchen'],
  ['E', 'Umgebung', 'Entkleiden, suchen, Temperatur', 'Wärmen, Würde schützen'],
];

/* Strichfiguren für Lagerungen */
const fig = (d, kx, ky, extra = '') => `<g class="mensch"><path d="${d}"/><circle cx="${kx}" cy="${ky}" r="8"/></g>${extra}`;
const lager = (x, y, name, wofuer, inhalt) => `<g transform="translate(${x} ${y})"><path class="boden" d="M6 66H154"/>${inhalt}${T(80, 88, name, 'mitte stark')}${T(80, 104, wofuer, 'mitte klein')}</g>`;

const HAUT = [
  ['kopf', 'Kopf und Hals', 9, 'M50 8a17 19 0 0 1 17 19c0 9-5 14-8 18v8H41v-8c-3-4-8-9-8-18A17 19 0 0 1 50 8Z'],
  ['brust', 'Brust', 9, 'M28 56H72V92H28Z'], ['bauch', 'Bauch', 9, 'M28 94H72V128H28Z'],
  ['arm-r', 'Rechter Arm', 9, 'M25 57 11 64 5 132H16L25 86Z'], ['arm-l', 'Linker Arm', 9, 'M75 57 89 64 95 132H84L75 86Z'],
  ['genital', 'Genital', 1, 'M43 130H57L50 141Z'],
  ['bein-r-v', 'Rechtes Bein vorn', 9, 'M28 130H41L49 143 46 226H31Z'], ['bein-l-v', 'Linkes Bein vorn', 9, 'M72 130H59L51 143 54 226H69Z'],
  ['ruecken-o', 'Oberer Rücken', 9, 'M148 56H192V92H148Z'], ['ruecken-u', 'Unterer Rücken und Gesäß', 9, 'M148 94H192V134H148Z'],
  ['bein-l-h', 'Linkes Bein hinten', 9, 'M148 136H168L166 226H151Z'], ['bein-r-h', 'Rechtes Bein hinten', 9, 'M192 136H172L174 226H189Z'],
];

const fallliste = (el, art, [a, b, c]) => { el.className = 'fallliste'; return TYPISCH[art].map(([n, h, s, m, r]) => `<details><summary><span><strong>${n}</strong><small>${h}</small></span></summary><dl><dt>${a}</dt><dd>${zeile(s)}</dd><dt>${b}</dt><dd>${zeile(m)}</dd><dt>${c}</dt><dd>${zeile(r)}</dd></dl></details>`).join(''); };

const A = {
  weg: () => {
    const s = [['Malteser Grundausbildung', '25 UE', 25], ['Grundausbildung Katastrophenschutz', '16 UE', 16], ['Einsatzsanitäter', 'meist 80 UE und Praktikum', 80], ['Rettungshelfer NRW', '160 Stunden', 160], ['Rettungssanitäter', '520 Stunden', 520]];
    return svg(360, 214, s.map(([n, d, w], i) => { const y = 8 + i * 41; return `${T(0, y + 11, n, 'stark')}${T(360, y + 11, d, 'ende klein')}<path class="spur" d="M0 ${y + 22}H360"/><path class="balken" d="M0 ${y + 22}H${(w / 520 * 360).toFixed(0)}"/>`; }).join(''), 'Ausbildungsstufen im Vergleich nach Umfang') + unter('Umfang der Stufen im Vergleich. Du kannst auf jeder Stufe bleiben.');
  },
  hundert: () => svg(360, 196, Array.from({ length: 100 }, (_, i) => { const x = 12 + (i % 20) * 17.6, y = 16 + Math.floor(i / 20) * 22; const k = i < 93 ? 'h-klein' : i < 99 ? 'h-mittel' : 'h-ernst'; return `<g class="${k}" transform="translate(${x.toFixed(1)} ${y})"><circle cy="-5" r="3.6"/><path d="M-5 9V4a5 5 0 0 1 10 0V9Z"/></g>`; }).join('') + [['h-klein', '93', 'Erste Hilfe genügt'], ['h-mittel', '6', 'brauchen medizinisches Fachpersonal'], ['h-ernst', '1', 'braucht vielleicht lebensrettende Hilfe']].map(([k, n, t], i) => { const y = 140 + i * 22; return `<g class="${k}"><path d="M4 ${y - 11}h13v13h-13Z"/></g>${T(46, y, n, 'ende stark')}${T(56, y, t)}`; }).join(''), 'Von 100 Versorgten genügt bei 93 Erste Hilfe, 6 brauchen medizinisches Fachpersonal, 1 braucht vielleicht lebensrettende Hilfe') + unter('Gerundet nach einem Musikfestival in Belgien, 2019.'),
  'typisch-san': (el) => fallliste(el, 'san', ['Was du siehst', 'Was du machst', 'Nachfordern bei']),
  'typisch-rd': (el) => fallliste(el, 'rd', ['Was du siehst', 'Was du machst', 'Daran denken']),
  staffel: () => svg(360, 176, `<path class="st" d="M0 140H360"/>${[[6, '0'], [36, '112'], [212, 'Ankunft'], [292, 'Abfahrt']].map(([x, t], i) => `<path class="st" d="M${x} 135V145"/>${T(i ? x : 0, 162, t, i ? 'mitte klein' : 'klein')}`).join('')}${T(0, 17, 'Sanitätsdienst', 'stark')}<path class="fl-gelb st" d="M6 24H252V54H6Z"/>${T(16, 44, 'erkennen, 112, versorgen', 'tinte')}${T(360, 79, 'Rettungsdienst', 'stark ende')}<path class="fl st" d="M212 86H360V116H212Z"/>${T(286, 106, 'behandeln, fahren', 'mitte')}<path class="st" stroke-dasharray="4 4" d="M212 54V86M252 54V86"/>${T(204, 74, 'Übergabe', 'ende stark')}`, 'Ablauf: Der Sanitätsdienst versorgt ab der ersten Minute, der Rettungsdienst trifft später ein, übernimmt nach der Übergabe und fährt in die Klinik') + unter('Wie ein Staffellauf: Ihr überlappt euch kurz, dann übernimmt der Rettungsdienst.'),
  sauerstoffweg: () => svg(400, 118, pfeil + [['Luft', '21 % O₂'], ['Atemweg', 'A'], ['Lunge', 'B'], ['Blut', 'C'], ['Zelle', 'braucht O₂']].map(([a, b], i) => { const x = 36 + i * 82; return `<circle class="${i === 4 ? 'fl-gelb' : 'fl'} st" cx="${x}" cy="44" r="31"/>${T(x, 49, a, 'mitte stark')}${T(x, 90, b, 'mitte klein')}${i < 4 ? `<path class="st" marker-end="url(#pf)" d="M${x + 33} 44H${x + 49}"/>` : ''}`; }).join(''), 'Weg des Sauerstoffs von der Luft über Atemweg, Lunge und Blut zur Zelle') + unter('Reißt die Kette an einer Stelle, leidet die Zelle. A, B und C sind genau diese Stellen.'),
  kreislauf: () => svg(360, 250, `${pfeil}
    <path class="gef blau" d="M152 94V48M152 202V156"/><path class="gef rot" d="M208 48V94M208 156V202"/><path class="st" marker-end="url(#pf)" d="M136 90V54"/><path class="st" marker-end="url(#pf)" d="M224 52V88"/><path class="st" marker-end="url(#pf)" d="M224 160V196"/><path class="st" marker-end="url(#pf)" d="M136 198V162"/>
    <path class="fl st" d="M88 12H272V48H88Z"/><path class="fl st" d="M88 202H272V238H88Z"/>${T(180, 35, 'Lunge: O₂ rein, CO₂ raus', 'mitte stark')}${T(180, 225, 'Körper: O₂ abgeben', 'mitte stark')}
    <path class="hz blau" d="M128 94H176V156H140Q128 156 128 144Z"/><path class="hz rot" d="M184 94H232V144Q232 156 220 156H184Z"/>${T(152, 122, 'rechts', 'mitte auf')}${T(208, 122, 'links', 'mitte auf')}
    ${T(122, 76, 'Lungenarterie', 'ende klein')}${T(238, 76, 'Lungenvenen', 'klein')}${T(122, 184, 'Hohlvenen', 'ende klein')}${T(238, 184, 'Aorta', 'klein')}`, 'Schema des Lungen- und Körperkreislaufs') + unter('Blau: sauerstoffarm. Rot: sauerstoffreich. Rechts und links gelten aus Sicht des Herzens, deshalb liegt die rechte Seite im Bild links.'),
  ekgkurve: () => svg(360, 150, `<path class="spur dünn" d="M0 100H360"/><path class="kurve" d="M10 100H70Q86 74 102 100H132L140 110 154 18 168 126 176 100H214Q240 58 266 100H350"/>${T(86, 72, 'P', 'mitte stark')}${T(154, 12, 'QRS', 'mitte stark')}${T(240, 66, 'T', 'mitte stark')}${T(86, 142, 'Vorhöfe', 'mitte klein')}${T(154, 142, 'Kammern', 'mitte klein')}${T(240, 142, 'Erholung', 'mitte klein')}`, 'EKG-Kurve mit P-Welle, QRS-Komplex und T-Welle') + unter('Ein Herzschlag im EKG.'),
  abcde: () => `<div class="leiter">${ABCDE.map(([b, n, p, m]) => `<details name="abcde"><summary><b>${b}</b><span>${n}</span></summary><dl><dt>Prüfen</dt><dd>${p}</dd><dt>Handeln</dt><dd>${m}</dd></dl></details>`).join('')}</div>` + unter('Tippe einen Buchstaben an. Das ist der Spickzettel für den Kopf.'),
  'rea-takt': () => '<p class="abb-link"><a class="knopf zweit" href="#/ueben/takt">Takt üben: 100 bis 120 pro Minute</a></p>',
  pads: () => svg(360, 214, `<path class="fl st" d="M150 10a30 32 0 0 1 60 0c0 18-8 26-12 32v10l58 16q16 6 18 26l12 118H74l12-118q2-20 18-26l58-16V42c-4-6-12-14-12-32Z"/><path class="st dünn" d="M180 62V120M132 134Q180 116 228 134"/>
    <rect class="fl-gelb st" x="112" y="78" width="42" height="54" rx="8" transform="rotate(-24 133 105)"/><rect class="fl-gelb st" x="240" y="128" width="36" height="60" rx="8" transform="rotate(-6 258 158)"/><circle class="druck" cx="180" cy="120" r="11"/>
    <path class="st dünn" d="M70 48 118 92M304 48 262 126"/>${T(4, 24, 'rechts unter dem')}${T(4, 40, 'Schlüsselbein')}${T(356, 24, 'links seitlich', 'ende')}${T(356, 40, 'unter der Achsel', 'ende')}${T(180, 156, 'hier drücken', 'mitte klein')}`, 'Position der AED-Pads auf dem Brustkorb') + unter('Das Herz liegt zwischen den Pads. Das seitliche Pad wird oft zu weit vorne geklebt.'),
  lagerung: () => svg(340, 336, [
    lager(0, 0, 'Oberkörper hoch', 'Atemnot, Herz', '<path class="polster" d="M20 66 66 22V66Z"/>' + fig('M44 38 74 60H140M54 47 80 52', 37, 29)),
    lager(176, 0, 'Beine erhöht', 'Volumenmangel, Kollaps', '<path class="polster" d="M100 66V42H146V66Z"/>' + fig('M30 60H88L104 36H144M42 60 62 62', 19, 57)),
    lager(0, 114, 'Seitenlage', 'bewusstlos, atmet normal', fig('M40 52Q70 40 92 54L112 38 126 60M92 56H142M46 50 34 62', 28, 57)),
    lager(176, 114, 'Knierolle', 'Bauchschmerz', '<circle class="polster" cx="107" cy="54" r="12"/>' + fig('M34 58H84L107 36 130 62M46 58 64 60', 23, 55)),
    lager(0, 228, 'Beine herabhängend', 'Lungenödem', '<path class="polster" d="M52 66V48H98V66Z"/>' + fig('M74 18 78 46H104L106 66M76 28 94 40', 72, 9)),
    lager(176, 228, '30 Grad, Kopf gerade', 'Schädel-Hirn-Trauma', '<path class="polster" d="M18 66 72 40V66Z"/>' + fig('M42 48 76 60H142M54 53 78 54', 32, 42)),
  ].join(''), 'Sechs Lagerungen mit ihrer Verwendung') + unter('Die Lagerung richtet sich nach dem Hauptproblem. Wache Menschen wählen oft selbst die beste.'),
  neunerregel: (el) => {
    const an = new Set();
    el.innerHTML = `<div class="haut"><svg viewBox="0 0 220 236" role="group" aria-label="Körper von vorn und hinten, Flächen antippen">${[['kopf', 'M170 8a17 19 0 0 1 17 19c0 9-5 14-8 18v8h-18v-8c-3-4-8-9-8-18A17 19 0 0 1 170 8Z'], ['arm-l', 'M145 57 131 64 125 132H136L145 86Z'], ['arm-r', 'M195 57 209 64 215 132H204L195 86Z']].map(([id, d]) => `<path class="flaeche" data-id="${id}" d="${d}" aria-hidden="true"/>`).join('')}${HAUT.map(([id, n, p, d]) => `<path class="flaeche" data-id="${id}" d="${d}" role="checkbox" aria-checked="false" tabindex="0" aria-label="${n}, ${p} Prozent"/>`).join('')}</svg><div><output class="prozent">0 %</output><p class="was">Noch nichts ausgewählt</p><button class="knopf zweit" type="button">Zurücksetzen</button></div></div>${unter('Links von vorn, rechts von hinten. Kopf und Arme zählen immer als Ganzes, egal auf welcher Seite du tippst.')}`;
    const neu = () => {
      const s = HAUT.filter((h) => an.has(h[0]));
      el.querySelector('.prozent').textContent = `${s.reduce((a, h) => a + h[2], 0)} %`;
      el.querySelector('.was').textContent = s.length ? s.map((h) => h[1]).join(', ') : 'Noch nichts ausgewählt';
      el.querySelectorAll('.flaeche').forEach((f) => f.setAttribute('aria-checked', an.has(f.dataset.id)));
    };
    const um = (f) => { an.has(f.dataset.id) ? an.delete(f.dataset.id) : an.add(f.dataset.id); neu(); };
    el.addEventListener('click', (e) => { const f = e.target.closest('.flaeche'); if (f) um(f); if (e.target.closest('button')) { an.clear(); neu(); } });
    el.addEventListener('keydown', (e) => { const f = e.target.closest('.flaeche'); if (f && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); um(f); } });
  },
  fuehrung: () => svg(360, 210, `${pfeil}<path class="st" marker-end="url(#pf)" d="M232 38Q300 46 306 80"/><path class="st" marker-end="url(#pf)" d="M306 128Q298 164 234 174"/><path class="st" marker-end="url(#pf)" d="M126 174Q62 164 54 130"/><path class="st" marker-end="url(#pf)" d="M54 82Q62 46 124 38"/>
    ${[[180, 36, 'Lagefeststellung', 'Was ist los?'], [294, 104, 'Planung', 'Was ist zu tun?'], [180, 174, 'Befehl', 'Wer macht was?'], [66, 104, 'Kontrolle', 'Wirkt es?']].map(([x, y, a, b], i) => `<rect class="${i ? 'fl' : 'fl-gelb'} st" x="${x - 58}" y="${y - 23}" width="116" height="46"/>${T(x, y - 2, a, 'mitte stark')}${T(x, y + 14, b, 'mitte klein')}`).join('')}`, 'Führungsvorgang als Kreislauf') + unter('Der Führungsvorgang endet nie von selbst. Jede Kontrolle ist die nächste Lagefeststellung.'),
  zeichen: () => {
    const z = (x, y, k, a, b) => `<g transform="translate(${x} ${y})"><g class="z">${k}</g>${T(0, 42, a, 'mitte stark')}${T(0, 57, b, 'mitte klein')}</g>`;
    const r = (c) => `<path class="zf ${c}" d="M-25-16H25V16H-25Z"/>`, p = (n) => Array.from({ length: n }, (_, i) => `<circle class="zp" cx="${(i - (n - 1) / 2) * 9}" cy="-23" r="3"/>`).join('');
    return svg(360, 382, [
      z(50, 34, r(''), 'Einheit', 'Rechteck'), z(137, 34, '<path class="zf" d="M0-23 23 0 0 23-23 0Z"/>', 'Person', 'Raute'), z(224, 34, '<circle class="zf" r="21"/>', 'Stelle', 'Kreis'), z(311, 34, ZEICHEN.recht, 'Gefahr', 'Dreieck'),
      z(50, 128, r('c-rot'), 'Feuerwehr', 'rot'), z(137, 128, r('c-blau'), 'THW', 'blau'), z(224, 128, r(''), 'Hilfsorg.', 'weiß'), z(311, 128, r('c-gelb'), 'Führung', 'gelb'),
      z(50, 224, r('') + p(1), 'Trupp', 'ein Punkt'), z(137, 224, r('') + p(2), 'Gruppe', 'zwei Punkte'), z(224, 224, r('') + p(3), 'Zug', 'drei Punkte'), z(311, 224, r('') + '<path class="zl aussen" d="M0-28V-18"/>', 'Verband', 'ein Strich'),
      z(50, 318, ZEICHEN.sanitaetsdienst, 'Sanität', 'Kreuz'), z(137, 318, ZEICHEN.betreuung, 'Betreuung', 'Dach'), z(224, 318, ZEICHEN.manv, 'Behandlung', 'Stelle, Sanität'), z(311, 318, ZEICHEN.rettungsdienst, 'Fahrzeug', 'Sanität'),
    ].join(''), 'Übersicht taktischer Zeichen nach Form, Farbe und Größe') + unter('Vereinfacht nach DV 102. Die Zeichen auf deiner Lagekarte folgen derselben Logik.');
  },
  raumordnung: () => svg(360, 300, `${pfeil}<path class="gefahr" d="M8 14H122V108H8Z"/>${T(65, 56, 'Schadenstelle', 'mitte stark')}${T(65, 74, 'Gefahrenbereich', 'mitte klein')}
    <path class="fl st" d="M154 32H262V90H154Z"/>${T(208, 58, 'Patientenablage', 'mitte stark')}${T(208, 75, 'Vorsichtung', 'mitte klein')}
    <path class="fl st" d="M100 142H316V224H100Z"/>${T(208, 162, 'Behandlungsplatz', 'mitte stark')}${[['c-rot', 'I'], ['c-gelb', 'II'], ['c-gruen', 'III'], ['c-blau', 'IV']].map(([c, t], i) => `<rect class="zf ${c}" x="${112 + i * 50}" y="174" width="42" height="38"/>${T(133 + i * 50, 198, t, `mitte stark ${c === 'c-gelb' ? 'tinte' : 'auf'}`)}`).join('')}
    <path class="fl st" d="M220 254H350V292H220Z"/>${T(285, 278, 'Rettungsmittelhalt', 'mitte stark')}<path class="fl st" d="M10 254H150V292H10Z"/>${T(80, 278, 'Bereitstellungsraum', 'mitte stark')}
    <path class="st" marker-end="url(#pf)" d="M122 61H152"/><path class="st" marker-end="url(#pf)" d="M208 90V140"/><path class="st" marker-end="url(#pf)" d="M285 224V252"/><path class="st" marker-end="url(#pf)" d="M150 273H218"/><path class="fl st" d="M6 142H86V190H6Z"/>${T(46, 163, 'Betreuungs-', 'mitte stark')}${T(46, 179, 'stelle', 'mitte stark')}<path class="st strich" marker-end="url(#pf)" d="M154 82 88 140"/>`, 'Raumordnung bei einem Massenanfall von Verletzten') + unter('Patienten bewegen sich in eine Richtung, Fahrzeuge kommen nur auf Abruf.'),
  warntafel: () => svg(360, 124, `<path class="tafel" d="M14 8H164V116H14Z"/><path class="tafel-l" d="M14 62H164"/>${T(89, 50, '33', 'mitte gross')}${T(89, 104, '1203', 'mitte gross')}${T(184, 34, 'Gefahrnummer', 'stark')}${T(184, 50, 'leicht entzündbare Flüssigkeit', 'klein')}${T(184, 88, 'UN-Nummer', 'stark')}${T(184, 104, 'Benzin', 'klein')}`, 'Orangefarbene Warntafel mit Gefahrnummer 33 und UN-Nummer 1203'),
  skelett: (el) => { tafel(el, 'skelett'); },
  organe: (el) => { tafel(el, 'organe'); },
  'folge-helm': (el) => folge(el, 'helm', zeile),
  'folge-schaufeltrage': (el) => folge(el, 'schaufeltrage', zeile),
  'folge-vakuum': (el) => folge(el, 'vakuum', zeile),
  'folge-halskrause': (el) => folge(el, 'halskrause', zeile),
  'ekg-stillstand': (el) => ekgWahl(el, ['vf', 'vt', 'asystolie', 'pea'], 'Wähle einen Rhythmus. Grafik zu Übungszwecken künstlich erzeugt.'),
  'ekg-lernen': (el) => ekgWahl(el, ['sinus', 'brady', 'tachy', 'vhf', 'av3', 'ves', 'vt'], 'Wähle einen Rhythmus. Im EKG-Trainer kannst du dein Auge testen.'),
};

function ekgWahl(el, liste, text) {
  el.innerHTML = `<div class="schirm"><canvas role="img"></canvas></div><div class="chips">${liste.map((r, i) => `<button type="button" class="chip" aria-pressed="${!i}" data-r="${r}">${RHYTHMEN[r].name}</button>`).join('')}</div><p class="ekg-text" aria-live="polite"></p>${unter(text)}`;
  const c = el.querySelector('canvas'), m = monitor(c, liste[0]);
  const zeige = (r) => { m.zeige(r); c.setAttribute('aria-label', `EKG-Kurve: ${RHYTHMEN[r].name}`); el.querySelector('.ekg-text').textContent = RHYTHMEN[r].text; el.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', b.dataset.r === r)); };
  zeige(liste[0]);
  el.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) zeige(b.dataset.r); });
}

export function abbildungenEinsetzen(wurzel) {
  wurzel.querySelectorAll('[data-abb]').forEach((el) => {
    const f = A[el.dataset.abb];
    if (!f) { el.remove(); return; }
    const html = f(el);
    if (typeof html === 'string') el.innerHTML = html;
  });
}
