import sys, json, re
def rep(f, a, b, count=1):
    s = open(f).read(); n = s.count(a)
    if n != count: sys.exit(f"FAIL {f}: expected {count}, found {n}: {a[:70]}")
    open(f, 'w').write(s.replace(a, b)); print('ok', f.split('/')[-1], a[:55].replace('\n', ' '))
def region_rep(f, start_key, a, b):
    s = open(f).read(); i = s.index(start_key); j = s.find('\n  "', i + len(start_key))
    j = len(s) if j < 0 else j
    seg = s[i:j]; n = seg.count(a)
    if not n: sys.exit(f"FAIL region {f}: {a}")
    open(f, 'w').write(s[:i] + seg.replace(a, b) + s[j:]); print('ok', f.split('/')[-1], f'{n}× {a}→{b} in {start_key[:30]}')
P = 'lib/lesson-block-additions/'
