'use strict';

const evidence = [
  {
    color: '#86d9c6', kind: ['Lean · فحص صوري', 'LEAN · FORMAL CHECK'],
    title: ['545 تصريحاً في السجل الجامع', '545 declarations in the combined register'],
    detail: ['أسماء مؤهّلة فريدة بعد توحيد السجلات. تشمل مدقّق خطط Drive والعودة عبر الإزاحات في النموذج، ونتائج محدودة عن المخزون والنقل.', 'Distinct qualified names after reconciliation. They include the Drive plan checker, reversal over recorded shifts in the model, and finite inventory and transport results.'],
    link: ['اقرأ سجل التحقق', 'Read the verification notes'], source: 'lean'
  },
  {
    color: '#f0c181', kind: ['إعادة تشغيل · تجربة محددة', 'REPLAY · BOUNDED EXPERIMENT'],
    title: ['المثلث ومكة 09', 'Triangle and Makkah 09'],
    detail: ['تطابقت مخرجات مكة 09 والمثلثات 03 و07 و08 مع السجلات المرجعية. في تجربة مستقلة، غيّر قلب الطور مواضع السجلات النهائية في 12 من 12 بذرة.', 'Makkah 09 and triangle runs 03, 07 and 08 reproduced the archived outputs. In a separate experiment, phase reversal changed the final record placement in 12 of 12 seeds.'],
    link: ['اقرأ نتائج الإعادة', 'Read replay findings'], source: 'replay'
  },
  {
    color: '#d8b7eb', kind: ['مسائل مفتوحة', 'OPEN QUESTIONS'],
    title: ['من النموذج إلى النظرية', 'From model to theory'],
    detail: ['مطابقة تنفيذ Drive كاملاً مع النموذج الصوري، وإثبات شرط الإيجابية لدالة ξ في المجال المطلوب، وتحقيق المراسلات الجبرية والهندسية ما زالت قيد البحث.', 'Full refinement of the Drive implementation, positivity for ξ on the required domain, and realization of the algebraic and geometric correspondences remain open.'],
    link: ['اقرأ شروط الجسر', 'Read the bridge conditions'], source: 'open'
  }
];

const fleetStops = [
  {
    id: 'GPT4595', count: '5,000,869,116,000', phase: 'GPT3375–GPT4595',
    note: ['سجلت الجولة 1,000,241,990,000 خانة موسومة جديدة عبر الترتيبين. طابق تدقيق الحزمة بصمة نقطة الأساس GPT3374.', 'This round added 1,000,241,990,000 tagged positions across both orderings. The audit matched the GPT3374 starting checkpoint fingerprint.']
  },
  {
    id: 'GPT5816', count: '6,001,111,406,000', phase: 'GPT4596–GPT5816',
    note: ['أضيفت 1,000,242,290,000 خانة موسومة. ربط التدقيق نقاط الحفظ وبيانات المراحل وبصمات الأب ابتداءً من مرساة GPT607.', 'The round added 1,000,242,290,000 tagged positions. The audit linked checkpoints, stage manifests and parent fingerprints from the GPT607 anchor.']
  },
  {
    id: 'GPT7037', count: '7,001,354,242,000', phase: 'GPT5817–GPT7037',
    note: ['سدّت الحزمة المستقلة فجوة 1,221 مرحلة. في GPT6507 أعادت عينة المحرك المرجعي حركة المركز الوحيدة المسجّلة من 750 إلى 751.', 'The standalone archive filled a gap of 1,221 stages. In GPT6507, a reference-engine replay reproduced the only recorded center move, from 750 to 751.']
  },
  {
    id: 'GPT8258', count: '8,001,596,314,000', phase: 'GPT7038–GPT8258',
    note: ['وصل التدقيق إلى 7,651 مرحلة متسلسلة من GPT608. نقطة الاستئناف المسجّلة GPT8259. تركيب 64T محفوظ في شهادة مستقلة.', 'The audit covers 7,651 consecutive stages from GPT608. The recorded resume point is GPT8259. The 64T composition has its own certificate.']
  }
];

const localize = pair => tr(...pair);
let fleetIndex = fleetStops.length - 1;
let finaleIndex = 0;
let finaleTimer = null;

