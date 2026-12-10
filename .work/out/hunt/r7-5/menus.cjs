module.exports = async ({ open, wait }) => {
  const step = async (h, name, f, t = 600) => { try { await f() } catch (e) { console.log('   !', name, e.message.slice(0, 160).replace(/\n/g, ' ')) } await wait(t); console.log('  ', name, '| log', JSON.stringify(await h.log()), '| open', JSON.stringify(await h.menus()), '| focus', await h.focus(), h.errs.length ? '| ERR ' + h.errs.splice(0).join(' ; ') : '') }
  const jobs = []
  const add = (title, d, o, f) => jobs.push([title, d, o, f])
  const modes = { mouse: {}, touch: { touch: true } }
  for (const [m, o] of Object.entries(modes)) {
    const press = (h, l) => m === 'touch' ? h.tap(l) : h.mid(l).then(async (q) => { await h.p.mouse.move(q.x, q.y); await h.p.mouse.down(); await wait(40); await h.p.mouse.up() })
    for (const k of ['Menu', 'Dropdown']) {
      add(`${m} row ${k}`, 'row' + k, o, async (h) => {
        await step(h, 'open', () => press(h, h.role('button', 'More Beka')))
        await step(h, 'edit', () => press(h, h.role('menuitem', 'Edit')))
        await step(h, 'open again', () => press(h, h.role('button', 'More Beka')))
        await step(h, 'delete asks', () => press(h, h.role('menuitem', 'Delete')), 900)
        await step(h, 'shut', () => press(h, h.role('button', 'Shut')), 900)
        await step(h, 'open', () => press(h, h.role('button', 'More Ana')))
        await step(h, 'press on another row', () => press(h, h.p.getByText('Cira', { exact: true })))
        await step(h, 'open, then other trigger', async () => { await press(h, h.role('button', 'More Ana')); await wait(500); await press(h, h.role('button', 'More Cira')) })
      })
      add(`${m} work ${k}`, 'work' + k, o, async (h) => {
        for (const n of ['Closes', 'Stays', 'Fails staying', 'Fails', 'Prevented', 'Disabled', 'Again']) {
          await step(h, 'open', async () => { if (!(await h.menus()).length) await press(h, h.role('button', 'Open')) })
          await step(h, n, () => press(h, h.role('menuitem', n)), 250)
          console.log('     busy', await h.p.evaluate(() => [...document.querySelectorAll('[aria-busy=true]')].map((e) => e.textContent)))
          await step(h, '…later', async () => {}, 900)
        }
      })
      add(`${m} long ${k}`, 'long' + k, o, async (h) => {
        await step(h, 'open', () => press(h, h.role('button', 'Open')), 900)
        const st = () => h.p.evaluate(() => ({ list: document.querySelector('[data-glass-list]')?.scrollTop, page: scrollY, box: JSON.stringify(document.querySelector('[role=menu]')?.getBoundingClientRect()) }))
        console.log('     ', JSON.stringify(await st()))
        if (m === 'touch') { await step(h, 'draw list', () => h.flick(h.p.getByRole('menuitem', { name: 'Item 6', exact: true }), 0, -220)); console.log('     ', JSON.stringify(await st())); await step(h, 'draw past top', () => h.flick(h.p.getByRole('menuitem', { name: 'Item 14', exact: true }), 0, 400)); console.log('     ', JSON.stringify(await st())) }
        else { await step(h, 'wheel', () => h.p.mouse.wheel(0, 500)); console.log('     ', JSON.stringify(await st())) }
        const vis = await h.p.evaluate(() => { const m = document.querySelector('[role=menu]').getBoundingClientRect(); const e = [...document.querySelectorAll('[role=menuitem]')].filter((e) => { const b = e.getBoundingClientRect(); return b.top > m.top + 50 && b.bottom < m.bottom - 50 }); return e[2].textContent })
        await step(h, 'choose ' + vis, () => press(h, h.role('menuitem', vis)))
      })
    }
    add(`${m} subs`, 'subs', o, async (h) => {
      const go = async (n) => { await step(h, n, () => press(h, h.role('menuitem', n)), 500) }
      await step(h, 'open', () => press(h, h.role('button', 'Open')))
      for (const n of ['One', 'Two', 'Three']) await go(n)
      await h.shot(`subs-${m}`)
      await step(h, 'check', () => press(h, h.role('menuitemcheckbox', 'Check')))
      await go('Three a')
      await step(h, 'open', () => press(h, h.role('button', 'Open'))); for (const n of ['One', 'Two']) await go(n)
      await go('Last')
      await step(h, 'open', async () => { if (!(await h.menus()).length) await press(h, h.role('button', 'Open')) }); await go('One'); await go('One'); await go('Top')
    })
    add(`${m} links`, 'linkTrigger', o, async (h) => {
      const t = (n) => h.p.getByText(n, { exact: true }).last()
      await step(h, 'plain link', () => press(h, t('Plain link'))); console.log('     ', await h.p.evaluate(() => location.hash)); await step(h, 'first', () => press(h, h.role('menuitem', 'First')))
      await step(h, 'router link', () => press(h, t('Router link'))); await step(h, 'second', () => press(h, h.role('menuitem', 'Second')))
      await step(h, 'icon', () => press(h, h.role('button', 'Icon'))); await step(h, 'goes', () => press(h, h.role('menuitem', 'Goes')))
      await step(h, 'icon', () => press(h, h.role('button', 'Icon'))); await step(h, 'real', () => press(h, h.role('menuitem', 'Real'))); console.log('     ', await h.p.evaluate(() => location.hash))
      await step(h, 'pop', () => press(h, h.role('button', 'Pop'))); await step(h, 'inside', () => press(h, h.role('button', 'Inside'))); await step(h, 'pop shuts', () => press(h, h.role('button', 'Pop')))
    })
    add(`${m} card`, 'card', o, async (h) => {
      await step(h, 'more', () => press(h, h.role('button', 'More'))); await step(h, 'edit', () => press(h, h.role('menuitem', 'Edit'))); console.log('     ', await h.p.evaluate(() => location.hash))
      await step(h, 'del', () => press(h, h.role('button', 'Del'))); await step(h, 'confirm', () => press(h, h.role('button', 'Confirm'))); console.log('     ', await h.p.evaluate(() => location.hash))
      await step(h, 'del', () => press(h, h.role('button', 'Del'))); await step(h, 'cancel', () => press(h, h.role('button', 'Cancel')))
      await step(h, 'card itself', () => press(h, h.p.getByText('Card', { exact: true }))); console.log('     ', await h.p.evaluate(() => location.hash))
    })
  }
  const only = process.env.ONLY && new RegExp(process.env.ONLY)
  for (const [t, d, o, f] of jobs) { if (only && !only.test(t)) continue; const h = await open(d, o); console.log('##', t); await f(h).catch((e) => console.log('  !!', e.message.slice(0, 200))); await h.close() }
}
