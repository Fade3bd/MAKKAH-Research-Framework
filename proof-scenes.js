'use strict';

const grouped = new Intl.NumberFormat('en-US', { maximumFractionDigits: 3 });
const fmtValue = n => grouped.format(n);
const fleetNumbers = Object.freeze({
  initial: 5_000_869_116_000,
  blocks: 500_121_145,
  slots: 1_000,
  orders: 2,
  stages: 1_221,
  cars: 100,
  workers: 7,
  seconds: 2662.633,
  transitions: 2_002_485_075_842
});

function decimalReel(step, fraction) {
  const part = MakkahMath.decimalCut(7037, 2);
  const number = step === 3 ? '7 + 4' : fmtValue(part.n);
  const values = step < 2 ? ['100', '70', '37'] : step === 2 ? ['37', '63', '100'] : ['1', '1', '7'];
  const labels = step < 2 ? [tr('القاعدة','Base'),tr('خارج القسمة','Quotient'),tr('الباقي','Remainder')] :
    step === 2 ? [tr('الباقي','Remainder'),tr('المتمّم','Complement'),tr('المجموع','Total')] :
    [tr('الباقي','Remainder'),tr('الحمل','Carry'),tr('الخانة المستعادة','Recovered digit')];
  let art = tx(400,105,number,68,C.ink,700);
  for (let i=0;i<3;i++) {
    const x = 68 + i * 232;
    const rise = (1-ease(fraction*2+i*.08))*29;
    art += box(x,217+rise,200,94,values[i],labels[i],i===2?C.pale:C.white,i===2?C.teal:C.line);
  }
  return {art, metrics: values.map((value,i)=>[labels[i],value])};
}

function centerReel(step, fraction) {
  const weights = [0,0,2,1].map(index=>MakkahMath.weightSets[index])[step];
  const c = Math.round((step===0 ? 1 : step===1 ? ease(fraction)*1.25 : ease(fraction)*2)*100)/100;
  const stats=MakkahMath.weightedCenter(weights,c);
  const x = position=>160+240*position;
  let art = line(92,235,708,235,C.line,2);
  weights.forEach((value,i)=>{
    const y=235-value*44;
    const color=value>0?C.blue:'#d8a7db';
    art += line(x(i),235,x(i),y,color,7)+circ(x(i),y,6,color,color)+tx(x(i),value>0?y-24:y+26,(value>0?'+':'')+value,21,color);
    art += tx(x(i),258,i,15,C.muted);
  });
  const marker=x(c);
  art += line(marker,79,marker,360,C.teal,1.5,'5 7')+circ(marker,235,7,C.teal,C.white,2)+tx(marker,383,'c = '+fmtValue(c),20,C.teal,700);
  return {art, metrics:[[tr('المرجع','Reference'),fmtValue(c)],['W',fmtValue(stats.total)],['M(c)',fmtValue(stats.moment)]]};
}

function transportReel(step, fraction) {
  const result=MakkahMath.transfer(6,6,step===1?Math.floor(ease(fraction)*6):step===2?6:0);
  let art=rect(88,139,220,150,C.white,C.line)+rect(492,139,220,150,C.white,C.line);
  art+=tx(198,107,tr('فائض','Surplus'),22,C.blue)+tx(602,107,tr('عجز','Deficit'),22,C.teal);
  art+=arrow(315,214,484,214,step===3?C.line:C.blue,step===3?.35:1);
  if(step===3) art+=line(400,151,400,277,'#d8a7db',4,'5 5');
  for(let i=0;i<6;i++) {
    const opacity=i<6-result.units?1:.17;
    art+=circ(132+(i%3)*66,178+Math.floor(i/3)*68,13,C.blue,C.blue,1,opacity);
    art+=circ(536+(i%3)*66,178+Math.floor(i/3)*68,13,C.teal,C.teal,1,opacity);
  }
  art+=tx(400,355,'R = '+result.mass,36,C.ink,700);
  return {art, metrics:[[tr('المنقول','Transferred'),result.units],[tr('الباقي المطلق','Absolute residual'),result.mass],[tr('الصافي','Net balance'),result.balance]]};
}

