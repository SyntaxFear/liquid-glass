const ts=require('/opt/node-tools/node_modules/typescript/lib/typescript.js'),fs=require('fs'),path=require('path')
const R='/home/user/liquid-glass/',K=R+'src/components/liquid-glass/',D=R+'src/docs/demos/'
const files=[...fs.readdirSync(K).filter(f=>/tsx?$/.test(f)).map(f=>K+f),...fs.readdirSync(K+'controls').filter(f=>/tsx?$/.test(f)).map(f=>K+'controls/'+f)]
const demos=fs.readdirSync(D).map(f=>D+f)
const prog=ts.createProgram([...files,...demos],{target:9,jsx:4,module:99,moduleResolution:100,paths:{'#/*':[R+'src/*'],'@/*':[R+'src/*']},allowImportingTsExtensions:true,noEmit:true,skipLibCheck:true,strict:true,lib:['lib.es2022.d.ts','lib.dom.d.ts','lib.dom.iterable.d.ts'],typeRoots:[R+'node_modules/@types'],types:['react']})
const ck=prog.getTypeChecker(),X={}
for(const f of files){const s=prog.getSourceFile(f),m=ck.getSymbolAtLocation(s);if(!m)continue
 for(const e of ck.getExportsOfModule(m)){if(!/^[A-Z]/.test(e.name)||X[e.name])continue
  const sym=e.flags&ts.SymbolFlags.Alias?ck.getAliasedSymbol(e):e;const d=sym.valueDeclaration;if(!d)continue
  const t=ck.getTypeOfSymbolAtLocation(sym,d);let sigs=t.getCallSignatures();if(!sigs.length)continue
  const props={};for(const g of sigs){const p=g.parameters[0];if(!p)continue;const pt=ck.getTypeOfSymbolAtLocation(p,d);const parts=pt.isUnion()?pt.types:[pt]
   for(const u of parts)for(const q of ck.getPropertiesOfType(ck.getApparentType(u))){const qt=ck.getTypeOfSymbolAtLocation(q,d);const str=ck.typeToString(qt,undefined,ts.TypeFormatFlags.NoTruncation|ts.TypeFormatFlags.InTypeAlias);const dd=(q.declarations||[])[0];const own=dd&&dd.getSourceFile().fileName.includes('/src/components/')
    const lits=(qt.isUnion()?qt.types:[qt]).filter(z=>z.flags&ts.TypeFlags.StringLiteral).map(z=>z.value)
    const doc=ts.displayPartsToString(q.getDocumentationComment(ck));const o=props[q.name];props[q.name]={t:o&&o.t!==str?o.t+' || '+str:str,lits:[...new Set([...(o?o.lits:[]),...lits])],own,doc,opt:!!(q.flags&ts.SymbolFlags.Optional)}}}
  // defaults: destructuring in the function
  const defs={};const fn=d.initializer||d;const visit=n=>{if(ts.isBindingElement(n)&&n.initializer&&ts.isIdentifier(n.name)){const k=(n.propertyName||n.name).getText();if(!(k in defs))defs[k]=n.initializer.getText()}ts.forEachChild(n,visit)};visit(fn)
  X[e.name]={file:path.basename(f),props,defs}}}
// usage in demos
const U={};for(const f of demos){const s=prog.getSourceFile(f);const v=n=>{if(ts.isJsxOpeningLikeElement(n)){const c=n.tagName.getText();for(const a of n.attributes.properties)if(ts.isJsxAttribute(a)){const k=c+'.'+a.name.getText();const val=a.initializer?a.initializer.getText().replace(/^\{|\}$/g,''):'true';((U[k]??={})[val.slice(0,40)]??=[]).push(path.basename(f,'.tsx'))}else (U[c+'....']??={}) } ts.forEachChild(n,v)};v(s)}
fs.writeFileSync('types.json',JSON.stringify({X,U}))
console.log(Object.keys(X).length,'exports',Object.keys(U).length,'used')
