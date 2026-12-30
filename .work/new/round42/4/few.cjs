module.exports = async ({ open, ok, settle }) => {
  for (const touch of [false, true]) { const p = await open('few/People', { width: touch ? 390 : 1000, height: 900, touch, quiet: true, nogl: !process.env.GL })
    const L = () => p.evaluate(() => { const l = window.log ?? []; window.log = []; return l.join(' ; ') }), b = (n) => p.getByRole('button', { name: n }), hit = (l) => (touch ? l.tap() : l.click()), st = async (n) => `${n} ${await b(n).getAttribute('aria-pressed')} ${(await b(n).boundingBox()).width}`
    for (const n of ['Follow Mia', 'Follow Ada', 'Follow Leo']) { await hit(b(n)); await settle(p, 100); const now = await st(n); await settle(p, 1100); console.log(now, '->', await st(n), '|', await L()) }
    await hit(b('Follow Jonas')); await hit(b('Drop Jonas')); await settle(p, 900); await hit(b('From elsewhere')); await settle(p, 700); console.log(await L(), await st('Follow team'))
    await hit(b('Switch to dark')); await settle(p, 1800); console.log(await L(), await p.evaluate(() => document.documentElement.dataset.theme)); await p.screenshot({ path: `${__dirname}/pic/few${touch}.png` }); await hit(b('Switch to light')); await settle(p, 1800)
    await hit(p.getByRole('radiogroup', { name: 'Part' }).getByRole('radio', { name: 'Dark' })); await settle(p, 700); console.log(await p.evaluate(() => [document.documentElement.dataset.theme, document.querySelector('#part').dataset.theme, getComputedStyle(document.querySelector('#part')).backgroundColor, document.documentElement.scrollWidth].join()))
    if (touch) await p.getByRole('button', { name: 'Company' }).tap(); await settle(p, 500); ok('about', await p.getByRole('link', { name: 'About' }).isVisible()); await p.screenshot({ path: `${__dirname}/pic/fewb${touch}.png` }); await p.done() }
}
