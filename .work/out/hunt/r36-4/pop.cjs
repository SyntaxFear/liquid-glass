module.exports = async ({ open, settle }) => { const W = { plain: '', sum: 'text-right italic tracking-widest leading-loose text-3xl break-all', pre: 'whitespace-pre underline', dim: 'pointer-events-none [&>*]:pointer-events-auto opacity-80 cursor-pointer select-none', box: 'will-change-transform overflow-hidden rounded-3xl scale-95 rotate-1', cap: 'uppercase font-mono text-center' }
  const css = process.env.CSS ? (process.env.CSS === 'base' ? null : process.env.CSS) : ''
  for (const k of process.env.K.split(' ')) for (const [n, w] of Object.entries(W)) { if (process.env.ONLY && !process.env.ONLY.split(',').includes(n)) continue
    const p = await open(`parts/One&k=${k}&w=${encodeURIComponent(w)}`, { nogl: true, width: 520, height: 560, quiet: true })
    if (css !== '') await p.addStyleTag({ content: css ?? require('fs').readFileSync(__dirname + '/parts.tsx', 'utf8').match(/BASE = `([^`]*)`/)[1] })
    if (k === 'quick') await p.locator('button').nth(+process.env.N || 1).click(); else if (['apps', 'month'].includes(k)) await p.locator('#root button').first().click(); else if (k === 'thread') { await p.getByRole('button', { name: /Reply/ }).first().click() }
    await settle(p, 1100); await p.screenshot({ path: `${__dirname}/p-${k}-${n}.png` }); await p.done() } }
