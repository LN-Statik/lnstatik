# Návrh výkresu spojov: osadí bloky spojov do pôdorysu (DXF z Pamiru). Pravidlá: SPOJE_PRAVIDLA.md – „Návrh výkresu spojov do CAD“.
# Použitie: python3 tools/osad_spoje.py vstup.dxf vystup.dxf   (potrebuje: pip install ezdxf)
import json, math, sys, ezdxf
from ezdxf.math import Vec2
SRC, OUT = sys.argv[1], sys.argv[2]
import os
db = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'spoje_bloky.json')))
doc = ezdxf.readfile(SRC); msp = doc.modelspace()
# --- bloky zo vzoru (čiary, polyčiary, kružnice, výplne)
for n in ['B01','B02','B03','C01','D02','D05','E01']:
    br = next(b for b in db['tables']['BLOCK_RECORD']['entries'] if b['name'] == n)
    blk = doc.blocks.new(name=n)
    for e in br['entities']:
        lay = e.get('layer','0')
        if lay not in doc.layers: doc.layers.add(lay)
        at = {'layer': lay}
        if e['type'] == 'LINE': blk.add_line((e['startPoint']['x'], e['startPoint']['y']), (e['endPoint']['x'], e['endPoint']['y']), dxfattribs=at)
        elif e['type'] == 'CIRCLE': blk.add_circle((e['center']['x'], e['center']['y']), e['radius'], dxfattribs=at)
        elif e['type'] == 'LWPOLYLINE': blk.add_lwpolyline([(p['x'], p['y']) for p in e['vertices']], close=bool(e.get('flag',0) & 1), dxfattribs=at)
        elif e['type'] == 'HATCH':
            h = blk.add_hatch(color=256, dxfattribs=at); h.set_solid_fill(color=256)
            for bp in e.get('boundaryPaths', []):
                pts = None
                if bp.get('vertices'): pts = [(v['x'], v['y']) for v in bp['vertices']]
                elif bp.get('edges'):
                    pts = []
                    for ed in bp['edges']:
                        if 'start' in ed: pts.append((ed['start']['x'], ed['start']['y']))
                if pts and len(pts) > 2: h.paths.add_polyline_path(pts, is_closed=True)
# --- väzníky (osi) a popisy
L = [e for e in msp if e.dxftype() == 'LINE' and e.dxf.layer == 'Väzníky_1.NP']
T = [e for e in msp if e.dxftype() == 'TEXT' and e.dxf.layer == 'Väzníky_1.NP']
def seg(e): return Vec2(e.dxf.start.x, e.dxf.start.y), Vec2(e.dxf.end.x, e.dxf.end.y)
class _S:      # úsek čiary steny (aj z polyčiary)
    def __init__(s, a, b): s.a, s.b = a, b
S = [_S(*seg(e)) for e in msp if e.dxftype() == 'LINE' and e.dxf.layer != 'Väzníky_1.NP']
for e in msp:
    if e.dxftype() == 'LWPOLYLINE' and e.dxf.layer != 'Väzníky_1.NP':
        P = [Vec2(p[0], p[1]) for p in e.get_points('xy')]
        if e.closed: P.append(P[0])
        S += [_S(P[i], P[i + 1]) for i in range(len(P) - 1)]
lines = []
for e in L:
    a, b = seg(e); d = b - a
    if d.magnitude < 50: continue
    lines.append({'a': a, 'b': b, 'u': d.normalize(), 'len': d.magnitude, 'mk': None})
