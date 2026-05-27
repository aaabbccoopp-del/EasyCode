/* ===========================
   App — Main initialization
   =========================== */
(function () {
  function init() {
    Utils.initTheme();
    Utils.updateNavXp();
    Store.checkBadges();
    updateStreak();
    bindNavEvents();
    registerRoutes();
    Router.resolve();
  }

  function updateStreak() {
    const last = Store.get('lastActive');
    const today = new Date().toDateString();
    if (last !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      const streak = last === yesterday ? (Store.get('streak') || 0) + 1 : 1;
      Store.patch({ streak, lastActive: today });
    }
  }

  function bindNavEvents() {
    // Theme toggle
    document.getElementById('themeToggle')?.addEventListener('click', () => {
      Utils.toggleTheme();
    });

    // Mobile menu toggle
    document.getElementById('menuToggle')?.addEventListener('click', () => {
      document.getElementById('mobileMenu')?.classList.toggle('open');
    });

    // Nav links — use hash routing (no page reload)
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const href = link.getAttribute('href');
        if (href) window.location.hash = href.replace('#', '');
      });
    });
  }

  function registerRoutes() {
    Router.register('home', () => PageHome.render());
    Router.register('onboarding', () => PageOnboarding.render());
    Router.register('roadmap', () => PageRoadmap.render());
    Router.register('learn', (params) => PageLearn.render(params));
    Router.register('quiz', (params) => PageQuiz.render(params));
    Router.register('problems', (params) => PageProblems.render(params));
    Router.register('projects', (params) => PageProjects.render(params));
    Router.register('profile', () => PageProfile.render());
    Router.register('settings', () => PageSettings.render());
    Router.register('videos', (params) => PageVideos.render(params));
  }

  // Update XP in navbar whenever state changes
  const origAddXp = Store.addXp.bind(Store);
  Store.addXp = function (amount) {
    const result = origAddXp(amount);
    Utils.updateNavXp();
    Utils.showXpGain(amount);
    return result;
  };

  document.addEventListener('DOMContentLoaded', init);
})();
