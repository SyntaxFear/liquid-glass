const O = '/home/user/liquid-glass/.work/out/hunt/r26-7/'
module.exports = async ({ open, ok, settle }) => {
  const st = (p) => p.evaluate(() => ({ t: document.documentElement.dataset.theme, k: localStorage.getItem('theme'), on: [...document.querySelectorAll('[role=radio][aria-checked=true],[role=tab][aria-selected=true]')].map((e) => e.closest('[id]')?.id + ':' + (e.getAttribute('aria-label') || e.textContent)).join(), c: [...document.querySelectorAll('#nav,#swept')].map((e) => e.innerText.trim()).join('/') }))
  let p = await open('th/Site', { height: 700 })
  console.log(1, await st(p)); await p.screenshot({ path: O + 't1.png' })
  await p.click('#nav'); await settle(p, 700); console.log(2, await st(p)); await p.screenshot({ path: O + 't2.png' })
  await p.click('#two [role=radio]:has-text("Light"),#two [role=tab]:has-text("Light")').catch((e) => console.log(String(e).slice(0, 100))); await settle(p, 700); console.log(3, await st(p))
  await p.click('text=More'); await settle(p, 900); await p.locator('#indialog').getByText('Dark').click(); await settle(p, 800); await p.screenshot({ path: O + 't3.png' }); console.log(4, await st(p)); await p.keyboard.press('Escape'); await settle(p, 500)
  await p.reload(); await settle(p, 1500); console.log('reload', await st(p)); await p.screenshot({ path: O + 't4.png' })
  await p.click('#swept'); await settle(p, 2500); console.log('swept', await st(p)); await p.screenshot({ path: O + 't5.png' })
  // keyboard
  await p.focus('#three [tabindex="0"], #three input').catch(() => {}); await p.keyboard.press('ArrowRight'); await settle(p, 600); console.log('key', await st(p))
  // system goes dark while on system
  await p.locator('#three').getByText('System').click(); await p.emulateMedia({ colorScheme: 'dark' }); await settle(p, 600); console.log('sys dark', await st(p))
  await p.click('#nav'); await settle(p, 500); console.log('nav', await st(p)); await p.click('#nav'); await settle(p, 500); console.log('nav back', await st(p))
  await p.done()
  p = await open('th/Next', { nogl: true }); const s2 = () => p.evaluate(() => [document.documentElement.dataset.theme, localStorage.getItem('nt'), document.querySelector('#three [aria-checked=true],#three [aria-selected=true]')?.getAttribute('aria-label')])
  console.log(await s2()); await p.click('#one'); await settle(p, 400); console.log(await s2()); await p.reload(); await settle(p, 800); console.log(await s2()); await p.click('#one'); await settle(p, 400); console.log(await s2()); await p.done()
  p = await open('th/Site', { width: 390, height: 844, touch: true }); await p.tap('#nav'); await settle(p, 800); await p.screenshot({ path: O + 't6.png' }); await p.done()
  p = await open('th/Demos', { width: 390, height: 900, touch: true, nogl: true }); await p.screenshot({ path: O + 't7.png' }); await p.done()
}
