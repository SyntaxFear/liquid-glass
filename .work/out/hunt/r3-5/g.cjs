const D=__dirname+'/'
module.exports = async ({ open }) => { let p
 const shot=(k)=>p.screenshot({path:D+`g-${k}.png`})
 p=await open('glass-calendar-range',{theme:'dark',nogl:true}); const d=(n)=>p.locator('[data-value="2027-05-'+n+'"]').first(); await d(20).click(); await p.waitForTimeout(200); await d(27).hover(); await p.waitForTimeout(300); await shot('cr1'); await d(27).click(); await p.waitForTimeout(500); await shot('cr2'); await p.keyboard.press('PageDown'); await p.waitForTimeout(500); await shot('cr3'); await p.context().close()
 p=await open('glass-calendar-basic',{theme:'dark',nogl:true}); await p.locator('button',{hasText:/20\d\d/}).first().click(); await p.waitForTimeout(500); await shot('cy'); await p.context().close()
 p=await open('glass-listbox-multiple',{theme:'dark',nogl:true}); await p.locator('[role=option]').nth(1).click(); await p.locator('[role=option]').nth(3).click(); await p.waitForTimeout(300); await shot('lm'); await p.context().close()
 p=await open('glass-tree-view-checkboxes',{theme:'dark',nogl:true}); await p.locator('[role=treeitem]').nth(1).click(); await p.keyboard.press('Space'); await p.waitForTimeout(300); await shot('tc'); await p.context().close()
 p=await open('glass-event-calendar-month',{theme:'dark',nogl:true}); await shot('em'); await p.context().close()
 p=await open('glass-event-calendar-basic',{theme:'dark',nogl:true,phone:true}); await shot('ep'); await p.getByText('Month',{exact:true}).first().tap(); await p.waitForTimeout(700); await shot('epm'); await p.context().close()
 p=await open('scene:tableStack',{theme:'dark',nogl:true,phone:true}); await shot('tsp'); await p.context().close()
 p=await open('scene:lists',{theme:'dark',nogl:true,phone:true}); await p.screenshot({path:D+'g-lists.png',fullPage:true}); await p.context().close()
}