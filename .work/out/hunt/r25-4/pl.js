// The ordinary places and languages of one file's scenes: Sp, Dl, Sh, Co.
const lint=require('./lint.js'),D=__dirname+'/pics/'
module.exports=async({open},n,{langs=['de','ka'],rtl,skip=[]}={})=>{
 const say=async(p,w)=>{const l=await lint(p);console.log('LINT',n,w,l.length?'\n   '+l.join('\n   '):'clean')}
 for(const lang of langs) for(const width of [1280,390]){ const p=await open(n+'/Sp',{nogl:true,lang,width,height:900,dir:lang==='ar'?'rtl':'ltr',theme:lang===langs[0]?'light':'dark',wait:500}); await p.locator('[data-spot=tab]').getByText('Second').last().click(); await p.waitForTimeout(500); await say(p,`${lang} ${width}`); await p.screenshot({path:`${D}${n}-${lang}-${width}.png`,fullPage:true}); await p.done() }
 for(const s of ['Dl','Sh','Co'].filter(s=>!skip.includes(s))) for(const width of [1000,390]){ const p=await open(n+'/'+s,{nogl:true,lang:langs[1]??langs[0],width,theme:'light',wait:400}); if(s!=='Co'){await p.getByRole('button',{name:/^Open/}).click(); await p.waitForTimeout(900)} await say(p,`${s} ${width}`); await p.screenshot({path:`${D}${n}-${s}-${width}.png`}); await p.done() }
}
