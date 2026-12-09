const L=require('/home/user/liquid-glass/.work/tools/lib.cjs'); const [out,cols,w,...f]=process.argv.slice(2)
L.launch().then(async b=>{await L.montage(b,out,+cols,+w,f.map(x=>[x,x]));await b.close()})
