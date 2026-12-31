module.exports = async ({ open, ok, settle }) => {
  for (const [head, want] of [[`attachment; filename*=UTF-8''Karte%20%C3%A4.pdf`, 'Karte ä.pdf'], [`attachment; filename*=UTF-8''Map%20one.pdf`, 'Map one.pdf'], ['attachment; filename="Plan.pdf"', 'Plan.pdf'], ['', 'map.pdf']]) {
    const p = await open('e/Down', { nogl: true, wait: 400 }); await p.evaluate(() => { const c = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { window.asked = this.download; c.call(this) } })
    await p.route('**/files/map.pdf', (r) => r.fulfill({ status: 200, headers: head ? { 'content-disposition': head } : {}, body: 'pdf!' })); const [d] = await Promise.all([p.waitForEvent('download'), p.locator('main button').first().click()]); ok(want, (await p.evaluate(() => asked)) === want, d.suggestedFilename()); await p.done() }
  // a plain page, no kit: what this Chromium makes of such a name
  { const p = await open('e/Down', { nogl: true, wait: 300 }); const [d] = await Promise.all([p.waitForEvent('download'), p.evaluate(() => Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob(['x'])), download: 'Karte ä.pdf' }).click())]); console.log('plain link', d.suggestedFilename()); await p.done() }
}
