// MODES=de390,ar390 PICS=1 OPEN=1 [IDS=main|all|a,b]: the audit on every demo → w/<mode>[-open].json
const fs = require('fs'), path = require('path'), H = require('./lab.cjs'), audit = eval('(' + fs.readFileSync(__dirname + '/audit.js', 'utf8') + ')')
const all = fs.readdirSync('/home/user/liquid-glass/src/docs/demos').filter((f) => f.endsWith('.tsx')).map((f) => f.slice(0, -4)), main = fs.readFileSync('/home/user/liquid-glass/.work/ids.txt', 'utf8').trim().split('\n')
const I = process.env.IDS || 'all', ids = I === 'all' ? all : I === 'main' ? main : I.split(',')
const T = '[aria-haspopup]:not([aria-haspopup=false]),[role=combobox],[aria-expanded],[data-slot*=trigger]'
H.go(async ({ open }) => { for (const mode of process.env.MODES.split(',')) {
  const t0 = Date.now(), res = {}, q = [...ids], D = `${__dirname}/w/${mode}${process.env.OPEN ? '-open' : ''}`; fs.mkdirSync(D, { recursive: true })
  const work = async () => { for (let d; (d = q.shift()); ) { let p; try {
    p = await open(d, mode)
    if (!process.env.OPEN) { res[d] = [...await p.evaluate(audit), ...p.errs]; if (process.env.PICS) await p.screenshot({ path: `${D}/${d}.png`, fullPage: true }) }
    else { p.setDefaultTimeout(1200); let n = await p.locator(`[data-stage] :is(${T})`).count(), sel = `[data-stage] :is(${T})`; if (!n) { sel = '[data-stage] button'; n = await p.locator(sel).count() } res[d] = []; const base = new Set(await p.evaluate(audit))
      for (let i = 0; i < Math.min(n, 3); i++) { try { await p.locator(sel).nth(i).click({ button: /context/.test(d) ? 'right' : 'left' }) } catch { continue } await p.waitForTimeout(500); for (const l of await p.evaluate(audit)) if (!base.has(l)) res[d].push(`#${i} ${l}`); await p.screenshot({ path: `${D}/${d}-${i}.png` }); await p.keyboard.press('Escape'); await p.waitForTimeout(200) } res[d].push(...p.errs) }
  } catch (e) { res[d] = ['ERR ' + e.message.slice(0, 160)] } await p?.context().close().catch(() => {}) } }
  await Promise.all([work(), work(), work()])
  fs.writeFileSync(D + '.json', JSON.stringify(res, Object.keys(res).sort(), 0)); console.log(mode, Object.values(res).filter((x) => x.length).length, 'of', ids.length, Math.round((Date.now() - t0) / 1000) + 's')
} })
