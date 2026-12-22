// Kleine Auszeichnungssprache für die Lektionstexte.
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const zeile = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\b(etC|Sp|C)?O2\b/g, (_, v = '') => `${v}O<sub>2</sub>`);

const tabelle = (zeilen) => {
  const z = zeilen.map((r) => r.replace(/^\||\|$/g, '').split('|').map((c) => zeile(c.trim())));
  const [kopf, ...rest] = z;
  return `<div class="tabelle" tabindex="0" role="group" aria-label="Tabelle"><table><thead><tr>${kopf.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rest.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
};

export function setzen(quelle) {
  const aus = [];
  const zeilen = quelle.trim().split('\n');
  let i = 0;
  const sammeln = (test) => { const b = []; while (i < zeilen.length && test(zeilen[i])) b.push(zeilen[i++]); return b; };
  while (i < zeilen.length) {
    const z = zeilen[i];
    if (!z.trim()) { i++; continue; }
    if (z.startsWith('## ')) { aus.push(`<h2>${zeile(z.slice(3))}</h2>`); i++; }
    else if (z.startsWith('|')) aus.push(tabelle(sammeln((x) => x.startsWith('|'))));
    else if (z.startsWith('- ')) aus.push(`<ul>${sammeln((x) => x.startsWith('- ')).map((x) => `<li>${zeile(x.slice(2))}</li>`).join('')}</ul>`);
    else if (/^\d+\. /.test(z)) aus.push(`<ol>${sammeln((x) => /^\d+\. /.test(x)).map((x) => `<li>${zeile(x.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`);
    else if (z.startsWith('!! ')) { aus.push(`<p class="merke">${zeile(z.slice(3))}</p>`); i++; }
    else if (z.startsWith('?? ')) { const [f, a] = z.slice(3).split(' :: '); aus.push(`<details class="tiefer"><summary>${zeile(f)}</summary><p>${zeile(a)}</p></details>`); i++; }
    else if (z.startsWith('@@ ')) { aus.push(`<figure class="abb" data-abb="${esc(z.slice(3).trim())}"></figure>`); i++; }
    else aus.push(`<p>${sammeln((x) => x.trim() && !/^(## |\||- |\d+\. |!! |\?\? |@@ )/.test(x)).map(zeile).join('<br>')}</p>`);
  }
  return aus.join('\n');
}
