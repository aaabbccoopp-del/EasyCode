/* ===========================
   Page — Home / Landing
   =========================== */
const PageHome = {
  render() {
    const name = Store.get('name') || 'مطور';
    const xp = Store.get('xp') || 0;
    const onboardingDone = Store.get('onboardingDone');

    Utils.render(`
      <div class="page">
        <!-- Hero -->
        <section class="hero">
          <div class="hero-bg"></div>
          <div class="hero-badge">⚡ إيزي كود — منصة تعليم البرمجة العربية</div>
          <h1>اتعلم البرمجة <span>بالأسلوب المصري</span><br>من الصفر للاحتراف</h1>
          <p>
            مش مجرد كورسات — ده رحلة كاملة بتاخدك من المبتدئ للسينيور
            بمحتوى عربي حقيقي، تحديات، مشاريع، واختبارات بتأكد إنك فهمت!
          </p>
          <div class="hero-actions">
            ${onboardingDone
              ? `<a href="#roadmap" class="btn btn-primary btn-lg">🗺️ كمّل مسارك</a>
                 <a href="#learn" class="btn btn-secondary btn-lg">📚 التعلم</a>`
              : `<a href="#onboarding" class="btn btn-primary btn-lg">🚀 ابدأ رحلتك دلوقتي</a>
                 <a href="#roadmap" class="btn btn-secondary btn-lg">🗺️ شوف الخارطة</a>`
            }
          </div>
          <div class="hero-stats">
            <div class="stat-item"><span class="stat-num">7+</span><span class="stat-label">كورس كامل</span></div>
            <div class="stat-item"><span class="stat-num">40+</span><span class="stat-label">درس تفصيلي</span></div>
            <div class="stat-item"><span class="stat-num">50+</span><span class="stat-label">سؤال اختبار</span></div>
            <div class="stat-item"><span class="stat-num">8+</span><span class="stat-label">تحدي برمجي</span></div>
          </div>
        </section>

        <!-- Features -->
        <section class="features-section">
          <h2 class="section-title">ليه إيزي كود؟</h2>
          <p class="section-subtitle">منصة اتبنت بأسلوب المطور المصري — مباشر، عملي، ومسلي</p>
          <div class="features-grid">
            <div class="feature-card">
              <span class="feature-icon">🗺️</span>
              <div class="feature-title">خارطة طريق واضحة</div>
              <div class="feature-desc">مش هتتاه. بنحطلك مسار واضح من أول ما تبدأ لحد ما توصل لأول وظيفة.</div>
            </div>
            <div class="feature-card">
              <span class="feature-icon">🔒</span>
              <div class="feature-title">نظام المراحل المقفولة</div>
              <div class="feature-desc">عايز تعدي من HTML لـ CSS؟ لازم تجتاز الاختبار الأول. ده بيضمن إنك فاهم مش بس شايف.</div>
            </div>
            <div class="feature-card">
              <span class="feature-icon">⭐</span>
              <div class="feature-title">نظام XP والمستويات</div>
              <div class="feature-desc">كل درس وكل اختبار وكل تحدي بيديك XP. اطلع مستويات وحوّل التعلم لعبة!</div>
            </div>
            <div class="feature-card">
              <span class="feature-icon">💡</span>
              <div class="feature-title">تحديات برمجية بـ 3 مستويات</div>
              <div class="feature-desc">كل تحدي ليه حل بعقلية المبتدئ والجونيور والسينيور. شوف الفرق وتطور معاه.</div>
            </div>
            <div class="feature-card">
              <span class="feature-icon">🎥</span>
              <div class="feature-title">مناهج فيديوهات يوتيوب</div>
              <div class="feature-desc">Timestamps لكل كورس يوتيوب عربي مع ملخص بالعامية المصرية لكل جزء.</div>
            </div>
            <div class="feature-card">
              <span class="feature-icon">🚀</span>
              <div class="feature-title">مشاريع حقيقية</div>
              <div class="feature-desc">مشاريع Beginner وJunior وSenior مع Roadmap كل مشروع خطوة بخطوة.</div>
            </div>
          </div>
        </section>

        <!-- Tracks Preview -->
        <section class="features-section" style="padding-top:0">
          <h2 class="section-title">المسارات المتاحة</h2>
          <p class="section-subtitle">اختار مسارك وانطلق — كلهم بيبدأوا من نفس الأساس</p>
          <div class="track-cards">
            ${DataRoadmaps.tracks.map(t => `
              <div class="track-card" onclick="Router.navigate('roadmap')">
                <span class="track-emoji">${t.emoji}</span>
                <div class="track-name">${t.title}</div>
                <div class="track-desc">${t.desc}</div>
                <span class="track-level">${t.duration}</span>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- CTA -->
        <section style="text-align:center;padding:80px 24px">
          <h2 style="font-size:clamp(1.6rem,4vw,2.2rem);font-weight:900;color:var(--text-heading);margin-bottom:16px">
            جاهز تبدأ؟
          </h2>
          <p style="color:var(--text-muted);margin-bottom:32px;font-size:1rem">
            آلاف المطورين العرب بدأوا رحلتهم من هنا — إنت الجاي!
          </p>
          <a href="#onboarding" class="btn btn-primary btn-lg">🚀 ابدأ دلوقتي مجاناً</a>
        </section>
      </div>
    `);
  }
};
