// Tectum: čítanie PDF (výrobný výkres, TrussList) – pdf.js sa načíta až keď je treba
let PDFJS = null;
export async function lib() {
  if (PDFJS) return PDFJS;
  PDFJS = await import('pdfjs-dist');
  PDFJS.GlobalWorkerOptions.workerSrc = new URL('./pdf.worker.min.mjs', import.meta.url).href;
  return PDFJS;
}
