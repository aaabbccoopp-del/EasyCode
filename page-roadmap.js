/* ===========================
   Page — Roadmap
   =========================== */
const PageRoadmap = {
  render() {
    const phase = Store.get('phase') || 'basics';
    const chosenTrack = Store.get('chosenTrack') || null;
    const chosenLibrary = Store.get('chosenLibrary') || null;
    const chosenFramework = Store.get('chosenFramework') || null;

    const basicsLocked = false;
    const libraryLocked = !Store.isQuizPassed('js-basics');
    const frameworkLocked = !Store.isQuizPassed('js-advanced');

    Utils.render(`
      <div class="page roadmap-page">
        <div class="roadmap-header">
          <h1 style="font-size:clamp(1.6rem,4vw,2.4rem);font-weight:900;color:var(--text-heading);margin-bottom:12px">
            🗺️ خارطة طريقك
          </h1>
          <p style="color:var(--text-muted);font-size:1rem">
            اتبع المراحل بالترتيب — كل مرحلة بتفتح عليك الجاية
          </p>
        </div>

        <!-- Phase 1: Basics -->
        <div class="phase-block">
          <div class="phase-header">
            <span class="phase-icon">🏗️</span>
            <div class="phase-info">
              <div class="phase-num">المرحلة الأولى</div>
              <div class="phase-name">أساسيات الويب</div>
              <div class="phase-desc">HTML + CSS + JavaScript — الأساس اللي مفيش منه فرار</div>
            </div>
            ${Components.phaseBadge('active')}
          </div>
          <div class="roadmap-steps">
            ${PageRoadmap.basicStep('HTML', '🏷️', 'html', 'html-css')}
            ${PageRoadmap.basicStep('CSS', '🎨', 'css', 'html-css')}
            ${PageRoadmap.basicStep('JavaScript', '⚡', 'js', 'js-basics')}
          </div>
          <div style="margin-top:20px">
            <button class="btn btn-primary" onclick="Router.navigate('learn', {track:'html'})">
              📚 ابدأ التعلم
            </button>
            <button class="btn btn-secondary" style="margin-right:12px" onclick="Router.navigate('videos')">
              🎥 كورسات يوتيوب
            </button>
          </div>
        </div>

        <!-- Phase 2: Library -->
        <div class="phase-block ${libraryLocked ? 'locked-phase' : ''}">
          <div class="phase-header">
            <span class="phase-icon">📦</span>
            <div class="phase-info">
              <div class="phase-num">المرحلة الثانية</div>
              <div class="phase-name">اختار مكتبتك</div>
              <div class="phase-desc">استكمل بمكتبة تبنيها على الـ JS</div>
            </div>
            ${Components.phaseBadge(libraryLocked ? 'locked' : (chosenLibrary ? 'active' : 'active'))}
          </div>
          ${libraryLocked ? Components.quizGateAlert('js-basics', 'JavaScript') : ''}
          ${!libraryLocked ? `
            <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:16px">
              ${chosenLibrary ? `اخترت: <strong style="color:var(--primary-light)">${chosenLibrary}</strong>` : 'اختار مكتبة تتعلمها:'}
            </p>
            <div class="track-cards" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">
              ${PageRoadmap.libraryCards()}
            </div>
          ` : ''}
        </div>

        <!-- Phase 3: Framework -->
        <div class="phase-block ${frameworkLocked ? 'locked-phase' : ''}">
          <div class="phase-header">
            <span class="phase-icon">⚛️</span>
            <div class="phase-info">
              <div class="phase-num">المرحلة الثالثة</div>
              <div class="phase-name">اختار الـ Framework</div>
              <div class="phase-desc">الإطار الكبير اللي هيكون بيه شغلك</div>
            </div>
            ${Components.phaseBadge(frameworkLocked ? 'locked' : (chosenFramework ? 'active' : 'active'))}
          </div>
          ${frameworkLocked ? Components.quizGateAlert('js-advanced', 'JavaScript المتقدم') : ''}
          ${!frameworkLocked ? `
            <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:16px">
              ${chosenFramework ? `اخترت: <strong style="color:var(--primary-light)">${chosenFramework}</strong>` : 'اختار الـ Framework بتاعك:'}
            </p>
            <div class="track-cards" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">
              ${PageRoadmap.frameworkCards()}
            </div>
          ` : ''}
        </div>

        <!-- Common Questions -->
        <div class="phase-block">
          <div class="phase-header">
            <span class="phase-icon">❓</span>
            <div class="phase-info">
              <div class="phase-num">الاستعداد</div>
              <div class="phase-name">أسئلة شائعة في الـ Interview</div>
              <div class="phase-desc">اتجهز للـ Interview بأسئلة حقيقية</div>
            </div>
            ${Components.phaseBadge('active')}
          </div>
          <div class="roadmap-steps">
            <div class="roadmap-step" onclick="PageRoadmap.showCommonQuestions()">
              <div class="step-check">❓</div>
              <div class="step-info">
                <div class="step-name">أسئلة عامة</div>
                <div class="step-xp">⭐ مجانية</div>
              </div>
            </div>
            <div class="roadmap-step" onclick="Router.navigate('quiz',{id:'react-frameworks'})">
              <div class="step-check">⚛️</div>
              <div class="step-info">
                <div class="step-name">أسئلة React</div>
                <div class="step-xp">⭐ +200 XP</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `);
  },

  basicStep(name, emoji, trackId, quizId) {
    const quizPassed = Store.isQuizPassed(quizId);
    const lessonCount = Store.countCompleted(trackId);
    const track = DataCourses.tracks[trackId];
    const totalLessons = track ? track.weeks.reduce((s, w) => s + w.lessons.length, 0) : 0;
    const pct = totalLessons ? Math.round((lessonCount / totalLessons) * 100) : 0;

    return `
      <div class="roadmap-step ${quizPassed ? 'done' : ''}" onclick="Router.navigate('learn',{track:'${trackId}'})">
        <div class="step-check">${quizPassed ? '✓' : emoji}</div>
        <div class="step-info">
          <div class="step-name">${name}</div>
          <div class="step-xp">${pct}% مكتمل • ${quizPassed ? 'اختبار ✅' : `<a href="#quiz?id=${quizId}" onclick="event.stopPropagation();Router.navigate('quiz',{id:'${quizId}'})">ابدأ الاختبار</a>`}</div>
        </div>
      </div>
    `;
  },

  libraryCards() {
    const libs = [
      { id: 'redux', name: 'Redux Toolkit', emoji: '🔄', desc: 'State Management' },
      { id: 'zustand', name: 'Zustand', emoji: '🐻', desc: 'أبسط وأسهل' },
      { id: 'tanstack', name: 'TanStack Query', emoji: '🔃', desc: 'Server State' },
      { id: 'tailwind', name: 'TailwindCSS', emoji: '🎨', desc: 'التصميم السريع' },
      { id: 'framer', name: 'Framer Motion', emoji: '✨', desc: 'الأنيميشن' }
    ];
    const chosen = Store.get('chosenLibrary');
    return libs.map(l => `
      <div class="track-card ${chosen === l.id ? 'selected' : ''}" onclick="PageRoadmap.chooseLibrary('${l.id}','${l.name}')">
        <span class="track-emoji">${l.emoji}</span>
        <div class="track-name">${l.name}</div>
        <div class="track-desc">${l.desc}</div>
      </div>
    `).join('');
  },

  frameworkCards() {
    const chosen = Store.get('chosenFramework');
    return DataRoadmaps.frameworks.map(f => `
      <div class="track-card ${chosen === f.id ? 'selected' : ''}" onclick="PageRoadmap.chooseFramework('${f.id}','${f.name}')">
        <span class="track-emoji">${f.emoji}</span>
        <div class="track-name">${f.name}</div>
        <div class="track-desc">${f.desc}</div>
      </div>
    `).join('');
  },

  chooseLibrary(id, name) {
    Store.set('chosenLibrary', id);
    Utils.toast(`اخترت ${name}! 🎉`, 'success');
    PageRoadmap.render();
  },

  chooseFramework(id, name) {
    Store.set('chosenFramework', id);
    Store.set('phase', 'framework');
    Utils.toast(`اخترت ${name}! 🚀`, 'success');
    PageRoadmap.render();
  },

  showCommonQuestions() {
    const questions = DataRoadmaps.commonQuestions;
    const html = questions.map(cat => `
      <div style="margin-bottom:24px">
        <h3 style="font-size:1rem;font-weight:800;color:var(--primary-light);margin-bottom:16px">${cat.category}</h3>
        ${cat.questions.map(q => `
          <div style="background:var(--bg-input);border:1px solid var(--border);border-radius:var(--radius);padding:16px 20px;margin-bottom:10px">
            <div style="font-weight:700;color:var(--text);margin-bottom:8px">❓ ${q.q}</div>
            <div style="font-size:0.9rem;color:var(--text-muted);line-height:1.7">💡 ${q.a}</div>
          </div>
        `).join('')}
      </div>
    `).join('');

    Utils.render(`
      <div class="page" style="max-width:800px;margin:0 auto;padding:48px 24px">
        <a href="#roadmap" style="display:inline-flex;align-items:center;gap:6px;color:var(--text-muted);font-size:0.85rem;font-weight:600;margin-bottom:24px">← رجوع للخارطة</a>
        <h1 style="font-size:1.8rem;font-weight:900;color:var(--text-heading);margin-bottom:8px">❓ أسئلة شائعة في الـ Interview</h1>
        <p style="color:var(--text-muted);margin-bottom:32px">أسئلة بتتسأل فعلاً في الـ Interviews</p>
        ${html}
      </div>
    `);
  }
};
