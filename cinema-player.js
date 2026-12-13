'use strict';

function localizeControls(container) {
  container.querySelectorAll('[data-ar]').forEach(element=>{element.textContent=element.dataset[lang];});
  container.querySelectorAll('[data-ar-label]').forEach(element=>{
    const label=element.getAttribute('data-'+lang+'-label');
    element.setAttribute('aria-label',label);
    if(element.tagName==='BUTTON') element.title=label;
  });
}

function bindProjection(player,button,label,onChange) {
  let fallback=false;
  const active=()=>document.fullscreenElement===player||fallback;
  function update() {
    player.classList.toggle('is-projected',fallback);
    document.body.classList.toggle('projection-lock',Boolean(document.querySelector('.player.is-projected')));
    label.textContent=active()?tr('إنهاء العرض الكامل','Exit projection'):tr('عرض كامل','Projection');
    button.setAttribute('aria-pressed',String(active()));
    onChange?.();
  }
  async function toggle() {
    if(document.fullscreenElement===player) await document.exitFullscreen();
    else if(fallback) fallback=false;
    else {
      try { await player.requestFullscreen(); }
      catch { fallback=true; }
    }
    update();
  }
  button.onclick=toggle;
  player.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&fallback) toggle();
  });
  document.addEventListener('fullscreenchange',update);
  return {active,update,close:()=>active()?toggle():Promise.resolve()};
}

