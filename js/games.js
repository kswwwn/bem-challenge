/* ==========================================================================
   BEM CHALLENGE — All 6 Real Interactive Game Engines
   1. mcq    — تحدي الاختيار الصحيح
   2. speed  — سباق ضد الوقت
   3. error  — اكتشف الخطأ
   4. match  — اربط الإجابة (Drag & Drop + Tap/Click)
   5. memory — تحدي الذاكرة (3D Flip Cards)
   6. exam   — امتحان تجريبي BEM (Score /20 + Timer + Full Review)
   ========================================================================== */

(function () {
  const LETTERS = ['أ', 'ب', 'ج', 'د'];
  let activeTimer = null;
  let activeCleanupFns = [];

  function cleanup() {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
    activeCleanupFns.forEach((fn) => {
      try { fn(); } catch {}
    });
    activeCleanupFns = [];
  }

  function getSubjectName(id) {
    const s = window.BEMStore.getContent().subjects.find((x) => x.id === id);
    return s ? s.name : 'عام';
  }

  function prepareQuestion(q) {
    const tagged = q.options.map((text, idx) => ({ text, isCorrect: idx === Number(q.correct) }));
    const shuffled = window.BEMUI.shuffle(tagged);
    return {
      ...q,
      shuffledOptions: shuffled.map((o) => o.text),
      correctIdx: shuffled.findIndex((o) => o.isCorrect)
    };
  }

  function filterBySubjectAndDiff(list, subjectId, difficulty, lesson) {
    let out = list.slice();
    if (subjectId && subjectId !== 'all') {
      out = out.filter((item) => item.subjectId === subjectId);
    }
    if (difficulty && difficulty !== 'all') {
      const dFiltered = out.filter((item) => item.difficulty === difficulty);
      if (dFiltered.length > 0) out = dFiltered;
    }
    if (lesson && lesson !== 'all') {
      const lFiltered = out.filter((item) => item.lesson === lesson);
      if (lFiltered.length > 0) out = lFiltered;
    }
    return out;
  }

  function renderSetup(container, gameId, preset = {}, onComplete) {
    cleanup();
    const content = window.BEMStore.getContent();
    const game = content.games.find((g) => g.id === gameId) || content.games[0];
    const selectedSubject = preset.subjectId || 'all';
    const subjectsOpts = [
      `<option value="all" ${selectedSubject === 'all' ? 'selected' : ''}>🌟 جميع المواد (متنوع)</option>`,
      ...content.subjects.map((s) => `<option value="${s.id}" ${selectedSubject === s.id ? 'selected' : ''}>${s.icon} ${window.BEMUI.escapeHtml(s.name)}</option>`)
    ].join('');

    const showDiff = ['mcq', 'speed', 'error'].includes(gameId);
    const showExamOpts = gameId === 'exam';

    container.innerHTML = `
      <div class="game-arena">
        <div class="game-topbar">
          <button class="btn btn-secondary btn-sm" id="game-back-btn">→ العودة</button>
          <span class="pill pill-amber">${window.BEMUI.escapeHtml(game.xpLabel)}</span>
        </div>
        <div class="game-setup-card">
          <div class="setup-header">
            <div class="setup-icon">${game.icon}</div>
            <div>
              <h2 style="font-size:1.5rem;font-weight:900;">${window.BEMUI.escapeHtml(game.title)}</h2>
              <p style="color:var(--text-secondary);margin-top:4px;">${window.BEMUI.escapeHtml(game.desc)}</p>
            </div>
          </div>

          <div class="setup-options">
            <div class="form-group">
              <label class="form-label" for="setup-subject">اختر المادة</label>
              <select class="select" id="setup-subject">${subjectsOpts}</select>
            </div>
            ${showDiff ? `
            <div class="form-group">
              <label class="form-label" for="setup-diff">مستوى الصعوبة</label>
              <select class="select" id="setup-diff">
                <option value="all">كل المستويات</option>
                <option value="easy">سهل</option>
                <option value="medium">متوسط</option>
                <option value="hard">صعب</option>
              </select>
            </div>` : ''}
            ${showExamOpts ? `
            <div class="form-group">
              <label class="form-label" for="setup-count">عدد الأسئلة</label>
              <select class="select" id="setup-count">
                <option value="10">10 أسئلة (سريع)</option>
                <option value="15">15 سؤالًا (متوسط)</option>
                <option value="20" selected>20 سؤالًا (محاكاة كاملة)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="setup-mins">المدة الزمنية</label>
              <select class="select" id="setup-mins">
                <option value="10">10 دقائق</option>
                <option value="15" selected>15 دقيقة</option>
                <option value="20">20 دقيقة</option>
              </select>
            </div>` : ''}
          </div>

          <button class="btn btn-primary btn-lg" id="setup-start-btn" style="width:100%;">
            🚀 ابدأ ${gameId === 'exam' ? 'الامتحان التجريبي' : 'اللعب الآن'}
          </button>
        </div>
      </div>
    `;

    document.getElementById('game-back-btn').addEventListener('click', () => {
      cleanup();
      window.BEMApp.navigate(preset.returnTo || 'games');
    });

    document.getElementById('setup-start-btn').addEventListener('click', () => {
      const subjectId = document.getElementById('setup-subject').value;
      const diffEl = document.getElementById('setup-diff');
      const difficulty = diffEl ? diffEl.value : 'all';
      const countEl = document.getElementById('setup-count');
      const minsEl = document.getElementById('setup-mins');

      startGame(container, gameId, {
        subjectId,
        difficulty,
        lesson: preset.lesson || 'all',
        count: countEl ? Number(countEl.value) : 6,
        durationMin: minsEl ? Number(minsEl.value) : 15,
        returnTo: preset.returnTo || 'games'
      }, onComplete);
    });
  }

  function renderResult(container, { emoji, title, scoreBig, scoreCls, subtitle, stats, xpAdded, newBadges, onReplay, returnTo, extraHtml = '' }) {
    cleanup();
    if (scoreCls === 'good') {
      window.BEMUI.sfx.win();
      window.BEMUI.launchConfetti(2600);
    }
    if (newBadges && newBadges.length) {
      window.BEMUI.showBadgeToasts(newBadges);
    }
    if (window.BEMApp) window.BEMApp.refreshHeaderStats();

    container.innerHTML = `
      <div class="game-arena">
        <div class="result-card">
          <div class="result-emoji">${emoji}</div>
          <h2 style="font-size:1.55rem;font-weight:900;">${window.BEMUI.escapeHtml(title)}</h2>
          <div class="result-score-big ${scoreCls}">${scoreBig}</div>
          <p style="color:var(--text-secondary);max-width:520px;margin:0 auto;">${subtitle}</p>

          <div class="result-stats-row">
            ${stats.map((s) => `
              <div class="result-stat">
                <strong>${s.value}</strong>
                <span>${s.label}</span>
              </div>
            `).join('')}
          </div>

          <div style="display:inline-flex;align-items:center;gap:8px;padding:9px 18px;border-radius:99px;background:rgba(251,191,36,0.14);border:1px solid rgba(251,191,36,0.35);color:#fde68a;font-weight:800;">
            ✨ ربحت +${xpAdded} XP
          </div>

          ${extraHtml}

          <div class="result-actions">
            <button class="btn btn-primary" id="res-replay-btn">🔄 العب جولة أخرى</button>
            <button class="btn btn-secondary" id="res-dash-btn">📊 لوحة التلميذ</button>
            <button class="btn btn-ghost" id="res-home-btn">🏠 الرئيسية</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('res-replay-btn').addEventListener('click', onReplay);
    document.getElementById('res-dash-btn').addEventListener('click', () => window.BEMApp.navigate('dashboard'));
    document.getElementById('res-home-btn').addEventListener('click', () => window.BEMApp.navigate(returnTo || 'home'));
  }

  /* ========================================================================
     Engine 1 & 3: MCQ Challenge & Spot the Error
     ======================================================================== */
  function runQuizGame(container, gameId, opts) {
    cleanup();
    const content = window.BEMStore.getContent();
    const isError = gameId === 'error';
    const isDaily = Boolean(opts.isDaily);
    const sourceList = isDaily && opts.customQuestions
      ? opts.customQuestions
      : filterBySubjectAndDiff(isError ? content.spotErrors : content.mcq, opts.subjectId, opts.difficulty, opts.lesson);

    const pool = window.BEMUI.shuffle(sourceList).slice(0, isDaily ? sourceList.length : (isError ? 6 : 7)).map(prepareQuestion);

    if (!pool.length) {
      container.innerHTML = `<div class="game-arena"><div class="panel empty-state"><div class="empty-emoji">📭</div><h3>لا توجد أسئلة كافية لهذا الاختيار</h3><p style="margin:10px 0 18px;">جرّب اختيار «جميع المواد» أو إضافة أسئلة جديدة من لوحة المشرف.</p><button class="btn btn-primary" id="empty-back">العودة</button></div></div>`;
      document.getElementById('empty-back').addEventListener('click', () => window.BEMApp.navigate('games'));
      return;
    }

    let idx = 0;
    let correct = 0;
    let earnedXp = 0;
    let answered = false;
    const perXp = isError ? 20 : 15;

    function render() {
      const q = pool[idx];
      const diff = window.BEMUI.diffLabel(q.difficulty);
      const pct = Math.round((idx / pool.length) * 100);

      container.innerHTML = `
        <div class="game-arena">
          <div class="game-topbar">
            <button class="btn btn-secondary btn-sm" id="q-quit-btn">✕ خروج</button>
            <div class="game-hud">
              <span class="hud-pill">${isDaily ? '🔥 تحدي اليوم' : isError ? '🔎 اكتشف الخطأ' : '🎯 الاختيار الصحيح'}</span>
              <span class="hud-pill">السؤال <span class="ltr">${idx + 1} / ${pool.length}</span></span>
              <span class="hud-pill" style="color:#fde68a;">✨ ${earnedXp} XP</span>
            </div>
          </div>
          <div class="game-progress-bar"><span style="width:${pct}%"></span></div>

          <div class="question-stage">
            <div class="q-meta">
              <span class="pill pill-purple">${window.BEMUI.escapeHtml(getSubjectName(q.subjectId))}</span>
              <span class="pill pill-cyan">${window.BEMUI.escapeHtml(q.lesson || 'مراجعة عامة')}</span>
              <span class="pill ${diff.cls}">${diff.text}</span>
            </div>

            ${isError && q.statement ? `<div class="q-prompt-box error-statement">⚠️ ${q.statement}</div>` : ''}
            <h2 class="q-prompt">${q.question}</h2>

            <div class="options-grid" id="options-area">
              ${q.shuffledOptions.map((opt, i) => `
                <button class="option-btn" data-idx="${i}">
                  <span class="option-letter">${LETTERS[i] || i + 1}</span>
                  <span>${opt}</span>
                </button>
              `).join('')}
            </div>

            <div id="feedback-slot"></div>
            <div class="stage-footer">
              <span style="color:var(--text-muted);font-size:0.86rem;">اختر الإجابة الأنسب لعرض التصحيح والشرح مباشرة</span>
              <button class="btn btn-primary hidden" id="q-next-btn">${idx + 1 === pool.length ? 'عرض النتيجة النهائية' : 'السؤال التالي ←'}</button>
            </div>
          </div>
        </div>
      `;

      document.getElementById('q-quit-btn').addEventListener('click', () => {
        cleanup();
        window.BEMApp.navigate(opts.returnTo || 'games');
      });

      const buttons = container.querySelectorAll('.option-btn');
      answered = false;
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.dataset.idx);
          const isRight = chosen === q.correctIdx;

          buttons.forEach((b, i) => {
            b.disabled = true;
            if (i === q.correctIdx) b.classList.add('correct');
            else if (i === chosen && !isRight) b.classList.add('wrong');
          });

          if (isRight) {
            correct++;
            earnedXp += perXp;
            window.BEMUI.sfx.correct();
          } else {
            window.BEMUI.sfx.wrong();
          }

          document.getElementById('feedback-slot').innerHTML = `
            <div class="feedback-box ${isRight ? 'correct' : 'wrong'}">
              <div class="feedback-title">${isRight ? `✅ أحسنت! إجابة صحيحة (+${perXp} XP)` : '❌ إجابة غير صحيحة — إليك التصحيح:'}</div>
              <div class="feedback-text">${q.explanation || ''}</div>
            </div>
          `;
          document.getElementById('q-next-btn').classList.remove('hidden');
        });
      });

      document.getElementById('q-next-btn').addEventListener('click', () => {
        if (idx + 1 < pool.length) {
          idx++;
          render();
        } else {
          const bonus = isDaily ? 40 : (correct === pool.length ? 25 : 0);
          const totalXp = earnedXp + bonus;
          const ratio = correct / pool.length;
          const saved = window.BEMStore.recordGameSession({
            gameId: isError ? 'error' : 'mcq',
            title: isDaily ? 'تحدي اليوم' : (isError ? 'اكتشف الخطأ' : 'تحدي الاختيار الصحيح'),
            subjectId: opts.subjectId || 'all',
            correct,
            total: pool.length,
            xp: totalXp,
            isDaily,
            detail: `${correct} من ${pool.length} صحيح`
          });

          renderResult(container, {
            emoji: ratio >= 0.8 ? '🏆' : ratio >= 0.5 ? '👏' : '💪',
            title: isDaily ? 'أتممت تحدي اليوم!' : (ratio >= 0.8 ? 'أداء رائع يا بطل!' : ratio >= 0.5 ? 'مجهود جيد جدًا!' : 'واصل التدريب وستتحسن!'),
            scoreBig: `<span class="ltr">${correct} / ${pool.length}</span>`,
            scoreCls: ratio >= 0.7 ? 'good' : ratio >= 0.45 ? 'mid' : 'low',
            subtitle: bonus ? `حصلت أيضًا على مكافأة إضافية قدرها +${bonus} XP! 🚀` : 'كل سؤال تتدرب عليه يقرّبك أكثر من التفوق في البيام.',
            stats: [
              { value: `${Math.round(ratio * 100)}%`, label: 'نسبة الدقة' },
              { value: `${correct}`, label: 'إجابات صحيحة' },
              { value: `${pool.length - correct}`, label: 'تحتاج مراجعة' }
            ],
            xpAdded: saved.xpAdded,
            newBadges: saved.newBadges,
            returnTo: opts.returnTo,
            onReplay: () => runQuizGame(container, gameId, opts)
          });
        }
      });
    }

    render();
  }

  /* ========================================================================
     Engine 2: Speed Race (سباق ضد الوقت)
     ======================================================================== */
  function runSpeedRace(container, opts) {
    cleanup();
    const content = window.BEMStore.getContent();
    const sourceList = filterBySubjectAndDiff(content.mcq, opts.subjectId, opts.difficulty, opts.lesson);
    const pool = window.BEMUI.shuffle(sourceList).slice(0, 8).map(prepareQuestion);

    if (!pool.length) {
      container.innerHTML = `<div class="game-arena"><div class="panel empty-state"><div class="empty-emoji">⏱️</div><h3>لا توجد أسئلة متاحة</h3><button class="btn btn-primary" id="sp-back">العودة</button></div></div>`;
      document.getElementById('sp-back').addEventListener('click', () => window.BEMApp.navigate('games'));
      return;
    }

    const Q_TIME = 15;
    let idx = 0;
    let correct = 0;
    let earnedXp = 0;
    let speedBonusTotal = 0;
    let answered = false;
    let timeLeft = Q_TIME;

    function stopTimer() {
      if (activeTimer) {
        clearInterval(activeTimer);
        activeTimer = null;
      }
    }

    function finishRace() {
      stopTimer();
      const ratio = correct / pool.length;
      const saved = window.BEMStore.recordGameSession({
        gameId: 'speed',
        title: 'سباق ضد الوقت',
        subjectId: opts.subjectId || 'all',
        correct,
        total: pool.length,
        xp: earnedXp,
        detail: `${correct}/${pool.length} (+${speedBonusTotal} سرعة)`
      });
      renderResult(container, {
        emoji: ratio >= 0.75 ? '⚡' : '🔥',
        title: 'انتهى السباق!',
        scoreBig: `<span class="ltr">${correct} / ${pool.length}</span>`,
        scoreCls: ratio >= 0.7 ? 'good' : ratio >= 0.45 ? 'mid' : 'low',
        subtitle: `جمعت <strong>${speedBonusTotal} XP</strong> نقاط إضافية بفضل سرعة بديهتك!`,
        stats: [
          { value: `${Math.round(ratio * 100)}%`, label: 'الدقة' },
          { value: `+${speedBonusTotal}`, label: 'نقاط السرعة' },
          { value: `${earnedXp}`, label: 'إجمالي XP' }
        ],
        xpAdded: saved.xpAdded,
        newBadges: saved.newBadges,
        returnTo: opts.returnTo,
        onReplay: () => runSpeedRace(container, opts)
      });
    }

    function render() {
      stopTimer();
      const q = pool[idx];
      timeLeft = Q_TIME;
      answered = false;

      container.innerHTML = `
        <div class="game-arena">
          <div class="game-topbar">
            <button class="btn btn-secondary btn-sm" id="sp-quit">✕ خروج</button>
            <div class="game-hud">
              <span class="hud-pill timer" id="sp-timer">⏱ ${timeLeft}s</span>
              <span class="hud-pill">${idx + 1} / ${pool.length}</span>
              <span class="hud-pill" style="color:#fde68a;">⚡ ${earnedXp} XP</span>
            </div>
          </div>
          <div class="speed-meter">
            <span style="font-size:0.8rem;font-weight:800;color:var(--text-muted);">الوقت</span>
            <div class="speed-bar"><span id="sp-bar" style="width:100%"></span></div>
          </div>

          <div class="question-stage">
            <div class="q-meta">
              <span class="pill pill-purple">${window.BEMUI.escapeHtml(getSubjectName(q.subjectId))}</span>
              <span class="pill pill-amber">مكافأة السرعة نشطة!</span>
            </div>
            <h2 class="q-prompt">${q.question}</h2>
            <div class="options-grid">
              ${q.shuffledOptions.map((opt, i) => `
                <button class="option-btn" data-idx="${i}">
                  <span class="option-letter">${LETTERS[i] || i + 1}</span>
                  <span>${opt}</span>
                </button>
              `).join('')}
            </div>
            <div id="sp-feedback"></div>
            <div class="stage-footer">
              <span style="color:var(--text-muted);font-size:0.84rem;">كلما أجبت أسرع ربحت نقاط XP إضافية!</span>
              <button class="btn btn-primary hidden" id="sp-next">${idx + 1 === pool.length ? 'إنهاء السباق' : 'التالي ←'}</button>
            </div>
          </div>
        </div>
      `;

      document.getElementById('sp-quit').addEventListener('click', () => {
        cleanup();
        window.BEMApp.navigate(opts.returnTo || 'games');
      });

      const timerEl = document.getElementById('sp-timer');
      const barEl = document.getElementById('sp-bar');
      const buttons = container.querySelectorAll('.option-btn');
      const nextBtn = document.getElementById('sp-next');

      function reveal(chosen) {
        if (answered) return;
        answered = true;
        stopTimer();
        const isRight = chosen === q.correctIdx;
        buttons.forEach((b, i) => {
          b.disabled = true;
          if (i === q.correctIdx) b.classList.add('correct');
          else if (i === chosen && !isRight) b.classList.add('wrong');
        });

        let msg = '';
        if (isRight) {
          correct++;
          const speedBonus = Math.max(0, Math.round(timeLeft));
          const totalGain = 10 + speedBonus;
          earnedXp += totalGain;
          speedBonusTotal += speedBonus;
          window.BEMUI.sfx.correct();
          msg = `<div class="feedback-box correct"><div class="feedback-title">⚡ سريع وصحيح! +10 أساسي و +${speedBonus} سرعة</div><div class="feedback-text">${q.explanation || ''}</div></div>`;
        } else {
          window.BEMUI.sfx.wrong();
          msg = `<div class="feedback-box wrong"><div class="feedback-title">${chosen === -1 ? '⏰ انتهى الوقت!' : '❌ خطأ!'}</div><div class="feedback-text">${q.explanation || ''}</div></div>`;
        }
        document.getElementById('sp-feedback').innerHTML = msg;
        nextBtn.classList.remove('hidden');
      }

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => reveal(Number(btn.dataset.idx)));
      });

      nextBtn.addEventListener('click', () => {
        if (idx + 1 < pool.length) {
          idx++;
          render();
        } else {
          finishRace();
        }
      });

      const tickStart = Date.now();
      activeTimer = setInterval(() => {
        const elapsed = (Date.now() - tickStart) / 1000;
        timeLeft = Math.max(0, Q_TIME - elapsed);
        if (timerEl) {
          timerEl.textContent = `⏱ ${Math.ceil(timeLeft)}s`;
          timerEl.classList.toggle('danger', timeLeft <= 5);
        }
        if (barEl) barEl.style.width = `${(timeLeft / Q_TIME) * 100}%`;
        if (timeLeft <= 0) {
          reveal(-1);
        }
      }, 100);
    }

    render();
  }

  /* ========================================================================
     Engine 4: Match Concepts & Definitions (Drag & Drop + Tap/Click)
     ======================================================================== */
  function runMatchGame(container, opts) {
    cleanup();
    const content = window.BEMStore.getContent();
    let pool = opts.subjectId && opts.subjectId !== 'all'
      ? content.pairs.filter((p) => p.subjectId === opts.subjectId)
      : content.pairs;
    if (pool.length < 4) pool = content.pairs;

    const roundPairs = window.BEMUI.shuffle(pool).slice(0, 6);
    const terms = window.BEMUI.shuffle(roundPairs.map((p) => ({ id: p.id, html: p.term })));
    const defs = window.BEMUI.shuffle(roundPairs.map((p) => ({ id: p.id, html: p.def })));

    let selectedTerm = null;
    let selectedDef = null;
    const matchedIds = new Set();
    let mistakes = 0;
    const startedAt = Date.now();

    function checkMatch(termId, defId) {
      if (!termId || !defId || matchedIds.has(termId) || matchedIds.has(defId)) return;
      const tBtn = container.querySelector(`.match-item[data-side="term"][data-id="${termId}"]`);
      const dBtn = container.querySelector(`.match-item[data-side="def"][data-id="${defId}"]`);
      if (termId === defId) {
        matchedIds.add(termId);
        window.BEMUI.sfx.correct();
        if (tBtn) { tBtn.classList.remove('selected'); tBtn.classList.add('matched'); tBtn.draggable = false; }
        if (dBtn) { dBtn.classList.remove('selected'); dBtn.classList.add('matched'); }
        selectedTerm = null;
        selectedDef = null;
        document.getElementById('match-count').textContent = `${matchedIds.size} / ${roundPairs.length}`;
        if (matchedIds.size === roundPairs.length) {
          const secs = Math.round((Date.now() - startedAt) / 1000);
          const xp = Math.max(25, 45 - mistakes * 4);
          const saved = window.BEMStore.recordGameSession({
            gameId: 'match',
            title: 'اربط الإجابة',
            subjectId: opts.subjectId || 'all',
            correct: roundPairs.length,
            total: roundPairs.length + mistakes,
            xp,
            detail: `${roundPairs.length} أزواج (${mistakes} خطأ)`
          });
          setTimeout(() => {
            renderResult(container, {
              emoji: mistakes === 0 ? '🧩' : '👏',
              title: 'أتممت المطابقة بنجاح!',
              scoreBig: `<span class="ltr">${roundPairs.length} / ${roundPairs.length}</span>`,
              scoreCls: mistakes <= 2 ? 'good' : 'mid',
              subtitle: `ربطت جميع المفاهيم بتعريفاتها في ${secs} ثانية.`,
              stats: [
                { value: `${secs}s`, label: 'الزمن' },
                { value: `${mistakes}`, label: 'محاولات خاطئة' },
                { value: `${roundPairs.length}`, label: 'أزواج متطابقة' }
              ],
              xpAdded: saved.xpAdded,
              newBadges: saved.newBadges,
              returnTo: opts.returnTo,
              onReplay: () => runMatchGame(container, opts)
            });
          }, 450);
        }
      } else {
        mistakes++;
        window.BEMUI.sfx.wrong();
        if (tBtn) tBtn.classList.add('wrong-flash');
        if (dBtn) dBtn.classList.add('wrong-flash');
        document.getElementById('match-mistakes').textContent = mistakes;
        selectedTerm = null;
        selectedDef = null;
        setTimeout(() => {
          if (tBtn) tBtn.classList.remove('wrong-flash', 'selected');
          if (dBtn) dBtn.classList.remove('wrong-flash', 'selected');
        }, 380);
      }
    }

    container.innerHTML = `
      <div class="game-arena">
        <div class="game-topbar">
          <button class="btn btn-secondary btn-sm" id="mt-quit">✕ خروج</button>
          <div class="game-hud">
            <span class="hud-pill">🧩 المتطابق: <strong id="match-count" class="ltr">0 / ${roundPairs.length}</strong></span>
            <span class="hud-pill" style="color:#fda4af;">أخطاء: <strong id="match-mistakes">0</strong></span>
          </div>
        </div>
        <div class="question-stage">
          <div class="q-meta">
            <span class="pill pill-purple">${opts.subjectId && opts.subjectId !== 'all' ? getSubjectName(opts.subjectId) : 'متعدد المواد'}</span>
          </div>
          <div class="match-instructions">👆 اسحب المفهوم وأفلته فوق التعريف المناسب، أو انقر على عنصر من كل عمود للربط (مثالي للهاتف).</div>
          <div class="match-board">
            <div>
              <div class="match-col-title">📌 المفاهيم / العناصر</div>
              <div class="match-list">
                ${terms.map((t) => `<button class="match-item" draggable="true" data-side="term" data-id="${t.id}">${t.html}</button>`).join('')}
              </div>
            </div>
            <div>
              <div class="match-col-title">💡 التعريفات / الإجابات</div>
              <div class="match-list">
                ${defs.map((d) => `<button class="match-item" data-side="def" data-id="${d.id}">${d.html}</button>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('mt-quit').addEventListener('click', () => {
      cleanup();
      window.BEMApp.navigate(opts.returnTo || 'games');
    });

    // Click / Tap matching
    container.querySelectorAll('.match-item[data-side="term"]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.id;
        if (matchedIds.has(id)) return;
        container.querySelectorAll('.match-item[data-side="term"]').forEach((x) => x.classList.remove('selected'));
        selectedTerm = id;
        el.classList.add('selected');
        if (selectedDef) checkMatch(selectedTerm, selectedDef);
      });
      el.addEventListener('dragstart', (e) => {
        if (matchedIds.has(el.dataset.id)) return e.preventDefault();
        e.dataTransfer.setData('text/plain', el.dataset.id);
        el.classList.add('selected');
      });
      el.addEventListener('dragend', () => el.classList.remove('selected'));
    });

    container.querySelectorAll('.match-item[data-side="def"]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.id;
        if (matchedIds.has(id)) return;
        container.querySelectorAll('.match-item[data-side="def"]').forEach((x) => x.classList.remove('selected'));
        selectedDef = id;
        el.classList.add('selected');
        if (selectedTerm) checkMatch(selectedTerm, selectedDef);
      });
      el.addEventListener('dragover', (e) => {
        if (matchedIds.has(el.dataset.id)) return;
        e.preventDefault();
        el.classList.add('drag-over');
      });
      el.addEventListener('dragleave', () => el.classList.remove('drag-over'));
      el.addEventListener('drop', (e) => {
        e.preventDefault();
        el.classList.remove('drag-over');
        const draggedId = e.dataTransfer.getData('text/plain');
        if (draggedId) checkMatch(draggedId, el.dataset.id);
      });
    });
  }

  /* ========================================================================
     Engine 5: Memory Flip Cards (تحدي الذاكرة)
     ======================================================================== */
  function runMemoryGame(container, opts) {
    cleanup();
    const content = window.BEMStore.getContent();
    let pool = opts.subjectId && opts.subjectId !== 'all'
      ? content.pairs.filter((p) => p.subjectId === opts.subjectId)
      : content.pairs;
    if (pool.length < 6) pool = content.pairs;

    const chosen = window.BEMUI.shuffle(pool).slice(0, 6);
    const cards = window.BEMUI.shuffle([
      ...chosen.map((p) => ({ pairId: p.id, kind: 'مفهوم', html: p.term })),
      ...chosen.map((p) => ({ pairId: p.id, kind: 'تعريف', html: p.def }))
    ]);

    let first = null;
    let lock = false;
    let moves = 0;
    let matchedCount = 0;
    let elapsed = 0;

    container.innerHTML = `
      <div class="game-arena">
        <div class="game-topbar">
          <button class="btn btn-secondary btn-sm" id="mem-quit">✕ خروج</button>
          <div class="game-hud">
            <span class="hud-pill timer" id="mem-timer">⏱ 00:00</span>
            <span class="hud-pill">🔄 المحاولات: <strong id="mem-moves">0</strong></span>
            <span class="hud-pill">✅ الأزواج: <strong id="mem-matched" class="ltr">0 / ${chosen.length}</strong></span>
          </div>
        </div>
        <div class="question-stage">
          <div class="q-meta">
            <span class="pill pill-purple">${opts.subjectId && opts.subjectId !== 'all' ? getSubjectName(opts.subjectId) : 'متعدد المواد'}</span>
            <span class="pill pill-cyan">اقلب بطاقتين متطابقتين (مفهوم ↔ تعريف)</span>
          </div>
          <div class="memory-grid" id="memory-grid">
            ${cards.map((c, idx) => `
              <div class="mem-card" data-idx="${idx}" data-pair="${c.pairId}" role="button" tabindex="0" aria-label="بطاقة ${idx + 1}">
                <div class="mem-inner">
                  <div class="mem-face mem-front">?</div>
                  <div class="mem-face mem-back">
                    <div class="mem-kind">${c.kind}</div>
                    <div>${c.html}</div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    document.getElementById('mem-quit').addEventListener('click', () => {
      cleanup();
      window.BEMApp.navigate(opts.returnTo || 'games');
    });

    activeTimer = setInterval(() => {
      elapsed++;
      const el = document.getElementById('mem-timer');
      if (el) el.textContent = `⏱ ${window.BEMUI.formatTime(elapsed)}`;
    }, 1000);

    function handleCard(cardEl) {
      if (lock || cardEl.classList.contains('flipped') || cardEl.classList.contains('matched')) return;
      window.BEMUI.sfx.flip();
      cardEl.classList.add('flipped');

      if (!first) {
        first = cardEl;
        return;
      }

      moves++;
      document.getElementById('mem-moves').textContent = moves;
      const second = cardEl;

      if (first.dataset.pair === second.dataset.pair) {
        matchedCount++;
        first.classList.add('matched');
        second.classList.add('matched');
        first = null;
        window.BEMUI.sfx.correct();
        document.getElementById('mem-matched').textContent = `${matchedCount} / ${chosen.length}`;

        if (matchedCount === chosen.length) {
          cleanup();
          const xp = Math.max(30, 60 - Math.max(0, moves - chosen.length) * 2);
          const saved = window.BEMStore.recordGameSession({
            gameId: 'memory',
            title: 'تحدي الذاكرة',
            subjectId: opts.subjectId || 'all',
            correct: chosen.length,
            total: Math.max(chosen.length, moves),
            xp,
            detail: `${moves} محاولة في ${window.BEMUI.formatTime(elapsed)}`
          });
          setTimeout(() => {
            renderResult(container, {
              emoji: '🧠',
              title: 'ذاكرة خارقة!',
              scoreBig: `${moves} محاولة`,
              scoreCls: moves <= 12 ? 'good' : 'mid',
              subtitle: `عُثر على جميع الأزواج في ${window.BEMUI.formatTime(elapsed)}!`,
              stats: [
                { value: `${window.BEMUI.formatTime(elapsed)}`, label: 'الزمن الكلي' },
                { value: `${moves}`, label: 'عدد المحاولات' },
                { value: `${chosen.length}`, label: 'الأزواج المكتشفة' }
              ],
              xpAdded: saved.xpAdded,
              newBadges: saved.newBadges,
              returnTo: opts.returnTo,
              onReplay: () => runMemoryGame(container, opts)
            });
          }, 500);
        }
      } else {
        lock = true;
        window.BEMUI.sfx.wrong();
        const prev = first;
        first = null;
        setTimeout(() => {
          prev.classList.remove('flipped');
          second.classList.remove('flipped');
          lock = false;
        }, 850);
      }
    }

    container.querySelectorAll('.mem-card').forEach((card) => {
      card.addEventListener('click', () => handleCard(card));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCard(card);
        }
      });
    });
  }

  /* ========================================================================
     Engine 6: BEM Mock Exam (امتحان تجريبي BEM — /20 + Timer + Review)
     ======================================================================== */
  function runMockExam(container, opts) {
    cleanup();
    const content = window.BEMStore.getContent();
    let pool = opts.subjectId && opts.subjectId !== 'all'
      ? content.mcq.filter((q) => q.subjectId === opts.subjectId)
      : content.mcq;
    if (pool.length < 4) pool = content.mcq;

    const totalCount = Math.min(opts.count || 20, pool.length);
    const questions = window.BEMUI.shuffle(pool).slice(0, totalCount).map(prepareQuestion);
    const totalSec = (opts.durationMin || 15) * 60;
    let remaining = totalSec;
    let cur = 0;
    const answers = new Array(questions.length).fill(null);
    let submitted = false;

    function submitExam() {
      if (submitted) return;
      submitted = true;
      cleanup();

      let correct = 0;
      const perSubject = {};
      questions.forEach((q, i) => {
        if (!perSubject[q.subjectId]) perSubject[q.subjectId] = { correct: 0, total: 0 };
        perSubject[q.subjectId].total++;
        if (answers[i] === q.correctIdx) {
          correct++;
          perSubject[q.subjectId].correct++;
        }
      });

      const score20 = Math.round((correct / questions.length) * 20 * 2) / 2; // nearest 0.5
      const durationSec = totalSec - remaining;
      const xp = Math.round(score20 * 6);

      const saved = window.BEMStore.recordGameSession({
        gameId: 'exam',
        title: 'امتحان تجريبي BEM',
        subjectId: opts.subjectId || 'all',
        correct,
        total: questions.length,
        xp,
        examMeta: { score20, durationSec, perSubject },
        detail: `${score20} / 20`
      });

      const reviewHtml = `
        <div style="text-align:right;margin-top:26px;padding-top:22px;border-top:1px solid var(--border-subtle);">
          <h3 style="margin-bottom:14px;font-size:1.15rem;font-weight:800;">📋 مراجعة الإجابات والتصحيح النموذجي</h3>
          ${questions.map((q, i) => {
            const ok = answers[i] === q.correctIdx;
            const userText = answers[i] === null ? 'لم تتم الإجابة' : q.shuffledOptions[answers[i]];
            return `
              <div class="review-item ${ok ? 'ok' : 'bad'}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
                  <strong>${i + 1}. ${q.question}</strong>
                  <span class="pill ${ok ? 'pill-emerald' : 'pill-rose'}">${ok ? 'صحيح' : 'خطأ'}</span>
                </div>
                <div style="font-size:0.87rem;color:var(--text-secondary);margin-bottom:4px;">إجابتك: <strong>${userText}</strong></div>
                ${!ok ? `<div style="font-size:0.87rem;color:#6ee7b7;margin-bottom:4px;">الإجابة الصحيحة: <strong>${q.shuffledOptions[q.correctIdx]}</strong></div>` : ''}
                <div style="font-size:0.84rem;color:var(--text-muted);">${q.explanation || ''}</div>
              </div>
            `;
          }).join('')}
        </div>
      `;

      renderResult(container, {
        emoji: score20 >= 16 ? '👑' : score20 >= 12 ? '🎓' : score20 >= 10 ? '✅' : '📘',
        title: score20 >= 16 ? 'امتياز! جاهز لشهادة التعليم المتوسط' : score20 >= 10 ? 'ناجح في الامتحان التجريبي!' : 'فرصة ممتازة لاكتشاف نقاط التحسن',
        scoreBig: `<span class="ltr">${score20} / 20</span>`,
        scoreCls: score20 >= 14 ? 'good' : score20 >= 10 ? 'mid' : 'low',
        subtitle: `أنهيت الامتحان في ${window.BEMUI.formatTime(durationSec)}. هذه النتيجة تدريبية للمراجعة الذاتية وليست شهادة رسمية.`,
        stats: [
          { value: `<span class="ltr">${correct} / ${questions.length}</span>`, label: 'الإجابات الصحيحة' },
          { value: `${Math.round((correct / questions.length) * 100)}%`, label: 'النسبة المئوية' },
          { value: window.BEMUI.formatTime(durationSec), label: 'الزمن المستغرق' }
        ],
        xpAdded: saved.xpAdded,
        newBadges: saved.newBadges,
        returnTo: opts.returnTo,
        extraHtml: reviewHtml,
        onReplay: () => runMockExam(container, opts)
      });
    }

    function render() {
      const q = questions[cur];
      const answeredCount = answers.filter((a) => a !== null).length;

      container.innerHTML = `
        <div class="game-arena">
          <div class="game-topbar">
            <button class="btn btn-danger btn-sm" id="ex-quit">✕ إلغاء الامتحان</button>
            <div class="game-hud">
              <span class="hud-pill timer ${remaining <= 60 ? 'danger' : ''}" id="ex-timer">⏱ ${window.BEMUI.formatTime(remaining)}</span>
              <span class="hud-pill">مُجاب: ${answeredCount} / ${questions.length}</span>
            </div>
          </div>

          <div class="exam-nav-dots">
            ${questions.map((_, i) => `
              <button class="exam-dot ${i === cur ? 'current' : ''} ${answers[i] !== null ? 'answered' : ''}" data-go="${i}">${i + 1}</button>
            `).join('')}
          </div>

          <div class="question-stage">
            <div class="q-meta">
              <span class="pill pill-purple">${window.BEMUI.escapeHtml(getSubjectName(q.subjectId))}</span>
              <span class="pill pill-cyan">${window.BEMUI.escapeHtml(q.lesson || 'عام')}</span>
              <span class="pill pill-amber">السؤال ${cur + 1} من ${questions.length}</span>
            </div>
            <h2 class="q-prompt">${q.question}</h2>

            <div class="options-grid">
              ${q.shuffledOptions.map((opt, i) => `
                <button class="option-btn ${answers[cur] === i ? 'selected' : ''}" data-idx="${i}">
                  <span class="option-letter">${LETTERS[i] || i + 1}</span>
                  <span>${opt}</span>
                </button>
              `).join('')}
            </div>

            <div class="stage-footer">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-secondary btn-sm" id="ex-prev" ${cur === 0 ? 'disabled style="opacity:0.45"' : ''}>→ السابق</button>
                <button class="btn btn-secondary btn-sm" id="ex-next" ${cur === questions.length - 1 ? 'disabled style="opacity:0.45"' : ''}>التالي ←</button>
              </div>
              <button class="btn btn-emerald" id="ex-submit">✅ تسليم الامتحان والتصحيح</button>
            </div>
          </div>
        </div>
      `;

      document.getElementById('ex-quit').addEventListener('click', () => {
        if (confirm('هل أنت متأكد من إلغاء الامتحان التجريبي؟ لن يتم حفظ النتيجة.')) {
          cleanup();
          window.BEMApp.navigate(opts.returnTo || 'games');
        }
      });

      container.querySelectorAll('.exam-dot').forEach((d) => {
        d.addEventListener('click', () => { cur = Number(d.dataset.go); render(); });
      });

      container.querySelectorAll('.option-btn').forEach((b) => {
        b.addEventListener('click', () => {
          answers[cur] = Number(b.dataset.idx);
          render();
        });
      });

      const prevBtn = document.getElementById('ex-prev');
      const nextBtn = document.getElementById('ex-next');
      if (prevBtn) prevBtn.addEventListener('click', () => { if (cur > 0) { cur--; render(); } });
      if (nextBtn) nextBtn.addEventListener('click', () => { if (cur < questions.length - 1) { cur++; render(); } });

      document.getElementById('ex-submit').addEventListener('click', () => {
        const missing = answers.filter((a) => a === null).length;
        if (missing > 0 && !confirm(`لا يزال هناك ${missing} سؤال دون إجابة. هل تريد تسليم الورقة الآن؟`)) {
          return;
        }
        submitExam();
      });
    }

    activeTimer = setInterval(() => {
      remaining--;
      const el = document.getElementById('ex-timer');
      if (el) {
        el.textContent = `⏱ ${window.BEMUI.formatTime(remaining)}`;
        el.classList.toggle('danger', remaining <= 60);
      }
      if (remaining <= 0) {
        window.BEMUI.toast('انتهى وقت الامتحان! جاري التصحيح الآلي...', 'info', '⏰');
        submitExam();
      }
    }, 1000);

    render();
  }

  function startGame(container, gameId, opts = {}) {
    if (gameId === 'mcq' || gameId === 'error') return runQuizGame(container, gameId, opts);
    if (gameId === 'speed') return runSpeedRace(container, opts);
    if (gameId === 'match') return runMatchGame(container, opts);
    if (gameId === 'memory') return runMemoryGame(container, opts);
    if (gameId === 'exam') return runMockExam(container, opts);
  }

  window.BEMGames = {
    cleanup,
    renderSetup,
    startGame
  };
})();
