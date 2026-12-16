# join-imports.py: after a merge, joins conflicts that are only an import line of the same file (both sides' names, unused ones dropped).
import re,subprocess
for f in subprocess.run("git diff --name-only --diff-filter=U",shell=True,capture_output=True,text=True).stdout.split():
    s=open(f).read(); left=0
    def j(m):
        global left
        A,B=(re.fullmatch(r"import \{ (.*) \} from ('[^']+')\n",x) for x in m.groups())
        if not A or not B or A.group(2)!=B.group(2): return m.group(0)
        names=[*dict.fromkeys(A.group(1).split(', ')+B.group(1).split(', '))]; rest=re.sub(r'//.*','',s.replace(m.group(0),''))
        keep=[n for n in names if re.search(r'\b'+n.replace('type ','').split(' as ')[-1]+r'\b',rest)]; print(f.split('/')[-1],'dropped',[n for n in names if n not in keep])
        return "import { "+', '.join(keep)+" } from "+A.group(2)+"\n"
    s=re.sub(r"<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n",j,s,flags=re.S); open(f,'w').write(s)
    if '<<<<<<<' in s: print('STILL IN CONFLICT',f)
