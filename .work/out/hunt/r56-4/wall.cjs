const S = require('./step.cjs')
module.exports = async ({ open }) => { for (const [pre, o] of [['wam', { width: 1280, height: 860 }], ['wap', { width: 390, height: 800, touch: true }]]) { const p = await open('hut/Wall', { nogl: true, ...o }); const st = S(p, pre); const t = (n) => p.getByRole('tab', { name: n }).or(p.getByRole('radio', { name: n })).first()
  await st('hut', null); await st('tokyo', () => o.touch ? t('Tokyo').tap() : t('Tokyo').click(), 300); await st('after', null, 1200); await st('back', () => o.touch ? t('Hut').tap() : t('Hut').click(), 1200); await p.done?.() } }
