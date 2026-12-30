const { all } = require('./h.cjs')
const TH = (process.env.TH ?? 'light').split(',')
module.exports = async ({ open }) => {
  for (const theme of TH) {
    const list = [], go = (...a) => list.push(a)
    const rtl = (p) => p.evaluate(() => { document.documentElement.dir = 'rtl'; document.documentElement.lang = 'ar' })
    const turn = (p) => p.evaluate(() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' })
    const back = turn
    const page = [['rtl', rtl], ['narrow', { pageWidth: 340 }], ['above', { above: 160 }], ['picture', { picture: true }], ['hide-show', [{ hidden: true }, 500, { hidden: false }]], ['theme and back', [turn, 700, back]]]
    go('Result', { kind: 'pending', size: 'lg', title: 'Waiting for your bank', text: 'A few seconds.' }, [['done', { kind: 'done', title: 'You are going', two: true }], ['fast', [{ kind: 'done' }, 120, { kind: 'error', title: 'No' }, 100, { kind: 'warning', two: true }]], ['size', { size: 'md', kind: 'done' }], ['none', { none: true }], ['none-back', [{ none: true, text: null }, 150, { none: false, text: 'Back' }]], ['icon', { icon: true, kind: 'error' }], ...page])
    go('Follow', { on: false, size: 'md', tone: 'blue' }, [['on', { on: true }], ['on-off', [{ on: true }, 130, { on: false }]], ['size', { size: 'lg', on: true }], ['small', { size: 'sm' }], ['tone', { tone: 'red' }], ['neutral on', [{ tone: 'neutral' }, 200, { on: true }]], ['disabled', { disabled: true }], ['words', { label: 'Подписаться', pressedLabel: 'Вы подписаны на это', undoLabel: 'x' }], ['noicon', { noicon: true }], ['surface', { surface: 'frosted' }], ...page])
    go('Themes', { value: 'light', size: 'md' }, [['value', { value: 'dark' }], ['null', { value: null }], ['null-system', [{ value: null }, 100, { value: 'system' }]], ['size', { size: 'lg' }], ['words', { words: true }], ['options', { options: ['light', 'dark'], value: 'dark' }], ['disabled', { disabled: true }], ['labels', { labels: { system: 'Автоматически', light: 'Светлая' }, words: true }], ...page])
    go('Weather', { t: 6, h: 8, d: 3, k: 0, c: 'rain', place: 'Bergen' }, [['minus', { t: -14, c: 'snow', k: 1 }], ['null', { t: null }], ['null-back', [{ t: null, h: 0, d: 0 }, 120, { t: 23, h: 12, d: 5, k: 2 }]], ['empty', { h: 0, d: 0 }], ['more', { h: 24, d: 7 }], ['night', { night: true, c: 'clear' }], ['locale', { locale: 'ar-EG' }], ['swap', { swap: true }], ['hour12', { hour12: false }], ['roll fast', [{ t: 31 }, 90, { t: 2 }, 90, { t: 118, unit: 'fahrenheit' }]], ['place', { place: 'Llanfairpwllgwyngyll by the sea', note: 'Looked up at nine' }], ...page])
    await all(open, 'one', list, { theme })
  }
}
const old = module.exports
module.exports = async (x) => { await old(x); const { all } = require('./h.cjs')
  const tap = (name) => (p) => p.getByRole('radio', { name }).or(p.getByRole('tab', { name })).first().click()
  const st = [['dark', tap('Dark')], ['dark light', [tap('Dark'), 120, tap('Light')]], ['compact', (p) => p.getByRole('button', { name: /Switch to/ }).click()], ['compact twice', [(p) => p.getByRole('button', { name: /Switch to/ }).click(), 90, (p) => p.getByRole('button', { name: /Switch to/ }).click()]], ['system', [tap('Dark'), 500, tap('System')]], ['os', (p) => p.emulateMedia({ colorScheme: 'dark' })]]
  await all(x.open, 'one', [['Own', {}, st.map(([n, s]) => [n, [].concat(s, (p) => p.mouse.move(880, 700))])]], {}) }
