const only = process.env.ONLY?.split(',')
module.exports = async ({ open, ok: ok0 }) => {
  const ok = (n, v, x = '') => ok0(n, v, x)
  const T = {}
  const said = (p) => p.evaluate(() => window.said ?? []), clear = (p) => p.evaluate(() => void (window.said = []))
  const w = (p, ms) => p.waitForTimeout(ms)
  const Go = (touch) => ({ nogl: true, width: touch ? 390 : 1000, height: 840, touch })
  const hit = (p, touch) => (l) => (touch ? l.tap() : l.click())
  const swipe = async (p, x0, y0, x1, y1, ms = 200, n = 10) => { const c = await p.context().newCDPSession(p); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y: y0 }] }); for (let i = 1; i <= n; i++) { await w(p, ms / n); await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 + ((x1 - x0) * i) / n, y: y0 + ((y1 - y0) * i) / n }] }) } await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
  for (const touch of [false, true]) {
    const h = touch ? ' [finger]' : ''
    T['checkout' + h] = async () => {
      const p = await open('a/Checkout', Go(touch)), press = hit(p, touch)
      await press(p.getByRole('button', { name: 'Order', exact: true })); await w(p, 500)
      ok('empty: not sent', !(await said(p)).some((x) => x.startsWith('sent')), JSON.stringify(await said(p)))
      ok('empty: focus on street', await p.evaluate(() => document.activeElement?.closest('[data-address]')?.dataset.address) === 'line1')
      ok('empty: asks a time', await p.getByText('Choose a time.').count() === 1, await p.evaluate(() => [...document.querySelectorAll('*')].filter((e) => !e.children.length && /Choose a time/.test(e.textContent)).map((e) => e.parentElement.outerHTML.slice(0, 300)).join(' ## ')))
      const street = p.locator('[data-address=line1] input').first(); await press(street); await p.keyboard.type('market', { delay: 60 }); await w(p, 700)
      await press(p.getByRole('option', { name: /9 Market Road/ })); await w(p, 900)
      const val = (part) => p.locator(`[data-address=${part}] input`).first().inputValue()
      ok('filled', [await val('line1'), await val('city'), await val('region'), await val('postalCode')].join('|') === '9 Market Road|Boston|MA|02116', [await val('line1'), await val('city'), await val('region'), await val('postalCode')].join('|'))
      await press(p.locator('[data-address=city] input')); await p.keyboard.press('End'); await p.keyboard.type(' North', { delay: 30 }); ok('city edited', await val('city') === 'Boston North', await val('city'))
      await press(p.getByRole('gridcell', { name: /5/ }).first().getByRole('button').or(p.getByRole('gridcell', { name: /5/ }).first()).first()); await w(p, 400)
      await press(p.getByRole('option', { name: /10:00/ })); await w(p, 300)
      ok('time chosen', await p.getByRole('option', { name: /10:00/ }).getAttribute('aria-selected') === 'true')
      ok('message gone', await p.getByText('Choose a time.').count() === 0, await p.evaluate(() => document.querySelector('[role=listbox]').getAttribute('aria-invalid') + [...document.querySelectorAll('*')].filter((e) => !e.children.length && /Choose a time/.test(e.textContent)).map((e) => e.parentElement.outerHTML.slice(0, 300)).join(' ## ')))
      const ap = p.getByRole('button', { name: /^Apply/ }); await press(ap.first()); await w(p, 800); ok('coupon', await p.getByRole('button', { name: /^Applied/ }).count() === 1, JSON.stringify((await said(p)).slice(-3)))
      await press(p.getByRole('button', { name: /^Apply/ }).last()); await w(p, 300); ok('coupon refused', await p.getByText('Not valid').count() >= 1)
      await clear(p); await press(p.getByRole('button', { name: 'Order', exact: true })); await w(p, 700)
      const s = (await said(p)).find((x) => x.startsWith('sent')); console.log('   ', s); ok('sent', !!s && s.includes('"ship.city":"Boston North"') && s.includes('"slot":"2027-01-05T10:00"') && s.includes('"ship.country":"US"'), JSON.stringify(await said(p)))
      await clear(p); await press(p.getByRole('button', { name: 'Clear', exact: true }).last()); await w(p, 500); console.log('    reset', JSON.stringify(await said(p)), await val('city'))
      await p.done()
    }
    T['own' + h] = async () => {
      const p = await open('a/Own', Go(touch)), press = hit(p, touch)
      const val = (part) => p.locator(`[data-address=${part}] input`).first().inputValue()
      await press(p.locator('[data-address=line1] input').first()); await p.keyboard.type('548', { delay: 50 }); await w(p, 600); await press(p.getByRole('option', { name: /548/ })); await w(p, 400)
      ok('region by list', await val('region') === 'California', await val('region'))
      await press(p.getByRole('button', { name: 'Order', exact: true })); await w(p, 400); let s = (await said(p)).find((x) => x.startsWith('sent')); ok('sent own', s?.includes('"to.region":"CA"') && s.includes('"slot":"2027-01-05T10:00"'), s)
      await clear(p)
      await press(p.getByRole('gridcell').filter({ hasText: /^4$/ }).first()); await w(p, 400); await press(p.getByRole('option', { name: /2:00/ })); await w(p, 200); ok('slot told', (await said(p)).join() === 'slot 2027-01-04T14:00', (await said(p)).join())
      await press(p.getByRole('button', { name: 'Clear', exact: true }).last()); await w(p, 500); await clear(p); await press(p.getByRole('button', { name: 'Order', exact: true })); await w(p, 300); s = (await said(p)).find((x) => x.startsWith('sent')); ok('reset values', s?.includes('"to.city":"Austin"') && s.includes('"to.line1":""') && s.includes('T10:00'), s); ok('reset day seen', await p.getByRole('option', { name: /10:00/ }).getAttribute('aria-selected') === 'true')
      await p.done()
    }
    T['plans' + h] = async () => {
      const p = await open('a/Plans', Go(touch)), press = hit(p, touch)
      await press(p.getByRole('button', { name: 'Change plan' })); await w(p, 800); await press(p.getByText('Yearly', { exact: true })); await w(p, 700)
      ok('yearly', /12/.test(await p.locator('[role=article]').last().innerText()), (await p.locator('[role=article]').last().innerText()).replace(/\n/g, '|'))
      await press(p.getByRole('button', { name: /^Choose/ })); await w(p, 600); ok('says failed', await p.getByText('Did not work').count() >= 1); await w(p, 2500)
      await press(p.getByRole('button', { name: /Choose|Did not/ }).first()); await w(p, 1100); ok('plan', await p.locator('#plan').innerText() === 'team', (await said(p)).join(' ; ')); ok('dialog shut', await p.getByRole('dialog').count() === 0)
      await press(p.getByRole('button', { name: 'Change plan' })); await w(p, 800); ok('your plan', /Your plan/.test(await p.locator('[role=article]').last().innerText())); await p.done()
    }
    T['turn' + h] = async () => {
      const p = await open('a/Turn', Go(touch)); const press = hit(p, touch), out = async () => +(await p.locator('output').innerText()); await w(p, 600)
      const b = await p.getByRole('slider').boundingBox(), y = b.y + b.height / 2, drag = async (dx) => { const x = b.x + b.width / 2 - dx / 2; if (touch) return swipe(p, x, y, x + dx, y, 600, 12); await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= 12; i++) { await p.mouse.move(x + (dx * i) / 12, y); await w(p, 40) } await w(p, 150); await p.mouse.up() }
      await press(p.getByRole('button', { name: 'To 90' })); await w(p, 500); ok('to 90', await out() === 90); await clear(p)
      await drag(60); await w(p, 1500); const v = (await said(p)).filter((x) => x[0] === 'v').map((x) => +x.slice(2)); ok('drags on from 90', v[0] > 85 && v[0] < 115, v.join()); ok('committed what is seen', (await said(p)).filter((x) => x.startsWith('commit')).join() === `commit ${await out()}`, (await said(p)).slice(-2).join())
      await press(p.getByRole('button', { name: 'To 180' })); await w(p, 400); await p.getByRole('slider').focus(); await clear(p); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await w(p, 300); ok('keys from 180', await out() === 200, (await said(p)).join())
      await press(p.getByRole('button', { name: 'Turn by itself' })); await w(p, 900); const mid = await out(); ok('plays on from 200', mid > 200 && mid < 320, mid); await press(p.getByRole('button', { name: 'To 90' })); await w(p, 600); ok('a press stops it there', await out() === 90, await out()); ok('it stands', await p.getByRole('button', { name: 'Turn by itself' }).count() === 1)
      await p.done()
    }
    T['sums' + h] = async () => {
      const p = await open('a/Sums', Go(touch)), press = hit(p, touch), c = p.getByRole('group', { name: 'Calculator' }).first(), key = (n) => press(c.getByRole('button', { name: n, exact: true })), out = () => p.locator('output').innerText()
      for (const k of ['Clear', 'All clear']) await c.getByRole('button', { name: k, exact: true }).count() && await key(k)
      await clear(p); for (const k of ['1', '2', 'Decimal point', '5', 'Times', '4', 'Plus', '1', 'Equals']) await key(k); await w(p, 200)
      ok('12.5*4+1', await out() === '51', await out() + ' ' + (await said(p)).join(' ; ')); ok('result told', (await said(p)).filter((x) => x.startsWith('result')).join() === 'result 51 12.5 × 4 + 1', (await said(p)).at(-1))
      await key('Equals'); await w(p, 200); ok('= again', await out() === '52', await out()); await key('Percent'); await w(p, 100); ok('%', await out() === '0.52', await out())
      if (!touch) { await c.getByRole('button', { name: '7', exact: true }).focus(); await p.keyboard.type('9/0'); await p.keyboard.press('Enter'); await w(p, 100); ok('9/0', /Not possible/.test(await c.innerText()) && await out() === 'null', await out()); await p.keyboard.type('8*3'); await p.keyboard.press('Enter'); await w(p, 100); ok('goes on', await out() === '24', await out()); await p.keyboard.press('Backspace'); await p.keyboard.type('x2='); await w(p, 100); console.log('    ', await out(), (await said(p)).slice(-4).join(' ; ')) }
      const d = p.getByRole('group', { name: 'Calculator' }).last(); for (const k of ['1', 'Decimal point', '5', 'Plus', '1', 'Equals']) await press(d.getByRole('button', { name: k, exact: true })); await w(p, 100); ok('de', (await said(p)).at(-1) === 'own 2.5 1,5 + 1', (await said(p)).at(-1))
      await p.done()
    }
    T['lock' + h] = async () => {
      const p = await open('a/Lock', Go(touch)), press = hit(p, touch); await press(p.getByRole('button', { name: 'Lock' })); await w(p, 700)
      const s = p.getByRole('slider'), slide = async () => { const b = await s.boundingBox(), t = await p.locator('[data-glass-slide=bed]').first().boundingBox().catch(() => null) ?? b, y = b.y + b.height / 2, x = b.x + 24, to = t.x + t.width - 10; if (touch) return swipe(p, x, y, to, y, 400); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move((x + to) / 2, y, { steps: 6 }); await p.mouse.move(to, y, { steps: 6 }); await p.mouse.up() }
      if (process.env.KEYS || !touch) { await p.keyboard.press('Escape'); await w(p, 200); ok('Escape does not open', await p.getByText('One message').count() === 1) }
      await slide(); await w(p, 1100); ok('asks', await p.getByText('Enter your code').count() >= 1); await p.keyboard.type('1111', { delay: 40 }); await w(p, 600); ok('wrong', await p.getByText('Not right. Try again.').count() === 1); await p.keyboard.type('2468', { delay: 40 }); await w(p, 900)
      ok('open', (await said(p)).join() === 'code 1111,code 2468,locked false' && await p.locator('[data-glass-lock]').count() === 0, (await said(p)).join()); ok('focus back', await p.evaluate(() => document.activeElement?.textContent) === 'Lock', await p.evaluate(() => document.activeElement?.outerHTML.slice(0, 80)))
      await press(p.getByRole('button', { name: 'Lock' })); await w(p, 700); ok('locks again at the slide', await p.getByRole('slider').count() === 1); await p.done()
    }
    T['party' + h] = async () => {
      const p = await open('a/Party', Go(touch)), press = hit(p, touch), n = () => p.locator('[data-glass-confetti]').count(); await press(p.getByRole('button', { name: 'Toggle' })); await w(p, 250); ok('in the air', await n() === 1); await press(p.getByRole('button', { name: 'Toggle' })); await w(p, 3800); ok('gone', await n() === 0 && (await said(p)).join() === 'end', (await said(p)).join())
      await press(p.getByRole('button', { name: 'Open' })); await w(p, 600); await press(p.getByRole('button', { name: 'Throw' })); await w(p, 200); ok('over the dialog', await p.evaluate(() => document.querySelector('[data-glass-confetti]')?.matches(':popover-open'))); await w(p, 3700); ok('thrown', (await said(p)).at(-1) === 'thrown'); ok('dialog still there', await p.getByRole('dialog').count() === 1); await p.done()
    }
    T['board' + h] = async () => {
      const p = await open('a/Board', Go(touch)), press = hit(p, touch); await press(p.getByRole('button', { name: 'Ana' })); await press(p.getByRole('button', { name: /Eli/ })); ok('opens', (await said(p)).join() === 'open Ana,open Eli', (await said(p)).join())
      const names = () => p.evaluate(() => [...document.querySelectorAll('[data-glass-leader]')].map((e) => e.dataset.glassLeader).join()); ok('order', await names() === 'Ana,Ben,Cem,Dora,Eli,Gus', await names()); await p.getByRole('button', { name: 'Gus', exact: false }).last().focus().catch(() => {}); await press(p.getByRole('button', { name: 'Gus scores' })); await press(p.getByRole('button', { name: 'Gus scores' })); await w(p, 1200); ok('Gus first', await names() === 'Gus,Ana,Ben,Cem,Dora', await names()); await press(p.locator('[data-glass-leader=Gus] button')); ok('open Gus', (await said(p)).at(-1) === 'open Gus'); await p.done()
    }
    T['disk' + h] = async () => {
      const p = await open('a/Disk', Go(touch)), press = hit(p, touch), m = () => p.getByRole('meter').evaluate((e) => [e.getAttribute('aria-valuenow'), e.getAttribute('aria-valuetext')].join('|')), leg = () => p.locator('ul').first().innerText().then((x) => x.replace(/\n/g, ' ')); ok('75', await m() === '75000000000|75 GB of 100 GB', await m()); await press(p.getByRole('button', { name: 'Delete Videos' })); await w(p, 1500); ok('45', /^45000000000/.test(await m()), await m()); ok('legend', await leg() === 'Photos 40 GB Apps 5 GB Free 55 GB', await leg()); await press(p.getByRole('button', { name: 'Add' })); await press(p.getByRole('button', { name: 'Add' })); await w(p, 1500); console.log('    ', await m(), await leg()); await p.done()
    }
    T['charts' + h] = async () => {
      const p = await open('a/Charts', Go(touch)), press = hit(p, touch), f = p.getByRole('slider', { name: 'Funnel' }), b = await f.boundingBox(), out = () => p.locator('output').innerText()
      const go = (x, y) => (touch ? p.touchscreen.tap(x, y) : p.mouse.move(x, y)); await go(b.x + b.width / 2, b.y + b.height / 2); await w(p, 300); ok('reads', await out() === 'Asked', await out()); ok('pane', await p.getByText('Of the first').count() >= 1); await go(b.x + b.width / 2, b.y + b.height - 10); await w(p, 300); ok('Paid', await out() === 'Paid'); await go(5, 5); await w(p, 400); ok('away', await out() === 'none', await out()); ok('told each once', (await said(p)).join() === 'at 1,at 2,at null', (await said(p)).join())
      const o = await p.getByRole('slider', { name: 'Other' }).boundingBox(); await go(b.x + b.width / 2, b.y + 20); await go(o.x + o.width / 2, o.y + 20); await w(p, 300); ok('one at a time', await out() === 'none' && (await said(p)).at(-1) === 'other 0', (await said(p)).join())
      if (!touch) { await go(5, 5); await clear(p); await f.focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('End'); await w(p, 200); console.log('    keys', (await said(p)).join()); ok('End', await out() === 'Paid'); await p.keyboard.press('Escape'); await w(p, 100); ok('Escape', await out() === 'none') }
      const flow = p.getByText('Middle', { exact: true }).first(), fb = await flow.boundingBox(); await clear(p); await go(fb.x + fb.width / 2, fb.y + fb.height / 2); await w(p, 500); ok('flow says', await p.getByText('Second').count() >= 1); await go(5, 5); await w(p, 500); console.log('    flow', (await said(p)).join()); ok('flow away', (await said(p)).at(-1) === 'flow null', (await said(p)).at(-1)); await p.done()
    }
    T['now' + h] = async () => {
      const p = await open('a/Now', Go(touch)), press = hit(p, touch); await press(p.getByRole('button', { name: /Pasta timer/ })); await w(p, 800); ok('opens', await p.getByRole('dialog').count() === 1); await press(p.getByRole('textbox', { name: 'Name' })); await p.keyboard.type('Rigatoni', { delay: 20 }); ok('typed', await p.getByRole('textbox').inputValue() === 'Rigatoni'); await p.keyboard.press('Escape'); await w(p, 800); ok('shut', await p.getByRole('dialog').count() === 0 && (await said(p)).join() === 'open timer,open null', (await said(p)).join())
      await press(p.getByRole('button', { name: /Now playing/ })); await w(p, 800); await press(p.getByRole('button', { name: 'Stop song' })); await w(p, 1300); ok('song gone', await p.getByRole('button', { name: /Now playing/ }).count() === 0 && await p.getByRole('dialog').count() === 0, (await said(p)).join()); await press(p.getByRole('button', { name: /Pasta timer/ })); await w(p, 800); await press(p.getByRole('button', { name: 'Stop it' })); await w(p, 1300); ok('none', await p.getByRole('group', { name: 'Live activities' }).getByRole('button').count() === 0); await press(p.getByRole('button', { name: 'Both' })); await w(p, 1300); ok('both back', await p.getByRole('group', { name: 'Live activities' }).getByRole('button').count() === 2); await p.done()
    }
    T['end' + h] = async () => {
      const p = await open('a/End', Go(touch)), press = hit(p, touch); if (touch) { ok('folded', !(await p.getByRole('link', { name: 'Trips One' }).isVisible())); await press(p.getByRole('button', { name: 'Trips' })); await w(p, 600); ok('one open', await p.getByRole('link', { name: 'Trips Two' }).isVisible() && !(await p.getByRole('link', { name: 'Company One' }).isVisible())) }
      await press(p.getByRole('link', { name: 'Trips Two' })); ok('goes', (await p.evaluate(() => location.hash)) === '#Trips-Two'); if (touch) { await press(p.getByRole('button', { name: 'Trips' })); await w(p, 600); ok('shut again', !(await p.getByRole('link', { name: 'Trips One' }).isVisible())); await p.setViewportSize({ width: 1000, height: 700 }); await w(p, 400); ok('wide: all there', await p.getByRole('link', { name: 'Company One' }).isVisible() && await p.getByRole('link', { name: 'Trips One' }).isVisible()) } await p.done()
    }
    T['fetched' + h] = async () => {
      const p = await open('a/Fetched', { ...Go(touch), wait: 1500 }); const b = await p.getByRole('slider').boundingBox(), y = b.y + b.height / 2, x = b.x + 100
      if (touch) await swipe(p, x, y, x + 40, y, 500); else { await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= 8; i++) { await p.mouse.move(x + 5 * i, y); await w(p, 40) } await w(p, 150); await p.mouse.up() }
      await w(p, 900); const v = (await said(p)).filter((s) => s[0] === 'v').map((s) => +s.slice(2)); ok('fetched: drags on from 90', v[0] > 80 && v[0] < 115, v.join()); await p.done()
    }
  }
  for (const [name, fn] of Object.entries(T)) { if (only && !only.some((o) => name.startsWith(o))) continue; console.log('—', name); try { await fn(); } catch (e) { ok(name + ' ran', false, e.message.slice(0, 400)) } }
}
