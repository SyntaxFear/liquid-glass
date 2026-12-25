# both repairs tried on copies in the scratchpad: the constructor without a parameter property; index imports turned into own files
import re,glob,subprocess,collections
S='/tmp/claude-0/s/327986534439/scratchpad/'
T='/home/user/liquid-glass/node_modules/.bin/tsc'
f=S+'pt/src/components/liquid-glass/glass-wave-renderer.ts';s=open(f).read()
if 'private canvas: HTMLCanvasElement,' in s:
    s=s.replace("  readonly ok: boolean\n","  readonly ok: boolean\n  private canvas: HTMLCanvasElement\n",1).replace("    private canvas: HTMLCanvasElement,\n","    canvas: HTMLCanvasElement,\n",1).replace("    this.alpha = !!options.alpha\n","    this.canvas = canvas\n    this.alpha = !!options.alpha\n",1);open(f,'w').write(s)
print('kit with the constructor mended:',subprocess.run([T,'-p',S+'pt','--pretty','false'],capture_output=True,text=True).stdout[-300:])
own={}
for names,file in re.findall(r"export \{([^}]*)\} from '\./([\w-]+)'",open('/home/user/liquid-glass/src/components/liquid-glass/index.ts').read()):
    for n in names.split(','):
        n=n.replace('type ','').strip()
        if n: own[n]=file
def fix(m):
    by=collections.defaultdict(list)
    for n in m[1].split(','):
        n=n.strip()
        if n: by[own[n.replace('type ','')]].append(n)
    return '\n'.join("import { %s } from '@/components/liquid-glass/%s'"%(', '.join(v),k) for k,v in by.items())
for p in 'button action-button button-group tabs badge card slide-to-confirm sweep toast tooltip tour spinner stat progress progress-circle number-ticker trace attachment dialog dropdown-menu menu popover select'.split():
    for x in glob.glob(S+'cp/'+p+'/src/*.tsx'):
        t=open(x).read();open(x,'w').write(re.sub(r"import \{([^}]*)\} from '@/components/liquid-glass'",fix,t))
    o=subprocess.run([T,'-p',S+'cp/'+p,'--pretty','false'],capture_output=True,text=True).stdout
    miss=sorted({(l.split('src/')[-1][0],re.search(r"module '@/components/liquid-glass/([^']+)'",l)[1]) for l in o.split('\n') if "module '@/" in l})
    print(p,'still missing on the page:',[b for a,b in miss if a=='p'])
