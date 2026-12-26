import { STREIFE } from './inhalt/typisch.js';
import { RHYTHMEN, monitor } from './ekg.js';
import { abbildungenEinsetzen } from './abbildungen.js';
import { tafel } from './anatomie.js';
import { stand, sichern } from './speicher.js';

export const mischen = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const bestwert = (k, v) => { const alt = Number(stand.bestwerte[k]) || 0; if (v > alt) { stand.bestwerte[k] = v; sichern(); } return Math.max(alt, v); };

/* ── Reanimationstakt ─────────────────────────────────────── */
function takt(el) {
  el.innerHTML = `<p class="vorspann">Tippe im Rhythmus auf die große Fläche, als würdest du drücken. Nach 30 Kompressionen folgen zwei Beatmungen. Eine Runde dauert zwei Minuten, dann würdet ihr wechseln.</p>
    <div class="takt"><div class="skala" aria-hidden="true"><i class="ziel"></i><b></b><span style="left:0">60</span><span style="left:44.4%">100</span><span style="left:66.6%">120</span><span style="left:100%">150</span></div>
    <button type="button" class="thorax"><strong>Hier tippen</strong><span>Der erste Tipp startet die Runde</span></button>
    <dl class="messwerte"><div><dt>Tempo</dt><dd data-w="tempo">0</dd></div><div><dt>Kompression</dt><dd data-w="zahl">0 / 30</dd></div><div><dt>Zeit übrig</dt><dd data-w="zeit">2:00</dd></div></dl></div>
    <div class="reihe"><button type="button" class="knopf zweit" data-ton aria-pressed="false">Taktgeber mit Ton (110)</button></div><p class="klein">Kein Ton? Am iPhone den Stummschalter ausstellen und die Lautstärke erhöhen.</p><div class="auswertung" aria-live="polite"></div>`;
  const q = (s) => el.querySelector(s), w = (n) => q(`[data-w=${n}]`);
  const flaeche = q('.thorax');
  let tipps = [], zahl = 0, beginn = 0, uhr = 0, atmen = 0, alle = [], ton = null, tonUhr = 0;
  const ruhe = () => { clearInterval(uhr); uhr = 0; clearTimeout(atmen); atmen = 0; };
  const beschriften = (a, b) => { flaeche.innerHTML = `<strong>${a}</strong><span>${b}</span>`; };
  const ende = () => {
    ruhe(); beginn = 0;
    const gut = alle.filter((r) => r >= 100 && r <= 120).length, p = alle.length ? Math.round(gut / alle.length * 100) : 0, m = alle.length ? Math.round(alle.reduce((a, b) => a + b, 0) / alle.length) : 0;
    const b = bestwert('takt', p);
    q('.auswertung').innerHTML = `<h2>${p} % der Kompressionen im Zielbereich</h2><p>Dein Durchschnitt: ${m} pro Minute. ${m < 100 ? 'Etwas schneller drücken.' : m > 120 ? 'Langsamer. Bei hohem Tempo füllt sich das Herz nicht mehr richtig.' : 'Das Tempo passt.'} Bester Wert bisher: ${b} %.</p><p>In echt wird es nach zwei Minuten anstrengend, und die Tiefe lässt nach, bevor du es merkst. Deshalb der Wechsel.</p>`;
    beschriften('Noch eine Runde', 'Tippen zum Starten'); flaeche.disabled = true; setTimeout(() => { flaeche.disabled = false; }, 1500);
  };
  const tick = () => { const r = Math.max(0, 120 - Math.floor((performance.now() - beginn) / 1000)); w('zeit').textContent = `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`; if (!r) ende(); };
  const tippen = (e) => {
    e.preventDefault();
    if (flaeche.disabled || atmen) return;
    const t = performance.now();
    if (!beginn) { beginn = t; tipps = []; zahl = 0; alle = []; q('.auswertung').innerHTML = ''; uhr = setInterval(() => (el.isConnected ? tick() : ruhe()), 250); }
    zahl++; tipps.push(t); if (tipps.length > 6) tipps.shift();
    navigator.vibrate?.(12);
    flaeche.classList.remove('tipp'); void flaeche.offsetWidth; flaeche.classList.add('tipp');
    if (tipps.length > 2) {
      const r = Math.round(60000 / ((tipps.at(-1) - tipps[0]) / (tipps.length - 1)));
      alle.push(r); w('tempo').textContent = r;
      q('.skala b').style.left = `${Math.min(100, Math.max(0, (r - 60) / 90 * 100))}%`;
      beschriften(r < 100 ? 'Schneller' : r > 120 ? 'Langsamer' : 'Gut so', `${zahl} von 30`);
    } else beschriften('Weiter', `${zahl} von 30`);
    w('zahl').textContent = `${zahl} / 30`;
    if (zahl === 30) { beschriften('Zweimal beatmen', 'je eine Sekunde, dann sofort weiter'); flaeche.classList.add('atem'); atmen = setTimeout(() => { atmen = 0; zahl = 0; tipps = []; flaeche.classList.remove('atem'); beschriften('Weiterdrücken', '0 von 30'); }, 4000); }
  };
  flaeche.addEventListener('pointerdown', tippen);
  flaeche.addEventListener('keydown', (e) => { if (!e.repeat && (e.key === ' ' || e.key === 'Enter')) tippen(e); });
  const tonAus = () => { clearInterval(tonUhr); tonUhr = 0; ton?.close(); ton = null; };
  q('[data-ton]').addEventListener('click', (e) => {
    const an = !ton; e.currentTarget.setAttribute('aria-pressed', an);
    if (!an) { tonAus(); return; }
    ton = new (window.AudioContext || window.webkitAudioContext)(); ton.resume?.();
    let naechst = ton.currentTime + 0.1;
    tonUhr = setInterval(() => {
      if (!el.isConnected) { tonAus(); return; }
      while (naechst < ton.currentTime + 0.3) {
        const o = ton.createOscillator(), g = ton.createGain();
        o.frequency.value = 880; g.gain.setValueAtTime(0.25, naechst); g.gain.exponentialRampToValueAtTime(0.001, naechst + 0.06);
        o.connect(g).connect(ton.destination); o.start(naechst); o.stop(naechst + 0.07); naechst += 60 / 110;
      }
    }, 80);
  });
  return () => { ruhe(); if (ton) tonAus(); };
}

