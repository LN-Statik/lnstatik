# PDF: Pravidlá spojov – Väzník (stav 8. 12. 2026)
from reportlab.lib.pagesizes import A4
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer, Table, TableStyle,
                                Image, PageBreak, KeepTogether, NextPageTemplate)
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.enums import TA_LEFT

D = '/usr/share/fonts/truetype/dejavu/'
pdfmetrics.registerFont(TTFont('S', D + 'DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('SB', D + 'DejaVuSans-Bold.ttf'))
pdfmetrics.registerFont(TTFont('SI', D + 'DejaVuSans-Oblique.ttf'))
pdfmetrics.registerFont(TTFont('SC', D + 'DejaVuSansCondensed.ttf'))
pdfmetrics.registerFont(TTFont('SCB', D + 'DejaVuSansCondensed-Bold.ttf'))
from reportlab.pdfbase.pdfmetrics import registerFontFamily
registerFontFamily('S', normal='S', bold='SB', italic='SI', boldItalic='SB')
registerFontFamily('SC', normal='SC', bold='SCB', italic='SC', boldItalic='SCB')

INK = colors.HexColor('#1E2329'); MUT = colors.HexColor('#5C6670'); LINE = colors.HexColor('#C9CFD5'); BAND = colors.HexColor('#EEF1F4')
GCOL = {'A': '#1FA34A', 'B': '#EA5A0C', 'C': '#0B8FC7', 'D': '#5257A8', 'E': '#8E2AA8', 'F': '#C99000', 'G': '#139E90', 'H': '#C62828'}

st = {
 'h0': ParagraphStyle('h0', fontName='SB', fontSize=20, leading=24, textColor=INK, spaceAfter=4),
 'sub': ParagraphStyle('sub', fontName='S', fontSize=10, leading=14, textColor=MUT, spaceAfter=10),
 'h1': ParagraphStyle('h1', fontName='SB', fontSize=14, leading=18, textColor=INK, spaceBefore=10, spaceAfter=6),
 'h2': ParagraphStyle('h2', fontName='SB', fontSize=11.5, leading=15, textColor=INK, spaceBefore=8, spaceAfter=3, keepWithNext=1),
 'p': ParagraphStyle('p', fontName='S', fontSize=9.5, leading=13.5, textColor=INK, spaceAfter=4),
 'li': ParagraphStyle('li', fontName='S', fontSize=9.5, leading=13.5, textColor=INK, leftIndent=11, bulletIndent=2, spaceAfter=1.5),
 'note': ParagraphStyle('note', fontName='SI', fontSize=8.5, leading=12, textColor=MUT, spaceAfter=4),
 'td': ParagraphStyle('td', fontName='SC', fontSize=8.3, leading=10.6, textColor=INK),
 'tdb': ParagraphStyle('tdb', fontName='SCB', fontSize=8.3, leading=10.6, textColor=INK),
 'th': ParagraphStyle('th', fontName='SCB', fontSize=8.3, leading=10.6, textColor=colors.white),
 'cap': ParagraphStyle('cap', fontName='SI', fontSize=8.2, leading=11, textColor=MUT, spaceAfter=8),
}
P = lambda t, s='p': Paragraph(t, st[s])
def L(items): return [Paragraph(t, st['li'], bulletText='•') for t in items]

def tbl(rows, widths, head=True, zebra=True):
    data = [[Paragraph(c, st['th'] if (head and i == 0) else st['td']) if isinstance(c, str) else c for c in r] for i, r in enumerate(rows)]
    t = Table(data, colWidths=widths, repeatRows=1 if head else 0)
    sty = [('VALIGN', (0, 0), (-1, -1), 'TOP'), ('LINEBELOW', (0, 0), (-1, -1), 0.4, LINE),
           ('LEFTPADDING', (0, 0), (-1, -1), 4), ('RIGHTPADDING', (0, 0), (-1, -1), 4), ('TOPPADDING', (0, 0), (-1, -1), 3), ('BOTTOMPADDING', (0, 0), (-1, -1), 3)]
    if head: sty += [('BACKGROUND', (0, 0), (-1, 0), INK)]
    if zebra:
        for i in range(1 if head else 0, len(rows)):
            if i % 2 == 0: sty.append(('BACKGROUND', (0, i), (-1, i), BAND))
    t.setStyle(TableStyle(sty)); return t

def code(c): return f'<font name="SCB" color="{GCOL.get(c[0], "#333")}">{c}</font>'

# ---------------------------------------------------------------- karta detailu
def karta(c, nazov, mat, kedy, kde, zdroj, stav, pozn=None):
    rows = [
        [P(f'{code(c)}  <b>{nazov}</b>', 'tdb'), ''],
        ['Materiál', mat],
        ['Kedy sa pridá', kedy],
        ['Kde presne', kde],
        ['Zdroj pravidla', zdroj],
        ['Stav', stav],
    ]
    if pozn: rows.append(['Pozor', pozn])
    data = []
    for i, r in enumerate(rows):
        if i == 0: data.append([r[0], '']); continue
        data.append([P(r[0], 'tdb'), P(r[1], 'td') if isinstance(r[1], str) else r[1]])
    t = Table(data, colWidths=[30 * mm, 144 * mm])
    t.setStyle(TableStyle([('SPAN', (0, 0), (1, 0)), ('BACKGROUND', (0, 0), (-1, 0), BAND), ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LINEABOVE', (0, 0), (-1, 0), 1.2, colors.HexColor(GCOL.get(c[0], '#333'))), ('LINEBELOW', (0, 1), (-1, -1), 0.3, LINE),
        ('LEFTPADDING', (0, 0), (-1, -1), 4), ('RIGHTPADDING', (0, 0), (-1, -1), 4), ('TOPPADDING', (0, 0), (-1, -1), 2.5), ('BOTTOMPADDING', (0, 0), (-1, -1), 2.5)]))
    return KeepTogether([t, Spacer(1, 6)])

def obr(f, cap, w=120):
    im = Image(f, width=w * mm, height=w * mm)
    return KeepTogether([im, P(cap, 'cap')])

# ---------------------------------------------------------------- strana
def deco(cv, doc):
    cv.saveState(); cv.setFont('S', 7.5); cv.setFillColor(MUT)
    cv.drawString(18 * mm, 10 * mm, 'LN-Statika · Väzník – pravidlá spojov · stav 8. 12. 2026')
    cv.drawRightString(192 * mm, 10 * mm, f'{doc.page}')
    cv.setStrokeColor(LINE); cv.setLineWidth(0.4); cv.line(18 * mm, 14 * mm, 192 * mm, 14 * mm); cv.restoreState()

doc = BaseDocTemplate('/home/claude/pdfspoje/Pravidla_spojov.pdf', pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=16 * mm, bottomMargin=20 * mm,
                      title='Pravidlá spojov – Väzník', author='LN-Statika')
doc.addPageTemplates([PageTemplate('n', [Frame(18 * mm, 18 * mm, 174 * mm, 263 * mm, id='f')], onPage=deco)])
S = []

# ---------------------------------------------------------------- úvod
S += [P('Pravidlá spojov', 'h0'), P('Väzník · ktorý spoj sa pridáva, podľa čoho a ako presne · stav 8. 12. 2026', 'sub')]
S += [P('Dokument popisuje pravidlá tak, ako ich appka práve používa. Pri každom detaile je, kedy sa pridá, kam presne, z čoho je a odkiaľ pravidlo pochádza: '
        'buď ste ho zadali vy, alebo sa ho appka naučila z vašich ručných výkresov SM.dwg. Zhoda v % hovorí, koľko vašich blokov daného kódu appka '
        'na 10 hotových zákazkách navrhla na to isté miesto (do 200 mm) s rovnakým kódom.')]
S += [P('Ako appka spoje navrhuje', 'h1')]
S += L(['<b>Podklad:</b> Podlaží 1.dxf z Pamiru. Berie sa len os každého prvku a jeho popis, steny, pomúrnica (výplň 9), iné podpory (254) a roviny strechy (151). Rezy, kóty a značky sa ignorujú.',
        '<b>Druh prvku</b> podľa dohodnutej tabuľky predpôn (Nastavenia ⚙): úvodné písmená označenia, presná zhoda („P“ ≠ PN, PM). Popis patrí najbližšiemu prvku; '
        'keď je rovnako blízko dvom prvkom, dostane ho ten, ktorý ešte popis nemá. Prvok bez popisu sa nespája (okrem zavetrovacieho W pri F07).',
        '<b>Tlačidlo A</b> v 2D pridá spoje len tam, kde ešte nie je detail tej istej skupiny. Spojí pravidlá z 3D (na kópii modelu) a 2D pravidlá z tohto dokumentu: keď dajú na to isté miesto iný detail tej istej skupiny, platí 2D (overené na vašich výkresoch); z 3D sa berie ľavá/pravá krokvová spojka E03/E04, F08 a detaily, ktoré 2D nepozná. 3D detail, ktorý by zdvojil 2D detail do 150 mm, sa vynechá.',
        '<b>Ručné má prednosť:</b> ručne preložený spoj automatika neprepíše; automatický spoj, ktorý už nezodpovedá pravidlu, sa pri načítaní odstráni.',
        '<b>Kotvy A01</b> appka navrhne do stredu polí; vy ich posúvate a dopĺňate a do výpisu sa počítajú bloky vo výkrese.'])
S += [Spacer(1, 4), P('Druhy prvkov, s ktorými pravidlá pracujú', 'h2')]
S += [tbl([['Predpona', 'Prvok', 'Predpona', 'Prvok'],
           ['V', 'väzník (aj valbový, štítový)', 'K', 'krokva'],
           ['N', 'námetok', 'NK', 'nárožná krokva'],
           ['PN', 'nárožák (nárožný väzník)', 'O', 'okapová fošňa (montáž)'],
           ['W', 'zavetrovací väzník', 'P / PM', 'prievlak / prievlak montáž'],
           ['T', 'priamopásový väzník', 'GL', 'rebrík']], [20 * mm, 67 * mm, 20 * mm, 67 * mm])]

# ---------------------------------------------------------------- prehľad
S += [PageBreak(), P('Prehľad detailov', 'h1')]
S += [P('Zhoda = na 10 zákazkách (26ZK037, 054, 113, 117, 133, 138, 147, 153, 159, 176; spolu 1 769 vašich blokov okrem kotiev). '
        'Skutočný výstup tlačidla A trafí <b>75 %</b> (na začiatku porovnania 55 %), bežné valbové strechy 86–99 %. Samotné 2D pravidlá 80 %; rozdiel je takmer celý F08 namiesto F07 (pozri F07).', 'p')]
R = [['Kód', 'Čo to je', 'Materiál', 'Kedy sa pridá (skrátene)', 'Zhoda']]
R += [[code('A01'), 'kotvenie pomúrnice', 'kotva PBK M12×180 + podložka DIN 440', 'v strede poľa medzi väzníkmi na osi pomúrnice; posúvate a dopĺňate vy', '—'],
      [code('B01'), '2× THT – horný pás', '2× THT Ø6×100', 'NK×V/K, PN×ďalší V, K/NK končí na NK, vrchol NK–NK, N po prechode cez V končí na PN', '72 %'],
      [code('B02'), '2× THT – spodný pás', '2× THT Ø8×120', 'koniec okapovej fošne O na N/V/PN/O; N zavesený na V', '53 %'],
      [code('B03'), '4× THT (2 dole, 2 hore)', '4× THT Ø6×100', 'N/V končí na PN; PN cez prvý valbový väzník', '99 %'],
      [code('B04'), '2× THT Ø6×120 – spodný pás', '2× THT Ø6×120', 'zatiaľ bez pravidla', '0 %'],
      [code('C01'), 'zavetrovací pás obojstranne', '2× pás 40/300 + 16× klinec Ø4×40', 'PN končí na nárožnej krokve NK (predĺženie horného pásu)', '71 %'],
      [code('C02'), 'zavetrovací pás jednostranne', '1× pás + 8× klinec', 'zatiaľ bez pravidla', '0 %'],
      [code('D02'), '2 uholníky – spodný pás', '2× KPL 4 + 16× klinec Ø4×40', 'každé uloženie väzníka na pomúrnici', '92 %'],
      [code('D04'), '1 uholník – horný pás', '1× KPL 4 + 8× klinec', 'krokva K končí na líci väzníka V', '28 %'],
      [code('D05'), '1 uholník – spodný pás', '1× KPL 4 + 8× klinec', 'N cez prvý valbový V; štítový V nad krátkou pomúrnicou; N zavesený na V', '74 %'],
      [code('D06'), '2 uholníky', '2× KPL 4 + 16× klinec', 'zatiaľ bez pravidla', '0 %'],
      [code('E01'), 'krokvová spojka – horný pás', 'spojka + 8× klinec', 'krokva × väzník; N cez V (ak vedľa nie je E01)', '100 %'],
      [code('E03/E04'), 'krokvová spojka LK 1 / LK 2', 'DOMAX LK + 8× klinec', 'v 3D: krokva na väzníku, ľavá/pravá striedavo', '—'],
      [code('F01–F06'), 'zavetrovací väzník zvislý', 'THT Ø6×120 (s OSB Ø6×180) + KPL 4', 'v 3D: zvislý W; číslo = počet THT', '0 %'],
      [code('F07'), 'zavetrenie – 1 THT', '1× THT Ø6×120', 'W ležiaci 82 mm vedľa V: rad skrutiek', '97 %'],
      [code('F08'), 'zavetrenie – 1 THT cez OSB', '1× THT Ø6×180', 'v 3D: krajný W v rade (pod OSB)', '—'],
      [code('G01'), 'čiapka', '2× THT Ø8×160', 'dva väzníky V na jednej osi s prekrytím', '81 %'],
      [code('G02/G03'), 'čiapka / s uholníkom', '2× THT Ø8×120 / KPL 4', 'zatiaľ bez pravidla (26ZK176, prievlak PM)', '0 %'],
      [code('H01'), 'strmeň 140×140', 'strmeň + 2 klince', 'zatiaľ bez pravidla (26ZK138)', '0 %']]
S += [tbl(R, [16 * mm, 33 * mm, 38 * mm, 74 * mm, 13 * mm])]
S += [Spacer(1, 4), P('„—“ = v porovnaní sa nemeralo (kotvy sa porovnávajú zvlášť; E03/E04 a F08 sú v 3D, vo vašich výkresoch ako E01 / F07).', 'note')]

# ---------------------------------------------------------------- podrobne
S += [PageBreak(), P('Podrobné pravidlá', 'h1')]
S += [P('Všeobecné zásady', 'h2')]
S += L(['Nič nevytŕča z dreva ani mimo pomúrnice; kovanie leží na povrchu (na styčníkovom plechu o jeho hrúbku ďalej).',
        'Rovnaký uzol = rovnaké spoje, aj na oboch stranách zrkadlovej dvojice.',
        'Jeden detail na jedno miesto. Väzník na rohu pomúrnice (dve uloženia v jednom bode) = jedno uloženie. Koniec námetku má jedno uloženie.',
        'Keď vzor na mieste nevyhovuje pravidlám, appka si nič nevymýšľa: označí to v Kontrole a rozhodnete vy.',
        'Štítový väzník: zvonka je OSB, kovanie ide dnu.'])

S += [P('A – Kotvenie', 'h2')]
S += [karta('A01', 'Kotvenie pomúrnice', 'Rozperná kotva DOMAX PBK M12×180 + veľkoplošná podložka DIN 440 M12, len zhora.',
            'Tlačidlo A navrhne kotvy podľa pravidla nižšie (ak sú v Pamire nakreslené značkou X, majú prednosť – kotva do stredu X). Kotvy potom posúvate a dopĺňate vy; '
            'do výpisu pomúrnice a skladu sa počítajú bloky, ktoré sú vo výkrese.',
            'V strede poľa medzi dvoma susednými väzníkmi na osi pomúrnice (pole = medzera > 120 mm; dvojitý väzník nie je pole). Ľahká krytina každé pole, ťažká každé druhé. '
            'Za krajným väzníkom 300 mm od neho, najmenej 80 mm (7·d) od konca pomúrnice; keď tam nie je miesto, kotva v krajnom poli pri väzníku – stačí aj kotva v strede krajného poľa do 700 mm od konca. '
            'Pod väzníkom ležiacim pozdĺž pomúrnice nie – vedľa neho s rezervou na uholník. Najmenej 3·d od okraja pomúrnice (EC5 tab. 8.4).',
            'Vy (30. 11.–4. 12.).', 'Hotové. 8. 12. opravené: v 2D sa kotvy kreslili na bod väzníka namiesto do stredu poľa (v 3D boli správne).', 'Výpis: rezerva na styky Σ dĺžka / 5 m × 2.')]

S += [P('B – THT skrutky', 'h2')]
S += [karta('B03', '4× THT – námetok alebo väzník na nárožáku', '4× THT Ø6×100 (2 v spodnom páse, 2 v hornom).',
            '1) Námetok N alebo väzník V končí na nárožáku PN (a N predtým neprešiel cez žiadny väzník).<br/>'
            '2) Nárožák PN prechádza cez <b>prvý valbový väzník</b>, t. j. ten, cez ktorý prechádzajú aj námetky.',
            '1) 133 mm od styku po napájacom prvku (pri šikmom 149 mm), natočený po ňom, zrkadlo podľa strany k vrcholu nárožia.<br/>'
            '2) Na osi PN, 96 mm od stretu smerom k dlhšej časti PN, natočený o 90°.',
            '1) vy; 2) naučené zo SM.dwg (7. 12., 26ZK037, 113, 147, 153, 176).', 'Hotové · zhoda 99 %.',
            'V 3D: skrutky z vonkajšej strany námetku, vodorovne, ~45° v pôdoryse, ~110 mm od konca (90–150), výšky na striedačku 25–75 % pásu; záber ≥ 6d, hrot ≥ 6 mm pod povrchom. '
            'Rohová dvojica zrkadlovo. Námetok bez samostatného horného pásu: horné THT vynechať. Kde to nejde, Kontrola – B05 sa automaticky nedáva.')]
S += [karta('B01', '2× THT – horný pás', '2× THT Ø6×100.',
            '• Nárožná krokva NK × väzník V alebo krokva K.<br/>• Nárožák PN cez väzník, ktorý <b>nie je</b> prvý valbový.<br/>'
            '• Krokva K alebo NK končí na nárožnej krokve NK; vrchol valby NK–NK.<br/>'
            '• Námetok N, ktorý už prešiel cez väzník (tam má D05), končí na PN len horným pásom.',
            'V priesečníku osí; pri námetku na PN na konci námetku, natočený kolmo na neho.',
            'Vy (1.–3. 12.) + naučené zo SM.dwg (7. 12., 26ZK037, 054).', 'Hotové · zhoda 72 % (zvyšok najmä špeciálne zákazky).',
            'V 3D: krokva na NK – obe skrutky z boku krokvy do jej výšky 1/3 a 2/3. NK na valbovom nosníku s uškom – 2 THT vodorovne cez uško.')]
S += [karta('B02', '2× THT – spodný pás', '2× THT Ø8×120.',
            '• Okapová fošňa O končí na námetku N, väzníku V, nárožáku PN alebo inej fošni O.<br/>• Námetok zavesený na väzníku (spolu s D05).',
            'Na konci fošne, natočený po fošni. Pri zavesenom námetku +130 mm / −90 mm od styku.',
            'Naučené zo SM.dwg (7. 12., 26ZK037, 117, 153); zavesený námetok vy (3. 12.).', 'Hotové · zhoda 53 % (26ZK133 má B02 na prvkoch bez popisu).')]
S += [karta('B04 · B05', 'THT Ø6×120', 'B04: 2× THT Ø6×120 v spodnom páse; B05: 4× THT Ø6×120.',
            'B04 zatiaľ bez pravidla (len 26ZK133). B05 = keď 6×100 nestačí – automaticky sa nedáva, hlási sa v Kontrole.', '—', 'Vy.', 'Neautomatizované.')]

S += [P('C – Zavetrovací pás', 'h2')]
S += [karta('C01', 'Zavetrovací pás obojstranne', '2× pás 40 mm / 0,3 m + 16× konvexný klinec Ø4×40.',
            'Nárožák PN končí na nárožnej krokve NK, ktorá ho predlžuje (predĺženie horného pásu nárožáka).',
            'Na osi za koncom PN, 200 mm (u vás 13–344 mm), natočený po PN.',
            'Naučené zo SM.dwg (7. 12., 26ZK037, 113, 147, 153, 176); predtým tu bolo B01.', 'Hotové · zhoda 71 %.')]

S += [P('D – Uholníky', 'h2')]
S += [karta('D02', '2 uholníky – uloženie na pomúrnici', '2× uholník KPL 4 (DOMAX 70×70×55×2,0) + 16× konvexný klinec Ø4×40.',
            'Každý prvok, ktorý pretína stenu s pomúrnicou (dvojica čiar steny ~145 mm, aj šikmo). Koniec presne na líci steny = bez D02.',
            'Pri priesečníku osi prvku a osi pomúrnice, súmerne naprieč pomúrnicou, jeden z každej strany tesne pri sebe (±10 mm). Celé vodorovné rameno na pomúrnici. '
            'Ak sa ramená nezmestia, dvojica sa posunie spolu pozdĺž väzníka; keď sa z druhej strany nezmestí vôbec, oba na jednu stranu a Kontrola hlási „treba širšiu pomúrnicu (aspoň X mm)“.',
            'Vy (1.–3. 12.).', 'Hotové · zhoda 92 %.',
            'Klince podľa EC5 tab. 8.2 × 0,7; ≥ 5d od hrán, 10d od konca; klince oboch strán sa minú výškovo (EC5 8.3.1.1(7)). Tolerancia presahu hrany 2,5 mm.')]
S += [karta('D05', '1 uholník – spodný pás', '1× uholník KPL 4 + 8× konvexný klinec Ø4×40.',
            '1) Námetok N prechádza cez väzník V – len na <b>prvom väzníku od steny</b> (tam končí spodný pás N); na ďalšom, cez ktorý ide už len horný pás, je iba E01.<br/>'
            '2) Štítový väzník leží pozdĺž pomúrnice a pod ním je krátky kus pomúrnice naprieč (styk, kus do 400 mm) – namiesto D02.<br/>'
            '3) Námetok zavesený na väzníku (spolu s B02).',
            '1) V kúte medzi bokom N a lícom V: 45 mm od stretu k dlhšej časti N a 45 mm vpravo, natočený o 90° (u vás rovnako na 60 z 60 miest).<br/>'
            '2) Z vnútornej strany štítového väzníka, 44 mm od jeho osi k stredu stavby.<br/>3) +110 mm / +72 mm od styku.',
            '1), 2) naučené zo SM.dwg (7. 12.); 3) a strana podľa D02 vy (1.–3. 12.).', 'Hotové · zhoda 74 %.',
            'V 3D: v strede výšky pásu, na stranu, kde neprekryje D02 na pomúrnici (do 0,5 m); proti preklopeniu.')]
S += [karta('D04', '1 uholník – horný pás', '1× uholník KPL 4 + 8× konvexný klinec Ø4×40.',
            'Krokva K končí na líci väzníka V (neprechádza cez neho).', '45 mm od stretu po krokve a 45 mm bokom.',
            'Naučené zo SM.dwg (7. 12., 26ZK037, 117, 153).', 'Čiastočne · zhoda 28 % – veľa D04 je v 26ZK138 okolo priamopásových väzníkov a rebríkov, tie ešte nepoznám.')]
S += [karta('D01 · D03 · D06', 'Ďalšie uholníky', 'D01 2× KPL 4 horný pás; D03 4× KPL 4; D06 2× KPL 4.', 'Zatiaľ bez pravidla (D06 v 26ZK138, 147).', '—', '—', 'Neautomatizované.')]

S += [P('E – Krokvová spojka', 'h2')]
S += [karta('E01', 'Krokvová spojka – horný pás', 'Krokvová spojka + 8× konvexný klinec Ø4×40 (v 3D ako E03 ľavá / E04 pravá DOMAX LK 1/2).',
            '• Krokva K pretína väzník V.<br/>• Námetok N pretína väzník V, ak do 80 mm vedľa (krokva 45 mm vedľa) ešte E01 nie je.',
            'V priesečníku osí.',
            'Vy (1.–3. 12.).', 'Hotové · zhoda 100 %.',
            'V 3D: pri jednej krokve striedavo podľa poradia krížení – 1. väzník ľavá, 2. pravá…; keď je pri boku iný prvok, ide na druhý bok. Plechy zvonku na dreve.')]

S += [P('F – Zavetrovací väzník', 'h2')]
S += [karta('F07', 'Zavetrenie – 1 THT (rad)', '1× THT Ø6×120 na každý symbol.',
            'Zavetrovací väzník W (alebo čiara bez popisu na jeho mieste) leží rovnobežne 82 mm vedľa väzníka V (75–90 mm), dĺžka ≥ 1 m.',
            'Na osi W: 150 mm od oboch koncov a medzi nimi súmerne a rovnomerne. Krok = (L − 124) / (počet medzier + 2), najmenší počet medzier, pri ktorom je krok ≤ 900 mm; '
            'prvý vnútorný 62 mm + krok od začiatku. Napr. L = 4708 → krok 765, spolu 7 skrutiek.',
            'Vzorec naučený zo SM.dwg (7. 12., 26ZK147, 153, 159 – sedí na milimetre pri dĺžkach 2488, 3983, 4513, 4708).', 'Hotové · zhoda 97 %. OTÁZKA: 3D dáva krajnému W F08 (Ø6×180 cez OSB, pravidlo z 2. 12.) – vo vašich 10 výkresoch nie je F08 ani raz. S F07 všade by tlačidlo A trafilo 82 %.',
            'V 3D: THT z vonkajšieho líca väzníka cez jeho pás do pásu W; pás W na hornom páse väzníka = 1 THT zhora.')]
S += [karta('F01–F06 · F08', 'Zvislý zavetrovací väzník / cez OSB', 'F01–F03 THT Ø6×120, F04–F06 Ø6×180 (s OSB), + KPL 4; F08 1× THT Ø6×180.',
            'V 3D: zvislý W – dole 1 KPL 4 s 2×4 klincami na každej krajnej zvislici z vnútornej strany, THT z vonkajšieho líca susedného V do krajnej zvislice (1 na 300 mm výšky, 2–5), '
            'hore 1 THT na každom konci zhora. Číslo detailu = počet THT (najmenší F01). F08 = krajný W v rade, pod OSB.',
            'Jeden symbol na W.', 'Vy (2. 12., „sprav a uvidíme potom“).', 'V 3D hotové – čísla OVERIŤ; v 2D zatiaľ nie (F01 15× v 26ZK138, 147).')]

S += [P('G – Čiapka', 'h2')]
S += [karta('G01', 'Čiapka – spojenie väzníkov na jednej osi', '2× THT Ø8×160.',
            'Dva väzníky V na jednej osi sa prekrývajú o 300–2000 mm (nadpojenie).',
            'Na oboch koncoch prekrytia na osi; jeden zrkadlovo, otočené proti sebe.',
            'Naučené zo SM.dwg (7. 12., 26ZK159, 176).', 'Hotové · zhoda 81 % (26ZK159 100 %; 26ZK176 má iné čiapky).')]
S += [karta('G02 · G03', 'Čiapka s prievlakom montáž', 'G02 2× THT Ø8×120; G03 1× KPL 4 + 8 klincov.',
            'V 26ZK176: prievlak montáž PM naprieč cez väzníky V – na každom krížení G02 a 78 mm vedľa G03.', '—', 'Len pozorované, nepotvrdené.', 'Neautomatizované – čaká na vaše potvrdenie.')]

S += [P('H – Detaily', 'h2')]
S += [karta('H01–H08', 'Strmene, pätky, dlhé THT', 'H01 strmeň 140×140; H02 strmeň 50×135; H03 pätky stĺpa; H04/H05 THT Ø8; H06/H07 strmene na chemických kotvách; H08 vnútorný strmeň.',
            'Zatiaľ bez pravidla (H01 16× v 26ZK138 okolo priamopásových väzníkov T a rebríkov GL).', '—', '—', 'Neautomatizované.')]

# ---------------------------------------------------------------- obrázky
S += [PageBreak(), P('Príklady z vašich zákaziek', 'h1'),
      P('Čierne = váš blok z SM.dwg, červené = návrh appky, modré = osi prvkov z Podlaží, sivé = pomúrnica. Hviezdička = zrkadlený blok.', 'note')]
S += [obr('/home/claude/pdfspoje/n_v.png', '26ZK037: námetky N cez prvý valbový väzník – E01 hore na krokve, D05 v kúte medzi N a V.', 112)]
S += [obr('/home/claude/pdfspoje/naroz.png', '26ZK037, roh valby: B03 na nárožáku pri prvom valbovom väzníku, B01 na konci krátkych námetkov a vo vrchole, B03 pri námetkoch na nárožáku.', 112)]
S += [obr('/home/claude/pdfspoje/stit.png', '26ZK153: štítový väzník nad krátkym kusom pomúrnice – D05 zvnútra namiesto D02.', 100)]
S += [obr('/home/claude/pdfspoje/w.png', '26ZK159: zavetrovacie väzníky W 82 mm vedľa V – rad F07, na prekrytí väzníkov G01.', 112)]
S += [obr('/home/claude/pdfspoje/g01.png', '26ZK159: dva väzníky V4 na jednej osi s prekrytím – G01 na oboch koncoch prekrytia.', 95)]

# ---------------------------------------------------------------- otvorené
S += [PageBreak(), P('Čo ešte nie je a čo treba potvrdiť', 'h1')]
S += L(['<b>F08 alebo F07</b> pri krajnom zavetrovacom W pod OSB? Vo vašich výkresoch je všade F07.',
        '<b>G02 + G03 pri prievlaku montáž PM</b> (26ZK176): je to pravidlo na každom krížení PM s väzníkom?',
        '<b>H01, D04, D05 okolo priamopásových väzníkov T a rebríkov GL</b> (26ZK138): kedy záves a kedy uholníky?',
        '<b>B02, B04, E02 na prvkoch bez popisu</b> (26ZK133): o aké prvky ide?',
        '<b>Zvislý zavetrovací väzník F01–F06</b>: v 3D podľa pravidla z 2. 12., v 2D ešte nie; čísla OVERIŤ.',
        '<b>Poloha D04</b> (strana 45 mm) a vzdialenosť <b>C01</b> za koncom PN sa u vás líšia – appka berie priemer; ak má byť pravidlo presné, povedzte podľa čoho.',
        'Rozmery „45 mm“, „96 mm“, „200 mm“ a vzorec F07 sú odčítané z vašich výkresov, nie z normy – sú to polohy symbolov na výkrese, nie predpis pre montáž.'])
S += [Spacer(1, 6), P('Ako sa to overuje', 'h2'),
      P('Pri každej zmene pravidla appka (test <font name="SC">porovnaj_sp.mjs</font>) navrhne spoje na všetkých 10 zákazkách a porovná ich s vašimi SM.dwg. '
        'Nové pravidlo sa nechá len vtedy, keď sa zhoda zlepší a inde nič nepokazí. Ďalšia zákazka s vaším SM.dwg sa dá pridať do porovnania jedným príkazom.')]

doc.build(S)
print('ok')
