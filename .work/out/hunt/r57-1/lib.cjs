const D = __dirname + '/'
const dump = (p) => p.evaluate(() => {
  const vis = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true })
  const a = document.activeElement; const n = (e) => !e ? '-' : e === document.body ? 'BODY' : (e.tagName.toLowerCase() + (e.getAttribute('role') ? '[' + e.getAttribute('role') + ']' : '') + ' "' + (e.getAttribute('aria-label') || (e.getAttribute('aria-labelledby') || '').split(' ').map(i => document.getElementById(i)?.textContent).join(' ') || e.innerText || e.name || '').slice(0, 50).replace(/\n/g, '/') + '"')
  const live = [...document.querySelectorAll('[role=status],[aria-live]:not([aria-live=off]),[role=alert]')].map(e => e.textContent.trim()).filter(Boolean)
  return `focus ${n(a)} | wide ${document.documentElement.scrollWidth - innerWidth} | y ${Math.round(scrollY)} | live ${JSON.stringify(live).slice(0, 200)} | heard ${JSON.stringify((window.heard ?? []).splice(0)).slice(0, 300)}`
})
module.exports = ({ open, ok, settle }, tag) => {
  let i = 0
  const shots = []
  const step = async (p, name, ms = 700) => { await settle(p, ms); const f = `${tag}-${String(++i).padStart(2, '0')}.png`; await p.screenshot({ path: D + f }); shots.push(f); console.log(`${String(i).padStart(2)} ${name}: ${await dump(p)}`) }
  const sheet = (cols, w) => { require('child_process').execSync(`python3 -I ${D}sheet.py ${D}${tag}.sheet.jpg ${cols} ${w} ${shots.map(s => D + s).join(' ')}`); for (const s of shots) require('fs').unlinkSync(D + s); shots.length = 0 }
  let k = 0; const sheetN = (c, w) => { require('child_process').execSync(`python3 -I ${D}sheet.py ${D}${tag}.sheet${++k}.jpg ${c} ${w} ${shots.map(s => D + s).join(' ')}`); for (const s of shots) require('fs').unlinkSync(D + s); shots.length = 0 }
  return { step, sheet, sheetN, dump }
}
