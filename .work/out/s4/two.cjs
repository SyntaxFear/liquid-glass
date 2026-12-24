const T=process.env.TAG,fs=require('fs');const L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
const m=(o)=>'sheet&w=300&m='+encodeURIComponent(JSON.stringify(o))
module.exports=async({open,browser})=>{const sh={6:[],8:[]}
 for(const theme of ['light','dark']){
 for(const [n,o] of [[6,{Toolbar:[{orientation:'vertical',size:'sm'},{orientation:'vertical'},{orientation:'vertical',size:'lg'},{}]}],[8,{Questionnaire:[{},{disabled:true}]}]]){const p=await open(m(o),{width:n==6?1360:700,height:n==6?200:420,theme});const f=`${__dirname}/t-${T}-${n}-${theme}.png`;await p.screenshot({path:f});sh[n].push([theme,f]);await p.context().close()}}
 for(const n in sh){await L.montage(browser,`${__dirname}/${n}-${T}.png`,1,n==6?1360:700,sh[n]);for(const [,f] of sh[n])fs.unlinkSync(f)}}
