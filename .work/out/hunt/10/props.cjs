const {parse}=require('/home/user/liquid-glass/node_modules/.pnpm/@babel+parser@7.29.8/node_modules/@babel/parser');const fs=require('fs'),path=require('path')
const K='/home/user/liquid-glass/src/components/liquid-glass';const files=[...fs.readdirSync(K).filter(f=>f.endsWith('.tsx')).map(f=>path.join(K,f)),...fs.readdirSync(K+'/controls').filter(f=>f.endsWith('.tsx')).map(f=>path.join(K,'controls',f))]
const types={},comps=[],exported={}
const src={};const fileOf=(x)=>Object.keys(src).find(k=>src[k]===x)
for(const f of files){const s=fs.readFileSync(f,'utf8');src[f]=s;const ast=parse(s,{sourceType:'module',plugins:['typescript','jsx'],attachComment:true});
 const t=n=>s.slice(n.start,n.end)
 for(const n0 of ast.program.body){const ex=n0.type==='ExportNamedDeclaration';const n=ex?n0.declaration:n0;if(!n)continue
  if(n.type==='TSTypeAliasDeclaration')types[n.id.name]??=types[f+n.id.name]={node:n.typeAnnotation,s,f};if(n.type==='TSTypeAliasDeclaration')types[f+n.id.name]={node:n.typeAnnotation,s,f}
  if(n.type==='TSInterfaceDeclaration')types[n.id.name]??={node:{type:'TSTypeLiteral',members:n.body.body,ext:n.extends},s,f}
  if(ex){const add=(name,fn)=>{const p=fn.params[0];comps.push({name,f:path.basename(f),p,s,line:n.loc.start.line})}
   if(n.type==='FunctionDeclaration'&&n.id&&/^[A-Z]/.test(n.id.name))add(n.id.name,n)
   if(n.type==='VariableDeclaration')for(const d of n.declarations){let i=d.init;while(i&&i.type==='CallExpression')i=i.arguments[0];if(i&&/Function/.test(i.type)&&/^[A-Z]/.test(d.id.name))add(d.id.name,i)}}
 }}
const jsdoc=m=>{const c=(m.leadingComments||[]).slice(-1)[0];return c?c.value.replace(/\s*\*\s*/g,' ').trim():''}
function members(n,s,depth=0,seen=new Set()){const out={props:{},ext:[]};if(!n)return out
 const merge=o=>{Object.assign(out.props,{...o.props,...out.props});out.ext.push(...o.ext)}
 if(n.type==='TSTypeLiteral'){for(const m of n.members){if(m.key)out.props[m.key.name??m.key.value]={type:s.slice((m.typeAnnotation?.typeAnnotation??m).start,(m.typeAnnotation?.typeAnnotation??m).end),opt:!!m.optional,doc:jsdoc(m)}}}
 else if(n.type==='TSIntersectionType'||n.type==='TSUnionType')n.types.forEach(x=>merge(members(x,s,depth+1,seen)))
 else if(n.type==='TSParenthesizedType')merge(members(n.typeAnnotation,s,depth+1,seen))
 else if(n.type==='TSTypeReference'){const name=s.slice(n.typeName.start,n.typeName.end);const a=(n.typeParameters?.params||[]);
  if(['Omit','Pick'].includes(name)){const o=members(a[0],s,depth+1,seen);const keys=[...s.slice(a[1].start,a[1].end).matchAll(/'([^']+)'/g)].map(x=>x[1]);if(name==='Omit'){keys.forEach(k=>delete o.props[k]);merge(o);out.ext=out.ext.map(e=>e+' -'+keys.join(','))}else{for(const k of keys)out.props[k]=o.props[k]??{type:'Pick '+s.slice(a[0].start,a[0].end),opt:true,doc:''}}}
  else if(['Partial','Readonly','Required'].includes(name))merge(members(a[0],s,depth+1,seen))
  else if((types[fileOf(s)+name]??types[name])&&!seen.has(name)){seen.add(name);const T=types[fileOf(s)+name]??types[name];merge(members(T.node,T.s,depth+1,seen))}
  else out.ext.push(s.slice(n.start,n.end))}
 else out.ext.push(s.slice(n.start,n.end))
 return out}
const res={}
for(const c of comps){const {p,s}=c;const r={file:c.f,line:c.line,props:{},ext:[],defaults:{},rest:false};if(p){const m=members(p.typeAnnotation?.typeAnnotation,s);r.props=m.props;r.ext=m.ext;if(p.type==='ObjectPattern')for(const q of p.properties){if(q.type==='RestElement')r.rest=true;else{const k=q.key.name??q.key.value;r.used??=[];r.used.push(k);if(q.value.type==='AssignmentPattern')r.defaults[k]=s.slice(q.value.right.start,q.value.right.end)}}}
 res[c.name]=r}
fs.writeFileSync(__dirname+'/props.json',JSON.stringify(res,null,1))
if(require.main===module)for(const[n,r]of Object.entries(res)){console.log(`\n${n} [${r.file}:${r.line}] rest=${r.rest} ext=${r.ext.join(' & ').replace(/\s+/g,' ').slice(0,160)}`);console.log('  '+Object.entries(r.props).map(([k,v])=>`${k}${v.opt?'?':''}:${v.type.replace(/\s+/g,' ').slice(0,70)}${r.defaults[k]!==undefined?'='+r.defaults[k].slice(0,30):''}`).join(' · '))}
