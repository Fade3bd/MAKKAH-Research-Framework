'use strict';
// Astronomy supplies visual geometry only; numeric state is sourced from the archived Lean ledger.
const COSMIC=(()=>{
 const T=2*Math.PI, A='#9fe8ff', B='#e0c8ff', W='#f5fbff', M='#a2bbd4';
 const rnd=(id,salt=0)=>{let x=Math.imul(id+1,0x9e3779b1)^Math.imul(salt+1,0x85ebca6b);x^=x>>>16;x=Math.imul(x,0x7feb352d);x^=x>>>15;x=Math.imul(x,0x846ca68b);return ((x^x>>>16)>>>0)/4294967296;};
 const p=(x,y,r,a,q=.56)=>[x+r*Math.cos(a),y+q*r*Math.sin(a)];
 const path=(d,c,w=1,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
 const fmt=x=>BigInt(x).toLocaleString('en-US');
 const defs2=`<defs><radialGradient id="cosmic-halo"><stop stop-color="#b9ecff" stop-opacity=".44"/><stop offset=".25" stop-color="#8278ed" stop-opacity=".16"/><stop offset="1" stop-color="#253d77" stop-opacity="0"/></radialGradient><radialGradient id="cosmic-star"><stop stop-color="#fff"/><stop offset=".28" stop-color="#e1f3ff"/><stop offset="1" stop-color="#647caa" stop-opacity="0"/></radialGradient></defs>`;
 const head=(ar,en)=>tx(400,31,tr(ar,en),23,W,750);
 const foot=(ar,en)=>tx(400,418,tr(ar,en),15,M,600);
 const fnum=n=>Number(n).toFixed(1);
 function glow(x,y,r,opacity=1){return `<circle cx="${fnum(x)}" cy="${fnum(y)}" r="${fnum(r)}" fill="url(#cosmic-halo)" opacity="${opacity}"/>`;}
 function el(x,y,rx,ry,c=A,op=.3,ang=0){return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${c}" stroke-width=".8" opacity="${op}" transform="rotate(${ang} ${x} ${y})"/>`;}
 // Reproducible, irregular spiral layout. Each mark corresponds to one real block row.
 function galaxy(x,y,R,id,time,zoom=1){
  const angle=rnd(id,8)*T, flat=.44+.28*rnd(id,9), dir=id%2?-1:1, paths=['','',''],tails=['','',''];
  let art=glow(x,y,R*1.35,.8);const cs=Math.cos(angle),sn=Math.sin(angle);
  function point(r,a){let u=r*Math.cos(a),v=r*flat*Math.sin(a);return [x+u*cs-v*sn,y+u*sn+v*cs];}
  for(const row of COSMIC_BLOCKS){const j=row[0], k=(id+1)*109+j, arm=j%3, r=R*(.13+.83*Math.sqrt(rnd(j,12))), phase=dir*time*(.38+.35/(.25+r/R));const a=arm*T/3+3.1*r/R+(rnd(k,2)-.5)*.8+phase;const q=point(r,a),q0=point(r,a-dir*.12);const idx=row[3]<10020000000?2:arm;paths[idx]+=`M${fnum(q[0])} ${fnum(q[1])}h.05`;tails[idx]+=`M${fnum(q0[0])} ${fnum(q0[1])}L${fnum(q[0])} ${fnum(q[1])}`;}
  for(let k=0;k<3;k++){let c=k===0?A:k===1?B:W;art+=path(tails[k],c,Math.max(.35,R/130),.24)+path(paths[k],c,Math.max(1.05,R/42),.9);}
  art+=`<circle cx="${x}" cy="${y}" r="${Math.max(2,R*.15)}" fill="url(#cosmic-star)"/>`;
  if(zoom&&R>65){for(let j=0;j<3;j++){const rr=R*(.3+j*.24);art+=el(x,y,rr,rr*flat,A,.12,angle*180/Math.PI);}}
  return art;
 }
 function center(i,n,t){if(n===1)return [400,224];const a=i*2.399963229728653+(rnd(i,6)-.5)*.18+t*.045;const r=Math.sqrt((i+.5)/n);return [400+310*r*Math.cos(a),224+135*r*Math.sin(a)];}
 function composition(s,f){
  const n=2**s, old=s?n/2:1, q=ease(f), R=Math.min(143,Math.max(12,172/Math.sqrt(n))), oldR=Math.min(143,Math.max(12,172/Math.sqrt(old)));let art=defs2+head('كون عددي · التضاعف المستقل','Numerical universe · independent doubling');
  // New copies acquire their identities at the step boundary, then travel away from the parent.
  for(let i=0;i<n;i++){const src=center(i%old,old,s),dest=center(i,n,s+f);const x=lerp(src[0],dest[0],q),y=lerp(src[1],dest[1],q);if(i>=old){art+=path(`M${src[0]} ${src[1]}Q400 224 ${x} ${y}`,B,.8,.25*(1-q));}art+=galaxy(x,y,lerp(oldR,R,q)*(s===0?(.45+.55*q):1),i,s+f);if(n<=8)art+=tx(x,y+R*.68+12,`1T · #${i+1}`,n<=2?15:11,W);}
  let cert=LIVE_CERT[s];art+=tx(400,76,`${fmt(cert.N)}  ·  2^${s}`,27,W,750)+foot('كل جرم مضيء سجل كتلة · التوزيع البصري لا يغيّر الشهادة','Each luminous body is a block record · layout leaves the certificate unchanged');
  return {markup:art,metrics:[[tr('النسخ المستقلة','Independent copies'),cert.copies],[tr('الخانات المركبة','Composed positions'),fmt(cert.N)],[tr('سجلات الكتل','Block records'),fmt(cert.blocks)],['A / C',`${cert.A} / ${cert.C}`]]};
 }
 // Eccentric anomaly solver, normalized Kepler orbit around a focus; not an N-body model.
 function kepler(a,e,m){let E=m;for(let i=0;i<8;i++)E-=(E-e*Math.sin(E)-m)/(1-e*Math.cos(E));return [a*(Math.cos(E)-e),a*Math.sqrt(1-e*e)*Math.sin(E)];}
 function projected(u,v,tilt,roll){let y=v*Math.cos(tilt);return [u*Math.cos(roll)-y*Math.sin(roll),u*Math.sin(roll)+y*Math.cos(roll)];}
 function orbit(s,f){const k=s===0?0:s-1+ease(f),ang=k*T/10, cx=400,cy=222, R=156,tilt=.66+.24*Math.sin(ang*.5),roll=.18*Math.sin(ang);let art=defs2+head('الواحد الحامل · المساران المتعاكسان','Carrier · opposing paths');
  // View of a changing projection of the SAME geometric orbit. The arithmetic angle is unchanged.
  const pos=(r,a)=>{const [u,v]=projected(r*Math.cos(a),r*Math.sin(a),tilt,roll);return [cx+u,cy+v];};
  for(let i=0;i<4;i++){const r=R*(.46+i*.18);let d='';for(let j=0;j<=96;j++){const q=pos(r,j*T/96);d+=(j?'L':'M')+fnum(q[0])+' '+fnum(q[1]);}art+=path(d+'Z',i===3?A:M,i===3?1.5:.65,i===3?.66:.24);}
  art+=glow(cx,cy,88)+`<circle cx="${cx}" cy="${cy}" r="35" fill="url(#cosmic-star)"/>`+tx(cx,cy,'1',23,'#10233b',800);
  for(let i=0;i<10;i++){let q=pos(R,i*T/10-Math.PI/2);art+=tx(q[0],q[1]-12,i,12,M);}
  for(let sign of [-1,1]){const color=sign>0?A:B;let d='';for(let j=0;j<=80;j++){let q=pos(R,-Math.PI/2+sign*ang*j/80);d+=(j?'L':'M')+fnum(q[0])+' '+fnum(q[1]);}art+=path(d,color,3,.75);let q=pos(R,-Math.PI/2+sign*ang);art+=glow(...q,23)+circ(...q,7,color,W,1.4)+tx(q[0],q[1]+18,sign>0?'+':'−',13,color);}
  // Kepler comparison inset: the astronomical body follows its own independent model.
  const bx=665,by=286,e=.32;art+=glow(bx,by,28)+circ(bx,by,5,W,'none',0);for(let i=0;i<3;i++){const a=26+i*20,ec=.16+i*.08,m=(s+f)*.9*(46/a)**1.5+i*T/3;art+=el(bx-a*ec,by,a,a*Math.sqrt(1-ec*ec)*.65,M,.55);const q=kepler(a,ec,m),c=i===0?W:i===1?A:B;art+=glow(bx+q[0],by+q[1]*.65,12,.8)+circ(bx+q[0],by+q[1]*.65,3+i*.9,c,W,.6);}art+=tx(bx,365,tr('كبلر · ثلاثة كواكب','Kepler · three planets'),13,M);
  art+=tx(400,74,`${(k*36).toFixed(1)}° / 360°`,25,W,750)+foot('الطي والمنظور لا يغيّران زاوية البرهان · كبلر نموذج مستقل','Projection preserves proof angle · Kepler is a separate model');
  return {markup:art,metrics:[['θ',(k*36).toFixed(1)+'°'],[tr('الفجوة','Remaining gap'),(360-k*36).toFixed(1)+'°'],['k',s],['e (Kepler)','0.16 / 0.24 / 0.32']]};
 }
 function zeta(s,f){let art=defs2+head('أصفار زيتا · المستوى العقدي والأطوار','Zeta zeros · complex plane & phases');const X=r=>72+r*290,Y=t=>236-t/60*145;art+=rect(72,91,290,290,'#0a1426',M,5,.66)+line(X(.5),91,X(.5),381,A,1.5,'4 5')+line(72,236,362,236,M,1);[0,.5,1].forEach(r=>art+=tx(X(r),397,r,12,W));[-60,-30,0,30,60].forEach(t=>art+=tx(51,Y(t),t,11,M));
  for(let i=0;i<LIVE_ZEROS.length;i++){for(let sign of [-1,1]){const y=Y(sign*LIVE_ZEROS[i]),c=sign>0?A:B;art+=circ(X(.5),y,3.8,c,'none',0,.95)+circ(X(.5),y,5+2*Math.sin(f*T+i),'none',c,.7,.5);}}
  const j=Math.min(11,Math.floor((s+f)*3)),g=LIVE_ZEROS[j], cx=575,cy=236,R=111;
  art+=el(cx,cy,R,R,M,.55)+glow(cx,cy,110,.75)+line(cx-R,cy,cx+R,cy,M,.7)+line(cx,cy-R,cx,cy+R,M,.7);
  // Show individual complex phases of n^(-s); no summation or claim of zero localization.
  for(let n=1;n<=12;n++){const a=-g*Math.log(n),r=R/Math.sqrt(n),q=p(cx,cy,r,a,1),c=n%2?A:B;art+=line(cx,cy,...q,c,1,.4)+circ(...q,3.5,c,'none',0)+tx(q[0]+8,q[1]-8,n,10,W);}
  art+=tx(cx,95,'n⁻ˢ · s = ½ + iγ',20,W)+tx(cx,372,'γ = '+g.toFixed(8),16,W)+foot('24 صفراً عددياً · الأطوار حدود منفردة وليست مجموع زيتا','24 numerical zeros · phases are individual terms, not a zeta sum');
  return {markup:art,metrics:[[tr('العينة','Sample'),24],['Re(s)',.5],['γ',g.toFixed(12)],['n',12]]};
 }
 return {paint:(i,s,f)=>i===2?composition(s,f):i===6?orbit(s,f):i===5?zeta(s,f):null,kepler,rnd};
})();
// No third-party image request until the user actually opens the reference drawer.
document.addEventListener('DOMContentLoaded',()=>{
 const drawer=document.getElementById('astronomy-index');if(!drawer)return;
 drawer.addEventListener('toggle',()=>{if(!drawer.open)return;drawer.querySelectorAll('img[data-astro-src]').forEach(img=>{if(img.getAttribute('src'))return;img.addEventListener('error',()=>{img.hidden=true;},{once:true});img.src=img.dataset.astroSrc;});});
});
document.addEventListener('DOMContentLoaded',()=>{
 const copy=document.getElementById('cosmicCopy'),block=document.getElementById('cosmicBlock'),out=document.getElementById('cosmicRecord');if(!copy||!block||!out)return;
 const options=n=>Array.from({length:n},(_,i)=>`<option value="${i}">${i+1}</option>`).join('');copy.innerHTML=options(64);block.innerHTML=options(COSMIC_BLOCKS.length);
 const format=n=>BigInt(n).toLocaleString('en-US');
 function render(){const row=COSMIC_BLOCKS[Number(block.value)||0],c=BigInt(copy.value||0),shift=c*1000000000000n;const labels=[[tr('الهوية','Identity'),`${c+1n}:${row[0]}`],[tr('البداية في التركيب','Composed start'),format(shift+BigInt(row[1]))],[tr('النهاية في التركيب','Composed end'),format(shift+BigInt(row[2]))],[tr('عدد المواضع','Positions'),format(row[3])],[tr('الخلايا','Cells'),format(row[4])],['+ / −',`${format(row[5])} / ${format(row[6])}`],[tr('الحمل','Carry'),format(row[11])],['A / C',`${row[12]} / ${row[13]}`]];out.innerHTML=labels.map(([l,v])=>`<div><dt>${esc(l)}</dt><dd dir="ltr">${esc(v)}</dd></div>`).join('');}
 copy.addEventListener('change',render);block.addEventListener('change',render);document.addEventListener('cinema:language',render);render();
});
