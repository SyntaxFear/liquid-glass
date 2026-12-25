process.env.BARS='1'
module.exports=async({open,ok})=>{const p=await open('glass-tour-basic',{nogl:true,width:700,height:600});ok('tour opens',true);await p.context().close();
const q=await open('glass-menu-basic',{nogl:true,forcedColors:'active',width:600});await q.locator('[data-stage] [aria-haspopup]').first().focus();await q.keyboard.press('Enter');await q.waitForTimeout(700);await q.screenshot({path:__dirname+'/fc-menu.png'});await q.context().close()
const r=await open('glass-dialog-basic',{forcedColors:'active',width:600,height:500});await r.locator('[data-stage] button').first().click();await r.waitForTimeout(700);await r.screenshot({path:__dirname+'/fc-dialog.png'});await r.context().close()}
