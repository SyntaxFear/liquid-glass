const J = JSON.stringify
const foc = (p) => p.evaluate(() => { const a = document.activeElement; const r = a.getBoundingClientRect(); return a === document.body ? 'BODY' : `${a.tagName} ${(a.getAttribute('aria-label') || a.innerText || a.value || '').slice(0, 30).replace(/\n/g, ' ')}${a.checkVisibility({ visibilityProperty: true }) && r.height ? '' : ' UNSEEN'}` })
const log = (p) => p.evaluate(() => { const l = window.log; window.log = []; return l })
const B = (p, n) => p.getByRole('button', { name: n, exact: true }).first()
const O = (process.env.ONLY ?? 'onb,hold,result,ticket').split(',')
const holdIt = async (p, l, ms = 700) => { const b = await l.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await p.waitForTimeout(ms); await p.mouse.up() }
module.exports = async ({ open, ok, settle }) => {
  const run = async (n, fn, o = {}) => { const p = await open('one/' + n, { nogl: true, timeout: 5000, wait: 500, ...o }); try { await fn(p) } catch (e) { ok(n + ' ran', false, e.message.slice(0, 300)) } await p.done() }
  if (O.includes('onb')) {
    for (const s of (process.env.S ?? 'Menu,Drop,Pick,Day,Alert,Hold,Sync,Own').split(',')) for (const keys of [false, true]) await run(s, async (p) => {
      const at = `onb ${s} ${keys ? 'keys' : 'mouse'}: `, go = async (l) => { if (keys) { await l.focus(); await p.keyboard.press('Enter') } else await l.click() }
      if (s === 'Hold') { if (keys) { await B(p, 'Invite').focus(); await p.keyboard.down('Enter'); await settle(p, 700); await p.keyboard.up('Enter') } else await holdIt(p, B(p, 'Invite')) }
      else if (s === 'Day') { await go(p.locator('[data-onboarding-more] button').first()); await settle(p, 900); await go(p.locator('[role=grid] button:not([disabled]), [role=gridcell]:not([aria-disabled=true])').filter({ visible: true }).nth(12)) }
      else {
        await go(s === 'Pick' ? p.getByRole('combobox').first() : B(p, 'Invite')); if (s !== 'Sync') await settle(p, 900)
        if (s === 'Menu' || s === 'Drop') { if (keys) await p.keyboard.press('Enter'); else await p.getByRole('menuitem').first().click() }
        if (s === 'Pick') { if (keys) { await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter') } else await p.getByRole('option').first().click() }
        if (s === 'Alert' || s === 'Own') await go(B(p, 'Send'))
      }
      await settle(p, 1100)
      if (s === 'Alert') { ok(at + 'the alert is still there', await B(p, 'Close it').isVisible(), await foc(p)); if (await B(p, 'Close it').isVisible().catch(() => 0)) await go(B(p, 'Close it')); await settle(p, 900) }
      const l = await log(p), f = await foc(p)
      ok(at + 'told once, next step open, focus on it', l.length === 1 && /Plan a trip/.test(f) && (await B(p, 'New trip').isVisible()), J(l) + ' ' + f)
      await B(p, 'after').click(); ok(at + 'page free', J(await log(p)) === '[["after"]]', '')
    })
    await run('Away', async (p) => { await B(p, 'First steps').click(); await settle(p, 800); await B(p, 'Invite').hover(); await settle(p, 900); await p.getByRole('checkbox').nth(1).click(); await settle(p, 900); ok('onb Away: told once, shut, focus back', J(await log(p)) === '[["value",2]]' && /First/.test(await foc(p)) && !(await p.getByRole('dialog').count()), await foc(p)); await B(p, 'First steps').click(); await settle(p, 800); console.log('  again', await p.getByRole('dialog').innerText()) })
    await run('Dismiss', async (p) => { await B(p, 'Dismiss').click(); console.log('  dismissed focus', await foc(p)); ok('onb dismiss', await p.getByText('gone').isVisible()) })
  }
  if (O.includes('hold')) {
    for (const keys of [false, true]) await run('HoldForm', async (p) => {
      const at = `hold ${keys ? 'keys' : 'mouse'}: `, h = async (n) => { if (keys) { await B(p, n).focus(); await p.keyboard.down('Enter'); await settle(p, 800); await p.keyboard.up('Enter') } else await holdIt(p, B(p, n)) }
      await h('Submit it'); await settle(p, 100); let l = await log(p); ok(at + 'confirmed once, sent once', l.length === 2 && l[1][1] === 'Ana', J(l)); await settle(p, 900); ok(at + 'ready again', await p.locator('[data-state=idle]').count() === 2); await h('Submit it'); await settle(p, 200); l = await log(p); ok(at + 'a second time', l.length === 2, J(l))
      await h('Take away'); await settle(p, 200); ok(at + 'taken away', J(await log(p)) === '[["gone"]]' && !(await B(p, 'Take away').count()))
      await B(p, 'More').click(); await settle(p, 700); await B(p, 'Erase').click(); await settle(p, 800); await h('Hold it'); await settle(p, 200); l = await log(p); ok(at + 'in a dialog in a popover', J(l) === '[["erase"]]' && await p.getByText('times 1').isVisible(), J(l)); await settle(p, 700)
      await p.getByRole('combobox').first().click(); await settle(p, 700); await p.keyboard.press('Escape'); await settle(p, 500); ok(at + 'Escape: the list alone', await p.getByText('times 1').isVisible() && !(await p.getByRole('option').count()), await foc(p)); await p.keyboard.press('Escape'); await settle(p, 700); ok(at + 'then the dialog', !(await p.getByText('times 1').isVisible().catch(() => 0)) && await B(p, 'Erase').isVisible(), await foc(p)); ok(at + 'focus on Erase', /Erase/.test(await foc(p)), await foc(p)); await p.keyboard.press('Escape'); await settle(p, 700); ok(at + 'then the popover', /More/.test(await foc(p)), await foc(p))
    })
    await run('HoldTip', async (p) => { const b = B(p, 'Hold to lock'); await b.hover(); await settle(p, 900); ok('tooltip', await p.getByRole('tooltip').isVisible().catch(() => false)); await holdIt(p, b); await settle(p, 200); ok('tip told', J(await log(p)) === '[["tip"]]'); await p.keyboard.press('Escape') })
  }
  if (O.includes('result')) {
    for (const keys of [false, true]) await run('Result', async (p) => {
      const at = `result ${keys ? 'keys' : 'mouse'}: `, go = async (l) => { if (keys) { await l.focus(); await p.keyboard.press('Enter') } else await l.click() }
      await go(B(p, 'Pay')); await settle(p, 800); await go(B(p, 'Pay now')); const l = await log(p); console.log('  ', J(l)); await settle(p, 1100); console.log('  after error', await foc(p)); await go(B(p, 'Try again')); await settle(p, 700); if (keys) await p.keyboard.press('Enter'); else await p.getByRole('menuitem').click(); await settle(p, 400); console.log('  pending', await foc(p)); await settle(p, 1000); const f = await foc(p); ok(at + 'done, focus in the dialog', await p.getByRole('heading', { name: 'Paid' }).isVisible() && f !== 'BODY' && !/UNSEEN/.test(f), f); await p.keyboard.press('Escape'); await settle(p, 700); ok(at + 'shut, back', /Pay/.test(await foc(p)), await foc(p))
    })
    await run('ResultAlone', async (p) => { await B(p, 'Change card').click(); await settle(p, 700); await B(p, 'Pay').click(); await settle(p, 500); const a = await foc(p); await settle(p, 1200); const b = await foc(p); ok('result, its button gone while its dialog shuts: focus kept', !/BODY|UNSEEN/.test(a + b), a + ' / ' + b); const free = await p.evaluate(() => [document.documentElement.style.overflow, document.querySelectorAll('[inert]').length, document.querySelectorAll('[role=dialog]').length]); ok('page free', !free[0] && !free[1] && !free[2], J(free)) })
  }
  if (O.includes('ticket')) await run('Tickets', async (p) => { await B(p, 'More').click(); await settle(p, 600); await p.getByRole('menuitem').click(); await settle(p, 700); ok('ticket: given back, focus back', /More/.test(await foc(p)) && await p.getByText('Cancelled').first().isVisible(), await foc(p)); await B(p, 'Rename').click(); await settle(p, 700); await p.getByRole('combobox').click(); await settle(p, 600); await p.keyboard.press('Escape'); await settle(p, 500); ok('ticket: list alone', await p.getByRole('dialog', { name: 'Who' }).isVisible()); await p.keyboard.press('Escape'); await settle(p, 700); ok('ticket: back', /Rename/.test(await foc(p)), await foc(p)); await B(p, 'C 12').hover(); await settle(p, 900); ok('ticket: tooltip', await p.getByRole('tooltip').isVisible().catch(() => false)) })
}
