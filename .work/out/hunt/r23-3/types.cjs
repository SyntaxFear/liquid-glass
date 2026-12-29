module.exports = async ({ open, ok, settle }) => {
  const p = await open('types/Right', { nogl: true, height: 3000 }); await settle(p, 500)
  const r = await p.evaluate(() => [...document.querySelectorAll('[data-n]')].map((b) => { const f = (s) => { const e = b.querySelector(s); return e ? e.tagName.toLowerCase() + (e.getAttribute('role') ? '/' + e.getAttribute('role') : '') : '-' }; return `${b.dataset.n}: id ${b.querySelectorAll('#mine').length} ${f('#mine')} | class ${f('.m-1')} | style ${f('[style*="margin-top: 3px"]')} | data ${f('[data-x]')} | label ${f('[aria-label=n]')}` })); console.log(r.join('\n'))
  for (const s of ['FeedTwice']) void s; console.log(await p.locator('#root').ariaSnapshot()); await p.done()
}
