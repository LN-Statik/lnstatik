// Pamäť výsledkov: rovnaké vstupy = ten istý hotový výsledok bez nového výpočtu (pri kreslení sa mení jeden kus, ostatné si nechajú svoj tvar aj plochy na obrazovke).
// Vlastník: tento súbor; zvonka pamat(najviac) → raz(kľúč, výpočet) → výsledok – je spoločný, preto sa nesmie meniť; najdlhšie nepoužité vypadnú.
export function pamat(najviac) {
  const M = new Map();
  return (kluc, spocitaj) => { let r = M.get(kluc); if (r) M.delete(kluc); else r = spocitaj(); M.set(kluc, r); if (M.size > najviac) M.delete(M.keys().next().value); return r; };
}
