'use strict';

const $ = id => document.getElementById(id);
let lang = new URLSearchParams(location.search).get('lang') === 'ar' ? 'ar' : 'en';
const tr = (ar, en) => lang === 'ar' ? ar : en;
const clamp = (x, min, max) => Math.max(min, Math.min(max, x));
const lerp = (a, b, f) => a + (b - a) * clamp(f, 0, 1);
const ease = f => { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); };
const esc = s => String(s ?? '').replace(/[&<>"']/g, x => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[x]));
const C = {
  ink: '#edf2eb', muted: '#a5bcbc', blue: '#8bdac8', teal: '#f0c181',
  pale: '#1b373d', line: '#40646a', white: '#12262d', violet: '#d8a7db'
};
const tx = (x, y, s, size = 22, color = C.ink, weight = 600, anchor = 'middle') =>
  '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" dominant-baseline="middle" font-size="' + size + '" font-weight="' + weight + '" fill="' + color + '" font-family="system-ui,Arial,sans-serif">' + esc(s) + '</text>';
const rect = (x, y, w, h, fill = C.white, stroke = C.line, r = 12, op = 1) =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" stroke="' + stroke + '" opacity="' + op + '"/>';
const circ = (x, y, r, fill = C.white, stroke = C.line, sw = 1, op = 1) =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '" opacity="' + op + '"/>';
const line = (x, y, x2, y2, color = C.line, width = 2, dash = '', opacity = 1) =>
  '<line x1="' + x + '" y1="' + y + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + width + '" stroke-dasharray="' + (dash || 'none') + '" opacity="' + opacity + '" stroke-linecap="round"/>';
const arrow = (x, y, x2, y2, color = C.blue, opacity = 1, marker = 'arrow') =>
  '<path d="M' + x + ' ' + y + ' L' + x2 + ' ' + y2 + '" fill="none" stroke="' + color + '" stroke-width="2.5" marker-end="url(#' + marker + ')" opacity="' + opacity + '"/>';
const box = (x, y, w, h, label, sub = '', fill = C.white, stroke = C.line) =>
  rect(x, y, w, h, fill, stroke, 14) + tx(x + w / 2, y + h / 2 - (sub ? 12 : 0), label, 28) +
  (sub ? tx(x + w / 2, y + h / 2 + 20, sub, 14, C.muted, 500) : '');
const defs = '<defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#8bdac8"/></marker><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#70948b" stroke-width=".55"/></pattern></defs><rect width="800" height="440" fill="url(#grid)" opacity=".34"/>';


const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let motionOverride = null;
const motionEnabled = () => motionOverride ?? !motionPreference.matches;
const cinemaPlayers=[];
let proofTransport=null;
let resumePlayer=null;
let sequenceRunning=false;

function playbackControllers() {
  return proofTransport?[...cinemaPlayers,proofTransport]:cinemaPlayers;
}

function activateCinema(active) {
  for (const player of playbackControllers()) if (player !== active) player.pause();
}

function updateSequenceLabel() {
  const action=$('sequence');
  action.setAttribute('aria-pressed',String(sequenceRunning));
  action.textContent=sequenceRunning?tr('أوقف التتابع','Stop sequence'):tr('شغّل القوالب بالتناوب','Play in sequence');
}

function stopSequence() {
  sequenceRunning=false;
  updateSequenceLabel();
}

function startSequence(scroll=true) {
  sequenceRunning=true;
  updateSequenceLabel();
  cinemaPlayers[0].start(undefined,false,scroll);
}

async function advanceSequence(finished) {
  if(!sequenceRunning) return;
  if(finished===proofTransport) {
    stopSequence();
    return;
  }
  const index=cinemaPlayers.indexOf(finished);
  if(index<0) return;
  await finished.leaveProjection();
  if(!sequenceRunning||playbackControllers().some(player=>player.playing())) return;
  const next=cinemaPlayers[index+1];
  if(next) next.start();
  else openRegister('all',undefined,true);
}

function cinemaForKey(key) {
  return cinemaPlayers.find(player => player.hasChapter(key));
}

function startReel(key) {
  stopSequence();
  cinemaForKey(key)?.start(key,true);
}

function showDialog(id) {
  resumePlayer=playbackControllers().find(player=>player.playing());
  for (const player of playbackControllers()) player.pause();
  $(id).showModal();
  document.dispatchEvent(new Event('cinema:modal'));
}

function applyMotion() {
  const enabled=motionEnabled();
  document.documentElement.dataset.reduced=String(!enabled);
  $('motion').setAttribute('aria-pressed',String(enabled));
  $('motion').textContent=enabled?tr('الحركة: مفعّلة','Motion: on'):tr('الحركة: مخفّفة','Motion: reduced');
  if(!enabled) {
    stopSequence();
    resumePlayer=null;
    for(const player of playbackControllers()) player.pause();
  }
  for(const player of cinemaPlayers) player.refresh();
}

function localizeSite() {
  document.documentElement.lang=lang;
  document.documentElement.dir=tr('rtl','ltr');
  document.title=tr('فرضية مكة · سينما البراهين','The Makkah Hypothesis · Proof cinema');
  localizeControls(document);
  $('search').placeholder=$('search').getAttribute('data-'+lang+'-placeholder');
  $('language').textContent=tr('EN','عربي');
  $('language').lang=tr('en','ar');
  $('language').setAttribute('aria-label',tr('Switch to English','التبديل إلى العربية'));
  const filter=$('filter');
  const previous=filter.value||'all';
  const options=DATA.flatMap((data,index)=>data.recordsPath?[new Option(tr(data.ar,data.en),String(index))]:[]);
  filter.replaceChildren(new Option(tr('كل الفصول','All chapters'),'all'),...options);
  filter.value=previous;
  for(const player of cinemaPlayers) player.localize();
  applyMotion();
  updateSequenceLabel();
  document.dispatchEvent(new Event('cinema:language'));
}

function openCinemaSource({record,index,kind}) {
  if(kind==='expansion') { window.open(DATA[index].sourcePath,'_blank','noopener'); return; }
  if(record) {
    openRegister(String(index),record);
    return;
  }
  const section=kind==='geometry'?'spatial-method':kind==='fleet-ledger'?'fleet-witnesses':'fleet-method';
  $('appendix').open=true;
  $(section).open=true;
  $(section).scrollIntoView();
}

document.addEventListener('DOMContentLoaded',()=>{
  const template=$('cinema-template');
  for(const {id,title,indices,theme,atlas} of CINEMA_PROGRAMS) {
    const section=document.createElement('section');
    section.id=id;
    section.className='section cinema-card'+(theme==='violet'?' spatial-deck':theme==='amber'?' fleet-deck':'');
    section.setAttribute('aria-labelledby',id+'-heading');
    section.innerHTML='<div class="section-head"><h2 id="'+id+'-heading" data-ar="'+esc(title[0])+'" data-en="'+
      esc(title[1])+'">'+esc(tr(...title))+'</h2></div><div data-player-root></div>';
    $('programmes').append(section);
    const root=section.querySelector('[data-player-root]');
    cinemaPlayers.push(mountCinema(root,{
      template,indices,prefix:id,theme,atlas,
      motionEnabled,onPlay:activateCinema,onSource:openCinemaSource,onFinish:advanceSequence
    }));
  }
  localizeSite();
  if(motionEnabled()) startSequence(false);
  $('sequence').onclick=()=>{
    if(!sequenceRunning){startSequence();return;}
    stopSequence();
    for(const player of playbackControllers()) player.pause();
  };
  $('language').onclick=()=>{ lang=tr('en','ar'); localizeSite(); };
  $('motion').onclick=()=>{motionOverride=!motionEnabled();applyMotion();};
  motionPreference.addEventListener('change',()=>{if(motionOverride===null)applyMotion();});
  document.querySelectorAll('[data-close]').forEach(button=>{button.onclick=()=>$(button.dataset.close).close();});
  document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('close',()=>{
    const active=resumePlayer;
    resumePlayer=null;
    active?.resume();
    document.dispatchEvent(new Event('cinema:modal'));
  }));
});
