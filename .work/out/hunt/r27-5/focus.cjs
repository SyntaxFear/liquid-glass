module.exports = async ({ open, ok, settle }) => {
  for (let i = 0; i < 2; i++) { const p = await open('focus/Board', { nogl: true }); await p.getByRole('button', { name: /mina/ }).focus(); await p.evaluate(() => window.score('mina', 1300)); await settle(p, 600); const on = await p.evaluate(() => document.activeElement.textContent); ok('the focus goes onto the step with its row', /mina/.test(on), on); await p.done() }
}
