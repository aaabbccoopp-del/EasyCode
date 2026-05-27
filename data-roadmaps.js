/* ===========================
   Data — Career Roadmaps & Tracks
   =========================== */
const DataRoadmaps = {
  tracks: [
    {
      id: 'frontend-react',
      emoji: '⚛️',
      title: 'React Developer',
      desc: 'أكتر تراك طلب في السوق المصري والعربي، بتبني تطبيقات ويب احترافية بـ React وNext.js',
      level: 'مبتدئ → جونيور',
      duration: '6-9 شهور',
      avgSalary: '8,000 - 20,000 EGP',
      phases: [
        {
          title: 'المرحلة الأولى — الأساسيات',
          icon: '🏗️',
          duration: '2-3 شهور',
          steps: [
            { title: 'HTML5', desc: 'هيكل الصفحة والـ Semantic HTML', done: false },
            { title: 'CSS3 + Flexbox/Grid', desc: 'التصميم والـ Responsive', done: false },
            { title: 'JavaScript ES6+', desc: 'المنطق والتفاعل وDOM', done: false },
            { title: 'Git & GitHub', desc: 'إدارة الكود والـ Version Control', done: false },
            { title: 'Command Line', desc: 'أساسيات الـ Terminal', done: false }
          ]
        },
        {
          title: 'المرحلة الثانية — React',
          icon: '⚛️',
          duration: '2-3 شهور',
          steps: [
            { title: 'React Basics', desc: 'Components, Props, State', done: false },
            { title: 'React Hooks', desc: 'useState, useEffect, useContext', done: false },
            { title: 'React Router', desc: 'التنقل بين الصفحات', done: false },
            { title: 'State Management', desc: 'Context API أو Redux Toolkit', done: false },
            { title: 'Data Fetching', desc: 'Fetch API, Axios, TanStack Query', done: false }
          ]
        },
        {
          title: 'المرحلة الثالثة — Next.js والاحتراف',
          icon: '🚀',
          duration: '2-3 شهور',
          steps: [
            { title: 'Next.js', desc: 'SSR, SSG, App Router', done: false },
            { title: 'TypeScript', desc: 'Strong Typing مع React', done: false },
            { title: 'Testing', desc: 'Jest, React Testing Library', done: false },
            { title: 'Performance', desc: 'Optimization, Lazy Loading', done: false },
            { title: 'Deployment', desc: 'Vercel, Netlify, CI/CD', done: false }
          ]
        }
      ],
      libraries: [
        { id: 'redux', name: 'Redux Toolkit', emoji: '🔄', desc: 'State Management للتطبيقات الكبيرة' },
        { id: 'zustand', name: 'Zustand', emoji: '🐻', desc: 'State Management خفيف وبسيط' },
        { id: 'tanstack', name: 'TanStack Query', emoji: '🔃', desc: 'إدارة الـ Server State والـ Caching' },
        { id: 'tailwind', name: 'TailwindCSS', emoji: '🎨', desc: 'أسرع طريقة للتصميم' },
        { id: 'framer', name: 'Framer Motion', emoji: '✨', desc: 'أنيميشن احترافي' }
      ]
    },
    {
      id: 'frontend-vue',
      emoji: '💚',
      title: 'Vue.js Developer',
      desc: 'فريمووركس قوي جداً وأسهل في التعلم من React، شائع جداً في الشركات الأوروبية',
      level: 'مبتدئ → جونيور',
      duration: '5-8 شهور',
      avgSalary: '7,000 - 18,000 EGP',
      phases: [
        {
          title: 'المرحلة الأولى — الأساسيات',
          icon: '🏗️',
          duration: '2-3 شهور',
          steps: [
            { title: 'HTML5 + CSS3', desc: 'الأساس الصح', done: false },
            { title: 'JavaScript ES6+', desc: 'المنطق والتفاعل', done: false },
            { title: 'Git', desc: 'Version Control', done: false }
          ]
        },
        {
          title: 'المرحلة الثانية — Vue.js',
          icon: '💚',
          duration: '2-3 شهور',
          steps: [
            { title: 'Vue 3 Composition API', desc: 'الطريقة الحديثة', done: false },
            { title: 'Vue Router', desc: 'التنقل بين الصفحات', done: false },
            { title: 'Pinia', desc: 'State Management الرسمي', done: false },
            { title: 'Nuxt.js', desc: 'SSR مع Vue', done: false }
          ]
        }
      ],
      libraries: [
        { id: 'tailwind', name: 'TailwindCSS', emoji: '🎨', desc: 'أسرع طريقة للتصميم' },
        { id: 'pinia', name: 'Pinia', emoji: '🍍', desc: 'State Management رسمي لـ Vue' }
      ]
    },
    {
      id: 'frontend-angular',
      emoji: '🔴',
      title: 'Angular Developer',
      desc: 'Enterprise-grade framework من Google، مطلوب جداً في شركات الـ Enterprise',
      level: 'متوسط → سينيور',
      duration: '8-12 شهور',
      avgSalary: '12,000 - 30,000 EGP',
      phases: [
        {
          title: 'المرحلة الأولى — الأساسيات',
          icon: '🏗️',
          duration: '3-4 شهور',
          steps: [
            { title: 'HTML + CSS + JS', desc: 'الأساسيات متينة', done: false },
            { title: 'TypeScript', desc: 'مطلوب قبل Angular', done: false },
            { title: 'OOP Concepts', desc: 'Classes, Interfaces', done: false }
          ]
        },
        {
          title: 'المرحلة الثانية — Angular',
          icon: '🔴',
          duration: '4-6 شهور',
          steps: [
            { title: 'Angular Components', desc: 'Structure و Lifecycle', done: false },
            { title: 'Angular Routing', desc: 'Navigation وGuards', done: false },
            { title: 'Services & DI', desc: 'Dependency Injection', done: false },
            { title: 'RxJS', desc: 'Observables وReactive Programming', done: false },
            { title: 'NgRx', desc: 'State Management', done: false }
          ]
        }
      ],
      libraries: [
        { id: 'rxjs', name: 'RxJS', emoji: '🔄', desc: 'Reactive Programming' },
        { id: 'ngrx', name: 'NgRx', emoji: '🏪', desc: 'Redux-like State Management' }
      ]
    }
  ],

  frameworks: [
    { id: 'react', name: 'React', emoji: '⚛️', desc: 'الأكتر طلب في السوق' },
    { id: 'next', name: 'Next.js', emoji: '▲', desc: 'React مع SSR وSEO' },
    { id: 'vue', name: 'Vue.js', emoji: '💚', desc: 'سهل التعلم وقوي' },
    { id: 'angular', name: 'Angular', emoji: '🔴', desc: 'Enterprise & TypeScript' },
    { id: 'nuxt', name: 'Nuxt.js', emoji: '💚', desc: 'Vue مع SSR' }
  ],

  commonQuestions: [
    {
      category: 'عام',
      questions: [
        {
          q: 'إيه الفرق بين Framework وLibrary؟',
          a: 'الـ Library زي jQuery أو Lodash — أنت بتناديها وقتما تريد. الـ Framework زي Angular — هو بيناديك (Inversion of Control). React في المنتصف: هي Library تقنياً بس بتتعامل زي Framework.'
        },
        {
          q: 'إيه الـ REST API؟',
          a: 'REST (Representational State Transfer) هو أسلوب لتصميم الـ APIs. بيستخدم HTTP methods (GET, POST, PUT, DELETE) وbيبعت وبيستقبل JSON. كل endpoint بيعبر عن Resource (users, products, etc.).'
        },
        {
          q: 'إيه الـ CORS وإزاي تحله؟',
          a: 'CORS (Cross-Origin Resource Sharing) هو آلية أمان في المتصفح بتمنع requests من domain لـ domain تاني. الحل: السيرفر يضيف headers مناسبة زي Access-Control-Allow-Origin.'
        },
        {
          q: 'إيه الفرق بين Authentication وAuthorization؟',
          a: 'Authentication: مين أنت؟ (Login). Authorization: مسموحلك بإيه؟ (Permissions). بعد ما تعمل Login (Authentication)، النظام بيحدد مسموحلك تعمل إيه (Authorization).'
        }
      ]
    },
    {
      category: 'JavaScript',
      questions: [
        {
          q: 'إيه الفرق بين null وundefined؟',
          a: 'undefined معناها المتغير اتعمل بس ما اتعملوش قيمة. null معناها القيمة موجودة بس فاضية عن قصد. typeof undefined رجع "undefined"، typeof null رجع "object" (ده bug معروف).'
        },
        {
          q: 'إيه الـ Hoisting في JavaScript؟',
          a: 'الـ Hoisting معناه إن JS بترفع (hoist) تعريفات الـ variables والـ functions لأعلى الـ scope قبل التنفيذ. var بيتشال الإعلان بس مش القيمة، function declarations بتتشال كاملة.'
        },
        {
          q: 'إيه الـ this في JavaScript؟',
          a: 'this بيشاور على الـ execution context الحالي. في Method: هو الـ object. في Function العادية: window في browser. في Arrow Function: بتاخد this من الـ lexical scope. في strict mode: undefined في function.'
        }
      ]
    }
  ]
};
