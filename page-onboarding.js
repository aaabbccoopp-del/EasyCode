/* ===========================
   Page — Onboarding
   =========================== */
const PageOnboarding = {
  state: {
    goal: null,
    experience: null,
    track: null
  },

  render() {
    Utils.render(`
      <div class="page onboarding-wrapper">
        <div class="onboarding">
          <div class="onboarding-header">
            <div style="font-size:3rem;margin-bottom:16px">👋</div>
            <h1 style="font-size:1.8rem;font-weight:900;color:var(--text-heading);margin-bottom:12px">
              أهلاً بيك في إيزي كود!
            </h1>
            <p style="color:var(--text-muted);font-size:1rem;line-height:1.7">
              علشان نبني ليك المسار الصح — محتاجين نعرف عنك شوية
            </p>
          </div>

          <!-- Step 1: Goal -->
          <div class="onboarding-step" id="step1">
            <div class="step-indicator">
              <div class="step-num">1</div>
              <div class="step-title">إيه هدفك من البرمجة؟</div>
            </div>
            <div class="options-grid">
              <div class="option-card" data-goal="job" onclick="PageOnboarding.select('goal','job',this)">
                <span class="option-icon">💼</span>
                <div class="option-label">أشتغل في مجال IT</div>
                <div class="option-desc">بدور على وظيفة كمطور</div>
              </div>
              <div class="option-card" data-goal="freelance" onclick="PageOnboarding.select('goal','freelance',this)">
                <span class="option-icon">🌍</span>
                <div class="option-label">فريلانس من البيت</div>
                <div class="option-desc">أشتغل مع عملاء من أي مكان</div>
              </div>
              <div class="option-card" data-goal="project" onclick="PageOnboarding.select('goal','project',this)">
                <span class="option-icon">🚀</span>
                <div class="option-label">أبني مشروعي الخاص</div>
                <div class="option-desc">عندي فكرة وعايز أنفذها</div>
              </div>
              <div class="option-card" data-goal="learn" onclick="PageOnboarding.select('goal','learn',this)">
                <span class="option-icon">📚</span>
                <div class="option-label">أتعلم للمعرفة</div>
                <div class="option-desc">بحب أتعلم حاجة جديدة</div>
              </div>
            </div>
          </div>

          <!-- Step 2: Experience -->
          <div class="onboarding-step" id="step2">
            <div class="step-indicator">
              <div class="step-num">2</div>
              <div class="step-title">مستواك الحالي في البرمجة؟</div>
            </div>
            <div class="options-grid">
              <div class="option-card" data-exp="zero" onclick="PageOnboarding.select('experience','zero',this)">
                <span class="option-icon">🌱</span>
                <div class="option-label">مبتدئ خالص</div>
                <div class="option-desc">ما شفتش كود قبل كده</div>
              </div>
              <div class="option-card" data-exp="basic" onclick="PageOnboarding.select('experience','basic',this)">
                <span class="option-icon">📖</span>
                <div class="option-label">عارف الأساسيات</div>
                <div class="option-desc">شفت HTML وCSS</div>
              </div>
              <div class="option-card" data-exp="js" onclick="PageOnboarding.select('experience','js',this)">
                <span class="option-icon">⚡</span>
                <div class="option-label">بعرف JavaScript</div>
                <div class="option-desc">كتبت كود JS شغال</div>
              </div>
              <div class="option-card" data-exp="framework" onclick="PageOnboarding.select('experience','framework',this)">
                <span class="option-icon">⚛️</span>
                <div class="option-label">بشتغل بـ Framework</div>
                <div class="option-desc">بستخدم React أو Vue</div>
              </div>
            </div>
          </div>

          <!-- Step 3: Name -->
          <div class="onboarding-step" id="step3">
            <div class="step-indicator">
              <div class="step-num">3</div>
              <div class="step-title">إيه اسمك؟</div>
            </div>
            <div style="margin-bottom:16px">
              <input type="text" class="input-field" id="nameInput" placeholder="اكتب اسمك هنا..." maxlength="30">
            </div>
            <p style="font-size:0.85rem;color:var(--text-muted)">هنشيل اسمك في الـ Profile بتاعك 👤</p>
          </div>

          <!-- Submit -->
          <div style="text-align:center;margin-top:32px">
            <button class="btn btn-primary btn-lg" onclick="PageOnboarding.submit()">
              🚀 ابدأ رحلتك!
            </button>
          </div>
        </div>
      </div>
    `);
  },

  select(key, value, el) {
    const parent = el.parentElement;
    parent.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    PageOnboarding.state[key] = value;
  },

  submit() {
    const nameInput = document.getElementById('nameInput');
    const name = nameInput?.value.trim() || 'مطور جديد';

    if (!PageOnboarding.state.goal) {
      Utils.toast('اختار هدفك الأول!', 'warning');
      return;
    }
    if (!PageOnboarding.state.experience) {
      Utils.toast('اختار مستواك!', 'warning');
      return;
    }

    // Save to store
    Store.patch({
      name,
      onboardingDone: true,
      goal: PageOnboarding.state.goal,
      experience: PageOnboarding.state.experience
    });

    // Set phase based on experience
    const exp = PageOnboarding.state.experience;
    if (exp === 'framework') Store.set('phase', 'framework');
    else if (exp === 'js') Store.set('phase', 'library');
    else Store.set('phase', 'basics');

    // Give welcome XP
    Store.addXp(50);

    Utils.toast(`أهلاً ${name}! 🎉 جبت 50 XP على الانضمام!`, 'success', 3000);
    setTimeout(() => Router.navigate('roadmap'), 1500);
  }
};