/* ── EKG ──────────────────────────────────────────────────── */
function ekg(el) {
  el.innerHTML = `<p class="vorspann">Zehn Kurven. Benenne den Rhythmus und überlege dabei: Wäre er schockbar? Die Auflösung verrät beides.</p><div class="schirm hoch"><canvas role="img" aria-label="Unbekannte EKG-Kurve"></canvas><span class="zusatz"></span></div><div class="frage"></div>`;
  const alle = Object.keys(RHYTHMEN), runde = mischen(alle).slice(0, 10);
  const m = monitor(el.querySelector('canvas'), runde[0]), f = el.querySelector('.frage');
  let i = 0, gut = 0;
  const zeige = () => {
    if (i >= runde.length) { const b = bestwert('ekg', gut); f.innerHTML = `<h2>${gut} von 10 erkannt</h2><p>Bester Wert bisher: ${b} von 10. Verwechslungen sind normal. Echte Kurven sind unordentlicher als diese hier.</p><button type="button" class="knopf" data-neu>Neue Runde</button>`; f.querySelector('[data-neu]').onclick = () => ekg(el); return; }
    const r = runde[i]; m.zeige(r);
    el.querySelector('.zusatz').textContent = ['pea', 'vf', 'vt', 'asystolie'].includes(r) ? 'Kein Puls tastbar' : 'Puls tastbar';
    const wahl = mischen([r, ...mischen(alle.filter((x) => x !== r)).slice(0, 3)]);
    f.innerHTML = `<p class="zaehler">Kurve ${i + 1} von 10</p><div class="antworten">${wahl.map((x) => `<button type="button" class="antwort" data-r="${x}">${RHYTHMEN[x].name}</button>`).join('')}</div><div aria-live="polite"></div>`;
    f.querySelector('.antworten').onclick = (e) => {
      const b = e.target.closest('.antwort'); if (!b || b.disabled) return;
      const ok = b.dataset.r === r; if (ok) gut++;
      f.querySelectorAll('.antwort').forEach((x) => { x.disabled = true; if (x.dataset.r === r) x.classList.add('richtig'); else if (x === b) x.classList.add('falsch'); });
      f.lastElementChild.innerHTML = `<div class="rueck ${ok ? 'gut' : 'schlecht'}"><strong>${ok ? 'Richtig.' : `Das war: ${RHYTHMEN[r].name}.`}</strong> ${RHYTHMEN[r].text} <br><b>${RHYTHMEN[r].schock ? 'Ohne Puls schockbar.' : 'Nicht schockbar.'}</b></div><button type="button" class="knopf">Weiter</button>`;
      const w = f.lastElementChild.querySelector('.knopf'); w.onclick = () => { i++; zeige(); }; w.focus({ preventScroll: true });
    };
  };
  zeige();
  return m.ende;
}

