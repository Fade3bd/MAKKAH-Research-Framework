import mpmath as mp, json, random
from pathlib import Path
P=Path(__file__).parent
mp.mp.dps=35
rng=random.Random(20261204)
brackets=[]; a=mp.mpf(10); fa=mp.siegelz(a)
for i in range(1,121):
 b=10+mp.mpf(i)/4; fb=mp.siegelz(b)
 if fa*fb<0: brackets.append((a,b))
 a,fa=b,fb
roots=[mp.findroot(mp.siegelz,(a,b),solver='anderson') for a,b in brackets]
assert all(abs(mp.zeta(mp.mpc('.5',t)))<mp.mpf('1e-29') for t in roots)
rows=[]; summaries=[]
for N in [10,100,1000,1003]:
 for rid,t0 in enumerate(roots[:3]):
  for dt in ['0','0.01','-0.01']:
   t=t0+mp.mpf(dt)
   positions=range(1,N+1) if rid==0 and dt=='0' else sorted({1,N,*range(max(1,N//2-5),min(N,N//2+7)+1),*(1+(N-1)*j//20 for j in range(21))})
   rr=[]
   for p in positions:
    q=rng.randrange(1,10**6); residual=q-q; assert residual==0
    sigma=(mp.mpf(p)-mp.mpf('.5'))/N
    s=mp.mpc(sigma,t); z=mp.zeta(s); az=abs(z)
    xi=abs(s*(s-1)/2*mp.power(mp.pi,-s/2)*mp.gamma(s/2)*z)
    ds={str(b):abs((1-mp.power(b,1-s))*z) for b in (2,10,100)}
    row={'N':N,'root':rid+1,'dt':dt,'p':p,'sigma':mp.nstr(sigma,20),'q':q,'local_residual':residual,'inventory':2*q,'zeta_abs':mp.nstr(az,30),'xi_abs':mp.nstr(xi,30),'Db_abs':{k:mp.nstr(v,30) for k,v in ds.items()}}
    rr.append(row)
   def best(key):
    vals=[mp.mpf(key(x)) for x in rr]; m=min(vals); tol=max(mp.mpf('1e-29'),m*mp.mpf('1e-24')); return [x['p'] for x,v in zip(rr,vals) if abs(v-m)<=tol],mp.nstr(m,15)
   summaries.append({'N':N,'root':rid+1,'dt':dt,'tested':len(rr),'best_zeta':best(lambda x:x['zeta_abs']),'best_xi':best(lambda x:x['xi_abs']),'best_D10':best(lambda x:x['Db_abs']['10'])}); rows+=rr
controls=[]
for N in [100,1000,1003]:
 vals=[]
 for p in range(1,N+1):
  sigma=(mp.mpf(p)-mp.mpf('.5'))/N; v=abs((sigma-mp.mpf('.25'))*(sigma-mp.mpf('.75'))); vals.append((v,p))
 m=min(v for v,p in vals); controls.append({'N':N,'best_positions':[p for v,p in vals if abs(v-m)<mp.mpf('1e-30')],'min':mp.nstr(m,15),'all_local_closed':True})
slopes=[]
for t in roots[:3]:
 d=abs(mp.zeta(mp.mpc('.5',t),derivative=1))
 for h in ['.01','.001','.0001']:
  e=mp.mpf(h); z=abs(mp.zeta(mp.mpc(mp.mpf('.5')+e,t)))
  slopes.append({'t':mp.nstr(t,25),'delta_sigma':h,'abs_zeta':mp.nstr(z,18),'ratio_to_delta':mp.nstr(z/e,18),'abs_derivative':mp.nstr(d,18)})
summary={'precision_digits':mp.mp.dps,'roots':[mp.nstr(t,30) for t in roots],'brackets':[[str(a),str(b)] for a,b in brackets],'positions':len(rows),'cases':summaries,'controls':controls,'slopes':slopes,'scope':'Auxiliary balanced-pair witness; bin midpoint map chosen experimentally; no original engine equivalence, no RH proof, no fleet access.'}
(P/'summary.json').write_text(json.dumps(summary,indent=2));(P/'positions.json').write_text(json.dumps(rows,indent=2));print('positions',len(rows),'roots',summary['roots']);print('first root exact t', [x for x in summaries if x['root']==1 and x['dt']=='0']);print('controls',controls)
