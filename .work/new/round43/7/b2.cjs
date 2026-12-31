module.exports = async ({ open, ok, settle }) => {
  const p = await open('b2/Href', { nogl: true, quiet: true }); console.log(p.url().slice(0, 40)); let cd = ''
  await p.route('**/files/**', (r) => r.fulfill({ status: 200, body: 'file', headers: { 'content-type': 'application/pdf', 'content-disposition': cd } }))
  await p.evaluate(() => { const c = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { window.last = this.download + ' ' + this.href.slice(0, 5); c.call(this) } })
  for (cd of ['attachment; filename="a.pdf"', "attachment; filename=\"a.pdf\"; filename*=UTF-8''K%C3%A4se.pdf", 'attachment; filename=b c.pdf', 'inline', 'attachment; filename="a;b.pdf"']) { const d = p.waitForEvent('download'); await p.click('[data-k=b]'); const f = (await d).suggestedFilename(); console.log(cd, '→', f, '|', await p.evaluate(() => window.last)); await settle(p, 700) }
  await p.done()
}
