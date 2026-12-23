import m1 from './inhalt/1-ankommen.js';
import m2 from './inhalt/2-fundament.js';
import m3 from './inhalt/3-notfaelle.js';
import m4 from './inhalt/4-einsatz.js';
import m5 from './inhalt/5-katastrophe.js';
import FAELLE from './inhalt/faelle.js';
import { PRUEFSTAND, GRAD, PRUEFDATUM } from './inhalt/pruefstand.js';
import { ROLLEN, BEREICHE, LERNWEGE } from './inhalt/rollen.js';
import { abkuerzungen, quellen } from './inhalt/nachschlagen.js';
import { setzen, zeile, esc } from './text.js';
import { karteZeichnen, zeichen } from './karte.js';
import { abbildungenEinsetzen } from './abbildungen.js';
import { TRAINER, mischen } from './trainer.js';
import { stand, sichern, kennung, faellig, bewerten, naechstesFach, TAGE, alsText, ausText, loeschen } from './speicher.js';

/* ── Bestand ──────────────────────────────────────────────── */
const MODULE = [...m1, ...m2, ...m3, ...m4, ...m5];
const LEKTIONEN = MODULE.flatMap((m) => m.lektionen.map((l) => ({ ...l, modul: m })));
const lektion = (id) => LEKTIONEN.find((l) => l.id === id);
const gelesen = (id) => !!stand.gelesen[id];
const lernweg = () => (Object.hasOwn(LERNWEGE, stand.weg) ? stand.weg : 'san');
const aufWeg = (l) => LERNWEGE[lernweg()][1].includes(ROLLEN[l.id]?.[0] || 'san');
const imWeg = (m) => m.lektionen.some(aufWeg);
const anteil = (m) => { const ls = imWeg(m) ? m.lektionen.filter(aufWeg) : m.lektionen; return ls.filter((l) => gelesen(l.id)).length / ls.length; };
const FRAGEN = LEKTIONEN.flatMap((l) => l.fragen.map((f) => ({ f, l, key: kennung(l.id, f[0]) })));
const KARTEN = LEKTIONEN.flatMap((l) => l.karten.map((k) => ({ v: k[0], r: k[1], l, key: kennung(l.id, k[0]) })));
const offeneKarten = () => KARTEN.filter((k) => gelesen(k.l.id) && faellig(k.key));
const zahl = (n, eins, viele) => `${n} ${n === 1 ? eins : viele}`;

const inhalt = document.getElementById('inhalt');
const hinweisfeld = document.getElementById('hinweis');
let aufraeumen = null;
let offlineBereit = false;
let hinweisUhr = 0;
function hinweis(text, knopf, tun) {
  clearTimeout(hinweisUhr);
  hinweisfeld.innerHTML = `<div><span>${esc(text)}</span>${knopf ? `<button type="button">${esc(knopf)}</button>` : ''}</div>`;
  if (knopf) hinweisfeld.querySelector('button').onclick = tun;
  else hinweisUhr = setTimeout(() => { hinweisfeld.innerHTML = ''; }, 3500);
}

/* ── Navigation ───────────────────────────────────────────── */
const NAV = [
  ['', 'Karte', 'M3 6 9 3l6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15M15 6v15'],
  ['ueben', 'Üben', 'M4 7h12v13H4ZM8 7V4h12v13h-4M7.5 13.5l2 2 3.5-4'],
  ['einsaetze', 'Einsätze', 'M6 17v-5a6 6 0 0 1 12 0v5M4 17h16v3H4ZM12 2v1.5M3.5 6l1.5 1M20.5 6 19 7'],
  ['nachschlagen', 'Suchen', 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.5 15.5 21 21'],
  ['fuermich', 'Für mich', 'M5 21V3h13l-3 5 3 5H5'],
];
document.querySelector('.leiste').innerHTML = NAV.map(([p, n, d]) => `<a href="#/${p}" data-p="${p}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg><span>${n}</span></a>`).join('');
const BEREICH = { modul: '', lektion: '', einsatz: 'einsaetze' };

/* ── Fragen ───────────────────────────────────────────────── */
// Stellt Fragen nacheinander. pruefung: ohne sofortige Rückmeldung.
function fragenrunde(el, liste, { fertig, pruefung = false, antworten = [] }) {
  let i = 0;
  const zeige = () => {
    if (i >= liste.length) { fertig(antworten); return; }
    const { f: [frage, richtig, falsch, warum], key } = liste[i], mehrere = richtig.length > 1;
    const optionen = mischen([...richtig, ...falsch]);
    el.innerHTML = `<p class="zaehler">Frage ${i + 1} von ${liste.length}${mehrere ? ', mehrere Antworten richtig' : ''}</p><h3 class="fragetext" tabindex="-1">${zeile(frage)}</h3><div class="antworten" role="group">${optionen.map((o, n) => `<button type="button" class="antwort" aria-pressed="false" data-n="${n}">${zeile(o)}</button>`).join('')}</div><div class="danach" aria-live="polite"></div>`;
    const box = el.querySelector('.antworten'), danach = el.querySelector('.danach');
    if (i > 0) el.querySelector('.fragetext').focus({ preventScroll: true });
    const werten = () => {
      const gewaehlt = [...box.children].filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => optionen[b.dataset.n]);
      const ok = gewaehlt.length === richtig.length && gewaehlt.every((g) => richtig.includes(g));
      antworten.push({ ...liste[i], ok, gewaehlt });
      const s = stand.fragen[key] || { r: 0, f: 0 }; stand.fragen[key] = { r: s.r + (ok ? 1 : 0), f: s.f + (ok ? 0 : 1) }; sichern();
      if (pruefung) { i++; zeige(); return; }
      [...box.children].forEach((b) => { const o = optionen[b.dataset.n]; b.disabled = true; if (richtig.includes(o)) b.classList.add('richtig'); else if (gewaehlt.includes(o)) b.classList.add('falsch'); });
      danach.innerHTML = `<div class="rueck ${ok ? 'gut' : 'schlecht'}"><strong>${ok ? 'Richtig.' : 'Nicht ganz.'}</strong> ${zeile(warum)}</div><button type="button" class="knopf">${i + 1 < liste.length ? 'Nächste Frage' : 'Abschließen'}</button>`;
      const w = danach.querySelector('.knopf'); w.onclick = () => { i++; zeige(); }; w.focus({ preventScroll: true });
      w.scrollIntoView({ block: 'nearest' });
    };
    box.onclick = (e) => {
      const b = e.target.closest('.antwort'); if (!b || b.disabled) return;
      if (!mehrere) { b.setAttribute('aria-pressed', 'true'); werten(); return; }
      b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
      danach.innerHTML = box.querySelector('[aria-pressed=true]') ? '<button type="button" class="knopf">Antwort prüfen</button>' : '';
      if (danach.firstChild) danach.firstChild.onclick = werten;
    };
  };
  zeige();
}

