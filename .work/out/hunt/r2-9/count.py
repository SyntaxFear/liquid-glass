import json,glob
from collections import Counter
for f in sorted(glob.glob('rest/dark-*.json')):
    j=json.load(open(f)); c=Counter(); hid=Counter()
    for k in j['c']:
        y,x=k['h'][1],k['h'][0]
        # nearest stage by y; two columns ambiguous
        cand=[s[0] for s in j['st'] if s[1]<=y<s[1]+s[2]]
        i=0 if len(cand)<2 or x<660 else 1
        (c if k['vis'] else hid)[cand[i] if cand else '?']+=1
    print(f,dict(c),'HIDDEN',dict(hid),'sw',j['sw'])
