const { page } = require('./util.cjs')
module.exports = async ({ browser, url }) => {
 const K = 'dialog,alert,sheet,popover,menu,dropdown,date,range,time,color,emoji,confirm,confirmChild,command,lightbox,select,phone,tour'.split(',')
 const V = [['ltr', 640, 320], ['rtl', 640, 320], ['ltr', 450, 380], ['ltr', 195, 420], ['rtl', 390, 700]]
 let i = 0; await Promise.all([0, 1, 2].map(async () => { while (i < V.length) { const [dir, width, height] = V[i++]
  const p = await page(browser, url + '', 'all&dir=' + dir, { viewport: { width, height } }); let key = 0; p.setDefaultTimeout(2000)
  for (const k of K) { const l = []
   await p.evaluate(() => window.show(null)); await p.waitForTimeout(400); await p.evaluate((s) => { window.log = []; window.show(s) }, { kind: k, mode: 'c', key: ++key }); await p.waitForTimeout(200)
   try { await p.locator(k === 'tour' ? '[data-go=INNER]' : '[data-t=INNER] :is(button), button[data-t=INNER]').last().click() } catch (e) { l.push('!' + e.message.slice(0, 80)) }
   await p.waitForTimeout(900)
   l.push(...await p.evaluate(() => [...document.querySelectorAll('[popover],[role=dialog],[role=alertdialog]')].filter((e) => e.checkVisibility() && !/backdrop/i.test(e.dataset.slot ?? '') && e.childElementCount && e.getBoundingClientRect().height > 3).map((e) => { const r = e.getBoundingClientRect(), W = innerWidth, H = innerHeight
     const out = r.left < -1 || r.right > W + 1 || r.top < -1 || r.bottom > H + 1
     const lost = [...e.querySelectorAll('button,input,[role=option],[role=menuitem],[role=gridcell]')].filter((b) => b.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && b.getBoundingClientRect().width > 4).filter((b) => { b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); const q = b.getBoundingClientRect(); return q.left < -2 || q.right > W + 2 || q.top < -2 || q.bottom > H + 2 || (() => { const x = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2); return !(x && (b.contains(x) || x.contains(b))) })() }).map((b) => (b.getAttribute('aria-label') || b.innerText || b.tagName).slice(0, 14).replace(/\s+/g, ' '))
     return `${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)}${out ? ' OUT' : ''}${lost.length ? ' LOST ' + lost.slice(0, 5).join('/') + ' (' + lost.length + ')' : ''}` })))
   if (l.some((x) => /OUT|LOST|!/.test(x)) || !l.length) await p.screenshot({ path: `${__dirname}/low-${dir}${width}-${k}.png` })
   console.log(`${dir}${width}x${height} ${k}: ${l.join(' | ') || 'NOTHING OPEN'}${p.errs.length ? ' ERR ' + p.errs.splice(0).join(';').slice(0, 150) : ''}`)
   for (let n = 0; n < 3; n++) await p.keyboard.press('Escape'); await p.waitForTimeout(300) }
  await p.context().close() } }))
}