for t in T:   # popis leží za koncom osi kusu, v jeho smere
    p = Vec2(t.dxf.insert.x, t.dxf.insert.y); best = None
    for l in lines:
        w = p - l['a']; s = w.dot(l['u']); dper = abs(w.x * l['u'].y - w.y * l['u'].x)
        out = -s if s < 0 else (s - l['len'] if s > l['len'] else 0)
        r = math.radians(t.dxf.rotation); par = abs(abs(math.cos(r) * l['u'].x + math.sin(r) * l['u'].y) - 1) < 0.02
        if dper < 250 and out < 1500 and par:
            nu = Vec2(-math.sin(r), math.cos(r)); sd = (l['a'] - p).dot(nu)      # Pamir píše popis 75 mm pod osou kusu (v smere textu)
            sc = abs(sd - 75) + out * 0.2
            if not best or sc < best[0]: best = (sc, l)
    if t.dxf.text.startswith('NK'):      # nárožná krokva: popis býva pri PN – patrí úseku bližšie k stredu strechy (PN siaha do rohu)
        C = [l for l in lines if abs(abs(math.cos(math.radians(t.dxf.rotation)) * l['u'].x + math.sin(math.radians(t.dxf.rotation)) * l['u'].y) - 1) < 0.02 and abs((p - l['a']).x * l['u'].y - (p - l['a']).y * l['u'].x) < 250]
        if C:
            cxx = sum((l['a'].x + l['b'].x) / 2 for l in lines) / len(lines); cyy = sum((l['a'].y + l['b'].y) / 2 for l in lines) / len(lines)
            best = (0, min(C, key=lambda l: ((l['a'] + l['b']) / 2 - Vec2(cxx, cyy)).magnitude))
    if best and (not best[1]['mk'] or t.dxf.text.startswith('NK')): best[1]['mk'] = t.dxf.text
# úseky tej istej osi (väzník prerušený v kreslení) dedia popis
for it in range(5):
    for l in lines:
        if l['mk']: continue
        for o in lines:
            if not o['mk'] or abs(abs(o['u'].dot(l['u'])) - 1) > 1e-3: continue
            w = l['a'] - o['a']
            if abs(w.x * o['u'].y - w.y * o['u'].x) > 5: continue
            s1, s2 = sorted([(l['a'] - o['a']).dot(o['u']), (l['b'] - o['a']).dot(o['u'])])
            if s1 <= o['len'] + 60 and s2 >= -60: l['mk'] = o['mk']; break
def kind(l):
    m = l['mk'] or ''
    for k in ['PN','NK','N','K','V','W','G']:
        if m.startswith(k): return k
    return '?'
for l in lines: l['k'] = kind(l)
def inter(l1, l2, ext=5):
    p, r = l1['a'], l1['b'] - l1['a']; q, s = l2['a'], l2['b'] - l2['a']; den = r.x * s.y - r.y * s.x
    if abs(den) < 1e-6: return None
    t = ((q - p).x * s.y - (q - p).y * s.x) / den; u = ((q - p).x * r.y - (q - p).y * r.x) / den
    if -ext / l1['len'] <= t <= 1 + ext / l1['len'] and -ext / l2['len'] <= u <= 1 + ext / l2['len']: return p + r * t, t, u
    return None
if 'SPOJE_NAVRH' not in doc.layers: doc.layers.add('SPOJE_NAVRH', color=1)
ins = []
def put(n, p, mir=False, rot=0):
    for q in ins:
        if q[0] == n and (q[1] - p).magnitude < 30: return
    ins.append((n, p)); msp.add_blockref(n, (p.x, p.y), dxfattribs={'layer': 'SPOJE_NAVRH', 'xscale': -1 if mir else 1, 'rotation': rot})
# D02: koniec kusu na pomúrnici – stred dvojice čiar steny vzdialených 145 mm
cx = sum((l['a'].x + l['b'].x) / 2 for l in lines) / len(lines); cy = sum((l['a'].y + l['b'].y) / 2 for l in lines) / len(lines)
for l in lines:
    if l['k'] in ('W', 'G', 'K', '?'): continue
    hits = []
    for e in S:
        a, b = e.a, e.b; o = {'a': a, 'b': b, 'len': (b - a).magnitude}
        if o['len'] < 100: continue
        r = inter(l, o, 0)
        if r and abs(((b - a).normalize()).dot(l['u'])) < 0.97: hits.append(r + (math.sqrt(max(0, 1 - ((b - a).normalize()).dot(l['u']) ** 2)),))      # + sin uhla kusu k stene
    H = sorted(hits, key=lambda h: h[1]); used = set()
    for i in range(len(H)):
        for j in range(i + 1, len(H)):
            if i in used or j in used: continue
            if abs(H[i][3] - H[j][3]) < 0.02 and abs((H[i][0] - H[j][0]).magnitude * H[i][3] - 145) < 4:
                used |= {i, j}; p = (H[i][0] + H[j][0]) / 2
                right, top = p.x > cx, p.y > cy; vert = abs(l['u'].y) > 0.9; hor = abs(l['u'].x) > 0.9
                if hor: mir, rot = right, 0
                elif vert: mir, rot = top, 180 if top else 0
                else: mir, rot = (right and not top) or (top and not right), 180 if top else 0
                put('D02', p, mir, rot)
