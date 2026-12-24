const {run,D}=require('./h.cjs'),fs=require('fs'),lib=require('/home/user/liquid-glass/.work/tools/lib.cjs')
const ids=fs.readFileSync(D+'/ids.txt','utf8').trim().split('\n')
const kind=process.argv[2]
fs.mkdirSync(D+'/pics',{recursive:true})
run(async({open})=>{const t=Date.now();for(const d of ids){const f=`${D}/pics/${kind}-${d}.png`;if(fs.existsSync(f))continue;if(Date.now()-t>88000){console.log('MORE');break}
 let h;try{h=await open(d,{gl:true,phone:kind==='phone'});await h.wait(500);const o=await h.over();if(o>1)console.log('WIDE',d,o);await h.p.locator('main').screenshot({path:f})}catch(e){console.log('ERR',d,e.message.slice(0,200))}await h?.close()}})
