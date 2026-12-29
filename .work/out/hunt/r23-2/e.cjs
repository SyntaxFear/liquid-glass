module.exports = async ({ open }) => {
  const p = await open('e/Cal', { nogl: true, width: 390, wait: 400 })
  console.log(await p.evaluate(() => { const g = document.querySelector('[role=grid]'); let e = g; const out = []; while (e && e.id !== 'root') { const c = getComputedStyle(e); out.push([e.tagName, e.offsetWidth, c.display, c.getPropertyValue('--day'), String(e.className).slice(0, 160)].join(' | ')); e = e.parentElement } const t = document.createElement('canvas').getContext('2d'); document.documentElement.style.fontSize = '32px'; t.font = '0.75rem Arial'; out.push(t.font); t.font = '12px Arial'; return out.join('\n') }))
  await p.done()
}
