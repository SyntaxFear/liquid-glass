const fs=require('fs');const D='/home/user/liquid-glass/.work/trees/docs3/.output/public/docs/'
const S='font-picker shortcut-recorder lyrics testimonial user-menu receipt onboarding-checklist quick-look world-clock card-input pricing-table candlestick-chart like-button scatter-plot virtual-list'.split(' ')
fs.mkdirSync('ex',{recursive:true});const names=[]
for(const s of S){const m=fs.readFileSync(D+s+'.md','utf8');let i=0;for(const b of m.matchAll(/```tsx\n([\s\S]*?)```/g)){if(!/export default/.test(b[1]))continue;const n=`${s}-${++i}`;fs.writeFileSync(`ex/${n}.tsx`,b[1]);names.push(n)}}
console.log(names.join(' '));fs.writeFileSync('ex/names.json',JSON.stringify(names))
fs.writeFileSync('ex/font-picker-1.cjs',`const N=require('./names.json');module.exports=async({open,ok,settle})=>{const only=process.env.ONLY?.split(',');for(const n of N){if(only&&!only.some(o=>n.startsWith(o)))continue;for(const theme of ['light','dark']){const p=await open(n+'/default',{theme,wait:2200,width:760,height:620});await p.screenshot({path:__dirname+'/'+n+'-'+theme+'.png'});await p.done()}}ok('shown',true)}`)
