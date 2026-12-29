const all = require('./demos.json'), cp = require('child_process'), fs = require('fs')
module.exports = async ({ open, ok, settle }) => {
  const S = process.env.SCENE ?? 'Dlg', list = all.filter((n) => !process.env.ONLY || process.env.ONLY.split(',').some((x) => n.includes(x)))
  for (const n of list) { const wide = process.env.WIDE
    const p = await open(`demos/${S}&demo=${n}`, { ...(wide ? { width: 1000, height: 760 } : { width: 390, height: 844, touch: true }), theme: process.env.THEME ?? 'light', nogl: !process.env.GL, wait: process.env.GL ? 1500 : 500, timeout: 5000 })
    try { if (S === 'Dlg') { await (wide ? p.getByRole('button', { name: 'Open', exact: true }).click() : p.getByRole('button', { name: 'Open', exact: true }).tap()); await settle(p, process.env.GL ? 1600 : 800) }
      const w = await p.evaluate(() => { const box = document.querySelector('[data-part]') ?? document.body, r = [...box.querySelectorAll('*')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && b.height && (b.right > innerWidth + 1 || b.left < -1) && getComputedStyle(e).visibility !== 'hidden' && !e.closest('[aria-hidden]') }).slice(0, 3).map((e) => `${e.tagName}.${String(e.className).slice(0, 50)} ${Math.round(e.getBoundingClientRect().left)}..${Math.round(e.getBoundingClientRect().right)}`); return [document.documentElement.scrollWidth - document.documentElement.clientWidth, r] })
      ok(`${n} in ${S}: in its place`, w[0] <= 0 && !w[1].length, JSON.stringify(w)); await p.screenshot({ path: `${__dirname}/d-${n}.png` })
    } catch (e) { ok(`${n}: ran`, false, e.message.slice(0, 200)) } await p.done() }
}
