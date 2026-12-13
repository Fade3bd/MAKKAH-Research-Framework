'use strict';

const PROOF_REELS = [
  {
    key:'decimal', ar:'القطع العشري والمتمّم', en:'Decimal cut and complement', pace:5,
    module:'Makkah.DecimalTailClosure', raw:['digit_cut','cut_recovers_parts','decimal_complement_carries','reverse_single_carry'],
    frames:[
      ['n = 7,037','نقطع آخر خانتين بالقسمة على 10².','Cut off the last two digits by dividing by 10².',0],
      ['7,037 = 100 × 70 + 37','تعيد الهوية تركيب العدد من خارج القسمة 70 والباقي 37.','The identity reconstructs the integer from quotient 70 and remainder 37.',1],
      ['37 + (100 − 37) = 100','بإكمال الباقي إلى 100 يظهر حمل 1 وباقٍ صفري.','Completing the remainder to 100 gives carry 1 and remainder 0.',2],
      ['7 + 4 = 10 × 1 + 1   →   1 + 10 − 4 = 7','نحتفظ بالحمل لنستعيد الخانة 7 عند طرح الحمل الداخل 4.','Keep the outgoing carry so subtracting the incoming carry 4 recovers digit 7.',3]
    ]
  },
  {
    key:'center', ar:'المركز الموزون', en:'Weighted center', pace:5,
    module:'Makkah.WeightedCenter', raw:['moment_formula','nonzero_total_has_unique_center','zero_total_moment_independent','zero_sum_and_moment_allow_residuals'],
    frames:[
      ['M(c) = Σ xᵢwᵢ − c Σ wᵢ','نضع الأوزان [1، 1، 2] على المواضع 0 و1 و2.','Place weights [1, 1, 2] at positions 0, 1 and 2.',0],
      ['W = 4   ·   M(c) = 5 − 4c   ·   c = 5/4','عندما يكون مجموع الأوزان غير صفري يوجد مرجع وحيد يصفّر العزم.','With a nonzero weight sum there is exactly one reference where the moment vanishes.',1],
      ['[2, −1, −1]   ·   W = 0   ·   M(c) = −3','إذا كان مجموع الأوزان صفراً، يبقى العزم ثابتاً. هنا هو −3 عند كل مرجع.','With zero total weight the moment is constant. Here it is −3 at every reference.',2],
      ['[1, −2, 1]   ·   W = 0   ·   M(c) = 0','قد يختفي المجموع والعزم مع بقاء الأوزان في مواضعها.','The sum and moment can both vanish while individual weights remain nonzero.',3]
    ]
  },
  {
    key:'transport', ar:'النقل والقطع المغلقة', en:'Transport and closed cuts', pace:5,
    module:'Makkah.TransportCut', raw:['transfer_residual_formula','full_transport_iff_all_balanced','cut_obstructs_transfer','reverse_route'],
    frames:[
      ['P = M = 6   ·   v = 0','نبدأ بفائض 6 وعجز 6. الباقي المطلق 12 قبل النقل.','Start with six units of surplus and six of deficit. The absolute residual is initially 12.',0],
      ['R = P + M − 2v','كل وحدة منقولة تزيل وحدةً من الفائض ووحدةً من العجز.','Each transfer removes one unit of surplus and one unit of deficit.',0],
      ['v = 6   ⇒   R = 0','إذا أمكن نقل الوحدات الست كلها، تختفي البواقي على الجانبين.','If all six transfers are feasible, the residual vanishes on both sides.',1],
      ['δ⁺(S) = ∅   ⇒   v = 0','في هذا المثال يفصل قطع مغلق الفائض عن العجز، فيتعذّر النقل خارجه.','Here a closed cut separates surplus from deficit, so no transfer can cross it.',2]
    ]
  },
  {
    key:'stock', ar:'إغلاق المخزون المحدود', en:'Bounded-stock closure', pace:5,
    module:'Makkah.JointResidualClosure', raw:['move_preserves_total','move_decreases_mass','closure_iff_capacity'],
    frames:[
      ['T = q + Σ rᵢ = 1 + (3 − 2 + 1) = 3','يتبادل المخزون والبواقي الوحدات ويبقى T محفوظاً.','Stock and residuals exchange units while T stays constant.',0],
      ['Σ|rᵢ| : 6 → 0','كل خطوة قانونية تنقص مجموع القيم المطلقة بمقدار واحد.','Each legal step lowers the sum of absolute residuals by one.',1],
      ['K = 4   ·   0 ≤ T ≤ K','تقع القيمة المحفوظة 3 داخل السعة 4، فيمكن الوصول إلى متجه بواقٍ صفري.','The conserved total 3 lies within capacity 4, so a zero residual vector is reachable.',2],
      ['K = 2   ·   T = 3 > K','عند خفض السعة إلى 2، يمنع حفظ المجموع الإغلاق الكامل.','With capacity reduced to 2, the conserved total prevents full closure.',2]
    ]
  },
  {
    key:'drive', ar:'Drive · من الخطة إلى الشاهد', en:'Drive · from plan to witness', pace:6,
    module:'Makkah.DriveTraceRefinement', raw:['checked_trace_sound','run_has_checked_plan','checked_plan_iff_run','checked_plan_iff_mask_accepts'],
    frames:[
      ['Plan + tagged digits → checked trace','يمرّ المدقّق على خطة العمليات والخانات الموسومة، ويستخرج سجل الإزاحات عند القبول.','The checker processes the operation plan and tagged digits, emitting a shift trace on acceptance.',0],
      ['Run → ∃ plan, check(plan) ✓','كل مسار في العلاقة الصورية Run يعطي خطة يقبلها المدقّق.','Every path in the formal Run relation gives a plan accepted by the checker.',1],
      ['∃ checked plan ⇔ Run','الاتجاهان يثبتان التكافؤ في النموذج. يتطلب ربط التنفيذ الكامل برهان مطابقة مستقلّاً.','The two directions establish model equivalence. Full implementation refinement remains a separate proof obligation.',2],
      ['legal digits ⇒ (checked closing plan ⇔ masks accept)','مع الخانات القانونية، يكافئ قبول الأقنعة وجود خطة تبلغ حالة نهائية معتمدة.','On legal digits, mask acceptance is equivalent to a checked plan reaching an accepted terminal state.',3]
    ]
  },
  {
    key:'fleet', ar:'كيف حُسب تريليون الأسطول؟', en:'How the fleet computed one trillion', pace:6.5,
    module:'Makkah.FleetArchive20261204', raw:['restored_checkpoint_links','restored_chain_resume','restored_positions_both_orders'],
    frames:[
      ['GPT4595 → GPT4596','بدأت جولة GPT5816 من نقطة حفظ مختومة برصيد 5,000,869,116,000 موضع عبر الترتيبين.','The GPT5816 run resumed from a sealed checkpoint with 5,000,869,116,000 tagged positions across both orderings.'],
      ['1,000 = 998 + 2   ·   order × block × position','في كل ترتيب تُحسب 1,000 خانة لكل كتلة، منها 998 يولّدها المحرك وموضعان مخصصان للمركزين.','Each ordering counts 1,000 positions per block: 998 generated positions and two reserved center positions.'],
      ['100 logical cars → 7 worker processes','في الجولة الموصوفة كسحابية، وزّع المجدول وظائف 100 سيارة منطقية على سبع عمليات عاملة على مضيف التنفيذ.','In the run described as cloud-based, the scheduler assigned 100 logical cars’ jobs to seven worker processes on the compute host.'],
      ['Δ₁, …, Δₙ   →   −Δₙ, …, −Δ₁','سجّل المحرك إزاحات الحالة الأمامية وراجع الحالات بالعكس. الأمام والعكس يُحسبان في عداد الانتقالات.','The engine recorded forward state shifts and checked the states in reverse. Both directions count as transitions.'],
      ['500,121,145 × 1,000 × 2 = 1,000,242,290,000','بلغت الجولة هدفها عند أول ختم يتجاوزه. الناتج هو الزيادة في تغطية المواضع الموسومة عبر الترتيبين.','The run crossed its target at the first qualifying seal. This is the added coverage of tagged positions across both orderings.'],
      ['GPT5816 → GPT7037 → GPT8258   ·   resume GPT8259','تتحقق قضايا Lean المرتبطة من وصلات نقاط الحفظ اللاحقة وحساب الرصيد في النموذج. وتوثّق إيصالات الأرشيف تدقيق ملفات الجولة.','The attached Lean declarations check later checkpoint links and position accounting in the archive model. The audit receipts document the run files.',1]
    ]
  }
];

const ARCHIVE_REEL_COUNT = DATA.length;
DATA.push(...PROOF_REELS.map((reel,index) => ({
  key: reel.key, kind: reel.key === 'fleet' ? 'archive' : 'proof',
  ar: reel.ar, en: reel.en, arSub:'', enSub:'',
  pace: reel.pace, count: reel.raw.length, assets: [],
  recordsPath: 'proof-reel-' + reel.key + '.js',
  illustration: {
    source_record: reel.module + '.' + reel.raw[0],
    references: reel.frames.map(frame => frame[3] === undefined ? null : reel.module + '.' + reel.raw[frame[3]]),
    steps: reel.frames.map(([formula,,en]) => [formula,en])
  },
  arSteps: reel.frames.map(([,ar]) => ar),
  index: ARCHIVE_REEL_COUNT + index
})));