function drawEvidence() {
  $('evidenceCards').replaceChildren(...evidence.map(card => {
    const article = document.createElement('article');
    article.className = 'evidence-card';
    article.style.setProperty('--card-color', card.color);
    article.innerHTML = '<p class="eyebrow">' + esc(localize(card.kind)) + '</p><h3>' + esc(localize(card.title)) +
      '</h3><p>' + esc(localize(card.detail)) + '</p><a class="outline" href="' + lang + '.html#' + card.source + '">' +
      esc(localize(card.link)) + '</a>';
    return article;
  }));
  $('fleetReport').href = '' + lang + '.html#fleet';
  $('fleetStops').setAttribute('aria-label', tr('نقاط حفظ الأسطول', 'Fleet checkpoints'));
  $('fleetStops').replaceChildren(...fleetStops.map((stop, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = stop.id;
    button.onclick = () => selectFleetStop(index);
    return button;
  }));
  selectFleetStop(fleetIndex);
}

function selectFleetStop(index) {
  fleetIndex = index;
  const stop = fleetStops[index];
  $('fleetPhase').textContent = stop.phase;
  $('fleetCount').textContent = stop.count;
  $('fleetNote').textContent = localize(stop.note);
  [...$('fleetStops').children].forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
}

const assets = DATA.flatMap(data => data.assets);
function openArchive() {
  const items = assets.map(asset => ({ uri: asset.uri, label: asset.name }));
  const buttons = items.map((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = item.label;
    button.onclick = () => {
      $('assetImg').src = item.uri;
      $('assetImg').alt = item.label;
      $('assetLabel').textContent = item.label;
      buttons.forEach((element, i) => {
        element.classList.toggle('active', i === index);
        element.setAttribute('aria-pressed', String(i === index));
      });
    };
    return button;
  });
  $('assetButtons').replaceChildren(...buttons);
  buttons[0].click();
  showDialog('archiveDialog');
}

let records = [];
let currentRecord = null;
let requestId = 0;
let proofLines = [];
let proofStep = 0;
let proofTimer=null;
let proofPlaying=false,proofVisible=false,proofStatus='idle';
let proofProjection=null;
const pending = new Map();

function loadChapter(index) {
  if (window.MAKKAH_CHAPTERS[index]) return Promise.resolve();
  if (pending.has(index)) return pending.get(index);
  const promise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = DATA[index].recordsPath;
    script.onload = () => window.MAKKAH_CHAPTERS[index] ? resolve() : reject(new Error(script.src));
    script.onerror = () => reject(new Error(script.src));
    document.head.append(script);
  }).finally(() => pending.delete(index));
  pending.set(index, promise);
  return promise;
}

async function refreshRegister(value, preferred, autoplay=true) {
  const request = ++requestId;
  proofStatus='loading';
  stopProof();
  records = [];
  currentRecord = null;
  $('detail').hidden = true;
  $('proofReference').hidden=true;
  $('recName').textContent=tr('عارض البراهين','Proof player');
  $('recMeta').textContent='';
  $('resultCount').textContent = tr('جارٍ تحميل السجل…', 'Loading register…');
  $('recordList').replaceChildren();
  const ids = value === 'all' ? DATA.flatMap((data, index) => data.recordsPath ? [index] : []) : [Number(value)];
  try {
    await Promise.all(ids.map(loadChapter));
    if (request !== requestId) return;
    const loaded = ids.flatMap(index => window.MAKKAH_CHAPTERS[index].records.map(record => ({ ...record, chapter: index })));
    const unique = new Map(loaded.map(record => [record.name, record]));
    records = [...unique.values()];
    proofStatus='ready';
    listRecords(preferred,autoplay);
  } catch {
    if(request===requestId) {
      proofStatus='error';
      $('resultCount').textContent=tr('تعذّر تحميل سجل الفصل.','Unable to load the chapter register.');
    }
  }
}

function listRecords(preferred=currentRecord?.name,autoplay=false) {
  if(proofStatus!=='ready') return;
  const query = $('search').value.trim().toLowerCase();
  const shown = records.filter(record =>
    [record.name, record.declaration_text, record.module].join(' ').toLowerCase().includes(query)
  );
  $('resultCount').textContent = shown.length + ' / ' + records.length;
  $('recordList').replaceChildren(...shown.map(record => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = record.name;
    button.title=record.name;
    button.onclick=()=>showRecord(record,true);
    return button;
  }));
  const picked = shown.find(record => record.name === preferred) ?? shown[0];
  if(picked){
    if(picked!==currentRecord) showRecord(picked,autoplay);
    else markSelectedRecord();
  }
  else {
    stopProof();
    currentRecord = null;
    $('detail').hidden = true;
    $('proofReference').hidden=true;
    $('recName').textContent=tr('عارض البراهين','Proof player');
    $('recMeta').textContent='';
  }
}

