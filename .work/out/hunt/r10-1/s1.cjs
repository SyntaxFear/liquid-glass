// fields' layout, panes' places
module.exports = async ({ open }) => {
  let p = await open('Fields', { height: 2600 })
  console.log('FIELDS', JSON.stringify(await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-id]')].map((f) => { const r = f.getBoundingClientRect(), c = (f.querySelector('[data-glass-host]') ?? f).getBoundingClientRect(); return [f.dataset.id, `field ${Math.round(r.height)} control +${Math.round(c.top - r.top)} h${Math.round(c.height)}`] })))).replaceAll(`","`, `"\n  "`))
  await p.screenshot({ path: __dirname + `/fields-${process.argv[2]}.png` }); await p.context().close()
  const pane = async (d, o, at) => { p = await open(d, { ...o, at }); const r = await p.evaluate((k) => { if (k) document.querySelector('[data-pane]').style.setProperty('--keyboard-inset', k + 'px'); const e = document.querySelector('[data-pane]'), r = e.getBoundingClientRect(); return `top ${Math.round(r.top)} bottom-gap ${Math.round(innerHeight - r.bottom)} left ${Math.round(r.left)} w${Math.round(r.width)} h${Math.round(r.height)}` }, o.kb); console.log(d, JSON.stringify(o), JSON.stringify(at ?? ''), r); await p.context().close() }
  const phone = { width: 390, height: 844, touch: true }
  for (const at of ['', 'top-10', 'top-10 bottom-auto', 'bottom-0 top-auto', '-top-40', 'mt-10', 'sm:top-20 sm:bottom-auto', 'inset-4', 'max-sm:mb-0', 'h-[90dvh]', 'top-1/2 left-1/2 right-auto bottom-auto -translate-1/2', 'm-0 rounded-none w-full h-dvh max-h-none max-w-none', 'inset-x-0 bottom-0 top-auto mb-2', 'top-[10vh]! bottom-auto!'])
    for (const o of [phone, { width: 1280, height: 800 }]) await pane('Dlg', o, at)
  for (const o of [{ ...phone, notch: 1 }, { ...phone, kb: 336 }, { ...phone, notch: 1, kb: 336 }, { width: 844, height: 390, touch: true }, { width: 800, height: 320 }]) { await pane('Dlg', o); await pane('DlgLong', o) }
  for (const at of ['', 'my-0', 'm-0', 'my-0 mr-0 rounded-none', 'm-0 rounded-none', 'my-6', 'mt-0 mb-0', 'h-[90dvh]', 'h-dvh max-h-none', 'mt-16']) await pane('ShRight', { width: 1280, height: 800 }, at)
  for (const d of ['ShBottom', 'ShTop']) for (const at of ['', 'm-0', 'mb-0', 'mt-4']) await pane(d, phone, at)
  for (const d of ['ShBottom', 'ShTop', 'ShRight']) for (const o of [{ ...phone, notch: 1 }, { ...phone, kb: 336 }]) await pane(d, o)
}
