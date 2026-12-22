// Künstliche EKG-Kurven für Übungszwecke. t in Sekunden, Ergebnis etwa -1 bis 1.3
const g = (x, m, b, h) => h * Math.exp(-((x - m) ** 2) / (2 * b * b));
const rausch = (n) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
const pt = (x) => g(x, 0.1, 0.022, 0.14);
const qrs = (x, o = 0.24) => g(x, o - 0.03, 0.009, -0.12) + g(x, o, 0.011, 1.1) + g(x, o + 0.03, 0.011, -0.25);
const tw = (x, o = 0.5) => g(x, o, 0.05, 0.27);
const takt = (t, l) => ((t % l) + l) % l;
const flimmern = (t, a) => a * (Math.sin(t * 38) * 0.5 + Math.sin(t * 47 + 1) * 0.35 + Math.sin(t * 61 + 2) * 0.25);

function unregelmaessig(t, f, lang, streu) {
  // Schlagzeitpunkte deterministisch: Schlag n liegt bei n*lang plus Zufallsversatz
  const n = Math.floor(t / lang); let s = 0;
  for (let i = n - 1; i <= n + 1; i++) s += f(t - (i * lang + rausch(i) * streu));
  return s;
}

export const RHYTHMEN = {
  sinus: { name: 'Sinusrhythmus', schock: false, text: 'Vor jedem QRS steht eine P-Welle, regelmäßig, 60 bis 100 pro Minute.', f: (t) => { const x = takt(t, 0.82); return pt(x) + qrs(x) + tw(x); } },
  brady: { name: 'Sinusbradykardie', schock: false, text: 'Normal geformt, aber unter 60 pro Minute. Bei Sportlern harmlos, mit Schwindel oder Schock gefährlich.', f: (t) => { const x = takt(t, 1.5); return pt(x) + qrs(x) + tw(x); } },
  tachy: { name: 'Sinustachykardie', schock: false, text: 'Normal geformt, über 100 pro Minute. Immer nach dem Warum fragen: Schmerz, Blutung, Fieber, Angst?', f: (t) => { const x = takt(t, 0.46); return g(x, 0.07, 0.018, 0.14) + qrs(x, 0.18) + g(x, 0.36, 0.035, 0.25); } },
  vhf: { name: 'Vorhofflimmern', schock: false, text: 'Völlig unregelmäßige Abstände, keine P-Wellen, zittrige Grundlinie. Häufigste Rhythmusstörung, erhöht das Schlaganfallrisiko.', f: (t) => flimmern(t, 0.06) + unregelmaessig(t, (x) => qrs(x, 0) + tw(x, 0.25), 0.68, 0.36) },
  av3: { name: 'AV-Block III. Grades', schock: false, text: 'Vorhöfe und Kammern arbeiten getrennt: P-Wellen wandern durch, der QRS ist langsam und breit. Oft ist ein Schrittmacher nötig.', f: (t) => { const p = takt(t, 0.78), x = takt(t, 1.72); return g(p, 0.2, 0.024, 0.15) + g(x, 0.5, 0.035, 0.85) + g(x, 0.6, 0.035, -0.3) + g(x, 0.86, 0.08, -0.22); } },
  ves: { name: 'Sinusrhythmus mit Extrasystolen', schock: false, text: 'Einzelne breite Schläge kommen zu früh, danach folgt eine Pause. Häufig harmlos, gehäuft ein Warnzeichen.', f: (t) => { const x = takt(t, 3.28); let s = 0; for (const o of [0, 0.82, 2.46]) s += pt(x - o) + qrs(x - o) + tw(x - o); return s + g(x, 1.52, 0.05, 1.15) + g(x, 1.75, 0.08, -0.45); } },
  vt: { name: 'Ventrikuläre Tachykardie', schock: true, text: 'Breite, schnelle, gleichmäßige Kammerkomplexe. Ohne Puls wird geschockt wie Kammerflimmern. Mit Puls entscheidet der Zustand der Person.', f: (t) => { const x = takt(t, 0.34) / 0.34; return 0.95 * Math.sin(x * Math.PI * 2) + 0.18 * Math.sin(x * Math.PI * 4 + 0.6); } },
  vf: { name: 'Kammerflimmern', schock: true, text: 'Chaotisches Zittern ohne erkennbare Komplexe. Kein Auswurf, kein Puls. Drücken und so früh wie möglich schocken.', f: (t) => flimmern(t, 0.62) * (0.75 + 0.35 * Math.sin(t * 1.9)) + 0.22 * Math.sin(t * 24 + Math.sin(t * 3) * 2) },
  asystolie: { name: 'Asystolie', schock: false, text: 'Keine elektrische Aktivität, fast gerade Linie. Erst Kabel und Elektroden prüfen. Drücken und Adrenalin so früh wie möglich, kein Schock.', f: (t) => 0.025 * Math.sin(t * 1.7) + 0.012 * Math.sin(t * 9) },
};
RHYTHMEN.pea = { name: 'PEA', schock: false, text: 'Sieht geordnet aus, aber es ist kein Puls tastbar. Drücken, Adrenalin, umkehrbare Ursachen suchen.', f: (t) => { const x = takt(t, 1.15); return pt(x) * 0.8 + 0.7 * qrs(x) + tw(x) * 0.7; } };

