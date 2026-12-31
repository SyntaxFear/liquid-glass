const { kit } = require('./lib.cjs')
const line = (p) => p.evaluate(() => [...document.querySelectorAll('[data-shown],[style*=glass-scroll-progress]')].map((e) => [e.hasAttribute('data-shown'), e.style.getPropertyValue('--glass-scroll-progress'), getComputedStyle(e).opacity, getComputedStyle(e).position, Math.round(e.getBoundingClientRect().top)].join()).join(' ; '))
module.exports = async (x) => { const { ok } = x
 { const p = await kit(x, 'Prog', 'Page'); console.log('page', await line(p)); await p.drag(200, 600, 0, -300); console.log('dragged', await p.y(), await line(p)); await p.evaluate(() => show('Prog', 'Page')); 
  await p.setViewportSize({ width: 760, height: 390 }); await p.w(400); console.log('turned', await p.y(), await line(p)); await p.setViewportSize({ width: 390, height: 760 }); await p.w(300); await p.evaluate(() => scrollTo(0, 1e6)); await p.w(300); console.log('end', await line(p)); await p.done() }
 for (const how of ['Sheet', 'Bare', 'Dialog', 'Popover']) { const p = await kit(x, 'Prog', how); const b = await p.evaluate(() => { const r = document.querySelector('[data-inside]').parentElement.getBoundingClientRect(); return [r.x + r.width / 2, Math.min(700, r.bottom - 60)] }); await p.drag(b[0], b[1], 0, -200); console.log(how, await p.scrollers(), await line(p), await p.shut()); await p.drag(b[0], b[1], 0, -200, { n: 4, gap: 10, after: 1200 }); console.log(how, await p.scrollers(), await line(p)); await p.pic('prog-' + how); await p.done() }
 // the page's own line as a sheet comes over it
 { const p = await kit(x, 'glass-scroll-progress-basic', 'Page'); const [X, Y] = await p.mid(p.inn.getByRole('group')); await p.drag(X, Y, 0, -200); console.log('basic', await p.scrollers(), await line(p)); await p.done() }
}