/* ── Ansichten ────────────────────────────────────────────── */
const kopf = (zurueck, name, titel, text = '') => `<header class="kopf">${zurueck != null ? `<a class="zurueck" href="#/${zurueck}">${name}</a>` : ''}<h1 tabindex="-1">${titel}</h1>${text ? `<p class="vorspann">${text}</p>` : ''}</header>`;

function karte() {
  const weg = LEKTIONEN.filter(aufWeg), n = weg.find((l) => !gelesen(l.id)), da = weg.filter((l) => gelesen(l.id)).length, offen = offeneKarten().length;
  inhalt.innerHTML = `<div class="lage"><div class="blatt">${karteZeichnen(MODULE, anteil, imWeg)}</div>
    <aside class="bericht"><h1 tabindex="-1">Lagebild</h1>
      ${da ? `<p>${da} von ${weg.length} Lektionen auf deinem Lernweg gelesen.${offen ? ` <a href="#/ueben/karten">${zahl(offen, 'Karte wartet', 'Karten warten')}</a> auf Wiederholung.` : ''}</p>` : `<p>Erst ein Bild der Lage, dann der Entschluss: Hier lernst du, was dich im Ehrenamt bei den Maltesern erwartet, mit Blick auf Dormagen und Zons, von der ersten Streife bis zur Vorbereitung auf den Rettungssanitäter.</p>`}
      ${n ? `<a class="weiter" href="#/lektion/${n.id}">${zeichen(n.modul.id, 46)}<span><small>${da ? 'Weiter mit' : 'Beginnen mit'}</small><strong>${n.titel}</strong><small>${n.modul.titel}, ${n.min} Minuten</small></span></a>` : `<a class="weiter" href="#/fuermich">${zeichen('entschluss', 46)}<span><small>Lernweg geschafft</small><strong>Dein Entschluss</strong><small>Was sagt dein Lagebild?</small></span></a>`}
      <section class="lernweg"><h2 id="lw">Dein Lernweg</h2><div class="chips" role="group" aria-labelledby="lw">${Object.entries(LERNWEGE).map(([k, [name]]) => `<button type="button" class="chip" data-weg="${k}" aria-pressed="${k === lernweg()}">${name}</button>`).join('')}</div><p class="klein">${zahl(weg.length, 'Lektion', 'Lektionen')}. ${LERNWEGE[lernweg()][2]} <a href="#/lektion/malteser-bereiche">Was ist der Unterschied?</a></p></section>
      <details class="tiefer"><summary>Was diese App ist und was nicht</summary><p>Ein privates Lernprojekt, kein Angebot des Malteser Hilfsdienstes. Sie bereitet vor, ersetzt aber keinen Kurs: Reanimation, Verbände und Teamarbeit lernst du nur mit den Händen. Fachlicher Stand: Leitlinien 2025. Örtliche Vorgaben gehen immer vor. Im Notfall: <a href="tel:112">112</a>.</p></details>
    </aside></div>`;
  inhalt.querySelector('.lernweg .chips').onclick = (e) => {
    const b = e.target.closest('[data-weg]'); if (!b) return;
    stand.weg = b.dataset.weg; sichern(); karte(); inhalt.querySelector(`[data-weg="${stand.weg}"]`).focus({ preventScroll: true });
  };
}

function modul(id) {
  const m = MODULE.find((x) => x.id === id); if (!m) return nichtDa();
  const i = MODULE.indexOf(m);
  inhalt.innerHTML = `<div class="huelle">${kopf('', 'Karte', m.titel, m.kurz)}<ol class="lektionen">${m.lektionen.map((l) => `<li class="${gelesen(l.id) ? 'da' : ''}"><a href="#/lektion/${l.id}"><span><strong>${l.titel}</strong>${ROLLEN[l.id]?.[0] !== 'san' ? `<em>${BEREICHE[ROLLEN[l.id][0]]}${aufWeg(l) ? '' : ', später'}</em>` : ''}</span><small>${gelesen(l.id) ? 'Gelesen' : `${l.min} Minuten`}</small></a></li>`).join('')}</ol>
    <section><h2>Fragen zum Modul</h2><p>Alle ${m.lektionen.reduce((a, l) => a + l.fragen.length, 0)} Fragen aus diesem Modul am Stück.</p><div class="frage"><button type="button" class="knopf zweit">Fragen starten</button></div></section>
    ${MODULE[i + 1] ? `<p class="nachbar"><a href="#/modul/${MODULE[i + 1].id}">Nächstes Modul: ${MODULE[i + 1].titel}</a></p>` : ''}</div>`;
  inhalt.querySelector('.kopf').insertAdjacentHTML('afterbegin', `<div class="grosszeichen">${zeichen(m.id, 76)}</div>`);
  const f = inhalt.querySelector('.frage'), start = () => fragenrunde(f, mischen(FRAGEN.filter((x) => x.l.modul === m)), { fertig: (a) => { f.innerHTML = ergebnis(a); f.querySelector('.knopf').onclick = start; } });
  f.querySelector('.knopf').onclick = start;
}
const ergebnis = (a) => {
  const gut = a.filter((x) => x.ok).length, schlecht = a.filter((x) => !x.ok);
  return `<h3>${gut} von ${a.length} richtig</h3>${schlecht.length ? `<p>Diese Lektionen lohnen einen zweiten Blick:</p><ul>${[...new Set(schlecht.map((x) => x.l))].map((l) => `<li><a href="#/lektion/${l.id}">${l.titel}</a></li>`).join('')}</ul>` : '<p>Alles richtig.</p>'}<button type="button" class="knopf zweit">Noch einmal</button>`;
};

// Zeigt offen, was an Quellen abgeglichen ist und was nicht.
function pruefstand(id) {
  const p = PRUEFSTAND[id]; if (!p) return '';
  return `<details class="tiefer pruefstand grad-${p.grad}"><summary>Prüfstand: ${GRAD[p.grad]}</summary>${p.ok ? `<p><strong>Abgeglichen:</strong> ${zeile(p.ok)}</p>` : ''}${p.offen ? `<p><strong>Nicht abgeglichen:</strong> ${zeile(p.offen)}</p>` : ''}${p.q?.length ? `<ul>${p.q.map((k) => `<li><a href="${esc(quellen[k][2])}" target="_blank" rel="noopener">${quellen[k][0]}</a></li>`).join('')}</ul>` : ''}<p class="klein">Stand ${PRUEFDATUM}, abgeglichen von einer KI, nicht von einer Ausbildungskraft.</p></details>`;
}

