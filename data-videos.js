/* ===========================
   Data — YouTube Course Syllabi
   =========================== */
const DataVideos = {
  courses: [
    {
      id: 'vid-html',
      title: 'كورس HTML كامل في فيديو واحد',
      instructor: 'البشمهندس عبد الرحمن جمال',
      duration: '01:39:24',
      emoji: '🏷️',
      searchQuery: 'كورس HTML كامل عبد الرحمن جمال',
      weeks: [
        {
          title: 'الأسبوع الأول — الأساسيات',
          motto: 'سمي الله وانزل بالفرشة والأساسيات يا وحش البرمجة',
          topics: [
            { timestamp: '00:00:00', title: 'دخلة المجال والفرق بين الـ Front والـ Back', desc: 'قعدة تعارف بيفهمك فيها إيه هو الـ Web Design والـ Web Development، وعشان تفرش أساس صح لازم تبدأ من الـ HTML.' },
            { timestamp: '00:04:25', title: 'قواعد اللعبة ووسوم الفتح والقفل', desc: 'بيشرحلك قواعد كتابة الأكواد، وإزاي الـ HTML ماشية بمبدأ التاج المفتوح والتاج المقفول.' },
            { timestamp: '00:06:41', title: 'الولادة القيصرية لأول ملف HTML وهيكل الصفحة', desc: 'إزاي تعمل ملف .html وتفتحه على المتصفح، والتاجات الكبيرة Head وBody.' },
            { timestamp: '00:13:54', title: 'تظبيط الـ Head والـ Meta عشان جوجل يعبرنا', desc: 'وسم UTF-8 عشان العربي ما يظهرش طلاسم، وتظبيط الـ Description للـ SEO.' },
            { timestamp: '00:19:41', title: 'العناوين والبرجرافات وتدليع النصوص', desc: 'h1 لحد h6 للعناوين، وسم p للمقالات، ووسوم u وdel وi.' }
          ],
          snack: 'كوباية شاي كشري مظبوطة مع حتتين بسكوت، عشان تقعد تفتح الملفات بمزاج.'
        },
        {
          title: 'الأسبوع الثاني — الألوان والجداول',
          motto: 'قعدة صعايدة مفيهاش هزار',
          topics: [
            { timestamp: '00:28:09', title: 'الـ Attributes ولعب الألوان', desc: 'غير حجم الخط بلون أحمر ناري باستخدام الـ Attributes.' },
            { timestamp: '00:34:06', title: 'تعديل اتجاه الصفحة (العربي يكسب)', desc: 'خاصية الـ dir عشان نخلي الكلام يبدأ من اليمين للشمال.' },
            { timestamp: '00:35:53', title: 'تأسيس الجدول المتين', desc: 'وسم table، وtr، وtd، وth.' },
            { timestamp: '00:43:14', title: 'دمج الخلايا', desc: 'colspan لدمج أعمدة، rowspan لدمج صفوف.' }
          ],
          snack: 'طبق ترمس مملح عليه ليمون وشطة، عشان الجداول محتاجة تركيز.'
        },
        {
          title: 'الأسبوع الثالث — الروابط والميديا',
          motto: 'الروابط والميديا والقايمة اللي تفتح النفس',
          topics: [
            { timestamp: '00:50:21', title: 'الروابط السحرية (امسك في التاج a)', desc: 'إزاي تعمل لينك بوسم a وتستخدم href.' },
            { timestamp: '00:54:32', title: 'اكبس صور جوه الموقع', desc: 'وسم img مع src وalt وتظبيط الأبعاد.' },
            { timestamp: '00:58:40', title: 'شغل السيما (فيديوهات وصوتيات)', desc: 'وسم video وaudio مع controls وposter.' },
            { timestamp: '01:05:06', title: 'القوائم المترتبة واللي مش مترتبة', desc: 'ol وul وli.' },
            { timestamp: '01:11:29', title: 'قوائم الوصف المتقدمة (Details)', desc: 'تاجات details وsummary للأكورديون.' }
          ],
          snack: 'سندوتشين حواوشي سخنين، عشان الميديا دي روح الموقع.'
        },
        {
          title: 'الأسبوع الرابع — الفورمات والفنش',
          motto: 'التقيل كله واستمارات تسجيل الدخول',
          topics: [
            { timestamp: '01:15:28', title: 'شغل النكش في المواقع التانية (iFrame)', desc: 'عرض موقع تاني أو يوتيوب أو خريطة جوه صفحتك.' },
            { timestamp: '01:22:49', title: 'بيت العيلة الكبير (Forms)', desc: 'وسم form اللي بيلم عناصر الإدخال.' },
            { timestamp: '01:25:53', title: 'الـ Inputs بجميع أشكالها', desc: 'text وpassword وemail وnumber والباقي.' },
            { timestamp: '01:32:32', title: 'الراديو بوتون والـ Checkbox', desc: 'type radio وcheckbox واختيارات الـ name.' },
            { timestamp: '01:38:51', title: 'الفنش الكبير والتسليم', desc: 'تجميعة سريعة للكورس.' }
          ],
          snack: 'كوباية كركديه ساقع ومعاها حتة بسبوسة بمناسبة التخرج!'
        }
      ]
    },
    {
      id: 'vid-css',
      title: 'كورس CSS كامل في فيديو واحد',
      instructor: 'البشمهندس عبد الرحمن جمال',
      duration: '09:09:34',
      emoji: '🎨',
      searchQuery: 'كورس CSS كامل عبد الرحمن جمال',
      weeks: [
        {
          title: 'الأسبوع الأول — الأساسيات',
          motto: 'اربط الحزام وكوباية القهوة في إيدك',
          topics: [
            { timestamp: '00:00:00', title: 'مفهوم الـ CSS والفرق بينها وبين HTML', desc: 'الـ HTML هي الطوب الأحمر العريان، والـ CSS هي الدهانات والديكور.' },
            { timestamp: '00:03:06', title: 'تركيبة كود الـ CSS وقواعد اللعبة', desc: 'الـ Selector، الـ Property، الـ Value، والـ Semicolon.' },
            { timestamp: '00:06:55', title: 'أماكن كتابة الكود الـ 3', desc: 'Inline وInternal وExternal.' },
            { timestamp: '00:22:58', title: 'قواعد الـ Selectors', desc: 'Class للجروبات والـ ID للعنصر الفريد.' }
          ],
          snack: 'كوباية قهوة مظبوطة بوش عشان التركيز يبقى 100%.'
        },
        {
          title: 'الأسبوع الثاني — Box Model',
          motto: 'هندسة حيطة ومقاسات مفيهاش هزار',
          topics: [
            { timestamp: '00:45:26', title: 'مفهوم الـ Box Model المتين', desc: 'Content والـ Padding والـ Border والـ Margin.' },
            { timestamp: '00:46:26', title: 'تظبيط البرواز والحدود', desc: 'Border بالبيكسل وبالألوان.' },
            { timestamp: '00:52:40', title: 'الأبعاد والعرض', desc: 'Width وHeight بالبيكسل أو النسب المئوية.' }
          ],
          snack: 'طبق ترمس مملح عليه ليمون وشطة.'
        },
        {
          title: 'الأسبوع الثالث — Flexbox',
          motto: 'الوحش الكبير.. رص العناصر على مية بيضا',
          topics: [
            { timestamp: '09:06:41', title: 'الفليكس بوكس السحري', desc: 'رص العناصر جنب بعضها وتحكم في الـ Parent والـ Items.' },
            { timestamp: '09:08:10', title: 'اتجاه الفليكس والالتفاف', desc: 'Flex Direction وFlex Wrap.' }
          ],
          snack: 'سندوتشين حواوشي سخنين من عند الحاتي.'
        },
        {
          title: 'الأسبوع الرابع — Responsive',
          motto: 'الموقع شغال على الموبايل والتابلت',
          topics: [
            { timestamp: '09:07:05', title: 'شغل التجاوب مع جميع الشاشات', desc: 'Media Queries للموبايل والتابلت والشاشات الكبيرة.' },
            { timestamp: '09:09:22', title: 'الفنش الكبير والتسليم', desc: 'تجميعة وتشجيع لتطبيق الكورس.' }
          ],
          snack: 'كوباية كركديه ساقع وحتة بسبوسة بالسمن البلدي!'
        }
      ]
    },
    {
      id: 'vid-js',
      title: 'كورس جافاسكريبت كامل للمبتدئين',
      instructor: 'قناة CodeX',
      duration: '05:51:04',
      emoji: '⚡',
      searchQuery: 'كورس جافاسكريبت كامل CodeX',
      weeks: [
        {
          title: 'الأسبوع الأول — دخلة العالم',
          motto: 'دخلة عالم الديناميكية وفك شفرة لغة الويب الأولى',
          topics: [
            { timestamp: '00:00:00', title: 'مفهوم الـ JavaScript وليه بنتعلمها؟', desc: 'الفرق بينها وبين الجافا، وإنها بتخلي الموقع ديناميك.' },
            { timestamp: '00:05:03', title: 'تجهيز بيئة العمل ونزول Node.js', desc: 'تنزيل الـ Node.js وVS Code.' },
            { timestamp: '00:14:50', title: 'الكومنتات وقواعد كتابة الملاحظات', desc: 'Single-line وMulti-line comments.' }
          ],
          snack: 'كوباية شاي كشري مظبوطة.'
        },
        {
          title: 'الأسبوع الثاني — المتغيرات',
          motto: 'المتغيرات وقواعد اللعبة',
          topics: [
            { timestamp: '00:32:04', title: 'المتغيرات المتعددة والأخطاء', desc: 'let وconst وأنواع الأخطاء.' }
          ],
          snack: 'طبق ترمس مملح عشان قعدة الأخطاء محتاجة بال طويل.'
        },
        {
          title: 'الأسبوع الثالث — ES6 والـ Objects',
          motto: 'شغل التحديثات والأكادج المتقدمة',
          topics: [
            { timestamp: '00:04:28', title: 'تحديثات الـ ECMAScript 6', desc: 'ليه ES6 بتخليك تكتب كود أنظف وأسرع.' }
          ],
          snack: 'سندوتشين حواوشي سخنين للدخول في الـ Objects.'
        },
        {
          title: 'الأسبوع الرابع — الـ Object المتقدم',
          motto: 'التحكم الكامل في الـ Object',
          topics: [
            { timestamp: '05:48:08', title: 'التحكم في خصائص الأوبجكت', desc: 'Object.defineProperty والـ Descriptors الثلاثة: Writable وEnumerable وConfigurable.' }
          ],
          snack: 'كوباية كركديه ساقع بعد ما قفلنا الـ Object!'
        }
      ]
    },
    {
      id: 'vid-react',
      title: 'كورس أساسيات رياكت في 90 دقيقة',
      instructor: 'المهندس يحيى ممتاز (Yehia Tech)',
      duration: '01:36:52',
      emoji: '⚛️',
      searchQuery: 'كورس React يحيى ممتاز Yehia Tech',
      weeks: [
        {
          title: 'الأسبوع الأول — دخلة React',
          motto: 'دخلة عالم الـ Components',
          topics: [
            { timestamp: '00:00:00', title: 'مفهوم الـ React وليه هو التوب ترند؟', desc: 'ليه الفيسبوك سريع وما بيحتاجش Refresh.' },
            { timestamp: '00:02:04', title: 'العلاقة السحرية بين React وReact Native', desc: 'نفس العقلية البرمجية للـ Mobile.' }
          ],
          snack: 'كوباية شاي كشري مظبوطة.'
        },
        {
          title: 'الأسبوع الثاني — البيئة والـ Setup',
          motto: 'تجهيز السلاح السري',
          topics: [
            { timestamp: '00:06:07', title: 'نزول الـ Node.js والفرق بين الإصدارات', desc: 'LTS مقابل Current.' },
            { timestamp: '00:08:01', title: 'مدير الحزم NPM', desc: 'عامل زي المخزن الكبير للـ Libraries.' },
            { timestamp: '00:08:42', title: 'تجهيز VS Code', desc: 'كتابة JSX.' }
          ],
          snack: 'طبق ترمس مملح.'
        },
        {
          title: 'الأسبوع الثالث — Next.js',
          motto: 'الخلطة الحديثة',
          topics: [
            { timestamp: '00:03:37', title: 'ليه بنبدأ بـ Next.js؟', desc: 'توصية رياكت الرسمية.' },
            { timestamp: '01:34:49', title: 'تنظيم الصفحات والـ App Routing', desc: 'File-based routing والـ Link.' }
          ],
          snack: 'سندوتشين حواوشي سخنين.'
        },
        {
          title: 'الأسبوع الرابع — الـ API والـ Advanced',
          motto: 'الفنش الكبير',
          topics: [
            { timestamp: '01:34:35', title: 'التعامل الحقيقي مع الـ API', desc: 'Data Fetching وعرض الداتا.' },
            { timestamp: '01:35:37', title: 'التشعب للمستوى المتقدم', desc: 'useCallback وuseDeferredValue.' }
          ],
          snack: 'كوباية كركديه وبسبوسة بمناسبة دخولك عالم React!'
        }
      ]
    },
    {
      id: 'vid-next',
      title: 'كورس Next.js كامل في ساعتين',
      instructor: 'المهندس يعرب (أكاديمية ترميز)',
      duration: '02:05:26',
      emoji: '▲',
      searchQuery: 'كورس Next.js يعرب ترميز',
      weeks: [
        {
          title: 'الأسبوع الأول — فهم المشكلة',
          motto: 'فك طلاسم الـ Next.js',
          topics: [
            { timestamp: '00:00:00', title: 'إيه هي الـ Next.js وليه بقت الخيار الأول؟', desc: 'لماذا الـ Documentation الرسمي لـ React بيرشح Next.js.' },
            { timestamp: '00:04:43', title: 'الـ SSR والـ SPA والمقارنة', desc: 'الطريقة التقليدية مقابل الـ SPA.' },
            { timestamp: '00:09:53', title: 'أزمة الـ SEO مع أطر الجافاسكريبت', desc: 'HTML الفاضي وعناكب جوجل.' }
          ],
          snack: 'كوباية شاي كشري في الخمسينة.'
        },
        {
          title: 'الأسبوع الثاني — Next 13',
          motto: 'القفزة الكبرى',
          topics: [
            { timestamp: '00:02:54', title: 'الجديد في إصدار Next 13', desc: 'النقلة التاريخية في الـ App Router.' }
          ],
          snack: 'طبق ترمس مملح.'
        },
        {
          title: 'الأسبوع الثالث — التطبيق العملي',
          motto: 'نزول ساحة الأكواد',
          topics: [
            { timestamp: '00:03:49', title: 'الدخول في التطبيق العملي', desc: 'File Routing وServer Components.' },
            { timestamp: '00:04:05', title: 'الـ API Requests في نكست', desc: 'SSG وSSR وISR.' }
          ],
          snack: 'سندوتشين حواوشي مشطشطين.'
        },
        {
          title: 'الأسبوع الرابع — Vercel والـ CI/CD',
          motto: 'الفنش الكبير',
          topics: [
            { timestamp: '02:03:11', title: 'تعديل الحالات وعمل الـ Git Commit', desc: 'Push للـ Repository.' },
            { timestamp: '02:03:48', title: 'الرفع التلقائي على Vercel', desc: 'Push → Build → Live تلقائياً!' }
          ],
          snack: 'كوباية كركديه وقنبلة من عند الكرنك احتفالاً بالـ Deployment!'
        }
      ]
    },
    {
      id: 'vid-angular',
      title: 'كورس Angular كامل في 30 دقيقة',
      instructor: 'قناة متخصصة',
      duration: '00:33:36',
      emoji: '🔴',
      searchQuery: 'كورس Angular كامل بالعربي',
      weeks: [
        {
          title: 'اليوم الأول — فرش الملعب',
          motto: 'فهم عصب الأنجلر',
          topics: [
            { timestamp: '00:00:00', title: 'تثبيت Angular CLI وإنشاء المشروع', desc: 'الـ CLI وأول مشروع بضغطة زرار.' },
            { timestamp: '00:01:21', title: 'هيكلة الملفات والـ Components والـ Decorators', desc: 'الطوبة اللي هتبني بيها العمارة.' }
          ],
          snack: 'كوباية شاي بالنعناع وشوية لب سوري.'
        },
        {
          title: 'اليوم الثاني — الداتا والـ Signals',
          motto: 'روح الأبلكيشن',
          topics: [
            { timestamp: '00:02:32', title: 'الـ Data Binding والـ Input', desc: 'نقل البيانات بين الـ Components.' },
            { timestamp: '00:04:39', title: 'الـ Event Listeners والـ Signals', desc: 'أحدث طريقة لإدارة الـ State في Angular.' }
          ],
          snack: 'ساندوتش جبنة رومي سايحة.'
        },
        {
          title: 'اليوم الثالث — الـ Routing',
          motto: 'الخريطة.. بناء SPA حقيقي',
          topics: [
            { timestamp: '00:08:33', title: 'الـ Routing والتنقل بين الصفحات', desc: 'التنقل بدون Refresh.' }
          ],
          snack: 'حواوشي إسكندراني مشطشط.'
        },
        {
          title: 'اليوم الرابع — الـ Services',
          motto: 'العقل المدبر',
          topics: [
            { timestamp: '00:13:18', title: 'الـ Services والـ HTTP Client', desc: 'Dependency Injection وكلام الـ API.' }
          ],
          snack: 'قهوة دبل سادة.'
        },
        {
          title: 'اليوم الخامس — Directives والـ Pipes',
          motto: 'اللمسات السحرية',
          topics: [
            { timestamp: '00:20:12', title: 'الـ Directives والتحكم في الـ DOM', desc: 'التحكم الذكي في العناصر.' },
            { timestamp: '00:25:45', title: 'الـ Pipes وتحويل البيانات', desc: 'عرض التاريخ والعملة والفلترة.' }
          ],
          snack: 'طبق بسبوسة بالقشطة احتفالاً بإتمام الكورس!'
        }
      ]
    },
    {
      id: 'vid-vue',
      title: 'كورس Vue.js والـ Full Stack الاحترافي',
      instructor: 'قناة متخصصة',
      duration: '08:12:45',
      emoji: '💚',
      searchQuery: 'كورس Vue.js Full Stack بالعربي',
      weeks: [
        {
          title: 'اليوم الأول — وضع الأساس',
          motto: 'وضع حجر الأساس وفهم هيكل الويب الحديث',
          topics: [
            { timestamp: '00:00:00', title: 'مقدمة وتجهيز بيئة العمل', desc: 'VS Code وNode.js والـ Layouts الصح.' },
            { timestamp: '00:45:00', title: 'أساسيات HTML5 وCSS3 المتقدمة', desc: 'بناء هيكل صفحة محترم.' }
          ],
          snack: 'ساندوتش حلاوة بالقشطة وقهوة سادة.'
        },
        {
          title: 'اليوم الثاني — سحر JavaScript',
          motto: 'المنطق البرمجي',
          topics: [
            { timestamp: '01:15:01', title: 'الـ Variables والـ Functions والـ DOM', desc: 'نفخ الروح في الصفحة.' },
            { timestamp: '02:10:00', title: 'مميزات ES6+ والـ Objects', desc: 'الطرق المختصرة والذكية.' }
          ],
          snack: 'طبق فشار كبير وشاي بالنعناع.'
        },
        {
          title: 'اليوم الثالث — Vue.js',
          motto: 'الدخول في عالم Vue',
          topics: [
            { timestamp: '03:00:01', title: 'أساسيات Vue والـ Components والـ Props', desc: 'بناء App متقسم لـ Components.' },
            { timestamp: '04:15:00', title: 'إدارة الحالة والـ Hooks', desc: 'الـ State والـ Reactivity.' }
          ],
          snack: 'موزة وزبادي للتركيز.'
        },
        {
          title: 'اليوم الرابع — Backend',
          motto: 'المطبخ الخلفي',
          topics: [
            { timestamp: '05:30:01', title: 'بناء الـ RESTful APIs بـ Node.js', desc: 'فتح Endpoints وربطها بـ Vue.' },
            { timestamp: '06:45:00', title: 'التعامل مع قواعد البيانات', desc: 'تخزين بيانات المستخدمين.' }
          ],
          snack: 'لب سوبر وحاجة ساقعة.'
        },
        {
          title: 'اليوم الخامس — التقفيل والـ Deployment',
          motto: 'الخروج للنور',
          topics: [
            { timestamp: '07:45:01', title: 'تأمين التطبيقات (JWT Authentication)', desc: 'حماية البيانات بـ Tokens.' },
            { timestamp: '08:00:00', title: 'الرفع على Vercel/Heroku', desc: 'اعمل المشروع Live!' }
          ],
          snack: 'بيتزا كبيرة احتفالاً!'
        }
      ]
    }
  ]
};
