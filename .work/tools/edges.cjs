// node edges.cjs <main|tree> <slug …|all>   The floor under every new component, by machine: its scene `Basic` (and `Many`, `Empty`, `Long` where it has them) in every place, theme, direction and width.
// It does not say that a component is good; it says that none of the faults the hunts found most often is there. ONLY=ssr,places,… runs a part.
const S = require('./scenes.cjs'), fs = require('fs'), path = require('path')
const [t = 'main', ...a] = process.argv.slice(2), slugs = S.slugs(t, a.length ? a : ['all']), on = (x) => !process.env.ONLY || process.env.ONLY.split(',').includes(x)
const LOOK = () => {
  const bad = [], seen = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && e.getClientRects().length, D = document
  const name = (e) => (e.getAttribute('aria-label') || (e.getAttribute('aria-labelledby') || '').split(' ').map((i) => D.getElementById(i)?.textContent ?? '').join('') || (e.labels && [...e.labels].map((l) => l.textContent).join('')) || e.textContent || e.title || e.querySelector?.('img[alt]')?.alt || '').trim()
  if (D.documentElement.scrollWidth > innerWidth + 1) bad.push(`the page is ${D.documentElement.scrollWidth} px wide in ${innerWidth}`)
  const place = D.querySelector('[data-place]')
  if (place) { const first = [...place.children].find((e) => seen(e)); if (!first) bad.push('nothing to be seen'); else { const r = first.getBoundingClientRect(); if (r.width < 8 || r.height < 1) bad.push(`${Math.round(r.width)}×${Math.round(r.height)} px`) } }
  for (const e of D.querySelectorAll('button,a[href],input:not([type=hidden]),select,textarea,[role=button],[role=slider],[role=menuitem],[role=dialog],[role=listbox],[role=grid],[role=toolbar],[role=meter],[role=img],[role=spinbutton]')) if (seen(e) && !e.closest('[aria-hidden=true],[inert]') && !name(e)) bad.push('no name: ' + e.outerHTML.slice(0, 110))
  const ids = {}; for (const e of D.querySelectorAll('[id]')) ids[e.id] = (ids[e.id] ?? 0) + 1
  for (const [i, n] of Object.entries(ids)) if (n > 1) bad.push(`id twice: ${i}`)
  for (const q of ['aria-labelledby', 'aria-describedby']) for (const e of D.querySelectorAll(`[${q}]`)) for (const i of e.getAttribute(q).split(' ')) if (i && !D.getElementById(i)) bad.push(`${q} → nothing: ${e.outerHTML.slice(0, 90)}`)
  // A box that scrolls by itself has the kit's bar and not the browser's.
  for (const e of D.querySelectorAll('#root *')) { const s = getComputedStyle(e); if (e.closest('[data-scroll]') === e || e.closest('[data-own]')) continue; for (const [o, big] of [[s.overflowY, e.scrollHeight > e.clientHeight + 2], [s.overflowX, e.scrollWidth > e.clientWidth + 2]]) if (/auto|scroll/.test(o) && big && s.scrollbarWidth !== 'none') { bad.push('the browser\'s scroll bar: ' + e.outerHTML.slice(0, 110)); break } }
  // (Words for a screen reader alone, held by nothing of the component's: far down in a box that scrolls they make the page longer.)
  for (const e of D.querySelectorAll('[data-place] .sr-only')) if (getComputedStyle(e).position === 'absolute' && !(e.offsetParent && e.offsetParent !== D.body && e.offsetParent.closest('[data-place]') && !e.offsetParent.hasAttribute('data-place'))) { bad.push('sr-only without fixed!: ' + e.outerHTML.slice(0, 90)); break }
  // What is a row of the kit's glass inside another glass.
  // (GlassToggle's flood is the control's own second glass, and the first is not shown while it covers it: no glass lies on another.)
  const flood = (h) => { const up = h.parentElement, under = up.querySelector(':scope > glass-canvas'); return h.matches('span[aria-hidden]') && up.matches('[data-glass-host]') && (!under || getComputedStyle(under).opacity === '0') }
  for (const h of D.querySelectorAll('[data-place] [data-glass-host] [data-glass-host]')) if (seen(h) && !h.closest('[data-glass-popup],[role=dialog]') && !flood(h)) { bad.push('glass on glass: ' + h.outerHTML.slice(0, 110)); break }
  return [...new Set(bad)]
}
S.run(t, slugs, async ({ open, ok, html, settle }) => {
  for (const slug of slugs) {
    const src = fs.readFileSync(path.join(S.dir(t), slug + '.tsx'), 'utf8'), all = [...src.matchAll(/^export (?:default )?(?:function|const) ([A-Z]\w*)/gm)].map((m) => m[1]), main = ['Basic', 'Many', 'Empty', 'Long'].filter((n) => all.includes(n))
    console.log('—', slug, main.join()); if (!main.includes('Basic')) { ok(`${slug}: has a scene Basic`, false); continue }
    const look = async (n, name, o) => { let p; try { p = await open(`${slug}/${n}`, o); const bad = await p.evaluate(LOOK); ok(`${slug}/${n}: ${name}`, !bad.length, bad.slice(0, 5).join(' | ')) } catch (e) { ok(`${slug}/${n}: ${name}`, false, e.message.slice(0, 300)) } finally { await p?.done() } }
    // (Three pages at a time: without glass they cost little.)
    const jobs = [], pool = async () => { await Promise.all([0, 1, 2].map(async () => { for (let j; (j = jobs.shift()); ) await j() })) }
    if (on('ssr')) for (const n of all) jobs.push(async () => { const h = html[`${slug}/${n}`]; if (h?.startsWith('ERROR')) return ok(`${slug}/${n}: renders on a server`, false, h.slice(0, 400)); const p = await open(`${slug}/${n}`, { ssr: true, nogl: true, quiet: true }); const e = [...p.errs, ...(await p.evaluate(() => window.errs ?? []))]; ok(`${slug}/${n}: the server's page and the browser's are the same`, !e.length, e.join(' | ').slice(0, 900)); await p.done() })
    if (on('places')) for (const n of main) for (const place of ['Flex', 'Column', 'Grid', 'Panel', 'Card', 'Dialog', 'Sheet', 'Accordion', 'Scrolled']) jobs.push(() => look(n, 'in ' + place, { in: place, nogl: true }))
    if (on('looks')) for (const n of main) for (const [name, o] of [['390 px', { width: 390 }], ['320 px', { width: 320 }], ['a finger', { width: 390, touch: true }], ['right to left', { dir: 'rtl', lang: 'ar' }], ['right to left, 320 px', { dir: 'rtl', lang: 'ar', width: 320 }], ['reduced motion', { reduced: true }], ['forced colours', { forced: true }], ['low window', { width: 700, height: 320 }]]) jobs.push(() => look(n, name, { nogl: true, ...o }))
    await pool()
    if (on('glass')) for (const n of main.slice(0, 1)) for (const theme of ['light', 'dark']) await look(n, 'with glass, ' + theme, { theme, wait: 2500 })
    if (on('life')) { const p = await open(`${slug}/Basic`, { wait: 1500 }); await p.evaluate(async () => { for (let i = 0; i < 20; i++) { window.mount(false); await new Promise((r) => setTimeout(r, i % 3 ? 20 : 120)); window.mount(true); await new Promise((r) => setTimeout(r, i % 4 ? 20 : 160)) } }); await settle(p, 800); ok(`${slug}: comes and goes twenty times`, !p.errs.length && (await p.evaluate(() => !!document.querySelector('[data-place]')?.children.length))); await p.done() }
    // With reduced motion nothing travels: no animation or transition of a place or a size runs in the first second or after a press.
    if (on('still')) { const p = await open(`${slug}/Basic`, { reduced: true, nogl: true, wait: 300 }); const moving = () => p.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getKeyframes().some((k, i, all) => ['transform', 'translate', 'scale', 'rotate', 'height', 'width', 'top', 'left'].some((x) => x in k && all[0][x] !== k[x]))).map((a) => (a.effect.target?.outerHTML ?? '').slice(0, 90))); let m = await moving(); const b = p.locator('[data-place] button:visible').first(); if (await b.count()) { await b.click({ timeout: 3000 }).catch(() => {}); await settle(p, 60); m = m.concat(await moving()) } ok(`${slug}: with reduced motion nothing travels`, !m.length, m.slice(0, 3).join(' | ')); await p.done() }
  }
}, { ssr: on('ssr') })
