// node mk.cjs <tree>: dev build + server HTML of every demo, kept in site-<tree>
process.env.SSR='1'; const fs=require('fs'); const L=require('../r4-7/lab.cjs'); const t=process.argv[2]
if(process.env.X) process.env.EXTRA='../r6-6/'+process.env.X
const out=L.build(t); fs.rmSync(__dirname+'/site-'+t,{recursive:true,force:true}); fs.cpSync(out,__dirname+'/site-'+t,{recursive:true}); console.log('built'); process.exit(0)
