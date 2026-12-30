// node exrun.cjs <theme> <width> slugs… : opens every example with real glass, saves a picture
const S=require('/home/user/liquid-glass/.work/tools/scenes.cjs'),fs=require('fs')
process.env.DIR=__dirname
const [theme,width,...pre]=process.argv.slice(2)
const slugs=fs.readdirSync(__dirname).filter(f=>/^ex-.*tsx$/.test(f)).map(f=>f.slice(0,-4)).filter(f=>pre.some(p=>f.startsWith('ex-'+p+'-')))
S.run('main',slugs,async({open,ok})=>{for(const s of slugs){const p=await open(s+'/default',{theme,width:+width,height:620,wait:1500,nogl:!!process.env.NOGL});const wide=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);ok(s+' not wider',wide<=0,wide);await p.screenshot({path:`${__dirname}/${s}-${theme}-${width}.png`});await p.done()}})
