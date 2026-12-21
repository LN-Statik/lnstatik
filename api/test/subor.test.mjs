// Test súboru projektu .lns: zbalenie a rozbalenie, nečitateľnosť, poškodenie, cudzí súbor, novšia verzia.
import {zbal, rozbal, ChybaSuboru} from '../../app/projekt/subor.js';
import {novyProjekt, menoPriecinka, platneCislo} from '../../app/projekt/model.js';
let ok = 0, zle = 0; const chk = (n, c, d = '') => { if (c) ok++; else { zle++; console.log('ZLE:', n, d); } };
const zlyhá = async (f, re) => { try { await f(); return false; } catch (e) { return e instanceof ChybaSuboru && re.test(e.message); } };
const p = novyProjekt({cislo: '26ZK168', nazov: 'Rodinný dom – skúška', klient: 'Klient', miesto: 'Nitra'}); p.model.prvky.push({id: 1, typ: 'stena', body: [[0, 0], [5000, 0]]});
const b = await zbal(p), t = new TextDecoder('latin1').decode(b);
chk('hlavička LNS', b[0] === 0x4C && b[1] === 0x4E && b[2] === 0x53 && b[4] === 1);
chk('obsah nie je čitateľný', !/26ZK168|Rodinn|stena|prvky/.test(t) && !(b[40] === 0x1F && b[41] === 0x8B));
chk('tam a späť rovnaký projekt', JSON.stringify(await rozbal(b)) === JSON.stringify(p));
const poskodeny = b.slice(); poskodeny[60] ^= 1; chk('poškodený súbor sa zistí', await zlyhá(() => rozbal(poskodeny), /poškodený/));
chk('cudzí súbor sa odmietne', await zlyhá(() => rozbal(new TextEncoder().encode('{"typ":"lnstatik-projekt"}' + ' '.repeat(50))), /nie je súbor/));
const novsi = b.slice(); novsi[4] = 9; chk('novšia verzia sa ohlási', await zlyhá(() => rozbal(novsi), /novšej verzie/));
chk('meno priečinka bez zakázaných znakov', menoPriecinka({cislo: '26ZK168', nazov: 'Dom: A/B? "x".'}) === '26ZK168 Dom A B x');
chk('platné číslo', platneCislo('26ZK168') && !platneCislo('26 ZK') && !platneCislo('x'));
console.log(`SÚBOR: OK ${ok} · ZLE ${zle}`); process.exit(zle ? 1 : 0);
