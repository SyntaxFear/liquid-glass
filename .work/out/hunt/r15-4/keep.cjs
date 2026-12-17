// builds once, keeps the pages in ./site (KEEP=1), later runs use it
const lib=require('./lab.cjs'),fs=require('fs'),path=require('path'),site=path.join(__dirname,'site'+(process.env.PATCH?'-fix':''))
const build=lib.build
lib.build=(t)=>{ if(process.env.KEEP||!fs.existsSync(site)){const o=build(t);fs.rmSync(site,{recursive:true,force:true});fs.cpSync(o,site,{recursive:true})} return site }
lib.app('main',require(path.resolve(process.argv[2])))
