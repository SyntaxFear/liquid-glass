const D = '/home/user/liquid-glass/.work/out/hunt/r22-1/'
module.exports = async ({ open, ok }) => {
  for (const [id, o] of [['glass-gradient-picker-basic', {}], ['glass-gradient-picker-basic', { nogl: true }], ['glass-gradient-picker-basic', { phone: true, theme: 'dark' }], ['glass-gradient-picker-panel', {}]]) { const p = await open(id, o); if (/basic/.test(id)) await p.locator('button[aria-haspopup], button').first().click(); await p.waitForTimeout(1500)
    console.log(id, JSON.stringify(o), await p.evaluate(() => [...document.querySelectorAll('button')].filter((b) => /Linear|Radial|Conic/.test(b.textContent)).map((b) => { const s = [...b.querySelectorAll('span')].find((x) => /^(Linear|Radial|Conic)$/.test(x.textContent)) ?? b; return [b.innerText, Math.round(b.getBoundingClientRect().width), s.scrollWidth, s.clientWidth] }).join(' | '))); await p.screenshot({ path: D + 'gp' + Object.keys(o).join('') + id.slice(-5) + '.png' }) }
}
