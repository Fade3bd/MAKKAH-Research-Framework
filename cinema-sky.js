'use strict';

const SKY_PALETTES={
  green:['#5cdbbf','#407ca2','#f1c287'],
  violet:['#ac8cf5','#6377ce','#f4be99'],
  amber:['#e8ac63','#6f77bb','#ffe5a2']
};

function createCinemaSky(canvas,theme) {
  const view=canvas.getContext('2d');
  if(!view||!view.createRadialGradient) return {paint(){}};
  const field=document.createElement('canvas');
  field.width=800;
  field.height=440;
  const background=field.getContext('2d');
  if(!background) return {paint(){}};
  canvas.width=800;
  canvas.height=440;
  const colors=SKY_PALETTES[theme]??SKY_PALETTES.green;
  let seed=41411;
  function next() {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  }

  function halo(ctx,x,y,r,color) {
    const light=ctx.createRadialGradient(x,y,0,x,y,r);
    light.addColorStop(0,color);
    light.addColorStop(1,'transparent');
    ctx.fillStyle=light;
    ctx.fillRect(x-r,y-r,2*r,2*r);
  }

  function dot(ctx,x,y,r,color,alpha) {
    ctx.fillStyle=color;
    ctx.globalAlpha=alpha;
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fill();
    ctx.globalAlpha=1;
  }

  halo(background,415,221,238,colors[0]+'27');
  halo(background,294,255,190,colors[1]+'1d');
  halo(background,454,211,85,colors[2]+'26');
  for(let i=0;i<190;i++) {
    dot(background,14+next()*772,12+next()*416,.33+next()*1.04,colors[i%3],.22+next()*.42);
  }
  const particles=Array.from({length:118},(_,i)=>({
    radius:48+next()*286,
    arm:i%3,
    spread:(next()-.5)*.8,
    size:.43+next()*.96,
    opacity:.20+next()*.46
  }));
  function paint(seconds=0){
    view.clearRect(0,0,800,440);
    view.drawImage(field,0,0);
    for(const particle of particles) {
      const {radius,arm,spread,size,opacity}=particle;
      const angle=arm*2.094+radius*.016+spread+seconds*(.37+(1-radius/370)*.21);
      const x=400+radius*Math.cos(angle);
      const y=220+radius*.49*Math.sin(angle)+radius*.10*Math.cos(angle);
      dot(view,x,y,size,colors[arm],opacity);
    }
  }
  paint();
  return {paint};
}
