/* ===========================
   Page — Learn (Lesson Viewer)
   =========================== */
const PageLearn = {
  currentTrack: 'html',
  currentLesson: null,

  render(params) {
    const trackId = params?.track || Store.get('lastTrack') || 'html';
    const lessonParam = params?.lesson || null;
    const track = DataCourses.tracks[trackId];

    if (!track) {
      Utils.render(`<div class="page" style="padding:48px 24px;text-align:center">
        <h2>المسار غير موجود</h2>
        <a href="#learn?track=html" class="btn btn-primary mt-24">ابدأ من HTML</a>
      </div>`);
      return;
    }

    PageLearn.currentTrack = trackId;
    Store.set('lastTrack', trackId);

    // Find lesson
    let lesson = null;
    let weekIdx = 0, lessonIdx = 0;
    if (lessonParam) {
      track.weeks.forEach((w, wi) => {
        w.lessons.forEach((l, li) => {
          if (l.id === lessonParam) { lesson = l; weekIdx = wi; lessonIdx = li; }
        });
      });
    }
    if (!lesson) { lesson = track.weeks[0]?.lessons[0]; weekIdx = 0; lessonIdx = 0; }

    PageLearn.currentLesson = lesson;
    const lessonKey = `${trackId}-${lesson.id}`;
    const isDone = Store.isLessonDone(lessonKey);

    // Find prev/next
    const allLessons = track.weeks.flatMap(w => w.lessons);
    const flatIdx = allLessons.findIndex(l => l.id === lesson.id);
    const prevLesson = flatIdx > 0 ? allLessons[flatIdx - 1] : null;
    const nextLesson = flatIdx < allLessons.length - 1 ? allLessons[flatIdx + 1] : null;

    Utils.render(`
      <div class="page learn-page">
        <!-- Sidebar -->
        <div class="learn-sidebar">
          <div class="sidebar-title">📚 ${track.title}</div>

          <!-- Track Switcher -->
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;padding:0 4px">
            ${Object.values(DataCourses.tracks).map(t => `
              <button class="btn btn-sm ${t.id === trackId ? 'btn-primary' : 'btn-secondary'}"
                onclick="Router.navigate('learn',{track:'${t.id}'})"
                style="padding:6px 10px;font-size:0.78rem">
                ${t.emoji} ${t.title}
              </button>
            `).join('')}
          </div>

          ${track.weeks.map(week => `
            <div class="sidebar-week">
              <div class="sidebar-week-title">
                📅 ${week.title.split('—')[0].trim()}
              </div>
              ${week.lessons.map(l => {
                const key = `${trackId}-${l.id}`;
                const done = Store.isLessonDone(key);
                const active = l.id === lesson.id;
                return `
                  <div class="sidebar-lesson ${active ? 'active' : ''} ${done ? 'done' : ''}"
                    onclick="Router.navigate('learn',{track:'${trackId}',lesson:'${l.id}'})">
                    <span class="lesson-check">${done ? '✅' : active ? '▶' : '○'}</span>
                    ${l.title}
                  </div>
                `;
              }).join('')}
            </div>
          `).join('')}

          <!-- Quiz CTA -->
          <div style="margin-top:24px;padding:16px;background:var(--primary)15;border:1px solid var(--primary)33;border-radius:var(--radius)">
            <div style="font-size:0.85rem;font-weight:700;color:var(--primary-light);margin-bottom:8px">🎯 جاهز للاختبار؟</div>
            <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:12px">اجتاز الاختبار عشان تفتح المرحلة الجاية</div>
            <button class="btn btn-primary btn-sm w-full" onclick="Router.navigate('quiz',{id:'${track.quizId}'})">
              ابدأ الاختبار
            </button>
          </div>
        </div>

        <!-- Content -->
        <div class="learn-content">
          <div class="lesson-header">
            <div class="lesson-track-label">${track.emoji} ${track.title}</div>
            <h1 class="lesson-title">${lesson.title}</h1>
            <div class="lesson-meta">
              <span class="lesson-xp">⭐ +${lesson.xp} XP</span>
              ${isDone ? '<span style="color:var(--success);font-weight:700">✅ مكتمل</span>' : ''}
              ${Store.isQuizPassed(track.quizId) ? `<span style="color:var(--accent);font-size:0.8rem;font-weight:700">🏆 اختبار مكتمل</span>` : ''}
            </div>
          </div>

          <div class="lesson-body">
            ${lesson.content || ''}
            ${lesson.code ? `
              <h3>مثال عملي</h3>
              ${Utils.codeBlock(lesson.code, lesson.codeLang || 'javascript')}
            ` : ''}
            ${lesson.proTip ? Utils.proTip(lesson.proTip) : ''}
          </div>

          <!-- Footer Nav -->
          <div class="lesson-footer">
            <div>
              ${prevLesson ? `
                <button class="btn btn-secondary" onclick="Router.navigate('learn',{track:'${trackId}',lesson:'${prevLesson.id}'})">
                  ← الدرس السابق
                </button>
              ` : '<div></div>'}
            </div>
            <div style="display:flex;gap:12px;flex-wrap:wrap">
              ${!isDone ? `
                <button class="btn btn-success" onclick="PageLearn.markDone('${lessonKey}',${lesson.xp})">
                  ✅ خلصت الدرس (+${lesson.xp} XP)
                </button>
              ` : `<span style="color:var(--success);font-weight:700;display:flex;align-items:center">✅ الدرس مكتمل</span>`}
              ${nextLesson ? `
                <button class="btn btn-primary" onclick="Router.navigate('learn',{track:'${trackId}',lesson:'${nextLesson.id}'})">
                  الدرس التالي →
                </button>
              ` : `
                <button class="btn btn-primary" onclick="Router.navigate('quiz',{id:'${track.quizId}'})">
                  🎯 ابدأ الاختبار →
                </button>
              `}
            </div>
          </div>
        </div>
      </div>
    `);

    Utils.initCopyBtns();
    Utils.scrollToTop();
  },

  markDone(lessonKey, xp) {
    const isNew = Store.completeLesson(lessonKey, xp);
    if (isNew) {
      Utils.toast(`أحسنت! +${xp} XP 🎉`, 'success');
      Utils.updateNavXp();
      // Update track progress
      PageLearn.updateTrackProgress();
    }
    // Re-render
    const params = Router.getParams();
    PageLearn.render(params);
  },

  updateTrackProgress() {
    const track = DataCourses.tracks[PageLearn.currentTrack];
    if (!track) return;
    const total = track.weeks.reduce((s, w) => s + w.lessons.length, 0);
    const done = Store.countCompleted(PageLearn.currentTrack);
    const pct = Math.round((done / total) * 100);
    const progress = Store.get('trackProgress') || {};
    progress[PageLearn.currentTrack] = pct;
    Store.set('trackProgress', progress);
  }
};

