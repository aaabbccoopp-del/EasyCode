/* ===========================
   Data — Quiz Questions
   =========================== */
const DataQuizzes = {
  quizzes: {
    'html-css': {
      id: 'html-css',
      title: 'اختبار HTML & CSS',
      desc: 'أثبت إنك فاهم الأساسيات الحقيقية',
      emoji: '🏷️',
      passMark: 0.7,
      xp: 100,
      unlocks: 'js',
      questions: [
        {
          q: 'إيه الـ Tag اللي بنستخدمه عشان نعمل رابط في HTML؟',
          options: ['<link>', '<a>', '<href>', '<url>'],
          answer: 1,
          explain: 'وسم <a> مع الـ attribute href هو اللي بنستخدمه لعمل الروابط.'
        },
        {
          q: 'إيه الفرق بين id وclass في HTML/CSS؟',
          options: [
            'مفيش فرق، بيعملوا نفس الحاجة',
            'id للعنصر الفريد (مرة واحدة في الصفحة)، class للمجموعات',
            'class للعنصر الفريد، id للمجموعات',
            'id أسرع من class'
          ],
          answer: 1,
          explain: 'الـ id لازم يكون فريد في الصفحة كلها، بينما الـ class تقدر تستخدمها على عناصر كتير.'
        },
        {
          q: 'إيه الـ Box Model في CSS؟',
          options: [
            'نظام الألوان في CSS',
            'طريقة ترتيب الصفحة',
            'Content + Padding + Border + Margin',
            'نوع من الـ Display'
          ],
          answer: 2,
          explain: 'الـ Box Model بيقول إن كل عنصر عبارة عن صندوق فيه Content والـ Padding من جواه والـ Border والـ Margin من برا.'
        },
        {
          q: 'إيه الـ CSS property الصح عشان تخلي عناصر جنب بعض أفقياً؟',
          options: [
            'display: block',
            'position: absolute',
            'display: flex',
            'float: center'
          ],
          answer: 2,
          explain: 'display: flex على الـ parent بيخلي أبناؤه يتراصوا جنب بعض تلقائياً.'
        },
        {
          q: 'إيه الـ Semantic HTML؟',
          options: [
            'HTML مع colors',
            'استخدام tags بيوصفوا محتواهم زي header وnav وarticle',
            'HTML مع JavaScript',
            'HTML مضغوطة'
          ],
          answer: 1,
          explain: 'الـ Semantic HTML معناه استخدام العناصر الصح في مكانها الصح، زي header للترويسة وnav للتنقل.'
        },
        {
          q: 'إيه الـ CSS Specificity؟',
          options: [
            'حجم ملف الـ CSS',
            'سرعة تحميل الـ CSS',
            'أولوية تطبيق القواعد: id > class > element',
            'عدد الـ selectors في الملف'
          ],
          answer: 2,
          explain: 'الـ Specificity بيحدد أي CSS بياخد الأولوية لما في تعارض. ID أقوى من class، class أقوى من element.'
        },
        {
          q: 'إيه استخدام * { box-sizing: border-box; }؟',
          options: [
            'بيمسح كل الـ CSS',
            'بيخلي الـ width تشمل الـ padding والـ border ومش بس الـ content',
            'بيخلي كل العناصر مربعة',
            'بيضغط حجم الصفحة'
          ],
          answer: 1,
          explain: 'box-sizing: border-box بيخلي الـ width الكلية تشمل الـ padding والـ border، وده بيسهل حسابات الأبعاد جداً.'
        },
        {
          q: 'إيه الـ media query الصح للموبايل؟',
          options: [
            '@screen mobile { }',
            '@media (min-width: 768px) { }',
            '@media (max-width: 768px) { }',
            '@responsive { }'
          ],
          answer: 2,
          explain: 'max-width: 768px معناها إن الـ CSS دي بتتطبق على شاشات عرضها أقل من 768px (الموبايل عادةً).'
        },
        {
          q: 'إيه الـ flexbox property عشان توزع العناصر على طول المحور الرئيسي؟',
          options: ['align-items', 'justify-content', 'flex-wrap', 'flex-direction'],
          answer: 1,
          explain: 'justify-content بيتحكم في توزيع العناصر على المحور الرئيسي (أفقي في row).'
        },
        {
          q: 'إيه الفرق بين position: relative و position: absolute؟',
          options: [
            'مفيش فرق',
            'relative بتنقل العنصر من مكانه الأصلي، absolute بتأخده من الـ flow وبتحدد مكانه بالنسبة لأقرب parent positioned',
            'absolute أسرع',
            'relative للموبايل، absolute للـ desktop'
          ],
          answer: 1,
          explain: 'relative بتحرك العنصر بالنسبة لمكانه الأصلي، أما absolute فبتأخده من الـ document flow وبتضعه بالنسبة لأقرب parent عنده position مش static.'
        }
      ]
    },

    'js-basics': {
      id: 'js-basics',
      title: 'اختبار JavaScript الأساسيات',
      desc: 'أثبت إنك فاهم JS من جواها',
      emoji: '⚡',
      passMark: 0.7,
      xp: 100,
      unlocks: 'library',
      questions: [
        {
          q: 'إيه الفرق بين let وconst في JavaScript؟',
          options: [
            'مفيش فرق',
            'const للقيم اللي مش هتتغير، let للقيم القابلة للتغيير',
            'let أسرع من const',
            'const بس للأرقام'
          ],
          answer: 1,
          explain: 'const للقيم الثابتة اللي مش هتتغير، let للمتغيرات القابلة للتعديل. ابعد عن var.'
        },
        {
          q: 'إيه ناتج: console.log(typeof null)؟',
          options: ['"null"', '"undefined"', '"object"', '"boolean"'],
          answer: 2,
          explain: 'ده Bug معروف في JS. typeof null بيرجع "object" رغم إن null مش object. خلي بالك منها!'
        },
        {
          q: 'إيه الـ Arrow Function الصح؟',
          options: [
            'function => (x) { return x * 2; }',
            'const double = (x) => x * 2;',
            'const double = function x * 2;',
            'arrow double(x) { return x * 2; }'
          ],
          answer: 1,
          explain: 'الـ Arrow Function بتتكتب بالشكل: const functionName = (params) => expression أو { body }.'
        },
        {
          q: 'إيه ناتج: [1,2,3].map(x => x * 2)؟',
          options: ['[1,2,3]', '[2,4,6]', '6', 'undefined'],
          answer: 1,
          explain: 'map بيطبق الـ function على كل عنصر ويرجع Array جديدة. 1*2=2, 2*2=4, 3*2=6.'
        },
        {
          q: 'إيه الطريقة الصح لنسخ Object من غير ما تغير الأصلي؟',
          options: [
            'const copy = obj;',
            'const copy = Object.copy(obj);',
            'const copy = { ...obj };',
            'const copy = obj.clone();'
          ],
          answer: 2,
          explain: 'Spread Operator بيعمل Shallow Copy للـ Object. للـ Deep Copy محتاج structuredClone() أو JSON.parse(JSON.stringify(obj)).'
        },
        {
          q: 'إيه الفرق بين == و=== في JavaScript؟',
          options: [
            'مفيش فرق',
            '=== أسرع',
            '== بيعمل type coercion، === بيقارن القيمة والنوع',
            '== للـ strings، === للـ numbers'
          ],
          answer: 2,
          explain: '== بيحول النوع قبل ما يقارن (1 == "1" ترجع true)، لكن === بيقارن القيمة والنوع مع بعض (1 === "1" ترجع false).'
        },
        {
          q: 'إيه ناتج: console.log(1 + "2")؟',
          options: ['3', '"12"', 'Error', 'NaN'],
          answer: 1,
          explain: 'لما بتجمع رقم ونص، JS بتحول الرقم لنص وبتعمل concatenation. النتيجة "12" مش 3.'
        },
        {
          q: 'إيه الـ Closure في JavaScript؟',
          options: [
            'طريقة لقفل الملفات',
            'دالة بتفضل تحتفظ بالـ scope اللي اتعملت فيه حتى بعد ما الـ parent function خلصت',
            'نوع من الـ Loops',
            'طريقة لإغلاق المتصفح'
          ],
          answer: 1,
          explain: 'الـ Closure بتيجي من إن الدوال في JS بتفضل تاخد معاها reference للـ variables في الـ scope اللي اتعملت فيه.'
        },
        {
          q: 'إيه الـ Event Delegation؟',
          options: [
            'تعيين Events لكل عنصر',
            'إضافة Event listener واحد على الـ parent عشان يتعامل مع كل الـ children',
            'حذف الـ Events',
            'نقل Events من ملف لملف'
          ],
          answer: 1,
          explain: 'Event Delegation بدل ما تحط event listener على كل child، بتحطه على الـ parent وبتعمل check على event.target.'
        },
        {
          q: 'إيه الطريقة الصح للتعامل مع async code؟',
          options: [
            'setTimeout فقط',
            'async/await مع try/catch',
            'while(true) { check(); }',
            'إيه ما هو'
          ],
          answer: 1,
          explain: 'async/await مع try/catch هي أوضح وأنظف طريقة للتعامل مع العمليات غير المتزامنة في JavaScript الحديثة.'
        }
      ]
    },

    'js-advanced': {
      id: 'js-advanced',
      title: 'اختبار JavaScript المتقدم',
      desc: 'للي فاهمين الـ JS من جواها',
      emoji: '🔥',
      passMark: 0.7,
      xp: 150,
      unlocks: 'framework',
      questions: [
        {
          q: 'إيه الفرق بين call وapply وbind؟',
          options: [
            'مفيش فرق',
            'call وapply بينفذوا الدالة فوراً، bind بيرجع دالة جديدة. call بياخد args فردية، apply بياخد array',
            'bind أسرع',
            'call للـ Classes فقط'
          ],
          answer: 1,
          explain: 'call(this, arg1, arg2) وapply(this, [arg1, arg2]) بينفذوا فوراً. bind(this) بيرجع دالة جديدة متربطة بالـ this.'
        },
        {
          q: 'إيه الـ Event Loop في JavaScript؟',
          options: [
            'for loop خاص بالـ Events',
            'الآلية اللي بتخلي JS single-threaded تتعامل مع الـ async code عن طريق Call Stack وCallback Queue',
            'طريقة لإضافة Events',
            'نوع من الـ Timers'
          ],
          answer: 1,
          explain: 'الـ Event Loop بيراقب الـ Call Stack، لو فاضي بيودي callbacks من الـ Queue إليه. ده اللي بيخلي JS async وإنها single-threaded.'
        },
        {
          q: 'إيه ناتج: console.log(typeof undefined == typeof NULL)؟',
          options: ['true', 'false', 'Error', 'undefined'],
          answer: 0,
          explain: 'typeof undefined رجع "undefined"، وNULL مش موجود فهي undefined، وtypeof undefined == typeof undefined صح (true).'
        },
        {
          q: 'إيه الـ Prototype Chain؟',
          options: [
            'سلسلة من الـ Promises',
            'الآلية اللي بتورث بيها Objects من Objects تانية عن طريق الـ __proto__ property',
            'نوع من الـ Arrays',
            'طريقة ترتيب الملفات'
          ],
          answer: 1,
          explain: 'كل Object في JS عنده __proto__ بيشاور على Object تاني. لما بتدور على property مش موجودة، JS بتدور في الـ Chain لحد ما توصل لـ null.'
        },
        {
          q: 'إيه الفرق بين Promise.all وPromise.allSettled؟',
          options: [
            'مفيش فرق',
            'Promise.all بيفشل لو أي Promise فشلت، Promise.allSettled بيستنى كل الـ Promises سواء نجحت أو فشلت',
            'allSettled أسرع',
            'all للـ arrays، allSettled للـ objects'
          ],
          answer: 1,
          explain: 'Promise.all بيرجع reject لو أي واحدة reject. أما allSettled بيستنى الكل وبيرجع status كل واحدة سواء fulfilled أو rejected.'
        },
        {
          q: 'إيه الـ WeakMap؟',
          options: [
            'Map أصغر',
            'Map بتاخد بس Objects كـ keys وبتعمل Weak References (بيسمح لـ Garbage Collector يمسحهم)',
            'Map أبطأ',
            'Map مع numbers فقط'
          ],
          answer: 1,
          explain: 'WeakMap بيقبل بس Objects كـ keys وبيمسكهم بـ Weak Reference، يعني لو مفيش reference تاني للـ object، الـ GC يقدر يمسحه.'
        },
        {
          q: 'إيه ناتج: [..."hello"]؟',
          options: ['["hello"]', '"hello"', '["h","e","l","l","o"]', 'Error'],
          answer: 2,
          explain: 'الـ Spread Operator على String بيفردها لـ array من الأحرف.'
        },
        {
          q: 'إيه الـ Generator Function؟',
          options: [
            'function بتعمل HTML',
            'function بتقدر توقف وتكمل تنفيذها باستخدام yield، وبترجع Iterator',
            'function أسرع من العادية',
            'function للـ Math فقط'
          ],
          answer: 1,
          explain: 'Generator بتتعمل بـ function* وبتستخدم yield عشان توقف التنفيذ وترجع قيمة. بتستخدمها مع next() لتقدم خطوة خطوة.'
        },
        {
          q: 'إيه الـ Symbol في JavaScript؟',
          options: [
            'نوع من الـ Math operators',
            'نوع بيانات primitive بيعمل قيم unique وimmutable، بيستخدم كـ keys فريدة للـ Objects',
            'طريقة لكتابة التعليقات',
            'نوع خاص من الـ Strings'
          ],
          answer: 1,
          explain: 'Symbol() بيعمل قيمة فريدة في كل مرة. Symbol("id") !== Symbol("id"). بيستخدم كـ keys للـ Objects عشان تضمن إنها unique.'
        },
        {
          q: 'إيه الـ Proxy في JavaScript؟',
          options: [
            'نوع من الـ VPN',
            'Object بيسمحلك تعترض وتعدّل العمليات الأساسية على Object تاني (read, write, delete)',
            'طريقة لعمل نسخ',
            'نوع من الـ Promises'
          ],
          answer: 1,
          explain: 'Proxy بياخد target object وhandler فيه traps زي get وset عشان تتحكم في إزاي الـ properties بتتقرأ وبتتكتب.'
        }
      ]
    },

    'react-frameworks': {
      id: 'react-frameworks',
      title: 'اختبار React والـ Frameworks',
      desc: 'أثبت إنك جاهز لسوق العمل',
      emoji: '⚛️',
      passMark: 0.7,
      xp: 200,
      unlocks: 'senior',
      questions: [
        {
          q: 'إيه الـ Virtual DOM في React؟',
          options: [
            'DOM وهمي مش حقيقي',
            'نسخة خفيفة من الـ DOM في الذاكرة، React بتقارنها بالـ real DOM وبتعمل updates بس للأجزاء اللي اتغيرت',
            'DOM أسرع',
            'طريقة لحذف الـ DOM'
          ],
          answer: 1,
          explain: 'React بتبني Virtual DOM في الذاكرة، وبتعمل Diffing algorithm عشان تلاقي الفرق وبتعمل Reconciliation وتحدث الـ Real DOM بأقل قدر ممكن.'
        },
        {
          q: 'إيه الـ useEffect Hook ومتى بيشتغل؟',
          options: [
            'بيشتغل قبل الـ render',
            'بيشتغل بعد كل render وبيستخدم للـ side effects زي الـ API calls والـ subscriptions',
            'بيشتغل مرة واحدة فقط',
            'بيشتغل لما الـ state تتغير فقط'
          ],
          answer: 1,
          explain: 'useEffect بيشتغل بعد الـ render. الـ dependency array بيتحكم في امتى يرن: [] مرة واحدة، [dep] لما dep يتغير، من غير array كل render.'
        },
        {
          q: 'إيه الفرق بين useState وuseRef؟',
          options: [
            'مفيش فرق',
            'useState بيعمل re-render لما القيمة تتغير، useRef مبيعملش re-render وبيفضل نفس الـ reference',
            'useRef أسرع',
            'useState للـ Arrays فقط'
          ],
          answer: 1,
          explain: 'useState بيعمل re-render. useRef بيحتفظ بقيمة بين الـ renders من غير إعادة render، وبيستخدم كمان للوصول لـ DOM elements.'
        },
        {
          q: 'إيه الـ Key في React lists ولماذا مهم؟',
          options: [
            'مش مهم',
            'بيساعد React تتعرف على العناصر اللي اتغيرت في الـ list وتعمل efficient updates',
            'للأمان بس',
            'بيشغل الأنيميشن'
          ],
          answer: 1,
          explain: 'الـ Key بيعطي لـ React طريقة تتعرف على كل عنصر في الـ list. بدونه، React بتعيد render كل الـ list حتى لو عنصر واحد اتغير.'
        },
        {
          q: 'إيه الـ Props Drilling ولماذا يُعتبر مشكلة؟',
          options: [
            'طريقة لتمرير الـ props',
            'تمرير الـ props عبر طبقات كتير من الـ components اللي ما بتحتاجهاش، بيجعل الكود صعب الصيانة',
            'مشكلة في الأداء فقط',
            'خطأ في الكود'
          ],
          answer: 1,
          explain: 'Props Drilling بيحصل لما تضطر تمرر props لـ components وسيطة ما بتستخدمهاش. الحل: Context API أو State Management library.'
        },
        {
          q: 'إيه الـ useMemo Hook؟',
          options: [
            'بيحفظ الـ Functions',
            'بيحفظ نتيجة العمليات الثقيلة عشان ما يعيدش حسابها إلا لو الـ dependencies اتغيرت',
            'بيخزن الـ DOM',
            'بيحفظ الـ State'
          ],
          answer: 1,
          explain: 'useMemo بيعمل Memoization للقيم: بيحسب القيمة مرة ويخزنها، وما بيعيدش حسابها إلا لو الـ dependencies في الـ array اتغيرت.'
        },
        {
          q: 'إيه الفرق بين Next.js SSR وSSG؟',
          options: [
            'مفيش فرق',
            'SSR بيعمل render الصفحة على السيرفر لكل request، SSG بيعملها مرة واحدة وقت الـ build',
            'SSG أقل أماناً',
            'SSR للـ APIs فقط'
          ],
          answer: 1,
          explain: 'SSR (Server-Side Rendering) بيولد الـ HTML لكل request. SSG (Static Site Generation) بيولد الـ HTML مرة واحدة وقت الـ build. لكل واحدة use cases مختلفة.'
        },
        {
          q: 'إيه الـ React Context API؟',
          options: [
            'طريقة لتنسيق الـ CSS',
            'طريقة لمشاركة الـ state بين الـ components من غير Props Drilling',
            'نوع من الـ Hooks',
            'طريقة للـ API calls'
          ],
          answer: 1,
          explain: 'Context API بتخليك تعمل global state بسهولة. بتعمل Context وProvider وتلف بيهم الـ components اللي محتاجة الـ state.'
        },
        {
          q: 'إيه الـ Hydration في Next.js؟',
          options: [
            'ري الصفحة بالبيانات',
            'العملية اللي React بتحول فيها الـ HTML الجاي من السيرفر لـ interactive UI في المتصفح',
            'تحميل الصور',
            'ضغط الكود'
          ],
          answer: 1,
          explain: 'Hydration معناها إن React بتاخد الـ static HTML اللي جه من السيرفر وبتضيف عليه الـ event listeners والـ interactivity.'
        },
        {
          q: 'إيه الـ useCallback Hook ومتى بنستخدمه؟',
          options: [
            'بديل لـ useEffect',
            'بيعمل Memoization للـ Functions عشان نتفادى إعادة إنشاؤها في كل render',
            'بيعمل async functions',
            'للـ State Management'
          ],
          answer: 1,
          explain: 'useCallback بيحتفظ بـ reference ثابت للـ function ومبيخلقش function جديدة في كل render. مفيد لما تبعت function كـ prop لـ component بيستخدم React.memo.'
        }
      ]
    }
  }
};
