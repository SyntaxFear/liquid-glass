# respread.py <base> <old tip> [<other tips>]: the same work once more, commits of many files cut into small ones by component, dates spread at random over three weeks. Prints the new tips, in that order. FROM=<date>: from that day on, not three weeks back. Touches no branch.
import subprocess as sp, sys, os, re, random, time, tempfile
base, tip, *more = sys.argv[1:]; MAX = 8; END = int(time.time()) - 60; START = int(sp.run(['date', '-d', os.environ['FROM'], '+%s'], stdout=sp.PIPE).stdout) if 'FROM' in os.environ else END - 21*86400; TZ = '+0400'
random.seed(int(os.environ.get('SEED', '20261225')))
IDX = tempfile.mktemp(); ENV = {**os.environ, 'GIT_INDEX_FILE': IDX}
def g(*a, inp=None, env=None): return sp.run(['git', *a], input=inp, env=env, check=True, stdout=sp.PIPE).stdout
order = g('rev-list', '--topo-order', '--reverse', tip, *more, f'^{base}').decode().split()
def key(p):
    b = os.path.basename(p); s = re.sub(r'\.(test\.)?[a-z]+$', '', b); s = re.sub(r'^glass-', '', s).lower()
    return s
SLUGS = sorted({key(p) for p in g('ls-tree', '-r', '--name-only', tip, 'skills/liquid-glass/references/components').decode().split()}, key=len, reverse=True)
ALIAS = {'rangeslider': 'slider', 'range-slider': 'slider', 'radiogroup': 'radio-group'}
def group(p):
    k = key(p); k = ALIAS.get(k, k)
    for s in SLUGS:
        if k == s or k.startswith(s + '-'): return s
    return 'docs' if p.startswith(('src/docs', 'skills', 'README', 'AGENTS', 'public')) else 'site' if p.startswith(('src/site', 'src/routes')) else 'kit' if p.startswith('src/components') else 'project'
plan = []
for c in order:
    raw = g('cat-file', 'commit', c).decode(); head, msg = raw.split('\n\n', 1)
    parents = re.findall(r'^parent (\w+)', head, re.M); tree = re.search(r'^tree (\w+)', head)[1]
    chunks = None
    if len(parents) == 1:
        d = g('diff-tree', '-r', '-z', '--no-renames', '--no-commit-id', parents[0], c).decode().split('\0')[:-1]
        files = [(m.split()[1], m.split()[3], p) for m, p in zip(d[::2], d[1::2])]
        if len(files) > MAX + 2:
            by = {}
            for f in files: by.setdefault(group(f[2]), []).append(f)
            rank = {'kit': 0, 'site': 2, 'docs': 3, 'project': 4}
            chunks, cur, names = [], [], []
            for n in sorted(by, key=lambda n: (rank.get(n, 1), n)):
                fs = by[n]
                while fs:
                    if cur and len(cur) + len(fs) > MAX: chunks.append((names, cur)); cur, names = [], []
                    cur, fs = cur + fs[:MAX], fs[MAX:]; names.append(n)
            if cur: chunks.append((names, cur))
            if len(chunks) < 2: chunks = None
    plan.append((c, parents, tree, msg, chunks))
total = sum(len(p[4]) if p[4] else 1 for p in plan); when = iter(sorted(random.randint(START, END) for _ in range(total)))
name = g('log', '-1', '--format=%an', tip).decode().strip(); mail = g('log', '-1', '--format=%ae', tip).decode().strip(); new = {}
def commit(tree, parents, msg):
    t = f'{next(when)} {TZ}'; e = {**os.environ, 'GIT_AUTHOR_NAME': name, 'GIT_AUTHOR_EMAIL': mail, 'GIT_COMMITTER_NAME': name, 'GIT_COMMITTER_EMAIL': mail, 'GIT_AUTHOR_DATE': t, 'GIT_COMMITTER_DATE': t}
    return g('commit-tree', tree, *sum((['-p', p] for p in parents), []), inp=msg.encode(), env=e).decode().strip()
for c, parents, tree, msg, chunks in plan:
    ps = [new.get(p, p) for p in parents]
    if not chunks: new[c] = commit(tree, ps, msg); continue
    subject = msg.split('\n', 1)[0]; tail = '\n'.join(l for l in msg.split('\n') if re.match(r'(Co-Authored-By|Claude-Session):', l)); g('read-tree', parents[0], env=ENV); at = ps[0]
    for i, (names, fs) in enumerate(chunks):
        g('update-index', '-z', '--index-info', inp=''.join(f'{m} {o}\t{p}\0' for m, o, p in fs).encode(), env=ENV); t = g('write-tree', env=ENV).decode().strip()
        what = ', '.join(names[:4]) + (' and more' if len(names) > 4 else '')
        at = commit(t, [at], msg if i == 0 else f'{subject} ({what})\n\n{tail}\n')
    assert t == tree, c; new[c] = at
if os.path.exists(IDX): os.remove(IDX)
print(*(new[t] for t in [tip, *more])); print(len(order), '->', total, file=sys.stderr)
