module.exports = async ({ open }) => {
  for (const b of ['pills', 'tiles']) { const p = await open('Box', { width: 480, height: 700, at: encodeURIComponent(b + '|input|420|1'), wait: 5000 }); await p.screenshot({ path: `p-${b}.png` }); console.log(b, await p.evaluate(() => document.querySelector('[data-of]').innerHTML.replace(/class="[^"]*"/g, '').slice(0, 900))); await p.context().close() }
}