/* ── Vorsichtung ──────────────────────────────────────────── */
// g gehfähig, a atmet, f Frequenz, b spritzende Blutung, r Radialispuls, k befolgt Aufforderungen
const OPFER = [
  ['Jugendlicher läuft umher, Platzwunde an der Stirn, weint laut.', { g: 1, a: 1, f: 24, b: 0, r: 1, k: 1 }],
  ['Frau sitzt am Bordstein, kann nicht aufstehen, Unterschenkel verformt.', { g: 0, a: 1, f: 22, b: 0, r: 1, k: 1 }],
  ['Mann liegt auf dem Rücken, blass, spricht nicht.', { g: 0, a: 1, f: 34, b: 0, r: 0, k: 0 }],
  ['Kein Brustkorbheben, auch nicht nach Überstrecken des Kopfes.', { g: 0, a: 0, f: 0, b: 0, r: 0, k: 0 }],
  ['Frau liegt, aus dem Oberarm spritzt hellrotes Blut.', { g: 0, a: 1, f: 26, b: 1, r: 1, k: 1 }],
  ['Älterer Herr geht am Arm seiner Frau, ist sehr verängstigt.', { g: 1, a: 1, f: 26, b: 0, r: 1, k: 1 }],
  ['Junge Frau liegt still, schaut dich an, sagt nichts Sinnvolles.', { g: 0, a: 1, f: 18, b: 0, r: 1, k: 0 }],
  ['Mann liegt mit Rückenschmerzen, spürt seine Beine nicht.', { g: 0, a: 1, f: 20, b: 0, r: 1, k: 1 }],
  ['Frau sitzt vornübergebeugt und ringt nach Luft.', { g: 0, a: 1, f: 38, b: 0, r: 1, k: 1 }],
  ['Busfahrer ist eingeklemmt und spricht mit dir, Becken schmerzt.', { g: 0, a: 1, f: 28, b: 0, r: 0, k: 1 }],
  ['Mann schnarcht langsam, enge Pupillen.', { g: 0, a: 1, f: 6, b: 0, r: 1, k: 0 }],
  ['Frau hält sich den gebrochenen Arm und kommt dir entgegen.', { g: 1, a: 1, f: 20, b: 0, r: 1, k: 1 }],
  ['Schülerin liegt, beide Knöchel geschwollen, antwortet klar.', { g: 0, a: 1, f: 18, b: 0, r: 1, k: 1 }],
  ['Mann schreit sehr laut, offener Unterarmbruch, blutet langsam, kann nicht stehen.', { g: 0, a: 1, f: 28, b: 0, r: 1, k: 1 }],
  ['Person liegt unter Trümmern, keine Atmung nach Freimachen des Mundes.', { g: 0, a: 0, f: 0, b: 0, r: 0, k: 0 }],
  ['Frau liegt mit hartem, schmerzendem Bauch, kaltschweißig.', { g: 0, a: 1, f: 26, b: 0, r: 0, k: 1 }],
];
const einstufen = (p) => p.g ? ['gruen', 'gehfähig'] : !p.a ? ['schwarz', 'keine Atmung nach Freimachen der Atemwege'] : p.f < 10 || p.f > 30 ? ['rot', `Atemfrequenz ${p.f}`] : p.b ? ['rot', 'spritzende Blutung'] : !p.r ? ['rot', 'kein Puls am Handgelenk'] : !p.k ? ['rot', 'befolgt keine Aufforderungen'] : ['gelb', 'nicht gehfähig, kein rotes Kriterium'];
const FARBE = { rot: 'Rot', gelb: 'Gelb', gruen: 'Grün', schwarz: 'Keine Atmung' };

