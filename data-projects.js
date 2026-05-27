/* ===========================
   Data — Projects
   =========================== */
const DataProjects = {
  levels: {
    beginner: {
      label: 'مبتدئ',
      emoji: '🌱',
      color: 'var(--success)',
      requiredPhase: 'basics'
    },
    junior: {
      label: 'جونيور',
      emoji: '🔧',
      color: 'var(--warning)',
      requiredPhase: 'library'
    },
    senior: {
      label: 'سينيور',
      emoji: '🚀',
      color: 'var(--primary)',
      requiredPhase: 'framework'
    }
  },

  projects: [
    {
      id: 'p-bio',
      level: 'beginner',
      emoji: '👤',
      title: 'صفحة بيوجرافيا شخصية',
      desc: 'اعمل صفحة HTML/CSS تعرف فيها بنفسك. صورتك، اسمك، مهاراتك، وروابط سوشيال ميديا. أبسط مشروع وأهمه.',
      xp: 150,
      tech: ['HTML', 'CSS'],
      roadmap: [
        'اعمل ملف index.html وstyle.css',
        'حط صورة بروفايل واسمك',
        'اضف قائمة مهاراتك',
        'اعمل section للـ contact',
        'خليه Responsive'
      ],
      tips: 'حط الموقع ده على GitHub Pages — هيبقى أول موقع live ليك!'
    },
    {
      id: 'p-product',
      level: 'beginner',
      emoji: '🛍️',
      title: 'صفحة منتج',
      desc: 'صمم صفحة لمنتج (جهاز، كتاب، أي حاجة). فيها صورة، وصف، سعر، وزرار شراء.',
      xp: 150,
      tech: ['HTML', 'CSS'],
      roadmap: [
        'صمم الـ Layout الأول على ورقة',
        'اعمل الهيكل بـ HTML',
        'نسق بـ CSS (ألوان، مسافات)',
        'اضف hover effects على الزرار',
        'تأكد إنه يشتغل على الموبايل'
      ],
      tips: 'استلهم من صفحات منتجات على Amazon أو Noon.'
    },
    {
      id: 'p-calc',
      level: 'beginner',
      emoji: '🧮',
      title: 'آلة حاسبة',
      desc: 'اعمل آلة حاسبة بـ JavaScript. فيها +، -، *، ÷ وتعرض النتيجة فوراً.',
      xp: 200,
      tech: ['HTML', 'CSS', 'JavaScript'],
      roadmap: [
        'اعمل الـ UI بأزرار للأرقام والعمليات',
        'اضف Event Listeners لكل زرار',
        'اعمل منطق الحساب',
        'اعرض النتيجة في الـ Display',
        'اعمل زرار Clear'
      ],
      tips: 'استخدم eval() للبداية، بعدين تعلم تعملها بدونها عشان تفهم المنطق.'
    },
    {
      id: 'p-todo',
      level: 'beginner',
      emoji: '✅',
      title: 'تطبيق To-Do List',
      desc: 'اعمل تطبيق مهام بسيط. تضيف مهام، تعلم عليها، وتحذفها. البيانات تتحفظ في LocalStorage.',
      xp: 250,
      tech: ['HTML', 'CSS', 'JavaScript'],
      roadmap: [
        'اعمل form لإضافة مهام',
        'اعرض المهام في list',
        'اضف functionality الـ complete والـ delete',
        'خزن البيانات في LocalStorage',
        'اضف فلتر (الكل / المكتملة / الغير مكتملة)'
      ],
      tips: 'التو دو ليست هي أول تطبيق حقيقي بيتعلمه كل مطور — اعملها كويس!'
    },
    {
      id: 'p-weather',
      level: 'beginner',
      emoji: '🌤️',
      title: 'تطبيق الطقس',
      desc: 'اعمل تطبيق يجيب بيانات الطقس من API حقيقي ويعرضها. الحرارة، الوصف، والأيقونة.',
      xp: 300,
      tech: ['HTML', 'CSS', 'JavaScript', 'API'],
      roadmap: [
        'سجل على OpenWeatherMap واجيب API Key',
        'اعمل form لإدخال اسم المدينة',
        'اعمل API call بـ fetch',
        'اعرض البيانات (درجة حرارة، حالة، أيقونة)',
        'اعمل error handling لو المدينة مش موجودة'
      ],
      tips: 'استخدم async/await مع try/catch. ده أول تطبيق بيكلم API حقيقي!'
    },
    {
      id: 'p-quiz-app',
      level: 'beginner',
      emoji: '🧠',
      title: 'تطبيق اختبارات',
      desc: 'اعمل تطبيق quiz بأسئلة متعددة الاختيار، يحسب الدرجة في الآخر ويعرضها.',
      xp: 300,
      tech: ['HTML', 'CSS', 'JavaScript'],
      roadmap: [
        'عمل array من الأسئلة والإجابات',
        'اعرض سؤال واحد في كل مرة',
        'احسب الدرجة لما المستخدم يجاوب',
        'اعرض النتيجة في الآخر',
        'اضف progress bar'
      ],
      tips: 'ده المشروع الأحسن تبقى به portfolio بيسمع حاجة!'
    },

    // Junior Projects
    {
      id: 'p-ecommerce-ui',
      level: 'junior',
      emoji: '🏪',
      title: 'واجهة متجر إلكتروني',
      desc: 'اعمل واجهة متجر كاملة بـ React/Vue. منتجات، سلة تسوق، فلترة، وتفاصيل المنتج.',
      xp: 400,
      tech: ['React/Vue', 'CSS/Tailwind'],
      roadmap: [
        'اعمل components: ProductCard, Cart, Filter',
        'استخدم useState/ref لإدارة الـ Cart',
        'اعمل صفحة تفاصيل المنتج',
        'اضف فلترة حسب الكاتيجوري والسعر',
        'اضف حسبة Total في الـ Cart'
      ],
      tips: 'استخدم fake data أول ما تبدأ، بعدين كملها مع API حقيقي.'
    },
    {
      id: 'p-blog',
      level: 'junior',
      emoji: '📝',
      title: 'منصة مدونة',
      desc: 'اعمل تطبيق مدونة بـ React/Next.js. قراءة مقالات، تفاصيل مقال، وبحث.',
      xp: 450,
      tech: ['React', 'Next.js'],
      roadmap: [
        'عمل صفحة home مع قائمة المقالات',
        'اعمل Dynamic routing لصفحة تفاصيل المقال',
        'اضف وظيفة البحث',
        'اعمل Categories filtering',
        'استخدم SSG مع getStaticProps'
      ],
      tips: 'استخدم MDX لو حابب تكتب المقالات بـ Markdown.'
    },
    {
      id: 'p-dashboard',
      level: 'junior',
      emoji: '📊',
      title: 'Dashboard تحليلات',
      desc: 'اعمل dashboard مع charts وإحصاءات وبيانات حقيقية من API.',
      xp: 500,
      tech: ['React', 'Chart.js', 'TailwindCSS'],
      roadmap: [
        'اعمل Sidebar navigation',
        'اضف Charts (Line, Bar, Pie)',
        'اعمل cards للـ KPIs',
        'اضف تصفية حسب التاريخ',
        'اعمل Dark mode'
      ],
      tips: 'استخدم Recharts أو Chart.js — كلاهم سهل مع React.'
    },
    {
      id: 'p-chat-ui',
      level: 'junior',
      emoji: '💬',
      title: 'واجهة شات',
      desc: 'اعمل واجهة شات زي WhatsApp. محادثات، رسائل، وإرسال وستقبال.',
      xp: 450,
      tech: ['React', 'CSS'],
      roadmap: [
        'اعمل Sidebar بقائمة المحادثات',
        'اعمل Chat area مع الرسائل',
        'اضف input لإرسال رسائل',
        'ميّز بين رسائلك ورسائل الطرف التاني',
        'اضف timestamps للرسائل'
      ],
      tips: 'اعمل الـ UI الأول مع بيانات وهمية قبل ما تفكر في Real-time.'
    },

    // Senior Projects
    {
      id: 'p-fullstack-auth',
      level: 'senior',
      emoji: '🔐',
      title: 'نظام Authentication كامل',
      desc: 'نظام تسجيل دخول كامل مع JWT، refresh tokens، protected routes، وإدارة جلسات.',
      xp: 800,
      tech: ['React', 'Node.js', 'PostgreSQL', 'JWT'],
      roadmap: [
        'Backend: endpoints للتسجيل والدخول',
        'JWT access وrefresh tokens',
        'Protected Routes في الـ Frontend',
        'حفظ آمن للـ tokens',
        'Logout وexpiry handling'
      ],
      tips: 'ده المشروع اللي هيمييزك في أي interview.'
    },
    {
      id: 'p-social',
      level: 'senior',
      emoji: '🌐',
      title: 'شبكة اجتماعية مصغرة',
      desc: 'تطبيق Social Media فيه بوستات، لايكات، كومنتات، ومتابعة مستخدمين.',
      xp: 1000,
      tech: ['Next.js', 'Node.js', 'PostgreSQL', 'Socket.io'],
      roadmap: [
        'نظام مستخدمين مع profiles',
        'نشر بوستات مع صور',
        'نظام لايكات وكومنتات',
        'متابعة واقتراحات',
        'Real-time notifications بـ WebSockets'
      ],
      tips: 'ابدأ بـ MVP (أبسط نسخة) وبعدين أضف الـ features.'
    },
    {
      id: 'p-saas',
      level: 'senior',
      emoji: '💎',
      title: 'SaaS Product مصغر',
      desc: 'اعمل micro-SaaS product كامل مع نظام اشتراك، payment، وdashboard.',
      xp: 1200,
      tech: ['Next.js', 'Stripe', 'PostgreSQL', 'Prisma'],
      roadmap: [
        'Landing page احترافية',
        'Authentication وUser management',
        'Stripe integration للدفع',
        'User dashboard',
        'Deployment على Vercel'
      ],
      tips: 'اختار problem حقيقي وتوجد له حل. الـ execution أهم من الـ idea.'
    }
  ]
};
