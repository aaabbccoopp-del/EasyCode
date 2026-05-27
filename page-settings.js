/* ===========================
   Page — Settings
   =========================== */
const PageSettings = {
  render() {
    const name = Store.get('name') || '';
    const theme = Store.get('theme') || 'dark';
    const avatar = Store.get('avatar') || '👨‍💻';
    const notifs = Store.get('notifications') !== false;

    const avatarOptions = [
      '👨‍💻','👩‍💻','🧑‍💻','👨‍🎓','👩‍🎓','🧑‍🎓','🦸','🦸‍♀️','🤖','🦊',
      '🐼','🐸','🦁','🐯','🦄','🐙','🚀','⚡','🔥','💎'
    ];

    Utils.render(`
      <div class="page settings-page">
        <div class="page-header mb-32">
          <h1>⚙️ الإعدادات</h1>
          <p>خصص تجربتك في إيزي كود</p>
        </div>

        <!-- Profile Info -->
        <div class="settings-section">
          <div class="settings-section-title">👤 معلوماتك</div>

          <div class="settings-field">
            <label class="settings-label">اسمك</label>
            <input type="text" class="input-field" id="settingName" value="${name}" placeholder="اكتب اسمك..." maxlength="30">
          </div>

          <div class="settings-field">
            <label class="settings-label">الأفاتار بتاعك</label>
            <div class="avatar-picker">
              ${avatarOptions.map(av => `
                <div class="avatar-opt ${av === avatar ? 'selected' : ''}"
                  onclick="PageSettings.selectAvatar('${av}', this)">
                  ${av}
                </div>
              `).join('')}
            </div>
          </div>

          <button class="btn btn-primary" onclick="PageSettings.saveProfile()">
            💾 حفظ المعلومات
          </button>
        </div>

        <!-- Appearance -->
        <div class="settings-section">
          <div class="settings-section-title">🎨 الشكل والمظهر</div>

          <div class="settings-field">
            <label class="settings-label">الثيم</label>
            <div style="display:flex;gap:12px;flex-wrap:wrap">
              <div class="theme-opt ${theme === 'dark' ? 'selected' : ''}"
                onclick="PageSettings.setTheme('dark', this)">
                <span style="font-size:1.5rem">🌙</span>
                <div style="font-size:0.85rem;font-weight:700;margin-top:4px">داكن</div>
              </div>
              <div class="theme-opt ${theme === 'light' ? 'selected' : ''}"
                onclick="PageSettings.setTheme('light', this)">
                <span style="font-size:1.5rem">☀️</span>
                <div style="font-size:0.85rem;font-weight:700;margin-top:4px">فاتح</div>
              </div>
              <div class="theme-opt ${theme === 'auto' ? 'selected' : ''}"
                onclick="PageSettings.setTheme('auto', this)">
                <span style="font-size:1.5rem">🌓</span>
                <div style="font-size:0.85rem;font-weight:700;margin-top:4px">تلقائي</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Learning Preferences -->
        <div class="settings-section">
          <div class="settings-section-title">📚 التعلم</div>

          <div class="settings-field">
            <label class="settings-label">المرحلة الحالية</label>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              ${[
                {id:'basics', label:'الأساسيات', emoji:'🏗️'},
                {id:'library', label:'المكتبات', emoji:'📦'},
                {id:'framework', label:'الـ Framework', emoji:'⚛️'}
              ].map(p => {
                const current = Store.get('phase') === p.id;
                return `
                  <div class="theme-opt ${current ? 'selected' : ''}"
                    onclick="PageSettings.setPhase('${p.id}', this)">
                    <span style="font-size:1.5rem">${p.emoji}</span>
                    <div style="font-size:0.8rem;font-weight:700;margin-top:4px">${p.label}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="settings-field">
            <label class="settings-label" style="cursor:pointer;display:flex;align-items:center;gap:12px">
              <span>الإشعارات والتذكيرات</span>
              <input type="checkbox" id="settingNotifs" ${notifs ? 'checked' : ''}
                onchange="PageSettings.toggleNotifs(this.checked)"
                style="width:18px;height:18px;accent-color:var(--primary);cursor:pointer">
            </label>
          </div>
        </div>

        <!-- Data Management -->
        <div class="settings-section">
          <div class="settings-section-title">🗂️ البيانات</div>

          <div class="settings-field">
            <label class="settings-label">تصدير تقدمك</label>
            <button class="btn btn-secondary" onclick="PageSettings.exportData()">
              📤 تصدير JSON
            </button>
          </div>

          <div class="settings-field">
            <label class="settings-label">استيراد تقدم سابق</label>
            <button class="btn btn-secondary" onclick="document.getElementById('importFile').click()">
              📥 استيراد JSON
            </button>
            <input type="file" id="importFile" accept=".json" style="display:none"
              onchange="PageSettings.importData(this)">
          </div>

          <div class="settings-field">
            <label class="settings-label" style="color:var(--danger)">منطقة الخطر</label>
            <button class="btn btn-danger" onclick="PageSettings.confirmReset()">
              🗑️ إعادة تعيين كل شيء
            </button>
          </div>
        </div>

        <!-- About -->
        <div class="settings-section">
          <div class="settings-section-title">ℹ️ عن المنصة</div>
          <div style="font-size:0.9rem;color:var(--text-muted);line-height:1.8">
            <div>🎓 <strong style="color:var(--text)">إيزي كود</strong> — منصة تعليم البرمجة العربية</div>
            <div>📦 الإصدار: v1.0.0</div>
            <div>🛠️ التقنية: Vanilla JS + HTML + CSS (فقط!)</div>
            <div>🌍 بالعامية المصرية</div>
            <div style="margin-top:12px">بُنيت بـ ❤️ لكل المطورين العرب اللي عايزين يبدأوا صح</div>
          </div>
        </div>
      </div>
    `);
  },

  selectAvatar(av, el) {
    document.querySelectorAll('.avatar-opt').forEach(o => o.classList.remove('selected'));
    el.classList.add('selected');
    Store.set('avatar', av);
  },

  saveProfile() {
    const name = document.getElementById('settingName')?.value.trim();
    if (!name) { Utils.toast('اكتب اسمك الأول!', 'warning'); return; }
    Store.set('name', name);
    Utils.updateNavXp();
    Utils.toast('تم الحفظ! ✅', 'success');
  },

  setTheme(t, el) {
    document.querySelectorAll('.theme-opt').forEach(o => {
      if (!o.onclick?.toString().includes('setPhase')) o.classList.remove('selected');
    });
    el.classList.add('selected');
    Store.set('theme', t);
    const root = document.documentElement;
    if (t === 'auto') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    } else {
      root.setAttribute('data-theme', t);
    }
    Utils.toast(`الثيم اتغير لـ ${t === 'dark' ? 'الداكن 🌙' : t === 'light' ? 'الفاتح ☀️' : 'التلقائي 🌓'}`, 'success');
  },

  setPhase(phase, el) {
    // Only target phase options
    const allPhaseOpts = document.querySelectorAll('.settings-section:nth-child(3) .theme-opt');
    allPhaseOpts.forEach(o => o.classList.remove('selected'));
    el.classList.add('selected');
    Store.set('phase', phase);
    Utils.toast('تم تغيير المرحلة ✅', 'success');
  },

  toggleNotifs(val) {
    Store.set('notifications', val);
    Utils.toast(val ? 'الإشعارات فعّالة ✅' : 'الإشعارات مغلقة', 'info');
  },

  exportData() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith('ez_')) {
        try { data[key] = JSON.parse(localStorage.getItem(key)); }
        catch { data[key] = localStorage.getItem(key); }
      }
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'easycode-progress.json';
    a.click();
    URL.revokeObjectURL(url);
    Utils.toast('تم التصدير! 📤', 'success');
  },

  importData(input) {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        Object.entries(data).forEach(([key, val]) => {
          localStorage.setItem(key, JSON.stringify(val));
        });
        Utils.toast('تم الاستيراد! إعادة تحميل...', 'success');
        setTimeout(() => location.reload(), 1500);
      } catch {
        Utils.toast('ملف غير صحيح!', 'error');
      }
    };
    reader.readAsText(file);
  },

  confirmReset() {
    if (confirm('متأكد؟ ده هيمسح كل التقدم والـ XP والإجابات!')) {
      Store.reset();
      Utils.updateNavXp();
      Utils.toast('تم الإعادة! 🔄', 'info');
      setTimeout(() => Router.navigate('home'), 1000);
    }
  }
};
