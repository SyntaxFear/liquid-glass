process.env.BARS='1'
module.exports=async({open,ok})=>{
 const snap=()=>{const r=(s)=>[...document.querySelectorAll(s)].map(e=>{const b=e.getBoundingClientRect();return [b.left,b.top,b.width].map(x=>+x.toFixed(2))});return JSON.stringify({f:r('[data-fixed]'),flow:r('[data-flow]'),t:r('[data-slot$=toaster],[data-toaster]'),y:scrollY})}
 for(const h of [1]){
 const p=await open('over',{theme:'dark',nogl:true,width:1000,height:800})
 console.log('root',await p.evaluate(()=>[innerWidth,document.documentElement.clientWidth]))
 await p.evaluate(()=>scrollTo(0,60)); await p.waitForTimeout(300)
 const base=await p.evaluate(snap)
 for(const n of ['Dialog','Sheet','Side','Popover','Leave','Alert','LongDialog','Tour']){
  await p.getByRole('button',{name:n,exact:true}).first().click(); 
  let diff=new Set()
  for(let i=0;i<12;i++){const s=await p.evaluate(snap); if(s!==base)diff.add(s); await p.waitForTimeout(50)}
  await p.waitForTimeout(400); await p.screenshot({path:`a-${n}.png`})
  await p.keyboard.press('Escape')
  for(let i=0;i<14;i++){const s=await p.evaluate(snap); if(s!==base)diff.add(s); await p.waitForTimeout(50)}
  await p.waitForTimeout(300)
  const left=await p.evaluate(()=>({f:document.activeElement?.textContent?.slice(0,20),st:document.documentElement.getAttribute('style'),d:document.querySelectorAll('[role=dialog],[role=alertdialog]').length}))
  console.log(n,diff.size?[base,...diff].slice(0,3):'still',JSON.stringify(left))
 }}
}
