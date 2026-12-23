// Anatomietafeln zum Antippen und Abfragen. Schematisch, von vorn: Rechts der Person liegt im Bild links.
import { zeile } from './text.js';

// Formen kennen zwei Zustände: e = 0 ist die Füllung, e > 0 der Rand darum.
const linie = (d, w) => (e) => `<path class="l" d="${d}" stroke-width="${w + e}"/>`;
const voll = (d) => (e) => `<path class="f" d="${d}" stroke-width="${e}"/>`;
const punkt = (x, y, r) => (e) => `<circle class="f" cx="${x}" cy="${y}" r="${r}" stroke-width="${e}"/>`;
const beide = (breite, ...f) => (e) => { const s = f.map((g) => g(e)).join(''); return `${s}<g transform="matrix(-1 0 0 1 ${breite} 0)">${s}</g>`; };
const wirbel = (von, bis, n, b) => Array.from({ length: n }, (_, i) => { const h = (bis - von) / n, y = von + i * h; return voll(`M${120 - b / 2} ${y + 1}H${120 + b / 2}V${y + h - 2}H${120 - b / 2}Z`); });

const SKELETT = {
  titel: 'Skelett von vorn', masse: [240, 478], hinweis: 'Tippe einen Knochen an.',
  ansichten: [['', null]],
  teile: [
    ['schulterblatt', 'Schulterblatt', 'Scapula', 'Liegt hinten auf den Rippen. Es zu brechen braucht viel Gewalt: Denk dann immer an Verletzungen von Lunge und Rippen.', 0, [beide(240, voll('M72 100 98 108 90 152Z'))]],
    ['bws', 'Brustwirbelsäule', '12 Wirbel, Th1 bis Th12', 'An ihr setzen die Rippen an, das macht sie stabil. Bei älteren Menschen brechen Wirbel schon durch einen einfachen Sturz.', 0, wirbel(92, 166, 9, 13)],
    ['rippen', 'Rippen', '12 Paare, Costae', 'Schützen Lunge, Herz, Leber und Milz. Brechen untere Rippen, können rechts die Leber und links die Milz bluten.', 0, [beide(240, ...[[20, 100], [27, 108], [32, 117], [35, 126], [37, 135], [38, 144]].map(([w, y]) => linie(`M116 ${y - 4}C${120 - w * 1.25} ${y - 12} ${120 - w * 1.35} ${y + 12} 115 ${y + 9}`, 3.6)), linie('M115 150C74 140 72 170 98 174', 3.6), linie('M115 158C84 152 80 176 96 184', 3.6))]],
    ['brustbein', 'Brustbein', 'Sternum', 'Auf seiner unteren Hälfte drückst du bei der Reanimation. Es liegt direkt vor dem Herzen.', 0, [voll('M113 94H127L129 103 125 109V142L120 152 115 142V109L111 103Z')]],
    ['schluesselbein', 'Schlüsselbein', 'Clavicula', 'Bricht häufig beim Sturz auf die Schulter oder den gestreckten Arm. Unter dem rechten klebt ein AED-Pad.', 0, [beide(240, linie('M111 95C100 88 90 96 74 90', 5.5))]],
    ['hws', 'Halswirbelsäule', '7 Wirbel, C1 bis C7', 'Sehr beweglich und deshalb verletzlich. Die Nerven für das Zwerchfell verlassen das Rückenmark bei C3 bis C5: Eine Verletzung darüber kann die Atmung lähmen.', 0, wirbel(64, 90, 4, 12)],
    ['schaedel', 'Schädel', 'Cranium', 'Eine starre Kapsel. Schwillt das Gehirn oder blutet es, steigt der Druck, weil nichts ausweichen kann.', 0, [voll('M120 8C139 8 145 22 143 38 142 47 135 49 134 56 133 63 127 67 120 67 113 67 107 63 106 56 105 49 98 47 97 38 95 22 101 8 120 8Z')]],
    ['lws', 'Lendenwirbelsäule', '5 Wirbel, L1 bis L5', 'Trägt das meiste Gewicht. Hier entstehen die meisten Bandscheibenvorfälle. Falsches Heben trifft genau diesen Bereich.', 0, wirbel(168, 208, 5, 18)],
    ['becken', 'Becken', 'Pelvis', 'Ein Knochenring. Bricht er an zwei Stellen, wird der Raum größer und kann mehrere Liter Blut aufnehmen. Die Beckenschlinge macht ihn wieder eng.', 0, [beide(240, voll('M114 212C102 196 84 196 78 208 78 224 88 232 95 239 101 248 108 256 117 256L117 249C109 247 106 241 107 234Z'))]],
    ['kreuzbein', 'Kreuzbein und Steißbein', 'Os sacrum, Os coccygis', 'Verbindet die Wirbelsäule mit dem Becken. Taubheit in diesem Bereich (Reithose) ist ein Alarmzeichen für gequetschte Nerven.', 0, [voll('M109 210H131L123 238 120 246 117 238Z')]],
    ['oberarm', 'Oberarmknochen', 'Humerus', 'Kann rund 0,8 Liter Blutverlust verursachen. An der Innenseite verläuft die Arterie, an der du bei Säuglingen den Puls tastest.', 0, [beide(240, linie('M69 102 56 186', 6.5), punkt(70, 101, 7), punkt(53, 188, 4.5), punkt(60, 189, 4.5))]],
    ['speiche', 'Speiche', 'Radius, Daumenseite', 'Bricht oft beim Sturz auf die Hand. Neben ihr tastest du am Handgelenk den Radialispuls.', 0, [beide(240, linie('M52 199 38 268', 4.6), punkt(38, 269, 4.2))]],
    ['elle', 'Elle', 'Ulna, Kleinfingerseite', 'Bildet hinten die harte Spitze des Ellenbogens. Speiche und Elle brechen am Unterarm oft gemeinsam.', 0, [beide(240, linie('M61 197 48 270', 4.2), punkt(61, 197, 4.4))]],
    ['hand', 'Hand', '27 Knochen', 'Handwurzel, Mittelhand, Finger. Ringe früh abnehmen, bevor die Schwellung kommt.', 0, [beide(240, punkt(42, 281, 6.5), linie('M36 284 25 297M39 287 32 314M43 288 40 317M47 287 48 314M50 284 54 306', 3.4))]],
    ['oberschenkel', 'Oberschenkelknochen', 'Femur', 'Der stärkste Knochen des Körpers. Bricht der Schaft, können bis zu 2 Liter Blut im Bein verschwinden. Der Bruch am Hals ist typisch nach Stürzen im Alter: Das Bein ist verkürzt und nach außen gedreht.', 0, [beide(240, linie('M99 232 86 240 99 336', 7.5), punkt(99, 232, 7), punkt(95, 340, 5.5), punkt(105, 340, 5.5))]],
    ['schienbein', 'Schienbein', 'Tibia', 'Liegt vorn direkt unter der Haut, deshalb sind Brüche hier oft offen. Knapp unterhalb des Knies liegt der übliche Ort für einen intraossären Zugang.', 0, [beide(240, linie('M102 360 104 436', 6.5), punkt(98, 357, 5), punkt(106, 357, 5), punkt(104, 438, 5))]],
    ['wadenbein', 'Wadenbein', 'Fibula, außen', 'Bildet unten den Außenknöchel. Beim Umknicken reißen dort Bänder oder der Knöchel bricht.', 0, [beide(240, linie('M90 366 93 440', 3.8), punkt(93, 442, 4.2))]],
    ['kniescheibe', 'Kniescheibe', 'Patella', 'Schützt das Kniegelenk. Springt sie heraus, steht das Knie sichtbar schief. Einrenken ist nicht deine Aufgabe.', 0, [beide(240, punkt(100, 347, 6))]],
    ['fuss', 'Fuß', '26 Knochen', 'Nach einem Sturz aus der Höhe auf die Füße immer auch an Fersenbein, Becken und Lendenwirbelsäule denken.', 0, [beide(240, voll('M98 447H110L110 455 104 468H84Q82 462 90 458Z'))]],
  ],
};