function renderProof() {
  const code=$('recCode');
  [...code.children].forEach((span,index)=>{
    span.classList.toggle('revealed',index<=proofStep);
    span.classList.toggle('current',index===proofStep);
  });
  const current=code.children[proofStep];
  if(current) code.scrollTop=Math.max(0,code.scrollTop+current.getBoundingClientRect().top-code.getBoundingClientRect().top-code.clientHeight/2);
  const end=Math.max(0,proofLines.length-1);
  $('proofPrev').disabled=proofStep===0;
  $('proofNext').disabled=proofStep>=end;
  $('proofPlay').disabled=proofLines.length<2;
  $('proofPlay').textContent=proofPlaying?'❚❚':'▶';
  const label=proofPlaying?tr('أوقف الأسطر مؤقتاً','Pause proof'):tr('شغّل الأسطر','Play proof');
  $('proofPlay').setAttribute('aria-label',label);
  $('proofPlay').title=label;
  $('proofSeek').max=String(end);
  $('proofSeek').value=String(proofStep);
  $('proofSeek').disabled=proofLines.length<2;
  const position=(proofLines.length?proofStep+1:0)+' / '+proofLines.length;
  $('proofProgress').textContent=position;
  $('proofSeek').setAttribute('aria-valuetext',position);
}

function clearProofTimer() {
  if(proofTimer) clearInterval(proofTimer);
  proofTimer=null;
}

function updateProofTimer() {
  const active=proofPlaying&&!document.hidden&&(proofVisible||proofProjection?.active());
  if(!active) {clearProofTimer();return;}
  if(proofTimer) return;
  proofTimer=setInterval(()=>{
    proofStep=Math.min(proofStep+1,proofLines.length-1);
    if(proofStep>=proofLines.length-1) {
      stopProof();
      advanceSequence(proofTransport);
    }
    else renderProof();
  },950/Number($('proofSpeed').value));
}

function stopProof() {
  proofPlaying=false;
  clearProofTimer();
  if(currentRecord) renderProof();
}

function resumeProof() {
  if(proofLines.length<2||!currentRecord) return;
  if(proofStep>=proofLines.length-1) proofStep=0;
  activateCinema(proofTransport);
  proofPlaying=true;
  renderProof();
  updateProofTimer();
}

