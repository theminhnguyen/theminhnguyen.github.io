// Handgriffe Schritt für Schritt: gezeichnete Bildfolgen zum Durchblättern.
// Nummern im Bild zeigen, wo welche helfende Person die Hände hat.
const T = (x, y, t, k = '') => `<text x="${x}" y="${y}" class="${k}">${t}</text>`;
const nr = (x, y, n) => `<g class="nr"><circle cx="${x}" cy="${y}" r="11"/>${T(x, y + 4.5, n, 'mitte')}</g>`;
const pf = (d) => `<path class="weg-pf" marker-end="url(#pg)" d="${d}"/>`;

/* Person von oben, Kopf links */
const OBEN = '<g class="koerper"><path d="M66 78H80V92H66Z"/><circle cx="50" cy="85" r="18"/><path class="kleid" d="M78 66Q80 58 96 58L172 63V107L96 112Q80 112 78 104Z"/><path class="arm" d="M92 57 176 47M92 113 176 123"/><path class="hose" d="M172 64H316Q324 74 316 83H172ZM172 87H316Q324 96 316 106H172Z"/></g>';
const schaufel = (dy1, dy2) => `<g transform="translate(0 ${-dy1})"><path class="metall" d="M28 78V44Q28 36 40 36H330Q340 36 340 46V78L300 80 298 60H190L186 82H86L82 62H56L54 80Z"/></g><g transform="translate(0 ${dy2})"><path class="metall" d="M28 92V126Q28 134 40 134H330Q340 134 340 124V92L300 90 298 110H190L186 88H86L82 108H56L54 90Z"/></g>`;
const matte = (rand) => `<path class="matte" d="M14 28Q14 18 26 18H338Q350 18 350 30V140Q350 152 338 152H26Q14 152 14 142Z"/>${Array.from({ length: 56 }, (_, i) => `<circle class="korn" cx="${26 + (i % 14) * 23 + (Math.floor(i / 14) % 2) * 10}" cy="${[30, 45, 126, 141][Math.floor(i / 14)]}" r="2"/>`).join('')}${rand ? '<path class="wulst" d="M24 34Q90 48 180 40T344 38M24 136Q90 122 180 130T344 132M24 34V136"/>' : ''}`;
const gurte = '<path class="gurt" d="M110 30V140M160 30V140M230 34V136M296 34V136"/>';

/* Person liegend von der Seite, Kopf links */
const seite = (extra = '') => `<path class="boden" d="M6 150H354"/><g class="koerper"><path class="kleid" d="M116 116 150 108Q196 92 262 100L354 108V150H150L116 140Z"/><circle cx="88" cy="112" r="32"/><path d="M78 81Q82 70 90 79Z"/></g><path class="gesicht" d="M70 90h.1M92 88q6-4 10 1M108 98q8 4 12 14"/>${extra}`;
const helm = (dx, dy, dreh = 0, visier = true) => `<g transform="translate(${dx} ${dy}) rotate(${dreh} 88 112)"><path class="helm" d="M118 138Q96 158 68 148 40 134 42 104 48 72 80 66 104 64 116 80L104 90Q92 84 80 88 72 100 78 116 92 128 118 124Z"/>${visier ? '' : ''}</g>`;

/* Oberkörper von vorn */
const buste = (extra = '') => `<g class="koerper"><path d="M96 170Q98 128 150 118L160 112V92H200V112L210 118Q262 128 264 170Z"/><path d="M180 14Q214 14 214 54 212 88 180 100 148 88 146 54 146 14 180 14Z"/></g><path class="gesicht" d="M166 50h.1M194 50h.1M180 54V66M168 78Q180 84 192 78"/>${extra}`;
const kragen = (y = 0, offen = false) => `<g transform="translate(0 ${y})"><path class="kragen" d="M144 84Q180 116 216 84L222 112Q204 134 180 138 156 134 138 112Z"/>${offen ? '<path class="kragen" d="M222 90 268 82V104L222 112Z"/>' : '<path class="gurt" d="M204 100 220 96"/>'}<path class="loch" d="M172 112H188V126H172Z"/></g>`;

