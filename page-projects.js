/* ===========================
   Page — Projects
   =========================== */
const PageProjects = {
  filter: 'all',

  render(params) {
    const projId = params?.id || null;
    if (projId) {
      PageProjects.renderDetail(projId);
      return;
    }
    PageProjects.renderList();
  },

  renderList() {
    const filter = PageProjects.filter;
    const phase = Store.get('phase') || 'basics';
    const projects = DataProjects.projects.filter(p => {
      if (filter !== 'all') return p.level === filter;
      return true;
    });

    const counts = {
      all: DataProjects.projects.length,
      beginner: DataProjects.projects.filter(p => p.level === 'beginner').length,
      junior: DataProjects.projects.filter(p => p.level === 'junior').length,
      senior: DataProjects.projects.filter(p => p.level === 'senior').length
    };

    Utils.render(`
      <div class="page projects-page">
        <div class="page-header mb-32">
          <h1>🚀 المشاريع</h1>
          <p>مشاريع حقيقية مع Roadmap كامل لكل مشروع — ابني Portfolio يبهر الـ HR!</p>
        </div>

        <div class="problems-filter">
          <button class="filter-btn ${filter === 'all' ? 'active' : ''}" onclick="PageProjects.setFilter('all')">الكل (${counts.all})</button>
          <button class="filter-btn ${filter === 'beginner' ? 'active' : ''}" onclick="PageProjects.setFilter('beginner')">🌱 مبتدئ (${counts.beginner})</button>
          <button class="filter-btn ${filter === 'junior' ? 'active' : ''}" onclick="PageProjects.setFilter('junior')">🔧 جونيور (${counts.junior})</button>
          <button class="filter-btn ${filter === 'senior' ? 'active' : ''}" onclick="PageProjects.setFilter('senior')">🚀 سينيور (${counts.senior})</button>
        </div>

        <div class="projects-grid">
          ${projects.map(p => PageProjects.projectCard(p, phase)).join('')}
        </div>
      </div>
    `);
  },

  projectCard(p, phase) {
    const levelInfo = DataProjects.levels[p.level];
    const done = !!Store.get('completedProjects')[p.id];
    const locked = (p.level === 'junior' && phase === 'basics') ||
                   (p.level === 'senior' && phase !== 'framework');

    return `
      <div class="project-card ${locked ? 'locked-phase' : ''}"
        onclick="${locked ? `Utils.toast('لازم تكمل المرحلة السابقة الأول!','warning')` : `Router.navigate('projects',{id:'${p.id}'})`}">
        <span class="project-emoji">${p.emoji}</span>
        <div class="project-title">${done ? '✅ ' : ''}${locked ? '🔒 ' : ''}${p.title}</div>
        <div class="project-desc">${p.desc}</div>
        <div class="project-tech">
          ${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
        <div class="project-footer">
          <span class="project-level" style="color:${levelInfo.color}">${levelInfo.emoji} ${levelInfo.label}</span>
          <span class="project-xp">⭐ +${p.xp} XP</span>
        </div>
      </div>
    `;
  },

  setFilter(f) {
    PageProjects.filter = f;
    PageProjects.renderList();
  },

  renderDetail(projId) {
    const proj = DataProjects.projects.find(p => p.id === projId);
    if (!proj) { PageProjects.renderList(); return; }

    const levelInfo = DataProjects.levels[proj.level];
    const done = !!Store.get('completedProjects')[projId];

    Utils.render(`
      <div class="page" style="max-width:800px;margin:0 auto;padding:48px 24px">
        <a href="#projects" onclick="Router.navigate('projects')" style="display:inline-flex;align-items:center;gap:6px;color:var(--text-muted);font-size:0.85rem;font-weight:600;margin-bottom:24px">
          ← رجوع للمشاريع
        </a>

        <div style="display:flex;align-items:center;gap:16px;margin-bottom:24px;flex-wrap:wrap">
          <span style="font-size:3rem">${proj.emoji}</span>
          <div>
            <div style="font-size:0.8rem;font-weight:700;color:${levelInfo.color};margin-bottom:4px">${levelInfo.emoji} مستوى ${levelInfo.label}</div>
            <h1 style="font-size:clamp(1.4rem,3vw,2rem);font-weight:900;color:var(--text-heading)">${proj.title}</h1>
          </div>
          <span style="margin-right:auto;font-size:1rem;font-weight:700;color:var(--warning)">⭐ +${proj.xp} XP</span>
        </div>

        <div class="card mb-24">
          <div style="font-weight:700;color:var(--text-heading);margin-bottom:12px">📋 وصف المشروع</div>
          <div style="font-size:0.95rem;color:var(--text);line-height:1.8">${proj.desc}</div>
          <div class="project-tech" style="margin-top:16px">
            ${proj.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
        </div>

        <!-- Roadmap -->
        <div class="card mb-24">
          <div style="font-weight:700;color:var(--text-heading);margin-bottom:16px">🗺️ خطوات إنجاز المشروع</div>
          ${proj.roadmap.map((step, i) => `
            <div style="display:flex;align-items:flex-start;gap:14px;margin-bottom:14px">
              <div style="width:28px;height:28px;background:var(--primary);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.8rem;font-weight:800;color:#fff;flex-shrink:0">${i + 1}</div>
              <div style="font-size:0.9rem;color:var(--text);line-height:1.7;padding-top:4px">${step}</div>
            </div>
          `).join('')}
        </div>

        ${proj.tips ? `
          <div class="card mb-24" style="background:var(--primary)10;border-color:var(--primary)33">
            <div style="font-weight:700;color:var(--primary-light);margin-bottom:8px">💡 نصيحة</div>
            <div style="font-size:0.9rem;color:var(--text);line-height:1.7">${proj.tips}</div>
          </div>
        ` : ''}

        <div style="display:flex;gap:12px;flex-wrap:wrap">
          ${!done ? `
            <button class="btn btn-success btn-lg" onclick="PageProjects.markDone('${projId}')">
              ✅ المشروع خلص! (+${proj.xp} XP)
            </button>
          ` : `<div style="color:var(--success);font-weight:700;font-size:1rem;display:flex;align-items:center">✅ المشروع مكتمل!</div>`}
          <button class="btn btn-secondary" onclick="Router.navigate('projects')">← كل المشاريع</button>
        </div>
      </div>
    `);
  },

  markDone(projId) {
    Store.completeProject(projId);
    Utils.toast('🎉 مشروع منجز! +150 XP', 'success');
    Utils.updateNavXp();
    PageProjects.renderDetail(projId);
  }
};
