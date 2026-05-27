/* ===========================
   Utils — Shared helpers
   =========================== */
const Utils = {
  render(html) {
    const app = document.getElementById('app');
    if (app) app.innerHTML = html;
  },

  toast(message, type = 'info', duration = 3000) {
    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `<span class="toast-icon">${icons[type]}</span><span class="toast-text">${message}</span>`;
    container.appendChild(t);
    setTimeout(() => t.remove(), duration);
  },

  showXpGain(amount) {
    const popup = document.getElementById('xpPopup');
    const text = document.getElementById('xpPopupText');
    if (!popup || !text) return;
    text.textContent = `+${amount} XP`;
    popup.classList.add('show');
    setTimeout(() => popup.classList.remove('show'), 2000);
  },

  updateNavXp() {
    const el = document.getElementById('navXpValue');
    if (el) el.textContent = Store.get('xp');
  },

  formatXp(xp) {
    if (xp >= 1000) return (xp / 1000).toFixed(1) + 'K';
    return xp;
  },

  levelProgressPct(xp, level) {
    const curr = Store.xpForCurrentLevel(level);
    const next = Store.xpForNextLevel(level);
    if (next <= curr) return 100;
    return Math.min(100, Math.round(((xp - curr) / (next - curr)) * 100));
  },

  copy(text) {
    navigator.clipboard?.writeText(text).then(() => {
      Utils.toast('تم النسخ!', 'success', 1500);
    }).catch(() => {
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      el.remove();
      Utils.toast('تم النسخ!', 'success', 1500);
    });
  },

  initCopyBtns() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const block = btn.closest('.code-block');
        const code = block?.querySelector('pre')?.textContent || '';
        Utils.copy(code);
        btn.textContent = 'تم ✓';
        setTimeout(() => { btn.textContent = 'نسخ'; }, 1500);
      });
    });
  },

  sanitize(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  },

  codeBlock(code, lang = 'javascript') {
    return `<div class="code-block">
      <span class="code-lang">${lang}</span>
      <button class="copy-btn btn btn-sm">نسخ</button>
      <pre>${Utils.sanitize(code)}</pre>
    </div>`;
  },

  proTip(text) {
    return `<div class="pro-tip">
      <span class="pro-tip-icon">💡</span>
      <div class="pro-tip-content">
        <div class="pro-tip-label">Pro Tip</div>
        <div class="pro-tip-text">${text}</div>
      </div>
    </div>`;
  },

  badge(text, type = 'info') {
    const colors = {
      info: 'background:var(--primary)22;color:var(--primary-light);border:1px solid var(--primary)44',
      success: 'background:var(--success)22;color:var(--success);border:1px solid var(--success)44',
      warning: 'background:var(--warning)22;color:var(--warning);border:1px solid var(--warning)44',
      danger: 'background:var(--danger)22;color:var(--danger);border:1px solid var(--danger)44',
    };
    return `<span style="display:inline-block;padding:3px 10px;border-radius:12px;font-size:0.75rem;font-weight:700;${colors[type] || colors.info}">${text}</span>`;
  },

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  debounce(fn, ms) {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
  },

  initTheme() {
    const theme = Store.get('settings')?.theme || Store.get('theme') || 'dark';
    document.body.className = `theme-${theme}`;
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  },

  toggleTheme() {
    const current = document.body.classList.contains('theme-dark') ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.body.className = `theme-${next}`;
    const settings = Store.get('settings') || {};
    settings.theme = next;
    Store.set('settings', settings);
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = next === 'dark' ? '☀️' : '🌙';
  },

  difficultyLabel(d) {
    const map = { easy: 'سهل', medium: 'متوسط', hard: 'صعب', Easy: 'سهل', Medium: 'متوسط', Hard: 'صعب' };
    return map[d] || d;
  },

  difficultyClass(d) {
    const map = { easy: 'easy', medium: 'medium', hard: 'hard', Easy: 'easy', Medium: 'medium', Hard: 'hard' };
    return map[d] || 'easy';
  }
};
