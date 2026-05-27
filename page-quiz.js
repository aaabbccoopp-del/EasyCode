/* ===========================
   Page — Quiz
   =========================== */
const PageQuiz = {
  state: {
    quizId: null,
    questions: [],
    current: 0,
    answers: [],
    answered: false,
    finished: false,
    score: 0
  },

  render(params) {
    const quizId = params?.id || 'html-css';
    const quiz = DataQuizzes.quizzes[quizId];

    if (!quiz) {
      Utils.render(`<div class="page quiz-page"><div class="empty-state">
        <span class="empty-icon">❓</span>
        <div class="empty-title">الاختبار مش موجود</div>
        <a href="#roadmap" class="btn btn-primary mt-16">رجوع للخارطة</a>
      </div></div>`);
      return;
    }

    // Reset state
    PageQuiz.state = {
      quizId,
      questions: [...quiz.questions],
      current: 0,
      answers: new Array(quiz.questions.length).fill(null),
      answered: false,
      finished: false,
      score: 0
    };

    PageQuiz.renderQuestion();
  },

  renderQuestion() {
    const { questions, current, finished, score, quizId } = PageQuiz.state;
    const quiz = DataQuizzes.quizzes[quizId];

    if (finished) {
      PageQuiz.renderResult();
      return;
    }

    const q = questions[current];
    const total = questions.length;
    const pct = Math.round((current / total) * 100);
    const alreadyPassed = Store.isQuizPassed(quizId);

    Utils.render(`
      <div class="page quiz-page">
        <div class="quiz-header">
          <h1 style="font-size:clamp(1.4rem,3vw,2rem);font-weight:900;color:var(--text-heading);margin-bottom:8px">
            ${quiz.emoji} ${quiz.title}
          </h1>
          <p style="color:var(--text-muted);font-size:0.9rem">${quiz.desc}</p>
          ${alreadyPassed ? `<div style="margin-top:8px">${Utils.badge('✅ اجتزت هذا الاختبار من قبل', 'success')}</div>` : ''}
        </div>

        <!-- Progress -->
        <div class="quiz-progress-bar">
          <div class="quiz-progress-fill" style="width:${pct}%"></div>
        </div>
        <div class="quiz-counter">السؤال ${current + 1} من ${total}</div>

        <!-- Question Card -->
        <div class="quiz-question-card" id="questionCard">
          <div class="question-text">${q.q}</div>
          <div class="quiz-options">
            ${q.options.map((opt, i) => `
              <div class="quiz-option" id="opt-${i}" onclick="PageQuiz.answer(${i})">
                <span class="option-letter">${String.fromCharCode(65 + i)}</span>
                ${opt}
              </div>
            `).join('')}
          </div>
          <div class="quiz-explanation" id="explanation">
            <strong>التفسير:</strong> ${q.explain}
          </div>
        </div>

        <!-- Nav -->
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
          <div style="font-size:0.85rem;color:var(--text-muted)">
            ⭐ جائزة الاجتياز: +${quiz.xp} XP
          </div>
          <button class="btn btn-primary" id="nextBtn" style="display:none"
            onclick="PageQuiz.next()">
            ${current < total - 1 ? 'السؤال التالي →' : '🏁 شوف النتيجة'}
          </button>
        </div>
      </div>
    `);
  },

  answer(optIdx) {
    if (PageQuiz.state.answered) return;
    PageQuiz.state.answered = true;

    const q = PageQuiz.state.questions[PageQuiz.state.current];
    const correct = q.answer;
    PageQuiz.state.answers[PageQuiz.state.current] = optIdx;

    if (optIdx === correct) PageQuiz.state.score++;

    // Visual feedback
    document.querySelectorAll('.quiz-option').forEach((el, i) => {
      if (i === correct) el.classList.add('correct');
      else if (i === optIdx && optIdx !== correct) el.classList.add('wrong');
      el.style.pointerEvents = 'none';
    });

    // Show explanation
    document.getElementById('explanation')?.classList.add('show');

    // Show next btn
    const nextBtn = document.getElementById('nextBtn');
    if (nextBtn) nextBtn.style.display = 'inline-flex';
  },

  next() {
    PageQuiz.state.current++;
    PageQuiz.state.answered = false;

    if (PageQuiz.state.current >= PageQuiz.state.questions.length) {
      PageQuiz.state.finished = true;
      PageQuiz.renderResult();
    } else {
      PageQuiz.renderQuestion();
    }
  },

  renderResult() {
    const { score, questions, quizId } = PageQuiz.state;
    const total = questions.length;
    const quiz = DataQuizzes.quizzes[quizId];
    const passed = Store.completeQuiz(quizId, score, total);
    const pct = Math.round((score / total) * 100);

    const emoji = pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : pct >= 50 ? '😅' : '😢';
    const msg = passed
      ? 'عظيم! اجتزت الاختبار وفتحت المرحلة الجاية! 🚀'
      : 'تقدر تجرب تاني — المرة دي هتعدي إن شاء الله!';

    Utils.updateNavXp();

    Utils.render(`
      <div class="page quiz-page">
        <div class="quiz-result">
          <span class="result-emoji">${emoji}</span>
          <div class="result-score ${passed ? 'result-pass' : 'result-fail'}">
            ${score} / ${total}
          </div>
          <div class="result-label">${pct}% إجابات صح</div>

          <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:28px;max-width:400px;margin:24px auto">
            <div style="font-size:1rem;font-weight:700;color:${passed ? 'var(--success)' : 'var(--danger)'};margin-bottom:12px">
              ${passed ? '✅ ناجح!' : '❌ لم تجتز'}
            </div>
            <div style="font-size:0.9rem;color:var(--text-muted);line-height:1.7;margin-bottom:16px">${msg}</div>
            ${passed ? `
              <div style="font-size:0.9rem;color:var(--warning);font-weight:700">⭐ +${quiz.xp} XP</div>
              ${quiz.unlocks ? `<div style="font-size:0.85rem;color:var(--accent);margin-top:8px">🔓 فتحت: المرحلة التالية!</div>` : ''}
            ` : ''}
          </div>

          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:8px">
            ${!passed ? `<button class="btn btn-primary" onclick="PageQuiz.render({id:'${quizId}'})">🔄 حاول تاني</button>` : ''}
            <a href="#roadmap" class="btn btn-secondary">🗺️ رجوع للخارطة</a>
            <a href="#learn" class="btn btn-secondary">📚 الدروس</a>
          </div>

          <!-- Review answers -->
          <div style="max-width:700px;margin:40px auto;text-align:right">
            <h3 style="font-size:1rem;font-weight:800;color:var(--text-heading);margin-bottom:20px">📋 مراجعة الإجابات</h3>
            ${questions.map((q, i) => {
              const userAns = PageQuiz.state.answers[i];
              const correct = userAns === q.answer;
              return `
                <div style="background:var(--bg-card);border:1px solid ${correct ? 'var(--success)' : 'var(--danger)'}33;border-radius:var(--radius);padding:16px 20px;margin-bottom:10px">
                  <div style="font-weight:700;color:var(--text);margin-bottom:8px">${i + 1}. ${q.q}</div>
                  <div style="font-size:0.85rem;margin-bottom:4px">
                    <span style="color:${correct ? 'var(--success)' : 'var(--danger)'}">
                      ${correct ? '✅' : '❌'} إجابتك: ${q.options[userAns] ?? 'لم تجب'}
                    </span>
                  </div>
                  ${!correct ? `<div style="font-size:0.85rem;color:var(--success)">✓ الصح: ${q.options[q.answer]}</div>` : ''}
                  <div style="font-size:0.82rem;color:var(--text-muted);margin-top:6px">💡 ${q.explain}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `);
  }
};
