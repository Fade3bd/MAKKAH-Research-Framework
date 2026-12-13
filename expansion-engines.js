'use strict';
const EXPANSION=(()=>{
 const colors={mint:'#9ff7dd',ice:'#a6cfff',lilac:'#cbb1ff',paper:'#f4fbff',muted:'#b2c4d2',deep:'#101d2e'};
 const {mint,ice,lilac,paper,muted,deep}=colors;
 const TAU=Math.PI*2;
 const label=(x,y,ar,en,size=18,color=muted)=>tx(x,y,tr(ar,en),size,color,500);
 const point=(x,y,r,a)=>[x+r*Math.cos(a),y+r*Math.sin(a)];
 const orbit=(x,y,rx,ry,angle=0,col=ice,op=.35)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${col}" opacity="${op}" stroke-width="1.5" transform="rotate(${angle} ${x} ${y})"/>`;
 const glow=(x,y,r,color)=>circ(x,y,r*2.7,color,'none',0,.055)+circ(x,y,r*1.6,color,'none',0,.12)+circ(x,y,r,color,'none');
 const pill=(x,y,t,c=mint)=>rect(x-58,y-17,116,34,deep,c,17)+tx(x,y,t,16,c,650);
 const metrics=(...m)=>m.map(([a,e,v])=>[tr(a,e),String(v)]);
 const clusterRows=(variant,reverse)=>AUGUST_SEQUENCES[variant].match(/.{10}/g).map((r,i)=>[...(reverse&&i%2?r.split('').reverse().join(''):r)].map(Number));
 const sums=rows=>Array.from({length:10},(_,i)=>rows.reduce((t,r)=>t+r[i],0));
 const fold=cols=>cols.slice(0,5).map((n,i)=>n-cols[9-i]);
 const egg=n=>{let a=[Math.abs(n)];while(a.at(-1)>0&&a.at(-1)%2===1)a.push((a.at(-1)-1)/2);return a;};
 const network=(n)=>Array.from({length:n},(_,i)=>({id:i,weight:i+1,center:i%2?6:5}));
 function paint(key,s,f,v=0){
  let o='<defs><radialGradient id="ex-bg"><stop stop-color="#1c344b" stop-opacity=".42"/><stop offset="1" stop-color="#07131e" stop-opacity=".18"/></radialGradient></defs><rect width="800" height="440" fill="url(#ex-bg)"/>'; let m=[]; const t=s+f;
  if(key==='origin'){
   const k=s+1,n=10**k, digits=String(n-1),target=String(n);let z=ease(f); const gap=70,x0=400-(target.length-1)*gap/2;
   o+=label(400,42,'العدد السائر · اكتمال المرتبة','THE RUNNING NUMBER · RANK COMPLETION',18,mint);
   for(let j=0;j<target.length;j++){let x=x0+j*gap; o+=rect(x-29,112,58,74,deep,j===0?ice:'#426079',12)+tx(x,150,j===0?'':digits[j-1],40,paper,700);let y=lerp(288,285,z);o+=line(x,193,x,245,ice,1,'4 7',.5)+rect(x-29,248,58,74,deep,j===0?mint:lilac,12)+tx(x,y,target[j],40,j===0?mint:lilac,750);}
   o+=label(400,216,'إضافة واحد · ترحيل الحمل','ADD ONE · CARRY FORWARD',16,ice)+tx(400,373,`${n-1} + 1 = ${n}`,29,paper,750)+label(400,410,'الواحد يحمل المرتبة الجديدة؛ الذيل يساوي صفرًا','One carries the new rank; the tail resets.',16);
   m=metrics(['مرتبة','Rank',n.toLocaleString('en')],['أصفار الذيل','Trailing zeros',k],['حمل','Carry',1]);
  }else if(key==='zero-roles'||key==='core-01'){
   let digits='1994022605'.split(''); let flip=key==='core-01'&&s>=3; const radius=144; let turn=flip?Math.PI:0;
   o+=orbit(400,207,230,144,0,mint,.55)+orbit(400,207,230,72,0,lilac,.3)+line(400,55,400,356,muted,1,'4 8',.3);
   let a=key==='zero-roles'?s===0?4:s===1?8:4: s===0?4:s===1?5:s===2?8:s>=4?1:4;
   for(let j=0;j<10;j++){let ang=TAU*(j-4)/10-Math.PI/2+turn;let x=400+230*Math.cos(ang),y=207+radius*Math.sin(ang);let color=j===4?mint:j===8?lilac:ice; o+=line(400,207,x,y,color,j===a?2:1,'',j===a?.7:.13);if(j===a)o+=glow(x,y,23,color);o+=circ(x,y,22,deep,color,j===a?2.5:1)+tx(x,y,digits[j],22,color,750);}
   const aText=key==='zero-roles'?['0_B','0_D','0_E','0_B → 0_E'][s]:['0_B','10−2−2−6','10−5','180°','9−9 · 4+1','5−5 · 1−1'][s];
   o+=circ(400,207,76,deep,mint,1.8)+tx(400,196,aText,aText.length>9?17:25,mint,750)+label(400,231,'محور / سجل','CENTER / LEDGER',12);
   if(key==='core-01') {o+=pill(230,380,s>=2&&s<5?'tail = 5':'tail = 0',lilac)+pill(570,380,s>=5?'carry = 0':`carry = ${s>=2?2:s===1?1:0}`,ice);if(s===5)o+=tx(400,407,'CLOSED · 0',20,mint,800);}
   else o+=label(400,405,'أدوار مختلفة داخل السلسلة الواحدة','Different roles within one chain',16);
   m=metrics(['صفر القاعدة','Base zero','5'],['صفر رقمي','Digit zero','9'],['الدوران','Rotation',flip?'180°':'0°']);
  }else if(key==='clusters'){
   const reversed=s>=2,rows=clusterRows(v,reversed),cols=sums(rows),d=fold(cols); const cw=13,ch=20;
   o+=label(400,27,'سجل أغسطس الأصلي · سلسلة مختارة','ORIGINAL AUGUST RECORD · SELECTED CHAIN',17,mint);
   // Five panels of ten rows; each row is one ten-digit unit.
   for(let block=0;block<5;block++){let bx=30+block*151; o+=rect(bx-5,51,140,237,'#0d202d','#36536a',9);for(let r=0;r<10;r++){let ri=block*10+r; for(let c=0;c<10;c++){let zero=c===(reversed&&ri%2?5:4),value=rows[ri][c],x=bx+c*cw,y=78+r*ch; if(zero)o+=rect(x-5,y-8,11,16,mint,'none',3,.84);o+=tx(x,y,value,10,zero?deep:value===0?lilac:paper,zero?800:500);}}o+=tx(bx+63,62,`${block*10+1}–${block*10+10}`,10,muted);}
   if(s>=3){for(let i=0;i<5;i++){let x=98+i*150;o+=pill(x,324,`${cols[i]} | ${cols[9-i]}`,ice)+tx(x,359,(d[i]>=0?'+':'')+d[i],24,mint,750);} }
   else {for(let j=0;j<10;j++){let x=103+j*66;o+=rect(x-23,328,46,Math.max(4,cols[j]/5),j===4||j===5?mint:ice,'none',4,.75)+tx(x,315,cols[j],15,paper,650);}}
   o+=label(400,416,reversed?'٥٠ مركزًا · القراءة الخامسة أو السادسة':'٥٠ مركزًا · الخانة الخامسة',reversed?'50 centers · fifth or sixth in reading order':'50 centers · fifth digit',17,mint);
   m=metrics(['السلسلة','Chain',v+1],['خانات','Digits',500],['مراكز بنيوية','Structural centers',50],['مجموع الأرقام','Digit sum',cols.reduce((a,b)=>a+b,0)]);
  }else if(key==='folding'){
   let normal=sums(clusterRows(v,false)),zig=sums(clusterRows(v,true)),d=fold(zig); let max=Math.max(...normal,...zig);
   if(s<=1){o+=label(400,35,'الأوزان الأصلية للأعمدة','ORIGINAL COLUMN WEIGHTS',17,mint);for(let j=0;j<10;j++){let x=71+j*72;const h1=normal[j]/max*223,h2=zig[j]/max*223;o+=rect(x-22,310-h1,19,h1,ice,'none',3,.38)+rect(x+1,310-h2,19,h2,mint,'none',3,.92)+tx(x,332,j+1,14,muted);if(s===1)o+=tx(x,282-h2,zig[j],13,paper,600);}o+=label(200,383,'مباشر','Direct',17,ice)+label(600,383,'متعرّج','Serpentine',17,mint);}
   else {const vals=s===2?[31,15,7,3,1,0]:d.map(Math.abs);const len=vals.length;for(let i=0;i<len;i++){let x=400+(i-(len-1)/2)*112; o+=glow(x,205,20+i*1.5,i===len-1?mint:ice)+circ(x,205,33,deep,i===len-1?mint:ice,2)+tx(x,205,vals[i],24,paper,750);if(i+1<len)o+=arrow(x+35,205,x+77,205,mint);}o+=label(400,95,s===2?'سلسلة البيض الموثقة':'فروق الأزواج المختارة',s===2?'ARCHIVED EGG CHAIN':'SELECTED PAIR DIFFERENCES',20,mint);o+=label(400,365,s===2?'حذف الواحد ثم التنصيف للفردي فقط':'تُحفظ الحالات المفتوحة',s===2?'Subtract one, halve only odd values':'Open cases are retained',18);}
   m=metrics(['السلسلة','Chain',v+1],['المدى المباشر','Direct range',Math.max(...normal)-Math.min(...normal)],['المدى المتعرج','Serpentine range',Math.max(...zig)-Math.min(...zig)],['إغلاقات البيض','Egg closures',`${d.filter(n=>egg(n).at(-1)===0).length}/5`]);
  }else if(key==='fleet-centers'){
   let n=[4,8,12,16][v];if(s<2){o+=label(400,48,'GPT6507 · حركة المركز المؤرشفة','GPT6507 · ARCHIVED CENTER MOVE',18,mint);o+=line(110,220,690,220,ice,2);for(let i=747;i<=754;i++){let x=145+(i-747)*72;let selected=i===(s===0?750:751);o+=circ(x,220,selected?26:9,selected?deep:ice,selected?mint:ice,2,selected?1:.5)+tx(x,273,i,16,selected?mint:muted);if(selected)o+=glow(x,220,9,mint);}o+=tx(400,120,s===0?'750':'751',64,paper,800)+label(400,350,s===0?'لم يغلق':'إغلاق في المحاكاة المرجعية',s===0?'Did not close':'Closure in reference replay',22,mint);m=metrics(['مركز','Center',s===0?750:751],['إزاحة','Shift',s===0?0:1]);}
   else {const units=network(n),cols=4; for(const u of units){let x=108+(u.id%cols)*194,y=80+Math.floor(u.id/cols)*86;let val=u.weight,done=s===3||f>(u.id+1)/(n+1);o+=rect(x-85,y-34,170,68,deep,done?mint:'#426079',10)+tx(x,y-14,`C${u.id+1} · P${u.center}`,13,muted)+tx(x,y+12,done?'0':`${val} − ${val}`,21,done?mint:ice,750);}o+=label(400,415,'تركيب كتل مستقلة · عرض جديد','INDEPENDENT BLOCK COMPOSITION · NEW MODEL',17);m=metrics(['كتل','Blocks',n],['مراكز','Centers',n],['الصافي','Net',0]);}
  }else if(key==='digital-atom'||key==='cosmic-cluster'){
   const n=[3,5,7,9][v],cosmic=key==='cosmic-cluster',count=cosmic?(s===0?1:n):1;const centers=Array.from({length:count},(_,i)=>count===1?[400,215]:point(400,219,135,TAU*i/count+t*.05));
   o+=label(400,35,cosmic?'عناقيد رقمية ومراكز محلية':'ذرة رقمية · اقتران الهويات',cosmic?'NUMERICAL CLUSTERS AND LOCAL CENTERS':'DIGITAL ATOM · IDENTITY COUPLING',19,mint);
   if(cosmic&&count>1){o+=orbit(400,219,165,165,0,lilac,.65)+glow(400,219,9,mint);centers.forEach(([x,y])=>{o+=line(400,219,x,y,ice,1,'5 7',.35);});}
   for(const [idx,[x,y]] of centers.entries()){let r=count===1?120:35;for(let j=0;j<3;j++)o+=orbit(x,y,r,r*.44,j*60+15*t,j%2?lilac:ice,.5);let q=cosmic?1:n;for(let j=0;j<q;j++){let a=TAU*j/q+t*.85+idx;let dist=r*(s===0?1:Math.max(.4,1-.16*s));let [px,py]=point(x,y,dist,a),[nx,ny]=point(x,y,dist,a+Math.PI);o+=glow(px,py,count===1?8:5,mint)+glow(nx,ny,count===1?8:5,lilac);if(!cosmic)o+=tx(px,py-16,'+',14,mint)+tx(nx,ny-16,'−',14,lilac);}o+=circ(x,y,count===1?37:16,deep,mint,1.5)+tx(x,y,s===0?'C':'0',count===1?27:13,paper,750);}
   o+=label(400,404,cosmic?'نموذج مداري رقمي':'الصافي صفر · سجل المكونات باقٍ',cosmic?'NUMERICAL ORBITAL MODEL':'NET ZERO · CONSTITUENT RECORD RETAINED',18,mint);
   m=metrics(['مراكز','Centers',count],['صافي','Net',0],['جرد','Inventory',cosmic?2*count:2*n]);
  }else if(key==='neural'){
   const n=[3,5,7][v];let nodes=Array.from({length:n},(_,i)=>[400+(i%2?75:-75),65+i*48]);o+=label(400,25,'شبكة رقمية · نموذج ترابط','NUMERICAL RELAY · GRAPH MODEL',18,mint);
   nodes.forEach(([x,y],i)=>{let sign=i+1;o+=line(100,y,x,y,mint,1.4,'',.5)+line(700,y,x,y,lilac,1.4,'',.45);if(i>0)o+=line(...nodes[i-1],x,y,mint,2,'',.55);o+=tx(86,y,`+${sign}`,15,mint)+tx(714,y,`−${sign}`,15,lilac);if(s>=1){let u=ease((f+i*.12)%1);o+=glow(lerp(115,x,u),y,5,mint)+glow(lerp(685,x,u),y,5,lilac);}o+=circ(x,y,20,deep,mint,1.6)+tx(x,y,s>=2?'0':`R${i+1}`,15,paper,700);if(s>=2)o+=tx(x+(i%2?35:-35),y+14,`#${2*i+1},${2*i+2}`,10,muted);});
   o+=label(400,420,'كل عقدة تحفظ سجل مدخلاتها','Every relay retains an input record',17);
   m=metrics(['عقد','Relays',n],['أحداث','Input events',2*n],['الصافي','Net',0]);
  }else if(key==='embryonic'){
   let count=2**s;const pts=(g)=>Array.from({length:2**g},(_,i)=>point(400,210,g===0?0:Math.min(145,g*36),TAU*i/(2**g)-Math.PI/2));
   for(let g=1;g<=s;g++){let before=pts(g-1),now=pts(g);now.forEach(([x,y],i)=>{let [px,py]=before[Math.floor(i/2)];o+=line(px,py,x,y,lilac,1,'',.26);});}
   let nodes=pts(s); for(let i=0;i<nodes.length;i++){let [x,y]=nodes[i],r=s===0?58:s===1?40:s===2?30:s===3?19:14;let a=TAU*i/count;o+=circ(x,y,r,deep,ice,1.5)+glow(x,y,r*.2,mint)+tx(x,y+r*.59,`${s}.${i}`,s>=3?9:13,paper,500);if(s>0)o+=circ(x+r*Math.cos(a)*.5,y+r*Math.sin(a)*.5,2,lilac,'none');}
   o+=label(400,37,'أجيال رقمية · شجرة الأصل','DIGITAL GENERATIONS · ANCESTRY TREE',19,mint)+tx(400,380,`${count} bodies`,27,paper,750)+label(400,413,'التضاعف يحفظ سجل الأصل ولا يمثل نمو جنين حقيقي','Duplication preserves ancestry; not a biological embryo model',15);
   m=metrics(['جيل','Generation',s],['أجسام','Bodies',count],['وصلات أصل تراكمية','Ancestry edges',2*count-2]);
  }else if(key==='critical-bridge'){
   let b=[2,3,5,10][v];if(s===0){for(let i=0;i<3;i++){let x=160+i*240,col=[mint,lilac,ice][i];o+=orbit(x,210,90,90,0,col,.45)+glow(x,210,30,col)+circ(x,210,55,deep,col,2)+tx(x,210,['0_B','0_D','0_E'][i],27,col,750)+label(x,324,['مركز','خانة','إغلاق'][i],['Center','Digit','Closure'][i],18,col);}}else if(s===1){o+=label(400,40,'دورة المعاملات الدورية','PERIODIC COEFFICIENT CYCLE',19,mint);for(let j=0;j<b;j++){let x=400+(j-(b-1)/2)*Math.min(68,600/b),c=j===b-1?1-b:1;let h=Math.abs(c)*20;o+=rect(x-19,c>0?178-h:178,38,h,c>0?mint:lilac,'none',4,.8)+tx(x,c>0?135:190+h,c,18,paper,650);}o+=line(70,178,730,178,muted,1);o+=tx(400,390,`Σ = ${b-1} − ${b-1} = 0`,26,mint,750);}else{o+=rect(130,66,540,273,deep,ice,8,.64)+line(400,66,400,339,mint,2,'5 7',.7)+tx(130,360,'0',18,muted)+tx(400,360,'½',18,mint)+tx(670,360,'1',18,muted);o+=tx(400,145,`D${b}(s) = F${b}(s) · ζ(s)`,29,paper,750)+tx(400,215,`F${b}(s) ≠ 0`,26,ice,650)+tx(400,277,`D${b}(s) = 0 ⇔ ζ(s) = 0`,25,mint,750)+label(400,414,'تكافؤ تحليلي؛ لا تُرسم مواقع أصفار غير محسوبة','Analytic equivalence; no uncomputed zero locations plotted',15);}
   m=metrics(['الأساس','Base',b],['مجموع المعاملات','Coefficient sum',0]);
  }else throw Error('Unknown expansion scene '+key);
  return {markup:o,metrics:m};
 }
 return {paint,clusterRows,sums,fold,egg,network};
})();
