export default async function () {
  const btns = await p.evaluate(() => [...document.querySelectorAll('button')].map(b => (b.dataset.m || '') + ':' + b.textContent.trim().slice(0, 15)).filter(x => x.length > 1).slice(0, 60));
  console.log(btns.join(' | '));
}
