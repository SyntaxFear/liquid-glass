// OUT=name SC="a/Frame&part=x&f=Popover" ; STEPS module: steps.cjs exports {key: async (p, settle, shot)=>{}}
const L=require('../../../tools/lib.cjs'), fs=require('fs'), path=require('path')
const S=require('./steps.cjs')
const keys=process.env.K.split(','), MODES=(process.env.M??'gl-light,gl-dark,no-light,no-dark').split(',')
module.exports = async ({ open, ok, settle, browser }) => {
  for (const k of keys) {
    const s=S[k]; const pics=[]
    for (const m of MODES) {
      const [g,theme]=m.split('-'); const p=await open(s.at,{nogl:g==='no',theme,width:s.width??760,height:s.height??640,touch:s.touch,wait:g==='no'?600:1100,timeout:20000, dir:s.dir})
      const t=(ms)=>settle(p,g==='no'?ms:ms*1.6+300); let n=0
      const shot=async(name)=>{const f=path.join(__dirname,`.p-${k}-${m}-${n++}.png`); await p.screenshot({path:f}); pics.push([`${k} ${m} ${name}`,f])}
      try { await s.run(p,t,shot) } catch(e){ ok(`${k} ${m}`,false,e.message.slice(0,400)); await shot('FAILED') }
      await p.done()
    }
    const per=pics.length/MODES.length; const out=path.join(__dirname,`sheet-${k}${process.env.SUF??""}.png`)
    await L.montage(browser,out,Math.max(1,Math.round(per)),s.w??420,pics); pics.forEach(([,f])=>fs.rmSync(f,{force:true})); console.log(out)
  }
}
