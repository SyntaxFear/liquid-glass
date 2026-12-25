module.exports=async({open,ok})=>{ const D=__dirname+'/'
 for(const theme of ['light','dark']){
  let p=await open('glass-navigation-menu-basic',{theme}); await p.locator('[data-stage] button').first().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(1500); for(let i=0;i<8;i++){ if(await p.evaluate(()=>/after:absolute/.test(document.activeElement.className)))break; await p.keyboard.press('Tab')} await p.waitForTimeout(500); await p.screenshot({path:D+`nav-${theme}.png`}); await p.context().close()
  p=await open('glass-action-bar-photos',{theme}); await p.keyboard.press('Tab'); await p.waitForTimeout(400); await p.screenshot({path:D+`photos-${theme}.png`}); await p.context().close()
  p=await open('glass-image-cropper-basic',{theme}); await p.locator('button[aria-label=Rotate]').hover(); await p.waitForTimeout(2000); await p.screenshot({path:D+`crop-${theme}.png`}); await p.context().close()
  p=await open('glass-video-player-basic',{theme}); await p.locator('button[aria-label^=Options]').hover(); await p.waitForTimeout(2000); await p.screenshot({path:D+`video-${theme}.png`}); await p.context().close()
 } }
