const {page}=require('./h.cjs')
module.exports=async(k)=>{const p=await page(k,'z-filt',{reduced:true});await p.watch('[data-stage] span:has(>[data-glass-chip])>button','xo');await p.press(p.locator('[data-stage] button[aria-label*="emove"]').first());await p.tick(500);await p.got('first goes',{log:false});await p.context().close()}