function sichtung(el) {
  const runde = mischen(OPFER).slice(0, 10), falsch = [];
  el.innerHTML = `<p class="vorspann">Zehn Betroffene, einer nach dem anderen, nach mSTaRT. Das erste zutreffende Kriterium entscheidet. Die Uhr läuft ab deiner ersten Person.</p><details class="tiefer"><summary>Ablauf zum Nachsehen</summary><p>Gehfähig: Grün. Keine Atmung trotz freier Atemwege: kennzeichnen. Atmung unter 10 oder über 30: Rot. Spritzende Blutung: Rot. Kein Radialispuls: Rot. Befolgt keine Aufforderungen: Rot. Sonst Gelb.</p></details><div class="frage"><button type="button" class="knopf">Runde starten</button></div>`;
  const f = el.querySelector('.frage'); let i = 0, start = 0;
  const zeige = () => {
    if (i >= runde.length) {
      const s = Math.round((performance.now() - start) / 1000), n = 10 - falsch.length, b = bestwert('sichtung', n);
      f.innerHTML = `<h2>${n} von 10 richtig in ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} Minuten</h2><p>Im Schnitt ${Math.round(s / 10)} Sekunden pro Person, in echt sind 30 bis 60 üblich. Bester Wert bisher: ${b} von 10.</p>${falsch.length ? `<h3>Noch einmal ansehen</h3><ul>${falsch.map(([t, g, r, w]) => `<li>${t} Du: ${FARBE[g]}. Richtig: <strong>${FARBE[r]}</strong>, ${w}.</li>`).join('')}</ul>` : '<p>Kein Fehler. Genau so schnell muss es gehen, auch bei Lärm.</p>'}<button type="button" class="knopf">Neue Runde</button>`;
      f.querySelector('.knopf').onclick = () => sichtung(el); return;
    }
    const [t, p] = runde[i];
    f.innerHTML = `<p class="zaehler">Person ${i + 1} von 10</p><div class="anhaenger"><h2 tabindex="-1">${t}</h2><dl><div><dt>Gehen</dt><dd>${p.g ? 'ja' : 'nein'}</dd></div><div><dt>Atmung</dt><dd>${p.a ? `${p.f}/min` : 'keine'}</dd></div><div><dt>Radialispuls</dt><dd>${p.r ? 'tastbar' : 'nicht tastbar'}</dd></div><div><dt>Drückt Hand auf Aufforderung</dt><dd>${p.k ? 'ja' : 'nein'}</dd></div></dl></div><div class="sk">${Object.keys(FARBE).map((k) => `<button type="button" class="sk-${k}" data-k="${k}">${FARBE[k]}</button>`).join('')}</div>`;
    f.querySelector('h2').focus({ preventScroll: true });
    f.querySelector('.sk').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const [k, w] = einstufen(p); if (b.dataset.k !== k) falsch.push([t, b.dataset.k, k, w]); i++; zeige(); };
  };
  f.querySelector('.knopf').onclick = () => { start = performance.now(); zeige(); };
}

