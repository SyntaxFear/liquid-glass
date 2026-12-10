const fs=require('fs'),path=require('path')
module.exports=async({open,ok})=>{const only=process.env.ONLY.split(','),T=(process.env.THEME||'dark').split(',')
 for(const l of fs.readFileSync(__dirname+'/sheets.txt','utf8').split('\n').filter(Boolean)){const [name,cols,w,ids]=l.split(';'); if(!only.includes(name))continue
 for(const theme of T){const list=ids.split(',').filter(i=>fs.existsSync(path.join(process.env.ROOT||path.join(__dirname,'../../../..'),'src/docs/demos',i+'.tsx'))); const t0=Date.now()
  let p; try{p=await open(list.join(','),{theme,width:cols*w,height:900})}catch(e){ok(name+theme,false,e.message.slice(0,200));continue}
  await p.addStyleTag({content:`main{max-width:none!important;display:grid!important;grid-template-columns:repeat(${cols},minmax(0,1fr));gap:4px!important;padding:4px!important}main>section{min-height:0!important;padding:22px 10px 12px!important}main>section::before{content:attr(data-stage);position:absolute;top:2px;left:6px;font:10px sans-serif;color:#f0f}`})
  const h=await p.evaluate(()=>document.querySelector('main').scrollHeight); await p.setViewportSize({width:cols*w,height:Math.min(3000,h+8)})
  await p.waitForTimeout(+process.env.WAIT||6000)
  await p.screenshot({path:`${__dirname}/${process.env.OUT||'m'}-${name}-${theme}.png`}); console.log(name,theme,h,Date.now()-t0,'ms'); await p.context().close()}}}
