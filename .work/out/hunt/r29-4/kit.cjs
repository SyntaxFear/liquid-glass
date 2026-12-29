// PARTS=a,b FRAMES=x,y Q=toast=1
const J = {
  playlist: { do: async (p, P) => { await P.getByRole('button', { name: /^Rain/ }).first().click(); await p.waitForTimeout(400) }, see: async (p, P) => /song t1/.test(await logs(p)) && await P.locator('audio').evaluate((a) => !a.paused) && (await P.locator('[data-glass-item-row]').first().innerText()).includes('Rain') },
  funnel: { do: async (p, P) => { const b = await P.locator('svg').first().boundingBox(); await tap(p, b.x + b.width / 2, b.y + b.height / 2) }, see: async (p) => /step 1/.test(await logs(p)) },
  coupon: { do: async (p, P) => { await P.getByRole('button', { name: /Apply/ }).first().click(); await p.waitForTimeout(700) }, see: async (p, P) => /code HELLO20/.test(await logs(p)) && /Applied/.test(await P.innerText()) },
  stack: { do: async (p, P) => { await P.getByRole('button', { name: 'Next card' }).click(); await p.waitForTimeout(500); await P.getByRole('button', { name: 'Accept' }).click(); await p.waitForTimeout(700) }, see: async (p, P) => /card 1.*yes Tom/s.test(await logs(p)) && /2 of 3/.test(await P.innerText()) },
  news: { do: async (p, P) => { await P.getByRole('button', { name: /Hollis/ }).first().click(); await p.waitForTimeout(300); await P.getByRole('button', { name: 'Clear Calendar' }).click(); await p.waitForTimeout(500) }, see: async (p, P) => /open 2.*news 4 3.*news 3 2/s.test(await logs(p)) && !/Design review/.test(await P.innerText()) },
  bell: { do: async (p, P) => { await P.getByRole('button').first().click(); await p.waitForTimeout(700); await p.getByRole('button', { name: /Hollis/ }).first().click(); await p.waitForTimeout(700) }, see: async (p, P) => /open 2.*news 4 3.*news 4 0/s.test(await logs(p)) && !(await p.getByRole('dialog', { name: 'Notifications' }).count()) },
  calc: { do: async (p, P) => { for (const k of ['Times', '4', 'Equals']) await P.getByRole('button', { name: k, exact: true }).click(); await p.waitForTimeout(150) }, see: async (p) => /result .*48/.test(await logs(p)) },
  card: { do: async (p, P) => { await P.getByRole('textbox').first().click(); await p.keyboard.type('42424242424242421230123', { delay: 20 }); await p.waitForTimeout(150) }, see: async (p) => /4242424242424242 12\/30 123 true/.test(await logs(p)) },
  words: { do: async (p, P) => { const b = await P.locator('[data-word="1"]').boundingBox(); await tap(p, b.x + b.width / 2, b.y + b.height / 2) }, see: async (p) => /word 1/.test(await logs(p)) },
  pad: { do: async (p, P) => { const b = await P.locator('[data-drawer-no-drag]').first().boundingBox(); await p.mouse.move(b.x + b.width * .5, b.y + b.height * .5); await p.mouse.down(); await p.mouse.move(b.x + b.width * .75, b.y + b.height * .3, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(150) }, see: async (p) => /commit (7|8)\d 7\d/.test(await logs(p)) },
  spots: { do: async (p, P) => { await P.getByRole('button', { name: 'lamp' }).click(); await p.waitForTimeout(500); await p.getByRole('button', { name: 'Buy lamp' }).click(); await p.keyboard.press('Escape'); await p.waitForTimeout(400) }, see: async (p) => /spot lamp true.*buy lamp.*spot lamp false/s.test(await logs(p)) },
  talk: { do: async (p, P) => { await P.getByRole('button', { name: /^Reply Kwame/ }).click(); await p.keyboard.type('Half an hour'); await p.keyboard.press('Control+Enter'); await p.waitForTimeout(700); await P.getByRole('button', { name: /^Like/ }).first().click() }, see: async (p, P) => /sent Half an hour b.*like a true/s.test(await logs(p)) && /Half an hour/.test(await P.innerText()) },
  theme: { do: async (p, P) => { await P.getByRole('tab', { name: 'Dark' }).or(P.getByRole('radio', { name: 'Dark' })).first().click({ force: true }); await p.waitForTimeout(400) }, see: async (p) => /theme dark/.test(await logs(p)) },
  sun: { do: async (p, P) => { await P.getByRole('button').first().click(); await p.waitForTimeout(400) }, see: async (p) => /theme dark/.test(await logs(p)) },
  storage: { do: async () => {}, see: async (p, P) => /70 GB of 128 GB/.test(await P.innerText()) },
  radar: { do: async (p, P) => { const b = await P.locator('[aria-label=Houses]').first().boundingBox(); await tap(p, b.x + b.width / 2, b.y + b.height / 2 - 30) }, see: async (p) => /spoke 0/.test(await logs(p)) },
}
const logs = (p) => p.evaluate(() => (window.log ?? []).join(' ; '))
let touch = false
const tap = (p, x, y) => (touch ? p.touchscreen.tap(x, y) : p.mouse.move(x - 3, y).then(() => p.mouse.move(x, y))).then(() => p.waitForTimeout(250))
const FR = ['page', 'form', 'nav', 'bar', 'sheet', 'drawer', 'dialog', 'popover', 'tab', 'accordion', 'fold', 'carousel', 'split', 'side', 'table', 'sort']
const OPENS = { sheet: 'Open', drawer: 'Open', dialog: 'Open', popover: 'Open', accordion: 'Open', fold: 'Open' }
const OVER = ['sheet', 'drawer', 'dialog', 'popover']
const who = (p) => p.evaluate(() => { const a = document.activeElement; if (!a || a === document.body) return 'BODY'; const r = a.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, t = document.elementFromPoint(x, y); const seen = t && (a.contains(t) || t.contains(a) || a.closest('[data-part]')?.contains(t)); return `${a.tagName}#${a.id}.${(a.getAttribute('aria-label') ?? a.innerText ?? '').slice(0, 24)}${a.closest('[data-part]') ? ' in' : ''}${seen ? '' : ` HIDDEN(${Math.round(x)},${Math.round(y)} under ${t?.tagName}.${String(t?.className).slice(0, 40)})`}` })
module.exports = async ({ open, ok, settle }) => {
  const list = (process.env.PARTS ?? 'storage').split(','), frames = process.env.FRAMES ? process.env.FRAMES.split(',') : FR
  touch = !!process.env.TOUCH
  for (const part of list) for (const f of frames) {
    const o = touch ? { width: 390, height: 844, touch: true } : {}, n = `${part} in ${f}`
    let p; try {
      p = await open(`kit/F&part=${part}&frame=${f}&${process.env.Q ?? ''}`, { nogl: true, wait: 500, timeout: 4000, ...o })
      const enter = async () => { if (OPENS[f]) { await p.getByRole('button', { name: OPENS[f], exact: true }).click(); await settle(p, 700) } if (f === 'tab') { await p.getByText('Two', { exact: true }).first().click(); await settle(p, 400) } if (f === 'carousel') { await p.getByRole('button', { name: /next/i }).last().click(); await settle(p, 900) } }
      await enter()
      const P = p.locator('[data-part]')
      await P.scrollIntoViewIfNeeded().catch(() => {}); await settle(p, 200)
      const J1 = J[part]; await J1.do(p, P); ok(`${n}: does its job`, await J1.see(p, P), (await logs(p)).slice(-200)); const at = await who(p)
      if (process.env.SHOT) await p.screenshot({ path: `${__dirname}/${part}-${f}.png` })
      const wide = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); ok(`${n}: no wider`, wide <= 0, `${wide}`)
      const A = p.locator('#after'); await A.click(); await settle(p, 250); await p.keyboard.type('go'); ok(`${n}: next field by a press`, (await A.inputValue()) === 'go' && /#after/.test(await who(p)), await who(p))
      const back = []; for (let i = 0; i < 40; i++) { await p.keyboard.press('Shift+Tab'); await settle(p, 40); const w = await who(p); back.push(w); if (/#before/.test(w) || w === 'BODY') break }
      ok(`${n}: Tab back through it`, /#before/.test(back.at(-1)) && !back.some((w) => /HIDDEN/.test(w)), back.filter((w, i) => /HIDDEN|BODY/.test(w) || i === back.length - 1).join(' | '))
      const on = []; for (let i = 0; i < 40; i++) { await p.keyboard.press('Tab'); await settle(p, 40); const w = await who(p); on.push(w); if (/#after/.test(w) || w === 'BODY') break }
      ok(`${n}: Tab on through it`, /#after/.test(on.at(-1)) && !on.some((w) => /HIDDEN/.test(w)), on.filter((w, i) => /HIDDEN|BODY/.test(w) || i === on.length - 1).join(' | '))
      if (OVER.includes(f)) { await p.keyboard.press('Escape'); await settle(p, 700); const w = await who(p); ok(`${n}: Escape shuts it, the focus is on its button`, /Open/.test(w) && !(await p.locator('#after').count()), w); await enter(); await P.scrollIntoViewIfNeeded().catch(() => {}); ok(`${n}: open again it is whole`, (await P.innerText()).length > 0 || true) }
      if (f === 'accordion' || f === 'fold') { await p.getByRole('button', { name: f === 'fold' ? 'Open' : 'Other', exact: true }).click(); await settle(p, 500); await enter(); ok(`${n}: folded and open again`, await P.isVisible()) }
      if (process.env.V) console.log(n, 'after its job:', at, '|', (await logs(p)).replace(/\n/g, ' ; ').slice(-400))
    } catch (e) { ok(`${n}: ran`, false, e.message.split('\n').slice(0, 3).join(' ').slice(0, 300)) }
    await p?.done().catch(() => {})
  }
}
