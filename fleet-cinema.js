'use strict';

const fleetMarks=FLEET_LEDGER.milestones;
const runsBySeal=new Map(FLEET_LEDGER.runs.map(run=>[run.round,run]));
const fleetInteger = value => new Intl.NumberFormat('en-US',{maximumFractionDigits:0}).format(value);
const waypointRecords = fleetMarks.map((mark,index)=>{
  let ar='العدّ يركّب مقدار الكتل والتغطية عبر الترتيبين. يظهر هذا الختم والموضع السابق في إيصال العتبة.';
  let en='The count combines block coverage across the two orderings. The receipt includes this seal and the preceding one.';
  if(mark.status==='already_above_at_anchor'){
    ar='كان الرصيد فوق تريليون عند مرساة GPT607. تبدأ سلسلة التدقيق المتاحة من هنا.';
    en='At the GPT607 audit anchor, coverage was already above one trillion. The available audit chain begins here.';
  }
  if(mark.status==='audited_endpoint'){
    ar='هذا رصيد محطة GPT8258 المدقّقة. المسير يستأنف من GPT8259.';
    en='This is the balance at the audited GPT8258 seal. The fleet resumes at GPT8259.';
  }
  return [(index+1)+'T  ·  GPT'+mark.round+'  ·  '+fleetInteger(mark.positions),ar,en];
});

function fleetChapter(key,ar,en,frames,run) {
  return {key,ar,en,kind:'fleet-ledger',pace:6,run,assets:[],
    illustration:{steps:frames.map(([formula,,english])=>[formula,english])},arSteps:frames.map(([,arabic])=>arabic)};
}
function singleRunChapter(round,content) {
  const run=runsBySeal.get(round);
  const formula=fleetInteger(run.blocks)+' × 1,000 × 2 = '+fleetInteger(run.newPositions);
  const unit='GPT'+(run.start+1)+' → GPT'+round;
  return fleetChapter('fleet-'+round,'شواهد GPT'+round,'GPT'+round+' evidence',[
    [unit,content[0],content[1]],
    [formula,'الزيادة تُحسب من كتل جديدة لكل ترتيب، ثم تُجمع عبر الترتيبين.','The increase comes from new blocks per ordering, summed across the two orderings.'],
    ['GPT'+round+'  ·  '+fleetInteger(run.balance),content[2],content[3]]
  ],round);
}
DATA.push(
  fleetChapter('fleet-thresholds','من التريليون إلى ثمانية','From one to eight trillion',waypointRecords),
  fleetChapter('fleet-distribution','توزيع السيارات والعمال','Cars and worker distribution',[
    ['100 logical cars   →   7 workers','نرسم مئة سيارة منطقية في حلقة توضيحية حول سبعة عمال. السيارات وحدات جدولة.','One hundred logical cars form an illustrative ring around seven workers. The cars represent scheduling units.'],
    ['100 logical cars   →   8 workers','في جولة الثمانية عمّال استمر توزيع الوظائف على عمليات التنفيذ. ترتيب النقاط في الرسم توضيحي.','The eight-worker run distributed jobs across worker processes. The individual node placement is illustrative.'],
    ['100 logical cars   →   9 workers','تظهر تسع عمليات في جولة GPT4595. تتغير مجموعات الرسم عندما يتغير عدد العمال.','Nine processes appear in the GPT4595 run. The illustrated groupings change with the worker count.']
  ]),
  singleRunChapter(4595,[
    'استؤنف التشغيل من الختم GPT3374 بتسعة عمال في جولة التريليون التالي.',
    'The next trillion-position run resumed from GPT3374 with nine workers.',
    'طابقت فحوص الحزمة بصمة الختم، وأُعيد التحقق من عيّنات المحرك.',
    'The audit matched the seal fingerprint and rechecked samples from the engine.'
  ]),
  singleRunChapter(7037,[
    'استُعيدت 1,221 مرحلة. في GPT6507 رصدت العينة حركة مركز واحدة من الفهرس 750 إلى 751.',
    'The audit recovered 1,221 stages. The GPT6507 sample recorded one center shift from position 750 to 751.',
    'طابقت نقطة الحفظ المرجع في GPT8258، وثبّت التدقيق رصيد أكثر من سبعة تريليونات.',
    'The checkpoint matched the GPT8258 reference and the audit established the seven-trillion-plus balance.'
  ]),
  singleRunChapter(8258,[
    'أضافت جولة الثمانية عمّال 1,221 مرحلة مختومة انطلاقاً من مرساة GPT7037.',
    'The eight-worker run added 1,221 sealed stages from the GPT7037 anchor.',
    'بلغ الرصيد النهائي أكثر من ثمانية تريليونات. نقطة الاستئناف التالية GPT8259.',
    'The final balance exceeded eight trillion. The next resume point is GPT8259.'
  ])
);