const validStock = MakkahMath.stockPath(4,1,[3,-2,1]);
const blockedStock = MakkahMath.stockPath(2,1,[3,-2,1]);
function stockReel(step, fraction) {
  const current=step===3?blockedStock:validStock;
  const index=step===1?Math.floor(ease(fraction)*(current.rows.length-1)):step>=2?current.rows.length-1:0;
  const state=current.rows[index];
  const capacity=step===3?2:4;
  let art=tx(165,103,tr('المخزون','Stock'),24,C.blue)+tx(485,103,tr('متجه البواقي','Residual vector'),24,C.ink);
  for(let i=0;i<4;i++){art+=rect(120+i*24,163,18,104,i<state.stock?C.blue:C.white,C.line,4,i<capacity?1:.2);}
  state.residuals.forEach((v,i)=>{art+=box(321+i*120,156,102,118,(v>0?'+':'')+v,'r'+(i+1),C.white,v<0?C.violet:C.line);});
  art+=tx(400,348,'q = '+state.stock+'   ·   T = '+current.total,29,C.teal,700);
  return {art, metrics:[[tr('السعة','Capacity'),capacity],[tr('خطوات قانونية','Legal steps'),index],['Σ|rᵢ|',state.mass]]};
}

function driveReel(step, fraction) {
  const captions=[tr('خطة العمليات','Operation plan'),tr('مدقّق الخطة','Plan checker'),
    step===3?tr('الأقنعة','Masks'):tr('علاقة المسار','Path relation')];
  const values=['O/P/M/D/X','check',step===3?'accept':'Run'];
  let art='';
  for(let i=0;i<3;i++){
    const x=38+i*267;
    const active=i===step%3 || step===3;
    art+=box(x,159,192,103,values[i],captions[i],active?C.pale:C.white,active?C.blue:C.line);
    if(i<2) art+=step===1?arrow(x+264,210,x+197,210,C.teal):arrow(x+197,210,x+264,210,C.blue);
  }
  const returning=step===1;
  const px=(returning?650:150)+(returning?-500:500)*ease(fraction);
  art+=line(150,315,650,315,C.line,1,'4 7')+circ(px,315,7,C.teal,C.white,2);
  if(step>=2) art+=tx(400,380,'⇔',35,C.teal,700);
  return {art, metrics:[[tr('المستوى','Scope'),tr('نموذج Lean','Lean model')],[tr('اتجاه العلاقة','Relation'),step===1?'←':step>=2?'⇔':'→']]};
}

