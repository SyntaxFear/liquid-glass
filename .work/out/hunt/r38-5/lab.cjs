// C=radar,… N=steps SEED= GL=1 THEME= : changes one or two things (twice within 300 ms now and then), then compares with the same state mounted afresh
const K = require('/home/user/liquid-glass/.work/out/hunt/r38-5/kit.cjs'), path = require('path'), D = '/home/user/liquid-glass/.work/out/hunt/r38-5'
module.exports = async ({ open, ok, settle }) => {
  const E = process.env, GL = !!E.GL, r = K.rnd(+(E.SEED || 7)), pick = (n) => Math.floor(r() * n), t0 = Date.now()
  const p = await open('lab/Lab', { nogl: !GL, theme: E.THEME || 'light', width: 720, height: 760, wait: 1200 })
  if (+(E.N ?? 10)) for (const c of (E.C || 'radar').split(',')) {
    await p.evaluate((c) => L({ c, k: 0, p: {}, width: 620, above: 0, hidden: false, born: '', dir: undefined }), c); await settle(p, 1500)
    const ways = Object.entries((await p.evaluate(() => ways))[c]).filter(([k]) => !E.ONLY || E.ONLY.split(',').includes(k)); let log = [], bad = 0
    for (let i = 0; i < +(E.N || 10) && Date.now() - t0 < 85000; i++) {
      const did = []; const n = 1 + pick(3)
      for (let j = 0; j < n; j++) {
        const x = pick(13)
        if (x < 7 || E.PROPS) { const [k, m] = ways[pick(ways.length)], v = pick(m); did.push(`${k}#${v}`); await p.evaluate(([k, v]) => L({ p: { [k]: v } }), [k, v]) }
        else if (x === 7) { const v = [620, 340, 480, 260][pick(4)]; did.push('w' + v); await p.evaluate((v) => L({ width: v }), v) }
        else if (x === 8) { did.push('turn'); await p.evaluate(() => (document.documentElement.dir = document.documentElement.dir === 'rtl' ? 'ltr' : 'rtl')) }
        else if (x === 9) { did.push('theme'); await p.evaluate(() => (document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark')) } else if (x === 10) { const v = [0, 90, 40][pick(3)]; did.push('above' + v); await p.evaluate((v) => L({ above: v }), v) } else if (x === 11) { did.push('bg'); await p.evaluate(() => L((o) => ({ ...o, bg: !o.bg }))) } else { did.push('hide'); await p.evaluate(() => L({ hidden: true })); await settle(p, 250); await p.evaluate(() => L({ hidden: false })) }
        await settle(p, [0, 120, 300][pick(3)])
      }
      GL ? await K.rest(p, D + '/a.png') : await settle(p, 1500); const a = await K.boxes(p)
      await p.evaluate(() => L((o) => ({ ...o, k: o.k + 1 }))); GL ? await K.rest(p, D + '/b.png') : await settle(p, 1500); const b = await K.boxes(p)
      const d = K.near(a, b), px = GL ? K.pic(D + '/a.png', D + '/b.png') : ''; const st = await p.evaluate(() => JSON.stringify(st.p) + st.width + document.documentElement.dir)
      if (d.length || (GL && +px.split(' ')[0] > 60)) { bad++; console.log(`  ${c} ${i} [${did.join(', ')}] state ${st} px ${px}\n     ` + d.slice(0, 5).join('\n     ')); if (GL) { require('fs').copyFileSync(D + '/a.png', `${D}/x-${c}-${i}-a.png`); require('fs').copyFileSync(D + '/b.png', `${D}/x-${c}-${i}-b.png`) } }
      log.push(i)
    }
    console.log(`${c}: ${log.length} walks, ${bad} not alike, ${Math.round((Date.now() - t0) / 1000)} s`)
  }
  if (E.SOLO) { // C=one, FROM={"active":1}: each other value of each prop, from there, beside the same mounted afresh
    const c = E.C, from = JSON.parse(E.FROM || '{}'); let n = 0, bad = 0
    const ways = Object.entries((await p.evaluate(() => ways))[c]).filter(([k]) => E.SOLO === '1' || E.SOLO.split(',').includes(k)).flatMap(([k, m]) => Array.from({ length: m }, (_, v) => [k, v]).filter(([k, v]) => v !== (from[k] ?? 0))).slice(+(E.SKIP || 0))
    for (const [k, v] of ways) { if (Date.now() - t0 > +(E.MS || 85000)) { console.log('stopped before', k, v, 'SKIP', +(E.SKIP || 0) + n); break }
      await p.evaluate(([c, from]) => L((o) => ({ ...o, c, p: from, k: o.k + 1, born: '', hidden: false, above: 0, width: 620 })), [c, from]); await settle(p, GL ? 2500 : 1300); await p.evaluate(([k, v]) => L({ p: { [k]: v } }), [k, v]); GL ? await K.rest(p, D + '/a.png', 1800) : await settle(p, 1300); const a = await K.boxes(p)
      await p.evaluate(() => L((o) => ({ ...o, k: o.k + 1 }))); GL ? await K.rest(p, D + '/b.png', 2400) : await settle(p, 1500); const b = await K.boxes(p), d = K.near(a, b), px = GL ? K.pic(D + '/a.png', D + '/b.png') : ''; n++
      if (d.length || +px.split(' ')[0] > 25) { bad++; console.log(`  ${c} ${k} to ${v} px ${px}\n     ` + d.slice(0, 4).join('\n     ')); if (GL) for (const x of 'ab') require('fs').copyFileSync(`${D}/${x}.png`, `${D}/z-${c}-${k}-${v}-${x}.png`) } }
    console.log(`${c}: ${n} changes, ${bad} not alike, ${Math.round((Date.now() - t0) / 1000)} s`) }
  if (E.BIRTH) for (const c of E.C.split(',')) { // the first picture, in a place that comes in some way, beside one that is simply there
    const ways = Object.entries((await p.evaluate(() => ways))[c]); let n = 0, bad = 0
    for (let i = 0; i < +E.BIRTH && Date.now() - t0 < 85000; i++) { const props = Object.fromEntries(ways.map(([k, m]) => [k, pick(m)])), pics = []
      for (const born of ['', 'hidden', 'fade', 'slide', 'details'].filter((b, j) => !j || (i + j) % 2)) { await p.evaluate(([c, props, born]) => L((o) => ({ ...o, c, p: props, k: o.k + 1, born, hidden: false, above: 0, width: 620 })), [c, props, born]); const f = `${D}/b-${born || 'plain'}.png`; GL ? await K.rest(p, f) : await settle(p, 2000); pics.push([born, await K.boxes(p), f]) }
      for (const [b, l, f] of pics.slice(1)) { n++; const d = K.near(l, pics[0][1]), px = GL ? K.pic(f, pics[0][2]) : ''; if (d.length || +px.split(' ')[0] > 60) { bad++; console.log(`  ${c} born ${b} ${JSON.stringify(props)} px ${px}\n     ` + d.slice(0, 4).join('\n     ')); if (GL) { require('fs').copyFileSync(f, `${D}/y-${c}-${i}-${b}.png`); require('fs').copyFileSync(pics[0][2], `${D}/y-${c}-${i}-plain.png`) } } } }
    console.log(`${c}: ${n} births, ${bad} not alike, ${Math.round((Date.now() - t0) / 1000)} s`) }
  await p.done()
}
