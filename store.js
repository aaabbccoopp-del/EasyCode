/* ===========================
   Store — localStorage state management
   =========================== */
const Store = (() => {
  const KEY = 'easycode_v1';

  const defaults = {
    name: 'مطور جديد',
    avatar: '👨‍💻',
    theme: 'dark',
    xp: 0,
    level: 1,
    phase: 'basics', // basics | library | framework
    chosenLibrary: null,
    chosenFramework: null,
    onboardingDone: false,
    completedLessons: {},    // { 'html-w1-l1': true, ... }
    completedQuizzes: {},    // { 'html-basics': { score: 8, total: 10, passed: true } }
    completedProblems: {},   // { 'prob-1': true, ... }
    completedProjects: {},   // { 'proj-1': true, ... }
    badges: [],
    trackProgress: {
      html: 0, css: 0, js: 0,
      react: 0, next: 0, vue: 0, angular: 0,
      redux: 0, zustand: 0, tanstack: 0, tailwind: 0
    },
    settings: {
      soundEnabled: true,
      notifications: true,
      language: 'ar'
    },
    streak: 0,
    lastActive: null
  };

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return { ...defaults };
      return { ...defaults, ...JSON.parse(raw) };
    } catch {
      return { ...defaults };
    }
  }

  function save(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
  }

  let _state = load();

  return {
    get(key) {
      if (key) return _state[key];
      return { ..._state };
    },

    set(key, value) {
      _state[key] = value;
      save(_state);
    },

    patch(updates) {
      _state = { ..._state, ...updates };
      save(_state);
    },

    addXp(amount) {
      _state.xp = (_state.xp || 0) + amount;
      _state.level = Store.calcLevel(_state.xp);
      save(_state);
      return _state.xp;
    },

    completeLesson(lessonId, xp) {
      if (_state.completedLessons[lessonId]) return false;
      _state.completedLessons[lessonId] = true;
      Store.addXp(xp || 50);
      save(_state);
      Store.checkBadges();
      return true;
    },

    isLessonDone(lessonId) {
      return !!_state.completedLessons[lessonId];
    },

    completeQuiz(quizId, score, total) {
      const passed = score / total >= 0.7;
      _state.completedQuizzes[quizId] = { score, total, passed, date: Date.now() };
      if (passed) Store.addXp(100);
      save(_state);
      return passed;
    },

    isQuizPassed(quizId) {
      return !!(_state.completedQuizzes[quizId]?.passed);
    },

    completeProblem(probId) {
      if (_state.completedProblems[probId]) return false;
      _state.completedProblems[probId] = true;
      Store.addXp(75);
      save(_state);
      return true;
    },

    completeProject(projId) {
      if (_state.completedProjects[projId]) return false;
      _state.completedProjects[projId] = true;
      Store.addXp(150);
      save(_state);
      return true;
    },

    calcLevel(xp) {
      if (xp < 200) return 1;
      if (xp < 500) return 2;
      if (xp < 1000) return 3;
      if (xp < 2000) return 4;
      if (xp < 4000) return 5;
      if (xp < 7000) return 6;
      if (xp < 11000) return 7;
      if (xp < 16000) return 8;
      if (xp < 22000) return 9;
      return 10;
    },

    levelName(level) {
      const names = ['', 'مبتدئ 🌱', 'متعلم 📖', 'متطور 🔧', 'محترف ⚡', 'خبير 🎯', 'أسطورة 🏆', 'ماهر 🚀', 'متقدم 💎', 'نخبة 👑', 'مطور سينيور 🌟'];
      return names[level] || 'مطور';
    },

    xpForNextLevel(level) {
      const thresholds = [0, 200, 500, 1000, 2000, 4000, 7000, 11000, 16000, 22000, 30000];
      return thresholds[level] || 30000;
    },

    xpForCurrentLevel(level) {
      const thresholds = [0, 0, 200, 500, 1000, 2000, 4000, 7000, 11000, 16000, 22000];
      return thresholds[level] || 0;
    },

    checkBadges() {
      const badges = [...(_state.badges || [])];
      const lessons = Object.keys(_state.completedLessons).length;
      const problems = Object.keys(_state.completedProblems).length;
      const quizzes = Object.values(_state.completedQuizzes).filter(q => q.passed).length;

      const toUnlock = [
        { id: 'first-lesson', label: 'أول درس', emoji: '📚', cond: lessons >= 1 },
        { id: 'ten-lessons', label: '10 دروس', emoji: '🔟', cond: lessons >= 10 },
        { id: 'first-quiz', label: 'أول اختبار', emoji: '✅', cond: quizzes >= 1 },
        { id: 'first-problem', label: 'أول تحدي', emoji: '💡', cond: problems >= 1 },
        { id: 'five-problems', label: '5 تحديات', emoji: '🔥', cond: problems >= 5 },
        { id: 'xp-500', label: '500 XP', emoji: '⭐', cond: _state.xp >= 500 },
        { id: 'xp-2000', label: '2000 XP', emoji: '🌟', cond: _state.xp >= 2000 },
        { id: 'html-done', label: 'HTML Pro', emoji: '🏷️', cond: !!_state.trackProgress?.html && _state.trackProgress.html >= 100 },
      ];

      let changed = false;
      toUnlock.forEach(b => {
        if (b.cond && !badges.find(x => x.id === b.id)) {
          badges.push(b);
          changed = true;
        }
      });

      if (changed) {
        _state.badges = badges;
        save(_state);
      }
    },

    reset() {
      _state = { ...defaults };
      save(_state);
    },

    countCompleted(prefix) {
      return Object.keys(_state.completedLessons).filter(k => k.startsWith(prefix)).length;
    }
  };
})();
