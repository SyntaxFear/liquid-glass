
const L = require('/home/user/liquid-glass/.work/tools/lib.cjs'); const [out,c,w,...f]=process.argv.slice(2); (async()=>{const b=await L.launch(); await L.montage(b,out,+c,+w,f.map(x=>[x.replace('.png',''),x])); await b.close()})()
