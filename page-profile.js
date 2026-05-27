/* ===========================
   Page — Profile
   =========================== */
const PageProfile = {
  render() {
    const name = Store.get('name') || 'مطور جديد';
    const xp = Store.get('xp') || 0;
    const level = Store.get('level') || 1;
    const streak = Store.get('streak') || 0;
    const badges = Store.get('badges') || [];
    const completedLessons = Object.keys(Store.get('completedLessons') || {}).length;
    const completedProblems = Object.keys(Store.get('completedProblems') || {}).length;
    const completedQuizzes = Object.values(Store.get('completedQuizzes') || {}).filter(q => q.passed).length;
    const completedProjects = Object.keys(Store.get('completedProjects') || {}).length;
    const trackProgress = Store.get('trackProgress') || {};
    const phase = Store.get('phase') || 'basics';
    const chosenLibrary = Store.get('chosenLibrary') || null;
    const chosenFramework = Store.get('chosenFramework') || null;
    const pct = Utils.levelProgressPct(xp, level);

    const allBadges = [
      { id: 'first-lesson', label: 'أول درس', emoji: '📚' },
      { id: 'ten-lessons', label: '10 دروس', emoji: '🔟' },
      { id: 'first-quiz', label: 'أول اختبار', emoji: '✅' },
      { id: 'first-problem', label: 'أول تحدي', emoji: '💡' },
      { id: 'five-problems', label: '5 تحديات', emoji: '🔥' },
      { id: 'xp-500', label: '500 XP', emoji: '⭐' },
      { id: 'xp-2000', label: '2000 XP', emoji: '🌟' },
      { id: 'html-done', label: 'HTML Pro', emoji: '🏷️' }
    ];

    Utils.render(`
      <div class="page profile-page">
        <!-- Hero -->
        <div class="profile-hero">
          <div class="profile-avatar">${Store.get('avatar') || '👨‍💻'}</div>
          <div class="profile-info">
            <div class="profile-name">${name}</div>
            <div class="profile-level">${Components.levelBadge(level)}</div>
            ${Components.xpBar(xp, level)}
            <div style="display:flex;gap:16px;margin-top:8px;flex-wrap:wrap">
              <span style="font-size:0.85rem;color:var(--text-muted)">🔥 ${streak} يوم streak</span>
              <span style="font-size:0.85rem;color:var(--text-muted)">
                📍 المرحلة: ${phase === 'basics' ? 'الأساسيات' : phase === 'library' ? 'المكتبات' : 'الـ Framework'}
              </span>
              ${chosenFramework ? `<span style="font-size:0.85rem;color:var(--primary-light)">⚛️ ${chosenFramework}</span>` : ''}
            </div>
          </div>
          <button class="btn btn-secondary btn-sm" style="align-self:flex-start" onclick="Router.navigate('settings')">
            ⚙️ تعديل
          </button>
        </div>

        <!-- Stats -->
        <div class="stats-row">
          <div class="stat-card">
            <div class="stat-card-num">${Utils.formatXp(xp)}</div>
            <div class="stat-card-label">⭐ XP المكتسب</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-num">${completedLessons}</div>
            <div class="stat-card-label">📚 درس مكتمل</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-num">${completedQuizzes}</div>
            <div class="stat-card-label">✅ اختبار ناجح</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-num">${completedProblems}</div>
            <div class="stat-card-label">💡 تحدي منجز</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-num">${completedProjects}</div>
            <div class="stat-card-label">🚀 مشروع منجز</div>
          </div>
          <div class="stat-card">
            <div class="stat-card-num">${streak}</div>
            <div class="stat-card-label">🔥 أيام streak</div>
          </div>
        </div>

        <!-- Track Progress -->
        <div class="progress-track-section">
          <h2 style="font-size:1.1rem;font-weight:800;color:var(--text-heading);margin-bottom:16px">📊 تقدمك في المسارات</h2>
          ${Object.entries(DataCourses.tracks).map(([id, track]) => {
            const p = trackProgress[id] || 0;
            return `
              <div class="track-progress-item">
                <div class="tp-header">
                  <div class="tp-name">${track.emoji} ${track.title}</div>
                  <div class="tp-pct">${p}%</div>
                </div>
                ${Components.progressBar(p)}
              </div>
            `;
          }).join('')}
        </div>

        <!-- Quizzes Progress -->
        <div class="progress-track-section mt-32">
          <h2 style="font-size:1.1rem;font-weight:800;color:var(--text-heading);margin-bottom:16px">🎯 الاختبارات</h2>
          ${Object.entries(DataQuizzes.quizzes).map(([id, quiz]) => {
            const result = (Store.get('completedQuizzes') || {})[id];
            return `
              <div class="track-progress-item">
                <div class="tp-header">
                  <div class="tp-name">${quiz.emoji} ${quiz.title}</div>
                  <div style="font-size:0.85rem;font-weight:700;color:${result?.passed ? 'var(--success)' : 'var(--text-muted)'}">
                    ${result ? (result.passed ? `✅ ناجح (${result.score}/${result.total})` : `❌ ${result.score}/${result.total}`) : '⏳ لم يبدأ'}
                  </div>
                </div>
                ${result ? Components.progressBar(Math.round(result.score / result.total * 100)) : Components.progressBar(0)}
                ${!result ? `<button class="btn btn-primary btn-sm mt-8" onclick="Router.navigate('quiz',{id:'${id}'})">ابدأ الاختبار</button>` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <!-- Badges -->
        <div class="badges-section mt-32">
          <h2 style="font-size:1.1rem;font-weight:800;color:var(--text-heading);margin-bottom:16px">🏅 الشارات</h2>
          <div class="badges-grid">
            ${allBadges.map(b => {
              const earned = badges.find(earned => earned.id === b.id);
              return `
                <div class="badge-item ${earned ? '' : 'badge-locked-item'}">
                  <span class="badge-emoji">${b.emoji}</span>
                  <div>
                    <div class="badge-name">${b.label}</div>
                    <div style="font-size:0.75rem;color:var(--text-muted)">${earned ? '✅ مكتسبة' : '🔒 محتاجة شروط'}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Reset -->
        <div style="margin-top:48px;padding-top:24px;border-top:1px solid var(--border);text-align:center">
          <button class="btn btn-danger btn-sm" onclick="PageProfile.confirmReset()">
            🗑️ إعادة تعيين كل التقدم
          </button>
        </div>
      </div>
    `);
  },

  confirmReset() {
    if (confirm('متأكد؟ ده هيمسح كل التقدم بتاعك والـ XP والشارات!')) {
      Store.reset();
      Utils.updateNavXp();
      Utils.toast('تم إعادة التعيين', 'info');
      Router.navigate('home');
    }
  }
};
