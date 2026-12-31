const J = JSON.stringify
module.exports = async ({ open, ok }) => { let p; const z = (ms) => p.waitForTimeout(ms), D = p => p.getByRole('dialog')
  const tasks = {
    'glass-json-viewer-log': async () => { await p.locator('input').first().fill('error'); await z(700); return p.locator('[role=status]').allInnerTexts() },
    'glass-cookie-consent-map': async () => { const b = p.getByRole('button'); return b.allInnerTexts() },
    'glass-hold-button-panel': async () => { const b = p.locator('[data-hold=ink]').nth(1); const r = await b.boundingBox(); await p.mouse.move(r.x + 20, r.y + 8); await p.mouse.down(); await z(1500); await p.mouse.up(); await z(1800); return p.locator('[role=status]').allInnerTexts() },
    'glass-hold-button-tones': async () => (await p.locator('[data-hold=ink]').allInnerTexts()),
    'glass-activity-feed-hold': async () => { const b = await p.getByRole('button').allInnerTexts(); await z(3000); return [b, await p.getByRole('button').allInnerTexts()] },
    'glass-leaderboard-times': async () => p.getByRole('button').allInnerTexts(),
    'glass-share-sheet-sending': async () => { await p.getByRole('button').first().click(); await z(800); await D(p).getByRole('button').nth(1).click(); await z(300); const a = await p.locator('[aria-busy=true]').count(); await z(2500); return [a, await D(p).count()] },
    'glass-storage-meter-seats': async () => p.getByRole('meter').evaluateAll((a) => a.map((e) => e.getAttribute('aria-valuetext'))),
    'glass-app-switcher-navbar': async () => { await p.getByRole('button', { name: 'Apps' }).click(); await z(700); return (await D(p).innerText()).slice(0, 120) },
    'glass-cascader-folders': async () => { await p.locator('[aria-haspopup=dialog]').first().click(); await z(1200); await p.getByRole('option').nth(1).click(); await z(1500); return p.getByRole('option').allInnerTexts() },
    'glass-masked-input-form': async () => { await p.locator('input').first().pressSequentially('12'); await p.keyboard.press('Enter'); await z(400); return p.locator('[data-slot=field-error]').allInnerTexts() },
    'glass-world-clock-meeting': async () => { const a = await p.locator('ul').first().innerText(); await p.getByRole('slider').first().focus(); for (let i = 0; i < 9; i++) await p.keyboard.press('ArrowRight'); await z(600); return a !== await p.locator('ul').first().innerText() },
    'glass-lyrics-translation': async () => { await p.getByRole('button', { name: /play/i }).first().click().catch(() => {}); await z(1500); return p.locator('[aria-current]').allInnerTexts() },
    'glass-country-picker-form': async () => { const c = p.getByRole('combobox').first(); await c.click(); await z(400); return p.getByRole('option').allInnerTexts() },
    'glass-country-picker-several': async () => { await p.getByRole('combobox').first().click(); await z(400); await p.keyboard.type('uk'); await z(300); return (await p.getByRole('option').allInnerTexts()).slice(0, 2) },
    'glass-flip-clock-wall': async () => 'seen',
  }
  for (const id in tasks) { try { p = await open(id, { nogl: true }); await z(500); console.log(id, J(await tasks[id]()).slice(0, 330)); await (p.done?.() ?? p.context().close()) } catch (e) { ok(id, false, e.message.slice(0, 200)) } }
}
