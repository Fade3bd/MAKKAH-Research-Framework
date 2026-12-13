'use strict';

const CINEMA_PROGRAMS=[
  {id:'origins-cinema',title:['الأصل · الخانة والمركز','Origins · digit and center'],theme:'green',indices:[0,1,2].map(n=>EXPANSION_START+n)},
  {id:'clusters-cinema',title:['العنقود الرقمي · أغسطس والأسطول','Digital clusters · August and fleet'],theme:'violet',indices:[3,4,5].map(n=>EXPANSION_START+n)},
  {id:'matter-cinema',title:['التفاعل الذري والعناقيد الكونية','Atomic interaction and cosmic clusters'],theme:'violet',indices:[6,7].map(n=>EXPANSION_START+n)},
  {id:'life-cinema',title:['الشبكة الدماغية والتكوين الجنيني','Neural and embryonic-inspired networks'],theme:'green',indices:[8,9].map(n=>EXPANSION_START+n)},
  {id:'bridge-cinema',title:['من المراكز إلى زيتا','From centers to zeta'],theme:'amber',indices:[10].map(n=>EXPANSION_START+n)},
  {id:'cinema',title:['العمليات في حركة','Mathematics in motion'],theme:'green',indices:[0,1,3]},
  {id:'decimal-cinema',title:['الحمل والمركز الموزون','Carry and weighted centers'],theme:'green',indices:[10,11,7,8]},
  {id:'spatial-cinema',title:['التصوّرات والفهارس','Layouts and indexes'],theme:'violet',indices:[6,16],atlas:true},
  {id:'dirichlet-cinema',title:['ديريشليه وزيتا وسجل العين','Dirichlet, zeta and the Eye ledger'],theme:'violet',indices:[4,5,9]},
  {id:'drive-cinema',title:['النقل والإغلاق وخطّة Drive','Transport, closure and the Drive plan'],theme:'green',indices:[12,13,14]},
  {id:'composition-cinema',title:['التركيب حتى 64 تريليون','Composition to 64 trillion'],theme:'violet',indices:[2]},
  {id:'fleet-cinema',title:['عتبات التريليون وتوزيع الأسطول','Trillion thresholds and fleet distribution'],theme:'amber',indices:[17,18]},
  {id:'fleet-runs-cinema',title:['جولتا التريليون الخامسة والسادسة','The fifth and sixth trillion runs'],theme:'amber',indices:[19,15]},
  {id:'fleet-seals-cinema',title:['شواهد التريليون السابع والثامن','Evidence for the seventh and eighth trillion'],theme:'amber',indices:[20,21]}
];
