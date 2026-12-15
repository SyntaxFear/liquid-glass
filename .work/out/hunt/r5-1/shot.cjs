// pictures of what was found, with glass
const T=process.argv[2]
module.exports=async({open})=>{
 const go=async(p,s,f,wait=2500)=>{await p.evaluate(s=>window.show({ids:[],...s}),s);await p.waitForTimeout(wait);await p.screenshot({path:`${__dirname}/p-${T}-${f}.png`});
  console.log(f,await p.evaluate(()=>[...document.querySelectorAll('.zz')].slice(0,6).map(e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round).join(',')}).join(' | ')))}
 const ph=await open('mx',{phone:true,theme:'dark'})
 for(const [id,k] of [['Dialog','w-[32rem]'],['Dialog','w-[40rem]'],['Alert','w-[28rem]'],['Sheet','w-[40rem]'],['SheetRight','w-[28rem]']])await go(ph,{pop:id,k},`${id}-${k.replace(/\W/g,'')}`)
 await ph.context().close()
 const w=await open('mx',{theme:'dark',width:680,height:900})
 for(const [ids,k,c] of [[['SlideToConfirm','StatGroup','Stepper','Accordion'],'w-fit','block'],[['NavigationMenu','Menubar','TabBar'],'max-w-full','block'],[['NavigationMenu','Menubar','TabBar'],'mx-auto max-w-md','block'],[['Carousel'],'w-60','block'],[['DateRangePicker','DateTime','ColorPanel','Input'],'','rowText'],[['DateRangePicker','DateTime','DatePicker','Input'],'','label560']])await go(w,{ids,k,c},`${ids[0]}-${k.replace(/\W/g,'')}-${c}`,3500)
}