function fleetReel(step, fraction) {
  const {initial,blocks,slots,orders,stages,cars,workers,transitions,seconds}=fleetNumbers;
  const addition=blocks*slots*orders;
  let art='';
  let metrics=[];
  if(step===0 || step===5) {
    const stops = step===0?['GPT4595','GPT4596']:['GPT5816','GPT7037','GPT8258'];
    const gap=stops.length===2?410:230;
    const origin=400-gap*(stops.length-1)/2;
    const last=origin+gap*(stops.length-1);
    art+=line(origin,215,last,215,C.line,3)+line(origin,215,lerp(origin,last,ease(fraction)),215,C.blue,4);
    stops.forEach((stop,i)=>{const x=origin+i*gap; art+=circ(x,215,16,C.pale,C.blue,2)+tx(x,165,stop,23,C.ink,750);});
    metrics=step===0?[[tr('الرصيد الأولي','Starting balance'),fmtValue(initial)]]:
      [[tr('الرصيد المدقّق','Audited balance'),'8,001,596,314,000'],[tr('الاستئناف','Resume'),'GPT8259']];
  } else if(step===1) {
    for(let i=0;i<40;i++){const j=i%20;art+=rect(81+j*32,160+Math.floor(i/20)*100,24,46,j===5||j===15?C.teal:C.pale,j===5||j===15?C.teal:C.line,4);}
    art+=tx(400,120,tr('الترتيب الأصلي','Original ordering'),22,C.blue)+tx(400,237,tr('الترتيب المبدّل','Permuted ordering'),22,C.blue);
    metrics=[[tr('خانات الكتلة','Positions per block'),slots],[tr('الترتيبات','Orderings'),orders]];
  } else if(step===2) {
    const lit=Math.floor(ease(fraction)*cars);
    for(let i=0;i<cars;i++){art+=circ(96+(i%20)*32,117+Math.floor(i/20)*30,5,i<lit?C.blue:C.pale,C.line);}
    for(let i=0;i<workers;i++){art+=rect(123+i*81,289,65,41,C.pale,C.teal,4);}
    metrics=[[tr('السيارات المنطقية','Logical cars'),cars],[tr('عمليات عاملة','Worker processes'),workers]];
  } else if(step===3) {
    const start=110;const end=690;
    const t=ease(fraction);
    art+=arrow(start,174,end,174,C.blue)+arrow(end,259,start,259,C.teal);
    art+=circ(lerp(start,end,t),174,12,C.blue,C.white,2)+circ(lerp(end,start,t),259,12,C.teal,C.white,2);
    art+=tx(400,125,tr('تسجيل أمامي','Forward trace'),21,C.blue)+tx(400,315,tr('تحقق عكسي','Reverse check'),21,C.teal);
    metrics=[[tr('انتقالات أمامية وعكسية','Forward + reverse transitions'),fmtValue(transitions)]];
  } else {
    const progress=ease(fraction);
    const shownBlocks=Math.round(progress*blocks);
    art+=tx(400,166,fmtValue(shownBlocks*slots*orders),51,C.ink,750);
    art+=rect(120,226,560,12,C.pale,C.line,6)+rect(120,226,560*progress,12,C.teal,'none',6);
    art+=tx(400,293,tr('تدرّج عرض لحصيلة الجولة المختومة','Animated recount of the sealed run'),18,C.muted);
    metrics=[[tr('الزيادة المختومة','Sealed increase'),fmtValue(addition)],
      [tr('المراحل','Stages'),fmtValue(stages)],[tr('الزمن حتى الختم (ث)','Run to seal (s)'),fmtValue(seconds)]];
  }
  return {art,metrics};
}

const proofPainters={decimal:decimalReel,center:centerReel,transport:transportReel,stock:stockReel,drive:driveReel,fleet:fleetReel};

function compositionScene(step,fraction) {
  const {copies,blocks}=MakkahMath.compose(step);
  const previous=step===0?1:copies/2;
  const blend=ease(clamp(fraction/.78,0,1));
  const phase=step*.31+blend*.32;
  let art='<ellipse cx="400" cy="219" rx="296" ry="153" fill="none" stroke="#ad8bd8" stroke-width=".8" opacity=".53"/>';
  for(let i=0;i<64;i++){
    const lane=i%4;
    const radius=63+lane*69+(i%3)*7;
    const angle=Math.floor(i/4)*Math.PI*2/16+lane*.22+phase;
    const appeared=i<previous||i<previous+Math.floor((copies-previous)*blend);
    const x=400+radius*Math.cos(angle);
    const y=219+radius*.51*Math.sin(angle);
    art+=circ(x,y,appeared?5.7:2.4,appeared?'#ffcd92':'#79668d','none',0,appeared?.94:.43);
  }
  art+=tx(400,217,copies+'T',45,C.ink,800);
  art+=tx(400,382,fmtValue(blocks)+' '+tr('سجل كتلة','block records'),20,C.muted);
  return art;
}

function cinemaFrame(index,step,fraction) {
  const reel=DATA[index];
  if(reel.kind==='fleet-ledger') return fleetLedgerFrame(reel,step,fraction);
  if(reel.key) {
    const frame=proofPainters[reel.key](step,clamp(fraction / .83, 0, 1));
    return {markup:defs+frame.art,metrics:frame.metrics};
  }
  const metrics=[];
  if(index===2){
    const summary=MakkahMath.compose(step);
    metrics.push([tr('المواضع المركّبة','Composed positions'),fmtValue(summary.positions)],
      [tr('سجلات الكتل','Block records'),fmtValue(summary.blocks)],[tr('مضاعفات','Doublings'),step]);
  }
  if(index===6) metrics.push([tr('زاوية هذا المشهد','Target angle in this scene'),step*36+'°']);
  if(index===7) metrics.push([tr('الصافي','Net'),0],[tr('المخزون','Inventory'),step?6:0]);
  return {markup:index===2?defs+compositionScene(step,fraction):draw(index,step,fraction),metrics};
}
