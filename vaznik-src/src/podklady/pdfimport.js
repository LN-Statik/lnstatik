// Tectum: čítanie PDF (výrobný výkres, TrussList) – pdf.js sa načíta až keď je treba
let PDFJS = null;
export async function lib() {
  if (PDFJS) return PDFJS;
  // jedna kópia pdf.js pre celý Tectum: /vendor/pdfjs (rovnaká verzia 4.10.38) – Väzník si ju už nebalí ani nekopíruje (VELKOST.md, 30. 11.)
  const base = new URL('../vendor/pdfjs/', import.meta.url).href;
  PDFJS = await import(/* @vite-ignore */ base + 'pdf.min.mjs');
  PDFJS.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.mjs';
  return PDFJS;
}