// Zeigt je Lektion, was das Thema im Sanitätsdienst bedeutet und was erst später dazukommt.
function rollenhinweis(id) {
  const [b, san, mehr] = ROLLEN[id] || []; if (!san) return '';
  const zweit = b === 'kats' ? 'kats' : 'rd';
  const zeilen = [['sanitaetsdienst', 'san', san], [zweit === 'kats' ? 'kats' : 'rettungsdienst', zweit, mehr]];
  return `<dl class="rolle">${zeilen.map(([z, k, t]) => `<div>${zeichen(z, 38)}<dt>Im ${BEREICHE[k]}</dt><dd>${zeile(t)}</dd></div>`).join('')}</dl>`;
}

const REIZ = [[3, 'Reizt mich'], [2, 'Ist in Ordnung'], [1, 'Eher nicht meins']];
function lektionZeigen(id) {
  const l = lektion(id); if (!l) return nichtDa();
  const i = LEKTIONEN.indexOf(l), n = LEKTIONEN.slice(i + 1).find((x) => aufWeg(x) || !aufWeg(l));
  inhalt.innerHTML = `<article class="huelle">${kopf(`modul/${l.modul.id}`, l.modul.titel, l.titel)}${rollenhinweis(id)}<div class="lesetext">${setzen(l.text)}</div>${pruefstand(id)}
    <section class="pruefstein"><h2>Sitzt es?</h2><div class="frage"></div></section>
    <section class="reiz"><h2>Wie war dieses Thema für dich?</h2><p>Nicht, ob du es konntest, sondern ob du mehr davon willst. Das fließt in dein Lagebild ein.</p><div class="wahl" role="group" aria-label="Interesse">${REIZ.map(([w, t]) => `<button type="button" class="chip" data-w="${w}" aria-pressed="${stand.reiz[id] === w}">${t}</button>`).join('')}</div></section>
    <footer class="fuss">${n ? `<a class="weiter" href="#/lektion/${n.id}">${zeichen(n.modul.id, 46)}<span><small>Als Nächstes</small><strong>${n.titel}</strong><small>${n.modul.titel}, ${n.min} Minuten</small></span></a>` : `<a class="weiter" href="#/fuermich">${zeichen('entschluss', 46)}<span><small>Letzte Lektion auf deinem Lernweg</small><strong>Dein Entschluss</strong></span></a>`}</footer></article>`;
  abbildungenEinsetzen(inhalt);
  const f = inhalt.querySelector('.frage');
  const abschluss = () => { const neu = !gelesen(id); if (neu) { stand.gelesen[id] = Date.now(); sichern(); } return neu; };
  const start = () => fragenrunde(f, l.fragen.map((q) => ({ f: q, l, key: kennung(id, q[0]) })), { fertig: (a) => {
    const neu = abschluss(), gut = a.filter((x) => x.ok).length;
    f.innerHTML = `<h3 tabindex="-1">${gut} von ${a.length} richtig, Lektion abgeschlossen</h3>${neu ? `<p>${zahl(l.karten.length, 'neue Karte liegt', 'neue Karten liegen')} jetzt in deinem <a href="#/ueben/karten">Karteikasten</a>.</p>` : ''}<button type="button" class="knopf zweit">Fragen wiederholen</button>`;
    f.querySelector('.knopf').onclick = start; f.querySelector('h3').focus({ preventScroll: true });
  } });
  start();
  inhalt.querySelector('.reiz .wahl').onclick = (e) => {
    const b = e.target.closest('.chip'); if (!b) return;
    const w = Number(b.dataset.w); if (stand.reiz[id] === w) delete stand.reiz[id]; else stand.reiz[id] = w; sichern();
    inhalt.querySelectorAll('.reiz .chip').forEach((c) => c.setAttribute('aria-pressed', stand.reiz[id] === Number(c.dataset.w)));
  };
}

/* Üben */
function ueben(teil) {
  if (teil === 'karten') return karteikasten();
  if (teil === 'pruefung') return pruefung();
  if (TRAINER[teil]) { const t = TRAINER[teil]; inhalt.innerHTML = `<div class="huelle">${kopf('ueben', 'Üben', t.titel)}<div class="trainer"></div></div>`; aufraeumen = t.start(inhalt.querySelector('.trainer')) || null; return; }
  if (teil) return nichtDa();
  const offen = offeneKarten().length, da = KARTEN.filter((k) => gelesen(k.l.id)).length;
  inhalt.innerHTML = `<div class="huelle">${kopf(null, '', 'Üben')}
    <a class="gross" href="#/ueben/karten"><strong>Karteikasten</strong><span>${offen ? `${zahl(offen, 'Karte ist', 'Karten sind')} fällig` : da ? 'Für heute ist alles wiederholt' : 'Füllt sich mit jeder Lektion, die du abschließt'}</span></a>
    <h2>Handgriffe und Blick schulen</h2><ul class="trainerliste">${Object.entries(TRAINER).map(([k, t]) => `<li><a href="#/ueben/${k}"><strong>${t.titel}</strong><span>${t.text}</span>${t.best && Number(stand.bestwerte[k]) ? `<small>Bestwert: ${t.best(Number(stand.bestwerte[k]))}</small>` : ''}</a></li>`).join('')}</ul>
    <h2>Wie weit bist du?</h2><a class="gross" href="#/ueben/pruefung"><strong>Probeprüfung</strong><span>30 Fragen in 30 Minuten, passend zu deinem Lernweg</span>${Number(stand.bestwerte.pruefung) ? `<small>Bestwert: ${Number(stand.bestwerte.pruefung)} %</small>` : ''}</a></div>`;
}