export const FOLGEN = {
  helm: ['Helm abnehmen zu zweit', [
    ['Ansprechen und Kopf sichern', 'Person 1 kniet hinter dem Kopf, fasst Helm **und** Unterkiefer mit beiden Händen und hält alles ruhig. Visier öffnen, ansprechen, erklären, was ihr vorhabt.', () => seite(helm(0, 0) + nr(34, 112, 1) + nr(112, 152, 1))],
    ['Kinnriemen öffnen', 'Person 2 öffnet oder durchtrennt den Riemen und nimmt eine Brille ab. Person 1 hält weiter.', () => seite(helm(0, 0) + nr(34, 112, 1) + nr(134, 128, 2) + pf('M150 90 136 112'))],
    ['Übernehmen', 'Person 2 greift mit einer Hand an den Unterkiefer, mit der anderen von unten an Nacken und Hinterkopf. Erst wenn Person 2 „Hab ich“ sagt, lässt Person 1 den Kopf los.', () => seite(helm(0, 0) + nr(34, 112, 1) + nr(124, 122, 2) + nr(122, 154, 2))],
    ['Helm abziehen', 'Person 1 zieht die Helmseiten auseinander und kippt den Helm erst über die Nase, dann vorsichtig über den Hinterkopf. Person 2 rutscht mit der unteren Hand nach und lässt den Kopf nicht absinken.', () => seite(helm(-34, -6, -16) + nr(20, 74, 1) + nr(124, 122, 2) + nr(112, 152, 2) + pf('M44 40H14'))],
    ['Kopf wieder übernehmen', 'Person 1 hält den Kopf in Mittelstellung, Person 2 beginnt mit dem Atemweg und xABCDE.', () => seite(nr(52, 118, 1) + nr(94, 150, 1) + nr(134, 104, 2))],
  ]],
  schaufeltrage: ['Schaufeltrage', [
    ['Länge einstellen, dann trennen', 'Trage neben die Person legen, Länge anpassen, arretieren. Danach beide Verschlüsse öffnen und die Hälften links und rechts ablegen. Eine Person hält durchgehend den Kopf.', () => schaufel(28, 28) + OBEN + nr(22, 85, 1)],
    ['Erste Hälfte unterschieben', 'Kleidung straffen. Person 2 kippt die Person nur ein paar Grad an, Person 3 schiebt die Hälfte flach darunter.', () => schaufel(0, 28) + OBEN + nr(22, 85, 1) + nr(130, 134, 2) + nr(230, 24, 3) + pf('M130 124V104')],
    ['Zweite Hälfte unterschieben', 'Dasselbe von der anderen Seite. Finger, Haut und Kleidung nicht einklemmen.', () => schaufel(0, 0) + OBEN + nr(22, 85, 1) + nr(130, 26, 2) + nr(230, 146, 3) + pf('M130 38V58')],
    ['Verschlüsse schließen', 'Beide Verschlüsse hörbar einrasten lassen und durch Zug prüfen.', () => schaufel(0, 0) + OBEN + '<circle class="ziel-k" cx="28" cy="85" r="13"/><circle class="ziel-k" cx="340" cy="85" r="13"/>' + nr(50, 85, 1)],
    ['Sichern und kurz heben', 'Gurte anlegen, auf Kommando gemeinsam anheben. Die Schaufeltrage dient zum **Umlagern**, etwa auf die Vakuummatratze, nicht für den langen Transport.', () => schaufel(0, 0) + OBEN + gurte + nr(50, 85, 1) + pf('M70 164V146') + pf('M296 164V146')],
  ]],
  vakuum: ['Vakuummatratze', [
    ['Matte vorbereiten', 'Matte auslegen, Ventil öffnen, Kügelchen glatt und gleichmäßig verteilen. Leicht absaugen, damit nichts verrutscht. Laken darüber.', () => matte(false) + T(182, 90, 'glatt streichen', 'mitte stark')],
    ['Person auflegen', 'Mit der Schaufeltrage umlagern und diese in zwei Hälften wieder herausziehen. Der Kopf bleibt gehalten.', () => matte(false) + schaufel(0, 0) + OBEN + nr(50, 85, 1)],
    ['Anmodellieren', 'Ventil öffnen. Seiten hochziehen und an Körper, Kopfseiten und Beine formen. Der Scheitel bleibt frei: Wird die Matte beim Absaugen kürzer, darf sie den Kopf nicht stauchen.', () => matte(true) + OBEN + nr(50, 85, 1) + nr(130, 146, 2) + nr(130, 24, 3) + pf('M180 162V136') + pf('M180 8V34')],
    ['Luft absaugen', 'Absaugen, bis die Matte hart ist, dann Ventil schließen. Erst jetzt darf Person 1 den Kopf loslassen.', () => matte(true) + OBEN + '<path class="schlauch" d="M350 85H330"/><circle class="ziel-k" cx="348" cy="85" r="9"/>' + pf('M322 85H356')],
    ['Gurte und Kontrolle', 'Erst Brustkorb, dann Becken und Beine, zuletzt den Kopf fixieren. Danach DMS prüfen, Atmung beobachten und regelmäßig fühlen, ob die Matte hart bleibt.', () => matte(true) + OBEN + gurte],
  ]],
  halskrause: ['Halskrause', [
    ['Kopf halten', 'Person 1 hält den Kopf mit beiden Händen in Mittelstellung. Schmerz, Widerstand oder neue Taubheit beim Ausrichten: sofort aufhören und in der vorgefundenen Lage bleiben.', () => buste(nr(134, 58, 1) + nr(226, 58, 1))],
    ['Maß nehmen', 'Person 2 misst mit den Fingern den Abstand von der Schulter bis zur Kinnlinie.', () => buste('<path class="mass" d="M232 88V122M226 88H238M226 122H238"/>' + nr(134, 58, 1) + nr(226, 58, 1) + nr(254, 105, 2))],
    ['Einstellen', 'Diese Fingerbreite auf die Krause übertragen und einrasten. Zu hoch überstreckt sie den Hals, zu niedrig hält sie nichts.', () => `<g transform="translate(0 -30)">${kragen(0, true)}</g><path class="mass" d="M120 60V86M114 60H126M114 86H126"/>` + nr(100, 73, 2)],
    ['Anlegen', 'Zuerst das Kinnteil von vorn unter das Kinn führen, dann den Klettverschluss hinter dem Nacken durchziehen und schließen. Person 1 lässt nicht los.', () => buste(kragen(0, true) + nr(134, 50, 1) + nr(226, 50, 1) + nr(284, 94, 2))],
    ['Prüfen und weiter halten', 'Atmet die Person frei, kann sie den Mund etwas öffnen, drückt nichts? Die Krause schränkt nur einen Teil der Bewegung ein. Der Kopf wird weiter gehalten, bis die Person vollständig fixiert ist.', () => buste(kragen() + nr(134, 50, 1) + nr(226, 50, 1))],
  ]],
};

