// Koľko miesta na ploche zakrýva obal: pohľad „celé“ (rez, detail, list) sa podľa toho zmestí medzi lišty a otvorené panely, nech sú akokoľvek široké.
// Vlastník: tento súbor; zvonka volne(plocha) → {l, p, h, d} (px zakryté zľava, sprava, zhora a zdola), priKurzore(plocha, prvok, [x, y]) – položí malý pás vpravo dole od kurzora, ale vždy celý na voľné miesto. Dole sa vždy počíta aj s lištou nástroja, aby sa pohľad pri jej otvorení nemenil.
const OD_KURZORA = 16, OD_OBALU = 8;      // px
export function volne(plocha) {
  const R = plocha.getBoundingClientRect(), obal = plocha.parentElement, L = s => [...obal.querySelectorAll(s)].map(e => e.getBoundingClientRect()).filter(r => r.width), prvy = (...S) => S.map(s => L(s)[0]).find(r => r);
  const vlavo = L('.panel.vlavo, .vytah, .zbalene, .stlpec, .kruh').map(r => r.right), p = prvy('.panel.vpravo', '.kraj'), d = prvy('.spodna', '.kruh'), h = prvy('.pas');
  return {l: vlavo.length ? Math.max(...vlavo) - R.left : 0, p: p ? R.right - p.left : 0, h: h ? h.bottom - R.top : 0, d: d ? R.bottom - d.top + d.height + 16 : 0};
}
export function priKurzore(plocha, prvok, [x, y]) {
  const r = plocha.getBoundingClientRect(), O = volne(plocha), medze = (v, a, b) => Math.round(Math.max(a, Math.min(v, b))) + 'px';
  prvok.style.left = medze(x + OD_KURZORA, O.l + OD_OBALU, r.width - O.p - OD_OBALU - prvok.offsetWidth); prvok.style.top = medze(y + OD_KURZORA, O.h + OD_OBALU, r.height - O.d - OD_OBALU - prvok.offsetHeight);
}
