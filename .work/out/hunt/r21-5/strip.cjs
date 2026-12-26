for (const f of process.argv.slice(2)) console.log('=====',f,'\n'+require('fs').readFileSync(f,'utf8').replace(/```tsx\n(?:'use client'|import)[\s\S]*?```/g,m=>/export default/.test(m)?'[demo]':m))
