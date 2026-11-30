// načítanie zákazky: podklady (PDF výrobný výkres, TrussList) sa prečítali, žiadne chyby
export default async()=>{const r=await p.evaluate(()=>{const V=window.__vz;return {R:!!(V&&V.R),typy:V&&V.R?V.R.types.length:0,warn:(V&&V.warn)||[],pdf:!!window.__pdfok}});console.log(JSON.stringify(r));}
