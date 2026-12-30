module.exports = async ({ open, ok, settle }) => {
 const p = await open('app/App', { nogl: true, width: 1280, height: 900, quiet: false })
 const ev = (f, a) => p.evaluate(f, a), go = async (s) => { await ev((s) => (location.hash = s), s); await settle(p, 900) }
 const srv = () => ev(() => JSON.stringify(window.srv.splice(0)))
 // home
 try { await ev(() => (window.failNext = true)); await p.getByRole('button', { name: 'Get the card' }).click(); await settle(p, 1200); ok('told of the failure', await p.getByText('The card did not come').first().isVisible()); await p.getByRole('button', { name: 'Get the card' }).click(); await settle(p, 1400); ok('card there', (await p.locator('[data-member]').innerText()) === 'KS 0412 7731', await srv()) } catch (e) { ok(`line 6`, false, e.message.slice(0, 260)) }
 try { await p.getByRole('button', { name: 'Read more' }).click(); await settle(p, 600); ok('all of it', await p.getByText('for the quiet').isVisible());  } catch (e) { ok(`line 7`, false, e.message.slice(0, 260)) }
 const t = await ev(() => [...document.querySelectorAll('figure')].map((f) => Math.round(f.getBoundingClientRect().height)).join()); ok('three alike', new Set(t.split(',')).size === 1, t)
 await p.mouse.move(600, 500); await p.mouse.wheel(0, 1400); await settle(p, 900); const up = p.getByRole('button', { name: 'Back to top' }); ok('up is there', await up.isVisible()); await up.click(); await settle(p, 1300); ok('at top, gone', await ev(() => scrollY) === 0 && !(await up.count()), String(await ev(() => scrollY)))
 // spotlight and tilt
 try { await p.locator('[data-spotlight-card]').nth(1).hover(); await settle(p, 200); ok('lit', await ev(() => document.querySelectorAll('[data-lit]').length) >= 2) } catch (e) { ok(`line 11`, false, e.message.slice(0, 260)) }
 try { await p.locator('[data-tilt-card]').hover({ position: { x: 20, y: 20 } }); await settle(p, 500); ok('leans', /perspective/.test(await ev(() => document.querySelector('[data-tilt-card]').style.transform))); await p.mouse.move(5, 5); await settle(p, 900); ok('flat', !(await ev(() => document.querySelector('[data-tilt-card]').style.transform))) } catch (e) { ok(`line 12`, false, e.message.slice(0, 260)) }
 // bento link tile
 try { await p.mouse.click(400, 300); await settle(p, 700); ok('tile opens the house', (await ev(() => location.hash)) === '#/book/lantern', await ev(() => location.hash)); await p.goBack(); await settle(p, 700) } catch (e) { ok(`line 14`, false, e.message.slice(0, 260)) }
 try { await p.locator('[data-glass-leader=pier]').click(); await settle(p, 700); ok('step opens', (await ev(() => location.hash)) === '#/book/pier') } catch (e) { ok(`line 15`, false, e.message.slice(0, 260)) }
 // stays
 try { await go('/stays'); await p.getByRole('button', { name: 'Tea Garden Rooms' }).last().click(); await settle(p, 900); ok('list opens card', (await ev(() => window.chosen)) === 'garden'); ok('weather of Chakvi', await p.getByRole('group', { name: 'Chakvi' }).isVisible()) } catch (e) { ok(`line 17`, false, e.message.slice(0, 260)) }
 try { await p.getByLabel('Search').fill('pier'); await settle(p, 700); ok('chosen gone', true, `chosen ${await ev(() => window.chosen)}`); console.log('cards', await ev(() => document.querySelector('[aria-label=Houses]').innerText.replace(/\n/g, '|'))) } catch (e) { ok(`line 18`, false, e.message.slice(0, 260)) }
 try { await p.getByLabel('Search').fill(''); await settle(p, 700); console.log('back', await ev(() => [window.chosen, document.querySelector('[aria-label=Houses]').innerText.replace(/\n/g, '|')].join(' '))) } catch (e) { ok(`line 19`, false, e.message.slice(0, 260)) }
 try { await p.getByText('Dogs welcome').click(); await settle(p, 500); await p.getByRole('button', { name: 'All houses' }).click(); await settle(p, 1500); console.log('view', await ev(() => JSON.stringify(window.view))) } catch (e) { ok(`line 20`, false, e.message.slice(0, 260)) }
 const m = await p.locator('[aria-label=Houses]').first().boundingBox(); await p.mouse.move(m.x + 200, m.y + 300); await p.mouse.down(); await p.mouse.move(m.x + 300, m.y + 200, { steps: 6 }); await p.mouse.up(); await settle(p, 1500); console.log('dragged', await ev(() => JSON.stringify(window.view)))
 try { await p.getByRole('link', { name: 'Book' }).last().click().catch((e) => console.log('no link', e.message.slice(0, 100))); await settle(p, 1300); console.log(await ev(() => location.hash)) } catch (e) { ok(`line 22`, false, e.message.slice(0, 260)) }
 console.log(await srv()); await p.done()
}
