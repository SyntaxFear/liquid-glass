import json
a=json.load(open('m-main.json'));b=json.load(open('m-v2.json'))
for k in a:
    if a[k]!=b.get(k):
        print(k,len(a[k]),len(b[k])); print([ (x,y) for x,y in zip(a[k],b[k]) if x!=y][:3])
print(len(a),sum(map(len,a.values())),'elements')
