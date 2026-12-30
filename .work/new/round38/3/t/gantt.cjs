const { same, put, page, html, calm } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const S = same(ok); let p; const T = 'window.P.tasks', O = process.env.ONLY
  if (!O || O === '1') {
  p = await open('s/Gantt', { nogl: false }); await calm(p, 1200)
  await put(p, { active: 'b' }); await calm(p, 1200)
  await put(p, `{tasks: ${T}.map((t) => t.value === 'b' ? {...t, progress: 90, tone: 'green'} : t)}`); await S(p, 'gantt read, progress and tone', { keep: true })
  await put(p, `{tasks: [...${T}].reverse()}`); await S(p, 'gantt read, reversed')
  await put(p, `{tasks: []}`); await settle(p, 150); await put(p, `{tasks: Array.from({length:12},(_, i)=>({value:i?'t'+i:'b', label:'Task number '+i, start:'2026-0'+(1+i%8)+'-03', end:'2026-0'+(2+i%8)+'-20', after: i ? 't'+(i-1) : undefined}))}`); await S(p, 'gantt emptied, twelve over months')
  await html(p, { dir: 'rtl', lang: 'ar-EG', theme: 'dark' }); await put(p, { readOnly: true }); await S(p, 'gantt arabic dark, read only', { keep: true })
  await p.done() }
  if (!O || O === '2') {
  p = await open('s/Gantt', { nogl: false }); await calm(p, 1200); await p.evaluate(() => (window.keep = true))
  await page(p, { width: 400, above: 60 }); await settle(p, 100); await page(p, { width: 700 }); await S(p, 'gantt folded and back')
  await page(p, { width: 360 }); await S(p, 'gantt narrow'); await page(p, { width: 700, above: 0 }); await calm(p, 1000)
  // A hand holds one while the page brings others
  const b = await p.evaluate(() => { const r = document.querySelectorAll('[data-mark=bar]')[1].getBoundingClientRect(); return [r.x, r.y, r.width, r.height] })
  await p.mouse.move(b[0] + 20, b[1] + 9); await p.mouse.down(); await p.mouse.move(b[0] + 60, b[1] + 9, { steps: 4 }); await settle(p, 400)
  await put(p, `{tasks: [{value:'z', label:'New first', start:'2026-10-01', end:'2026-10-02'}, ...${T}]}`); await settle(p, 900); await p.mouse.move(b[0] + 90, b[1] + 9, { steps: 3 }); await settle(p, 300); await p.mouse.up(); await calm(p, 900)
  console.log(JSON.stringify(await p.evaluate(() => window.told.slice(-2)))); await p.mouse.move(2, 2); await S(p, 'gantt moved while another came', { keep: true })
  await p.done() }
}
