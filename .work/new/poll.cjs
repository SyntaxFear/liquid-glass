// Poll: a vote and its shares, one or several, whose value it is, the numbers, the keyboard, a form.
module.exports = async ({ open, ok, settle }) => {
  const say = JSON.stringify
  const read = (p) =>
    p.evaluate(() => {
      const wells = [...document.querySelectorAll('[data-poll-well]')]
      const rows = [...document.querySelectorAll('[data-poll-answer]')]
      const share = rows.map((e) => e.querySelector('[id$="-share"]')?.textContent ?? null)
      const bars = rows.map((e) => e.querySelector('[data-poll-share]')?.style.width ?? null)
      return { on: wells.map((e) => +(e.getAttribute('aria-checked') === 'true')).join(''), roles: [...new Set(wells.map((e) => e.getAttribute('role')))].join(), share, bars, foot: document.querySelector('.tabular-nums:not([data-poll-answer] *)').textContent, said: document.querySelector('[role=status]').textContent, names: rows.map((e) => e.querySelector('label').textContent), at: wells.indexOf(document.activeElement) }
    })
  const driven = async (o) => {
    const p = await open('poll/Driven', { nogl: true, ...o })
    const use = async (more, ms = 120) => { await p.evaluate((o) => window.use(o), more); await settle(p, ms); return read(p) }
    return { p, use, told: () => p.evaluate(() => JSON.stringify(window.told)) }
  }
  const parts = [
    async () => {
      const { p, use, told } = await driven()
      let r = await read(p)
      ok('radios, no share before a vote', r.roles === 'radio' && r.on === '000' && r.share.every((x) => x === null) && r.foot === '33 votes', say(r))
      const before = await p.evaluate(() => document.querySelector('#mine').offsetHeight)
      await p.locator('label', { hasText: /^In the park$/ }).click(); await settle(p, 500); r = await read(p)
      ok('a press on the words votes', r.on === '010' && (await told()) === '["park"]', say(r))
      ok('the shares, the own vote counted', say(r.share) === '["59%","38%","3%"]' && r.foot === '34 votes', say(r))
      ok('the bars are the shares', say(r.bars) === '["58.82%","38.24%","2.94%"]', say(r.bars))
      ok('said once, all of them', r.said === 'Results: At the lake 59%, In the park 38%, On the roof 3%', r.said)
      ok('nothing moved', before === (await p.evaluate(() => document.querySelector('#mine').offsetHeight)))
      await p.locator('[data-poll-answer]').nth(2).click({ position: { x: 200, y: 6 } }); await settle(p, 300); r = await read(p)
      ok('a change of mind, on the edge of a row: still one vote', r.on === '001' && r.foot === '34 votes' && say(r.share) === '["59%","35%","6%"]', say(r))
      await p.locator('label', { hasText: /^On the roof$/ }).click(); await settle(p, 100)
      ok('the same again is no vote', (await told()) === '["park","roof"]', await told())
      r = await use({ results: 'ended' }); ok('results ended: hidden until then', r.share.every((x) => x === null) && r.on === '001', say(r))
      r = await use({ ended: true }); ok('it ends: shares, the own answer in words', r.share[2] === '6%, Your vote' && r.share[0] === '59%', say(r.share))
      await p.locator('label', { hasText: /^At the lake$/ }).click(); await settle(p, 100); r = await read(p); ok('ended: no more votes', r.on === '001' && (await told()) === '["park","roof"]', say(r))
      ok('ref, id, data, style arrive', await p.evaluate(() => { const m = document.querySelector('#mine'); return window.ref.current === m && m.dataset.mine === '1' && m.style.marginTop === '7px' }))
      await p.done()
    },
    async () => {
      const { p, use, told } = await driven()
      const o = (...votes) => ({ options: votes.map((v, i) => ({ value: `${i}`, label: `Answer ${i}`, votes: v })), results: 'always' })
      let r = await use(o(0, 0)); ok('no vote at all', say(r.share) === '["0%","0%"]' && r.foot === '0 votes' && say(r.bars) === '["0%","0%"]', say(r))
      r = await use(o(1, 0)); ok('one', say(r.share) === '["100%","0%"]' && r.foot === '1 vote', say(r))
      r = await use(o(9999, 1)); ok('a few are not 0, not all is not 100', say(r.share) === '["99%","<1%"]' && r.foot === '10,000 votes', say(r))
      r = await p.evaluate(() => window.use({ options: [NaN, -5, Infinity, 4].map((votes, i) => ({ value: `${i}`, label: `Answer ${i}`, votes })) })).then(() => settle(p, 120)).then(() => read(p))
      ok('NaN, less than none, Infinity count as none', say(r.share) === '["0%","0%","0%","100%"]' && r.foot === '4 votes', say(r))
      r = await use(o(3e12, 1e12)); ok('very many', say(r.share) === '["75%","25%"]' && r.foot === '4,000,000,000,000 votes', say(r))
      r = await use({ locale: 'de', votesLabel: undefined, ...o(4000, 1000) }); ok('numbers of the language', r.share[0].replace(/\s/, ' ') === '80 %' && r.foot === '5.000 votes', say(r))
      r = await use({ locale: 'en', value: '7' }); ok('a value no answer has is none', r.on === '00' && r.foot === '5,000 votes', say(r))
      // Whose value it is.
      r = await use({ value: null, answers: 'refuse', results: 'voted' }); await p.locator('label', { hasText: /^Answer 1$/ }).click(); await settle(p, 200); r = await read(p)
      ok('yours, and refused: nothing shows', r.on === '00' && r.share[0] === null && (await told()) === '["1"]', say(r))
      await use({ answers: 'late' }); await p.locator('label', { hasText: /^Answer 1$/ }).click(); r = await read(p); ok('late: not yet', r.on === '00'); await settle(p, 500); r = await read(p); ok('late: then it is', r.on === '01' && r.foot === '5,001 votes', say(r))
      r = await use({ value: null }); ok('taken back from outside', r.on === '00' && r.share[0] === null && r.said === '', say(r))
      r = await use({ options: [] }); ok('no answers', r.names.length === 0 && r.foot === '0 votes', say(r))
      await p.done()
    },
    async () => {
      const { p, use, told } = await driven()
      await p.keyboard.press('Tab'); let r = await read(p); ok('Tab: the first', r.at === 0)
      await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); r = await read(p); ok('the arrows move and do not vote', r.at === 2 && r.on === '000' && (await told()) === '[]', say(r))
      await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowUp'); r = await read(p); ok('round the end and back', r.at === 2)
      await p.keyboard.press('Shift+Tab'); r = await read(p); ok('Shift+Tab leaves the answers', r.at === -1, r.at); await p.keyboard.press('Tab'); await p.keyboard.press('ArrowUp'); await p.keyboard.press('Space'); await settle(p, 200); r = await read(p); ok('Space votes, focus stays', r.on === '001' && r.at === 2 && (await told()) === '["roof"]', say(r))
      await p.keyboard.press('ArrowUp'); r = await read(p); ok('and an arrow does not change it', r.at === 1 && r.on === '001', say(r))
      await p.keyboard.press('Tab'); r = await read(p); ok('Tab leaves them too', r.at === -1, r.at); await p.locator('[data-poll-well]').nth(1).focus(); await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab'); r = await read(p); ok('Tab comes back to the vote', r.at === 2, r.at)
      await use({ options: [{ value: 'a', label: 'A', votes: 1 }, { value: 'b', label: 'B', votes: 1, disabled: true }, { value: 'c', label: 'C', votes: 1 }] })
      await p.locator('[data-poll-well]').first().focus(); await p.keyboard.press('ArrowDown'); r = await read(p); ok('past one that is off', r.at === 2)
      await p.locator('label', { hasText: /^B$/ }).click({ force: true }); await settle(p, 100); r = await read(p); ok('one that is off takes no vote', r.on === '000')
      r = await use({ disabled: true }); await p.locator('label', { hasText: /^A$/ }).click({ force: true }); await settle(p, 100); r = await read(p); ok('off: no vote', r.on === '000' && (await told()) === '["roof"]', await told())
      await p.done()
      const q = await driven({ rtl: true }); await q.p.evaluate(() => (document.documentElement.dir = 'rtl')); await q.p.locator('[data-poll-well]').first().focus(); await q.p.keyboard.press('ArrowLeft'); r = await read(q.p); ok('right to left: left is on', r.at === 1, r.at)
      await q.p.locator('label', { hasText: /^At the lake$/ }).click(); await settle(q.p, 500); ok('and the bar comes from the right', await q.p.evaluate(() => { const row = document.querySelector('[data-poll-answer]').getBoundingClientRect(), bar = document.querySelector('[data-poll-share]').getBoundingClientRect(); return Math.abs(row.right - bar.right) < 1.5 && bar.width < row.width - 20 })); await q.p.done()
    },
    async () => {
      let p = await open('poll/Several', { nogl: true }); await p.locator('label', { hasText: /^At the lake$/ }).click(); await p.locator('label', { hasText: /^On the roof$/ }).click(); await settle(p, 200); let r = await read(p)
      ok('several: checks, of the votes', r.roles === 'checkbox' && r.on === '101' && say(r.share) === '["60%","34%","6%"]' && r.foot === '35 votes', say(r)); ok('the value is a list', (await p.evaluate(() => JSON.stringify(window.told))) === '["lake","roof"]')
      await p.locator('label', { hasText: /^At the lake$/ }).click(); await p.locator('label', { hasText: /^On the roof$/ }).click(); await settle(p, 200); r = await read(p); ok('all taken back: an empty list, no shares', r.on === '000' && r.share[0] === null && (await p.evaluate(() => JSON.stringify(window.told))) === '[]', say(r)); await p.done()
      p = await open('poll/Looks', { nogl: true, width: 1000 }); r = await p.evaluate(() => { const card = [...document.querySelectorAll('[data-poll-answer]')].slice(9, 12); return [card.map((e) => e.querySelector('[id$="-share"]').textContent), document.querySelectorAll('.tabular-nums:not([data-poll-answer] *)')[3].textContent] }); ok('of the people, with `voters`', say(r) === '[["81%","46%","8%"],"26 people"]', say(r)); await p.done()
      p = await open('poll/InForm', { nogl: true }); await p.evaluate(() => { window.changes = 0; document.querySelector('form').addEventListener('change', () => window.changes++) }); const sent = () => p.evaluate(() => JSON.stringify(window.sent ?? null))
      await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 200); ok('required: not sent without a vote', (await sent()) === 'null', await sent())
      await p.locator('label', { hasText: /^In the park$/ }).click(); await settle(p, 200); ok('the form hears of it', (await p.evaluate(() => window.changes)) === 1, await p.evaluate(() => window.changes)); await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 100); ok('sent under its name', (await sent()) === '[["place","park"]]', await sent())
      await p.getByRole('button', { name: 'Back' }).click(); await settle(p, 200); r = await read(p); ok('a reset takes it back', r.on === '000' && r.share[0] === null, say(r)); await p.done()
      p = await open('poll/Long', { nogl: true, width: 320 }); ok('long words, 320 px', await p.evaluate(() => document.documentElement.scrollWidth <= 320 && [...document.querySelectorAll('[data-poll-answer] label, [data-poll-label]')].every((e) => e.getBoundingClientRect().right <= 300))); const dot = () => p.evaluate(() => { const d = document.querySelector('[data-poll-dot]'), a = d.getBoundingClientRect(), b = d.closest('p').getBoundingClientRect(), n = d.closest('p').firstElementChild.getBoundingClientRect(); return { cut: a.right <= b.left, line: Math.abs(a.top - n.top) < 3 } }); r = await dot(); ok('a note on its own line: no dot', r.cut && !r.line, say(r)); await p.done(); p = await open('poll/Basic', { nogl: true }); r = await dot(); ok('beside the number: a dot between', !r.cut && r.line, say(r)); await p.done()
    },
  ]
  await Promise.all(parts.map((part) => part()))
}