const RUMPF = 'M132 0V22Q128 36 96 42 52 48 40 78L30 160H62L66 226Q54 270 48 380H252Q246 270 234 226L238 160H270L260 78Q248 48 204 42 172 36 168 22V0';
const ORGANE = {
  titel: 'Organe in Brustkorb und Bauch von vorn', masse: [300, 380], hinweis: 'Tippe ein Organ an und wechsle die Ansicht.', umriss: RUMPF,
  ansichten: [['Vorn', null], ['Dahinter', null]],
  teile: [
    ['luftroehre', 'Luftröhre und Hauptbronchien', 'Trachea', 'Der rechte Hauptbronchus verläuft steiler. Verschluckte Fremdkörper landen deshalb eher in der rechten Lunge.', 0, [linie('M150 8V66M150 64 126 90M150 64 174 90', 9)], 'grau'],
    ['lunge', 'Lungenflügel', 'Pulmo', 'Rechts drei Lappen, links zwei, weil das Herz Platz braucht. Die Spitzen reichen bis über das Schlüsselbein: Auch eine Wunde dort kann die Lunge treffen.', 0, [voll('M138 58Q118 42 100 66 76 104 74 168 100 148 136 164Z'), voll('M162 58Q182 42 200 66 224 104 226 170 208 156 190 164 190 134 164 118Z')], 'rosa'],
    ['herz', 'Herz', 'Cor', 'Etwa faustgroß, mit der Spitze nach links unten. Es liegt hinter dem Brustbein, nicht ganz links.', 0, [voll('M144 112Q166 96 184 114 206 146 192 166 158 172 138 146 132 120 144 112Z')], 'rot'],
    ['leber', 'Leber', 'Hepar', 'Rechter Oberbauch, unter den Rippen. Sehr gut durchblutet: Ein Riss nach stumpfem Aufprall kann zum Verbluten führen.', 0, [voll('M74 186Q104 158 140 176L188 183Q178 202 150 209 120 226 82 234 68 210 74 186Z')], 'braun'],
    ['gallenblase', 'Gallenblase', 'Vesica fellea', 'Hängt unter der Leber. Verstopft ein Stein den Ausgang, entsteht ein krampfartiger Schmerz im rechten Oberbauch, oft bis in die Schulter.', 0, [voll('M112 214Q124 210 126 224 124 238 114 234 106 226 112 214Z')], 'gruen'],
    ['magen', 'Magen', 'Gaster', 'Linker Oberbauch. Wird beim Beatmen mit zu viel Druck aufgebläht, dann drohen Erbrechen und Aspiration.', 0, [voll('M172 184Q198 168 214 188 222 216 194 230 172 238 152 226 150 216 164 213 178 208 172 184Z')], 'rosa2'],
    ['milz', 'Milz', 'Lien, Splen', 'Links hinten oben unter den Rippen, weich und stark durchblutet. Sie kann auch Stunden bis Tage nach einem Aufprall noch reißen (zweizeitige Ruptur).', 0, [voll('M216 182Q234 189 230 214 221 227 212 213Z')], 'lila'],
    ['dickdarm', 'Dickdarm', 'Colon', 'Rahmt den Dünndarm ein. Links unten entzünden sich oft Ausstülpungen (Divertikulitis).', 0, [linie('M92 316V256Q92 246 104 246 150 256 196 246 208 246 208 258V304Q206 324 182 322 160 320 154 338', 14)], 'haut'],
    ['blinddarm', 'Blinddarm mit Wurmfortsatz', 'Caecum, Appendix', 'Rechter Unterbauch. Entzündet ist genau genommen der Wurmfortsatz. Der Schmerz beginnt oft um den Nabel und wandert dann nach rechts unten.', 0, [punkt(92, 322, 9.5), linie('M94 330Q98 344 108 346', 5)], 'haut'],
    ['duenndarm', 'Dünndarm', 'Intestinum tenue', 'Mehrere Meter lang. Hier werden Nährstoffe aufgenommen. Tritt er aus einer Wunde aus: feucht und steril abdecken, nicht zurückschieben.', 0, [linie('M114 268H184Q194 268 194 276T184 284H118Q109 284 109 292T118 300H182Q191 300 191 306', 11)], 'rosa2'],
    ['blase', 'Harnblase', 'Vesica urinaria', 'Hinter dem Schambein. Bei Beckenbrüchen wird sie leicht mitverletzt. Eine übervolle Blase macht Unruhe, besonders bei verwirrten Menschen.', 0, [voll('M150 340Q172 340 172 356 168 370 150 372 132 370 128 356 128 340 150 340Z')], 'gelblich'],
    ['speiseroehre', 'Speiseröhre', 'Ösophagus', 'Verläuft hinter der Luftröhre. Sodbrennen kann sich anfühlen wie ein Herzinfarkt. Unterscheiden lässt sich das vor Ort nicht sicher.', 1, [linie('M148 0V120Q148 160 166 186', 8)], 'rosa2'],
    ['hohlvene', 'Untere Hohlvene', 'Vena cava inferior', 'Führt das Blut aus Beinen und Bauch zum Herzen, rechts neben der Aorta. In der Spätschwangerschaft drückt die Gebärmutter in Rückenlage darauf.', 1, [linie('M136 150V300M136 298 122 330', 10)], 'blau'],
    ['aorta', 'Hauptschlagader', 'Aorta', 'Steigt aus dem Herzen auf, macht einen Bogen und läuft vor der Wirbelsäule nach unten. Reißt eine Aussackung im Bauch, bleiben oft nur Minuten.', 1, [linie('M142 116V84Q144 68 157 70 166 74 164 92V300M164 298 180 330M162 298 146 330', 10)], 'rot'],
    ['niere', 'Nieren', 'Ren', 'Liegen hinten, rechts etwas tiefer, geschützt von den unteren Rippen. Schmerzt es beim Beklopfen der Flanke, denkt man an eine Nierenentzündung oder einen Stein.', 1, [voll('M112 214Q92 206 86 230 86 254 106 258 116 252 108 238 108 226 112 214Z'), voll('M190 204Q210 196 216 220 216 244 196 248 186 242 194 228 194 216 190 204Z')], 'braun'],
    ['harnleiter', 'Harnleiter', 'Ureter', 'Dünne Schläuche von der Niere zur Blase. Steckt ein Stein fest, kommt der Schmerz in Wellen und zieht bis in die Leiste. Betroffene können nicht stillhalten.', 1, [linie('M108 240Q118 290 136 344M194 230Q190 290 164 344', 4)], 'gelblich'],
    ['bauchspeicheldruese', 'Bauchspeicheldrüse', 'Pankreas', 'Liegt quer hinter dem Magen. Sie bildet Insulin und Verdauungssäfte. Eine Entzündung macht einen gürtelförmigen Schmerz im Oberbauch.', 1, [voll('M124 204Q136 194 150 202 184 200 214 188 220 194 214 202 184 218 150 218 140 232 128 226 118 216 124 204Z')], 'haut'],
  ],
};
export const TAFELN = { skelett: SKELETT, organe: ORGANE };