/* ── Glasgow Coma Scale ───────────────────────────────────── */
const GCS = {
  e: ['Augen', { 4: 'Die Augen sind offen.', 3: 'Die Augen sind geschlossen und öffnen sich, als du sie ansprichst.', 2: 'Die Augen öffnen sich erst beim Schmerzreiz.', 1: 'Die Augen bleiben auch beim Schmerzreiz geschlossen.' }, { 4: 'spontan', 3: 'auf Ansprache', 2: 'auf Schmerz', 1: 'keine' }],
  v: ['Sprache', { 5: 'Nennt Namen, Ort, Monat und was passiert ist.', 4: 'Spricht in Sätzen, glaubt aber, es sei Weihnachten 1998.', 3: 'Sagt nur einzelne Wörter ohne Zusammenhang.', 2: 'Stöhnt unverständlich.', 1: 'Gibt keinen Laut von sich.' }, { 5: 'orientiert', 4: 'verwirrt', 3: 'Wörter', 2: 'Laute', 1: 'keine' }],
  m: ['Bewegung', { 6: 'Drückt deine Hand, wenn du darum bittest.', 5: 'Greift gezielt nach deiner Hand, die den Schmerzreiz setzt.', 4: 'Zieht den Arm beim Schmerzreiz ungezielt weg.', 3: 'Beugt beim Schmerzreiz beide Arme krampfhaft an.', 2: 'Streckt beim Schmerzreiz Arme und Beine steif durch.', 1: 'Bewegt sich auch beim Schmerzreiz nicht.' }, { 6: 'auf Aufforderung', 5: 'gezielt', 4: 'ungezielt', 3: 'beugt', 2: 'streckt', 1: 'keine' }],
};
// Zusammenpassende Befunde, damit keine unmöglichen Kombinationen entstehen
const GCS_FAELLE = [[4, 5, 6], [4, 4, 6], [3, 4, 6], [3, 4, 5], [3, 3, 5], [2, 3, 5], [2, 2, 5], [2, 2, 4], [1, 2, 4], [1, 2, 3], [1, 1, 3], [1, 1, 2], [1, 1, 1], [3, 5, 6], [4, 3, 6], [4, 1, 6], [2, 1, 4], [3, 2, 5]];
function gcs(el) {
  let serie = 0;
  const neu = () => {
    const [e, v, m] = mischen(GCS_FAELLE)[0], soll = { e, v, m }, ist = {};
    el.innerHTML = `<p class="vorspann">Lies den Befund und vergib die Punkte. Gewertet wird die beste Reaktion.</p><div class="anhaenger"><p>${GCS.e[1][e]}</p><p>${GCS.v[1][v]}</p><p>${GCS.m[1][m]}</p></div>${Object.entries(GCS).map(([k, [n, , kurz]]) => `<fieldset class="punkte n${Object.keys(kurz).length}"><legend>${n}</legend><div>${Object.keys(kurz).sort((a, b) => b - a).map((p) => `<label><input type="radio" name="${k}" value="${p}"><span><b>${p}</b>${kurz[p]}</span></label>`).join('')}</div></fieldset>`).join('')}<button type="button" class="knopf" disabled>Prüfen</button><div aria-live="polite"></div>`;
    const k = el.querySelector('.knopf');
    el.onchange = (ev) => { ist[ev.target.name] = Number(ev.target.value); k.disabled = Object.keys(ist).length < 3; };
    k.onclick = () => {
      const summe = e + v + m, fehler = Object.keys(soll).filter((x) => soll[x] !== ist[x]);
      serie = fehler.length ? 0 : serie + 1; const b = bestwert('gcs', serie);
      el.querySelectorAll('input').forEach((x) => { x.disabled = true; if (Number(x.value) === soll[x.name]) x.parentElement.classList.add('richtig'); });
      k.nextElementSibling.innerHTML = `<div class="rueck ${fehler.length ? 'schlecht' : 'gut'}"><strong>GCS ${summe}: E${e} V${v} M${m}.</strong> ${fehler.length ? `Schau dir noch einmal an: ${fehler.map((x) => GCS[x][0]).join(', ')}.` : 'Alles richtig.'} ${summe <= 8 ? 'Bei 8 oder weniger sind die Schutzreflexe unsicher: Atemweg schützen.' : ''}</div><p>Richtig in Folge: ${serie}. Beste Serie: ${b}.</p><button type="button" class="knopf">Nächste Person</button>`;
      k.hidden = true; const w = k.nextElementSibling.querySelector('.knopf'); w.onclick = neu; w.focus();
    };
  };
  neu();
  return () => { el.onchange = null; };
}

