/* ===========================
   Data — Course Lessons (HTML / CSS / JS)
   =========================== */
const DataCourses = {
  tracks: {
    html: {
      id: 'html',
      title: 'HTML',
      emoji: '🏷️',
      desc: 'الهيكل الأساسي لكل موقع ويب',
      color: '#e34c26',
      quizId: 'html-css',
      xpTotal: 600,
      weeks: [
        {
          id: 'w1',
          title: 'الأسبوع الأول — الأساسيات والهيكل',
          motto: 'سمي الله وانزل بالفرشة',
          lessons: [
            {
              id: 'l1',
              title: 'مفهوم الـ HTML وليه بنبدأ بيها',
              xp: 30,
              content: `<p>الـ HTML هي الطوب الأحمر العريان اللي بتبني بيه أي موقع. اختصارها HyperText Markup Language، ومعناها إنها لغة توصيف وترميز، مش لغة برمجة زي ما ناس كتير بتقول.</p>
<p>كل موقع على الإنترنت من أبسط الصفحات لأكبر المواقع بيبدأ بـ HTML. هي بتقول للمتصفح: "إيه هو المحتوى وإيه هو شكل الهيكل."</p>
<h3>ليه بنبدأ بـ HTML؟</h3>
<p>لأنها القاعدة. زي ما البنا لازم يعرف يرفع طوب قبل ما يعمل ديكور، أنت كمطور لازم تفهم HTML قبل CSS وقبل JavaScript.</p>`,
              proTip: 'HTML مش لغة برمجة — هي لغة توصيف. متخليش حد يصحح عليك!',
              code: `<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n  <meta charset="UTF-8">\n  <title>أول صفحة</title>\n</head>\n<body>\n  <h1>أهلاً يا وحش!</h1>\n</body>\n</html>`,
              codeLang: 'html'
            },
            {
              id: 'l2',
              title: 'وسوم الفتح والقفل وهيكل الصفحة',
              xp: 30,
              content: `<p>الـ HTML بتشتغل بمبدأ التاج المفتوح والتاج المقفول. كل عنصر عندك ليه وسم بيفتحه ووسم بيقفله.</p>
<p>لو نسيت تقفل التاج، الموقع هيضرب في وشك والتأثير هيسرح على الصفحة كلها!</p>
<h3>هيكل أي صفحة HTML</h3>
<p>كل صفحة HTML لازم يكون فيها: DOCTYPE، وتاج html، وجواه head وbody.</p>`,
              proTip: 'استخدم Emmet في VS Code — اكتب ! واضغط Tab وهيجبلك الهيكل كامل في ثانية!',
              code: `<!-- وسم مفتوح ومقفول -->\n<p>ده نص جوه باراغراف</p>\n\n<!-- وسم self-closing -->\n<img src="صورة.jpg" alt="وصف الصورة" />\n<input type="text" />`,
              codeLang: 'html'
            },
            {
              id: 'l3',
              title: 'العناوين والبراغرافات والنصوص',
              xp: 30,
              content: `<p>العناوين في HTML بتتراوح من h1 (الأكبر والأهم) لـ h6 (الأصغر)، وبنستخدمهم لتنظيم المحتوى بشكل هيكلي.</p>
<h3>وسوم النصوص الأساسية</h3>
<p>عندك مجموعة وسوم مهمة للتحكم في النص: strong للتغميق المهم، em للمائل، u لتسطير، del للمشطوب، code للكود.</p>`,
              proTip: 'استخدم h1 مرة واحدة بس في الصفحة — ده مهم لـ SEO جداً!',
              code: `<h1>عنوان رئيسي</h1>\n<h2>عنوان فرعي</h2>\n<h3>عنوان أصغر</h3>\n<p>ده باراجراف عادي</p>\n<p>ده نص <strong>مهم جداً</strong> وده <em>مائل</em></p>\n<p>ده <u>تحته خط</u> وده <del>مشطوب</del></p>`,
              codeLang: 'html'
            },
            {
              id: 'l4',
              title: 'الـ Attributes وخصائص العناصر',
              xp: 30,
              content: `<p>الـ Attributes هي معلومات إضافية بتحطها جوه التاج عشان تدي العنصر خصائص أكتر. كل Attribute بيتكون من اسم وقيمة.</p>
<h3>أهم الـ Attributes</h3>
<p>id: معرف فريد للعنصر (مفيش اتنين بنفس الـ id في صفحة واحدة). class: للتصنيف والتنسيق بـ CSS. style: لتنسيق مباشر. title: تلميح يظهر عند التحويم.</p>`,
              proTip: 'الـ id لازم يكون فريد في كل الصفحة — زي رقم البطاقة بالظبط!',
              code: `<p id="intro" class="highlight" style="color:red">\n  ده باراجراف بـ id وclass\n</p>\n<a href="https://google.com" target="_blank" title="افتح جوجل">\n  اضغط هنا\n</a>`,
              codeLang: 'html'
            }
          ]
        },
        {
          id: 'w2',
          title: 'الأسبوع الثاني — الروابط والميديا والجداول',
          motto: 'الروابط والميديا والجداول',
          lessons: [
            {
              id: 'l5',
              title: 'الروابط والـ Links',
              xp: 40,
              content: `<p>الروابط هي قلب الويب. بدون روابط، ماكانش في حاجة اسمها شبكة إنترنت! الوسم المستخدم هو a مع الـ attribute href.</p>
<h3>أنواع الروابط</h3>
<p>روابط خارجية تودي لمواقع تانية، روابط داخلية تربط صفحات موقعك ببعضها، وروابط anchor تودي لجزء معين في نفس الصفحة.</p>`,
              proTip: 'دايماً استخدم target="_blank" للروابط الخارجية عشان الصفحة متتغيرش للمستخدم.',
              code: `<!-- رابط خارجي -->\n<a href="https://google.com" target="_blank">جوجل</a>\n\n<!-- رابط داخلي -->\n<a href="about.html">عن الموقع</a>\n\n<!-- رابط Anchor -->\n<a href="#section2">اذهب لـ Section 2</a>`,
              codeLang: 'html'
            },
            {
              id: 'l6',
              title: 'الصور والـ Images',
              xp: 40,
              content: `<p>إضافة الصور بسيطة — بتستخدم وسم img مع src للمسار وalt لوصف الصورة. الصورة عنصر self-closing مش محتاجة وسم قفل.</p>
<h3>أهمية الـ alt</h3>
<p>الـ alt مهم لثلاث حاجات: لو الصورة مظهرتش، لقارئات الشاشة للمكفوفين، ولـ SEO.</p>`,
              proTip: 'استخدم دايماً alt وصفي — مش "صورة" بس، قول "صورة رجل بيكتب كود على لابتوب".',
              code: `<!-- صورة من فولدر محلي -->\n<img src="images/hero.jpg" alt="صورة البانر الرئيسي" width="600" height="400">\n\n<!-- صورة من رابط خارجي -->\n<img src="https://picsum.photos/300/200" alt="صورة عشوائية">`,
              codeLang: 'html'
            },
            {
              id: 'l7',
              title: 'القوائم — Lists',
              xp: 40,
              content: `<p>القوائم بتنظم المحتوى بشكل هيكلي. عندنا نوعين أساسيين: الـ Ordered List (مرتبة بأرقام) والـ Unordered List (غير مرتبة بنقط).</p>`,
              proTip: 'القوائم مش بس للشكل — هي مهمة لـ Accessibility وlive السيرش إنجين.',
              code: `<!-- قائمة مرتبة -->\n<ol>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ol>\n\n<!-- قائمة غير مرتبة -->\n<ul>\n  <li>الرياضة</li>\n  <li>البرمجة</li>\n  <li>القراءة</li>\n</ul>`,
              codeLang: 'html'
            },
            {
              id: 'l8',
              title: 'الجداول — Tables',
              xp: 40,
              content: `<p>الجداول بتستخدمها لعرض البيانات المنظمة. تتكون من table كـ container، tr للصفوف، th للعناوين، td للخلايا.</p>`,
              proTip: 'متستخدمش الجداول للـ Layout! الجداول بس للداتا الجدولية. استخدم Flexbox أو Grid للـ Layout.',
              code: `<table border="1">\n  <thead>\n    <tr>\n      <th>الاسم</th>\n      <th>اللغة</th>\n      <th>المستوى</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>أحمد</td>\n      <td>JavaScript</td>\n      <td>جونيور</td>\n    </tr>\n    <tr>\n      <td>سارة</td>\n      <td>Python</td>\n      <td>سينيور</td>\n    </tr>\n  </tbody>\n</table>`,
              codeLang: 'html'
            }
          ]
        },
        {
          id: 'w3',
          title: 'الأسبوع الثالث — الفورمات والعناصر التفاعلية',
          motto: 'الاستمارات وعناصر الإدخال',
          lessons: [
            {
              id: 'l9',
              title: 'الفورمات — Forms',
              xp: 50,
              content: `<p>الفورمات هي الطريقة الأساسية لجمع بيانات من المستخدم. كل صفحة تسجيل دخول، أو بحث، أو تواصل — بتستخدم form.</p>
<h3>عناصر الفورم الأساسية</h3>
<p>input لإدخال النصوص والأرقام، textarea لنصوص طويلة، select للقوائم المنسدلة، button للأزرار.</p>`,
              proTip: 'دايماً استخدم label مع كل input — ده مهم لـ Accessibility وبيساعد المستخدم يفهم الحقل.',
              code: `<form action="submit.php" method="POST">\n  <label for="name">الاسم:</label>\n  <input type="text" id="name" name="name" required placeholder="اكتب اسمك">\n\n  <label for="email">البريد:</label>\n  <input type="email" id="email" name="email" required>\n\n  <label for="msg">الرسالة:</label>\n  <textarea id="msg" name="msg" rows="4"></textarea>\n\n  <button type="submit">إرسال</button>\n</form>`,
              codeLang: 'html'
            },
            {
              id: 'l10',
              title: 'أنواع الـ Input المختلفة',
              xp: 50,
              content: `<p>الـ input بيجي في أشكال كتير بناءً على الـ type. كل type بيدي سلوك مختلف وتحقق تلقائي من المدخلات.</p>`,
              proTip: 'استخدم النوع الصح من الـ input — type="email" بيفحص صيغة البريد تلقائياً بدون JavaScript!',
              code: `<input type="text" placeholder="نص عادي">\n<input type="password" placeholder="كلمة سر">\n<input type="email" placeholder="بريد إلكتروني">\n<input type="number" min="1" max="100">\n<input type="date">\n<input type="checkbox" id="agree"> <label for="agree">أوافق</label>\n<input type="radio" name="gender" value="male"> ذكر\n<input type="radio" name="gender" value="female"> أنثى\n<input type="file" accept="image/*">\n<input type="range" min="0" max="100">`,
              codeLang: 'html'
            },
            {
              id: 'l11',
              title: 'العناصر الدلالية — Semantic HTML',
              xp: 60,
              content: `<p>الـ Semantic HTML معناه استخدام العناصر الصح في المكان الصح. بدل ما تحط كل حاجة في div، استخدم العناصر الدلالية اللي بتوصف وظيفتها.</p>
<h3>أهم العناصر الدلالية</h3>
<p>header للترويسة، nav للتنقل، main للمحتوى الرئيسي، article لمحتوى مستقل، section لأقسام، aside للشريط الجانبي، footer للتذييل.</p>`,
              proTip: 'الـ Semantic HTML بيحسن SEO وإمكانية الوصول (Accessibility) بشكل ضخم!',
              code: `<header>\n  <nav>\n    <a href="#home">الرئيسية</a>\n    <a href="#about">من نحن</a>\n  </nav>\n</header>\n\n<main>\n  <article>\n    <h2>مقال مستقل</h2>\n    <p>محتوى المقال...</p>\n  </article>\n  \n  <aside>\n    <p>معلومات جانبية</p>\n  </aside>\n</main>\n\n<footer>\n  <p>حقوق النشر 2025</p>\n</footer>`,
              codeLang: 'html'
            }
          ]
        },
        {
          id: 'w4',
          title: 'الأسبوع الرابع — الوسائط والميديا',
          motto: 'فيديو وصوت وiframe',
          lessons: [
            {
              id: 'l12',
              title: 'الفيديو والصوت',
              xp: 50,
              content: `<p>HTML5 جابت دعم مدمج للفيديو والصوت بدون Flash أو Plugins. بتستخدم وسم video للفيديو وaudio للصوت.</p>`,
              proTip: 'دايماً حط صيغ متعددة (mp4, webm, ogg) عشان تضمن التشغيل في كل المتصفحات.',
              code: `<!-- فيديو -->\n<video width="640" height="360" controls poster="thumbnail.jpg">\n  <source src="video.mp4" type="video/mp4">\n  <source src="video.webm" type="video/webm">\n  متصفحك مش بيدعم الفيديو\n</video>\n\n<!-- صوت -->\n<audio controls>\n  <source src="audio.mp3" type="audio/mpeg">\n  متصفحك مش بيدعم الصوت\n</audio>`,
              codeLang: 'html'
            },
            {
              id: 'l13',
              title: 'الـ iFrame وتضمين المحتوى',
              xp: 50,
              content: `<p>الـ iFrame بيخليك تضمن موقع أو صفحة تانية بالكامل جوه صفحتك. بتستخدمه كتير لتضمين فيديوهات يوتيوب وخرائط جوجل.</p>`,
              proTip: 'من يوتيوب اضغط Share ثم Embed عشان تاخد كود الـ iFrame الصح.',
              code: `<!-- تضمين يوتيوب -->\n<iframe \n  width="560" \n  height="315" \n  src="https://www.youtube.com/embed/VIDEO_ID" \n  allowfullscreen>\n</iframe>\n\n<!-- تضمين خريطة جوجل -->\n<iframe \n  src="https://maps.google.com/maps?q=cairo&output=embed"\n  width="600" \n  height="450">\n</iframe>`,
              codeLang: 'html'
            }
          ]
        }
      ]
    },

    css: {
      id: 'css',
      title: 'CSS',
      emoji: '🎨',
      desc: 'التصميم والألوان والـ Layout',
      color: '#264de4',
      quizId: 'html-css',
      xpTotal: 700,
      weeks: [
        {
          id: 'w1',
          title: 'الأسبوع الأول — الأساسيات',
          motto: 'اربط الحزام وكوباية القهوة في إيدك',
          lessons: [
            {
              id: 'l1',
              title: 'مفهوم الـ CSS وطرق كتابتها',
              xp: 30,
              content: `<p>الـ CSS اختصار Cascading Style Sheets، وهي اللي بتخلي الموقع حلو. بدون CSS، كل المواقع هتبقى زي Word Document عادي.</p>
<h3>ثلاث طرق لكتابة CSS</h3>
<p>Inline: جوه التاج نفسه. Internal: جوه وسم style في الـ head. External: ملف خارجي منفصل بامتداد .css — وده الأفضل دايماً.</p>`,
              proTip: 'دايماً استخدم الـ External CSS — ده بيخليك تعدل تصميم كل الموقع من مكان واحد!',
              code: `/* External CSS (style.css) */\nh1 {\n  color: #6c63ff;\n  font-size: 2rem;\n  text-align: center;\n}`,
              codeLang: 'css'
            },
            {
              id: 'l2',
              title: 'الـ Selectors والاستهداف',
              xp: 30,
              content: `<p>الـ Selectors هي الطريقة اللي بتستهدف بيها العناصر في CSS. عندك أنواع كتير من الـ Selectors لكل موقف.</p>`,
              proTip: 'Specificity (التخصيص) بيحدد أي CSS بياخد الأولوية. id أقوى من class اللي أقوى من العنصر.',
              code: `/* استهداف بالعنصر */\np { color: gray; }\n\n/* استهداف بالكلاس */\n.highlight { background: yellow; }\n\n/* استهداف بالـ ID */\n#header { font-size: 2rem; }\n\n/* استهداف متعدد */\nh1, h2, h3 { font-family: 'Cairo', sans-serif; }\n\n/* استهداف الأبناء */\n.card p { color: #888; }\n\n/* Pseudo-class */\nbutton:hover { background: #6c63ff; color: white; }`,
              codeLang: 'css'
            },
            {
              id: 'l3',
              title: 'الألوان وطرق تعريفها',
              xp: 30,
              content: `<p>في CSS عندك طرق متعددة لتعريف الألوان: الاسم (red)، هيكس (#ff0000)، rgb(255,0,0)، وhsl. كل طريقة ليها استخدامات.</p>`,
              proTip: 'استخدم CSS Variables للألوان عشان تقدر تغير ثيم كل الموقع في سطر واحد!',
              code: `:root {\n  --primary: #6c63ff;\n  --text: #1a1a2e;\n  --bg: #f0f4ff;\n}\n\nbody {\n  background: var(--bg);\n  color: var(--text);\n}\n\n.btn {\n  background: var(--primary);\n  color: white;\n}`,
              codeLang: 'css'
            },
            {
              id: 'l4',
              title: 'الـ Box Model — عصب الـ CSS',
              xp: 40,
              content: `<p>الـ Box Model هو المبدأ الأساسي اللي بيشتغل عليه CSS. كل عنصر هو صندوق بيتكون من: Content، Padding، Border، Margin.</p>
<h3>التفاصيل</h3>
<p>Content: المحتوى نفسه. Padding: المسافة الداخلية (من الكونتنت للـ border). Border: الإطار. Margin: المسافة الخارجية (بين العنصر والعناصر التانية).</p>`,
              proTip: 'اعمل * { box-sizing: border-box; } في أول ملف CSS بتاعك — هيوفر عليك وجع دماغ كتير في الحسابات!',
              code: `* {\n  box-sizing: border-box; /* مهم جداً! */\n}\n\n.card {\n  width: 300px;\n  padding: 20px;       /* داخلي */\n  border: 2px solid #ddd;\n  margin: 16px;        /* خارجي */\n  border-radius: 12px; /* حواف دايرية */\n}`,
              codeLang: 'css'
            }
          ]
        },
        {
          id: 'w2',
          title: 'الأسبوع الثاني — الـ Flexbox',
          motto: 'سحر رص العناصر',
          lessons: [
            {
              id: 'l5',
              title: 'الـ Flexbox — مقدمة',
              xp: 60,
              content: `<p>الـ Flexbox حل مشكلة رص العناصر اللي كانت كابوس لفترة طويلة. بتفعله بـ display: flex على الـ parent، وتتحكم في كل حاجة جواه.</p>`,
              proTip: 'اتذكر: flex properties بتتحكم فيها في الـ parent (container)، مش في الـ children مباشرة (إلا align-self وflex وflex-grow).',
              code: `.container {\n  display: flex;\n  justify-content: center;  /* أفقي */\n  align-items: center;       /* رأسي */\n  gap: 16px;                 /* مسافة بين العناصر */\n  flex-wrap: wrap;           /* ينزل لسطر جديد لو ضاق */\n}\n\n.item {\n  flex: 1; /* بياخد مساحة متساوية */\n}`,
              codeLang: 'css'
            },
            {
              id: 'l6',
              title: 'الـ Flexbox — خصائص متقدمة',
              xp: 60,
              content: `<p>بعد ما فهمت الأساسيات، جي نشوف الخصائص المتقدمة اللي بتديك تحكم كامل في الـ Layout.</p>`,
              proTip: 'Flexbox Froggy هي أحسن لعبة تعلم بيها الـ Flexbox — ابحث عنها على النت!',
              code: `.container {\n  display: flex;\n  flex-direction: row;        /* row | column */\n  justify-content: space-between; /* المحور الرئيسي */\n  align-items: stretch;       /* المحور العرضي */\n  flex-wrap: wrap;\n}\n\n.item {\n  flex-grow: 1;    /* يكبر لو في مساحة */\n  flex-shrink: 1;  /* يصغر لو ما في مساحة */\n  flex-basis: 200px; /* الحجم الابتدائي */\n  /* اختصار: flex: 1 1 200px; */\n  align-self: flex-end; /* يخالف الـ parent */\n  order: 2; /* ترتيب العنصر */\n}`,
              codeLang: 'css'
            },
            {
              id: 'l7',
              title: 'الـ Grid — الشبكة الاحترافية',
              xp: 70,
              content: `<p>الـ CSS Grid هو أقوى نظام layout في CSS. بيخليك تتحكم في الصفوف والأعمدة بشكل ثنائي الأبعاد.</p>`,
              proTip: 'استخدم fr (fraction) بدل البيكسل في الـ Grid عشان العناصر تتوزع بنسب تلقائياً.',
              code: `.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr); /* 3 أعمدة متساوية */\n  grid-template-rows: auto;\n  gap: 20px;\n}\n\n/* محتوى يمتد لعمودين */\n.featured {\n  grid-column: span 2;\n}\n\n/* شبكة ذكية */\n.auto-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));\n  gap: 16px;\n}`,
              codeLang: 'css'
            }
          ]
        },
        {
          id: 'w3',
          title: 'الأسبوع الثالث — Responsive والأنيميشن',
          motto: 'موقعك على كل شاشة',
          lessons: [
            {
              id: 'l8',
              title: 'الـ Media Queries والـ Responsive',
              xp: 80,
              content: `<p>الـ Media Queries بتخليك تكتب CSS مختلف لشاشات مختلفة. دي اللي بتخلي موقعك يشتغل على الموبايل والتابلت واللابتوب.</p>`,
              proTip: 'Mobile First! ابدأ بتصميم الموبايل الأول، وبعدين وسّع للشاشات الأكبر. ده أفضل للـ Performance والـ SEO.',
              code: `/* Mobile First — الأساسي للموبايل */\n.container {\n  padding: 16px;\n}\n\n.grid {\n  display: grid;\n  grid-template-columns: 1fr; /* عمود واحد */\n}\n\n/* Tablet فأكبر */\n@media (min-width: 768px) {\n  .grid {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n\n/* Desktop */\n@media (min-width: 1024px) {\n  .container {\n    max-width: 1200px;\n    margin: 0 auto;\n    padding: 24px;\n  }\n  .grid {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}`,
              codeLang: 'css'
            },
            {
              id: 'l9',
              title: 'الـ Transitions والـ Animations',
              xp: 80,
              content: `<p>الأنيميشن بتحول موقعك من مجرد صفحات لتجربة تفاعلية. CSS بيديك transition للتأثيرات البسيطة، وanimation لتحكم كامل.</p>`,
              proTip: 'Animate فقط opacity وtransform (translate, scale, rotate) — دول ما بيسببوش Reflow وموقعك هيبقى سريع.',
              code: `/* Transition بسيطة */\n.btn {\n  background: #6c63ff;\n  transition: all 0.25s ease;\n}\n.btn:hover {\n  background: #4f46e5;\n  transform: translateY(-3px);\n  box-shadow: 0 8px 20px rgba(108,99,255,0.4);\n}\n\n/* Animation كاملة */\n@keyframes fadeIn {\n  from { opacity: 0; transform: translateY(20px); }\n  to   { opacity: 1; transform: translateY(0); }\n}\n\n.card {\n  animation: fadeIn 0.4s ease forwards;\n}`,
              codeLang: 'css'
            }
          ]
        }
      ]
    },

    js: {
      id: 'js',
      title: 'JavaScript',
      emoji: '⚡',
      desc: 'روح الويب التفاعلي الحديث',
      color: '#f0db4f',
      quizId: 'js-basics',
      xpTotal: 1000,
      weeks: [
        {
          id: 'w1',
          title: 'الأسبوع الأول — الأساسيات',
          motto: 'دخلة عالم الديناميكية',
          lessons: [
            {
              id: 'l1',
              title: 'مفهوم JavaScript وبيئة العمل',
              xp: 30,
              content: `<p>JavaScript هي لغة البرمجة الوحيدة اللي المتصفح بيفهمها مباشرة. بتخلي الموقع يتفاعل مع المستخدم، تتحدث الصفحة بدون Refresh، وتتكلم مع APIs.</p>
<h3>ليه JavaScript؟</h3>
<p>هي اللغة الوحيدة اللي تقدر بيها تعمل Frontend وBackend (Node.js) وموبايل (React Native) وDeskTop App (Electron).</p>`,
              proTip: 'JavaScript وJava مش نفس الحاجة خالص! زي ما الكار والكارتون مش نفس الحاجة.',
              code: `// Console.log - أهم أداة عندك\nconsole.log("أهلاً يا وحش!");\nconsole.log(42);\nconsole.log([1, 2, 3]);\nconsole.log({ name: "أحمد", age: 25 });`,
              codeLang: 'javascript'
            },
            {
              id: 'l2',
              title: 'المتغيرات — Variables',
              xp: 40,
              content: `<p>المتغيرات هي صناديق بتخزن فيها البيانات. في الـ Modern JavaScript عندك let وconst. ابعد عن var لأنها بتسبب مشاكل.</p>
<h3>متى تستخدم إيه؟</h3>
<p>const للقيم الثابتة اللي مش هتتغير (الاسم، الـ URL). let للقيم اللي ممكن تتغير (الـ Counter، الـ Input).</p>`,
              proTip: 'استخدم const دايماً افتراضياً، وبس لما تحتاج تغير القيمة غيّر لـ let.',
              code: `// const - ثابتة\nconst name = "أحمد";\nconst MAX_USERS = 100;\nconst PI = 3.14;\n\n// let - متغيرة\nlet score = 0;\nlet isLoggedIn = false;\nlet currentPage = 1;\n\n// أنواع البيانات\nconst str = "نص";\nconst num = 42;\nconst bool = true;\nconst arr = [1, 2, 3];\nconst obj = { id: 1, name: "أحمد" };\nconst nothing = null;\nlet notDefined; // undefined`,
              codeLang: 'javascript'
            },
            {
              id: 'l3',
              title: 'الدوال — Functions',
              xp: 50,
              content: `<p>الدوال هي وحدات كود قابلة لإعادة الاستخدام. بدلاً من كتابة نفس الكود 10 مرات، بتكتبه مرة واحدة في function وبتناديه كل ما تريد.</p>`,
              proTip: 'الـ Arrow Functions مش بس أقصر — بيها سلوك مختلف للـ this. افهم الفرق كويس!',
              code: `// Function Declaration\nfunction greet(name) {\n  return "أهلاً يا " + name + "!";\n}\n\n// Function Expression\nconst double = function(x) {\n  return x * 2;\n};\n\n// Arrow Function (الأحدث والأنظف)\nconst add = (a, b) => a + b;\nconst square = x => x * x;\n\n// Arrow مع body\nconst greetUser = (name, age) => {\n  const msg = \`أهلاً \${name}، عندك \${age} سنة\`;\n  return msg;\n};\n\nconsole.log(greet("سارة"));\nconsole.log(add(5, 3));`,
              codeLang: 'javascript'
            },
            {
              id: 'l4',
              title: 'الشروط والحلقات',
              xp: 50,
              content: `<p>الشروط بتتحكم في منطق البرنامج (لو كده اعمل ده، لو كده تاني اعمل ده). الحلقات بتكرر الكود عدد محدد من المرات.</p>`,
              proTip: 'استخدم Ternary Operator للشروط البسيطة — بيخلي الكود أنظف وأقصر.',
              code: `// If/Else\nconst score = 75;\nif (score >= 90) {\n  console.log("ممتاز!");\n} else if (score >= 70) {\n  console.log("جيد جداً!");\n} else {\n  console.log("حاول تاني");\n}\n\n// Ternary\nconst result = score >= 70 ? "ناجح" : "راسب";\n\n// For loop\nfor (let i = 0; i < 5; i++) {\n  console.log("الدورة رقم " + i);\n}\n\n// forEach على Array\nconst langs = ["HTML", "CSS", "JS"];\nlangs.forEach(lang => console.log(lang));\n\n// while\nlet count = 0;\nwhile (count < 3) {\n  console.log(count++);\n}`,
              codeLang: 'javascript'
            }
          ]
        },
        {
          id: 'w2',
          title: 'الأسبوع الثاني — الـ DOM والتفاعل',
          motto: 'خلي الصفحة تتحرك',
          lessons: [
            {
              id: 'l5',
              title: 'الـ DOM والتحكم في الصفحة',
              xp: 70,
              content: `<p>الـ DOM (Document Object Model) هو تمثيل HTML كـ objects في الذاكرة. JavaScript بتتعامل معاه عشان تغير الصفحة ديناميكياً.</p>`,
              proTip: 'querySelector أقوى من getElementById وgetElementsByClassName — بيقدر يستخدم أي CSS Selector.',
              code: `// اختيار عناصر\nconst title = document.querySelector('h1');\nconst buttons = document.querySelectorAll('.btn');\nconst form = document.getElementById('myForm');\n\n// تغيير المحتوى\ntitle.textContent = "عنوان جديد";\ntitle.innerHTML = "<span>عنوان</span> جديد";\n\n// تغيير الـ CSS\ntitle.style.color = "#6c63ff";\ntitle.style.fontSize = "2rem";\n\n// الكلاسات\ntitle.classList.add("highlight");\ntitle.classList.remove("old-class");\ntitle.classList.toggle("dark");`,
              codeLang: 'javascript'
            },
            {
              id: 'l6',
              title: 'الأحداث — Events',
              xp: 70,
              content: `<p>الأحداث هي اللي بتخلي الصفحة تتفاعل مع المستخدم. كليك، كتابة، تحريك الماوس، تحميل الصفحة — كلها أحداث بتستمع ليها وبتعمل حاجة لما تحصل.</p>`,
              proTip: 'استخدم addEventListener بدل onclick في الـ HTML — أنظف وبتقدر تحذف الـ listener لو محتاج.',
              code: `const btn = document.querySelector('#myBtn');\n\n// استمع للـ click\nbtn.addEventListener('click', function(event) {\n  console.log("اتضغط الزرار!");\n  console.log(event.target); // العنصر اللي اتضغط\n});\n\n// Arrow function\nbtn.addEventListener('click', (e) => {\n  e.preventDefault(); // وقف السلوك الافتراضي\n  btn.textContent = "اتضغط!";\n  btn.style.background = "green";\n});\n\n// أنواع الأحداث\ndocument.addEventListener('keydown', e => {\n  if (e.key === 'Enter') console.log("Enter اتضغطت!");\n});\n\nwindow.addEventListener('resize', () => {\n  console.log("حجم الشاشة اتغير");\n});`,
              codeLang: 'javascript'
            },
            {
              id: 'l7',
              title: 'الـ Arrays والطرق المهمة',
              xp: 70,
              content: `<p>الـ Arrays من أهم الهياكل في JavaScript. عندك طرق (methods) كتير عليها، لكن الأهم هم: map، filter، reduce، find، some، every.</p>`,
              proTip: 'map و filter و reduce بيرجعوا Array جديدة من غير ما يغيروا الأصلية — ده يُسمى Immutability!',
              code: `const devs = [\n  { name: "أحمد", level: "junior", salary: 8000 },\n  { name: "سارة", level: "senior", salary: 15000 },\n  { name: "محمود", level: "junior", salary: 9000 },\n];\n\n// map - حوّل كل عنصر\nconst names = devs.map(d => d.name);\n// ["أحمد", "سارة", "محمود"]\n\n// filter - فلتر بشرط\nconst juniors = devs.filter(d => d.level === "junior");\n// [{أحمد}, {محمود}]\n\n// find - أول نتيجة مطابقة\nconst senior = devs.find(d => d.level === "senior");\n// {سارة}\n\n// reduce - تراكم قيمة\nconst totalSalary = devs.reduce((acc, d) => acc + d.salary, 0);\n// 32000\n\n// some - هل في عنصر مطابق؟\nconst hasSenior = devs.some(d => d.level === "senior"); // true\n\n// every - كلهم مطابقين؟\nconst allJuniors = devs.every(d => d.level === "junior"); // false`,
              codeLang: 'javascript'
            }
          ]
        },
        {
          id: 'w3',
          title: 'الأسبوع الثالث — الـ Async وAPIs',
          motto: 'التعامل مع السيرفر والبيانات',
          lessons: [
            {
              id: 'l8',
              title: 'الـ Promises والـ Async/Await',
              xp: 90,
              content: `<p>الـ Async (غير المتزامن) هو مفهوم مهم جداً في JavaScript. لما بتطلب داتا من API، الكود مش بيستنى — بيكمل تنفيذه. الـ Promises والـ async/await بيخلوا التعامل مع ده أسهل.</p>`,
              proTip: 'دايماً حط try/catch مع async/await عشان تتعامل مع الـ Errors بشكل صح.',
              code: `// Promises\nfetch('https://api.example.com/users')\n  .then(response => response.json())\n  .then(data => console.log(data))\n  .catch(error => console.error(error));\n\n// Async/Await (الأوضح والأحسن)\nasync function getUsers() {\n  try {\n    const response = await fetch('https://jsonplaceholder.typicode.com/users');\n    const users = await response.json();\n    console.log(users);\n    return users;\n  } catch (error) {\n    console.error("غلط جه:", error);\n  }\n}\n\ngetUsers();`,
              codeLang: 'javascript'
            },
            {
              id: 'l9',
              title: 'الـ Objects والـ Destructuring',
              xp: 80,
              content: `<p>الـ Objects هي الطريقة الأساسية لتنظيم البيانات في JavaScript. الـ Destructuring بيخليك تستخرج القيم بطريقة أنيقة.</p>`,
              proTip: 'استخدم Spread Operator (...) عشان تنسخ أو تدمج Objects وArrays بدون ما تغير الأصل.',
              code: `const user = {\n  name: "أحمد",\n  age: 25,\n  skills: ["JS", "React"],\n  address: { city: "القاهرة" }\n};\n\n// Destructuring\nconst { name, age } = user;\nconst { city } = user.address;\nconst [first, second] = user.skills;\n\nconsole.log(name); // أحمد\nconsole.log(city); // القاهرة\nconsole.log(first); // JS\n\n// Spread\nconst updatedUser = { ...user, age: 26, level: "senior" };\nconst moreSkills = [...user.skills, "Node.js"];\n\n// Default values\nconst { name: n, salary = 10000 } = user;`,
              codeLang: 'javascript'
            },
            {
              id: 'l10',
              title: 'الـ LocalStorage وتخزين البيانات',
              xp: 80,
              content: `<p>الـ LocalStorage بيخليك تخزن بيانات في المتصفح وتفضل موجودة حتى لو أقفل الصفحة. بيستخدم key-value pairs وبيخزن Strings بس.</p>`,
              proTip: 'دايماً استخدم JSON.stringify لما تخزن Objects وJSON.parse لما تجيبها تاني.',
              code: `// تخزين\nlocalStorage.setItem('name', 'أحمد');\nlocalStorage.setItem('user', JSON.stringify({ name: 'أحمد', age: 25 }));\n\n// استرجاع\nconst name = localStorage.getItem('name');\nconst user = JSON.parse(localStorage.getItem('user'));\n\n// حذف\nlocalStorage.removeItem('name');\nlocalStorage.clear(); // يمسح كل حاجة\n\n// فحص إذا موجود\nconst theme = localStorage.getItem('theme') || 'dark';`,
              codeLang: 'javascript'
            }
          ]
        },
        {
          id: 'w4',
          title: 'الأسبوع الرابع — الـ ES6+ والمفاهيم المتقدمة',
          motto: 'كود أنظف وأسرع',
          lessons: [
            {
              id: 'l11',
              title: 'الـ Classes والـ OOP',
              xp: 90,
              content: `<p>الـ Classes في JavaScript هي طريقة لتنظيم الكود بأسلوب OOP (Object-Oriented Programming). بتساعدك تعمل templates لعناصر متشابهة.</p>`,
              proTip: 'الـ Classes في JS هي Syntactic Sugar فوق الـ Prototypes — فهم الـ Prototypes بيخليك تفهم الـ Classes أعمق.',
              code: `class Developer {\n  constructor(name, level) {\n    this.name = name;\n    this.level = level;\n    this.skills = [];\n  }\n\n  addSkill(skill) {\n    this.skills.push(skill);\n    return this; // للـ chaining\n  }\n\n  introduce() {\n    return \`أنا \${this.name}، \${this.level} developer\`;\n  }\n\n  get skillCount() {\n    return this.skills.length;\n  }\n}\n\n// Inheritance\nclass SeniorDev extends Developer {\n  constructor(name) {\n    super(name, 'senior');\n    this.mentees = [];\n  }\n\n  mentor(dev) {\n    this.mentees.push(dev);\n  }\n}\n\nconst ahmed = new SeniorDev('أحمد');\nahmed.addSkill('React').addSkill('Node.js');\nconsole.log(ahmed.introduce());`,
              codeLang: 'javascript'
            },
            {
              id: 'l12',
              title: 'الـ Modules وتنظيم الكود',
              xp: 90,
              content: `<p>الـ Modules بتخليك تقسم الكود على ملفات منفصلة وتعمل import/export. ده بيحسن تنظيم الكود ويمنع تلوث الـ Global Scope.</p>`,
              proTip: 'استخدم Named Exports لما عندك أكتر من حاجة تـ export، وDefault Export للشيء الأساسي في الملف.',
              code: `// math.js\nexport const add = (a, b) => a + b;\nexport const multiply = (a, b) => a * b;\nexport default function divide(a, b) {\n  return a / b;\n}\n\n// app.js\nimport divide, { add, multiply } from './math.js';\n// أو\nimport * as Math from './math.js';\n\nconsole.log(add(2, 3));       // 5\nconsole.log(Math.multiply(4, 5)); // 20\n\n// Dynamic Import (Lazy Loading)\nconst { add: addFn } = await import('./math.js');`,
              codeLang: 'javascript'
            }
          ]
        }
      ]
    }
  }
};