// Zeichnet laufend auf eine Leinwand. Gibt eine Funktion zum Wechseln und Beenden zurück.
export function monitor(leinwand, start) {
  let rhythmus = start, bild = 0, letzte = 0;
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const SEK = 5;
  const malen = (jetzt) => {
    const b = leinwand.clientWidth, h = leinwand.clientHeight, d = Math.min(devicePixelRatio || 1, 3);
    if (!b) return;
    if (leinwand.width !== Math.round(b * d) || leinwand.height !== Math.round(h * d)) { leinwand.width = Math.round(b * d); leinwand.height = Math.round(h * d); }
    const c = leinwand.getContext('2d');
    c.setTransform(d, 0, 0, d, 0, 0);
    c.clearRect(0, 0, b, h);
    const kaestchen = b / (SEK * 5);
    c.lineWidth = 1; c.strokeStyle = 'rgba(140,200,190,.16)';
    c.beginPath();
    for (let x = kaestchen; x < b; x += kaestchen) { c.moveTo(x, 0); c.lineTo(x, h); }
    for (let y = kaestchen; y < h; y += kaestchen) { c.moveTo(0, y); c.lineTo(b, y); }
    c.stroke();
    const f = RHYTHMEN[rhythmus].f, kopf = (jetzt % SEK) / SEK * b, runde = Math.floor(jetzt / SEK) * SEK;
    c.lineWidth = 2.2; c.lineJoin = 'round'; c.strokeStyle = '#7ff0b0';
    c.beginPath();
    let auf = false;
    for (let x = 0; x <= b; x += 1) {
      const luecke = x > kopf && x < kopf + 18;
      if (luecke && !ruhig.matches) { auf = false; continue; }
      const t = x / b * SEK + (x <= kopf ? runde : runde - SEK) + 50;
      const y = h * 0.6 - f(ruhig.matches ? x / b * SEK + 50 : t) * h * 0.36;
      auf ? c.lineTo(x, y) : c.moveTo(x, y); auf = true;
    }
    c.stroke();
  };
  const lauf = (ms) => {
    if (!leinwand.isConnected) return;
    if (ruhig.matches) { if (letzte !== rhythmus) { malen(0); letzte = rhythmus; } }
    else malen(ms / 1000);
    bild = requestAnimationFrame(lauf);
  };
  bild = requestAnimationFrame(lauf);
  return { zeige: (r) => { rhythmus = r; letzte = 0; }, ende: () => cancelAnimationFrame(bild) };
}
