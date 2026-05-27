/* ===========================
   Components — Reusable UI
   =========================== */
const Components = {
  pageHeader(title, subtitle, back) {
    return `<div class="page-header mb-32">
      ${back ? `<a href="#${back}" style="display:inline-flex;align-items:center;gap:6px;color:var(--text-muted);font-size:0.85rem;font-weight:600;margin-bottom:16px;">← رجوع</a>` : ''}
      <h1>${title}</h1>
      ${subtitle ? `<p>${subtitle}</p>` : ''}
    </div>`;
  },

  progressBar(pct, color) {
    const c = color || 'linear-gradient(to right,var(--primary),var(--accent))';
    return `<div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:${c}"></div></div>`;
  },

  levelBadge(level) {
    return `<span style="display:inline-flex;align-items:center;gap:6px;padding:4px 14px;background:var(--primary)22;border:1px solid var(--primary)44;border-radius:20px;font-size:0.8rem;font-weight:700;color:var(--primary-light)">
      Lv.${level} ${Store.levelName(level)}
    </span>`;
  },

  xpBar(xp, level) {
    const pct = Utils.levelProgressPct(xp, level);
    const curr = Store.xpForCurrentLevel(level);
    const next = Store.xpForNextLevel(level);
    return `<div class="xp-bar-wrapper">
      <div class="xp-bar-label">
        <span>${xp} XP</span>
        <span>الهدف: ${next} XP</span>
      </div>
      ${Components.progressBar(pct)}
    </div>`;
  },

  snackCard(text) {
    return `<div class="snack-rec"><span class="snack-icon">🍿</span><span>${text}</span></div>`;
  },

  emptyState(icon, title, desc, action) {
    return `<div class="empty-state">
      <span class="empty-icon">${icon}</span>
      <div class="empty-title">${title}</div>
      <div class="empty-desc">${desc}</div>
      ${action ? `<div class="mt-24">${action}</div>` : ''}
    </div>`;
  },

  quizGateAlert(quizId, label) {
    const passed = Store.isQuizPassed(quizId);
    if (passed) return '';
    return `<div style="background:var(--danger)15;border:1px solid var(--danger)44;border-radius:var(--radius);padding:20px 24px;margin-bottom:24px;display:flex;align-items:center;gap:14px;">
      <span style="font-size:1.5rem">🔒</span>
      <div>
        <div style="font-weight:700;color:var(--danger);margin-bottom:4px">لازم تعدي الاختبار الأول</div>
        <div style="font-size:0.85rem;color:var(--text-muted)">لازم تجتاز اختبار ${label} بـ 70% عشان تفتح المرحلة دي</div>
        <button class="btn btn-danger btn-sm mt-8" onclick="Router.navigate('quiz',{id:'${quizId}'})">ابدأ الاختبار</button>
      </div>
    </div>`;
  },

  phaseBadge(phase) {
    const map = {
      locked: ['badge-locked', '🔒 مقفول'],
      active: ['badge-active', '🟢 نشط'],
      done: ['badge-done', '✅ منتهي'],
    };
    const [cls, label] = map[phase] || map.locked;
    return `<span class="phase-badge ${cls}">${label}</span>`;
  },

  difficultyDot(d) {
    const cls = Utils.difficultyClass(d);
    const label = Utils.difficultyLabel(d);
    return `<span class="problem-level level-${cls}">${label}</span>`;
  }
};