# E01: krokva × väzník; B01: nárožná krokva × väzník / krokva
for l1 in lines:
    for l2 in lines:
        if l1 is l2: continue
        r = inter(l1, l2, 0)
        if not r: continue
        if l1['k'] == 'K' and l2['k'] == 'V': put('E01', r[0])
        if l1['k'] == 'NK' and l2['k'] in ('V', 'K'): put('B01', r[0])
        if l1['k'] == 'PN' and l2['k'] == 'V' and 0.02 < r[1] < 0.98 and 0.02 < r[2] < 0.98: put('B01', r[0])      # väzník križuje nárožný väzník
for l1 in lines:      # napájací prechádza cez väzník → E01, ak vedľa (krokva 45 mm) už E01 nie je
    for l2 in lines:
        if l1['k'] != 'N' or l2['k'] != 'V': continue
        r = inter(l1, l2, 0)
        if r and 0.02 < r[1] < 0.98 and not any(q[0] == 'E01' and (q[1] - r[0]).magnitude < 80 for q in ins): put('E01', r[0])
# PN končí na nárožnej krokve (NK začína skôr, prekrytie) → B01 na konci PN
for l in lines:
    if l['k'] != 'PN': continue
    for end in (l['a'], l['b']):
        for o in lines:
            if o['k'] != 'NK': continue
            w = end - o['a']; s_ = w.dot(o['u']); d = abs(w.x * o['u'].y - w.y * o['u'].x)
            if d < 20 and -20 < s_ < o['len'] + 20 and (end - (l['a'] + l['b']) / 2).magnitude > 100: put('B01', end)
# B03: koniec napájacieho N (aj V) na nárožnom PN; C01: PN → NK; D05 + B02: N zavesený na väzníku V
for l in lines:
    if l['k'] not in ('N', 'V', 'NK', 'K'): continue
    for end in (l['a'], l['b']):
        for o in lines:
            if o is l: continue
            if o['k'] == 'NK' and l['k'] in ('K', 'NK'):      # krokva / nárožná krokva končí na nárožnej krokve (aj vrchol valby) → B01 v priesečníku osí
                r = inter(l, o, 120)
                if r and (r[0] - end).magnitude < 120: put('B01', r[0])
            w = end - o['a']; s = w.dot(o['u']); d = abs(w.x * o['u'].y - w.y * o['u'].x)
            if d > 40 or s < -40 or s > o['len'] + 40: continue
            if o['k'] == 'PN' and l['k'] in ('N', 'V') and min((end - o['a']).magnitude, (end - o['b']).magnitude) > 60:
                far = l['b'] if end is l['a'] else l['a']; dj = (far - end).normalize(); orth = abs(dj.x) < 1e-3 or abs(dj.y) < 1e-3
                tip = o['a'] if (o['a'] - Vec2(cx, cy)).magnitude < (o['b'] - Vec2(cx, cy)).magnitude else o['b']; dp = (tip - end).normalize()      # smer nárožia k vrcholu
                cr = dj.x * dp.y - dj.y * dp.x; mir = (cr > 0) if orth else (cr < 0)
                put('B03', end + dj * (133 if orth else 149), mir, (math.degrees(math.atan2(dj.y, dj.x)) + 90) % 360)
            if o['k'] == 'PN' and l['k'] == 'NK' and min((end - o['a']).magnitude, (end - o['b']).magnitude) < 60: put('B01', end)      # oprava 3. 12.: B01, nie C01
            if o['k'] == 'V' and l['k'] == 'N':
                j = (l['a'] + l['b']) / 2 - end; side = 1 if j.dot(Vec2(-o['u'].y, o['u'].x)) > 0 else -1; nrm = Vec2(-o['u'].y, o['u'].x) * side
                put('D05', end + o['u'] * 110 + nrm * 72); put('B02', end + o['u'] * 130 - nrm * 90)
doc.saveas(OUT)
from collections import Counter
print('kusov', len(lines), 'bez popisu', sum(1 for l in lines if not l['mk']), Counter(l['k'] for l in lines))
print('symboly', Counter(n for n, _ in ins))
json.dump([(n, p.x, p.y) for n, p in ins], open(OUT + '.json', 'w'))
