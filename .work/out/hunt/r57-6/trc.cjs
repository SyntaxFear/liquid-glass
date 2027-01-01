module.exports = async ({ open, ok, settle }) => {
  for (const ms of [0, 100, 250, 500]) { const p = await open('tram/App', { nogl: true, width: 700, height: 560 }); await p.evaluate(() => lock()); await settle(p, 1500); await p.getByRole('slider').locator('visible=true').last().focus(); await p.keyboard.press('End'); await settle(p, ms); await p.keyboard.type('123', { delay: 60 }); await settle(p, 700); console.log(ms, await p.evaluate(() => [document.activeElement.getAttribute('aria-label') ?? document.activeElement.tagName, document.activeElement.value])); await p.done() }
}
