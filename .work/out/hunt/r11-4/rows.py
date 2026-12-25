import json
P=json.load(open('pages.json'))
for p in P:
    h=''
    print('\n#',p['slug'],p['name'])
    for b in p['blocks']:
        if b['t']=='h': h=b['x']
        if b['t']=='props':
            print(' ['+h+']', end=' ')
            print(' ; '.join(f"{r[0]}: {r[1][:90]}"+(f"={r[2]}" if r[2] else '') for r in b['rows'] if r[0] not in('className','children')))
