'use strict';

const fleetArt={amber:'#f5c27b',cream:'#fff0cd',teal:'#8be1cf',shadow:'#ad7947',muted:'#bba688'};
const fleetJitter=index=>(Math.sin((index+1)*12.9898)*43758.5453)%1;
const fleetPoint=(x,y,r,a,ratio)=>[x+r*Math.cos(a),y+r*ratio*Math.sin(a)];
const fleetProgress=fraction=>ease(clamp(fraction/.89,0,1));

function fleetStars(count=82) {
  let art='';
  for(let i=0;i<count;i++){
    const x=32+Math.abs(fleetJitter(i))*736;
    const y=30+Math.abs(fleetJitter(i+97))*380;
    art+=circ(x,y,i%9===0?1.4:.55,i%4===0?fleetArt.cream:fleetArt.amber,'none',0,.22+(i%6)*.055);
  }
  return art;
}

function fleetOrbit(center,radius,phase,flatten,color) {
  const [x,y]=center;
  return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+radius+'" ry="'+radius*flatten+
    '" fill="none" stroke="'+color+'" stroke-width=".8" opacity=".58"/>'+
    circ(...fleetPoint(x,y,radius,phase,flatten),3.7,color,'none',0,.9);
}

function thresholdsFrame(step,progress) {
  const mark=fleetMarks[step];
  let art=fleetStars();
  const base=48;
  for(let i=0;i<8;i++){
    const [x,y]=[85+i*90,263];
    const lit=i<=step;
    const size=i===step?15+progress*4:lit?11:7;
    art+=circ(x,y,size,lit?fleetArt.amber:C.pale,lit?fleetArt.cream:C.line,1,lit?.85:.65);
    art+=tx(x,y+47,(i+1)+'T',i===step?21:15,lit?fleetArt.cream:fleetArt.muted,i===step?800:600);
  }
  if(step) art+=line(85,263,85+step*90,263,fleetArt.amber,1.8);
  art+=tx(400,136,fleetInteger(mark.positions),46,fleetArt.cream,800);
  art+=tx(400,191,'GPT'+mark.round,21,fleetArt.amber,750);
  art+=line(base,342,752,342,fleetArt.shadow,1,'4 7',.5);
  return {art,metrics:[[tr('العتبة','Threshold'),(step+1)+'T'],
    [tr('الخانات الموسومة','Tagged positions'),fleetInteger(mark.positions)],
    [tr('المحطة','Checkpoint'),'GPT'+mark.round]]};
}

function distributionFrame(step,progress) {
  const workers=7+step;
  const palette=['#f6c982','#91e4cd','#f0a98e','#c5aafb','#eef0ad','#b9d1f6','#eab5d2','#e1b478','#a7e8ba'];
  const hubs=Array.from({length:workers},(_,i)=>fleetPoint(400,213,122,i*Math.PI*2/workers-.6,.52));
  let art=fleetStars(53)+fleetOrbit([400,212],347,progress*6.28,.49,fleetArt.shadow);
  for(let i=0;i<100;i++){
    const color=palette[i%workers];
    const angle=i*Math.PI*2/100+progress*.18;
    const [x,y]=fleetPoint(400,212,296+(i%3)*16,angle,.51);
    const [hx,hy]=hubs[i%workers];
    art+='<path d="M'+x+' '+y+' Q'+(x+hx)/2+' 212 '+hx+' '+hy+'" fill="none" stroke="'+color+'" stroke-width=".62" opacity="'+(i%8===0?.41:.20)+'"/>';
    art+=circ(x,y,i%7===0?3.5:2.1,color,'none',0,.86);
  }
  for(const [index,[x,y]] of hubs.entries()){
    art+=circ(x,y,10,palette[index],'none',0,1)+tx(x,y-.8,index+1,12,'#201714',800);
  }
  return {art,metrics:[[tr('السيارات المنطقية','Logical cars'),100],[tr('العمّال','Workers'),workers]]};
}

function runEvidenceFrame(run,step,progress) {
  const {start,round,balance,newPositions,stages,workers,transitions,sample}=run;
  let art=fleetStars(56);
  if(step===0){
    const stepLabel='GPT'+(start+1)+'  →  GPT'+round;
    const phase=progress*Math.PI*2;
    art+=fleetOrbit([251,232],168,phase,.53,fleetArt.amber)+fleetOrbit([561,229],159,phase+.7,.49,fleetArt.teal);
    art+=tx(405,91,stepLabel,31,fleetArt.cream,750)+line(251,232,561,229,fleetArt.shadow,1,'4 8');
    for(let i=0;i<64;i++){
      const origin=i<32?[251,232]:[561,229];
      const point=fleetPoint(...origin,88+Math.abs(fleetJitter(i))*63,i*.92+phase*.06,.53);
      art+=circ(...point,i%7===0?3.1:1.75,i<32?fleetArt.amber:fleetArt.teal,'none',0,.72);
    }
    return {art,metrics:[[tr('العمّال','Workers'),workers],[tr('المراحل المختومة','Sealed stages'),fleetInteger(stages)]]};
  }
  art+=tx(400,155,fleetInteger(step===1?Math.round(progress*newPositions):balance),47,fleetArt.cream,800);
  art+=rect(120,226,560,12,'#533820','none',6)+rect(120,226,560*(step===1?progress:1),12,fleetArt.amber,'none',6);
  art+=tx(400,293,step===1?tr('تدرّج عرض للزيادة المختومة','Animated recount of the sealed increase'):'GPT'+round,18,fleetArt.muted);
  const metrics=step===1
    ?[[tr('الزيادة المختومة','Sealed increase'),fleetInteger(newPositions)]]
    :[[tr('انتقالات أمامية وعكسية','Forward + reverse transitions'),fleetInteger(transitions)],
      [tr('كتل في عينة JavaScript','Blocks in JavaScript sample'),fleetInteger(sample)]];
  return {art,metrics};
}

function fleetLedgerFrame(reel,step,fraction) {
  const progress=fleetProgress(fraction);
  const frame=reel.key==='fleet-thresholds'?thresholdsFrame(step,progress):
    reel.key==='fleet-distribution'?distributionFrame(step,progress):
    runEvidenceFrame(runsBySeal.get(reel.run),step,progress);
  return {markup:defs+frame.art,metrics:frame.metrics};
}
