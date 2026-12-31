module.exports=async({open,ok})=>{const n=process.env.APP;const p=await open('gl/'+n,{width:n==='Fest'?390:1000,height:760,theme:process.env.THEME,wait:4000,quiet:true});
if(n==='Pod'){await p.getByText('The lamp in the hall 1',{exact:true}).click();await p.waitForTimeout(4000)}
await p.screenshot({path:`${__dirname}/pic/gl-${n}${process.env.PATCH?'-p':''}.png`});await p.done()}
