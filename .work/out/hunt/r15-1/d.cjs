module.exports = async ({ open }) => { let p
 for (let k=0;k<2;k++) {
  p = await open('AllDay', { nogl: true, wait: 2500 }); const v = () => p.evaluate(() => new FormData(document.querySelector('#f')).get('d') + ' focus ' + (document.activeElement.getAttribute('role') ?? document.activeElement.tagName)); const b = await p.locator('[data-reel=month]').boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.wheel(0, 120); await p.waitForTimeout(1500); console.log(await v()); for (let i = 0; i < 2; i++) { await p.getByRole('switch').click(); await p.waitForTimeout(1200); console.log(await v()) } await p.click('[type=reset]'); await p.waitForTimeout(1000); console.log('reset', await v()); await p.context().close()
}
}
