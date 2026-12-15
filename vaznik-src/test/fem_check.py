# Nezávislá kontrola: rovinný rám (Euler-Bernoulli), každý prút delený na 20 prvkov, kĺby kondenzáciou, konzistentné zaťaženie
import json, numpy as np, sys
d = json.load(open(sys.argv[1])); md = d['md']
X = [list(p) for p in md['nodes']]; nN0 = len(X)
def nid(P):
    for i, p in enumerate(X):
        if abs(p[0]-P[0]) < 2 and abs(p[1]-P[1]) < 2: return i
    X.append(list(P)); return len(X)-1
els = []
for mi, m in enumerate(md['mem']):
    A, B = np.array(X[m['i']]), np.array(X[m['j']]); L = np.linalg.norm(B-A)
    ts = set(np.linspace(0, 1, 21))
    for q in m['q']: ts |= {q['t0'], q['t1']}
    for i, p in enumerate(md['nodes']):
        if i in (m['i'], m['j']): continue
        p = np.array(p); t = np.dot(p-A, B-A)/L**2; v1 = B-A; v2 = p-A; dd = abs(v1[0]*v2[1]-v1[1]*v2[0])/L
        if dd < 2 and 1e-4 < t < 1-1e-4: ts.add(t)
    for u in md.get('supM') or []:
        if u['m'] == mi: ts.add(u['t'])
    ts = sorted(ts); ts = [t for k, t in enumerate(ts) if k == 0 or t-ts[k-1] > 1e-6]
    ids = [m['i'] if k == 0 else m['j'] if k == len(ts)-1 else nid(A+(B-A)*t) for k, t in enumerate(ts)]
    for k in range(len(ts)-1):
        els.append(dict(mi=mi, a=ids[k], b=ids[k+1], t0=ts[k], t1=ts[k+1], E=m['E'], A=m['A'], I=m['I'], hA=k == 0 and m['hA'], hB=k == len(ts)-2 and m['hB'], q=m['q']))
n = len(X); ndof = 3*n; K = np.zeros((ndof, ndof)); F = np.zeros(ndof)
def kloc(E, A, I, l):
    a, b, c, e = 12*E*I/l**3, 6*E*I/l**2, 4*E*I/l, 2*E*I/l; ea = E*A/l
    return np.array([[ea,0,0,-ea,0,0],[0,a,b,0,-a,b],[0,b,c,0,-b,e],[-ea,0,0,ea,0,0],[0,-a,-b,0,a,-b],[0,b,e,0,-b,c]])
def qat(q, t):
    u = (t-q['t0'])/(q['t1']-q['t0']); return np.array(q['q0'])+(np.array(q['q1'])-np.array(q['q0']))*u
for e in els:
    A, B = np.array(X[e['a']]), np.array(X[e['b']]); l = np.linalg.norm(B-A); c, s = (B-A)/l
    T = np.zeros((6, 6)); 
    for o in (0, 3): T[o:o+2, o:o+2] = [[c, s], [-s, c]]; T[o+2, o+2] = 1
    kl = kloc(e['E'], e['A'], e['I'], l)
    tm = (e['t0']+e['t1'])/2; g0 = np.zeros(2); g1 = np.zeros(2)
    for q in e['q']:
        if q['t0'] < tm < q['t1']: g0 += qat(q, e['t0']); g1 += qat(q, e['t1'])
    L0 = lambda g: np.array([g[0]*c+g[1]*s, -g[0]*s+g[1]*c])/1000
    (a1, p1), (a2, p2) = L0(g0), L0(g1)
    fe = np.array([l*(2*a1+a2)/6, l*(7*p1+3*p2)/20, l*l*(3*p1+2*p2)/60, l*(a1+2*a2)/6, l*(3*p1+7*p2)/20, -l*l*(2*p1+3*p2)/60])
    rel = [r for r, h in ((2, e['hA']), (5, e['hB'])) if h]
    if rel:  # statická kondenzácia uvoľnených pootočení
        keep = [i for i in range(6) if i not in rel]
        Kkk = kl[np.ix_(keep, keep)]; Kkr = kl[np.ix_(keep, rel)]; Krr = kl[np.ix_(rel, rel)]
        kc = np.zeros((6, 6)); kc[np.ix_(keep, keep)] = Kkk-Kkr@np.linalg.solve(Krr, Kkr.T)
        fc = np.zeros(6); fc[keep] = fe[keep]-Kkr@np.linalg.solve(Krr, fe[rel])
        e['rel'] = rel; e['kl0'] = kl; e['fe0'] = fe; kl, fe = kc, fc
    e.update(T=T, kl=kl, fe=fe, l=l)
    ix = [3*e['a'], 3*e['a']+1, 3*e['a']+2, 3*e['b'], 3*e['b']+1, 3*e['b']+2]; e['ix'] = ix
    K[np.ix_(ix, ix)] += T.T@kl@T; F[ix] += T.T@fe
for i in range(n):  # uzol bez rotačnej tuhosti
    if K[3*i+2, 3*i+2] == 0: K[3*i+2, 3*i+2] = 1.0
fix = set()
def supn(u, node):
    for q, t in enumerate(u['d']):
        if t == 't': fix.add(3*node+q)
for u in md['sup']: supn(u, u['n'])
for u in md.get('supM') or []:
    m = md['mem'][u['m']]; A, B = np.array(X[m['i']]), np.array(X[m['j']]); supn(u, nid(A+(B-A)*u['t']))
for p in md.get('nl') or []: F[3*p['n']] += p['F'][0]; F[3*p['n']+1] += p['F'][1]
free = [i for i in range(ndof) if i not in fix]
U = np.zeros(ndof); U[free] = np.linalg.solve(K[np.ix_(free, free)], F[free])
Rr = K@U-F
print('zvislé reakcie spolu', round(sum(Rr[i] for i in fix if i % 3 == 1), 3), 'kN | zaťaženie', round(F[1::3].sum(), 3))
res = {}
for e in els:
    ul = e['T']@U[e['ix']]; f = e['kl']@ul-e['fe']; N = -f[0]; Ma = -f[2]/1000; Mb = f[5]/1000
    r = res.setdefault(e['mi'], dict(N=0, M=0))
    if abs(N) > abs(r['N']): r['N'] = N
    for M in (Ma, Mb):
        if abs(M) > abs(r['M']): r['M'] = M
mx = d['res']['mx']; worst = 0
print('prút      N app   N FEM    M app   M FEM [kNm]')
for mi, r in sorted(res.items()):
    a = mx[mi]; bn = md['mem'][mi]['info']['bn']; dn = abs(a['N']-r['N']); worst = max(worst, dn)
    print(f"{bn:7s} {a['N']:7.2f} {r['N']:7.2f}  {a['M']:7.3f} {r['M']:7.3f}")
print('max rozdiel N', round(worst, 3), 'kN')
