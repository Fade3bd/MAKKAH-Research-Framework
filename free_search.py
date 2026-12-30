import mpmath as mp,json
from pathlib import Path
P=Path(__file__).parent
mp.mp.dps=35
rows=[]
for t in ['14','21','25']:
 for x in ['0.1','0.25','0.5','0.75','0.9']:
  for dt in ['-0.3','0.3']:
   s=mp.mpc(x,mp.mpf(t)+mp.mpf(dt)); row={'start':[str(s.real),str(s.imag)]}
   try:
    r=mp.findroot(mp.zeta,(s,s+mp.mpc('.013','.021')),tol=mp.mpf('1e-30'),maxsteps=50)
    row.update(root=[mp.nstr(r.real,30),mp.nstr(r.imag,30)],residual=mp.nstr(abs(mp.zeta(r)),8),on_half=bool(abs(r.real-mp.mpf('.5'))<mp.mpf('1e-25')))
   except Exception as e:row['error']=str(e)
   rows.append(row)
(P/'free_search.json').write_text(json.dumps(rows,indent=2)); print(len(rows),sum(r.get('on_half',False) for r in rows),sum('error' in r for r in rows))
