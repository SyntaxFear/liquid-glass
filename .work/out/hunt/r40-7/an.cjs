const o=require('./most.json');const base={};
for(const w in o)for(const k in o[w]){const [at,c]=k.split('|');const r=o[w][k];if(r.page>0)console.log('PAGE',w,k,r.page, );
 for(const n in r){if(n==='page'||n==='ref')continue;const x=r[n],b=o[w][at+'|'][n];if(!x.w)continue
  if(/fixed|absolute|hidden/.test(c))continue
  const lim=(at==='grid')?(x.pw-12)/2*(c==='col-span-2'?2.2:1):x.pw
  if(x.w>lim+1&&!(b.w>lim+1&&x.w<=b.w))(base['WIDE '+n]??=[]).push(`${w} ${k} w=${x.w} lim=${Math.round(lim)} base=${b.w}`)
  if(x.over>b.over+2)(base['OVER '+n]??=[]).push(`${w} ${k} ${b.over}→${x.over}`)
  if(x.bes<-1&&b.bes>=-1)(base['PUSH '+n]??=[]).push(`${w} ${k} ${x.bes}`)
  if(x.lost>b.lost)(base['LOST '+n]??=[]).push(`${w} ${k} ${b.lost}→${x.lost}`)
 }}
for(const k in base)console.log(k,base[k].length,'::',base[k].slice(0,7).join(' ; '))
console.log('--- props at 1280 block');
const chk={'rounded-xl':'rad','shadow-none':'sh','text-sm':'fs','text-lg':'fs','font-semibold':'fw','text-neutral-500':'col','bg-white':'bg','opacity-50':'op','z-10':'z','p-6':'pad','w-64':'w','w-1/2':'w','sm:w-80':'w','w-full max-w-sm':'w','max-w-md':'w','w-full':'w','w-fit':'w','self-end':'r','mt-4':'top'}
for(const c in chk){const at=c==='self-end'?'col':'block';const r=o[1280][at+'|'+c];console.log(c,'ref',r.ref[chk[c]],'|',Object.keys(r).filter(n=>!['page','ref'].includes(n)).map(n=>n+':'+r[n][chk[c]]).join(' '))}
