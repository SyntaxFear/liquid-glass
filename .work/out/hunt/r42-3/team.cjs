module.exports = async (x) => { if (process.env.PICS) return require('./teampics.cjs')(x); const { open, ok } = x
  for (const [width, touch] of [[1280, false], [390, true]]) {
    const p = await open('team/Team', { nogl: true, width, height: 844, touch, wait: 1500 })
    const b = (n) => p.getByRole('button', { name: n }).first(), press = (l) => touch ? l.tap() : l.click(), t = (ms) => p.waitForTimeout(ms), v = (k) => p.evaluate((k) => window[k], k)
    const T = `[${width}] `
    console.log(await p.locator('header,nav').first().ariaSnapshot())
    ok(T + 'no wider', await p.evaluate(() => document.documentElement.scrollWidth) <= width, String(await p.evaluate(() => document.documentElement.scrollWidth)))
    await press(b(/^Workspace/)); await t(500); await press(p.getByRole('menuitemradio', { name: /North/ })); await t(300)
    ok(T + 'names the new one', /North/.test(await b(/^Workspace/).getAttribute('aria-label')), await b(/^Workspace/).getAttribute('aria-label')); await t(1300)
    ok(T + 'failed: the one before', /Harbour/.test(await b(/^Workspace/).getAttribute('aria-label')), await b(/^Workspace/).getAttribute('aria-label'))
    ok(T + 'bell counts', /1 unread/.test(await b(/^Notif/).getAttribute('aria-label')), await b(/^Notif/).getAttribute('aria-label'))
    // second time
    const words = await p.locator('[data-word]').evaluateAll((e) => e.map((x) => x.textContent + ' ' + x.style.transform).join('|'))
    await press(b(/^Workspace/)); await t(500); await press(p.getByRole('menuitemradio', { name: /North/ })); await t(2600)
    ok(T + 'over', await v('space') === 'studio'); ok(T + 'title', await p.getByRole('heading', { name: 'North Studio' }).count() === 1)
    console.log(await p.getByRole('treegrid').ariaSnapshot().then((s) => s.slice(0, 1500))); console.log(await p.getByRole('meter').evaluateAll((e) => e.map((x) => x.getAttribute('aria-valuetext')).join('|')))
    // tick, filter, untick, clear the filter
    await press(p.getByRole('checkbox', { name: /Select Travel/ })); await t(200); console.log('picked', JSON.stringify(await v('picked')))
    await p.getByLabel('Find').fill('lisbon to'); await t(500); console.log(await p.getByRole('row').evaluateAll((r) => r.map((x) => x.innerText.replace(/\s+/g, ' ') + x.getAttribute('aria-expanded')).join(' / ')))
    await press(p.getByRole('checkbox', { name: 'Select all' })); await t(200); console.log('picked filtered', JSON.stringify(await v('picked')))
    await p.getByLabel('Find').fill('zzz'); await t(500); ok(T + 'empty said', await p.getByText('No trips').isVisible()); await p.getByLabel('Find').fill(''); await t(600)
    ok(T + 'open as before', await p.getByRole('row').count() === 6, String(await p.getByRole('row').count()) + JSON.stringify(await v('open')))
    // remove by row menu
    await press(b('More Trains')); await t(500); await press(p.getByRole('menuitem', { name: 'Remove' })); await t(700); ok(T + 'gone', await b('More Trains').count() === 0); ok(T + 'not picked still?', !(await v('picked')).includes('tr'), JSON.stringify(await v('picked')))
    // new place
    await press(b(/^Account/)); await t(500); await press(p.getByRole('menuitemradio', { name: /Studio Ana/ })); await t(500); ok(T + 'account', /Studio Ana/.test(await b(/^Account/).getAttribute('aria-label')))
    await press(b(/^Workspace/)); await t(500); await press(p.getByRole('menuitem', { name: 'New workspace' })); await t(700); ok(T + 'dialog has focus in name', await p.evaluate(() => document.activeElement.getAttribute('aria-label')) === 'Name', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 200)))
    await p.keyboard.type('Zwei'); await p.keyboard.press('Enter'); await t(1500); ok(T + 'made', /Zwei/.test(await b(/^Workspace/).getAttribute('aria-label')), await b(/^Workspace/).getAttribute('aria-label')); console.log('focus after', await p.evaluate(() => document.activeElement.getAttribute('aria-label') + document.activeElement.tagName)); ok(T + 'empty table', await p.getByText('No trips').isVisible())
    await press(b(/^Notif/)); await t(700); console.log(await p.getByRole('dialog').ariaSnapshot()); await p.keyboard.press('Escape'); await t(500); ok(T + 'read', !/unread/.test(await b(/^Notif/).getAttribute('aria-label')))
    await p.done()
  }
}
