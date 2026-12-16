module.exports=async({open})=>{ for(const theme of ['light','dark']){
 const p=await open('glass-message-basic',{phone:true,theme}); await p.locator('[data-glass-message-bubble]').nth(0).tap(); await p.waitForTimeout(1500)
 const t=p.locator('[data-glass-message]').first().locator('.bottom-full'); console.log(await t.evaluate(e=>{const o=[];for(let x=e;x&&x.tagName!='MAIN';x=x.parentElement){const c=getComputedStyle(x);o.push([c.backdropFilter,c.backgroundColor,c.opacity,c.willChange,c.isolation,c.zIndex].join(' '))}return o.join('\n')+JSON.stringify(e.getBoundingClientRect())+JSON.stringify(document.querySelector('[data-glass-message-name]').getBoundingClientRect())}))
 await p.screenshot({path:__dirname+'/tap-'+theme+'.png',clip:{x:30,y:20,width:260,height:110}}); await p.context().close()}
}
