// Kľúč tohto zariadenia (počítač + prehliadač). Vytvorí sa raz a uloží v prehliadači tak, že súkromný kľúč sa nedá vytiahnuť ani skopírovať.
// Server pozná len verejný kľúč; pri prihlásení zariadenie podpíše jednorazovú výzvu servera.
const DB = 'lnstatik-zariadenie', ST = 'kluce', ID = 'zariadenie';

function otvor() { return new Promise((ok, no) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(ST); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); }
function vec(db, rezim, f) { return new Promise((ok, no) => { const t = db.transaction(ST, rezim), r = f(t.objectStore(ST)); t.oncomplete = () => ok(r && r.result); t.onerror = () => no(t.error); }); }

let pamat = null;      // sľub – kľúč sa načíta / vytvorí len raz, aj keď si ho pýta viac miest naraz
const kluc = () => (pamat = pamat || nacitajKluc().catch(e => { pamat = null; throw e; }));
async function nacitajKluc() {
  const db = await otvor(); let z = await vec(db, 'readonly', s => s.get(ID));
  if (!z) {
    const p = await crypto.subtle.generateKey({name: 'ECDSA', namedCurve: 'P-256'}, false, ['sign', 'verify']), j = await crypto.subtle.exportKey('jwk', p.publicKey);
    const novy = {sukromny: p.privateKey, verejny: {kty: j.kty, crv: j.crv, x: j.x, y: j.y}};
    // zapíše len ak tam ešte nič nie je (dve karty naraz) – inak použije ten, ktorý už je uložený
    z = await new Promise((ok, no) => { const t = db.transaction(ST, 'readwrite'), o = t.objectStore(ST), r = o.get(ID); let v = null; r.onsuccess = () => { v = r.result || novy; if (!r.result) o.add(novy, ID); }; t.oncomplete = () => ok(v); t.onerror = () => no(t.error); });
  }
  db.close(); return z;
}
export const pripravKluc = () => kluc();      // vopred (kým človek píše heslo)
const b64u = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

// podpis výzvy → {vyzva, kluc, podpis} (presne to, čo čaká server)
export async function podpis(vyzva) {
  const z = await kluc(); const s = await crypto.subtle.sign({name: 'ECDSA', hash: 'SHA-256'}, z.sukromny, new TextEncoder().encode(vyzva));
  return {vyzva, kluc: z.verejny, podpis: b64u(s)};
}