function markSelectedRecord() {
  [...$('recordList').children].forEach(button => {
    const active=button.textContent===currentRecord?.name;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function showRecord(record,autoplay=false) {
  stopProof();
  currentRecord=record;
  $('detail').hidden=false;
  $('proofReference').hidden=false;
  markSelectedRecord();
  $('recName').textContent=record.name;
  $('recMeta').textContent = [record.register_date, record.record_status, record.text_status,
    [record.source, record.source_line].filter(Boolean).join(':')].filter(Boolean).join(' · ');
  $('recSourceLink').hidden = !record.local_source;
  if (record.local_source) $('recSourceLink').href = record.local_source;
  $('recHash').textContent = 'SHA-256: ' + (record.source_sha256 || '—') + ' | Axioms: ' + (record.axioms || []).join(', ');
  renderProofGraph(record);
  proofStep=0;
  buildProofLines(record);
  renderProof();
  if(autoplay&&motionEnabled()) resumeProof();
}

function renderProofGraph(record) {
  const edges = window.MAKKAH_CHAPTERS[record.chapter].edges.filter(edge => edge.source === record.name || edge.target === record.name);
  const neighbors = [...new Set(edges.map(edge => edge.source === record.name ? edge.target : edge.source))].slice(0, 6);
  let graph = '<defs><marker id="proofArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#8bdac8"/></marker></defs>';
  graph += rect(15, 56, 250, 48, C.pale, C.blue) + tx(140, 80, record.name.split('.').at(-1).slice(0, 29), 15, C.blue);
  if (!neighbors.length) graph += tx(515, 80, tr('لا علاقات مسترجعة لهذا المدخل', 'No recovered edges for this entry'), 17, C.muted);
  for (const [index, name] of neighbors.entries()) {
    const y = 17 + index * 24;
    const outgoing = edges.find(edge => edge.source === record.name && edge.target === name);
    graph += outgoing ? arrow(265, 80, 480, y, C.blue, 1, 'proofArrow') : arrow(480, y, 265, 80, C.blue, 1, 'proofArrow');
    graph += rect(480, y - 10, 305, 20, C.white, C.line, 4) + tx(632, y, name.split('.').at(-1).slice(0, 38), 12, C.ink);
  }
  $('proofGraph').innerHTML = graph;
}

function buildProofLines(record) {
  proofLines = record.declaration_text ? record.declaration_text.split('\n') :
    [tr('النص غير مسترجع. تتوفر بيانات السجل.', 'Declaration text is unrecovered. Register metadata is available.')];
  $('recCode').replaceChildren(...proofLines.map(lineText => {
    const span = document.createElement('span');
    span.className = 'proofline';
    span.textContent = lineText || ' ';
    return span;
  }));
}

function openRegister(value,preferred,fromSequence=false) {
  if(!fromSequence) stopSequence();
  activateCinema(proofTransport);
  $('proof-library').scrollIntoView();
  $('filter').value = value;
  $('search').value = '';
  refreshRegister(value, preferred);
}

function openAtlas() {
  showDialog('atlasDialog');
  if(!$('atlasFrame').getAttribute('src')) $('atlasFrame').src='atlas-index.html';
}

function localizeResearch() {
  drawEvidence();
  $('fleetWitnessRows').innerHTML=FLEET_LEDGER.milestones.map((mark,index)=>{
    const type=mark.status==='verified_crossing'?tr('ختم تجاوز العتبة','Threshold crossing'):
      mark.status==='already_above_at_anchor'?tr('مرساة التدقيق','Audit anchor'):tr('الختم النهائي','Audited end seal');
    return '<tr><th scope="row"><bdi>'+(index+1)+'T</bdi></th><td><bdi>GPT'+mark.round+'</bdi></td><td><bdi>'+fleetInteger(mark.positions)+'</bdi></td><td>'+esc(type)+'</td></tr>';
  }).join('');
  $('historySource').href = '' + lang + '.html#history';
  if(currentRecord){
    $('recName').textContent=currentRecord.name;
    renderProofGraph(currentRecord);
    if(!currentRecord.declaration_text) buildProofLines(currentRecord);
    renderProof();
  }
  proofProjection?.update();
}

document.addEventListener('cinema:language', localizeResearch);
document.addEventListener('DOMContentLoaded', () => {
  $('archiveBtn').onclick = () => openArchive();
  $('atlasBtn').onclick=openAtlas;
  $('allBtn').onclick=()=>openRegister('all');
  proofTransport={pause:stopProof,resume:resumeProof,playing:()=>proofPlaying};
  proofProjection=bindProjection($('proofPlayer'),$('proofFull'),$('proofFullLabel'),updateProofTimer);
  proofProjection.update();
  new IntersectionObserver(([entry])=>{
    proofVisible=entry.isIntersecting;
    if(proofVisible&&proofStatus==='idle') refreshRegister('all',undefined,false);
    updateProofTimer();
  },{threshold:.12}).observe($('proofPlayer'));
  document.addEventListener('visibilitychange',updateProofTimer);
  $('filter').onchange = () => refreshRegister($('filter').value);
  $('search').oninput = () => listRecords();
  document.querySelectorAll('[data-play-reel]').forEach(button => {
    button.onclick = () => startReel(button.dataset.playReel);
  });
  $('proofPrev').onclick=()=>{stopProof();proofStep=Math.max(0,proofStep-1);renderProof();};
  $('proofNext').onclick=()=>{stopProof();proofStep=Math.min(proofLines.length-1,proofStep+1);renderProof();};
  $('proofPlay').onclick=()=>{if(proofPlaying)stopProof();else resumeProof();};
  $('proofRestart').onclick=()=>{proofStep=0;resumeProof();renderProof();};
  $('proofSeek').oninput=event=>{proofStep=Number(event.target.value);renderProof();};
  $('proofSpeed').onchange=()=>{clearProofTimer();updateProofTimer();};
});