const mischen = (a) => a.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);

export function tafel(el, art, { fertig } = {}) {
  const t = TAFELN[art], [b, h] = t.masse, mehr = t.ansichten.length > 1;
  let ansicht = 0, liste = null, nr = 0, gut = 0, versuche = 0;
  const flaechen = (a) => t.teile.filter((x) => x[4] === a);
  el.innerHTML = `<div class="anatomie ${art}">${mehr ? `<div class="chips" role="group" aria-label="Ansicht">${t.ansichten.map(([n], i) => `<button type="button" class="chip" data-a="${i}">${n}</button>`).join('')}</div>` : ''}
    <div class="feld"><svg viewBox="0 0 ${b} ${h}" role="group" aria-label="${t.titel}">${t.umriss ? `<path class="umriss" d="${t.umriss}"/>` : ''}${t.ansichten.map((_, a) => `<g data-ebene="${a}"><g class="griff" aria-hidden="true">${flaechen(a).map(([id, , , , , f]) => `<g data-id="${id}">${f.map((g) => g(9)).join('')}</g>`).join('')}</g>${flaechen(a).map(([id, n, , , , f, farbe = 'knochen']) => `<g class="teil o-${farbe}" data-id="${id}" role="button" tabindex="0" aria-label="${n}"><g class="rand">${f.map((g) => g(3)).join('')}</g><g class="innen">${f.map((g) => g(0)).join('')}</g></g>`).join('')}</g>`).join('')}</svg>
    <div class="legende-a"><div class="text" aria-live="polite"></div><button type="button" class="knopf zweit" data-quiz></button></div></div></div>`;
  const q = (s) => el.querySelector(s), text = q('.text'), knopf = q('[data-quiz]');
  const markiere = (id, k = 'an') => el.querySelectorAll(`.teil[data-id="${id}"]`).forEach((x) => x.classList.add(k));
  const leeren = () => el.querySelectorAll('.teil').forEach((x) => x.classList.remove('an', 'gut', 'falsch'));
  const zeigeAnsicht = (a) => { ansicht = a; el.querySelectorAll('[data-ebene]').forEach((g) => { g.style.display = Number(g.dataset.ebene) === a ? '' : 'none'; }); el.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', Number(c.dataset.a) === a)); };
  const lernen = () => { liste = null; leeren(); text.innerHTML = `<p>${t.hinweis}</p>`; knopf.textContent = 'Mich abfragen'; };
  const erklaere = (x) => `<h3>${x[1]}</h3><p class="latein">${x[2]}</p><p>${zeile(x[3])}</p>`;
  const frage = () => {
    leeren(); versuche = 0;
    if (nr >= liste.length) { const n = liste.length; fertig?.(gut, n); liste = null; text.innerHTML = `<h3>${gut} von ${n} auf Anhieb gefunden</h3>`; knopf.textContent = 'Noch einmal'; return; }
    zeigeAnsicht(liste[nr][4]);
    text.innerHTML = `<p class="zaehler">${nr + 1} von ${liste.length}</p><h3>Wo ist: ${liste[nr][1]}?</h3>`; knopf.textContent = 'Abfrage beenden';
  };
  const start = () => { liste = mischen(t.teile).slice(0, 10); nr = 0; gut = 0; frage(); };
  const waehle = (id) => {
    const x = t.teile.find((y) => y[0] === id);
    if (!liste) { leeren(); markiere(id); text.innerHTML = erklaere(x); return; }
    if (versuche < 0) return;
    const soll = liste[nr];
    if (id === soll[0] || versuche === 1) {
      const ok = id === soll[0]; if (ok && !versuche) gut++;
      leeren(); markiere(soll[0], 'gut'); if (!ok) markiere(id, 'falsch'); versuche = -1;
      text.innerHTML = `<div class="rueck ${ok ? 'gut' : 'schlecht'}"><strong>${ok ? 'Richtig.' : 'Hier liegt es.'}</strong></div>${erklaere(soll)}<button type="button" class="knopf" data-weiter>Weiter</button>`;
      text.querySelector('[data-weiter]').focus({ preventScroll: true });
    } else { versuche = 1; markiere(id, 'falsch'); text.querySelector('.tipp')?.remove(); text.insertAdjacentHTML('beforeend', `<p class="tipp">Das ist: ${x[1]}. Ein Versuch noch.</p>`); }
  };
  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-weiter]')) { nr++; frage(); return; }
    if (e.target.closest('[data-quiz]')) { if (liste) lernen(); else start(); return; }
    const c = e.target.closest('.chip'); if (c) { zeigeAnsicht(Number(c.dataset.a)); if (!liste) lernen(); return; }
    const g = e.target.closest('[data-id]'); if (g) waehle(g.dataset.id);
  });
  el.addEventListener('keydown', (e) => { const g = e.target.closest('.teil'); if (g && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); waehle(g.dataset.id); } });
  zeigeAnsicht(0); lernen();
  return { start };
}
