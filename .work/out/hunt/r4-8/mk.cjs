const fs=require('fs');fs.rmSync('tsx',{recursive:true,force:true});fs.mkdirSync('tsx')
const start=/^(import|const|let|function|export|await|type|return|if|async|var|\w+[.(])/
for(const f of fs.readdirSync('snip')){const L=fs.readFileSync('snip/'+f,'utf8').split('\n')
 if(!/import|</.test(L.join('\n'))||/^(npx|pnpm|npm|\{|\.|@|git|curl|Add )/.test(L[0])){console.log('skip',f,'|',L[0].slice(0,70));continue}
 const imp=[],body=[];let jsx=false,inImp=false
 for(const l of L){
  if(inImp){imp.push(l);if(/from ['"]/.test(l))inImp=false;continue}
  if(/^import /.test(l)){if(jsx){body.push('</>)');jsx=false}imp.push(l);if(!/['"]/.test(l))inImp=true;continue}
  if(!jsx&&/^<\/?[A-Za-z>]/.test(l)){body.push(';void (<>');jsx=true}
  else if(jsx&&start.test(l)){body.push('</>)');jsx=false}
  body.push(jsx?l.replace(/^\/\/.*/,''):l)}
 if(jsx)body.push('</>)')
 const exp=body.some(l=>/^export /.test(l))
 fs.writeFileSync('tsx/'+f.replace('.txt','.tsx'),[...imp,...(exp?body:['export async function Demo() {',...body,'}'])].join('\n'))}
fs.writeFileSync('tsconfig.json',JSON.stringify({extends:'/home/user/liquid-glass/tsconfig.json',include:['tsx/*.tsx','/home/user/liquid-glass/src/docs/demos/*.tsx','/home/user/liquid-glass/src/vite-env.d.ts'],compilerOptions:{noUnusedLocals:false,noUnusedParameters:false,baseUrl:'/home/user/liquid-glass',paths:{'@/*':['./src/*'],'#/*':['./src/*'],'react':['./node_modules/@types/react'],'react/jsx-runtime':['./node_modules/@types/react/jsx-runtime'],'@ui-sdk/*':['./node_modules/@ui-sdk/*'],'*':['./node_modules/*']},ignoreDeprecations:'6.0',typeRoots:['/home/user/liquid-glass/node_modules/@types']}}))
