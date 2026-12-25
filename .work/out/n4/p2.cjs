const T=process.argv[2],D=__dirname
module.exports=async({open,ok})=>{
 for(const theme of ['light','dark'])for(const phone of [true,false])for(const d of ['glass-carousel-basic','glass-carousel-vertical','car&n=5']){const o={theme,phone,width:900,height:760,deviceScaleFactor:1};const p=await open(d,o);await p.waitForTimeout(3000);await p.screenshot({path:`${D}/px/${T}-${d.replace(/\W/g,'_')}-${theme}${phone?'-390':'-900'}.png`});await p.context().close()}
}