function karteikasten() {
  inhalt.innerHTML = `<div class="huelle schmal">${kopf('ueben', 'Üben', 'Karteikasten')}<div class="kasten"></div></div>`;
  const el = inhalt.querySelector('.kasten');
  const runde = (liste) => {
    let stapel = mischen(liste).slice(0, 20); const anfang = stapel.length;
    const zeige = () => {
      if (!stapel.length) {
        const rest = offeneKarten().length;
        el.innerHTML = `<h2 tabindex="-1">${zahl(anfang, 'Karte', 'Karten')} wiederholt</h2><p>${rest ? `Noch ${zahl(rest, 'Karte ist', 'Karten sind')} fällig.` : 'Für heute ist der Kasten leer. Karten, die du sicher weißt, kommen in größeren Abständen wieder.'}</p>${rest ? '<button type="button" class="knopf">Nächster Stapel</button>' : '<a class="knopf" href="#/">Zur Karte</a>'}`;
        el.querySelector('h2').focus({ preventScroll: true });
        if (rest) el.querySelector('.knopf').onclick = () => runde(offeneKarten()); return;
      }
      const k = stapel[0];
      el.innerHTML = `<p class="zaehler">Noch ${stapel.length} in diesem Stapel</p><div class="karteikarte"><p class="vorne" tabindex="-1">${zeile(k.v)}</p><div class="hinten" hidden><p>${zeile(k.r)}</p><a href="#/lektion/${k.l.id}">${k.l.titel}</a></div></div><div class="reihe urteil"><button type="button" class="knopf">Antwort zeigen</button></div>`;
      el.querySelector('.vorne').focus({ preventScroll: true });
      el.querySelector('.knopf').onclick = () => {
        el.querySelector('.hinten').hidden = false;
        const in_ = (u) => { const t = TAGE[naechstesFach(k.key, u)]; return t === 0 ? 'gleich noch einmal' : t === 1 ? 'morgen' : `in ${t} Tagen`; };
        el.querySelector('.urteil').innerHTML = [[0, 'Nicht gewusst'], [1, 'Gewusst'], [2, 'Leicht']].map(([u, t]) => `<button type="button" class="urteil-${u}" data-u="${u}"><strong>${t}</strong><small>${in_(u)}</small></button>`).join('');
        el.querySelector('[data-u="1"]').focus({ preventScroll: true });
        el.querySelector('.urteil').onclick = (e) => { const b = e.target.closest('[data-u]'); if (!b) return; const u = Number(b.dataset.u); bewerten(k.key, u); stapel.shift(); if (u === 0) stapel.splice(Math.min(3, stapel.length), 0, k); zeige(); };
      };
    };
    zeige();
  };
  const offen = offeneKarten();
  if (offen.length) return runde(offen);
  const da = KARTEN.filter((k) => gelesen(k.l.id));
  el.innerHTML = da.length ? '<p>Heute ist nichts mehr fällig. Du kannst trotzdem frei üben.</p><button type="button" class="knopf">Zwanzig Karten frei üben</button>' : `<p>Noch leer. Jede abgeschlossene Lektion legt ihre Karten hier hinein. Du kannst aber auch sofort mit einem Querschnitt aus allen ${KARTEN.length} Karten anfangen.</p><div class="reihe"><a class="knopf" href="#/lektion/${LEKTIONEN[0].id}">Erste Lektion öffnen</a><button type="button" class="knopf zweit">Alle Karten mischen</button></div>`;
  el.querySelector('button').onclick = () => runde(da.length ? da : KARTEN);
}

function pruefung() {
  inhalt.innerHTML = `<div class="huelle">${kopf('ueben', 'Üben', 'Probeprüfung')}<div class="frage"><p>30 gemischte Fragen zu deinem Lernweg „${LERNWEGE[lernweg()][0]}“. Du hast 30 Minuten und siehst die Auflösung erst am Ende. Ab 60 % gilt der Test hier als bestanden. Er zeigt dir Lücken, eine amtliche Prüfung bildet er nicht ab.</p><button type="button" class="knopf">Prüfung beginnen</button></div></div>`;
  const f = inhalt.querySelector('.frage');
  f.querySelector('.knopf').onclick = () => {
    f.innerHTML = '<p class="uhr" role="timer">30:00</p><div class="runde"></div>';
    const start = Date.now(), liste = mischen(FRAGEN.filter((x) => aufWeg(x.l))).slice(0, 30), beantwortet = []; let uhr = 0;
    const fertig = (a) => {
      clearInterval(uhr); aufraeumen = null;
      const p = Math.round(a.filter((x) => x.ok).length / liste.length * 100);
      if (p > (Number(stand.bestwerte.pruefung) || 0)) { stand.bestwerte.pruefung = p; sichern(); }
      const je = MODULE.map((m) => { const x = a.filter((q) => q.l.modul === m); return [m, x.filter((q) => q.ok).length, x.length]; }).filter((x) => x[2]);
      const falsch = a.filter((x) => !x.ok);
      f.innerHTML = `<h2 tabindex="-1">${p} %, ${p >= 60 ? 'bestanden' : 'noch nicht bestanden'}</h2><p>${a.length < liste.length ? `Die Zeit war um, ${liste.length - a.length} Fragen blieben offen. ` : ''}${p >= 60 ? 'Ein guter Stand für jemanden, der noch keinen Kurs hatte.' : 'Kein Grund zur Sorge, dafür gibt es die Ausbildung. Die Liste unten zeigt, wo es sich lohnt.'}</p><h3>Nach Modulen</h3><ul class="balkenliste">${je.map(([m, g, n]) => `<li><a href="#/modul/${m.id}">${m.titel}</a><span class="b"><i style="width:${g / n * 100}%"></i></span><span>${g} von ${n}</span></li>`).join('')}</ul>${falsch.length ? `<h3>Aufgelöst</h3>${falsch.map((x) => `<details class="tiefer"><summary>${zeile(x.f[0])}</summary><p>Du: ${x.gewaehlt.map(zeile).join(', ')}.<br>Richtig: <strong>${x.f[1].map(zeile).join(', ')}</strong>.<br>${zeile(x.f[3])}</p></details>`).join('')}` : ''}<p><button type="button" class="knopf">Neue Prüfung</button></p>`;
      f.querySelector('.knopf').onclick = pruefung; f.querySelector('h2').focus(); scrollTo(0, 0);
    };
    uhr = setInterval(() => { const r = Math.max(0, 1800 - Math.floor((Date.now() - start) / 1000)); const u = f.querySelector('.uhr'); if (u) u.textContent = `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`; if (!r) fertig(beantwortet); }, 500);
    aufraeumen = () => clearInterval(uhr);
    // Die Antwortliste liegt hier, damit bei Zeitablauf das bisher Beantwortete gewertet wird
    fragenrunde(f.querySelector('.runde'), liste, { pruefung: true, fertig, antworten: beantwortet });
  };
}