export function folge(el, id, zeile) {
  const [titel, schritte] = FOLGEN[id]; let i = 0;
  el.innerHTML = `<div class="folge"><h3>${titel}</h3><div class="bild"></div><div class="was" aria-live="polite"></div><div class="blaettern"><button type="button" class="knopf zweit" data-r="-1">Zurück</button><span class="striche" aria-hidden="true">${schritte.map(() => '<i></i>').join('')}</span><button type="button" class="knopf" data-r="1">Weiter</button></div></div>`;
  const q = (s) => el.querySelector(s);
  const zeige = () => {
    const [n, t, bild] = schritte[i];
    q('.bild').innerHTML = `<svg viewBox="0 0 360 172" role="img" aria-label="${titel}, Schritt ${i + 1}: ${n}"><defs><marker id="pg" viewBox="0 0 8 8" refX="6.5" refY="4" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto"><path d="M0 0 8 4 0 8Z" class="fv-rot"/></marker></defs>${bild()}</svg>`;
    q('.was').innerHTML = `<p><strong>${i + 1}. ${n}</strong><br>${zeile(t)}</p>`;
    q('[data-r="-1"]').disabled = !i; q('[data-r="1"]').textContent = i + 1 < schritte.length ? 'Weiter' : 'Von vorn';
    el.querySelectorAll('.striche i').forEach((x, n2) => x.classList.toggle('da', n2 <= i));
  };
  el.addEventListener('click', (e) => { const b = e.target.closest('[data-r]'); if (!b) return; i = (i + Number(b.dataset.r) + schritte.length) % schritte.length; zeige(); });
  zeige();
}