/* ── Buchstabieren ────────────────────────────────────────── */
const ALPHA = {
  alt: { name: 'Vornamen (im BOS-Funk verbreitet)', a: 'Anton Berta Cäsar Dora Emil Friedrich Gustav Heinrich Ida Julius Kaufmann Ludwig Martha Nordpol Otto Paula Quelle Richard Samuel Theodor Ulrich Viktor Wilhelm Xanthippe Ypsilon Zacharias'.split(' ') },
  stadt: { name: 'Städte (DIN 5009 seit 2022)', a: 'Aachen Berlin Chemnitz Düsseldorf Essen Frankfurt Goslar Hamburg Ingelheim Jena Köln Leipzig München Nürnberg Offenbach Potsdam Quickborn Rostock Salzwedel Tübingen Unna Völklingen Wuppertal Xanten Ypsilon Zwickau'.split(' ') },
};
const WOERTER = ['TRAGE', 'NOTARZT', 'BRUECKE', 'SIRENE', 'VERBAND', 'ZELT', 'FUNK', 'KREUZUNG', 'INSULIN', 'HAUSNUMMER', 'QUARTIER', 'JACKE', 'PYLON', 'MAXSTRASSE', 'WACHE', 'GERUEST'];
function funk(el) {
  let art = 'alt';
  const neu = () => {
    const wort = mischen(WOERTER)[0], L = ALPHA[art].a; let i = 0, fehler = 0;
    el.innerHTML = `<p class="vorspann">Buchstabiere das Wort. Sprich dabei laut mit, das hilft am meisten.</p><div class="chips">${Object.entries(ALPHA).map(([k, v]) => `<button type="button" class="chip" data-art="${k}" aria-pressed="${k === art}">${v.name}</button>`).join('')}</div><p class="wort" aria-label="${wort}">${[...wort].map((c) => `<span>${c}</span>`).join('')}</p><div class="antworten zwei"></div><p class="gesprochen" aria-live="polite"></p><details class="tiefer"><summary>Ganzes Alphabet</summary><p>${L.join(', ')}</p></details>`;
    const zeige = () => {
      [...el.querySelectorAll('.wort span')].forEach((s, n) => { s.className = n < i ? 'da' : n === i ? 'dran' : ''; });
      const box = el.querySelector('.antworten');
      if (i >= wort.length) { box.innerHTML = `<button type="button" class="knopf">Nächstes Wort</button>`; box.firstChild.onclick = neu; box.firstChild.focus(); el.querySelector('.gesprochen').textContent += fehler ? ` (${fehler} Fehler)` : ' (fehlerfrei)'; return; }
      const r = L[wort.charCodeAt(i) - 65];
      box.innerHTML = mischen([r, ...mischen(L.filter((x) => x !== r)).slice(0, 3)]).map((x) => `<button type="button" class="antwort">${x}</button>`).join('');
      box.onclick = (e) => { const b = e.target.closest('.antwort'); if (!b) return; if (b.textContent === r) { i++; el.querySelector('.gesprochen').textContent = [...wort].slice(0, i).map((c) => L[c.charCodeAt(0) - 65]).join(', '); zeige(); } else { fehler++; b.classList.add('falsch'); b.disabled = true; } };
    };
    el.querySelector('.chips').onclick = (e) => { const b = e.target.closest('.chip'); if (b) { art = b.dataset.art; neu(); } };
    zeige();
  };
  neu();
}

function anatomie(el, art = 'skelett') {
  el.innerHTML = `<p class="vorspann">Zehn Fragen, je zwei Versuche. Gezählt wird, was du auf Anhieb findest.</p><div class="wahl" role="group" aria-label="Tafel">${[['skelett', 'Skelett'], ['organe', 'Organe']].map(([k, n]) => `<button type="button" class="chip" data-tafel="${k}" aria-pressed="${k === art}">${n}</button>`).join('')}</div><div class="abb"></div>`;
  el.querySelector('.wahl').onclick = (e) => { const b = e.target.closest('[data-tafel]'); if (b) anatomie(el, b.dataset.tafel); };
  tafel(el.querySelector('.abb'), art, { fertig: (gut) => bestwert('anatomie', gut) }).start();
}

