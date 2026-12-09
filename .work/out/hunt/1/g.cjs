process.env.BARS='1'
module.exports = async ({ open }) => {
  for (const [d, s] of [['glass-listbox-glass', '[role=listbox]'], ['glass-kanban-basic', '[data-sortable-zone] ul'], ['glass-tree-view-basic', '[role=tree]'], ['glass-rich-text-editor-basic', '[contenteditable]']]) { const p = await open(d, { nogl: true, height: 600 }); await p.evaluate(() => { document.body.style.paddingBottom = '2000px' }); const b = await p.locator(s).first().boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2)
    const t = async () => { await p.mouse.wheel(0, 100); await p.waitForTimeout(300); return p.evaluate(() => scrollY) }
    const a = await t(); await p.addStyleTag({ content: `${s}{overscroll-behavior:auto!important}` }); await p.waitForTimeout(900); console.log(d, 'as it is', a, 'without contain', await t()); await p.context().close() }
}
