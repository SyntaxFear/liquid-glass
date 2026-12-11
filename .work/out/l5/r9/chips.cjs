const { go } = require('./lab.cjs'), { rec, wait } = require('./rec.cjs')
const SEL = '[role=toolbar]>*,[role=list]>*,#after,[role=toolbar],[role=list]'
go(process.argv[2], async ({ fresh }) => {
  const list = [['mx-auto max-w-md', ''], ['w-fit max-w-md', ''], ['mx-auto w-fit max-w-md', ''], ['max-w-md justify-center', ''], ['max-w-md justify-end', ''], ['', '', 'flex justify-center p-6 [&>p]:w-10'], ['', '', 'flex justify-end p-6 [&>p]:w-10'], ['max-w-md h-40', ''], ['max-w-md -mx-3 p-3', ''], ['flex-nowrap overflow-x-auto max-w-sm', ''], ['mx-auto max-w-md', '1'], ['max-w-md flex-col', '']]
  for (const dir of ['ltr', 'rtl']) for (const [g, att, around] of list) { if (process.env.ONLY && !g.includes(process.env.ONLY)) continue
    const p = await fresh('none', { nogl: true, dir, width: 700, height: 500, reducedMotion: process.env.RED ? 'reduce' : 'no-preference' }); await p.evaluate(([g, att, around, dir]) => { history.replaceState(0, '', `?g=${encodeURIComponent(g)}&att=${att}${around ? '&around=' + encodeURIComponent(around) : ''}&dir=${dir}`) }, [g, att, around, dir]); await p.evaluate(() => mount(['z-chips'])); await wait(400); await p.setViewportSize({ width: 1000, height: 500 }); await wait(400)
    const s = (f) => p.evaluate(f); console.log(`# ${dir} "${g}" ${att ? 'attachments' : ''} ${around ?? ''}`)
    console.log(' one', await rec(p, SEL, () => s(() => names((w) => w.filter((n) => n !== 'Kofi'))), 500))
    console.log(' three at 80', await rec(p, SEL, async () => { for (const n of ['Yuki Tanaka', 'Mateo', 'Priya Nair']) { await p.evaluate((n) => names((w) => w.filter((o) => o !== n)), n); await wait(80) } }, 500))
    console.log(' back & gone midway', await rec(p, SEL, async () => { await s(() => names((w) => ['Kofi', 'Mateo', 'Priya Nair', ...w])); await wait(90); await s(() => names((w) => w.slice(2))); await wait(90); await s(() => names((w) => ['Kofi', 'Mateo', ...w])) }, 500))
    console.log(' class', await rec(p, SEL, () => s(() => { document.querySelector('[role=toolbar],[role=list]').classList.add('ps-10') }), 300)); await p.context().close() }
})
