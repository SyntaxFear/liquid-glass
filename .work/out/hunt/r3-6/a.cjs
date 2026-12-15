process.env.BARS='1'
const D=__dirname+'/', t=process.argv[2]||'main'
module.exports=async({open})=>{
  const p=await open('n-lb',{theme:'dark',nogl:true,height:1300})
  console.log(await p.evaluate(()=>[...document.querySelectorAll('[data-k]')].map(k=>k.dataset.k+': '+[...k.querySelectorAll('button')].map(b=>{const r=b.getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height)}).join(' ')).join('\n')))
  await p.screenshot({path:D+'lb-'+t+(process.env.PATCH||'')+'.png'})
}
