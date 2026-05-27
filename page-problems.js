/* ===========================
   Page — Coding Problems
   =========================== */
const PageProblems = {
  filter: 'all',
  activeTab: 'beginner',

  render(params) {
    const probId = params?.id || null;
    if (probId) {
      PageProblems.renderDetail(probId);
      return;
    }
    PageProblems.renderList();
  },

  renderList() {
    const filter = PageProblems.filter;
    const problems = DataProblems.problems.filter(p => {
      if (filter === 'all') return true;
      return p.level.toLowerCase() === filter;
    });

    Utils.render(`
      <div class="page problems-page">
        <div class="page-header mb-32">
          <h1>💡 تحديات برمجية</h1>
          <p>كل تحدي بيجي بـ 3 حلول: مبتدئ، جونيور، سينيور — شوف الفرق واتعلم!</p>
        </div>

        <div class="problems-filter">
          <button class="filter-btn ${filter === 'all' ? 'active' : ''}" onclick="PageProblems.setFilter('all')">الكل (${DataProblems.problems.length})</button>
          <button class="filter-btn easy ${filter === 'easy' ? 'active' : ''}" onclick="PageProblems.setFilter('easy')">
            🟢 سهل (${DataProblems.problems.filter(p => p.level === 'Easy').length})
          </button>
          <button class="filter-btn medium ${filter === 'medium' ? 'active' : ''}" onclick="PageProblems.setFilter('medium')">
            🟡 متوسط (${DataProblems.problems.filter(p => p.level === 'Medium').length})
          </button>
          <button class="filter-btn hard ${filter === 'hard' ? 'active' : ''}" onclick="PageProblems.setFilter('hard')">
            🔴 صعب (${DataProblems.problems.filter(p => p.level === 'Hard').length})
          </button>
        </div>

        <div class="problems-list">
          ${problems.length === 0
            ? Components.emptyState('🔍', 'مفيش تحديات بالفلتر ده', 'جرب تغير الفلتر')
            : problems.map(p => PageProblems.problemCard(p)).join('')}
        </div>
      </div>
    `);
  },

  problemCard(p) {
    const done = Store.get('completedProblems')[p.id];
    return `
      <div class="problem-card" onclick="Router.navigate('problems',{id:'${p.id}'})">
        <div class="problem-header">
          ${Components.difficultyDot(p.level)}
          <div class="problem-title">${done ? '✅ ' : ''}${p.title}</div>
        </div>
        <div class="problem-desc">${p.desc}</div>
        <div class="problem-tags">
          ${p.tags.map(t => `<span class="problem-tag">${t}</span>`).join('')}
        </div>
      </div>
    `;
  },

  setFilter(f) {
    PageProblems.filter = f;
    PageProblems.renderList();
  },

  renderDetail(probId) {
    const prob = DataProblems.problems.find(p => p.id === probId);
    if (!prob) { PageProblems.renderList(); return; }

    const done = !!Store.get('completedProblems')[probId];
    const tab = PageProblems.activeTab;

    Utils.render(`
      <div class="page problem-detail">
        <a href="#problems" onclick="Router.navigate('problems')" style="display:inline-flex;align-items:center;gap:6px;color:var(--text-muted);font-size:0.85rem;font-weight:600;margin-bottom:24px">
          ← رجوع للتحديات
        </a>

        <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;flex-wrap:wrap">
          ${Components.difficultyDot(prob.level)}
          <h1 style="font-size:clamp(1.4rem,3vw,2rem);font-weight:900;color:var(--text-heading)">${prob.title}</h1>
          ${done ? '<span style="color:var(--success);font-weight:700">✅ مكتمل</span>' : ''}
        </div>

        <div class="problem-tags mb-24">
          ${prob.tags.map(t => `<span class="problem-tag">${t}</span>`).join('')}
        </div>

        <!-- Description -->
        <div class="card mb-24">
          <div style="font-weight:700;color:var(--text-heading);margin-bottom:12px">📋 المشكلة</div>
          <div style="font-size:0.95rem;color:var(--text);line-height:1.8">${prob.desc}</div>
          ${prob.examples ? `
            <div style="margin-top:16px">
              <div style="font-weight:700;color:var(--text-heading);margin-bottom:8px">أمثلة:</div>
              ${prob.examples.map(ex => `
                <div style="background:var(--bg-input);border-radius:var(--radius-sm);padding:10px 14px;margin-bottom:6px;font-family:monospace;font-size:0.87rem;direction:ltr;text-align:left">
                  <span style="color:var(--text-muted)">Input:</span> ${ex.input}<br>
                  <span style="color:var(--accent)">Output:</span> ${ex.output}
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <!-- Solution Tabs -->
        <div style="font-weight:700;color:var(--text-heading);margin-bottom:12px">💡 الحلول بـ 3 مستويات</div>
        <div class="solution-tabs">
          <div class="sol-tab ${tab === 'beginner' ? 'active' : ''}" onclick="PageProblems.switchTab('${probId}','beginner')">🌱 مبتدئ</div>
          <div class="sol-tab ${tab === 'junior' ? 'active' : ''}" onclick="PageProblems.switchTab('${probId}','junior')">🔧 جونيور</div>
          <div class="sol-tab ${tab === 'senior' ? 'active' : ''}" onclick="PageProblems.switchTab('${probId}','senior')">🚀 سينيور</div>
        </div>

        ${['beginner', 'junior', 'senior'].map(level => {
          const sol = prob.solutions[level];
          if (!sol) return '';
          const mindsetClass = `mindset-${level}`;
          return `
            <div class="solution-content ${tab === level ? 'show' : ''}" id="sol-${level}">
              <div class="mindset-badge ${mindsetClass}">
                ${level === 'beginner' ? '🌱' : level === 'junior' ? '🔧' : '🚀'}
                ${sol.mindset}
              </div>
              <div style="font-size:0.9rem;color:var(--text-muted);line-height:1.7;margin-bottom:16px">${sol.explain}</div>
              ${Utils.codeBlock(sol.code, sol.lang || 'javascript')}
            </div>
          `;
        }).join('')}

        <!-- Done Button -->
        <div style="margin-top:32px;padding-top:24px;border-top:1px solid var(--border)">
          ${!done ? `
            <button class="btn btn-success btn-lg" onclick="PageProblems.markDone('${probId}')">
              ✅ خلصت التحدي! (+75 XP)
            </button>
          ` : `
            <div style="color:var(--success);font-weight:700;font-size:1rem">✅ التحدي مكتمل!</div>
          `}
          <button class="btn btn-secondary" style="margin-right:12px" onclick="Router.navigate('problems')">
            ← التحديات الكل
          </button>
        </div>
      </div>
    `);

    Utils.initCopyBtns();
  },

  switchTab(probId, level) {
    PageProblems.activeTab = level;
    PageProblems.renderDetail(probId);
  },

  markDone(probId) {
    Store.completeProblem(probId);
    Utils.toast('أحسنت! +75 XP 🎉', 'success');
    Utils.updateNavXp();
    PageProblems.renderDetail(probId);
  }
};
