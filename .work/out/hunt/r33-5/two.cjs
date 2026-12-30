// Two of a kind: ids, references, who hears what, which is open
module.exports = async ({ open, ok, settle }) => {
  const p = await open('rig/Rig', { nogl: true, width: 1000, height: 1100 }); const A = '[data-one="0"] ', B = '[data-one="1"] '
  const c = async (t) => p.locator(t).first().click({ timeout: 4000 })
  const drag = async (sel, x1) => { const a = await p.locator(A + sel).first().boundingBox(), b = await p.locator(B + sel).first().boundingBox(); await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down(); await p.mouse.move(b.x + b.width / 2 + 10, b.y + b.height / 2, { steps: 6 }); await p.mouse.up() }
  const T = {
    'story-held': async () => { await c(A + 'nav button >> nth=1'); await settle(p, 500); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Escape'); await settle(p, 500); return ['focus back ' + await p.evaluate(() => !!document.activeElement.closest('[data-one="0"]'))] },
    'xy-pad': async () => { await drag('[data-drawer-no-drag]'); await c(A + '[data-drawer-no-drag]'); await p.keyboard.press('ArrowUp') },
    'booking-slots': async () => { await c(A + '[role=option]:not([disabled]) >> nth=1'); await p.keyboard.press('ArrowDown'); return [await p.evaluate(() => [...document.querySelectorAll('[aria-selected=true][role=option]')].map((x) => x.closest('[data-one]').dataset.one).join())] },
    'gradient-picker': async () => { await c(A + 'button'); await settle(p, 700); const one = await p.locator('[role=dialog]').count(); await c(B + 'button'); await settle(p, 900); const two = await p.locator('[role=dialog]').count(); await p.keyboard.press('Escape'); await settle(p, 500); return [one, two, await p.locator('[role=dialog]').count()] },
    'gradient-panel': async () => { await drag('button[role=slider]'); await c(A + 'button[aria-label="Add a color"]') },
    'time-zone-picker': async () => { await c(A + 'input'); await p.keyboard.type('lisbon'); await settle(p, 400); await p.keyboard.press('Enter'); await settle(p, 400); await c(B + 'input'); await settle(p, 400); const n = await p.locator('[role=listbox]').count(); await c(A + 'input'); await settle(p, 500); const m = await p.locator('[role=listbox]').count(); await p.keyboard.press('Escape'); return [n, m] },
    'country-picker': async () => { await c(A + 'input'); await p.keyboard.type('france'); await settle(p, 400); await p.keyboard.press('Enter'); await settle(p, 400); await c(B + 'input'); await settle(p, 400); const n = await p.locator('[role=listbox]').count(); await p.keyboard.press('Escape'); return [n] },
    'card-input': async () => { await c(A + 'input'); await p.keyboard.type('4242424242424242 1230 123'); await p.keyboard.press('Tab'); return [await p.evaluate(() => document.activeElement.closest('[data-one]')?.dataset.one)] },
    'radar-chart': async () => { const b = await p.locator(A + '[data-carousel-no-drag]').first().boundingBox(); await p.mouse.move(b.x + b.width / 2 + 10, b.y + b.height / 2 - 30, { steps: 3 }); await settle(p, 200) },
    'workspace-switcher': async () => { await c(A + 'button'); await settle(p, 500); await c('[role=menuitemradio]:has-text("Beta")'); await settle(p, 500); await c(B + 'button'); await settle(p, 500); const s = await p.locator('[role=menuitemradio][aria-checked=true]').allInnerTexts(); await p.keyboard.press('Escape'); await settle(p, 400); return s },
    calculator: async () => { await c(A + 'button:has-text("7")'); await p.keyboard.type('+8='); await c(B + 'button:has-text("5")'); await p.keyboard.type('*2='); },
    'number-keypad': async () => { await c(A + 'button:has-text("7")'); await p.keyboard.type('12'); await c(B + 'button:has-text("5")'); await p.keyboard.type('6') },
    'product-card': async () => { await c(A + 'button:has-text("Add")') },
    cascader: async () => { await c(A + 'button, ' + A + '[role=combobox]'); await settle(p, 500); await c('[role=option]:has-text("Asia")'); await settle(p, 500); await c('[role=option]:has-text("Japan")'); await settle(p, 500); await c(B + 'button, ' + B + '[role=combobox]'); await settle(p, 500); const n = await p.locator('[role=option]').count(); await p.keyboard.press('Escape'); return [n] },
    'pricing-table': async () => { await p.locator(A).getByText('Yearly', { exact: true }).first().click(); await settle(p, 300); await c(A + 'button:has-text("Choose") >> nth=1'); return [await p.locator(A + 'li').nth(1).innerText(), await p.locator(B + 'li').nth(3).innerText().catch(() => '')] },
    'wheel-two': async () => { await settle(p, 1800); await p.locator(A + '[role=listbox]').first().focus(); await p.keyboard.type('12'); await p.keyboard.press('ArrowDown'); await settle(p, 500) },
  }
  for (const [n, f] of Object.entries(T)) { if (process.env.ONLY && !process.env.ONLY.split(',').includes(n)) continue
    await p.evaluate(([name, tk]) => { rig({ on: true, name: '', n: 2, p: {} }); rig({ name, tick: +tk }); calls.length = 0; scrollTo(0, 0) }, [n, process.env.TICK ?? 0]); await settle(p, 500)
    let r; try { r = await f() } catch (e) { r = 'ERR ' + e.message.slice(0, 150) } await settle(p, 500)
    const s = await p.evaluate(() => { const ids = [...document.querySelectorAll('[id]')].map((x) => x.id), dup = [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))]; const bad = []; for (const a of ['aria-labelledby', 'aria-describedby', 'aria-controls', 'for']) for (const el of document.querySelectorAll(`[${a}]`)) for (const i of el.getAttribute(a).split(/\s+/)) if (i && !document.getElementById(i) && !(a === 'aria-controls')) bad.push(a + '=' + i + ' on ' + el.tagName); const radio = {}; for (const x of document.querySelectorAll('input[type=radio]')) if (x.name) (radio[x.name] ??= new Set()).add(x.closest('[data-one]')?.dataset.one); return { dup, bad, radio: Object.entries(radio).filter(([, v]) => v.size > 1).map(([k]) => k), who: calls.join(' | ') } })
    ok(n + ' two', !s.dup.length && !s.bad.length && !s.radio.length && !String(r).startsWith('ERR'), JSON.stringify(r ?? '') + ' ' + JSON.stringify(s))
    await p.keyboard.press('Escape'); await settle(p, 300)
  }
  await p.done()
}
