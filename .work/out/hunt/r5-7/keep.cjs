// node keep.cjs build <tree> | node keep.cjs <tree> <script>
const fs=require('fs'),path=require('path'),lib=require('./lab.cjs'),dist=(t)=>path.join(__dirname,'dist-'+t)
const [a,b]=process.argv.slice(2)
if(a==='build'){const out=lib.build(b);fs.rmSync(dist(b),{recursive:true,force:true});fs.cpSync(out,dist(b),{recursive:true});console.log('built',b)}
else{lib.build=()=>dist(a);lib.run(a,require(path.resolve(b)))}
