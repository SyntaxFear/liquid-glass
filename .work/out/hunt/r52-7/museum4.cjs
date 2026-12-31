const D = '/home/user/liquid-glass/.work/out/hunt/r52-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  { const p = await open('museum/App', { nogl: true, width: 1280, height: 800 }); const { pic, step, b, foc } = require(D + '/lib.cjs')(x, p, 'musw')
    await b('Accept all').click(); await step('visit', () => p.getByRole('tab', { name: 'Visit' }).click(), 900)
    const L = p.getByRole('list', { name: 'Sister houses' }), rows = async () => console.log((await L.locator('li').allInnerTexts()).map((t) => t.split('\n')[0]).join(', '))
    console.log(await L.getByRole('button').evaluateAll((a) => a.map((e) => e.getAttribute('aria-label') + (e.closest('[inert]') ? ' inert' : ''))))
    const more = L.getByRole('button', { name: /More/ })
    await step('menu', async () => { await more.nth(1).focus(); await p.keyboard.press('Enter'); await settle(p, 600); await pic(2); await p.keyboard.press('End'); await p.keyboard.press('Enter') }, 1000); await rows()
    await step('undo', () => b('Undo').first().click(), 900); await rows()
    await step('all away', async () => { for (let i = 0; i < 3; i++) { await more.first().click(); await settle(p, 500); await p.getByRole('menuitem', { name: 'Remove' }).click(); await settle(p, 900) } }); await pic(3)
    await step('add', async () => { await p.getByRole('combobox', { name: 'Where are you from' }).click(); await settle(p, 800); await pic(4); console.log(await p.evaluate(() => { const l = document.querySelector('[role=listbox]'); let e = l; const o = []; for (let i = 0; i < 4 && e; i++, e = e.parentElement) o.push([e.clientHeight, e.scrollHeight]); return JSON.stringify(o) })); await p.keyboard.type('jap'); await p.keyboard.press('Enter') }, 700); await rows()
    await step('clear', () => b('Clear').click()); await step('again same', async () => { await p.keyboard.type('brazil'); await p.keyboard.press('Tab') }); await rows(); await pic(1); await p.done() }
}
