# EVERY PRINTED FIGURE AGAIN, from the plain tables and today's rota alone. Shares no code with the sheets; reads the PDFs' own text.
import json,subprocess,itertools,re,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[3]
from math import floor
O=sys.argv[1]; DAYS=['sun','mon','tue','wed','thu','fri','sat']; rnd=lambda x:floor(x+.5)
def load(n): return [l.split('\t')[1:] for l in open(f'{O}/bilingual-6_{n}-import.txt').read().strip().split('\n')]
raw=json.loads(subprocess.run(['node','-e',f"import('{(ROOT/'engine/today.js').as_uri()}').then(m=>console.log(JSON.stringify(Object.values(m.bilingualRoster))))"],capture_output=True,text=True).stdout)
TODAY=[['SP' if w[d]=='SPARE' else w[d] if re.match(r'\d\d:',w[d]) else 'RD' for d in DAYS] for w in raw]
D=lambda v:'-' in v
def se(v):
    a,b=[int(x[:2])*60+int(x[3:]) for x in v.split('-')]; return a,b if b>a else b+1440
ln=lambda v:se(v)[1]-se(v)[0]; hm=lambda m:f'{int(m)//60}h {int(m)%60:02d}m'; none=lambda n:str(n) if n else 'none'
fours=list(itertools.combinations(range(1,7),4))
def calc(R):
    L=len(R); y=52/L; N=L*7; q=[v for w in R for v in w]; cov=[i for i in range(L) if R[i][1]=='SP']; W=[w for w in R if w[1]!='SP']; f={}; Y=lambda n:rnd(n*y)
    nx=lambda i:R[(i+1)%L]
    f['off']=Y(sum(R[i][6]=='RD' and nx(i)[0]=='RD' for i in range(L))); f['both']=Y(sum(D(R[i][6]) and D(nx(i)[0]) for i in range(L)))
    f['one']=Y(sum(D(R[i][6])!=D(nx(i)[0]) for i in range(L)))      # one day KNOWN to be worked; the other off, or a cover week's
    o=[i for i in range(L) if R[i][6]=='RD' and nx(i)[0]=='RD']; f['wait']=max(((o[(j+1)%len(o)]-o[j]-1)%L)+1 for j in range(len(o))) if o else None
    br=[]
    for i in range(N):
        if q[i]=='RD' and q[i-1]!='RD':
            r=0
            while q[(i+r)%N]=='RD': r+=1
            br.append(r)
    f['long']=Y(sum(r>=3 for r in br)); f['single']=Y(sum(r==1 for r in br)); f['breaks']=(sum(r>=2 for r in br),len(br))
    f['late']=Y(sum(D(v) and se(v)[1]>=1380 for v in q)); f['open']=Y(sum(D(q[i]) and i%7>0 and q[i].startswith('06:20') for i in range(N))); f['seven']=Y(sum(D(q[i]) and i%7>0 and se(q[i])[0]<=420 for i in range(N)))
    ms=[v for w in R for v in w[1:] if D(v)]; f['over']=Y(sum(ln(v)>510 for v in ms)); f['longest']=max(ln(v) for v in q if D(v)); f['avg']=sum(map(ln,ms))/len(ms)
    k=lambda v:'E' if se(v)[0]<660 else 'L'; f['E']=[ln(v) for v in q if D(v) and k(v)=='E']; f['L']=[ln(v) for v in q if D(v) and k(v)=='L']
    kinds=['C' if w[1]=='SP' else (lambda s:s.pop() if len(s)==1 else 'M')({k(v) for v in w if D(v)}) for w in R]; f['mixed']=Y(kinds.count('M'))
    def blk(j):
        b=0
        for t in 'EL':
            for s in range(L):
                n=0
                while n<L and (kinds[(s+n)%L]==t or (j and kinds[(s+n)%L]=='C')): n+=1
                b=max(b,n)
        return b
    f['blk']=(blk(0),blk(1)); f['oneTime']=Y(sum(len({v for v in w[1:6] if D(v)})==1 for w in W)); f['turns']=[len({v for v in w[1:6] if D(v)}) for w in R]
    f['rest']=min(1440+se(q[(i+1)%N])[0]-se(q[i])[1] for i in range(N) if D(q[i]) and D(q[(i+1)%N])); f['six']=Y(sum(sum(map(D,w))>=6 for w in W))
    f['hrs']=[sum(ln(v) for v in w[1:] if D(v)) for w in W]; f['days']=[sum(map(D,w[1:])) for w in W]; f['alldays']=sorted(sum(map(D,w)) for w in W); f['times']={v for v in q if D(v)}
    a=[sum(se(v)[0] for v in w if D(v))/sum(map(D,w)) if any(map(D,w)) else None for w in R]; st=[abs(a[(i+1)%L]-a[i]) for i in range(L) if a[i] is not None and a[(i+1)%L] is not None]; f['step']=rnd(sum(st)/len(st))
    f['sat']=Y(sum(D(w[6]) for w in R)); f['sun']=Y(sum(D(w[0]) for w in R)); f['sunlen']={ln(w[0])//60 for w in R if D(w[0])}; f['sh']=sum(ln(w[6]) for w in R if D(w[6]))*y/60; f['uh']=sum(ln(w[0]) for w in R if D(w[0]))*y/60; f['cover']=Y(len(cov)); f['sunw']=(sum(D(w[0]) for w in W),len(W))
    # leave: every first day; a cover week costs at most four
    def cost(s,n):
        c=0; used={}; out=[]
        for i in range(n):
            j=(s+i)%N; wk=((s+i)//7); v=q[j]
            if j%7 and v!='RD':
                if v=='SP': used[wk]=used.get(wk,0)+1; c+=used[wk]<=4
                else: c+=1
            out.append(c)
        return out
    rs=[cost(s,28)[27] for s in range(N)]; f['leave']=(min(rs),rnd(sum(rs)/N),max(rs))
    # fatigue: fixed, then each cover week's four shifts of 8h 45m and its Sunday as badly as they can fall
    def runs(on,mins):
        r=b=0
        for v in on+on: r=r+1 if v else 0; b=max(b,r)
        c=g=t=0
        for i in range(2*N):
            if on[i%N]: c+=1; g=max(g,c); t=0
            else: t+=1; c=0 if t>=2 else c
        return b,g,max(sum(mins[(i+j)%N] for j in range(7)) for i in range(N))
    fx=runs([D(v) for v in q],[ln(v) if D(v) else 0 for v in q]); w=[0,0,0]
    for pick in itertools.product(fours,repeat=len(cov)):
        P=dict(zip(cov,pick)); on=[D(v) or (v=='SP' and (i%7==0 or i%7 in P[i//7])) for i,v in enumerate(q)]; m=[ln(v) if D(v) else 525 if on[i] else 0 for i,v in enumerate(q)]
        w=[max(x,z) for x,z in zip(w,runs(on,m))]
    f['run']=(fx[0],w[0]); f['ff11']=(fx[1],w[1]); f['s7']=(fx[2],w[2])
    B=F=J=0
    for i in range(N):
        a1,b1=q[i],q[(i+1)%N]
        if D(a1) and D(b1): d=se(b1)[0]-se(a1)[0]; B+=d<0; F+=d>0; J+=abs(d)>120
    f['rot']=(B,F); f['jump']=J; dawn=[D(v) and 300<=se(v)[0]<420 for v in q]; r=b=0
    for v in dawn+dawn: r=r+1 if v else 0; b=max(b,r)
    f['dawn']=(sum(dawn),b)
    return f
names=sys.argv[2:] or ['Option-A','Option-B','Option-C','Option-D','Option-E','Wildcard','Wildcard-2','Wildcard-3','Wildcard-4']; T=calc(TODAY); X={n:calc(load(n)) for n in names}; up=lambda p:str(p[0]) if p[0]==p[1] else f'{p[0]} (up to {p[1]})'
def pay(f,o):
    s=.25*(f['sh']-T['sh'])*21.49; u=1.5*(f['uh']-T['uh'])*21.49; n=50 if o else 10; v=rnd((s+(u if o else 0))/n)*n; return f'£{v:,} more'
bad=0; tot=0
def txt(n,*a): return subprocess.run(['pdftotext',*a,f'{O}/bilingual-6_{n}.pdf','-'],capture_output=True,text=True).stdout.replace('\u2060','')
def row(t,label,*want):
    global bad,tot
    hits=[re.sub(r'[✓▲●⚠]',' ',l) for l in t.split('\n') if l.strip().startswith(label)]; tot+=1
    ok=any(re.sub(r'\s+',' ',h.strip()[len(label):]).strip().startswith(' '.join(want)) for h in hits)
    if not hits:   # a label over two lines: its figures are on one of them, or on a line of their own between, and must be all the figures there
        L=t.split('\n'); at=[i for i,l in enumerate(L) if len(l.strip())>12 and label.startswith(re.split(r'\s{2,}',l.strip())[0])]
        hits=[re.sub(r'[✓▲●⚠]',' ',l) for i in at[:1] for l in L[max(0,i-1):i+3]]; norm=lambda x:re.sub(r'\s+',' ',x).strip()
        ok=any(norm(h)==norm(' '.join(want)) or any(norm(h)==norm(label[a:b]+' '+' '.join(want)) for a in (0,) for b in range(8,len(label))) or any(norm(h)==norm(label[a:]+' '+' '.join(want)) for a in range(8,len(label))) for h in hits)
    if not ok: bad+=1; print('   DIFFERS',label,'| counted:',*want,'| printed:',[re.sub(r'\s+',' ',h.strip())[:110] for h in hits][:2])
span=lambda a:f'{hm(min(a))}–{hm(max(a))}'
for n in names:
    f=X[n]; t=txt(n,'-layout','-f','2','-l','2'); print(n); y=lambda k:(none(T[k]),none(f[k]))
    for lab,k in [('Full weekends off, a year','off'),('Weekends working both days, a year','both'),('Weekends working one day, a year','one'),('Breaks of three days or more, a year','long'),('Single rest days, a year','single'),('Weeks on one shift time, a year','oneTime'),('Weeks mixing earlies and lates, a year','mixed'),('Six-day weeks, a year','six'),('Cover weeks, a year','cover'),('Finishes at 23:00 or later, a year','late'),('Starts at 07:00 or earlier, a year','seven'),('Shifts over 8h 30m, Mon–Sat, a year','over'),('Saturdays worked, a year','sat'),('Sundays worked, a year','sun')]: row(t,lab,*y(k))
    if f['open']: row(t,'Starts at 06:20, a year',*y('open'))
    row(t,'Leave for 28 days off in a row, at best',f"{T['leave'][0]} days",f"{f['leave'][0]} days"); row(t,'Most days in a row',up(T['run']),up(f['run'])); row(t,'Shortest rest between shifts',hm(T['rest']),hm(f['rest'])); row(t,'Weeks of earlies, or of lates, in a row',up(T['blk']),up(f['blk']))
    row(t,'Average shift · longest shift',*[f"{hm(g['avg'])} · {hm(g['longest'])}" for g in (T,f)]); row(t,'Early shifts, shortest to longest',span(T['E']),span(f['E'])); row(t,'Late shifts, shortest to longest',span(T['L']),span(f['L'])); row(t,'Change of start time, week to week',hm(T['step']),hm(f['step']))
    row(t,'Different shift times',str(len(T['times'])),f"{len(f['times'])} ({len(f['times']&T['times'])} worked today)"); row(t,'Your pay, about, with no overtime','—',pay(f,0)); tot+=1
    if pay(f,1) not in t: bad+=1; print('   DIFFERS pay with Sundays',pay(f,1))
    assert set(f['hrs'])=={2100} and set(f['days'])=={4}
    t5=txt(n,'-layout','-f','5','-l','5'); flat=re.sub(r'\s+',' ',t5)
    row(t5,'Too many shifts without a two-day break') if 0 else None
    for w in [f"{f['rot'][0]} backward / {f['rot'][1]} forward",f"{T['rot'][0]} backward / {T['rot'][1]} forward",hm(f['s7'][0]),(f"up to {hm(f['s7'][1])}" if f["s7"][1]>f["s7"][0] else hm(f["s7"][1])),hm(T['s7'][0]),f"up to {hm(T['s7'][1])}",hm(f['rest'])]:
        tot+=1
        if w not in flat: bad+=1; print('   DIFFERS page 5 lacks',w)
    present=lambda g:(g['ff11'][0]>13)+(g['rot'][0]>g['rot'][1])+(g['jump']>0)+(g['rest']<720)+(g['s7'][0]>3300)+(g['dawn'][1]>4), 
    print('   fatigue: 13+ shifts',f['ff11'],'jumps',f['jump'],'dawn',f['dawn'],'| today',T['ff11'],T['jump'],T['dawn'])
    t4=txt(n,'-layout','-f','4','-l','4'); yy=52/6
    for v in sorted(f['times']|T['times']):
        R=load(n); c=lambda R,s:rnd(sum(w[i]==v for w in R for i in s)*52/len(R)); want=[c(g,s) for g in (TODAY,R) for s in ([1,2,3,4,5],[6],[0])]; want=[str(x) for x in want if x]
        l=[x for x in t4.split('\n') if x.strip().startswith(v.replace('-','–')) and ('Early' in x or 'Late' in x) and '·' in x and 'h' in x]; got=re.findall(r'\d+',re.split(r'Early|Late',l[0],maxsplit=1)[1]) if l else None; tot+=1
        if got is None or got[:len(want)]!=want: bad+=1; print('   DIFFERS page 4',v,want,got)
        tot+=1; tag='new' if v not in T['times'] else 'dropped' if v not in f['times'] else ''
        if tag and tag not in l[0] or not tag and re.search('new|dropped',l[0][:50]): bad+=1; print('   DIFFERS tag',v,tag)
    for w in (f"{f['breaks'][0]} of {f['breaks'][1]}",f"{T['breaks'][0]} of {T['breaks'][1]}",f"{f['sunw'][0]} of {f['sunw'][1]}"):
        tot+=1
        if w not in t4: bad+=1; print('   DIFFERS page 4 shape',w)
short=lambda p:'+'+p[:-5] if len(names)>5 else p   # with more than five designs a cell reads +£1,750 and 17 × 9h; with more than seven, 2 to 4 for 2 (up to 4)
upto=lambda p:re.sub(r' \(up to (\d+)\)',r' to \1',up(p)) if len(names)>7 else up(p)
SIDE='_'.join(['side-by-side']+(names if len(names)<4 else [])); t=txt(SIDE,'-layout','-l','1'); print('side by side'); ALL=[T]+[X[n] for n in names]
# the boxes are read by where their words stand on the paper: a label, the lines under it, and the figure to its left
WORDS=[(float(a),float(b),w.replace('\u2060','')) for a,b,w in re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)"[^>]*>([^<]*)</word>',subprocess.run(['pdftotext','-bbox','-l','1',f'{O}/bilingual-6_{SIDE}.pdf','-'],capture_output=True,text=True).stdout)]
low=max(y for x,y,w in WORDS if w=='same' and any(v=='The' and abs(b-y)<3 for a,b,v in WORDS)); WORDS=[z for z in WORDS if z[1]>low+8]
flow=lambda ws:' '.join(w for x,y,w in sorted(ws,key=lambda z:(round(z[1]/3),z[0])))
def boxes():
    for x0,y0,w0 in WORDS:
        text=flow([z for z in WORDS if x0-1<=z[0]<x0+115 and y0-1<=z[1]<y0+26]); left=' '.join(z[2] for z in sorted(z for z in WORDS if x0-95<z[0]<x0-2 and y0-7<z[1]<y0+17 and not re.search('[✓▲]',z[2]))); yield left,text
BOXES=list(boxes())
def box(lab,v,now):   # a figure the same on every design is in a box under the table: its figure, its label, then today's
    global bad,tot
    tot+=1; ok=any((l==v or l.endswith(' '+v)) and x.startswith(f'{lab} '+('as today' if v==now else f'today {now}')) for l,x in BOXES)
    if not ok: bad+=1; print('   DIFFERS box',lab,'| counted:',v,'| today:',now)
def side(lab,fn):
    c=list(map(fn,ALL)); row(t,lab,*c) if len(set(c[1:]))>1 else box(lab,c[1],c[0])
for lab,fn in [('Full weekends off, a year',lambda g:none(g['off'])),('Longest wait between full weekends, in weeks',lambda g:str(g['wait'] or '—')),('Weekends working both days, a year',lambda g:none(g['both'])),('Weekends working one day, a year',lambda g:none(g['one'])),('Leave for 28 days off in a row, at best',lambda g:f"{g['leave'][0]} days"),('Breaks of three days or more, a year',lambda g:none(g['long'])),('Single rest days, a year',lambda g:none(g['single'])),('Shortest rest between shifts',lambda g:hm(g['rest'])),('Finishes at 23:00 or later, a year',lambda g:none(g['late'])),('Starts at 06:20, a year',lambda g:none(g['open'])),('Longest shift, any day',lambda g:hm(g['longest'])),('Shifts over 8h 30m, Mon–Sat, a year',lambda g:none(g['over'])),('Weeks on one shift time, a year',lambda g:none(g['oneTime'])),('Weeks mixing earlies and lates, a year',lambda g:none(g['mixed'])),('Weeks of earlies, or of lates, in a row',lambda g:upto(g['blk'])),('Change of start time, week to week',lambda g:hm(g['step'])),('New shift times to learn',lambda g:none(len(g['times']-T['times']))),('Most days in a row',lambda g:str(g['run'][1])),('Most hours in any seven days',lambda g:hm(g['s7'][1])),('Most shifts without a two-day break',lambda g:str(g['ff11'][1])),('Most starts before 07:00 in a row',lambda g:none(g['dawn'][1])),('Sundays worked, a year',lambda g:f"{g['sun']} × {min(g['sunlen'])}{'h' if len(names)>5 else ' hours'}"),('Your pay, about, with your Sundays',lambda g:'—' if g is T else short(pay(g,1))),('Your pay, about, with no overtime',lambda g:'—' if g is T else short(pay(g,0)))]: side(lab,fn)
for lab,k in [('Six-day weeks, a year','six'),('Saturdays worked, a year','sat'),('Cover weeks, a year','cover')]: side(lab,lambda g:none(g[k]))
tot+=1; flat=re.sub(r'\s+',' ',t); av={g['leave'][1] for g in ALL[1:]}
if len(av)!=1 or f'{av.copy().pop()} days' not in flat: bad+=1; print('   DIFFERS leave on average',av)
# the rotas on the other sides: every shift, rest day and cover day, counted
back=txt(SIDE,'-layout','-f','2'); want=[w for g in [TODAY]+[load(n) for n in names] for w in g]
starts=[v.split('-')[0] for w in want for v in w if D(v)]; ends=[v.split('-')[1] for w in want for v in w if D(v)]
seen=[x for x in re.findall(r'\d\d:\d\d',re.sub(r'at \d\d:\d\d|\d\d:\d\d or','',back))]; tot+=len(want)   # not the “at 23:00 or later” of what sets each apart
if sorted(seen)!=sorted(starts+ends): bad+=1; print('   DIFFERS the rotas: the times printed are not the times in the tables')
sp=len(re.findall(r'\bSP\b',back)); rd=len(re.findall(r'\bRD\b',back))
if (sp,rd)!=(sum(v=='SP' for w in want for v in w),sum(v=='RD' for w in want for v in w)): bad+=1; print('   DIFFERS the rotas: cover or rest days',sp,rd)
if Path(f'{O}/bilingual-6_at-a-glance.pdf').exists() and len(names)<4:   # the shortlist on one side: its rotas, and every figure in its sentences
    g=re.sub(r'\s+',' ',txt('at-a-glance')); q=re.findall(r'\d\d:\d\d–\d\d:\d\d|\bRD\b|\bSP\b',txt('at-a-glance')); tot+=1
    if sorted(q)!=sorted([v.replace('-','–') for w in want for v in w]): bad+=1; print('   DIFFERS at a glance: the rotas')
    P=[X[n] for n in names]; one=lambda k:{str(p[k]) for p in P}; say=[f"{T['leave'][0]} days’ leave can give 28 days off",f"about {'/'.join(one('off'))} full weekends off (today {none(T['off'])}) and {'/'.join(one('sun'))} Sundays (today {T['sun']})"]
    for n,p in zip(names,P):
        low=lambda k:p[k]==min(o[k] for o in P); top=lambda k:p[k]==max(o[k] for o in P); say+=[f"Earliest start {min(v for v in p['times'])[:5]}, Sundays {min(p['sunlen'])} hours"]
        if n=='Option-C': say+=[f"about {p['long']} a year of three days or more"]*top('long')+[f"about {hm(p['step'])} from week to week"]*top('step')
        if n=='Option-D': say+=['No single rest days, and smaller changes of start time than today']*(p['single']==0 and p['step']<T['step'])+[f"{p['blk'][0]} in a row, or {p['blk'][1]} if a cover week falls badly"]*top('blk')
        if n=='Wildcard-4': say+=[f"never more than {p['wait']} weeks apart"]*low('wait')+[f"about {p['both']} weekends a year working both days, and no breaks of three days or more"]*(top('both') and p['long']==0)
    if T['leave'][0]>=min(p['leave'][0] for p in P) or T['off'] or len(say)!=11: bad+=1; print('   DIFFERS at a glance: a sentence is not true')
    for w in say:
        tot+=1
        if w not in g: bad+=1; print('   DIFFERS at a glance lacks:',w)
print(f'{tot} printed figures or rows checked, {bad} differ')