/* Übungseinsätze */
function einsaetze() {
  inhalt.innerHTML = `<div class="huelle">${kopf(null, '', 'Übungseinsätze', 'Der Melder geht, du entscheidest. Jede Entscheidung kostet Zeit und hat Folgen.')}<ul class="meldungen">${FAELLE.map((f) => { const s = stand.faelle[f.id]; return `<li><a href="#/einsatz/${f.id}"><small>${f.bereich}</small><strong>${f.titel}</strong><span>${f.meldung.stichwort}, ${f.meldung.ort}</span>${s ? `<small class="erg">Bestes Ergebnis: ${Number(s.p) || 0} %</small>` : ''}</a></li>`; }).join('')}</ul></div>`;
}
const WERTE = [['af', 'Atmung', '/min'], ['sp', 'SpO2', ''], ['hf', 'Puls', '/min'], ['rr', 'Blutdruck', ''], ['gcs', 'GCS', ''], ['bz', 'Zucker', 'mg/dl'], ['t', 'Temperatur', '']];
function einsatz(id) {
  const f = FAELLE.find((x) => x.id === id); if (!f) return nichtDa();
  const m = f.meldung;
  inhalt.innerHTML = `<div class="huelle">${kopf('einsaetze', 'Einsätze', f.titel)}<div class="melder"><p>${m.zeit} ${m.stichwort}</p><p>${m.ort}</p><p>${m.text}</p></div><p>${f.rolle}</p><div class="ablauf"><button type="button" class="knopf">Einsatz übernehmen</button></div></div>`;
  const el = inhalt.querySelector('.ablauf'); let i = 0, minuten = 0, punkte = 0; const verlauf = [];
  const [hh, mm] = m.zeit.split(':').map(Number);
  const uhr = () => { const t = hh * 60 + mm + 2 + minuten; return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
  const zeige = () => {
    if (i >= f.schritte.length) {
      const p = Math.round(punkte / (f.schritte.length * 2) * 100), alt = Number(stand.faelle[id]?.p) || 0;
      stand.faelle[id] = { p: Math.max(alt, p) }; sichern();
      el.innerHTML = `<h2 tabindex="-1">Nachbesprechung</h2><p class="ergebnis">${p} % der möglichen Punkte, Einsatzdauer ${minuten} Minuten</p><p class="merke">${f.fazit}</p><ol class="verlauf">${verlauf.map((v) => `<li class="p${v.p}"><strong>${v.frage}</strong><span>${v.t}</span>${v.p < 2 ? `<span>Besser: ${v.best}</span>` : ''}</li>`).join('')}</ol><h3>Zum Nachlesen</h3><ul>${f.lektionen.map((l) => `<li><a href="#/lektion/${l}">${lektion(l).titel}</a></li>`).join('')}</ul><div class="reihe"><button type="button" class="knopf zweit">Einsatz wiederholen</button><a class="knopf" href="#/einsaetze">Alle Einsätze</a></div>`;
      el.querySelector('button').onclick = () => einsatz(id); el.querySelector('h2').focus(); return;
    }
    const s = f.schritte[i], w = WERTE.filter(([k]) => s.werte[k]);
    el.innerHTML = `<div class="lagezeile"><span>${uhr()} Uhr</span><span>${i + 1} von ${f.schritte.length}</span></div><p class="lagetext" tabindex="-1">${zeile(s.lage)}</p>${w.length ? `<dl class="vital">${w.map(([k, n, e]) => `<div><dt>${zeile(n)}</dt><dd>${s.werte[k]}${/^\d+$/.test(s.werte[k]) && e ? `<small>${e}</small>` : ''}</dd></div>`).join('')}</dl>` : ''}<h2 class="fragetext">${zeile(s.frage)}</h2><div class="antworten">${mischen(s.wahl.map((_, n) => n)).map((n) => `<button type="button" class="antwort" data-n="${n}">${zeile(s.wahl[n][0])}</button>`).join('')}</div><div class="danach" aria-live="polite"></div>`;
    el.querySelector('.lagetext').focus({ preventScroll: true });
    if (i) el.querySelector('.lagezeile').scrollIntoView({ block: 'start' });
    el.querySelector('.antworten').onclick = (e) => {
      const b = e.target.closest('.antwort'); if (!b || b.disabled) return;
      const [t, p, r, min] = s.wahl[b.dataset.n], best = s.wahl.find((x) => x[1] === 2);
      punkte += p; minuten += min; verlauf.push({ frage: s.frage, t, p, best: best[0] });
      el.querySelectorAll('.antwort').forEach((x) => { x.disabled = true; if (s.wahl[x.dataset.n][1] === 2) x.classList.add('richtig'); else if (x === b) x.classList.add(p ? 'teils' : 'falsch'); });
      const d = el.querySelector('.danach');
      d.innerHTML = `<div class="rueck ${p === 2 ? 'gut' : p ? 'teils' : 'schlecht'}"><strong>${p === 2 ? 'Gute Entscheidung.' : p ? 'Vertretbar.' : 'Riskant.'}</strong> ${zeile(r)}${p < 2 ? ` Besser: ${zeile(best[0])}. ${zeile(best[2])}` : ''}${min > 3 && p < 2 ? ` <b>Das hat ${min} Minuten gekostet.</b>` : ''}</div><button type="button" class="knopf">${i + 1 < f.schritte.length ? 'Weiter' : 'Zur Nachbesprechung'}</button>`;
      const k = d.querySelector('.knopf'); k.onclick = () => { i++; zeige(); }; k.focus({ preventScroll: true }); k.scrollIntoView({ block: 'nearest' });
    };
  };
  el.querySelector('.knopf').onclick = zeige;
}

/* Nachschlagen */
let suchwort = '';
const glatt = (s) => s.toLowerCase().replace(/\*\*/g, '');
function nachschlagen() {
  inhalt.innerHTML = `<div class="huelle">${kopf(null, '', 'Nachschlagen')}<label class="suche"><span>Wonach suchst du?</span><input type="search" autocomplete="off" enterkeyhint="search" placeholder="Tourniquet, GCS, Schock"></label><div class="treffer"></div></div>`;
  const ein = inhalt.querySelector('input'), aus = inhalt.querySelector('.treffer');
  const ruhe = `<h2>Abkürzungen</h2><dl class="abk">${abkuerzungen.map(([a, b]) => `<div><dt>${zeile(a)}</dt><dd>${zeile(b)}</dd></div>`).join('')}</dl><h2>Quellen und Stand</h2><p>Zusammengestellt im Dezember 2026. Am Ende jeder Lektion steht, was davon an Quellen abgeglichen ist: ${Object.entries(GRAD).map(([g, n]) => `${LEKTIONEN.filter((l) => PRUEFSTAND[l.id]?.grad === g).length} ${n}`).join(', ')}. Links öffnen sich nur mit Netz.</p><ul class="quellen">${Object.values(quellen).map(([n, t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${n}</a><span>${t}</span></li>`).join('')}</ul>`;
  const suchen = () => {
    suchwort = ein.value; const q = glatt(suchwort.trim());
    if (q.length < 2) { aus.innerHTML = ruhe; return; }
    const abk = abkuerzungen.filter(([a, b]) => glatt(a).startsWith(q) || glatt(b).includes(q)).slice(0, 8);
    const ks = KARTEN.filter((k) => glatt(`${k.v} ${k.r}`).includes(q)).slice(0, 12);
    const ls = LEKTIONEN.map((l) => { const t = glatt(l.text).replace(/^(@@.*|[|!?#-]+ ?)/gm, ''), p = t.indexOf(q); return { l, p, n: (glatt(l.titel).includes(q) ? 50 : 0) + t.split(q).length - 1 }; }).filter((x) => x.n).sort((a, b) => b.n - a.n).slice(0, 12);
    const stelle = ({ l, p }) => { if (p < 0) return ''; const t = l.text.replace(/\*\*/g, '').replace(/^(@@.*|[|!?#-]+ ?)/gm, ''); const a = Math.max(0, p - 50); return `${a ? '… ' : ''}${zeile(t.slice(a, p + 90).replace(/\s*[\n|]+\s*/g, ' ').replace(/ :: /g, ' '))} …`; };
    aus.innerHTML = !abk.length && !ks.length && !ls.length ? `<p>Nichts gefunden zu „${esc(suchwort.trim())}“. Versuch es mit einem kürzeren Wort oder der Abkürzung.</p>`
      : (abk.length ? `<h2>Abkürzungen</h2><dl class="abk">${abk.map(([a, b]) => `<div><dt>${zeile(a)}</dt><dd>${zeile(b)}</dd></div>`).join('')}</dl>` : '')
      + (ls.length ? `<h2>Lektionen</h2><ul class="fund">${ls.map((x) => `<li><a href="#/lektion/${x.l.id}"><strong>${x.l.titel}</strong><small>${x.l.modul.titel}</small><span>${stelle(x)}</span></a></li>`).join('')}</ul>` : '')
      + (ks.length ? `<h2>Merksätze</h2><dl class="merksaetze">${ks.map((k) => `<div><dt>${zeile(k.v)}</dt><dd>${zeile(k.r)}</dd></div>`).join('')}</dl>` : '');
  };
  ein.value = suchwort; ein.oninput = suchen; suchen();
}

/* Für mich */
const FELDER = {
  san: ['Sanitätsdienst', 'Viele Menschen, wechselnde Orte, planbare Dienste. Der klassische Einstieg über den Einsatzsanitäter.'],
  rd: ['Rettungsdienst', 'Medizinisch am tiefsten, mit der längsten Ausbildung. Nächster Schritt nach dem Einsatzsanitäter: Rettungshelfer oder direkt Rettungssanitäter.'],
  bet: ['Betreuungsdienst', 'Organisieren, zuhören, versorgen. Wenig Blut, viel Wirkung, gerade bei Evakuierungen.'],
  tec: ['Technik, Sicherheit, Funk', 'Strom, Licht, Zelte, Fahrzeuge, Kommunikation. Ohne sie steht jeder Einsatz still.'],
  psy: ['Krisenintervention und Einsatznachsorge', 'Menschen in den schlimmsten Stunden begleiten. Verlangt eine eigene Ausbildung und Lebenserfahrung.'],
};
const AUSSAGEN = [
  ['med', 'Ich will verstehen, was im Körper passiert, und nicht nur Handgriffe lernen.', { rd: 2, san: 1 }],
  ['blut', 'Blut, Erbrochenes und Gerüche halte ich aus.', { rd: 2, san: 1 }],
  ['ruhe', 'Wenn es hektisch wird, werde ich eher ruhiger.', { rd: 1, san: 1, tec: 1 }],
  ['reden', 'Fremde Menschen vertrauen mir schnell etwas an.', { psy: 2, bet: 1 }],
  ['orga', 'Aus Chaos einen Plan zu machen, macht mir Freude.', { bet: 2, tec: 1 }],
  ['technik', 'Ich schraube, verkable oder fahre gern.', { tec: 3 }],
  ['still', 'Ich kann neben jemandem sitzen, der weint, ohne es lösen zu müssen.', { psy: 2, bet: 1 }],
  ['menge', 'Konzerte, Karneval, Stadion: Da bin ich gern mittendrin.', { san: 2 }],
  ['lernen', 'Eine Ausbildung mit mehreren Hundert Stunden schreckt mich nicht ab.', { rd: 3 }],
  ['wochenende', 'Ein bis zwei Wochenendtage im Monat kann ich dauerhaft geben.', {}],
  ['team', 'Ich ordne mich ein, auch wenn ich es anders machen würde.', {}],
  ['rueckhalt', 'Mein Umfeld trägt es mit, wenn der Melder geht.', {}],
];
const STUFEN = [[3, 'Stimmt'], [2, 'Eher ja'], [1, 'Eher nein'], [0, 'Nein']];
const BODEN = { wochenende: 'Zeit: Sag früh, was du realistisch geben kannst. Zwei verlässliche Dienste im Quartal sind mehr wert als zehn abgesagte.', team: 'Einordnen: Im Einsatz gibt es klare Führung. Frag beim Besuch, wie dort mit Kritik und Ideen umgegangen wird.', rueckhalt: 'Rückhalt: Sprich vor dem Einstieg mit deinen Leuten darüber, was ein Alarm am Sonntag bedeutet.' };
const FRAGELISTE = ['Welche Dienste macht eure Gliederung wirklich, und wie oft?', 'Wie sieht der Weg vom ersten Abend bis zum ersten eigenen Dienst aus?', 'Wer bezahlt Lehrgänge, Kleidung und Fahrtkosten? Gibt es eine Verpflichtung danach?', 'Fördert ihr die Ausbildung zum Rettungssanitäter?', 'Gehört ihr zu einer Einsatzeinheit, und wie oft wurdet ihr zuletzt alarmiert?', 'Wie läuft die Nachsorge nach belastenden Einsätzen?', 'Wie stark ist das kirchliche Leben im Alltag spürbar?', 'Wie bin ich im Dienst versichert?', 'Kann ich einen Dienst als Gast begleiten?', 'Ab welcher Ausbildung kann ich am Wochenende auf dem Rettungswagen mitarbeiten?', 'Wann ist Gruppenstunde, und darf ich zuschauen?', 'Welche Veranstaltungen in Dormagen und Zons sichert ihr ab?'];
const SCHRITTE = ['Erste-Hilfe-Kurs auffrischen, er wird ohnehin gebraucht', 'Den Maltesern in Dormagen eine kurze Nachricht schreiben', 'Einen Gruppenabend besuchen', 'Zum Vergleich eine zweite Organisation anschauen', 'Impfausweis heraussuchen, vor allem Hepatitis B', 'Mit Familie oder Partner über die Zeit sprechen', 'Eine Nacht darüber schlafen'];
const ENTSCHLUSS = [['ja', 'Ich schaue vorbei'], ['offen', 'Ich brauche noch mehr Bild'], ['nein', 'Das ist nichts für mich']];
const ANTWORT = { ja: 'Gut. Nimm die Fragen von oben mit. Der erste Abend verpflichtet dich zu nichts.', offen: 'Dann erkunde weiter. Oft klärt ein begleiteter Dienst mehr als zehn Lektionen.', nein: 'Auch das ist ein klares Lagebild. Was du gelernt hast, hilft dir trotzdem, wenn neben dir jemand umfällt.' };

function fuermich() {
  const bewertet = MODULE.map((m) => [m, m.lektionen.map((l) => stand.reiz[l.id]).filter((x) => [1, 2, 3].includes(x))]).filter((x) => x[1].length);
  const haken = (gruppe, liste) => `<ul class="haken">${liste.map((t, i) => `<li><label><input type="checkbox" data-h="${gruppe}${i}" ${stand.haken[gruppe + i] ? 'checked' : ''}><span>${t}</span></label></li>`).join('')}</ul>`;
  inhalt.innerHTML = `<div class="huelle">${kopf(null, '', 'Dein Lagebild', 'Hier läuft zusammen, was dich beim Lernen gereizt hat und was du über dich weißt. Daraus wird dein Entschluss.')}
    <section><h2>Was dich reizt</h2>${bewertet.length ? `<ul class="reizliste">${bewertet.sort((a, b) => mittel(b[1]) - mittel(a[1])).map(([m, r]) => `<li>${zeichen(m.id, 40)}<a href="#/modul/${m.id}">${m.titel}</a><span role="img" aria-label="${r.filter((x) => x === 3).length} mal reizt mich, ${r.filter((x) => x === 2).length} mal in Ordnung, ${r.filter((x) => x === 1).length} mal eher nicht">${[...r].sort((a, b) => b - a).map((x) => `<i class="r${x}"></i>`).join('')}</span></li>`).join('')}</ul><p class="legende"><i class="r3"></i> reizt mich <i class="r2"></i> in Ordnung <i class="r1"></i> eher nicht</p>` : '<p>Noch keine Einträge. Am Ende jeder Lektion kannst du festhalten, ob dich das Thema reizt. Nach ein paar Modulen siehst du hier ein Muster.</p>'}</section>
    <section><h2>Zwölf ehrliche Aussagen</h2><p>Niemand außer dir sieht das. Es bleibt auf diesem Gerät.</p><div class="aussagen">${AUSSAGEN.map(([k, t]) => `<fieldset><legend>${t}</legend><div>${STUFEN.map(([w, n]) => `<label><input type="radio" name="${k}" value="${w}" ${stand.profil[k] === w ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div></fieldset>`).join('')}</div><div class="profil" aria-live="polite"></div></section>
    <section><h2>Fragen für den ersten Besuch</h2>${haken('f', FRAGELISTE)}</section>
    <section><h2>Nächste Schritte</h2>${haken('s', SCHRITTE)}<p>Malteser Dormagen, Rheinstraße 20a in Zons: <a href="tel:+49213344304">02133 44304</a>, <a href="mailto:info.dormagen@malteser.org">info.dormagen@malteser.org</a>. <a href="#/lektion/malteser-vorort">Mehr zur Gruppe</a></p></section>
    <section><h2>Notizen</h2><textarea rows="6" aria-label="Notizen" placeholder="Was ist dir aufgefallen? Was willst du noch wissen?"></textarea></section>
    <section class="entschluss"><h2>Dein Entschluss</h2><div class="wahl" role="group" aria-label="Entschluss">${ENTSCHLUSS.map(([k, t]) => `<button type="button" class="chip" data-e="${k}" aria-pressed="${stand.entschluss === k}">${t}</button>`).join('')}</div><p class="antwort-e" aria-live="polite">${ANTWORT[stand.entschluss] || ''}</p></section>
    <section class="einstellungen"><h2>App und Daten</h2><p class="netz"></p><fieldset class="thema"><legend>Darstellung</legend><div>${[['auto', 'Wie das Gerät'], ['hell', 'Tag'], ['dunkel', 'Nacht']].map(([k, t]) => `<label><input type="radio" name="thema" value="${k}" ${stand.thema === k ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset><p>Dein Lernstand liegt nur in diesem Browser. Wer die Browserdaten löscht, löscht auch ihn. Sichere ihn ab und zu als Datei.</p><div class="reihe"><button type="button" class="knopf zweit" data-t="sichern">Lernstand sichern</button><label class="knopf zweit datei">Sicherung laden<input type="file" accept="application/json,text/plain,.json,.txt"></label><button type="button" class="knopf warn" data-t="loeschen">Alles löschen</button></div></section></div>`;
  profil();
  const notiz = inhalt.querySelector('textarea'); notiz.value = stand.notizen; notiz.oninput = () => { stand.notizen = notiz.value; sichern(); };
  netzstatus();
  const h = inhalt.querySelector('.huelle');
  h.onchange = (e) => {
    const x = e.target;
    if (x.dataset.h) { if (x.checked) stand.haken[x.dataset.h] = 1; else delete stand.haken[x.dataset.h]; sichern(); }
    else if (x.name === 'thema') { stand.thema = x.value; sichern(); themaSetzen(); }
    else if (x.type === 'radio') { stand.profil[x.name] = Number(x.value); sichern(); profil(); }
    else if (x.type === 'file' && x.files[0]) x.files[0].text().then((t) => { ausText(t); themaSetzen(); fuermich(); hinweis('Lernstand geladen'); }).catch(() => { x.value = ''; hinweis('Diese Datei ist keine Lagebild-Sicherung. Wähle eine Datei, die mit „lagebild“ beginnt.'); });
  };
  h.onclick = (e) => {
    const b = e.target.closest('[data-e],[data-t]'); if (!b) return;
    if (b.dataset.e) { stand.entschluss = stand.entschluss === b.dataset.e ? '' : b.dataset.e; sichern(); h.querySelectorAll('[data-e]').forEach((c) => c.setAttribute('aria-pressed', c.dataset.e === stand.entschluss)); h.querySelector('.antwort-e').textContent = ANTWORT[stand.entschluss] || ''; }
    else if (b.dataset.t === 'sichern') sicherungSpeichern();
    else if (confirm('Wirklich den ganzen Lernstand, alle Antworten und Notizen löschen? Das lässt sich nicht rückgängig machen.')) { loeschen(); themaSetzen(); fuermich(); hinweis('Alles gelöscht'); scrollTo(0, 0); }
  };
}
const mittel = (a) => a.reduce((x, y) => x + y, 0) / a.length;
async function sicherungSpeichern() {
  const name = `lagebild-${new Date().toISOString().slice(0, 10)}`, text = alsText(), datei = new File([text], `${name}.json`, { type: 'application/json' });
  // In der installierten iPhone-App funktioniert nur das Teilen-Menü zuverlässig. Manche Geräte teilen kein JSON, dann als Textdatei.
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare) {
    const teilbar = [datei, new File([text], `${name}.txt`, { type: 'text/plain' })].find((f) => navigator.canShare({ files: [f] }));
    if (teilbar) { try { await navigator.share({ files: [teilbar] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(datei); a.download = datei.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  hinweis('Lernstand gesichert');
}
function profil() {
  const el = inhalt.querySelector('.profil'), da = AUSSAGEN.filter(([k]) => [0, 1, 2, 3].includes(stand.profil[k]));
  if (da.length < AUSSAGEN.length) { el.innerHTML = `<p class="zaehler">${da.length} von ${AUSSAGEN.length} beantwortet. Danach siehst du, welche Bereiche zu dir passen könnten.</p>`; return; }
  const punkte = Object.keys(FELDER).map((f) => { let s = 0, max = 0; for (const [k, , g] of AUSSAGEN) if (g[f]) { s += g[f] * stand.profil[k]; max += g[f] * 3; } return [f, s / max]; }).sort((a, b) => b[1] - a[1]);
  const passend = punkte.filter(([, p]) => p >= 0.55).slice(0, 3), achtung = Object.keys(BODEN).filter((k) => stand.profil[k] <= 1);
  el.innerHTML = `<h3>${passend.length ? 'Hier könntest du dich wohlfühlen' : 'Kein Bereich sticht heraus'}</h3>${passend.length ? `<ol class="felder">${passend.map(([f]) => `<li><strong>${FELDER[f][0]}</strong><span>${FELDER[f][1]}</span></li>`).join('')}</ol>` : '<p>Das heißt nicht, dass es nicht passt. Ein begleiteter Dienst sagt mehr als jeder Fragebogen. Es darf aber auch einfach nichts für dich sein.</p>'}${achtung.length ? `<h3>Vorher klären</h3><ul>${achtung.map((k) => `<li>${BODEN[k]}</li>`).join('')}</ul>` : ''}<p class="klein">Eine Denkhilfe aus deinen eigenen Antworten, kein Eignungstest.</p>`;
}

function nichtDa() { inhalt.innerHTML = `<div class="huelle">${kopf('', 'Karte', 'Diese Seite gibt es nicht', 'Der Link ist veraltet oder unvollständig. Auf der Karte findest du alle Module.')}</div>`; }

/* ── Wegweiser ────────────────────────────────────────────── */
const WEGE = { '': karte, modul, lektion: lektionZeigen, ueben, einsaetze, einsatz, nachschlagen, fuermich };
let erster = true;
const positionen = new Map(); let hier = location.hash;
function wechseln() {
  positionen.set(hier, scrollY); hier = location.hash;
  aufraeumen?.(); aufraeumen = null;
  const [w = '', id] = location.hash.replace(/^#\/?/, '').split('/');
  const f = Object.hasOwn(WEGE, w) ? WEGE[w] : nichtDa;
  f(id);
  const aktiv = BEREICH[w] ?? w;
  document.querySelectorAll('.leiste a').forEach((a) => (a.dataset.p === aktiv ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  const h = inhalt.querySelector('h1');
  document.title = w && h ? `${h.textContent} – Lagebild` : 'Lagebild';
  scrollTo(0, ['', 'einsaetze', 'nachschlagen', 'ueben', 'modul'].includes(w) ? positionen.get(hier) || 0 : 0);
  if (!erster) h?.focus({ preventScroll: true });
  erster = false;
}
addEventListener('hashchange', wechseln);

function themaSetzen() { const t = stand.thema; if (t === 'hell' || t === 'dunkel') document.documentElement.dataset.thema = t; else delete document.documentElement.dataset.thema; }
themaSetzen();
wechseln();

/* ── Offline ──────────────────────────────────────────────── */
function netzstatus() {
  const el = document.querySelector('.netz'); if (!el) return;
  const installiert = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  el.textContent = `${offlineBereit ? 'Alles ist gespeichert, die App funktioniert ohne Netz.' : 'Die App ist noch nicht für den Betrieb ohne Netz gespeichert. Öffne sie einmal mit Verbindung.'}${installiert ? '' : ' Zum Installieren: am iPhone in Safari „Teilen“ und „Zum Home-Bildschirm“ (die installierte App beginnt dort mit eigenem, leerem Lernstand: vorher hier sichern, dann in der App laden), bei Android im Browsermenü „App installieren“.'}`;
}
if ('serviceWorker' in navigator) {
  const hatte = !!navigator.serviceWorker.controller; let laedt = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hatte && !laedt) { laedt = true; location.reload(); } });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((r) => {
    const anbieten = (w) => hinweis('Eine neue Fassung ist da', 'Neu laden', () => w.postMessage('uebernehmen'));
    if (r.waiting && hatte) anbieten(r.waiting);
    const beobachten = () => { const w = r.installing; w?.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) anbieten(w); }); };
    beobachten(); // Beim Neuladen kann die Installation schon laufen, bevor diese Zeile erreicht ist
    r.addEventListener('updatefound', beobachten);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); });
  }).catch(() => {});
  navigator.serviceWorker.ready.then(() => { offlineBereit = true; netzstatus(); });
  navigator.storage?.persist?.().catch(() => {});
}
