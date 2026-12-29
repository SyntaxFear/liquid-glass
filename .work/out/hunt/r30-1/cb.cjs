const only = (process.env.ONLY ?? 'Radial,Clock,Party,Tabs,Likes,Gantt,Read').split(',')
module.exports = async ({ open, ok, settle }) => {
  const at = (p) => p.evaluate(() => { const e = document.activeElement; return e === document.body ? 'BODY' : (e.getAttribute('aria-label') || e.textContent || e.tagName).slice(0, 40) })
  const log = (p) => p.evaluate(() => { const l = window.log.map((x) => x.join(' ')); window.log = []; return l.join('; ') })
  const b = (p, n) => p.getByRole('button', { name: n, exact: true })
  const T = {
    Radial: async (p) => {
      await b(p, 'Add').focus(); await p.keyboard.press('Enter'); await settle(p, 400); await p.keyboard.press('Enter'); await settle(p, 700)
      ok('radial: order', (await log(p)) === 'open true; open false; photo Add', ''); ok('dialog has focus', (await at(p)) === 'Name', await at(p))
      await b(p, 'Inner').click(); await settle(p, 500); await p.keyboard.press('ArrowDown'); console.log('in dialog', await at(p)); await p.keyboard.press('Escape'); await settle(p, 500)
      ok('Escape shuts the ring alone', (await p.getByText('New photo').count()) === 1 && (await b(p, 'Inner').getAttribute('aria-expanded')) === 'false', await at(p))
      await b(p, 'Inner').click(); await settle(p, 400); await p.getByRole('menuitem', { name: 'Two' }).click(); await settle(p, 900)
      ok('dialog shut from inside', !(await p.getByText('New photo').count()) && (await at(p)) === 'Add', (await at(p)) + ' ' + (await log(p)))
      await b(p, 'Add').click(); await settle(p, 400); await p.getByRole('menuitem', { name: 'Off' }).click({ force: true }); await settle(p, 200); ok('off one does nothing, no submit', !/off|sent/.test(await log(p)))
      const r = await b(p, 'Add').boundingBox(); await p.keyboard.press('Escape'); await settle(p, 300); await p.mouse.move(r.x + 24, r.y + 24); await p.mouse.down(); await p.mouse.move(r.x + 24, r.y - 40, { steps: 6 }); await settle(p, 200); await p.mouse.up(); await settle(p, 700)
      ok('pulled', /open true; open false; photo/.test(await log(p)) && (await p.getByText('New photo').count()) === 1, await at(p)); await p.keyboard.press('Escape'); await settle(p, 600); ok('focus back', (await at(p)) === 'Add', await at(p))
      await b(p, 'Add').click(); await settle(p, 300); await p.getByRole('menuitem', { name: 'Note' }).click(); await settle(p, 600); ok('gone whole', !(await p.getByRole('menuitem').count()) && !(await p.getByText('Note', { exact: true }).count()), await log(p))
    },
    Clock: async (p) => {
      const dots = p.getByRole('button', { name: /Tokyo/ }).first(); await dots.focus(); await p.keyboard.press('Enter'); await settle(p, 400); await p.keyboard.press('Enter'); await settle(p, 800)
      console.log(await log(p), '| focus', await at(p)); ok('asks', (await p.getByText('Take it off?').count()) === 1 && (await at(p)) !== 'BODY')
      await p.keyboard.press('Escape'); await settle(p, 700); ok('back to its dots', /Tokyo/.test(await at(p)), await at(p))
      await p.keyboard.press('Enter'); await settle(p, 400); await p.keyboard.press('Enter'); await settle(p, 800); await b(p, 'Yes').click(); await settle(p, 900); ok('gone', (await p.getByRole('listitem').count()) === 2 && !(await p.getByRole('menu').count()), await at(p))
    },
    Party: async (p) => {
      await b(p, 'Win 0').click(); await p.waitForFunction(() => window.log.length, null, { timeout: 15000 }); await settle(p, 200); ok('end once, canvas gone', (await log(p)) === 'end 0' && !(await p.locator('[data-glass-confetti]').count()))
      await b(p, 'Win 1').click(); await settle(p, 300); ok('thrown again', (await p.locator('[data-glass-confetti]').count()) === 1)
      await b(p, 'Open').click(); await settle(p, 600); await b(p, 'Finish').click(); await settle(p, 200); ok('over what closes', (await p.locator('[data-glass-confetti]').count()) === 1); await p.waitForFunction(() => window.log.some((x) => x[0] === 'thrown'), null, { timeout: 15000 }); ok('focus', (await at(p)) === 'Open', await at(p))
    },
    Tabs: async (p) => {
      await p.getByRole('tab', { name: /Budget/ }).click(); await p.keyboard.press('Delete'); await settle(p, 700); ok('asked', (await p.getByText('Close it?').count()) === 1, await log(p))
      await p.keyboard.press('Escape'); await settle(p, 700); ok('kept', (await p.getByRole('tab').count()) === 3 && /Budget/.test(await at(p)), await at(p))
      await p.keyboard.press('Delete'); await settle(p, 600); await b(p, 'Discard').click(); await settle(p, 900); ok('closed', (await p.getByRole('tab').count()) === 2, (await log(p)) + ' | ' + (await at(p)))
      await b(p, 'New tab').click(); await settle(p, 600); await p.keyboard.type('Zed'); await p.keyboard.press('Enter'); await settle(p, 900); ok('named', (await p.getByRole('tab', { name: 'Zed' }).getAttribute('aria-selected')) === 'true', (await log(p)) + ' | ' + (await at(p)))
      await p.getByRole('tab', { name: 'Trip notes' }).focus(); await p.keyboard.press('Shift+ArrowRight'); await settle(p, 300); ok('moved', (await log(p)).includes('items cab'), await at(p))
      await p.getByRole('tab', { name: 'Zed' }).click(); for (let i = 0; i < 3; i++) { await p.keyboard.press('Delete'); await settle(p, 400) } ok('last one', (await at(p)) === 'New tab', (await log(p)) + ' | ' + (await at(p)))
    },
    Likes: async (p) => {
      await b(p, /Like Two/).first().focus(); await p.keyboard.press('Space'); await settle(p, 400); console.log('row gone, focus', await at(p), await log(p))
      await p.getByRole('button', { name: /Guest/ }).click(); await settle(p, 700); ok('guest', (await p.getByText('Sign in').count()) === 1 && /9/.test(await p.getByRole('button', { name: /Guest/, includeHidden: true }).textContent()), await log(p)); await p.keyboard.press('Escape'); await settle(p, 600); ok('back', /Guest/.test(await at(p)), await at(p)); ok('not pressed', (await p.getByRole('button', { name: /Guest/ }).getAttribute('aria-pressed')) === 'false')
      await p.getByRole('button', { name: /Fails/ }).click(); await settle(p, 1000); ok('failed', (await log(p)) === 'error' && (await p.getByText('Sign in').count()) === 1); await p.getByRole('button', { name: /In it/ }).click(); await settle(p, 2500); ok('shut from inside', !(await p.getByText('Sign in').count()), await at(p)); ok('not pressed 2', (await p.getByRole('button', { name: /Fails/ }).getAttribute('aria-pressed')) === 'false')
    },
    Gantt: async (p) => {
      const e = await p.locator('[data-mark=bar]').first().boundingBox(); await p.mouse.move(e.x + 20, e.y + 9); await p.mouse.down(); await p.mouse.move(e.x + 160, e.y + 9, { steps: 8 }); await settle(p, 200); await p.mouse.up(); await settle(p, 700)
      console.log(await log(p)); ok('asks', (await p.getByText('Move it?').count()) === 1); await p.keyboard.press('Escape'); await settle(p, 900); const e2 = await p.locator('[data-mark=bar]').first().boundingBox(); ok('put back', Math.abs(e2.x - e.x) < 2, `${e.x} ${e2.x} ${await at(p)}`)
      await p.getByRole('slider').focus(); await p.keyboard.press('Home'); await p.keyboard.press('Space'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Space'); await settle(p, 700); console.log(await log(p)); await b(p, 'Yes').click(); await settle(p, 900); const e3 = await p.locator('[data-mark=bar]').first().boundingBox(); ok('moved', e3.x > e.x + 10, `${e3.x} ${await at(p)}`)
    },
    Read: async (p) => {
      await b(p, 'Open').click(); await settle(p, 600); await p.getByRole('slider').focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await settle(p, 300); console.log(await log(p)); ok('row said', (await p.getByText(/^row/).count()) === 1); await p.keyboard.press('Escape'); await settle(p, 300); ok('first the glass', (await p.getByText('none').count()) === 1, String(await p.getByText('Marks', { exact: true }).count())); await p.keyboard.press('Escape'); await settle(p, 600); ok('then it', (await at(p)).startsWith('Open'), await at(p))
    },
  }
  for (const n of only) { console.log('==', n); const p = await open('cb/' + n, { nogl: process.env.GL !== '1', wait: 500, timeout: 6000 }); try { await T[n](p) } catch (e) { ok(n + ' ran', false, e.message.slice(0, 400)) } await p.done() }
}