/* ===========================
   Page — Videos (YouTube Syllabi)
   =========================== */
const PageVideos = {
  render(params) {
    const courseId = params?.course || null;

    Utils.render(`
      <div class="page videos-page">
        <div class="roadmap-header" style="text-align:center;margin-bottom:40px">
          <h1 style="font-size:clamp(1.6rem,4vw,2.4rem);font-weight:900;color:var(--text-heading);margin-bottom:12px">
            🎥 كورسات يوتيوب
          </h1>
          <p style="color:var(--text-muted)">مناهج مفصلة مع timestamps لأحسن الكورسات العربية على يوتيوب</p>
        </div>

        ${DataVideos.courses.map(course => `
          <div class="video-course-card ${courseId === course.id ? 'open' : ''}" id="vc-${course.id}">
            <div class="video-course-header" onclick="PageVideos.toggle('${course.id}')">
              <div>
                <div class="video-course-title">${course.emoji} ${course.title}</div>
                <div class="video-course-meta">
                  👨‍🏫 ${course.instructor} • ⏱️ ${course.duration}
                </div>
              </div>
              <span class="collapse-icon">▼</span>
            </div>
            <div class="video-days">
              <div style="margin-bottom:16px">
                <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(course.searchQuery)}"
                   target="_blank" class="btn btn-secondary btn-sm">
                  🔍 ابحث على يوتيوب
                </a>
              </div>
              ${course.weeks.map(week => `
                <div class="video-day">
                  <div class="video-day-title">📅 ${week.title}</div>
                  ${week.motto ? `<div style="font-size:0.8rem;color:var(--text-muted);padding-right:16px;margin-bottom:8px;font-style:italic">"${week.motto}"</div>` : ''}
                  ${week.topics.map(t => `
                    <div class="video-topic">
                      <span class="video-timestamp">[${t.timestamp}]</span>
                      <div>
                        <div class="video-topic-title">${t.title}</div>
                        <div class="video-topic-desc">${t.desc}</div>
                      </div>
                    </div>
                  `).join('')}
                  ${week.snack ? Components.snackCard(week.snack) : ''}
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `);
  },

  toggle(id) {
    const card = document.getElementById('vc-' + id);
    if (card) card.classList.toggle('open');
  }
};
