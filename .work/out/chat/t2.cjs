const S=__dirname
// A silent stream in the microphone's place, connected to no output.
const FAKE = () => { navigator.mediaDevices.getUserMedia = async () => { const c = new AudioContext(), o = c.createOscillator(), g = c.createGain(), d = c.createMediaStreamDestination(); g.gain.value = 0.3; o.connect(g).connect(d); o.start(); return d.stream } }
module.exports = async ({ open, ok }) => {
  const doing = async (name, fn) => { try { await fn() } catch (e) { ok(name + ' ran', false, e.message.slice(0, 300)) } }
  await doing('prompt', async () => {
    const p = await open('glass-prompt-input-basic')
    const send = p.getByRole('button', { name: 'Send', exact: true }); const b = await send.boundingBox(); ok('send 40', Math.abs(b.width - 40) < .6)
    ok('empty: off, 40%', await send.getAttribute('aria-disabled') === 'true' && await send.evaluate((e) => getComputedStyle(e).opacity) === '0.4')
    await p.locator('textarea').click(); await p.keyboard.type('Hello'); await p.waitForTimeout(250); ok('on', await send.evaluate((e) => getComputedStyle(e).opacity) === '1')
    const plus = p.locator('[data-slot=input-group-button]').first(); const o1 = await plus.evaluate((e) => getComputedStyle(e).opacity); await plus.hover(); await p.waitForTimeout(250); ok('bare 70 → 100', o1 === '0.7' && await plus.evaluate((e) => getComputedStyle(e).opacity) === '1', o1)
    await p.screenshot({ path: S + '/s-prompt-on.png' })
    await p.locator('textarea').focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(400)
    const stop = p.getByRole('button', { name: 'Stop' }); ok('stop there', await stop.count() === 1); await p.screenshot({ path: S + '/s-prompt-stop.png' })
    await stop.click(); await p.waitForTimeout(300); ok('sends again', await send.count() === 1)
    const model = p.getByRole('button', { name: /^Model/ }); await model.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(900); await p.screenshot({ path: S + '/s-prompt-menu.png' }); ok('menu', await p.getByRole('menuitemradio').count() === 2)
    await p.keyboard.press('Escape'); await p.waitForTimeout(600); ok('focus on model', /^Model/.test(await p.evaluate(() => document.activeElement?.getAttribute('aria-label')) ?? ''))
    await p.setInputFiles('input[type=file]', [{ name: 'Lease.pdf', mimeType: 'application/pdf', buffer: Buffer.from('x'.repeat(3000)) }]); await p.waitForTimeout(700); await p.screenshot({ path: S + '/s-prompt-file.png' }); ok('file', await p.locator('[data-glass-attachment]').count() === 1)
    await p.context().close()
  })
  await doing('voice', async () => {
    const p = await open('glass-voice-input-basic', { theme: 'light' }); await p.evaluate(FAKE)
    const mic = p.getByRole('button', { name: 'Record a voice message' }); await mic.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(1200)
    await p.screenshot({ path: S + '/s-voice-open.png' })
    const x = p.getByRole('button', { name: 'Cancel' }); const b = await x.boundingBox(); ok('cancel 32', Math.abs(b.width - 32) < .6, JSON.stringify(b)); ok('focus on send', await p.evaluate(() => document.activeElement?.getAttribute('aria-label')) === 'Send')
    await x.click(); await p.waitForTimeout(900); ok('closed, focus on mic', await p.evaluate(() => document.activeElement?.getAttribute('aria-label')) === 'Record a voice message')
    await mic.click(); await p.waitForTimeout(1200); await p.getByRole('button', { name: 'Send' }).click(); await p.waitForTimeout(1500); ok('a note', await p.locator('[data-glass-audio]').count() === 1); await p.screenshot({ path: S + '/s-voice-sent.png' })
    await mic.click(); await p.waitForTimeout(700); await p.keyboard.press('Escape'); await p.waitForTimeout(700); ok('Escape closes', await p.getByRole('button', { name: 'Cancel' }).count() === 0)
    await p.context().close()
    const q = await open('glass-prompt-input-basic'); await q.evaluate(FAKE); const d = q.getByRole('button', { name: 'Dictate' }); if (await d.count()) { await d.click(); await q.waitForTimeout(1200); await q.screenshot({ path: S + '/s-prompt-voice.png' }); await q.keyboard.press('Escape') } else ok('dictate button (no speech recognition here)', true)
    await q.context().close()
  })
  await doing('audio', async () => {
    const p = await open('glass-audio-player-basic')
    const plays = p.getByRole('button', { name: 'Play' }); await plays.first().click(); await p.waitForTimeout(700); ok('plays', await p.locator('audio').first().evaluate((a) => !a.paused))
    ok('button is Pause, keeps focus', await p.evaluate(() => document.activeElement?.getAttribute('aria-label')) === 'Pause')
    const sp = p.getByRole('button', { name: /^Speed/ }).first(); await sp.click(); ok('speed', await p.locator('audio').first().evaluate((a) => a.playbackRate) === 1.5, await sp.innerText())
    await p.screenshot({ path: S + '/s-audio.png' })
    await p.getByRole('button', { name: 'Play' }).click(); await p.waitForTimeout(400); ok('one at a time', await p.locator('audio').evaluateAll((a) => a.filter((x) => !x.paused).length) === 1)
    const box = await p.locator('[data-slot=slider-track]').first().boundingBox(); await p.mouse.move(box.x + box.width * .6, box.y + 16); await p.mouse.down(); await p.waitForTimeout(400); await p.screenshot({ path: S + '/s-audio-held.png' }); await p.mouse.up(); await p.waitForTimeout(200)
    const len = await p.locator('audio').first().evaluate((a) => [a.currentTime, a.duration]); ok('goes where it is let go', Math.abs(len[0] / len[1] - .6) < .06, len.join(' of '))
    await p.keyboard.press('Space'); await p.waitForTimeout(200); await p.context().close()
    const c = await open('glass-audio-player-card'); ok('on a panel', await c.locator('[data-glass-audio][data-glass-panel]').count() === 1)
    await c.getByRole('button', { name: 'Next' }).click(); await c.waitForTimeout(500); ok('next', await c.getByText('Rain on Rustaveli').count() === 1); await c.getByRole('button', { name: 'Play' }).focus(); await c.keyboard.press('Enter'); await c.waitForTimeout(400); ok('plays by key', await c.locator('audio').evaluate((a) => !a.paused)); await c.keyboard.press('Enter'); await c.context().close()
    const g = await open('glass-audio-player-card', { nogl: true }); await g.screenshot({ path: S + '/s-audio-nogl.png' }); await g.context().close()
  })
}
