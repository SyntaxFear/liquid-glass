import sys,re
seen=set(sys.argv[2].split(',')) if len(sys.argv)>2 else set()
out=[];blk=[]
for l in open(sys.argv[1]):
    if l.startswith('###'): cur=l.strip()[4:]; on=cur not in seen; print('###',cur) if on else None; continue
    if not on: continue
    if re.search(r'glassHighlight|<radio>|<checkbox>|pointer-events-none absolute inset-0 -z-|FLASH 1f',l): continue
    if re.search(r'VANISHES|APPEARS',l) and 'svg' in l: continue
    if re.search(r'JUMP|VANI|APPE|BLINK|BACK|LATE|FLASH|PAGE|ERR|FAIL|\[',l): print(l.rstrip()[:138])
