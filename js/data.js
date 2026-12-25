/* ==========================================================================
   BEM CHALLENGE — Authentic Algerian 4AM (BEM) Default Curriculum Data
   Note: All questions are original model practice questions aligned with the
   Algerian 4th-year middle school (السنة الرابعة متوسط) curriculum and are NOT
   attributed to official past exam papers.
   ========================================================================== */

(function () {
  window.BEM_DEFAULT_DATA = {
    subjects: [
      {
        id: 'math',
        name: 'الرياضيات',
        icon: '📐',
        color: '#7c5cfc',
        soft: 'rgba(124, 92, 252, 0.18)',
        coef: 4,
        desc: 'الجذور، القاسم المشترك الأكبر، الحساب الحرفي، الدوال، طالس والنسب المثلثية.',
        lessons: ['القاسم المشترك الأكبر PGCD', 'الجذور التربيعية', 'المتطابقات الشهيرة والتحليل', 'المعادلات والمتراجحات', 'نظرية طالس وفيثاغورس', 'النسب المثلثية', 'الدوال الخطية والتآلفية']
      },
      {
        id: 'science',
        name: 'العلوم الطبيعية',
        icon: '🧬',
        color: '#10b981',
        soft: 'rgba(16, 185, 129, 0.18)',
        coef: 2,
        desc: 'التغذية والهضم، التنسيق الوظيفي، الجهاز المناعي، والوراثة عند الإنسان.',
        lessons: ['الهضم والامتصاص المعوي', 'المغذيات والوسط الداخلي', 'الاتصال العصبي', 'الاستجابة المناعية', 'الاعتلالات المناعية', 'الوراثة والصبغيات']
      },
      {
        id: 'physics',
        name: 'العلوم الفيزيائية',
        icon: '⚡',
        color: '#22d3ee',
        soft: 'rgba(34, 211, 238, 0.16)',
        coef: 2,
        desc: 'الظواهر الكهربائية، المادة وتحولاتها الشاردية، الميكانيك والقوى، والظواهر الضوئية.',
        lessons: ['الشحنة الكهربائية والتكهرب', 'التيار المتناوب والأمن الكهربائي', 'الشوارد والمحاليل الشاردية', 'التفاعل بين حمض ومعدن', 'القوى وتوازن جسم صلب', 'الظواهر الضوئية والانعكاس']
      },
      {
        id: 'arabic',
        name: 'اللغة العربية',
        icon: '📚',
        color: '#f59e0b',
        soft: 'rgba(245, 158, 11, 0.18)',
        coef: 5,
        desc: 'قواعد اللغة والإعراب، الجمل المركبة، الممنوع من الصرف، البلاغة والنقد الأدبي.',
        lessons: ['عطف النسق وعطف البيان', 'البدل وأنواعه', 'التوكيد', 'الجمل ذات محل من الإعراب', 'الاستثناء والممنوع من الصرف', 'المحسنات البديعية والصور البيانية']
      },
      {
        id: 'french',
        name: 'اللغة الفرنسية',
        icon: '🇫🇷',
        color: '#6366f1',
        soft: 'rgba(99, 102, 241, 0.18)',
        coef: 3,
        desc: 'النص الحجاجي، الروابط المنطقية، أزمنة الأفعال، والكلام المباشر وغير المباشر.',
        lessons: ['Texte argumentatif', 'Rapports logiques', 'Temps verbaux et subjonctif', 'Discours direct et indirect', 'Connecteurs d\'énumération']
      },
      {
        id: 'english',
        name: 'اللغة الإنجليزية',
        icon: '🇬🇧',
        color: '#38bdf8',
        soft: 'rgba(56, 189, 248, 0.18)',
        coef: 2,
        desc: 'المعالم والشخصيات، المبني للمجهول، المضارع التام، السبب والنتيجة، والمقارنات.',
        lessons: ['Passive Voice', 'Present Perfect', 'Cause and Effect', 'Comparatives & Superlatives', 'Conditional Type 1']
      },
      {
        id: 'histgeo',
        name: 'التاريخ والجغرافيا',
        icon: '🌍',
        color: '#f43f5e',
        soft: 'rgba(244, 63, 94, 0.17)',
        coef: 3,
        desc: 'الاحتلال الفرنسي والمقاومات، الحركة الوطنية، ثورة التحرير، وجغرافية الجزائر.',
        lessons: ['الاحتلال الفرنسي والمقاومات الشعبية', 'الحركة الوطنية', 'ثورة التحرير الكبرى', 'الموقع والسطح والمناخ', 'السكان والتنمية في الجزائر']
      },
      {
        id: 'islamic',
        name: 'التربية الإسلامية',
        icon: '🕌',
        color: '#34d399',
        soft: 'rgba(52, 211, 153, 0.17)',
        coef: 2,
        desc: 'سورة النبأ، أركان الإيمان، الحج وأحكامه، الأخلاق الأسرية، والسيرة النبوية.',
        lessons: ['سورة النبأ', 'الإيمان باليوم الآخر', 'الحج وأحكامه', 'عقوق الوالدين وصلة الرحم', 'السيرة النبوية وحجة الوداع', 'القيم والأخلاق الإسلامية']
      }
    ],

    games: [
      {
        id: 'mcq',
        title: 'تحدي الاختيار الصحيح',
        icon: '🎯',
        desc: 'أسئلة بأربعة اختيارات مع تصحيح فوري وشرح مفصل لكل إجابة.',
        xpLabel: '+15 XP لكل سؤال',
        bg: 'rgba(124, 92, 252, 0.2)',
        enabled: true
      },
      {
        id: 'speed',
        title: 'سباق ضد الوقت',
        icon: '⚡',
        desc: 'أجب قبل نفاد المؤقت واجمع نقاطًا إضافية مقابل السرعة والتركيز.',
        xpLabel: 'حتى +25 XP',
        bg: 'rgba(245, 158, 11, 0.2)',
        enabled: true
      },
      {
        id: 'error',
        title: 'اكتشف الخطأ',
        icon: '🔎',
        desc: 'عبارة أو عملية تحتوي على خطأ علمي أو لغوي؛ اكتشفه واختر التصحيح الصحيح.',
        xpLabel: '+20 XP لكل خطأ',
        bg: 'rgba(244, 63, 94, 0.2)',
        enabled: true
      },
      {
        id: 'match',
        title: 'اربط الإجابة',
        icon: '🧩',
        desc: 'طابق المفاهيم بالتعريفات المناسبة عبر السحب والإفلات أو النقر السريع.',
        xpLabel: '+45 XP للجولة',
        bg: 'rgba(34, 211, 238, 0.18)',
        enabled: true
      },
      {
        id: 'memory',
        title: 'تحدي الذاكرة',
        icon: '🧠',
        desc: 'اقلب البطاقات المخفية واعثر على الأزواج المتطابقة بأقل عدد من المحاولات.',
        xpLabel: '+50 XP للجولة',
        bg: 'rgba(99, 102, 241, 0.2)',
        enabled: true
      },
      {
        id: 'exam',
        title: 'امتحان تجريبي BEM',
        icon: '📝',
        desc: 'محاكاة كاملة مع مؤقت وتصحيح آلي وعلامة من 20 ومراجعة شاملة للأخطاء.',
        xpLabel: 'حتى +120 XP',
        bg: 'rgba(16, 185, 129, 0.2)',
        enabled: true
      }
    ],

    mcq: [
      /* ─── الرياضيات (8 أسئلة) ─── */
      {
        id: 'm1', subjectId: 'math', lesson: 'القاسم المشترك الأكبر PGCD', difficulty: 'easy',
        question: 'ما هو القاسم المشترك الأكبر للعددين <span class="ltr">36</span> و <span class="ltr">24</span>؟',
        options: ['<span class="ltr">6</span>', '<span class="ltr">12</span>', '<span class="ltr">18</span>', '<span class="ltr">8</span>'],
        correct: 1,
        explanation: 'باستعمال خوارزمية إقليدس: <span class="ltr">36 = 24 × 1 + 12</span> ثم <span class="ltr">24 = 12 × 2 + 0</span>، إذن <span class="ltr">PGCD(36, 24) = 12</span>.'
      },
      {
        id: 'm2', subjectId: 'math', lesson: 'القاسم المشترك الأكبر PGCD', difficulty: 'medium',
        question: 'أحسب <span class="ltr">PGCD(48, 18)</span> باستعمال خوارزمية إقليدس:',
        options: ['<span class="ltr">4</span>', '<span class="ltr">9</span>', '<span class="ltr">6</span>', '<span class="ltr">12</span>'],
        correct: 2,
        explanation: '<span class="ltr">48 = 18 × 2 + 12</span> ثم <span class="ltr">18 = 12 × 1 + 6</span> ثم <span class="ltr">12 = 6 × 2 + 0</span>. آخر باقٍ غير معدوم هو <span class="ltr">6</span>.'
      },
      {
        id: 'm3', subjectId: 'math', lesson: 'الجذور التربيعية', difficulty: 'easy',
        question: 'ما هي القيمة المبسّطة للعبارة <span class="ltr">√50</span>؟',
        options: ['<span class="ltr">2√5</span>', '<span class="ltr">5√2</span>', '<span class="ltr">25√2</span>', '<span class="ltr">10√5</span>'],
        correct: 1,
        explanation: 'نكتب <span class="ltr">50 = 25 × 2</span>، ومنه <span class="ltr">√50 = √25 × √2 = 5√2</span>.'
      },
      {
        id: 'm4', subjectId: 'math', lesson: 'الجذور التربيعية', difficulty: 'easy',
        question: 'ناتج جمع <span class="ltr">5√3 + 2√3</span> يساوي:',
        options: ['<span class="ltr">7√6</span>', '<span class="ltr">10√3</span>', '<span class="ltr">7√3</span>', '<span class="ltr">3√3</span>'],
        correct: 2,
        explanation: 'عند جمع جذور متشابهة نجمع المعاملات فقط: <span class="ltr">(5 + 2)√3 = 7√3</span>.'
      },
      {
        id: 'm5', subjectId: 'math', lesson: 'المتطابقات الشهيرة والتحليل', difficulty: 'medium',
        question: 'تحليل العبارة <span class="ltr">x² - 25</span> هو:',
        options: ['<span class="ltr">(x - 5)²</span>', '<span class="ltr">(x + 5)²</span>', '<span class="ltr">(x - 5)(x + 5)</span>', '<span class="ltr">x(x - 25)</span>'],
        correct: 2,
        explanation: 'هذه المتطابقة الشهيرة الثالثة: <span class="ltr">a² - b² = (a - b)(a + b)</span>، وبالتعويض نجد <span class="ltr">(x - 5)(x + 5)</span>.'
      },
      {
        id: 'm6', subjectId: 'math', lesson: 'المعادلات والمتراجحات', difficulty: 'easy',
        question: 'حل المعادلة <span class="ltr">2x + 4 = 10</span> هو:',
        options: ['<span class="ltr">x = 7</span>', '<span class="ltr">x = 3</span>', '<span class="ltr">x = 6</span>', '<span class="ltr">x = 2</span>'],
        correct: 1,
        explanation: 'ننقل 4 إلى الطرف الآخر: <span class="ltr">2x = 10 - 4 = 6</span>، ثم نقسم على 2 فنحصل على <span class="ltr">x = 3</span>.'
      },
      {
        id: 'm7', subjectId: 'math', lesson: 'النسب المثلثية', difficulty: 'medium',
        question: 'في مثلث قائم، جيب تمام زاوية حادة <span class="ltr">cos(α)</span> يساوي:',
        options: ['المقابل / الوتر', 'المجاور / الوتر', 'المقابل / المجاور', 'الوتر / المجاور'],
        correct: 1,
        explanation: 'النسب المثلثية: <span class="ltr">cos</span> = المجاور/الوتر، <span class="ltr">sin</span> = المقابل/الوتر، <span class="ltr">tan</span> = المقابل/المجاور.'
      },
      {
        id: 'm8', subjectId: 'math', lesson: 'الدوال الخطية والتآلفية', difficulty: 'medium',
        question: 'لتكن الدالة التآلفية <span class="ltr">f(x) = 3x - 2</span>. ما هي صورة العدد <span class="ltr">4</span> بالدالة <span class="ltr">f</span>؟',
        options: ['<span class="ltr">14</span>', '<span class="ltr">10</span>', '<span class="ltr">9</span>', '<span class="ltr">5</span>'],
        correct: 1,
        explanation: 'نعوّض <span class="ltr">x = 4</span> في العبارة: <span class="ltr">f(4) = 3(4) - 2 = 12 - 2 = 10</span>.'
      },

      /* ─── العلوم الطبيعية (8 أسئلة) ─── */
      {
        id: 's1', subjectId: 'science', lesson: 'الهضم والامتصاص المعوي', difficulty: 'easy',
        question: 'ما هو الإنزيم المسؤول عن تفكيك النشاء إلى مالتوز في الفم؟',
        options: ['البروتياز', 'الليباز', 'الأميلاز اللعابي', 'البيبسين'],
        correct: 2,
        explanation: 'يحتوي اللعاب على إنزيم الأميلاز اللعابي الذي يحوّل النشاء (سكر معقد) إلى مالتوز (سكر ثنائي).'
      },
      {
        id: 's2', subjectId: 'science', lesson: 'الهضم والامتصاص المعوي', difficulty: 'easy',
        question: 'ما هي البنية التي يتم على مستواها امتصاص المغذيات في المعي الدقيق؟',
        options: ['السنخ الرئوي', 'الزغابة المعوية', 'الحويصل الكبدي', 'الكبيبة الكلوية'],
        correct: 1,
        explanation: 'الزغابات المعوية تبطّن جدار المعي الدقيق وتشكّل سطح تبادل كبير يسمح بامتصاص المغذيات نحو الدم واللمف.'
      },
      {
        id: 's3', subjectId: 'science', lesson: 'المغذيات والوسط الداخلي', difficulty: 'medium',
        question: 'أي من المركبات التالية ينتقل عبر الطريق اللمفاوي بعد الامتصاص المعوي؟',
        options: ['الغلوكوز', 'الأحماض الأمينية', 'الأحماض الدسمة والغليسرول', 'الأملاح المعدنية فقط'],
        correct: 2,
        explanation: 'تمر الأحماض الدسمة والغليسرول عبر الأوعية اللمفاوية، بينما يمر الغلوكوز والأحماض الأمينية عبر الطريق الدموي.'
      },
      {
        id: 's4', subjectId: 'science', lesson: 'الاتصال العصبي', difficulty: 'medium',
        question: 'في الفعل اللاإرادي (القوس الانعكاسية)، أي عضو يمثّل المركز العصبي؟',
        options: ['المخ', 'النخاع الشوكي', 'العصب الحسي', 'العضلة'],
        correct: 1,
        explanation: 'النخاع الشوكي هو المركز العصبي المسؤول عن الأفعال الانعكاسية (اللاإرادية)، فيحوّل الرسالة الحسية إلى حركية.'
      },
      {
        id: 's5', subjectId: 'science', lesson: 'الاستجابة المناعية', difficulty: 'easy',
        question: 'إلى أي خط دفاعي تنتمي عملية البلعمة والتفاعل الالتهابي؟',
        options: ['الخط الدفاعي الأول', 'الخط الدفاعي الثاني', 'الخط الدفاعي الثالث', 'المناعة المكتسبة'],
        correct: 1,
        explanation: 'الخط الدفاعي الأول هو الحواجز الطبيعية (الجلد، المخاط)، والثاني هو الاستجابة الالتهابية والبلعمة (غير نوعية).'
      },
      {
        id: 's6', subjectId: 'science', lesson: 'الاستجابة المناعية', difficulty: 'medium',
        question: 'أي نوع من الخلايا ينتج الأجسام المضادة في الاستجابة المناعية الخلطية؟',
        options: ['اللمفاويات البائية LB', 'اللمفاويات التائية LT', 'كريات الدم الحمراء', 'الصفائح الدموية'],
        correct: 0,
        explanation: 'اللمفاويات البائية (LB) تتمايز إلى خلايا بلازمية منتجة للأجسام المضادة النوعية ضد مولد الضد.'
      },
      {
        id: 's7', subjectId: 'science', lesson: 'الاعتلالات المناعية', difficulty: 'hard',
        question: 'ما هو الفيروس المسبب لفقدان المناعة المكتسب (السيدا) وما هي الخلايا التي يستهدفها؟',
        options: ['فيروس الإنفلونزا / LB', 'فيروس VIH / LT4', 'بكتيريا التيتانوس / الكريات الحمراء', 'فيروس الحصبة / الصفائح'],
        correct: 1,
        explanation: 'يستهدف فيروس VIH اللمفاويات التائية المساعدة LT4 مما يؤدي إلى انهيار الجهاز المناعي تدريجيًا.'
      },
      {
        id: 's8', subjectId: 'science', lesson: 'الوراثة والصبغيات', difficulty: 'easy',
        question: 'كم عدد الصبغيات في الخلية الجسمية الطبيعية للإنسان؟',
        options: ['<span class="ltr">23</span> صبغيًا', '<span class="ltr">46</span> صبغيًا (<span class="ltr">23</span> زوجًا)', '<span class="ltr">44</span> صبغيًا', '<span class="ltr">48</span> صبغيًا'],
        correct: 1,
        explanation: 'تحمل كل خلية جسمية عند الإنسان 46 صبغيًا مرتبة في 23 زوجًا، بينما تحمل الأمشاج 23 صبغيًا فقط.'
      },

      /* ─── العلوم الفيزيائية (8 أسئلة) ─── */
      {
        id: 'p1', subjectId: 'physics', lesson: 'الشحنة الكهربائية والتكهرب', difficulty: 'easy',
        question: 'ماذا يحدث عند دلك قضيب من الإبونيت بقطعة صوف؟',
        options: ['يفقد إلكترونات ويشحن موجبًا', 'يكتسب إلكترونات ويشحن سالبًا', 'يبقى متعادلاً كهربائيًا', 'يكتسب بروتونات'],
        correct: 1,
        explanation: 'الإبونيت يكتسب إلكترونات من الصوف فتصبح شحنته الإجمالية سالبة، بينما يفقد الصوف إلكترونات فيشحن موجبًا.'
      },
      {
        id: 'p2', subjectId: 'physics', lesson: 'التيار المتناوب والأمن الكهربائي', difficulty: 'medium',
        question: 'إذا كان تواتر التيار المتناوب <span class="ltr">f = 50 Hz</span>، فما هي قيمة دوره <span class="ltr">T</span>؟',
        options: ['<span class="ltr">0.5 s</span>', '<span class="ltr">0.02 s</span>', '<span class="ltr">2 s</span>', '<span class="ltr">50 s</span>'],
        correct: 1,
        explanation: 'العلاقة بين الدور والتواتر هي <span class="ltr">T = 1 / f = 1 / 50 = 0.02 s</span>.'
      },
      {
        id: 'p3', subjectId: 'physics', lesson: 'التيار المتناوب والأمن الكهربائي', difficulty: 'easy',
        question: 'ما هو لون السلك الأرضي في الشبكة الكهربائية المنزلية حسب المعايير المعمول بها؟',
        options: ['الأزرق', 'الأحمر أو البني', 'الأخضر والأصفر', 'الأسود'],
        correct: 2,
        explanation: 'الأخضر والأصفر هو لون سلك التأريض، والأزرق للحيادي، والأحمر/البني للطور.'
      },
      {
        id: 'p4', subjectId: 'physics', lesson: 'التيار المتناوب والأمن الكهربائي', difficulty: 'medium',
        question: 'ما العلاقة الصحيحة بين التوتر الأعظمي <span class="ltr">Umax</span> والتوتر المنتج <span class="ltr">Ueff</span>؟',
        options: ['<span class="ltr">Umax = Ueff / √2</span>', '<span class="ltr">Umax = Ueff × √2</span>', '<span class="ltr">Umax = 2 × Ueff</span>', '<span class="ltr">Umax = Ueff²</span>'],
        correct: 1,
        explanation: 'التوتر الأعظمي يساوي التوتر الفعّال (المنتج) مضروبًا في <span class="ltr">√2</span> أي <span class="ltr">Umax ≈ 1.41 × Ueff</span>.'
      },
      {
        id: 'p5', subjectId: 'physics', lesson: 'الشوارد والمحاليل الشاردية', difficulty: 'easy',
        question: 'بأي كاشف نكشف عن وجود شوارد الكلور <span class="ltr">Cl⁻</span> في محلول مائي؟',
        options: ['هيدروكسيد الصوديوم', 'نترات الفضة', 'كلور الباريوم', 'أكسيد الكالسيوم'],
        correct: 1,
        explanation: 'عند إضافة نترات الفضة <span class="ltr">AgNO₃</span> إلى محلول يحتوي على <span class="ltr">Cl⁻</span> يتشكّل راسب أبيض يسوَدّ بالضوء.'
      },
      {
        id: 'p6', subjectId: 'physics', lesson: 'التفاعل بين حمض ومعدن', difficulty: 'medium',
        question: 'ما هو الغاز المنطلق عند تفاعل حمض كلور الماء <span class="ltr">HCl</span> مع معدن الحديد <span class="ltr">Fe</span>؟',
        options: ['ثنائي الأكسجين <span class="ltr">O₂</span>', 'ثنائي الهيدروجين <span class="ltr">H₂</span>', 'ثنائي أكسيد الكربون <span class="ltr">CO₂</span>', 'غاز الكلور <span class="ltr">Cl₂</span>'],
        correct: 1,
        explanation: 'يتصاعد غاز ثنائي الهيدروجين <span class="ltr">H₂</span> الذي يحدث فرقعة عند تقريب عود ثقاب مشتعل منه.'
      },
      {
        id: 'p7', subjectId: 'physics', lesson: 'القوى وتوازن جسم صلب', difficulty: 'easy',
        question: 'إذا كانت كتلة جسم <span class="ltr">m = 2 kg</span> والجاذبية <span class="ltr">g = 10 N/kg</span>، فما هي شدة ثقله؟',
        options: ['<span class="ltr">5 N</span>', '<span class="ltr">12 N</span>', '<span class="ltr">20 N</span>', '<span class="ltr">200 N</span>'],
        correct: 2,
        explanation: 'شدة الثقل تُحسب بالعلاقة <span class="ltr">P = m × g = 2 × 10 = 20 N</span>.'
      },
      {
        id: 'p8', subjectId: 'physics', lesson: 'الظواهر الضوئية والانعكاس', difficulty: 'easy',
        question: 'حسب قانون الانعكاس، ما العلاقة بين زاوية الورود <span class="ltr">i</span> وزاوية الانعكاس <span class="ltr">r</span>؟',
        options: ['<span class="ltr">i + r = 90°</span>', '<span class="ltr">i = r</span>', '<span class="ltr">i = 2r</span>', '<span class="ltr">i > r</span>'],
        correct: 1,
        explanation: 'في الانعكاس المنتظم على مرآة مستوية، زاوية الورود تساوي زاوية الانعكاس دائمًا: <span class="ltr">i = r</span>.'
      },

      /* ─── اللغة العربية (8 أسئلة) ─── */
      {
        id: 'a1', subjectId: 'arabic', lesson: 'البدل وأنواعه', difficulty: 'easy',
        question: 'في جملة: «قرأتُ الكتابَ نصفَه»، ما نوع البدل في كلمة «نصفَه»؟',
        options: ['بدل كل من كل', 'بدل جزء من كل', 'بدل اشتمال', 'عطف بيان'],
        correct: 1,
        explanation: 'النصف جزء مادي حقيقي من الكتاب ويمكن فصله عنه، لذا فهو بدل جزء (بعض) من كل.'
      },
      {
        id: 'a2', subjectId: 'arabic', lesson: 'التوكيد', difficulty: 'easy',
        question: 'في جملة: «حضرَ التلميذُ نفسُه»، تُعرب كلمة «نفسُه»:',
        options: ['توكيدًا لفظيًا مرفوعًا', 'توكيدًا معنويًا مرفوعًا', 'بدل اشتمال مرفوعًا', 'نعتًا حقيقيًا مرفوعًا'],
        correct: 1,
        explanation: 'تُعدّ ألفاظ (نفس، عين، كل، جميع) متصلة بضمير يعود على المؤكد توكيدًا معنويًا يتبع ما قبله في الإعراب.'
      },
      {
        id: 'a3', subjectId: 'arabic', lesson: 'الاستثناء والممنوع من الصرف', difficulty: 'medium',
        question: 'لماذا مُنعت كلمة «مساجد» من الصرف في جملة: «صليتُ في مساجدَ كثيرةٍ»؟',
        options: ['لأنها علم أعجمي', 'لأنها على صيغة منتهى الجموع', 'لأنها صفة على وزن أفعل', 'لأنها مختومة بألف التأنيث'],
        correct: 1,
        explanation: 'كلمة «مساجد» على وزن (مفاعل)، وهو من صيغ منتهى الجموع الممنوعة من الصرف فتُجر بالفتحة نيابة عن الكسرة.'
      },
      {
        id: 'a4', subjectId: 'arabic', lesson: 'الجمل ذات محل من الإعراب', difficulty: 'medium',
        question: 'ما محل الجملة الفعلية بين قوسين في: «رأيتُ التلميذَ (يراجعُ) دروسَه»؟',
        options: ['في محل رفع نعت', 'في محل نصب حال', 'في محل نصب مفعول به', 'لا محل لها من الإعراب'],
        correct: 1,
        explanation: 'القاعدة تقول: الجمل بعد المعارف أحوال وبعد النكرات صفات؛ «التلميذَ» معرفة، إذن الجملة في محل نصب حال.'
      },
      {
        id: 'a5', subjectId: 'arabic', lesson: 'عطف النسق وعطف البيان', difficulty: 'medium',
        question: 'أيّ حرف من حروف العطف التالية يفيد الترتيب والتعقيب (السرعة)؟',
        options: ['الواو (و)', 'الفاء (ف)', 'ثُمّ', 'أو'],
        correct: 1,
        explanation: 'الفاء تفيد الترتيب مع التعقيب (دون مهلة زمنية)، أما «ثُمّ» فتفيد الترتيب مع التراخي.'
      },
      {
        id: 'a6', subjectId: 'arabic', lesson: 'المحسنات البديعية والصور البيانية', difficulty: 'easy',
        question: 'ما نوع المحسن البديعي بين كلمتي «العلم» و«الجهل»؟',
        options: ['جناس تام', 'طباق إيجاب', 'طباق سلب', 'سجع'],
        correct: 1,
        explanation: 'اجتماع كلمتين متضادتين في المعنى دون أداة نفي يُسمى طباق إيجاب.'
      },
      {
        id: 'a7', subjectId: 'arabic', lesson: 'المحسنات البديعية والصور البيانية', difficulty: 'medium',
        question: 'في عبارة: «ابتسمَ الصباحُ»، ما نوع الصورة البيانية؟',
        options: ['تشبيه بليغ', 'استعارة مكنية', 'استعارة تصريحية', 'كناية'],
        correct: 1,
        explanation: 'شُبّه الصباح بإنسان يبتسم، فذُكر المشبه (الصباح) وحُذف المشبه به (الإنسان) مع ترك قرينة (ابتسم).'
      },
      {
        id: 'a8', subjectId: 'arabic', lesson: 'الجمل ذات محل من الإعراب', difficulty: 'hard',
        question: 'في جملة: «شاهدتُ فيلمًا (أحداثُه مثيرةٌ)»، ما محل الجملة الاسمية؟',
        options: ['في محل نصب حال', 'في محل نصب نعت', 'في محل رفع خبر', 'في محل جر مضاف إليه'],
        correct: 1,
        explanation: 'كلمة «فيلمًا» نكرة منصوبة، والجملة الاسمية بعدها تصفها وتطابقها، فهي في محل نصب نعت.'
      },

      /* ─── اللغة الفرنسية (8 أسئلة) ─── */
      {
        id: 'f1', subjectId: 'french', lesson: 'Texte argumentatif', difficulty: 'easy',
        question: 'Dans un texte argumentatif, comment appelle-t-on le point de vue défendu par l\'auteur ?',
        options: ['L\'exemple', 'La thèse', 'La conclusion', 'Le connecteur'],
        correct: 1,
        explanation: 'La thèse est l\'opinion ou le point de vue que l\'auteur défend à l\'aide d\'arguments.'
      },
      {
        id: 'f2', subjectId: 'french', lesson: 'Rapports logiques', difficulty: 'easy',
        question: 'Quel rapport logique exprime la phrase : <span class="ltr">« Il révise bien afin qu\'il réussisse. »</span> ?',
        options: ['La cause', 'Le but', 'La conséquence', 'L\'opposition'],
        correct: 1,
        explanation: '« Afin que + subjonctif » exprime un rapport de but (الهدف / الغاية).'
      },
      {
        id: 'f3', subjectId: 'french', lesson: 'Rapports logiques', difficulty: 'medium',
        question: 'Dans <span class="ltr">« Il est absent parce qu\'il est malade. »</span>, quelle est la subordonnée ?',
        options: ['Subordonnée de conséquence', 'Subordonnée de cause', 'Subordonnée de condition', 'Subordonnée de temps'],
        correct: 1,
        explanation: 'La locution « parce que » introduit une proposition subordonnée circonstancielle de cause.'
      },
      {
        id: 'f4', subjectId: 'french', lesson: 'Temps verbaux et subjonctif', difficulty: 'medium',
        question: 'Complétez : <span class="ltr">« Il faut que tu ... tes leçons chaque jour. »</span>',
        options: ['révises (indicatif)', 'révises (subjonctif présent)', 'révisais', 'réviseras'],
        correct: 1,
        explanation: 'Après l\'expression d\'obligation « il faut que », on emploie toujours le subjonctif présent.'
      },
      {
        id: 'f5', subjectId: 'french', lesson: 'Discours direct et indirect', difficulty: 'medium',
        question: 'Transformez au discours indirect : <span class="ltr">Il dit : « Je suis prêt. »</span>',
        options: ['Il dit qu\'il était prêt.', 'Il dit qu\'il est prêt.', 'Il a dit qu\'il sera prêt.', 'Il demande s\'il est prêt.'],
        correct: 1,
        explanation: 'Quand le verbe introducteur est au présent (« dit »), le temps du verbe ne change pas au discours indirect.'
      },
      {
        id: 'f6', subjectId: 'french', lesson: 'Connecteurs d\'énumération', difficulty: 'easy',
        question: 'Quel connecteur sert à introduire le dernier argument d\'une énumération ?',
        options: ['D\'abord', 'Ensuite', 'Enfin', 'De plus'],
        correct: 2,
        explanation: 'On organise les arguments avec : D\'abord (أولاً)، Ensuite / De plus (ثم / إضافة إلى ذلك)، Enfin (أخيرًا).'
      },
      {
        id: 'f7', subjectId: 'french', lesson: 'Rapports logiques', difficulty: 'hard',
        question: 'Laquelle de ces conjonctions exprime la conséquence ?',
        options: ['Car', 'Puisque', 'Donc', 'Bien que'],
        correct: 2,
        explanation: '« Donc » et « par conséquent » expriment la conséquence, tandis que « car » et « puisque » expriment la cause.'
      },
      {
        id: 'f8', subjectId: 'french', lesson: 'Texte argumentatif', difficulty: 'easy',
        question: 'Quel verbe est un verbe d\'opinion utilisé pour exprimer une thèse ?',
        options: ['Courir', 'Penser', 'Manger', 'Dormir'],
        correct: 1,
        explanation: 'Les verbes d\'opinion courants sont : penser, croire, estimer, affirmer, trouver.'
      },

      /* ─── اللغة الإنجليزية (8 أسئلة) ─── */
      {
        id: 'e1', subjectId: 'english', lesson: 'Passive Voice', difficulty: 'medium',
        question: 'Choose the correct passive form: <span class="ltr">"Tassili n\'Ajjer ... by thousands of tourists."</span>',
        options: ['is visited', 'visited', 'are visited', 'visiting'],
        correct: 0,
        explanation: 'المبني للمجهول في المضارع البسيط يتكون من <span class="ltr">is/are + past participle</span>، والفاعل مفرد لذا نختار <span class="ltr">is visited</span>.'
      },
      {
        id: 'e2', subjectId: 'english', lesson: 'Present Perfect', difficulty: 'easy',
        question: 'Complete: <span class="ltr">"I have ... in Algeria since 2012."</span>',
        options: ['live', 'living', 'lived', 'lives'],
        correct: 2,
        explanation: 'المضارع التام يتكوّن من <span class="ltr">have/has + past participle</span>، والتصريف الثالث للفعل <span class="ltr">live</span> هو <span class="ltr">lived</span>.'
      },
      {
        id: 'e3', subjectId: 'english', lesson: 'Cause and Effect', difficulty: 'easy',
        question: 'Complete: <span class="ltr">"She succeeded ... she worked very hard."</span>',
        options: ['because', 'so', 'therefore', 'but'],
        correct: 0,
        explanation: 'نستعمل <span class="ltr">because</span> قبل السبب (<span class="ltr">she worked very hard</span>)، بينما <span class="ltr">so</span> تأتي قبل النتيجة.'
      },
      {
        id: 'e4', subjectId: 'english', lesson: 'Comparatives & Superlatives', difficulty: 'easy',
        question: 'Choose the correct superlative: <span class="ltr">"Tahat is the ... mountain in Algeria."</span>',
        options: ['high', 'higher', 'highest', 'most high'],
        correct: 2,
        explanation: 'الصفة القصيرة <span class="ltr">high</span> تأخذ <span class="ltr">-est</span> في صيغة التفضيل: <span class="ltr">the highest</span>.'
      },
      {
        id: 'e5', subjectId: 'english', lesson: 'Conditional Type 1', difficulty: 'medium',
        question: 'Complete: <span class="ltr">"If you study hard, you ... pass the BEM."</span>',
        options: ['will', 'would', 'passed', 'had'],
        correct: 0,
        explanation: 'في الجملة الشرطية من النوع الأول: <span class="ltr">If + present simple, will + base verb</span>.'
      },
      {
        id: 'e6', subjectId: 'english', lesson: 'Passive Voice', difficulty: 'medium',
        question: 'Which sentence is in the past passive voice?',
        options: ['They built the monument.', 'The monument was built in 1982.', 'They build the monument.', 'The monument is building.'],
        correct: 1,
        explanation: 'صيغة المبني للمجهول في الماضي البسيط هي <span class="ltr">was/were + past participle</span>.'
      },
      {
        id: 'e7', subjectId: 'english', lesson: 'Comparatives & Superlatives', difficulty: 'medium',
        question: 'Choose the right connector of similarity: <span class="ltr">"Algiers is ... beautiful as Constantine."</span>',
        options: ['more', 'as', 'than', 'most'],
        correct: 1,
        explanation: 'للمساواة والمقارنة بالتشابه نستعمل البنية: <span class="ltr">as + adjective + as</span>.'
      },
      {
        id: 'e8', subjectId: 'english', lesson: 'Present Perfect', difficulty: 'hard',
        question: 'Choose the right word: <span class="ltr">"Have you ... visited Oran?"</span>',
        options: ['since', 'for', 'ever', 'ago'],
        correct: 2,
        explanation: 'تُستعمل كلمة <span class="ltr">ever</span> في السؤال مع زمن <span class="ltr">Present Perfect</span> للاستفسار عن تجربة سابقة.'
      },

      /* ─── التاريخ والجغرافيا (8 أسئلة) ─── */
      {
        id: 'h1', subjectId: 'histgeo', lesson: 'الاحتلال الفرنسي والمقاومات الشعبية', difficulty: 'easy',
        question: 'في أي تاريخ نزل الجيش الفرنسي في ميناء سيدي فرج؟',
        options: ['<span class="ltr">5</span> جويلية <span class="ltr">1830</span>', '<span class="ltr">14</span> جوان <span class="ltr">1830</span>', '<span class="ltr">19</span> مارس <span class="ltr">1962</span>', '<span class="ltr">30</span> ماي <span class="ltr">1837</span>'],
        correct: 1,
        explanation: 'بدأ الإنزال الفرنسي في سيدي فرج يوم 14 جوان 1830، وتم توقيع معاهدة الاستسلام يوم 5 جويلية 1830.'
      },
      {
        id: 'h2', subjectId: 'histgeo', lesson: 'الاحتلال الفرنسي والمقاومات الشعبية', difficulty: 'medium',
        question: 'من قاد المقاومة الشعبية المنظمة في غرب الجزائر بين 1832 و1847؟',
        options: ['أحمد باي', 'الأمير عبد القادر', 'الشيخ المقراني', 'لالا فاطمة نسومر'],
        correct: 1,
        explanation: 'قاد الأمير عبد القادر المقاومة في الغرب والوسط وأسّس نواة الدولة الجزائرية الحديثة.'
      },
      {
        id: 'h3', subjectId: 'histgeo', lesson: 'ثورة التحرير الكبرى', difficulty: 'easy',
        question: 'في أي تاريخ اندلعت ثورة التحرير الجزائرية الكبرى؟',
        options: ['<span class="ltr">8</span> ماي <span class="ltr">1945</span>', '<span class="ltr">1</span> نوفمبر <span class="ltr">1954</span>', '<span class="ltr">20</span> أوت <span class="ltr">1955</span>', '<span class="ltr">20</span> أوت <span class="ltr">1956</span>'],
        correct: 1,
        explanation: 'اندلعت الثورة التحريرية المباركة ليلة الفاتح من نوفمبر 1954 ببيان تاريخي أعلن هدف الاستقلال.'
      },
      {
        id: 'h4', subjectId: 'histgeo', lesson: 'ثورة التحرير الكبرى', difficulty: 'medium',
        question: 'متى انعقد مؤتمر الصومام الذي نظّم الثورة التحريرية؟',
        options: ['<span class="ltr">20</span> أوت <span class="ltr">1955</span>', '<span class="ltr">20</span> أوت <span class="ltr">1956</span>', '<span class="ltr">18</span> مارس <span class="ltr">1962</span>', '<span class="ltr">5</span> جويلية <span class="ltr">1962</span>'],
        correct: 1,
        explanation: 'انعقد مؤتمر الصومام يوم 20 أوت 1956 وأقرّ هياكل تنظيمية للثورة (المجلس الوطني للثورة ولجنة التنسيق والتنفيذ)، بينما كانت هجومات الشمال القسنطيني يوم 20 أوت 1955.'
      },
      {
        id: 'h5', subjectId: 'histgeo', lesson: 'ثورة التحرير الكبرى', difficulty: 'easy',
        question: 'متى تم توقيع اتفاقيات إيفيان؟',
        options: ['<span class="ltr">18</span> مارس <span class="ltr">1962</span>', '<span class="ltr">1</span> نوفمبر <span class="ltr">1954</span>', '<span class="ltr">5</span> جويلية <span class="ltr">1962</span>', '<span class="ltr">19</span> سبتمبر <span class="ltr">1958</span>'],
        correct: 0,
        explanation: 'وُقّعت اتفاقيات إيفيان يوم 18 مارس 1962 ودخل وقف إطلاق النار حيز التنفيذ يوم 19 مارس 1962.'
      },
      {
        id: 'h6', subjectId: 'histgeo', lesson: 'الموقع والسطح والمناخ', difficulty: 'easy',
        question: 'ما هي أعلى قمة جبلية في الجزائر؟',
        options: ['قمة لالا خديجة', 'قمة تاهات (الهقار)', 'قمة الشريعة', 'قمة شيليا'],
        correct: 1,
        explanation: 'قمة تاهات أتاقور في جبال الهقار هي الأعلى في الجزائر ويبلغ ارتفاعها نحو 2918 م (قرابة 3000 م).'
      },
      {
        id: 'h7', subjectId: 'histgeo', lesson: 'الموقع والسطح والمناخ', difficulty: 'medium',
        question: 'أي مناخ يسود المنطقة الساحلية الشمالية للجزائر؟',
        options: ['المناخ الصحراوي', 'المناخ القاري', 'مناخ البحر الأبيض المتوسط', 'المناخ الاستوائي'],
        correct: 2,
        explanation: 'يسود الشريط الساحلي مناخ البحر الأبيض المتوسط الذي يتميز بشتاء دافئ ممطر وصيف حار جاف.'
      },
      {
        id: 'h8', subjectId: 'histgeo', lesson: 'السكان والتنمية في الجزائر', difficulty: 'easy',
        question: 'ما هو العامل الرئيسي الذي يفسّر تمركز معظم سكان الجزائر في الشمال؟',
        options: ['كثرة الكثبان الرملية', 'اعتدال المناخ ووفرة الموارد وفرص العمل', 'قلة الأراضي الزراعية', 'ارتفاع درجات الحرارة صيفًا'],
        correct: 1,
        explanation: 'يرتبط التوزيع السكاني بعوامل طبيعية (اعتدال المناخ، سهول خصبة، أمطار) واقتصادية واجتماعية (موانئ، صناعة، مرافق).'
      },

      /* ─── التربية الإسلامية (8 أسئلة) ─── */
      {
        id: 'i1', subjectId: 'islamic', lesson: 'سورة النبأ', difficulty: 'easy',
        question: 'ما معنى «النبأ العظيم» في مستهل سورة النبأ؟',
        options: ['هجرة الرسول ﷺ', 'خبر البعث والحساب يوم القيامة', 'بناء الكعبة', 'نزول المطر'],
        correct: 1,
        explanation: 'النبأ العظيم هو خبر البعث بعد الموت واليوم الآخر الذي كان المشركون يختلفون فيه.'
      },
      {
        id: 'i2', subjectId: 'islamic', lesson: 'الإيمان باليوم الآخر', difficulty: 'easy',
        question: 'ما هو ترتيب ركن الإيمان باليوم الآخر بين أركان الإيمان الستة؟',
        options: ['الركن الثالث', 'الركن الرابع', 'الركن الخامس', 'الركن السادس'],
        correct: 2,
        explanation: 'أركان الإيمان: الله، ملائكته، كتبه، رسله، اليوم الآخر (الخامس)، والقدر خيره وشره.'
      },
      {
        id: 'i3', subjectId: 'islamic', lesson: 'الحج وأحكامه', difficulty: 'medium',
        question: 'أيّ مما يلي يُعدّ الركن الأعظم من أركان الحج؟',
        options: ['طواف الوداع', 'الوقوف بعرفة', 'شرب ماء زمزم', 'المبيت في جدة'],
        correct: 1,
        explanation: 'قال النبي ﷺ: «الحج عرفة»، لذا يُعدّ الوقوف بعرفة الركن الأعظم الذي لا يصح الحج بدونه.'
      },
      {
        id: 'i4', subjectId: 'islamic', lesson: 'عقوق الوالدين وصلة الرحم', difficulty: 'easy',
        question: 'ما حكم برّ الوالدين في الإسلام؟',
        options: ['سنة مستحبة', 'واجب (فرض)', 'مباح', 'مستحب في العيدين فقط'],
        correct: 1,
        explanation: 'برّ الوالدين فرض عظيم قرنه الله تعالى بتوحيده في القرآن الكريم.'
      },
      {
        id: 'i5', subjectId: 'islamic', lesson: 'عقوق الوالدين وصلة الرحم', difficulty: 'easy',
        question: 'ما هي ثمرة صلة الرحم كما ورد في النصوص الشرعية؟',
        options: ['نقصان الرزق', 'البركة في الرزق وطول الأجل', 'القطيعة بين الأقارب', 'الابتعاد عن المجتمع'],
        correct: 1,
        explanation: 'حثّ الإسلام على صلة الرحم لأنها سبب في نشر المحبة والبركة في الرزق والعمر.'
      },
      {
        id: 'i6', subjectId: 'islamic', lesson: 'السيرة النبوية وحجة الوداع', difficulty: 'medium',
        question: 'في أي سنة هجرية أدّى الرسول ﷺ حجة الوداع؟',
        options: ['السنة <span class="ltr">6</span> هـ', 'السنة <span class="ltr">8</span> هـ', 'السنة <span class="ltr">10</span> هـ', 'السنة <span class="ltr">11</span> هـ'],
        correct: 2,
        explanation: 'أدّى النبي ﷺ حجة الوداع في السنة العاشرة للهجرة وألقى فيها خطبته الجامعة.'
      },
      {
        id: 'i7', subjectId: 'islamic', lesson: 'القيم والأخلاق الإسلامية', difficulty: 'easy',
        question: 'ما هو أثر حسن الخلق والصدق على الفرد والمجتمع؟',
        options: ['انتشار النزاعات', 'تعزيز الثقة والتماسك الاجتماعي', 'فقدان الاحترام', 'ضعف التعاون'],
        correct: 1,
        explanation: 'الصدق والأمانة وحسن الخلق تبني مجتمعًا متماسكًا تسوده الثقة والطمأنينة.'
      },
      {
        id: 'i8', subjectId: 'islamic', lesson: 'الحج وأحكامه', difficulty: 'medium',
        question: 'كم شوطًا يتكوّن منها الطواف حول الكعبة المشرفة؟',
        options: ['<span class="ltr">5</span> أشواط', '<span class="ltr">7</span> أشواط', '<span class="ltr">9</span> أشواط', '<span class="ltr">10</span> أشواط'],
        correct: 1,
        explanation: 'يتكوّن الطواف حول الكعبة من 7 أشواط تبدأ وتنتهي بالحجر الأسود.'
      }
    ],

    spotErrors: [
      /* ─── الرياضيات ─── */
      {
        id: 'er1', subjectId: 'math', lesson: 'المتطابقات الشهيرة والتحليل', difficulty: 'easy',
        statement: 'نشر العبارة <span class="ltr">(x + 3)²</span> يساوي: <span class="ltr">x² + 9</span>',
        question: 'أين الخطأ وما هو التصحيح الصحيح؟',
        options: ['نسيان الحد الأوسط؛ الصحيح <span class="ltr">x² + 6x + 9</span>', 'يجب أن تكون <span class="ltr">x² - 9</span>', 'الأس خاطئ؛ الصحيح <span class="ltr">2x + 6</span>', 'العبارة صحيحة تمامًا'],
        correct: 0,
        explanation: 'في المتطابقة الشهيرة الأولى <span class="ltr">(a + b)² = a² + 2ab + b²</span>، الحد الأوسط هو <span class="ltr">2×x×3 = 6x</span>.'
      },
      {
        id: 'er2', subjectId: 'math', lesson: 'الجذور التربيعية', difficulty: 'medium',
        statement: 'قام تلميذ بحساب <span class="ltr">√16 + √9</span> فكتب النتيجة: <span class="ltr">√25 = 5</span>',
        question: 'اكتشف الخطأ واختر التصحيح:',
        options: ['الجذر لا يتوزع على الجمع؛ الصحيح <span class="ltr">4 + 3 = 7</span>', 'الصحيح هو <span class="ltr">√144 = 12</span>', 'الصحيح هو <span class="ltr">√25 = 25</span>', 'العملية صحيحة'],
        correct: 0,
        explanation: 'لا يجوز جمع الأعداد تحت جذر واحد! نحسب كل جذر وحده: <span class="ltr">√16 = 4</span> و <span class="ltr">√9 = 3</span>، والمجموع <span class="ltr">7</span>.'
      },
      {
        id: 'er3', subjectId: 'math', lesson: 'المعادلات والمتراجحات', difficulty: 'medium',
        statement: 'عند حل المتراجحة <span class="ltr">-2x < 6</span> كتب تلميذ: <span class="ltr">x < -3</span>',
        question: 'ما هو الخطأ في الخطوة الأخيرة؟',
        options: ['يجب تغيير اتجاه المتراجحة عند القسمة على عدد سالب؛ الصحيح <span class="ltr">x > -3</span>', 'يجب القسمة على 2 فقط: <span class="ltr">x < 3</span>', 'الناتج الصحيح <span class="ltr">x = -3</span>', 'لا يوجد خطأ'],
        correct: 0,
        explanation: 'عند قسمة أو ضرب طرفي متراجحة في عدد سالب (<span class="ltr">-2</span>) نُغيّر اتجاه المتباينة من <span class="ltr">&lt;</span> إلى <span class="ltr">&gt;</span>.'
      },
      /* ─── العلوم الطبيعية ─── */
      {
        id: 'er4', subjectId: 'science', lesson: 'الهضم والامتصاص المعوي', difficulty: 'easy',
        statement: '«يتحوّل البروتين إلى غلوكوز بفضل إنزيم الأميلاز اللعابي في الفم.»',
        question: 'ما هو التصحيح العلمي الصحيح؟',
        options: ['الأميلاز يفكّك النشاء إلى مالتوز في الفم (وليس البروتين)', 'الأميلاز يفكّك الدسم إلى غلوكوز', 'الغلوكوز يُفكّك في الفم إلى بروتين', 'العبارة صحيحة'],
        correct: 0,
        explanation: 'الإنزيمات نوعية: الأميلاز خاص بالنشاء فقط، أما البروتين فيُفكّك بالبروتياز إلى أحماض أمينية.'
      },
      {
        id: 'er5', subjectId: 'science', lesson: 'الاستجابة المناعية', difficulty: 'medium',
        statement: '«الجلد والأغشية المخاطية يمثّلان الخط الدفاعي الثالث للعضوية.»',
        question: 'اكتشف الخطأ:',
        options: ['يمثّلان الخط الدفاعي الأول (حواجز طبيعية)', 'يمثّلان الخط الدفاعي الثاني فقط', 'ليسا من الجهاز المناعي', 'العبارة صحيحة'],
        correct: 0,
        explanation: 'الجلد والمخاط والدموع حواجز طبيعية تشكّل الخط الدفاعي الأول، أما الثالث فهو المناعة النوعية (LB وLT).'
      },
      /* ─── العلوم الفيزيائية ─── */
      {
        id: 'er6', subjectId: 'physics', lesson: 'التيار المتناوب والأمن الكهربائي', difficulty: 'easy',
        statement: '«تُركَّب المنصهرة (الفيزيبل) دائمًا على سلك الحيادي لحماية الأجهزة.»',
        question: 'ما هو التصحيح؟',
        options: ['تُركَّب المنصهرة والقاطعة على سلك الطور', 'تُركَّب على السلك الأرضي', 'لا حاجة للمنصهرة في الدارة', 'العبارة صحيحة'],
        correct: 0,
        explanation: 'يجب ربط المنصهرة والقاطعة على سلك الطور (Phase) لقطع التيار عند حدوث دارة قصيرة أو زيادة شدة.'
      },
      {
        id: 'er7', subjectId: 'physics', lesson: 'الشوارد والمحاليل الشاردية', difficulty: 'medium',
        statement: '«المحلول الذي قيمة <span class="ltr">pH = 3</span> يُعدّ محلولاً قاعديًا.»',
        question: 'صحّح الخطأ:',
        options: ['بل محلول حمضي لأن <span class="ltr">pH &lt; 7</span>', 'بل محلول متعادل', 'القيمة <span class="ltr">pH = 3</span> غير ممكنة', 'العبارة صحيحة'],
        correct: 0,
        explanation: 'إذا كان <span class="ltr">pH &lt; 7</span> فالمحلول حمضي، وإذا كان <span class="ltr">pH = 7</span> فمتعادل، وإذا كان <span class="ltr">pH &gt; 7</span> فقاعدي.'
      },
      /* ─── اللغة العربية ─── */
      {
        id: 'er8', subjectId: 'arabic', lesson: 'الاستثناء والممنوع من الصرف', difficulty: 'medium',
        statement: '«مررتُ بمساجدِ المدينةِ الكبيرةِ» — خطأ في علامة الجر لو كانت نكرة: «مررتُ بمساجدٍ».',
        question: 'ما الصواب عند تجريد كلمة «مساجد» من «أل» والإضافة؟',
        options: ['«مررتُ بمساجدَ» (بالفتحة نيابة عن الكسرة)', '«مررتُ بمساجدُ» (بالضمة)', '«مررتُ بمساجدٌ» (بالتنوين)', 'الصواب «بمساجدٍ» بالتنوين'],
        correct: 0,
        explanation: 'الممنوع من الصرف لا يُنوّن ويُجر بالفتحة نيابة عن الكسرة إذا لم يُعرّف بـ «أل» ولم يُضف.'
      },
      {
        id: 'er9', subjectId: 'arabic', lesson: 'الجمل ذات محل من الإعراب', difficulty: 'easy',
        statement: '«جاء تلميذٌ يبتسمُ» — جملة «يبتسمُ» في محل نصب حال.',
        question: 'اكتشف الخطأ النحوي:',
        options: ['كلمة «تلميذٌ» نكرة، إذن الجملة في محل رفع نعت', 'جملة «يبتسمُ» في محل جر مضاف إليه', 'لا محل لها من الإعراب', 'الإعراب المذكور صحيح'],
        correct: 0,
        explanation: 'القاعدة الذهبية: الجمل بعد النكرات نُعوت (صفات)، وبعد المعارف أحوال.'
      },
      /* ─── اللغة الفرنسية ─── */
      {
        id: 'er10', subjectId: 'french', lesson: 'Temps verbaux et subjonctif', difficulty: 'medium',
        question: 'Trouvez la correction pour : <span class="ltr">« Il faut que nous allons à l\'école. »</span>',
        statement: '<span class="ltr">« Il faut que nous <strong>allons</strong> à l\'école. »</span>',
        options: ['Remplacer « allons » par « allions » (subjonctif)', 'Remplacer « allons » par « irons »', 'Remplacer « allons » par « allions-nous »', 'Aucune erreur'],
        correct: 0,
        explanation: 'Après « il faut que », le verbe « aller » se conjugue au subjonctif présent : que nous allions.'
      },
      /* ─── اللغة الإنجليزية ─── */
      {
        id: 'er11', subjectId: 'english', lesson: 'Comparatives & Superlatives', difficulty: 'easy',
        statement: '<span class="ltr">"Ahmed is more taller than Karim."</span>',
        question: 'Fix the grammatical mistake:',
        options: ['Remove "more" → "Ahmed is taller than Karim."', 'Change "taller" to "tallest"', 'Change "than" to "then"', 'No mistake'],
        correct: 0,
        explanation: 'لا نجمع بين <span class="ltr">more</span> واللاحقة <span class="ltr">-er</span> مع الصفات القصيرة؛ الصواب <span class="ltr">taller than</span>.'
      },
      /* ─── التاريخ والجغرافيا ─── */
      {
        id: 'er12', subjectId: 'histgeo', lesson: 'ثورة التحرير الكبرى', difficulty: 'medium',
        statement: '«انعقد مؤتمر الصومام يوم 20 أوت 1955 في منطقة القبائل.»',
        question: 'ما هو الخطأ التاريخي؟',
        options: ['مؤتمر الصومام انعقد في 20 أوت 1956 (و1955 تاريخ هجومات الشمال القسنطيني)', 'انعقد في 1 نوفمبر 1954', 'انعقد في 18 مارس 1962', 'المعلومة صحيحة'],
        correct: 0,
        explanation: 'يجب التمييز بين التاريخين: 20 أوت 1955 (هجومات الشمال القسنطيني) و20 أوت 1956 (مؤتمر الصومام).'
      },
      /* ─── التربية الإسلامية ─── */
      {
        id: 'er13', subjectId: 'islamic', lesson: 'الحج وأحكامه', difficulty: 'easy',
        statement: '«السعي بين الصفا والمروة يتكوّن من 5 أشواط في الحج والعمرة.»',
        question: 'صحّح المعلومة الشرعية:',
        options: ['يتكوّن السعي من 7 أشواط تبدأ بالصفا وتنتهي بالمروة', 'يتكوّن من 3 أشواط فقط', 'يتكوّن من 10 أشواط', 'المعلومة صحيحة'],
        correct: 0,
        explanation: 'السعي بين الصفا والمروة 7 أشواط، يبدأ الحاج بالصفا ويختم بالمروة.'
      }
    ],

    pairs: [
      /* ─── الرياضيات ─── */
      { id: 'pr1', subjectId: 'math', lesson: 'القاسم المشترك الأكبر PGCD', term: '<span class="ltr">PGCD(a, b) = 1</span>', def: 'العددان أوليان فيما بينهما' },
      { id: 'pr2', subjectId: 'math', lesson: 'المتطابقات الشهيرة والتحليل', term: '<span class="ltr">a² - b²</span>', def: '<span class="ltr">(a - b)(a + b)</span>' },
      { id: 'pr3', subjectId: 'math', lesson: 'النسب المثلثية', term: '<span class="ltr">sin(α)</span>', def: 'المقابل ÷ الوتر' },
      { id: 'pr4', subjectId: 'math', lesson: 'النسب المثلثية', term: '<span class="ltr">cos(α)</span>', def: 'المجاور ÷ الوتر' },
      { id: 'pr5', subjectId: 'math', lesson: 'النسب المثلثية', term: '<span class="ltr">tan(α)</span>', def: 'المقابل ÷ المجاور' },
      { id: 'pr6', subjectId: 'math', lesson: 'الدوال الخطية والتآلفية', term: '<span class="ltr">f(x) = ax</span>', def: 'دالة خطية (تمثيلها يمر بالمبدأ)' },

      /* ─── العلوم الطبيعية ─── */
      { id: 'pr7', subjectId: 'science', lesson: 'الهضم والامتصاص المعوي', term: 'الأميلاز اللعابي', def: 'يحوّل النشاء إلى مالتوز' },
      { id: 'pr8', subjectId: 'science', lesson: 'الهضم والامتصاص المعوي', term: 'الليباز', def: 'يفكّك الدسم إلى أحماض دسمة وغليسرول' },
      { id: 'pr9', subjectId: 'science', lesson: 'الاستجابة المناعية', term: 'اللمفاويات LB', def: 'تنتج الأجسام المضادة' },
      { id: 'pr10', subjectId: 'science', lesson: 'الاستجابة المناعية', term: 'البلعميات', def: 'ابتلاع وتدمير الميكروبات' },
      { id: 'pr11', subjectId: 'science', lesson: 'الهضم والامتصاص المعوي', term: 'الزغابة المعوية', def: 'مقر امتصاص المغذيات' },
      { id: 'pr12', subjectId: 'science', lesson: 'الوراثة والصبغيات', term: 'الخلية الجسمية', def: 'تحمل 46 صبغيًا (23 زوجًا)' },

      /* ─── العلوم الفيزيائية ─── */
      { id: 'pr13', subjectId: 'physics', lesson: 'التيار المتناوب والأمن الكهربائي', term: 'راسم الاهتزاز المهبطي', def: 'يعاين تغيرات التوتر الكهربائي' },
      { id: 'pr14', subjectId: 'physics', lesson: 'التيار المتناوب والأمن الكهربائي', term: 'التواتر <span class="ltr">f</span>', def: 'مقلوب الدور (<span class="ltr">1 / T</span>) بوحدة الهرتز' },
      { id: 'pr15', subjectId: 'physics', lesson: 'الشوارد والمحاليل الشاردية', term: 'نترات الفضة', def: 'تكشف عن شوارد الكلور <span class="ltr">Cl⁻</span>' },
      { id: 'pr16', subjectId: 'physics', lesson: 'التفاعل بين حمض ومعدن', term: 'غاز <span class="ltr">H₂</span>', def: 'يُكشف عنه بحدوث فرقعة' },
      { id: 'pr17', subjectId: 'physics', lesson: 'القوى وتوازن جسم صلب', term: 'النيوتن <span class="ltr">N</span>', def: 'وحدة قياس شدة القوة والثقل' },
      { id: 'pr18', subjectId: 'physics', lesson: 'التيار المتناوب والأمن الكهربائي', term: 'الأخضر والأصفر', def: 'لون سلك التأريض الواقي' },

      /* ─── اللغة العربية ─── */
      { id: 'pr19', subjectId: 'arabic', lesson: 'الجمل ذات محل من الإعراب', term: 'الجملة بعد النكرة', def: 'في محل نعت (صفة)' },
      { id: 'pr20', subjectId: 'arabic', lesson: 'الجمل ذات محل من الإعراب', term: 'الجملة بعد المعرفة', def: 'في محل حال' },
      { id: 'pr21', subjectId: 'arabic', lesson: 'عطف النسق وعطف البيان', term: 'حرف الفاء (ف)', def: 'يفيد الترتيب والتعقيب' },
      { id: 'pr22', subjectId: 'arabic', lesson: 'عطف النسق وعطف البيان', term: 'حرف ثُمّ', def: 'يفيد الترتيب والتراخي' },
      { id: 'pr23', subjectId: 'arabic', lesson: 'المحسنات البديعية والصور البيانية', term: 'طباق الإيجاب', def: 'كلمتان متضادتان في المعنى' },
      { id: 'pr24', subjectId: 'arabic', lesson: 'التوكيد', term: 'نفس / عين / كل', def: 'ألفاظ التوكيد المعنوي' },

      /* ─── اللغة الفرنسية ─── */
      { id: 'pr25', subjectId: 'french', lesson: 'Rapports logiques', term: '<span class="ltr">Parce que</span>', def: '<span class="ltr">La cause</span> (السبب)' },
      { id: 'pr26', subjectId: 'french', lesson: 'Rapports logiques', term: '<span class="ltr">Afin que</span>', def: '<span class="ltr">Le but</span> (الهدف)' },
      { id: 'pr27', subjectId: 'french', lesson: 'Rapports logiques', term: '<span class="ltr">Donc</span>', def: '<span class="ltr">La conséquence</span> (النتيجة)' },
      { id: 'pr28', subjectId: 'french', lesson: 'Texte argumentatif', term: '<span class="ltr">La thèse</span>', def: 'رأي الكاتب في النص الحجاجي' },
      { id: 'pr29', subjectId: 'french', lesson: 'Connecteurs d\'énumération', term: '<span class="ltr">D\'abord</span>', def: 'بداية ترتيب الحجج (أولاً)' },
      { id: 'pr30', subjectId: 'french', lesson: 'Connecteurs d\'énumération', term: '<span class="ltr">Enfin</span>', def: 'خاتمة ترتيب الحجج (أخيرًا)' },

      /* ─── اللغة الإنجليزية ─── */
      { id: 'pr31', subjectId: 'english', lesson: 'Cause and Effect', term: '<span class="ltr">Because</span>', def: 'تربط قبل جملة السبب' },
      { id: 'pr32', subjectId: 'english', lesson: 'Cause and Effect', term: '<span class="ltr">So / Therefore</span>', def: 'تربط قبل جملة النتيجة' },
      { id: 'pr33', subjectId: 'english', lesson: 'Passive Voice', term: '<span class="ltr">is / are + V3</span>', def: 'مبني للمجهول في المضارع' },
      { id: 'pr34', subjectId: 'english', lesson: 'Present Perfect', term: '<span class="ltr">have / has + V3</span>', def: 'زمن المضارع التام' },
      { id: 'pr35', subjectId: 'english', lesson: 'Comparatives & Superlatives', term: '<span class="ltr">as + adj + as</span>', def: 'المقارنة بالتشابه والمساواة' },
      { id: 'pr36', subjectId: 'english', lesson: 'Conditional Type 1', term: '<span class="ltr">If + Present, will</span>', def: 'الشرط من النوع الأول' },

      /* ─── التاريخ والجغرافيا ─── */
      { id: 'pr37', subjectId: 'histgeo', lesson: 'الاحتلال الفرنسي والمقاومات الشعبية', term: '<span class="ltr">14</span> جوان <span class="ltr">1830</span>', def: 'الإنزال الفرنسي بسيدي فرج' },
      { id: 'pr38', subjectId: 'histgeo', lesson: 'ثورة التحرير الكبرى', term: '<span class="ltr">1</span> نوفمبر <span class="ltr">1954</span>', def: 'اندلاع ثورة التحرير الكبرى' },
      { id: 'pr39', subjectId: 'histgeo', lesson: 'ثورة التحرير الكبرى', term: '<span class="ltr">20</span> أوت <span class="ltr">1955</span>', def: 'هجومات الشمال القسنطيني' },
      { id: 'pr40', subjectId: 'histgeo', lesson: 'ثورة التحرير الكبرى', term: '<span class="ltr">20</span> أوت <span class="ltr">1956</span>', def: 'انعقاد مؤتمر الصومام' },
      { id: 'pr41', subjectId: 'histgeo', lesson: 'ثورة التحرير الكبرى', term: '<span class="ltr">18</span> مارس <span class="ltr">1962</span>', def: 'توقيع اتفاقيات إيفيان' },
      { id: 'pr42', subjectId: 'histgeo', lesson: 'ثورة التحرير الكبرى', term: '<span class="ltr">5</span> جويلية <span class="ltr">1962</span>', def: 'استرجاع الاستقلال الوطني' },

      /* ─── التربية الإسلامية ─── */
      { id: 'pr43', subjectId: 'islamic', lesson: 'الحج وأحكامه', term: 'الوقوف بعرفة', def: 'الركن الأعظم من أركان الحج' },
      { id: 'pr44', subjectId: 'islamic', lesson: 'سورة النبأ', term: 'النبأ العظيم', def: 'خبر البعث ويوم القيامة' },
      { id: 'pr45', subjectId: 'islamic', lesson: 'السيرة النبوية وحجة الوداع', term: 'السنة <span class="ltr">10</span> هـ', def: 'وقوع حجة الوداع' },
      { id: 'pr46', subjectId: 'islamic', lesson: 'عقوق الوالدين وصلة الرحم', term: 'صلة الرحم', def: 'البركة في الرزق وطول الأجل' },
      { id: 'pr47', subjectId: 'islamic', lesson: 'الإيمان باليوم الآخر', term: 'اليوم الآخر', def: 'الركن الخامس من أركان الإيمان' },
      { id: 'pr48', subjectId: 'islamic', lesson: 'الحج وأحكامه', term: 'الطواف والسعي', def: 'كل منهما يتكوّن من 7 أشواط' }
    ],

    badges: [
      { id: 'first_game', icon: '🚀', title: 'الانطلاقة الأولى', desc: 'أكمل أول لعبة أو تحدٍ في المنصة.' },
      { id: 'xp_100', icon: '⭐', title: 'جامع النقاط', desc: 'اجمع 100 نقطة XP على الأقل.' },
      { id: 'xp_500', icon: '💎', title: 'نجم المراجعة', desc: 'اجمع 500 نقطة XP أو أكثر.' },
      { id: 'xp_1000', icon: '👑', title: 'أسطورة البيام', desc: 'اجمع 1000 نقطة XP لتثبت جاهزيتك!' },
      { id: 'daily_done', icon: '🔥', title: 'ملتزم بالتحدي', desc: 'أنجز تحدي اليوم بنجاح.' },
      { id: 'streak_3', icon: '📅', title: 'سلسلة 3 أيام', desc: 'راجع دروسك 3 أيام متتالية.' },
      { id: 'exam_pass', icon: '🎓', title: 'ناجح في التجريبي', desc: 'احصل على 10/20 أو أكثر في امتحان BEM التجريبي.' },
      { id: 'exam_excel', icon: '🏆', title: 'امتياز BEM', desc: 'احصل على 16/20 أو أكثر في الامتحان التجريبي.' },
      { id: 'all_games', icon: '🎮', title: 'بطل الألعاب الست', desc: 'جرّب وأكمل جميع أنواع الألعاب الست.' },
      { id: 'polymath', icon: '🌈', title: 'متعدد المواد', desc: 'تدرّب في 4 مواد تعليمية مختلفة على الأقل.' }
    ]
  };
})();
