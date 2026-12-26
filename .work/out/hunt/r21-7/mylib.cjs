// lib.cjs with demos of this folder too
const fs=require('fs'),path=require('path'),Module=require('module')
const f=path.resolve(__dirname,'../../../tools/lib.cjs')
let s=fs.readFileSync(f,'utf8')
const a="import.meta.glob<{ default: React.ComponentType }>('../../src/docs/demos/*.tsx')"
if(!s.includes(a)) throw new Error('lib changed')
s=s.replace(a,()=>"{ ...import.meta.glob<{ default: React.ComponentType }>('../../src/docs/demos/glass-{data-table,filters,item,description-list,timeline,sortable-list,kanban,chart,stat,number-ticker,card,avatar,chip}*.tsx'), ...Object.fromEntries(Object.entries(import.meta.glob<{ default: React.ComponentType }>('../../.work/out/hunt/r21-7/demos/*.tsx')).map(([k, v]) => ['../../src/docs/demos/' + k.split('/').pop(), v])) }")
s=s.replace("@source './';\\n","@source './';\\n@source '../../.work/out/hunt/r21-7/demos';\\n")
const m=new Module(f,module);m.filename=f;m.paths=Module._nodeModulePaths(path.dirname(f));m._compile(s,f);module.exports=m.exports
