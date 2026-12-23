// Lernstand im Gerät. Alles liegt unter einem Schlüssel, damit Sichern und Wiederherstellen einfach bleibt.
const SCHLUESSEL = 'lagebild.v1';
const leer = () => ({ gelesen: {}, fragen: {}, karten: {}, reiz: {}, faelle: {}, bestwerte: {}, profil: {}, haken: {}, notizen: '', entschluss: '', thema: 'auto', weg: 'san' });

const istObjekt = (x) => x && typeof x === 'object' && !Array.isArray(x);

function pruefen(roh) {
  const s = leer();
  if (!istObjekt(roh)) return s;
  for (const k of Object.keys(s)) {
    if (istObjekt(s[k]) ? istObjekt(roh[k]) : typeof roh[k] === 'string') s[k] = roh[k];
  }
  return s;
}

function laden() {
  try { return pruefen(JSON.parse(localStorage.getItem(SCHLUESSEL))); } catch { return leer(); }
}

export let stand = laden();

export function sichern() {
  try { localStorage.setItem(SCHLUESSEL, JSON.stringify(stand)); return true; } catch { return false; }
}
export const alsText = () => JSON.stringify({ app: 'lagebild', fassung: 1, stand }, null, 1);
export function ausText(text) {
  const d = JSON.parse(text);
  if (d.app !== 'lagebild' || !istObjekt(d.stand)) throw new Error('Keine Lagebild-Sicherung');
  stand = pruefen(d.stand);
  sichern();
}
export function loeschen() { stand = leer(); sichern(); }

// Kurzer, stabiler Schlüssel für Karten und Fragen: Texte dürfen umsortiert werden, ohne den Lernstand zu verlieren.
export function kennung(lektion, text) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
  return `${lektion}:${h.toString(36)}`;
}

/* ── Karteikasten ─────────────────────────────────────────── */
export const TAGE = [0, 1, 3, 7, 16, 35];
const TAG = 86400000;
const heute = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };

export const faellig = (key) => { const k = stand.karten[key]; return !k || !(k.d > heute()); };
export const naechstesFach = (key, urteil) => {
  const fach = Math.min(Math.max(Number(stand.karten[key]?.b) || 0, 0), TAGE.length - 1);
  if (urteil === 0) return 0;
  return Math.min(fach + urteil, TAGE.length - 1);
};
export function bewerten(key, urteil) {
  const b = naechstesFach(key, urteil);
  const d = new Date(heute());
  d.setDate(d.getDate() + TAGE[b]);
  stand.karten[key] = { b, d: d.getTime() };
  sichern();
}
export { TAG };
