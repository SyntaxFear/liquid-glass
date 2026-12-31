module.exports = async ({ open, ok, settle }) => {
  const p = await open('wedding/App', { nogl: true, width: 390, height: 780, touch: true })
  console.log(await p.evaluate(() => [...document.querySelectorAll('footer')].map((f) => { const a = []; for (let e = f; e; e = e.parentElement) a.push(e.tagName + (e.getAttribute('role') ?? '')); return a.join('<') })), await p.getByRole('contentinfo').count(), await p.getByRole('contentinfo', { includeHidden: true }).count())
  await p.done()
}
