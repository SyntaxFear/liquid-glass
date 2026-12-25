const D='/home/user/liquid-glass/.work/out/hunt/r2-6/'
module.exports = async ({ open, ok }) => {
 let p = await open('scene:meters', { theme:'dark', nogl: true })
 for (const v of ['0','1','99.6','100','150','-20','NaN']) { await p.click(`[data-v="${v}"]`); await p.waitForTimeout(900); console.log(v, await p.evaluate(() => JSON.stringify([...document.querySelectorAll('[role=progressbar]')].map(e => [e.getAttribute('aria-valuenow'), e.getAttribute('aria-valuetext'), [...e.querySelectorAll('[aria-hidden]')].map(x=>x.innerText).filter(Boolean)[0]?.replace(/\s+/g,'').slice(0,20)])))); if (['150','-20','NaN','99.6'].includes(v)) await p.locator('main').screenshot({ path: D+`b-m${v}.png` }) }
 await p.context().close()
 p = await open('scene:table', { theme:'dark', nogl: true })
 const shot = (n) => p.locator('main').screenshot({ path: D+`b-${n}.png` })
 const st = () => p.evaluate(() => [...document.querySelectorAll('tbody tr')].map(r => r.innerText.replace(/\s+/g,' ').slice(0,40)).join(' | '))
 await p.getByRole('button',{name:'Columns'}).click(); await p.waitForTimeout(500); await shot('cols'); await p.getByRole('menuitemcheckbox',{name:'Note'}).click(); await p.waitForTimeout(500); await shot('cols2'); await p.keyboard.press('Escape'); await p.waitForTimeout(400)
 await p.getByRole('button',{name:'Amount'}).click(); await p.waitForTimeout(500); console.log('sort', await st()); await p.getByRole('button',{name:'Amount'}).click(); await p.waitForTimeout(500); console.log('desc', await st()); 
 await p.locator('tbody input').nth(1).click(); await p.locator('tbody input').nth(4).click({ modifiers:['Shift'] }); await p.waitForTimeout(500); await shot('chosen')
 await p.getByRole('textbox').fill('zzz'); await p.waitForTimeout(500); await shot('nomatch')
 await p.getByRole('button',{name:'Clear the filter'}).last().click(); await p.waitForTimeout(400); await p.getByRole('button',{name:/Details of/}).first().click(); await p.waitForTimeout(500); await shot('detail')
 await p.getByRole('button',{name:'Next page'}).click(); await p.waitForTimeout(500); await shot('page2')
 await p.context().close()
}
