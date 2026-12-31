// Back through the pictures from one far down: the first of a row out of sight is the one at the end of the row
module.exports=async({open,ok})=>{for(const s of (process.env.S||'Wrapper WrapperX Clip Masonry').split(' '))for(const [w,touch] of [[1280,false],[390,true]]){const p=await open('side/'+s,{nogl:true,width:w,height:800,wait:500,touch});
await p.getByRole('button',{name:'View 24',exact:true}).click();await p.waitForTimeout(700);const n=+process.env.STEPS||12;for(let i=0;i<n;i++){await p.keyboard.press('ArrowLeft');await p.waitForTimeout(160)}await p.waitForTimeout(600);await p.keyboard.press('Escape');await p.waitForTimeout(1200)
const r=await p.evaluate(()=>({main:document.querySelector('main').scrollLeft,win:scrollX,y:Math.round(scrollY),h1:Math.round(document.querySelector('h1').getBoundingClientRect().left),f:document.activeElement.querySelector?.('img')?.alt}))
if(process.env.PICS)await p.screenshot({path:`${__dirname}/side-${s}-${w}.png`})
ok(`${s} ${w}`,r.h1>0,JSON.stringify(r));await p.done()}}