function mountCinema(root,{template,indices,prefix,theme,atlas,motionEnabled,onPlay,onSource,onFinish}) {
  root.append(template.content.cloneNode(true));
  const controls=Object.fromEntries([...root.querySelectorAll('[data-control]')].map(element=>[element.dataset.control,element]));
  for(const [key,element] of Object.entries(controls)) element.id=prefix+'-'+key;
  root.querySelectorAll('[aria-labelledby]').forEach(element=>{
    const labels=element.getAttribute('aria-labelledby').split(/\s+/);
    element.setAttribute('aria-labelledby',labels.map(label=>prefix+'-'+label).join(' '));
  });
  const sequence=indices.map(index=>DATA[index]);
  const paces=sequence.map(chapter=>chapter.pace??3.75);
  const durations=sequence.map((chapter,index)=>chapter.illustration.steps.length*paces[index]);
  const offsets=[0];
  for(const duration of durations) offsets.push(offsets.at(-1)+duration);
  const total=offsets.at(-1);
  const sky=createCinemaSky(controls.sky,theme);
  let chapter=0,time=0,speed=1,repeatFrom=0,repeatThrough=sequence.length-1;
  let playing=false,visible=false,liveMode=true;
  let frame=0,lastFrame=0,lastDraw=0,lastStep=-1,lastChapter=-1;
  let variants={};
  let lastMarkup='',lastMetrics='',focusedNode=null;
  let buttons=[],segments=[];
  const nowData=()=>sequence[chapter];
  const formatTime=seconds=>Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');
  const currentStep=()=>clamp(Math.floor(time/paces[chapter]),0,nowData().illustration.steps.length-1);
  const kindLabel=kind=>{
    if(kind==='expansion') return tr('مشهد رقمي','Digital scene');
    if(kind==='proof') return tr('شرح برهان Lean','Lean proof walkthrough');
    if(kind==='archive') return tr('جولة مختومة','Sealed run');
    if(kind==='fleet-ledger') return tr('شواهد الأسطول','Fleet receipts');
    if(kind==='geometry') return tr('اعتماديات Lean','Lean dependencies');
    return indices[chapter]===ARCHIVE_REEL_COUNT-1?tr('بحث مستقل','Independent research'):tr('مشهد توضيحي','Illustrative scene');
  };
  const setText=(element,value)=>{ if(element.textContent!==value) element.textContent=value; };
  const labelButton=(element,label)=>{
    if(element.getAttribute('aria-label')===label) return;
    element.setAttribute('aria-label',label);
    element.title=label;
  };
  const sourceForFrame=()=>{
    const {illustration}=nowData();
    return illustration.references?illustration.references[currentStep()]:illustration.source_record;
  };

  function uniqueSvg(markup) {
    return markup.replace(/(\sid="|url\(#)([a-z][\w-]*)/gi,(_,start,id)=>start+prefix+'-'+id);
  }

  function render(force=false) {
    const data=nowData();
    const step=currentStep();
    const fraction=motionEnabled()?clamp(time/paces[chapter]-step,0,1):1;
    const chapterChanged=chapter!==lastChapter;
    const geometry=data.kind==='geometry';
    if(force||motionEnabled()||step!==lastStep||chapterChanged) {
      sky.paint(motionEnabled()?offsets[chapter]+time:0);
      const visual=data.kind==='expansion'?EXPANSION.paint(data.key,step,fraction,variants[chapter]||0):geometry?spatialFrame(step,fraction,focusedNode):((liveMode?LIVE.paint(indices[chapter],step,fraction):null)||cinemaFrame(indices[chapter],step,fraction));
      if(visual.markup!==lastMarkup) {
        controls.viz.innerHTML=uniqueSvg(visual.markup);
        lastMarkup=visual.markup;
      }
      const metrics=visual.metrics.map(([label,value])=>'<div><dt>'+esc(label)+'</dt><dd dir="ltr">'+esc(value)+'</dd></div>').join('');
      if(metrics!==lastMetrics) {
        controls.sceneMetrics.innerHTML=metrics;
        controls.sceneMetrics.hidden=!metrics;
        lastMetrics=metrics;
      }
    }
    if(force||step!==lastStep||chapterChanged) {
      controls.sceneTitle.textContent=tr(data.ar,data.en);
      controls.sceneSub.textContent=tr(data.arSub,data.enSub);
      controls.sceneSub.hidden=!data.arSub;
      controls.sceneTag.textContent=kindLabel(data.kind);
      controls.sceneNo.textContent=String(chapter+1).padStart(2,'0')+' · '+(step+1)+'/'+data.illustration.steps.length;
      controls.formula.textContent=data.illustration.steps[step][0];
      controls.caption.textContent=tr(data.arSteps[step],data.illustration.steps[step][1]);
      controls.graphTools.hidden=!geometry;
      controls.stage.classList.toggle('graph-stage',geometry);
      const source=sourceForFrame();
      controls.sourceName.textContent=source??(geometry?tr('مخطط المتابعة الصوري · Lean 4.19.0','Compiled follow-up graph · Lean 4.19.0'):tr('إيصالات أسفل الصفحة','Receipts below the cinema'));
      if(data.kind==='expansion'){ controls.sourceName.textContent=data.sourcePath; }
      controls.proofBtn.textContent=data.kind==='expansion'?tr('افتح المرجع','Open source'):source?tr('افتح نص Lean','Open Lean text'):
        geometry?tr('مصدر الخريطة','Graph source'):tr('تدقيق الجولة','Run audit');
      controls.focusName.textContent=focusedNode===null?'':SPATIAL_GRAPH.nodes[focusedNode].id;
      controls.focusName.hidden=focusedNode===null;
      controls.focus.title=focusedNode===null?'':SPATIAL_GRAPH.nodes[focusedNode].id;
      buttons.forEach((button,index)=>{
        button.classList.toggle('active',index===chapter);
        button.setAttribute('aria-current',index===chapter?'step':'false');
      });
      segments.forEach((button,index)=>button.setAttribute('aria-current',String(index===chapter)));
      controls.prev.disabled=chapter===0;
      controls.next.disabled=chapter===sequence.length-1;
      if(chapterChanged) keepChapterVisible();
      lastStep=step;
      lastChapter=chapter;
    }
    controls.liveMode.hidden=geometry||data.kind==='expansion';
    controls.variantWrap.hidden=!data.variants;
    if(data.variants&&(force||chapterChanged)) {controls.variant.replaceChildren(...data.variants.map(([en,ar],i)=>new Option(tr(ar,en),String(i))));controls.variant.value=String(variants[chapter]||0);}
    controls.liveMode.setAttribute('aria-pressed',String(liveMode));
    setText(controls.liveMode,liveMode?tr('المحركات الحية','Live engines'):tr('العرض الأصلي','Original cinema'));
    const elapsed=offsets[chapter]+time;
    const clock=formatTime(elapsed)+' / '+formatTime(total);
    controls.seek.value=String(Math.round(elapsed/total*1000));
    setText(controls.time,clock);
    controls.seek.setAttribute('aria-valuetext',clock);
    segments.forEach((button,index)=>{
      const progress=index<chapter?100:index===chapter?time/durations[chapter]*100:0;
      button.style.setProperty('--progress',progress.toFixed(2)+'%');
    });
    setText(controls.play,playing?'❚❚':'▶');
    labelButton(controls.play,playing?tr('أوقف العرض مؤقتاً','Pause playback'):tr('شغّل العرض','Play cinema'));
  }

  function keepChapterVisible() {
    const active=buttons[chapter];
    if(!active) return;
    const track=controls.chapters;
    const view=track.getBoundingClientRect();
    const box=active.getBoundingClientRect();
    const left=box.left<view.left?box.left-view.left:Math.max(0,box.right-view.right);
    const top=box.top<view.top?box.top-view.top:Math.max(0,box.bottom-view.bottom);
    if(left||top) track.scrollBy({top,left,behavior:'auto'});
  }

  function wholeProgram() {
    repeatFrom=0;
    repeatThrough=sequence.length-1;
  }

  function choose(index) {
    chapter=clamp(index,0,sequence.length-1);
    if(chapter<repeatFrom||chapter>repeatThrough) wholeProgram();
    time=0;
    render(true);
  }

  function seek(position) {
    chapter=durations.length-1;
    const boundary=offsets.findIndex((offset,index)=>index>0&&position<offset);
    if(boundary!==-1) chapter=boundary-1;
    if(chapter<repeatFrom||chapter>repeatThrough) wholeProgram();
    time=clamp(position-offsets[chapter],0,durations[chapter]);
    render(true);
  }

  function active() {
    return playing&&!document.hidden&&(visible||projection.active());
  }

  function updateLoop() {
    if(active()&&!frame) {
      lastFrame=0;
      frame=requestAnimationFrame(tick);
    } else if(!active()&&frame) {
      cancelAnimationFrame(frame);
      frame=0;
      lastFrame=0;
    }
  }

  function tick(now) {
    frame=0;
    if(!active()) return;
    const delta=lastFrame?Math.min((now-lastFrame)/1000,.25):0;
    lastFrame=now;
    time+=delta*speed;
    let finished=false;
    if(time>=durations[chapter]) {
      if(chapter<repeatThrough) {
        time-=durations[chapter];
        chapter++;
      } else {
        time=durations[chapter];
        playing=false;
        finished=true;
      }
    }
    const paintEvery=liveMode?50:nowData().kind==='geometry'?35:24;
    if(!playing||chapter!==lastChapter||now-lastDraw>=paintEvery) {
      render();
      lastDraw=now;
    }
    if(playing) frame=requestAnimationFrame(tick);
    if(finished) onFinish?.(api);
  }

  function resume() {
    onPlay?.(api);
    playing=true;
    render();
    updateLoop();
  }

  function pause() {
    if(!playing) return;
    playing=false;
    render();
    updateLoop();
  }

  function start(key,solo=false,scroll=true) {
    const initial=Math.max(0,sequence.findIndex(chapter=>chapter.key===key&&key!==undefined));
    wholeProgram();
    if(solo){repeatFrom=initial;repeatThrough=initial;}
    choose(initial);
    resume();
    if(scroll) (root.closest('.cinema-card')??root).scrollIntoView();
  }

  function selectNode(value) {
    focusedNode=value===''?null:Number(value);
    controls.focus.value=value;
    render(true);
  }

  function localize() {
    localizeControls(root);
    buttons=sequence.map((data,index)=>{
      const button=document.createElement('button');
      button.type='button';
      button.className='chapter';
      button.innerHTML='<span class="n">'+String(index+1).padStart(2,'0')+'</span><span class="label">'+
        esc(tr(data.ar,data.en))+'<small>'+formatTime(durations[index])+'</small></span>';
      button.onclick=()=>choose(index);
      return button;
    });
    controls.chapters.replaceChildren(...buttons);
    segments=sequence.map((data,index)=>{
      const button=document.createElement('button');
      button.type='button';
      button.className='seg';
      labelButton(button,tr(data.ar,data.en));
      button.style.flexGrow=String(durations[index]);
      button.innerHTML='<span class="seg-bar" aria-hidden="true"><i></i></span>';
      button.onclick=()=>choose(index);
      return button;
    });
    controls.timeline.replaceChildren(...segments);
    if(atlas) {
      const link=document.createElement('button');
      link.type='button';
      link.className='outline';
      link.textContent=tr('افتح الأطلس والفهارس','Open atlas and indexes');
      link.onclick=openAtlas;
      controls.relatedLinks.replaceChildren(link);
      controls.relatedLinks.hidden=false;
    }
    if(sequence.some(data=>data.kind==='geometry')) {
      controls.focus.replaceChildren(new Option(tr('كل التصريحات','All declarations'),''),
        ...SPATIAL_GRAPH.nodes.map((node,index)=>new Option((index+1)+' · '+node.id,String(index))));
      controls.focus.value=focusedNode===null?'':String(focusedNode);
    }
    projection.update();
    render(true);
    keepChapterVisible();
  }

  const projection=bindProjection(controls.player,controls.full,controls.fullLabel,updateLoop);
  const api={start,resume,pause,localize,refresh:()=>render(true),playing:()=>playing,leaveProjection:projection.close,
    hasChapter:key=>sequence.some(data=>data.key===key)};
  controls.play.onclick=()=>{
    if(playing){pause();return;}
    if(chapter===repeatThrough&&time>=durations[chapter]) choose(repeatFrom);
    resume();
  };
  controls.prev.onclick=()=>choose(chapter-1);
  controls.next.onclick=()=>choose(chapter+1);
  controls.liveMode.onclick=()=>{liveMode=!liveMode;render(true);};
  controls.restart.onclick=()=>choose(chapter);
  controls.seek.oninput=event=>seek(Number(event.target.value)/1000*total);
  controls.speed.onchange=event=>{speed=Number(event.target.value);};
  controls.proofBtn.onclick=()=>onSource?.({record:sourceForFrame(),index:indices[chapter],kind:nowData().kind});
  controls.variant.onchange=event=>{variants[chapter]=Number(event.target.value);pause();render(true);};
  controls.focus.onchange=event=>selectNode(event.target.value);
  controls.viz.addEventListener('click',event=>{
    const node=event.target.closest('[data-node]');
    if(node) selectNode(node.dataset.node);
  });
  controls.player.addEventListener('keydown',event=>{
    if(event.target.closest('input, select, button, a')) return;
    if(event.code==='Space'){event.preventDefault();controls.play.click();}
    if(event.code==='ArrowRight')choose(chapter+1);
    if(event.code==='ArrowLeft')choose(chapter-1);
  });
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;updateLoop();},{threshold:.12});
  observer.observe(controls.stage);
  document.addEventListener('visibilitychange',updateLoop);
  return api;
}
