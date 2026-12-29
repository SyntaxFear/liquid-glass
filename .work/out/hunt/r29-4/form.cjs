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
  for (const part of (process.env.PARTS ?? '').split(',')) {
    const p = await open(`form/F&part=${part}&frame=form`, { nogl: true, wait: 500, timeout: 4000 }), P = p.locator('[data-part]'), n = part
    try {
      await J[part].do(p, P); let l = await logs(p); ok(`${n}: job, and nothing is sent`, await J[part].see(p, P) && !/submit|send/.test(l), l.slice(-200))
      await p.locator('#after').fill('x'); await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 800); l = await logs(p); console.log(n, 'SENT', l.split(' ; ').filter((x) => /send|submit/.test(x)).join(' ; ').slice(0, 400))
      const text = (await P.innerText()).replace(/\s+/g, ' ').slice(0, 160); await p.evaluate(() => (window.log.length = 0)); await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 500); console.log(n, 'RESET', JSON.stringify(text), '->', JSON.stringify((await P.innerText()).replace(/\s+/g, ' ').slice(0, 160)), 'log:', (await logs(p)).slice(0, 200))
      await p.locator('#off').click(); await settle(p, 300); await J[part].do(p, P).catch((e) => console.log(n, 'OFF: refuses')); await settle(p, 300); console.log(n, 'OFF log:', (await logs(p)).slice(0, 300)); await p.locator('#off').click(); await settle(p, 300); await J[part].do(p, P); console.log(n, 'ON log:', (await logs(p)).slice(-160))
    } catch (e) { ok(`${n}: ran`, false, e.message.slice(0, 300)) }
    await p.done()
  }
}
