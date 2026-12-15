// node scan.cjs <tree> <from> <to>: for each demo: at rest (frames, pictures, timers in 600 ms) and what is left after 3 more mounts
const { go } = require('./lab.cjs'), fs = require('fs')
const [t, a, b] = process.argv.slice(2)
const ids = process.env.IDS ? process.env.IDS.split(',') : fs.readFileSync('/home/user/liquid-glass/.work/ids.txt', 'utf8').split(/\s+/).filter(Boolean).slice(+a, +b)
go(t, async ({ fresh }) => {
  let p = await fresh('none', { nogl: !!process.env.NOGL })
  const start = Date.now(); const LIM = +(process.env.LIM ?? 85000)
  for (const id of ids) {
    if (Date.now() - start > LIM) { console.log('STOP at', id); break }
    try {
      const r = await p.evaluate(async ({ id, strict }) => {
        const w = (ms) => new Promise((r) => setTimeout(r, ms))
        document.getElementById('root').innerHTML = ''
        await mount([id], strict); await w(1500)
        const c0 = __counts(); await w(600); const c1 = __counts()
        unmount(); await w(250)
        const b0 = __counts(), w0 = __where()
        for (let i = 0; i < 3; i++) { await mount([id], strict); await w(60); unmount(); await w(120) }
        await w(300)
        const b1 = __counts(), w1 = __where()
        const left = [...w1]; for (const x of w0) { const i = left.indexOf(x); if (i >= 0) left.splice(i, 1) }
        return { rest: Object.fromEntries(['raf', 'gl', 'drawDom', 'drawAround', 'timers', 'moCb', 'roCb'].map((k) => [k, c1[k] - c0[k]]).filter(([, v]) => v)), left, d: ['RO', 'MO', 'IO', 'L', 'dom', 'T', 'styles'].map((k) => [k, b1[k] - b0[k]]).filter(([, v]) => v) }
      }, { id, strict: !!process.env.DEV })
      if (Object.keys(r.rest).length || r.left.length || r.d.length) console.log(id, 'rest', JSON.stringify(r.rest), 'grow', JSON.stringify(r.d), r.left.slice(0, 3).map((s) => s.slice(0, 200)).join('\n   '))
      else console.log(id, 'clean')
    } catch (e) { console.log(id, 'ERR', e.message.slice(0, 200)); await p.close(); p = await fresh('none') }
  }
})