function streife(el) {
  // Fünf harmlose und fünf ernste Lagen, gemischt
  const liste = mischen([0, 1].flatMap((w) => mischen(STREIFE.filter((x) => x[1] === w)).slice(0, 5))); let i = 0; const falsch = [];
  const zeige = () => {
    if (i >= liste.length) {
      const n = liste.length - falsch.length; bestwert('streife', n);
      const zu = falsch.filter((x) => x[1]).length;
      el.innerHTML = `<h2 tabindex="-1">${n} von ${liste.length} richtig</h2><p>${!falsch.length ? 'Alles richtig eingeschätzt.' : zu ? `${zu === 1 ? 'Ein ernster Fall ist' : `${zu} ernste Fälle sind`} dir entgangen. Im Zweifel lieber einmal zu früh rufen.` : 'Du hast vorsichtig entschieden. Das ist am Anfang der bessere Fehler.'}</p>${falsch.length ? `<h3>Zum Nachlesen</h3><ul>${[...new Map(falsch.map((x) => [x[3], x])).values()].map((x) => `<li><a href="#/lektion/${x[3]}">${x[0]}</a></li>`).join('')}</ul>` : ''}<button type="button" class="knopf">Neuer Nachmittag</button>`;
      el.querySelector('.knopf').onclick = () => streife(el); el.querySelector('h2').focus({ preventScroll: true }); return;
    }
    const f = liste[i];
    el.innerHTML = `${i ? '' : '<p class="vorspann">Du bist auf Fußstreife. Versorgst du selbst oder rufst du den Rettungsdienst? Ernste Fälle kommen hier viel öfter vor als in Wirklichkeit.</p>'}<p class="zaehler">Fall ${i + 1} von ${liste.length}</p><p class="lagetext" tabindex="-1">${f[0]}</p><div class="antworten">${['Selbst versorgen', 'Rettungsdienst rufen'].map((t, w) => `<button type="button" class="antwort" data-w="${w}">${t}</button>`).join('')}</div><div class="danach" aria-live="polite"></div>`;
    if (i) el.querySelector('.lagetext').focus({ preventScroll: true });
    el.querySelector('.antworten').onclick = (e) => {
      const b = e.target.closest('.antwort'); if (!b || b.disabled) return;
      const ok = Number(b.dataset.w) === f[1]; if (!ok) falsch.push(f);
      el.querySelectorAll('.antwort').forEach((x) => { x.disabled = true; if (Number(x.dataset.w) === f[1]) x.classList.add('richtig'); else if (x === b) x.classList.add('falsch'); });
      const d = el.querySelector('.danach'); d.innerHTML = `<div class="rueck ${ok ? 'gut' : 'schlecht'}"><strong>${ok ? 'Richtig.' : 'Anders entscheiden.'}</strong> ${f[2]}</div><button type="button" class="knopf">${i + 1 < liste.length ? 'Weitergehen' : 'Auswertung'}</button>`;
      const k = d.querySelector('.knopf'); k.onclick = () => { i++; zeige(); }; k.focus({ preventScroll: true }); k.scrollIntoView({ block: 'nearest' });
    };
  };
  zeige();
}

function haut(el) {
  el.innerHTML = '<p class="vorspann">Tippe verbrannte Körperteile an und lies die Fläche ab. Gezählt wird ab Grad 2. Ab 10 % ist eine Spezialklinik zu erwägen.</p><figure class="abb" data-abb="neunerregel"></figure>';
  abbildungenEinsetzen(el);
}

export const TRAINER = {
  streife: { titel: 'Nachmittag auf dem Stadtfest', text: 'Selbst versorgen oder nachfordern?', start: streife, best: (b) => `${b} von 10` },
  takt: { titel: 'Reanimationstakt', text: '30 zu 2 im richtigen Tempo', start: takt, best: (b) => `${b} % im Zielbereich` },
  ekg: { titel: 'EKG erkennen', text: 'Zehn Rhythmen, schockbar oder nicht', start: ekg, best: (b) => `${b} von 10` },
  sichtung: { titel: 'Vorsichtung', text: 'Zehn Betroffene, vier Möglichkeiten, eine Uhr', start: sichtung, best: (b) => `${b} von 10` },
  gcs: { titel: 'Glasgow Coma Scale', text: 'Befund lesen, Punkte vergeben', start: gcs, best: (b) => `Serie ${b}` },
  funk: { titel: 'Buchstabieren', text: 'Altes und neues Funkalphabet', start: funk },
  anatomie: { titel: 'Anatomie finden', text: 'Knochen und Organe am Bild zeigen', start: anatomie, best: (b) => `${b} von 10` },
  haut: { titel: 'Verbrannte Fläche', text: 'Neunerregel zum Antippen', start: haut },
};
