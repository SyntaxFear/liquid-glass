module.exports = ({ p, B, A, w }) => [
  async () => { await B('Accept all').click(); await w(1500) },
  async () => { await p.getByText('Heating').first().click(); await B('Apps').click() },
  async () => { await p.keyboard.press('Escape'); await w(800); await A('Projects').click(); await w(500); await p.getByRole('radio', { name: /coast/ }).click(); await w(900); await p.getByRole('radio', { name: /coast/ }).click(); await B('Cookies').click() },
  async () => { await p.keyboard.press('Escape'); await w(600); await A('Moving').click(); await p.getByRole('textbox', { name: 'Your name' }).fill('L'); const s = p.getByRole('combobox', { name: /Street/ }); await s.click(); await s.pressSequentially('mar'); await w(900) },
  async () => { await p.getByRole('option').first().click(); await w(900); await B('Move my contract').click(); await w(2600) },
]
