const EXPANSION_START=DATA.length;
const EXPANSION_CHAPTERS=[
  {
    "key": "origin",
    "en": "The origin · 2020",
    "ar": "الأصل · 2020",
    "enSub": "Numbers continue; the completed rank releases its zero tail.",
    "arSub": "الأعداد تسير والمرتبة المكتملة تطرح ذيلها الصفري.",
    "kind": "expansion",
    "scope": "formal",
    "sourcePath": "DecimalTailClosure.lean",
    "pace": 3.0,
    "count": 0,
    "assets": [],
    "illustration": {
      "steps": [
        [
          "9 + 1 → 10",
          "At the 10 boundary, one carries into the next rank and 1 trailing digit(s) reset."
        ],
        [
          "99 + 1 → 100",
          "At the 100 boundary, one carries into the next rank and 2 trailing digit(s) reset."
        ],
        [
          "999 + 1 → 1,000",
          "At the 1,000 boundary, one carries into the next rank and 3 trailing digit(s) reset."
        ],
        [
          "9,999 + 1 → 10,000",
          "At the 10,000 boundary, one carries into the next rank and 4 trailing digit(s) reset."
        ],
        [
          "99,999 + 1 → 100,000",
          "At the 100,000 boundary, one carries into the next rank and 5 trailing digit(s) reset."
        ],
        [
          "999,999 + 1 → 1,000,000",
          "At the 1,000,000 boundary, one carries into the next rank and 6 trailing digit(s) reset."
        ]
      ]
    },
    "arSteps": [
      "عند اكتمال المرتبة ينتقل الواحد إلى المرتبة التالية ويُصفّر ذيل الخانات.",
      "عند اكتمال المرتبة ينتقل الواحد إلى المرتبة التالية ويُصفّر ذيل الخانات.",
      "عند اكتمال المرتبة ينتقل الواحد إلى المرتبة التالية ويُصفّر ذيل الخانات.",
      "عند اكتمال المرتبة ينتقل الواحد إلى المرتبة التالية ويُصفّر ذيل الخانات.",
      "عند اكتمال المرتبة ينتقل الواحد إلى المرتبة التالية ويُصفّر ذيل الخانات.",
      "عند اكتمال المرتبة ينتقل الواحد إلى المرتبة التالية ويُصفّر ذيل الخانات."
    ]
  },
  {
    "key": "zero-roles",
    "en": "Three roles of zero",
    "ar": "أدوار الصفر الثلاثة",
    "enSub": "A structural center is not the same as a digit or an empty result.",
    "arSub": "المركز البنيوي ليس مجرد خانة ولا نتيجة إغلاق فارغة.",
    "kind": "expansion",
    "scope": "archive",
    "sourcePath": "august-core-10.txt",
    "pace": 3.0,
    "count": 0,
    "assets": [],
    "illustration": {
      "steps": [
        [
          "0_B",
          "The structural zero is the selected starting axis."
        ],
        [
          "0_D",
          "An ordinary zero can open a decimal rank within the path."
        ],
        [
          "0_E",
          "The final zero records closure under the declared operations."
        ],
        [
          "0_B → operations → 0_E",
          "Preserve the roles, the carry and the sequence of events."
        ]
      ]
    },
    "arSteps": [
      "صفر القاعدة هو المحور الذي يبدأ منه المسار.",
      "الصفر الرقمي يفتح مرتبة عشرية عند بلوغه ضمن المسار.",
      "الصفر الفارغ يسجل إغلاق الأثر وفق العمليات المعلنة.",
      "نحفظ أدوار الأصفار والحمل وتسلسل العمليات."
    ]
  },
  {
    "key": "core-01",
    "en": "August · the two-sided orbit",
    "ar": "أغسطس · المدار ذو الوجهين",
    "enSub": "Replay of the first archived manual core test.",
    "arSub": "إعادة عرض أول اختبار يدوي موثّق من النواة.",
    "kind": "expansion",
    "scope": "archive",
    "sourcePath": "august-core-10.txt",
    "pace": 3.0,
    "count": 0,
    "assets": [],
    "illustration": {
      "steps": [
        [
          "1994022605",
          "The fifth digit is the base zero; the ninth is a generated zero."
        ],
        [
          "10 − 2 − 2 − 6 = 0",
          "Open the first decade and close the first local block. Carry 1 is retained."
        ],
        [
          "10 − 5 = 5",
          "The second zero opens another decade; retain tail 5 and carry 1."
        ],
        [
          "180°",
          "Turn to the opposite side without erasing any recorded value."
        ],
        [
          "9 − 9 = 0 ; 4 + 1 = 5",
          "Fold the opposite side using the archived rule."
        ],
        [
          "5 − 5 = 0 ; 1 − 1 = 0",
          "The stored tail and two carries close."
        ]
      ]
    },
    "arSteps": [
      "الخامسة صفر القاعدة والتاسعة صفر رقمي من التوليد.",
      "نفتح العشرة الأولى ونغلق الكتلة الأولى ونحتفظ بحمل 1.",
      "يفتح الصفر الثاني عشرة أخرى ونحفظ ذيل 5 وحمل 1.",
      "نصف دورة إلى الجهة المقابلة دون محو المحفوظات.",
      "نطوي الجهة المقابلة وفق القاعدة المؤرشفة.",
      "يغلق الذيل والحملان المحفوظان."
    ]
  },
  {
    "key": "clusters",
    "en": "Clustered chains · August",
    "ar": "السلاسل العنقودية · أغسطس",
    "enSub": "Ten actual 500-digit sequences, each with fifty structural centers.",
    "arSub": "عشر سلاسل فعلية بطول 500 خانة، وفي كل منها خمسون مركزًا بنيويًا.",
    "kind": "expansion",
    "scope": "archive",
    "sourcePath": "august-pass1-3.txt",
    "pace": 3.0,
    "count": 0,
    "assets": [],
    "illustration": {
      "steps": [
        [
          "10 × 500 = 5,000",
          "The archived batch has 500 ten-digit units. Select any original chain."
        ],
        [
          "50 × 10",
          "Each unit is a separate local domain; the fifth digit is its base center."
        ],
        [
          "5 ↔ 6",
          "Reverse every second row to form the historical serpentine layout."
        ],
        [
          "1↔10 · 2↔9 · 3↔8 · 4↔7 · 5↔6",
          "Fold opposite columns, retaining their weights and signed differences."
        ]
      ]
    },
    "arSteps": [
      "تتألف الدفعة المؤرشفة من 500 وحدة عشرية؛ اختر أي سلسلة أصلية.",
      "كل وحدة مجال محلي مستقل، والخامسة مركز القاعدة.",
      "نعكس كل صف ثانٍ وفق الترتيب المتعرج التاريخي.",
      "نطوي الأعمدة المتقابلة ونحفظ الأوزان والفروق الموقعة."
    ],
    "variants": [
      [
        "Chain 1",
        "السلسلة 1"
      ],
      [
        "Chain 2",
        "السلسلة 2"
      ],
      [
        "Chain 3",
        "السلسلة 3"
      ],
      [
        "Chain 4",
        "السلسلة 4"
      ],
      [
        "Chain 5",
        "السلسلة 5"
      ],
      [
        "Chain 6",
        "السلسلة 6"
      ],
      [
        "Chain 7",
        "السلسلة 7"
      ],
      [
        "Chain 8",
        "السلسلة 8"
      ],
      [
        "Chain 9",
        "السلسلة 9"
      ],
      [
        "Chain 10",
        "السلسلة 10"
      ]
    ]
  },
  {
    "key": "folding",
    "en": "Folding and the egg chain",
    "ar": "الطيّ وسلسلة البيض",
    "enSub": "Actual August column sums and odd-tail rule.",
    "arSub": "مجاميع الأعمدة الفعلية وقاعدة الذيل الفردي من أغسطس.",
    "kind": "expansion",
    "scope": "archive",
    "sourcePath": "august-pass1-3.txt",
    "pace": 3.0,
    "count": 0,
    "assets": [],
    "illustration": {
      "steps": [
        [
          "251.2 → 138.2",
          "Across the ten chains, the mean column range decreased by 45.0%."
        ],
        [
          "5 mirrored pairs",
          "For the selected chain, compare the actual paired column totals."
        ],
        [
          "31 → 15 → 7 → 3 → 1 → 0",
          "Two archived differences of 31 followed the same odd-tail chain."
        ],
        [
          "6 / 50",
          "Six pairs closed under the egg rule alone; the others remain open."
        ]
      ]
    },
    "arSteps": [
      "عبر السلاسل العشر انخفض متوسط مدى الأعمدة بنسبة 45.0%.",
      "نقارن مجاميع الأعمدة الخمسة المتقابلة للسلسلة المختارة.",
      "فرق 31 ظهر مرتين وأعطى السلسلة الفردية نفسها.",
      "أغلقت ستة أزواج بقانون البيض وحده وبقيت الحالات الأخرى مفتوحة."
    ],
    "variants": [
      [
        "Chain 1",
        "السلسلة 1"
      ],
      [
        "Chain 2",
        "السلسلة 2"
      ],
      [
        "Chain 3",
        "السلسلة 3"
      ],
      [
        "Chain 4",
        "السلسلة 4"
      ],
      [
        "Chain 5",
        "السلسلة 5"
      ],
      [
        "Chain 6",
        "السلسلة 6"
      ],
      [
        "Chain 7",
        "السلسلة 7"
      ],
      [
        "Chain 8",
        "السلسلة 8"
      ],
      [
        "Chain 9",
        "السلسلة 9"
      ],
      [
        "Chain 10",
        "السلسلة 10"
      ]
    ]
  },
  {
    "key": "fleet-centers",
    "en": "Fleet · adaptive centers",
    "ar": "الأسطول · المراكز المتكيفة",
    "enSub": "From an archived center move to a live independent-block demonstration.",
    "arSub": "من حركة مركز موثقة إلى عرض حي لكتل مستقلة.",
    "kind": "expansion",
    "scope": "archive-model",
    "sourcePath": "fleet-20261205.ar.txt",
    "pace": 3.0,
    "count": 0,
    "assets": [],
    "illustration": {
      "steps": [
        [
          "GPT6507 · 750",
          "The archived attempt at zero-based index 750 did not close."
        ],
        [
          "750 → 751",
          "The local replay found closure at 751 after the +1 shift."
        ],
        [
          "Local domains → independent fleet",
          "A new demonstration assigns each block its own center and signed pair."
        ],
        [
          "Local closure → composition",
          "Each illustrative pair closes independently; the archive run is not being re-executed."
        ]
      ]
    },
    "arSteps": [
      "محاولة المركز 750 بالفهرسة الصفرية لم تغلق في السجل.",
      "أعادت المحاكاة المرجعية الإغلاق عند 751 بعد إزاحة واحدة.",
      "عرض جديد يخصص لكل كتلة مركزها وزوجها الموقّع.",
      "يغلق كل زوج تصوري باستقلال، دون ادعاء إعادة تشغيل الأسطول التاريخي."
    ],
    "variants": [
      [
        "4 blocks",
        "4 كتل"
      ],
      [
        "8 blocks",
        "8 كتل"
      ],
      [
        "12 blocks",
        "12 كتل"
      ],
      [
        "16 blocks",
        "16 كتل"
      ]
    ]
  },
  {
    "key": "digital-atom",
    "en": "Digital atom · interaction",
    "ar": "الذرة الرقمية · التفاعل",
    "enSub": "Signed constituents, local cancellation and preserved identities.",
    "arSub": "مكوّنات موقعة وإغلاق محلي وهويات محفوظة.",
    "kind": "expansion",
    "scope": "model",
    "sourcePath": "complete-one.ar.txt",
    "pace": 3.0,
    "count": 0,
    "assets": [],
    "illustration": {
      "steps": [
        [
          "(+n, −n)",
          "Two numerical bodies approach around a local reference."
        ],
        [
          "net = 0",
          "The signed net cancels. The inventory is counted separately."
        ],
        [
          "inventory = 2n",
          "Retain the identifiers of both groups in the model."
        ],
        [
          "0 ≠ empty record",
          "The result alone does not determine the history. This is a digital model, not an atomic measurement."
        ]
      ]
    },
    "arSteps": [
      "جسمان رقميان يقتربان حول مرجع محلي.",
      "ينعدم الصافي وتُحسب المكونات بصورة مستقلة.",
      "نحتفظ بمعرّفات المجموعتين في النموذج.",
      "الناتج وحده لا يحدد التاريخ؛ هذا نموذج رقمي وليس قياسًا ذريًا."
    ],
    "variants": [
      [
        "n = 3",
        "العدد = 3"
      ],
      [
        "n = 5",
        "العدد = 5"
      ],
      [
        "n = 7",
        "العدد = 7"
      ],
      [
        "n = 9",
        "العدد = 9"
      ]
    ]
  },
  {
    "key": "cosmic-cluster",
    "en": "Cosmic cluster · nested centers",
    "ar": "عنقود كوني · مراكز متداخلة",
    "enSub": "A numerical orbital model inspired by the 2020–2026 research.",
    "arSub": "نموذج مداري رقمي مستوحى من البحث بين 2020 و2026.",
    "kind": "expansion",
    "scope": "model",
    "sourcePath": "complete-one.ar.txt",
    "pace": 3.0,
    "count": 0,
    "assets": [],
    "illustration": {
      "steps": [
        [
          "One local center",
          "A local signed pair orbits its numerical center."
        ],
        [
          "Multiple centers",
          "Independent local domains form a larger cluster."
        ],
        [
          "Local → global",
          "The cluster is composed without replacing individual centers."
        ],
        [
          "Σ local net = 0",
          "Each pair sums to zero; geometry is an illustrative layout, not a cosmological prediction."
        ]
      ]
    },
    "arSteps": [
      "زوج رقمي موقّع يدور حول مركزه المحلي.",
      "مجالات محلية مستقلة تكوّن عنقودًا أكبر.",
      "يُركّب العنقود دون إلغاء المراكز الفردية.",
      "صافي كل زوج صفر؛ الهندسة عرض تصوري وليست تنبؤًا كونيًا."
    ],
    "variants": [
      [
        "3 domains",
        "3 مجالات"
      ],
      [
        "5 domains",
        "5 مجالات"
      ],
      [
        "7 domains",
        "7 مجالات"
      ],
      [
        "9 domains",
        "9 مجالات"
      ]
    ]
  },
  {
    "key": "neural",
    "en": "Neural-inspired relay",
    "ar": "ترابط مستوحى من الدماغ",
    "enSub": "A graph of numerical relays, memory and signed inputs.",
    "arSub": "شبكة عُقد رقمية وذاكرة ومدخلات موقعة.",
    "kind": "expansion",
    "scope": "model",
    "sourcePath": "complete-one.ar.txt",
    "pace": 3.0,
    "count": 0,
    "assets": [],
    "illustration": {
      "steps": [
        [
          "Input → local nodes",
          "An explicit graph distributes paired numerical inputs."
        ],
        [
          "Local balance",
          "Each relay receives a positive and a negative input of equal magnitude."
        ],
        [
          "Zero output · retained trace",
          "A zero net output does not erase the recorded input events."
        ],
        [
          "Parallel relay network",
          "This is a numerical analogy; no biological neuronal behavior is claimed."
        ]
      ]
    },
    "arSteps": [
      "رسم بياني يوزع المدخلات الرقمية المزدوجة.",
      "تستقبل كل عقدة مدخلين متساويين متعاكسين.",
      "الصافي الصفري لا يمحو أحداث المدخلات المسجلة.",
      "هذا تمثيل رقمي وليس ادعاءً لسلوك العصبونات البيولوجي."
    ],
    "variants": [
      [
        "3 relays",
        "3 عُقد"
      ],
      [
        "5 relays",
        "5 عُقد"
      ],
      [
        "7 relays",
        "7 عُقد"
      ]
    ]
  },
  {
    "key": "embryonic",
    "en": "Embryonic-inspired composition",
    "ar": "تكوين مستوحى من الجنين",
    "enSub": "Independent duplication with new identities and retained ancestry.",
    "arSub": "تضاعف مستقل بمعرّفات جديدة وسجل أصل محفوظ.",
    "kind": "expansion",
    "scope": "model",
    "sourcePath": "IndependentComposition.lean",
    "pace": 3.0,
    "count": 0,
    "assets": [],
    "illustration": {
      "steps": [
        [
          "2^0 = 1",
          "Generation 0: 1 digital bodies. Each child has its own identity and a parent record."
        ],
        [
          "2^1 = 2",
          "Generation 1: 2 digital bodies. Each child has its own identity and a parent record."
        ],
        [
          "2^2 = 4",
          "Generation 2: 4 digital bodies. Each child has its own identity and a parent record."
        ],
        [
          "2^3 = 8",
          "Generation 3: 8 digital bodies. Each child has its own identity and a parent record."
        ],
        [
          "2^4 = 16",
          "Generation 4: 16 digital bodies. Each child has its own identity and a parent record."
        ]
      ]
    },
    "arSteps": [
      "كل جيل ينتج أجسامًا رقمية مستقلة تحمل معرّفًا وسجل أصل؛ النموذج تصوري وليس تجربة جنينية.",
      "كل جيل ينتج أجسامًا رقمية مستقلة تحمل معرّفًا وسجل أصل؛ النموذج تصوري وليس تجربة جنينية.",
      "كل جيل ينتج أجسامًا رقمية مستقلة تحمل معرّفًا وسجل أصل؛ النموذج تصوري وليس تجربة جنينية.",
      "كل جيل ينتج أجسامًا رقمية مستقلة تحمل معرّفًا وسجل أصل؛ النموذج تصوري وليس تجربة جنينية.",
      "كل جيل ينتج أجسامًا رقمية مستقلة تحمل معرّفًا وسجل أصل؛ النموذج تصوري وليس تجربة جنينية."
    ]
  },
  {
    "key": "critical-bridge",
    "en": "From local centers to zeta",
    "ar": "من المراكز المحلية إلى زيتا",
    "enSub": "Separate the numerical centers from the analytic zero-equivalence relation.",
    "arSub": "تمييز المراكز الرقمية عن علاقة التكافؤ التحليلية للأصفار.",
    "kind": "expansion",
    "scope": "formal-model",
    "sourcePath": "AnalyticBridgeConditions.lean",
    "pace": 3.0,
    "count": 0,
    "assets": [],
    "illustration": {
      "steps": [
        [
          "0_B · 0_D · 0_E",
          "Numerical centers, decimal zeros and closure records are distinct roles."
        ],
        [
          "a₁ + … + aᵦ = 0",
          "A complete coefficient period cancels in the selected base."
        ],
        [
          "Dᵦ(s) = (1 − b^(1−s)) ζ(s)",
          "Within the critical strip the factor is nonzero, so the analytic zero sets agree."
        ],
        [
          "Center ≠ zero coordinate by definition",
          "The local-to-analytic localization bridge is a research target; the original Lean sources and register remain accessible."
        ]
      ]
    },
    "arSteps": [
      "المراكز العددية والأصفار العشرية والإغلاق أدوار مختلفة.",
      "تتلاشى محصلة المعاملات في الدورة الكاملة للأساس المختار.",
      "داخل الشريط الحرج العامل غير منعدم فتتكافأ مجموعتا الأصفار التحليلية.",
      "جسر التوطين بين المركز المحلي والصفر التحليلي هدف بحثي؛ المصادر وسجل Lean متاحان."
    ],
    "variants": [
      [
        "Base 2",
        "الأساس 2"
      ],
      [
        "Base 3",
        "الأساس 3"
      ],
      [
        "Base 5",
        "الأساس 5"
      ],
      [
        "Base 10",
        "الأساس 10"
      ]
    ]
  }
];
DATA.push(...EXPANSION_CHAPTERS);
