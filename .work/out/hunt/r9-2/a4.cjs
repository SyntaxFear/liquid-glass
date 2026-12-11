module.exports = async ({ open }) => {
  const p = await open('KitForm', { theme: 'dark' }); const w = (n) => p.waitForTimeout(n), sub = p.locator('button[type=submit]')
  const say = async (n) => console.log(n, JSON.stringify(await p.evaluate(() => { const b = document.querySelector('button[type=submit]'); return { action: document.querySelector('[data-s]').textContent, busy: b.getAttribute('aria-busy'), said: [...b.querySelectorAll('span')].filter((s) => !s.closest('[aria-hidden]') && !s.children.length).map((s) => s.textContent).join(''), status: b.nextElementSibling.textContent } })))
  await p.locator('[name=email]').fill('c@b.co'); await sub.click(); await w(450); await say('while sent'); await p.screenshot({ path: `a4${process.env.PATCH ? '-patched' : ''}.png`, clip: { x: 0, y: 0, width: 420, height: 330 } }); await w(1500); await say('after')
}
