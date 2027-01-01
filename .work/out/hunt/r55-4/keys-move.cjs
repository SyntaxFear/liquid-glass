module.exports = async ({ p, st, K, to }) => {
  await st('room', async () => { await to(/BUTTON Study/); await K('Enter') })
  await st('look', async () => { await to(/Look at all/); await K('Enter') }, 1100)
  await st('next', () => K('ArrowRight'))
  await st('esc', () => K('Escape'))
  await st('cost', async () => { await p.getByRole('tab').first().focus(); await K('End') })
  await st('cost2', async () => { await K('ArrowLeft', 'Enter') }, 900)
  await st('candles', async () => { await p.getByRole('slider', { name: 'Diesel' }).focus(); await K('End', 'ArrowLeft', 'Home') })
}
