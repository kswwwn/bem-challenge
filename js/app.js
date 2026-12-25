/* ==========================================================================
   BEM CHALLENGE — Main SPA Router & View Renderer
   ========================================================================== */

(function () {
  let currentView = 'home';
  let currentSubjectId = null;
  let currentLessonFilter = 'all';

  function refreshHeaderStats() {
    const p = window.BEMStore.getProgress();
    const xpEl = document.getElementById('nav-xp-val');
    const stEl = document.getElementById('nav-streak-val');
    if (xpEl) xpEl.textContent = p.xp || 0;
    if (stEl) stEl.textContent = p.streak || 0;

    const soundBtn = document.getElementById('sound-toggle-btn');
    if (soundBtn) {
      const on = window.BEMStore.getSettings().sound;
      soundBtn.textContent = on ? '🔊' : '🔇';
      soundBtn.title = on ? 'كتم الصوت' : 'تفعيل الصوت';
    }
  }

  function setActiveNav(view) {
    const target = view === 'subject' ? 'subjects' : (view === 'play' ? 'games' : view);
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.classList.toggle('active', el.dataset.nav === target);
    });
  }

  function closeDrawer() {
    document.getElementById('mobile-drawer')?.classList.remove('open');
    document.getElementById('drawer-overlay')?.classList.remove('open');
  }

  function openDrawer() {
    document.getElementById('mobile-drawer')?.classList.add('open');
    document.getElementById('drawer-overlay')?.classList.add('open');
  }

  function navigate(view, params = {}) {
    window.BEMGames.cleanup();
    closeDrawer();
    currentView = view;
    if (params.subjectId) currentSubjectId = params.subjectId;
    if (params.lesson !== undefined) currentLessonFilter = params.lesson;

    setActiveNav(view);
    refreshHeaderStats();

    const root = document.getElementById('app-root');
    root.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'view';
    root.appendChild(wrapper);

    if (view === 'home') renderHome(wrapper);
    else if (view === 'subjects') renderSubjects(wrapper);
    else if (view === 'subject') renderSubjectDetail(wrapper, currentSubjectId);
    else if (view === 'games') renderGamesHub(wrapper);
    else if (view === 'dashboard') renderDashboard(wrapper);
    else if (view === 'admin') window.BEMAdmin.render(wrapper);
    else if (view === 'play') {
      const arenaWrap = document.createElement('div');
      arenaWrap.className = 'container';
      wrapper.appendChild(arenaWrap);
      if (params.directDaily) {
        const daily = window.BEMStore.getDailyChallenge();
        window.BEMGames.startGame(arenaWrap, 'mcq', {
          subjectId: daily.subject.id,
          isDaily: true,
          customQuestions: daily.questions,
          returnTo: 'home'
        });
      } else if (params.directStart) {
        window.BEMGames.startGame(arenaWrap, params.gameId, {
          subjectId: params.subjectId || 'all',
          lesson: params.lesson || 'all',
          count: params.count || 15,
          durationMin: params.durationMin || 15,
          returnTo: params.returnTo || 'games'
        });
      } else {
        window.BEMGames.renderSetup(arenaWrap, params.gameId || 'mcq', {
          subjectId: params.subjectId || 'all',
          lesson: params.lesson || 'all',
          returnTo: params.returnTo || 'games'
        });
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ─── Subject Card Component ─── */
  function subjectCardHtml(s) {
    const content = window.BEMStore.getContent();
    const qCount = content.mcq.filter((q) => q.subjectId === s.id).length;
    const sp = window.BEMStore.getSubjectProgress(s.id);
    return `
      <button class="subject-card" data-open-subject="${s.id}" style="--accent:${s.color};--accent-soft:${s.soft || 'rgba(124,92,252,0.18)'};">
        <div class="subject-top">
          <div class="subject-icon">${s.icon}</div>
          <span class="subject-coef">معامل ${s.coef}</span>
        </div>
        <div class="subject-name">${window.BEMUI.escapeHtml(s.name)}</div>
        <div class="subject-desc">${window.BEMUI.escapeHtml(s.desc)}</div>
        <div class="subject-footer">
          <div class="subject-meta-row">
            <span>${qCount} سؤال • ${s.lessons.length} دروس</span>
            <span>${sp.percent}%</span>
          </div>
          <div class="mini-progress"><span style="width:${sp.percent}%"></span></div>
        </div>
      </button>
    `;
  }

  function bindSubjectCards(container) {
    container.querySelectorAll('[data-open-subject]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentLessonFilter = 'all';
        navigate('subject', { subjectId: btn.dataset.openSubject });
      });
    });
  }

  /* ─── Game Card Component ─── */
  function gameCardHtml(g) {
    return `
      <div class="game-card" style="--g-bg:${g.bg || 'rgba(124,92,252,0.18)'};">
        <div class="game-card-top">
          <div class="game-icon-box">${g.icon}</div>
          <span class="game-xp-tag">${window.BEMUI.escapeHtml(g.xpLabel)}</span>
        </div>
        <h3>${window.BEMUI.escapeHtml(g.title)}</h3>
        <p>${window.BEMUI.escapeHtml(g.desc)}</p>
        <button class="btn btn-primary btn-sm" data-launch-game="${g.id}">
          ${g.id === 'exam' ? '📝 ابدأ المحاكاة' : '🎮 ابدأ التحدي'}
        </button>
      </div>
    `;
  }

  function bindGameCards(container, presetSubject = 'all', returnTo = 'games') {
    container.querySelectorAll('[data-launch-game]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigate('play', {
          gameId: btn.dataset.launchGame,
          subjectId: presetSubject,
          lesson: currentLessonFilter,
          returnTo
        });
      });
    });
  }

  /* ========================================================================
     1. HOME VIEW
     ======================================================================== */
  function renderHome(container) {
    const store = window.BEMStore;
    const content = store.getContent();
    const p = store.getProgress();
    const lv = store.getLevelInfo();
    const overallPct = store.getOverallProgressPercent();
    const daily = store.getDailyChallenge();
    const enabledGames = content.games.filter((g) => g.enabled !== false);

    container.innerHTML = `
      <div class="container">
        <section class="hero">
          <div class="hero-content">
            <div class="hero-eyebrow">🎓 السنة الرابعة متوسط • الجزائر</div>
            <span class="hero-brand-line">BEM CHALLENGE</span>
            <h1 class="hero-title">استعد للبيام...<br>العب، تحدَّ، وتفوّق!</h1>
            <p class="hero-desc">
              منصة ألعاب تعليمية تفاعلية تحوّل مراجعة دروس شهادة التعليم المتوسط إلى تحديات ممتعة ومنافسة حماسية في جميع المواد الثماني مع تصحيح فوري ونظام نقاط وشارات.
            </p>
            <div class="hero-cta-row">
              <button class="btn btn-primary btn-lg" id="hero-play-btn">🚀 ابدأ اللعب</button>
              <button class="btn btn-cyan btn-lg" id="hero-exam-btn">📝 امتحان تجريبي BEM</button>
              <button class="btn btn-secondary btn-lg" id="hero-dash-btn">📊 تقدمي</button>
            </div>

            <div class="hero-progress-card">
              <div class="hpc-top">
                <div class="hpc-level">
                  <div class="level-badge">${lv.level}</div>
                  <div>
                    <strong>المستوى ${lv.level}: ${lv.title}</strong>
                    <span>تقدّم المراجعة الشامل: ${overallPct}%</span>
                  </div>
                </div>
                <div class="hpc-xp-num">⭐ ${p.xp} XP</div>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${Math.max(4, overallPct)}%"></div>
              </div>
              <div class="hpc-stats">
                <span>🔥 سلسلة الأيام: <strong>${p.streak}</strong></span>
                <span>🎮 ألعاب مكتملة: <strong>${p.completedGamesCount}</strong></span>
                <span>🏅 الشارات: <strong class="ltr">${p.badges.length} / ${content.badges.length}</strong></span>
              </div>
            </div>
          </div>

          <div class="hero-visual">
            <div class="hero-visual-frame">
              <img src="assets/hero-emblem.webp" alt="كأس التميز في منصة BEM CHALLENGE" width="640" height="640" loading="eager">
            </div>
            <div class="hero-float-pill top-left">⚡ 6 ألعاب تفاعلية</div>
            <div class="hero-float-pill bottom-right">📚 8 مواد دراسية</div>
          </div>
        </section>

        <!-- Daily Challenge Banner -->
        <section class="daily-banner">
          <div>
            <div class="daily-badge">🔥 تحدي اليوم • ${daily.date}</div>
            <h2>جولة سريعة في مادة ${window.BEMUI.escapeHtml(daily.subject.name)} ${daily.subject.icon}</h2>
            <p>أجب عن ${daily.questions.length} أسئلة نموذجية منتقاة لليوم لتحافظ على سلسلة أيام المراجعة وتحصل على مكافأة إضافية.</p>
            <div class="daily-meta">
              <span>+ ${daily.bonusXp} XP مكافأة</span>
              <span>•</span>
              <span>${daily.questions.length} أسئلة متدرجة</span>
            </div>
          </div>
          <div class="daily-actions">
            <button class="btn btn-primary btn-lg" id="daily-start-btn">
              ${daily.completed ? '🔄 إعادة تحدي اليوم' : '🔥 ابدأ تحدي اليوم'}
            </button>
            ${daily.completed ? '<span class="daily-completed-tag">✅ أنجزت تحدي اليوم!</span>' : ''}
          </div>
        </section>

        <!-- Subjects Grid -->
        <section>
          <div class="section-header">
            <div>
              <h2 class="section-title">المواد التعليمية الثماني</h2>
              <p class="section-subtitle">اختر المادة التي تريد مراجعتها عبر ألعاب وتدريبات متخصصة وفق البرنامج الدراسي.</p>
            </div>
            <button class="btn btn-secondary btn-sm" id="home-all-subjects">عرض جميع المواد ←</button>
          </div>
          <div class="grid-subjects">
            ${content.subjects.map(subjectCardHtml).join('')}
          </div>
        </section>

        <!-- Games Overview -->
        <section>
          <div class="section-header">
            <div>
              <h2 class="section-title">الألعاب والتحديات التفاعلية</h2>
              <p class="section-subtitle">ست تجارب لعب حقيقية مصممة لترسيخ المعلومات بسرعة ومتعة.</p>
            </div>
            <button class="btn btn-secondary btn-sm" id="home-all-games">مركز الألعاب ←</button>
          </div>
          <div class="grid-games">
            ${enabledGames.map(gameCardHtml).join('')}
          </div>
        </section>
      </div>
    `;

    document.getElementById('hero-play-btn').addEventListener('click', () => navigate('games'));
    document.getElementById('hero-exam-btn').addEventListener('click', () => navigate('play', { gameId: 'exam', returnTo: 'home' }));
    document.getElementById('hero-dash-btn').addEventListener('click', () => navigate('dashboard'));
    document.getElementById('daily-start-btn').addEventListener('click', () => navigate('play', { directDaily: true }));
    document.getElementById('home-all-subjects').addEventListener('click', () => navigate('subjects'));
    document.getElementById('home-all-games').addEventListener('click', () => navigate('games'));
    bindSubjectCards(container);
    bindGameCards(container, 'all', 'home');
  }

  /* ========================================================================
     2. SUBJECTS LIST VIEW
     ======================================================================== */
  function renderSubjects(container) {
    const subjects = window.BEMStore.getContent().subjects;
    container.innerHTML = `
      <div class="container">
        <div class="page-header">
          <h1 class="page-title">📚 المواد التعليمية</h1>
          <p class="section-subtitle">أسئلة تدريبية نموذجية منظّمة حسب المادة والدرس ومستوى الصعوبة وفق منهاج السنة الرابعة متوسط.</p>
        </div>
        <div class="grid-subjects">
          ${subjects.map(subjectCardHtml).join('')}
        </div>
      </div>
    `;
    bindSubjectCards(container);
  }

  /* ========================================================================
     3. SUBJECT DETAIL VIEW
     ======================================================================== */
  function renderSubjectDetail(container, subjectId) {
    const content = window.BEMStore.getContent();
    const s = content.subjects.find((x) => x.id === subjectId) || content.subjects[0];
    if (!s) return navigate('subjects');

    const sp = window.BEMStore.getSubjectProgress(s.id);
    const mcqList = content.mcq.filter((q) => q.subjectId === s.id);
    const errCount = content.spotErrors.filter((q) => q.subjectId === s.id).length;
    const pairCount = content.pairs.filter((p) => p.subjectId === s.id).length;
    const enabledGames = content.games.filter((g) => g.enabled !== false);

    const filteredQs = currentLessonFilter === 'all' ? mcqList : mcqList.filter((q) => q.lesson === currentLessonFilter);

    container.innerHTML = `
      <div class="container">
        <div style="margin-bottom:16px;">
          <button class="btn btn-secondary btn-sm" id="subj-back">→ العودة إلى المواد</button>
        </div>

        <div class="subject-hero-bar" style="--accent:${s.color};--accent-soft:${s.soft || 'rgba(124,92,252,0.18)'};">
          <div class="subject-hero-info">
            <div class="subject-hero-icon">${s.icon}</div>
            <div>
              <h1 style="font-size:clamp(1.45rem,2.6vw,2rem);font-weight:900;">${window.BEMUI.escapeHtml(s.name)}</h1>
              <p style="color:var(--text-secondary);font-size:0.94rem;">${window.BEMUI.escapeHtml(s.desc)}</p>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
                <span class="pill pill-purple">المعامل ${s.coef}</span>
                <span class="pill pill-cyan">${mcqList.length} سؤال اختيار</span>
                <span class="pill pill-amber">${errCount} اكتشف الخطأ</span>
                <span class="pill pill-emerald">${pairCount} زوج مطابقة</span>
              </div>
            </div>
          </div>
          <div style="min-width:190px;">
            <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:700;margin-bottom:6px;">
              <span>تقدّمك في المادة</span><span>${sp.percent}%</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${sp.percent}%"></div></div>
            <div style="font-size:0.78rem;color:var(--text-muted);margin-top:6px;">الدقة: ${sp.accuracy}% • الجلسات: ${sp.sessions}</div>
          </div>
        </div>

        <h3 style="margin-bottom:10px;font-size:1.05rem;font-weight:800;">تصفية حسب الدرس:</h3>
        <div class="lesson-chips">
          <button class="filter-chip ${currentLessonFilter === 'all' ? 'active' : ''}" data-lesson="all">جميع الدروس</button>
          ${s.lessons.map((l) => `<button class="filter-chip ${currentLessonFilter === l ? 'active' : ''}" data-lesson="${window.BEMUI.escapeHtml(l)}">${window.BEMUI.escapeHtml(l)}</button>`).join('')}
        </div>

        <h2 class="section-title" style="margin-bottom:14px;">ابدأ لعبة في ${window.BEMUI.escapeHtml(s.name)}</h2>
        <div class="grid-games">
          ${enabledGames.map(gameCardHtml).join('')}
        </div>

        <div class="panel">
          <h3 style="font-size:1.12rem;font-weight:800;margin-bottom:14px;">📋 معاينة الأسئلة النموذجية (${filteredQs.length})</h3>
          <div class="list-stack">
            ${filteredQs.length ? filteredQs.map((q, idx) => {
              const d = window.BEMUI.diffLabel(q.difficulty);
              return `
                <div class="history-row" style="align-items:flex-start;">
                  <div>
                    <strong>${idx + 1}. ${q.question}</strong>
                    <small>${window.BEMUI.escapeHtml(q.lesson || 'عام')}</small>
                  </div>
                  <span class="pill ${d.cls}">${d.text}</span>
                </div>`;
            }).join('') : '<div class="empty-state">لا توجد أسئلة مضافة لهذا الدرس بعد.</div>'}
          </div>
        </div>
      </div>
    `;

    document.getElementById('subj-back').addEventListener('click', () => navigate('subjects'));
    container.querySelectorAll('.filter-chip').forEach((ch) => {
      ch.addEventListener('click', () => {
        currentLessonFilter = ch.dataset.lesson;
        renderSubjectDetail(container, s.id);
      });
    });
    bindGameCards(container, s.id, 'subject');
  }

  /* ========================================================================
     4. GAMES HUB VIEW
     ======================================================================== */
  function renderGamesHub(container) {
    const games = window.BEMStore.getContent().games.filter((g) => g.enabled !== false);
    container.innerHTML = `
      <div class="container">
        <div class="page-header">
          <h1 class="page-title">🎮 مركز الألعاب والتحديات</h1>
          <p class="section-subtitle">اختر نمط اللعب المفضل لديك، وحدد المادة والمستوى، واجمع أكبر قدر من نقاط XP والشارات!</p>
        </div>
        <div class="grid-games">
          ${games.map(gameCardHtml).join('')}
        </div>
      </div>
    `;
    bindGameCards(container, 'all', 'games');
  }

  /* ========================================================================
     5. STUDENT DASHBOARD VIEW
     ======================================================================== */
  function renderDashboard(container) {
    const store = window.BEMStore;
    const p = store.getProgress();
    const lv = store.getLevelInfo();
    const content = store.getContent();
    const weak = store.getWeakSubjects();
    const overallPct = store.getOverallProgressPercent();

    container.innerHTML = `
      <div class="container">
        <div class="page-header" style="display:flex;align-items:flex-end;justify-content:space-between;gap:14px;flex-wrap:wrap;">
          <div>
            <h1 class="page-title">📊 لوحة التلميذ الشخصية</h1>
            <p class="section-subtitle">مساحة تجريبية تُحفظ محليًا على جهازك لتتابع نقاطك ونتائجك وتطورك نحو البيام.</p>
          </div>
          <button class="btn btn-danger btn-sm" id="dash-reset-btn">↺ تصفير التقدم المحلي</button>
        </div>

        <!-- KPIs -->
        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-icon" style="background:rgba(251,191,36,0.16);">⭐</div>
            <div><div class="kpi-value">${p.xp}</div><div class="kpi-label">إجمالي نقاط XP</div></div>
          </div>
          <div class="kpi-card">
            <div class="kpi-icon" style="background:rgba(124,92,252,0.2);">🎯</div>
            <div><div class="kpi-value">المستوى ${lv.level}</div><div class="kpi-label">${lv.title}</div></div>
          </div>
          <div class="kpi-card">
            <div class="kpi-icon" style="background:rgba(244,63,94,0.18);">🔥</div>
            <div><div class="kpi-value">${p.streak} يوم</div><div class="kpi-label">سلسلة المراجعة</div></div>
          </div>
          <div class="kpi-card">
            <div class="kpi-icon" style="background:rgba(16,185,129,0.18);">🎮</div>
            <div><div class="kpi-value">${p.completedGamesCount}</div><div class="kpi-label">الألعاب المكتملة</div></div>
          </div>
        </div>

        <!-- Level Bar -->
        <div class="panel" style="margin-bottom:22px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
            <strong>التقدم نحو المستوى ${lv.level + 1} (${lv.currentInLevel} / ${lv.needed} XP)</strong>
            <span class="pill pill-cyan">جاهزية عامة: ${overallPct}%</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${lv.percent}%"></div></div>
        </div>

        <div class="dash-grid">
          <!-- Subjects needing review -->
          <div class="panel">
            <h3 style="font-size:1.12rem;font-weight:800;margin-bottom:14px;">⚠️ مواد تحتاج إلى مراجعة أكثر</h3>
            <div class="list-stack">
              ${weak.slice(0, 5).map((item) => `
                <div class="history-row">
                  <div>
                    <strong>${item.subject.icon} ${window.BEMUI.escapeHtml(item.subject.name)}</strong>
                    <small>${item.sessions === 0 ? 'لم تتدرب عليها بعد' : `الدقة: ${item.accuracy}% (<span class="ltr">${item.correct}/${item.total}</span>)`}</small>
                  </div>
                  <button class="btn btn-primary btn-sm" data-practice="${item.subject.id}">راجع الآن</button>
                </div>
              `).join('') || '<div class="empty-state">🎉 ممتاز! أداؤك رائع في جميع المواد.</div>'}
            </div>
          </div>

          <!-- Exam Results -->
          <div class="panel">
            <h3 style="font-size:1.12rem;font-weight:800;margin-bottom:14px;">📝 نتائج الامتحانات التجريبية</h3>
            <div class="list-stack">
              ${p.examResults.length ? p.examResults.slice(0, 6).map((ex) => `
                <div class="history-row">
                  <div>
                    <strong>${window.BEMUI.escapeHtml(ex.subjectName)}</strong>
                    <small>${ex.date} • <span class="ltr">${ex.correct}/${ex.total}</span> صحيح</small>
                  </div>
                  <span class="pill ${ex.score20 >= 14 ? 'pill-emerald' : ex.score20 >= 10 ? 'pill-amber' : 'pill-rose'}"><span class="ltr">${ex.score20} / 20</span></span>
                </div>
              `).join('') : '<div class="empty-state" style="padding:20px;"><div class="empty-emoji">📄</div><p>لم تُجرِ امتحانًا تجريبيًا بعد.</p><button class="btn btn-cyan btn-sm" style="margin-top:10px;" id="dash-start-exam">ابدأ امتحانًا تجريبيًا</button></div>'}
            </div>
          </div>
        </div>

        <!-- Badges -->
        <div class="panel" style="margin-bottom:22px;">
          <h3 style="font-size:1.12rem;font-weight:800;margin-bottom:16px;">🏅 لوحة الإنجازات والشارات (<span class="ltr">${p.badges.length} / ${content.badges.length}</span>)</h3>
          <div class="badges-grid">
            ${content.badges.map((b) => {
              const unlocked = p.badges.includes(b.id);
              return `
                <div class="badge-card ${unlocked ? 'unlocked' : 'locked'}">
                  <div class="badge-emoji">${b.icon}</div>
                  <h4>${window.BEMUI.escapeHtml(b.title)}</h4>
                  <p>${window.BEMUI.escapeHtml(b.desc)}</p>
                  <span class="badge-state">${unlocked ? '✅ مكتسبة' : '🔒 مقفلة'}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- History -->
        <div class="panel">
          <h3 style="font-size:1.12rem;font-weight:800;margin-bottom:14px;">🕒 سجل التقدم والأنشطة الأخيرة</h3>
          <div class="list-stack">
            ${p.history.length ? p.history.slice(0, 12).map((h) => `
              <div class="history-row">
                <div>
                  <strong>${window.BEMUI.escapeHtml(h.title)} — ${window.BEMUI.escapeHtml(h.subjectName)}</strong>
                  <small>${h.date} • ${window.BEMUI.escapeHtml(h.detail)}</small>
                </div>
                <span class="pill pill-amber">+${h.xp} XP</span>
              </div>
            `).join('') : '<div class="empty-state" style="padding:20px;">ابدأ أول لعبة وسيظهر سجل تقدمك هنا تلقائيًا!</div>'}
          </div>
        </div>
      </div>
    `;

    document.getElementById('dash-reset-btn').addEventListener('click', () => {
      if (confirm('هل أنت متأكد من تصفير النقاط والسجل المحلي؟')) {
        window.BEMStore.resetProgress();
        window.BEMUI.toast('تم تصفير التقدم المحلي.', 'info');
        refreshHeaderStats();
        renderDashboard(container);
      }
    });

    container.querySelectorAll('[data-practice]').forEach((b) => {
      b.addEventListener('click', () => navigate('subject', { subjectId: b.dataset.practice }));
    });
    const exBtn = document.getElementById('dash-start-exam');
    if (exBtn) exBtn.addEventListener('click', () => navigate('play', { gameId: 'exam', returnTo: 'dashboard' }));
  }

  /* ========================================================================
     Initialization
     ======================================================================== */
  function init() {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        navigate(el.dataset.nav);
      });
    });

    document.getElementById('brand-home')?.addEventListener('click', (e) => {
      e.preventDefault();
      navigate('home');
    });

    document.getElementById('mobile-menu-btn')?.addEventListener('click', openDrawer);
    document.getElementById('drawer-close-btn')?.addEventListener('click', closeDrawer);
    document.getElementById('drawer-overlay')?.addEventListener('click', closeDrawer);

    document.getElementById('sound-toggle-btn')?.addEventListener('click', () => {
      const next = !window.BEMStore.getSettings().sound;
      window.BEMStore.setSetting('sound', next);
      refreshHeaderStats();
      window.BEMUI.toast(next ? 'تم تفعيل المؤثرات الصوتية' : 'تم كتم الصوت', 'info', next ? '🔊' : '🔇');
    });

    navigate('home');
  }

  window.BEMApp = {
    navigate,
    refreshHeaderStats
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
