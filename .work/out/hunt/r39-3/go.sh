#!/bin/bash
# go.sh <script> [REBUILD=1]: runs a script over my scenes, built once into ./built
cd /home/user/liquid-glass; export DIR=.work/out/hunt/r39-3
timeout 108 node -e "
const fs=require('fs'),lib=require('./.work/tools/lib.cjs'),S=require('./.work/tools/scenes.cjs'),H='./.work/out/hunt/r39-3/',t=process.env.TREE||'main',keep=H+'built'+(process.env.PATCH?'-p':'')+(t==='main'?'':'-'+t),f=process.argv[1],real=S.build
S.build=(a,b,c)=>{if(process.env.REBUILD||!fs.existsSync(keep)){const o=real(a,b,c);fs.rmSync(keep,{recursive:true,force:true});fs.cpSync(o,keep,{recursive:true})}return require('path').resolve(keep)}
if(f==='build'){S.build(t,['kit','shop','cook','work','call','more'].filter(x=>fs.existsSync(H+x+'.tsx')));process.exit()}
S.run(t,[],require(H+f+'.cjs'),{}).catch(e=>console.log('ERR',e.message.slice(0,900)))" $1 2>&1 | cut -c1-1500
