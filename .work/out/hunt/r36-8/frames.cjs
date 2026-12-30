// Every frame from the server's page to the glass: how many controls are plain (p), drawn (g), and neither (N).
const lib = require('/home/user/liquid-glass/.work/tools/scenes.cjs'), fs = require('fs'), path = require('path')
process.env.DIR = __dirname
lib.run('main', ['rep'], async ({ open, ok, settle }) => {
  for (const [scene, o] of [['Waits', {}], ['Waits', { theme: 'dark' }], ['Hundred', {}], ['Waits', { nogl: true }], ['Waits', { forced: true }]]) {
    const p = await open('rep/' + scene, { ssr: true, wait: 0, quiet: true, ...o })
    await p.addInitScript(() => { window.frames_ = []; const look = () => { const v = [...document.querySelectorAll('canvas')].map((c) => { if (c.style.visibility === 'hidden') return 'p'; if (!c.width || c.width === 300) return 'N'; const t = document.createElement('canvas'); t.width = t.height = 24; const g = t.getContext('2d'); g.drawImage(c, 0, 0, 24, 24); return g.getImageData(0, 0, 24, 24).data.some((x) => x) ? 'g' : 'N' }); if (v.length) { const s = ['p', 'g', 'N'].map((k) => k + v.filter((x) => x === k).length).join(' '); if (s !== window.frames_.at(-1)) window.frames_.push(s) } requestAnimationFrame(look) }; requestAnimationFrame(look) })
    await p.reload(); await settle(p, 2500); const f = await p.evaluate(() => window.frames_)
    ok(`${scene} ${JSON.stringify(o)}: never neither`, f.every((s) => s.endsWith('N0')), f.join(' > ')); await p.done()
  }
}, { ssr: true })
