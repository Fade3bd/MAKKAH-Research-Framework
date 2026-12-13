'use strict';

const diagramColors = {
  link:'#b694f3',
  muted:'#8796b7',
  theorem:'#e3c2ff',
  other:'#72e2dc',
  outgoing:'#f3c68c',
  incoming:'#86e5e0'
};

function graphPoint(node, step, blend) {
  const end=node.points[step];
  if (!step || blend===1) return end;
  const start=node.points[step-1];
  return start.map((axis,index)=>lerp(axis,end[index],blend));
}

function spatialBackdrop(step, blend) {
  const dim=step ? .3 + blend*.7 : 0;
  let art='<defs>' +
    '<radialGradient id="sp-lilac"><stop offset="0" stop-color="#ad79fb" stop-opacity=".85"/><stop offset=".18" stop-color="#8951e0" stop-opacity=".48"/><stop offset="1" stop-color="#7739d0" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="sp-gold"><stop offset="0" stop-color="#ffd59f" stop-opacity=".68"/><stop offset=".25" stop-color="#e89c78" stop-opacity=".39"/><stop offset="1" stop-color="#a764c5" stop-opacity="0"/></radialGradient>' +
    '<marker id="sp-out" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4 0 8Z" fill="#f3c68c"/></marker>' +
    '<marker id="sp-in" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4 0 8Z" fill="#86e5e0"/></marker></defs>';
  if (step === 0) {
    for (const y of [62,164,266,368]) art+=line(46,y,754,y,'#847ab7',.65,'3 10',.38);
    return art;
  }
  const fields=step===3 ? [[251,222,221,158],[601,208,156,111]] : [[400,218,341,174]];
  for(const [index,[cx,cy,rx,ry]] of fields.entries()){
    const glow=index?'sp-gold':'sp-lilac';
    art+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx*.67+'" ry="'+ry*.98+'" fill="url(#'+glow+')" opacity="'+(dim*.68)+'"/>';
    for (let lane=0;lane<3;lane++){
      const radius=.79+lane*.10;
      art+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx*radius+'" ry="'+ry*radius+'" fill="none" stroke="#ad97ec" stroke-width=".75" stroke-dasharray="'+(lane===0?'2 7':'none')+'" opacity="'+(dim*(lane===1?.49:.27))+'"/>';
    }
  }
  return art;
}

function dependencyCurve(start,end,step,selectedLink) {
  const x1=start[0],y1=start[1],x2=end[0],y2=end[1];
  let goalX=(x1+x2)/2,goalY=(y1+y2)/2;
  if(step>0) {
    goalX=lerp(goalX,400,step===3?.24:.42);
    goalY=lerp(goalY,215,step===3?.24:.42);
  }
  if(step===0) {
    const target=selectedLink?clipDependency(start,end,x2,goalY):end;
    return 'M'+x1+' '+y1+' C'+x1+' '+goalY+' '+x2+' '+goalY+' '+target[0]+' '+target[1];
  }
  const endXY= selectedLink ? clipDependency(start,end,goalX,goalY) : end;
  return 'M'+x1+' '+y1+' Q'+goalX+' '+goalY+' '+endXY[0]+' '+endXY[1];
}

function clipDependency(start,end,goalX,goalY) {
  const dx=end[0]-goalX,dy=end[1]-goalY;
  const distance=Math.hypot(dx,dy);
  if(distance<18||Math.hypot(end[0]-start[0],end[1]-start[1])<20) return end;
  return [end[0]-dx*8/distance,end[1]-dy*8/distance];
}

function spatialFrame(step,fraction,selected=null) {
  const blend=ease(clamp(fraction/.78,0,1));
  const {nodes,edges}=SPATIAL_GRAPH;
  const positions=nodes.map(node=>graphPoint(node,step,blend).map(value=>Math.round(value*10)/10));
  const involved=new Set();
  const ordinary=[],highlighted=[];
  let outgoing=0,incoming=0;
  for(const [from,to] of edges) {
    const out=selected===from,inward=selected===to;
    const related=out||inward;
    if(out)outgoing++;
    if(inward)incoming++;
    if(related) { involved.add(from);involved.add(to); }
    const color=out?diagramColors.outgoing:inward?diagramColors.incoming:diagramColors.link;
    const marker=related?' marker-end="url(#sp-'+(out?'out':'in')+')"':'';
    const dimmed=selected===null?(step===0?.49:.43):.16;
    const opacity=related?.96:dimmed;
    (related?highlighted:ordinary).push('<path class="dependency-link" data-edge="'+from+':'+to+'" d="'+
      dependencyCurve(positions[from],positions[to],step,related)+'" stroke="'+color+'" stroke-width="'+
      (related?2.45:step===0?1.15:1.04)+'" opacity="'+opacity+'" fill="none"'+marker+'/>');
  }
  let art=spatialBackdrop(step,blend)+ordinary.join('')+highlighted.join('');
  for(const [index,node] of nodes.entries()) {
    const [x,y]=positions[index];
    const focused=index===selected;
    const fade=selected!==null&&!involved.has(index)&&!focused?.52:1;
    const ink=node.registered?diagramColors.theorem:diagramColors.other;
    const radius=focused?7:node.registered?4.7:4.2;
    art+='<g class="dependency-node" data-node="'+index+'" opacity="'+fade+'"><title>'+esc(node.id)+'</title>';
    if(focused) art+=circ(x,y,13,'none',diagramColors.outgoing,1.8);
    if(node.registered) art+=circ(x,y,radius,ink,ink,1);
    else art+='<path d="M'+x+' '+(y-radius-1)+' L'+(x+radius+1)+' '+y+' '+x+' '+(y+radius+1)+' '+(x-radius-1)+' '+y+' Z" fill="'+ink+'"/>';
    art+=circ(x,y,11,'transparent','none',0);
    if(focused || (selected===null && (step===0 ? index%5===0 : index%8===0))) {
      const labelX=x>738?x-9:x+9;
      art+=tx(labelX,y-11,index+1,focused?17:12,focused?diagramColors.outgoing:C.ink,700,x>738?'end':'start');
    }
    art+='</g>';
  }
  const metrics=selected===null ? [[tr('التصريحات','Declarations'),nodes.length],
    [tr('القضايا المسجّلة','Registered theorems'),nodes.filter(node=>node.registered).length],
    [tr('العلاقات المحلية','Local dependencies'),edges.length]]
    : [[tr('رقم التصريح','Declaration'),selected+1],[tr('يعتمد على','Depends on'),outgoing],[tr('تعتمد عليه','Used by'),incoming]];
  return {markup:art,metrics};
}
