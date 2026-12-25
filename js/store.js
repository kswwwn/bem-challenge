/* ==========================================================================
   BEM CHALLENGE — LocalStorage State & Content Store
   All student progress & admin edits are stored locally in the browser.
   No personal data is collected and no fake cloud sync is claimed.
   ========================================================================== */

(function () {
  const PROGRESS_KEY = 'bem_challenge_progress_v1';
  const CONTENT_KEY = 'bem_challenge_content_v1';
  const SETTINGS_KEY = 'bem_challenge_settings_v1';

  const LEVEL_TITLES = [
    'مبتدئ البيام',
    'مستكشف المعرفة',
    'مثابر الرابعة متوسط',
    'محارب التحديات',
    'متفوق التمارين',
    'نجم المراجعة',
    'بطل البيام',
    'قدوة التفوق',
    'عبقري التحدي',
    'أسطورة BEM'
  ];

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function yesterdayStr() {
    const d = new Date(Date.now() - 86400000);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function defaultProgress() {
    return {
      xp: 0,
      streak: 0,
      lastActiveDate: null,
      dailyCompletedDate: null,
      completedGamesCount: 0,
      gameTypesPlayed: {}, // { mcq: n, speed: n, error: n, match: n, memory: n, exam: n }
      subjectStats: {},    // { math: { correct: 0, total: 0, sessions: 0 } }
      examResults: [],     // [{ id, subjectId, subjectName, score20, correct, total, date, durationSec }]
      history: [],         // [{ id, title, gameId, subjectId, subjectName, xp, detail, date }]
      badges: []           // ['first_game', ...]
    };
  }

  function defaultSettings() {
    return { sound: true };
  }

  function safeRead(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  let progress = Object.assign(defaultProgress(), safeRead(PROGRESS_KEY, {}));
  let settings = Object.assign(defaultSettings(), safeRead(SETTINGS_KEY, {}));
  let content = null;

  function loadContent() {
    const saved = safeRead(CONTENT_KEY, null);
    if (saved && Array.isArray(saved.subjects) && Array.isArray(saved.mcq)) {
      content = saved;
      // Ensure newer keys exist if schema grows
      if (!Array.isArray(content.games)) content.games = deepClone(window.BEM_DEFAULT_DATA.games);
      if (!Array.isArray(content.spotErrors)) content.spotErrors = deepClone(window.BEM_DEFAULT_DATA.spotErrors);
      if (!Array.isArray(content.pairs)) content.pairs = deepClone(window.BEM_DEFAULT_DATA.pairs);
      if (!Array.isArray(content.badges)) content.badges = deepClone(window.BEM_DEFAULT_DATA.badges);
    } else {
      content = deepClone(window.BEM_DEFAULT_DATA);
    }
  }
  loadContent();

  function saveProgress() { safeWrite(PROGRESS_KEY, progress); }
  function saveContent() { safeWrite(CONTENT_KEY, content); }
  function saveSettings() { safeWrite(SETTINGS_KEY, settings); }

  function getLevelInfo(xp = progress.xp) {
    const perLevel = 150;
    const level = Math.floor(xp / perLevel) + 1;
    const currentInLevel = xp % perLevel;
    const percent = Math.min(100, Math.round((currentInLevel / perLevel) * 100));
    const title = LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];
    return { level, title, currentInLevel, needed: perLevel, nextLevelXp: level * perLevel, percent };
  }

  function updateStreak() {
    const today = todayStr();
    if (progress.lastActiveDate === today) return;
    if (progress.lastActiveDate === yesterdayStr()) {
      progress.streak = (progress.streak || 0) + 1;
    } else {
      progress.streak = 1;
    }
    progress.lastActiveDate = today;
  }

  function checkAndUnlockBadges() {
    const newlyUnlocked = [];
    const has = (id) => progress.badges.includes(id);
    const unlock = (id) => {
      if (!has(id)) {
        progress.badges.push(id);
        const def = content.badges.find((b) => b.id === id);
        if (def) newlyUnlocked.push(def);
      }
    };

    if (progress.completedGamesCount >= 1) unlock('first_game');
    if (progress.xp >= 100) unlock('xp_100');
    if (progress.xp >= 500) unlock('xp_500');
    if (progress.xp >= 1000) unlock('xp_1000');
    if (progress.dailyCompletedDate) unlock('daily_done');
    if (progress.streak >= 3) unlock('streak_3');
    if (progress.examResults.some((e) => e.score20 >= 10)) unlock('exam_pass');
    if (progress.examResults.some((e) => e.score20 >= 16)) unlock('exam_excel');

    const playedTypes = Object.keys(progress.gameTypesPlayed || {}).filter((k) => progress.gameTypesPlayed[k] > 0);
    if (['mcq', 'speed', 'error', 'match', 'memory', 'exam'].every((t) => playedTypes.includes(t))) {
      unlock('all_games');
    }

    const practicedSubjects = Object.keys(progress.subjectStats || {}).filter((k) => progress.subjectStats[k].sessions > 0);
    if (practicedSubjects.length >= 4) unlock('polymath');

    return newlyUnlocked;
  }

  function recordGameSession({ gameId, title, subjectId, correct = 0, total = 0, xp = 0, isDaily = false, examMeta = null, detail = '' }) {
    updateStreak();
    progress.xp = Math.max(0, (progress.xp || 0) + Math.round(xp));
    progress.completedGamesCount = (progress.completedGamesCount || 0) + 1;
    if (!progress.gameTypesPlayed) progress.gameTypesPlayed = {};
    progress.gameTypesPlayed[gameId] = (progress.gameTypesPlayed[gameId] || 0) + 1;

    if (isDaily) {
      progress.dailyCompletedDate = todayStr();
    }

    const subjObj = subjectId && subjectId !== 'all' ? content.subjects.find((s) => s.id === subjectId) : null;
    const subjectName = subjObj ? subjObj.name : 'متعدد المواد';

    if (subjectId && subjectId !== 'all') {
      if (!progress.subjectStats[subjectId]) {
        progress.subjectStats[subjectId] = { correct: 0, total: 0, sessions: 0 };
      }
      progress.subjectStats[subjectId].correct += correct;
      progress.subjectStats[subjectId].total += total;
      progress.subjectStats[subjectId].sessions += 1;
    } else if (examMeta && examMeta.perSubject) {
      Object.entries(examMeta.perSubject).forEach(([sid, st]) => {
        if (!progress.subjectStats[sid]) {
          progress.subjectStats[sid] = { correct: 0, total: 0, sessions: 0 };
        }
        progress.subjectStats[sid].correct += st.correct;
        progress.subjectStats[sid].total += st.total;
        progress.subjectStats[sid].sessions += 1;
      });
    }

    const nowIso = new Date().toLocaleDateString('ar-DZ', { year: 'numeric', month: 'short', day: 'numeric' });

    if (gameId === 'exam' && examMeta) {
      progress.examResults.unshift({
        id: 'ex_' + Date.now(),
        subjectId: subjectId || 'all',
        subjectName,
        score20: examMeta.score20,
        correct,
        total,
        durationSec: examMeta.durationSec || 0,
        date: nowIso
      });
      if (progress.examResults.length > 30) progress.examResults.pop();
    }

    progress.history.unshift({
      id: 'hi_' + Date.now(),
      title,
      gameId,
      subjectId: subjectId || 'all',
      subjectName,
      xp: Math.round(xp),
      detail: detail || `${correct} / ${total}`,
      date: nowIso
    });
    if (progress.history.length > 40) progress.history.pop();

    const newBadges = checkAndUnlockBadges();
    saveProgress();
    return { newBadges, xpAdded: Math.round(xp), levelInfo: getLevelInfo() };
  }

  function getOverallProgressPercent() {
    const subjects = content.subjects;
    if (!subjects.length) return 0;
    const practiced = subjects.filter((s) => (progress.subjectStats[s.id]?.sessions || 0) > 0).length;
    const gamesPlayed = Math.min(6, Object.keys(progress.gameTypesPlayed || {}).filter((k) => progress.gameTypesPlayed[k] > 0).length);
    const subjRatio = practiced / subjects.length;
    const gameRatio = gamesPlayed / 6;
    const xpRatio = Math.min(1, progress.xp / 1000);
    return Math.round((subjRatio * 0.45 + gameRatio * 0.35 + xpRatio * 0.20) * 100);
  }

  function getSubjectProgress(subjectId) {
    const st = progress.subjectStats[subjectId];
    if (!st || st.total === 0) return { accuracy: 0, sessions: 0, correct: 0, total: 0, percent: 0 };
    const accuracy = Math.round((st.correct / st.total) * 100);
    const percent = Math.min(100, Math.round(Math.min(1, st.sessions / 4) * 55 + accuracy * 0.45));
    return { accuracy, sessions: st.sessions, correct: st.correct, total: st.total, percent };
  }

  function getWeakSubjects() {
    const list = content.subjects.map((s) => {
      const p = getSubjectProgress(s.id);
      return { subject: s, ...p };
    });
    return list
      .filter((item) => item.sessions === 0 || item.accuracy < 70)
      .sort((a, b) => {
        if (a.sessions > 0 && b.sessions === 0) return -1;
        if (a.sessions === 0 && b.sessions > 0) return 1;
        return a.accuracy - b.accuracy;
      });
  }

  function getDailyChallenge() {
    const today = todayStr();
    const seed = today.split('-').reduce((acc, n) => acc + parseInt(n, 10) * 31, 0);
    const subjects = content.subjects;
    const subj = subjects[seed % subjects.length] || subjects[0];
    const pool = content.mcq.filter((q) => q.subjectId === subj.id);
    const fallback = content.mcq.slice(0, 5);
    const chosen = (pool.length >= 3 ? pool : fallback).slice(0, 5);
    return {
      date: today,
      subject: subj,
      questions: chosen,
      bonusXp: 40,
      completed: progress.dailyCompletedDate === today
    };
  }

  function genId(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  window.BEMStore = {
    getProgress: () => progress,
    getContent: () => content,
    getSettings: () => settings,
    setSetting(key, val) {
      settings[key] = val;
      saveSettings();
    },
    getLevelInfo,
    getOverallProgressPercent,
    getSubjectProgress,
    getWeakSubjects,
    getDailyChallenge,
    recordGameSession,
    resetProgress() {
      progress = defaultProgress();
      saveProgress();
    },
    resetContent() {
      content = deepClone(window.BEM_DEFAULT_DATA);
      saveContent();
    },
    exportAllJSON() {
      return JSON.stringify({ content, exportedAt: new Date().toISOString(), app: 'BEM CHALLENGE' }, null, 2);
    },
    importContentJSON(jsonText) {
      const parsed = JSON.parse(jsonText);
      const data = parsed.content ? parsed.content : parsed;
      if (!Array.isArray(data.subjects) || !Array.isArray(data.mcq)) {
        throw new Error('صيغة ملف JSON غير صالحة.');
      }
      content = {
        subjects: data.subjects,
        games: Array.isArray(data.games) ? data.games : deepClone(window.BEM_DEFAULT_DATA.games),
        mcq: data.mcq,
        spotErrors: Array.isArray(data.spotErrors) ? data.spotErrors : [],
        pairs: Array.isArray(data.pairs) ? data.pairs : [],
        badges: Array.isArray(data.badges) ? data.badges : deepClone(window.BEM_DEFAULT_DATA.badges)
      };
      saveContent();
    },

    /* ─── CRUD: Subjects ─── */
    addSubject(subj) {
      const item = {
        id: subj.id ? subj.id.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '') : genId('sub'),
        name: subj.name.trim(),
        icon: subj.icon || '📘',
        color: subj.color || '#7c5cfc',
        soft: 'rgba(124, 92, 252, 0.18)',
        coef: Number(subj.coef) || 2,
        desc: subj.desc || '',
        lessons: Array.isArray(subj.lessons) ? subj.lessons : []
      };
      if (!item.id || content.subjects.some((s) => s.id === item.id)) item.id = genId('sub');
      content.subjects.push(item);
      saveContent();
      return item;
    },
    updateSubject(id, patch) {
      const idx = content.subjects.findIndex((s) => s.id === id);
      if (idx === -1) return null;
      content.subjects[idx] = { ...content.subjects[idx], ...patch, id };
      saveContent();
      return content.subjects[idx];
    },
    deleteSubject(id) {
      content.subjects = content.subjects.filter((s) => s.id !== id);
      content.mcq = content.mcq.filter((q) => q.subjectId !== id);
      content.spotErrors = content.spotErrors.filter((q) => q.subjectId !== id);
      content.pairs = content.pairs.filter((p) => p.subjectId !== id);
      saveContent();
    },

    /* ─── CRUD: Lessons ─── */
    addLesson(subjectId, lessonName) {
      const s = content.subjects.find((x) => x.id === subjectId);
      if (!s) return;
      const trimmed = lessonName.trim();
      if (!trimmed || s.lessons.includes(trimmed)) return;
      s.lessons.push(trimmed);
      saveContent();
    },
    renameLesson(subjectId, oldName, newName) {
      const s = content.subjects.find((x) => x.id === subjectId);
      if (!s) return;
      const trimmed = newName.trim();
      if (!trimmed) return;
      s.lessons = s.lessons.map((l) => (l === oldName ? trimmed : l));
      content.mcq.forEach((q) => { if (q.subjectId === subjectId && q.lesson === oldName) q.lesson = trimmed; });
      content.spotErrors.forEach((q) => { if (q.subjectId === subjectId && q.lesson === oldName) q.lesson = trimmed; });
      content.pairs.forEach((p) => { if (p.subjectId === subjectId && p.lesson === oldName) p.lesson = trimmed; });
      saveContent();
    },
    deleteLesson(subjectId, lessonName) {
      const s = content.subjects.find((x) => x.id === subjectId);
      if (!s) return;
      s.lessons = s.lessons.filter((l) => l !== lessonName);
      saveContent();
    },

    /* ─── CRUD: MCQ Questions ─── */
    addMcq(q) {
      const item = { id: genId('mcq'), ...q };
      content.mcq.unshift(item);
      saveContent();
      return item;
    },
    updateMcq(id, patch) {
      const idx = content.mcq.findIndex((x) => x.id === id);
      if (idx === -1) return null;
      content.mcq[idx] = { ...content.mcq[idx], ...patch, id };
      saveContent();
      return content.mcq[idx];
    },
    deleteMcq(id) {
      content.mcq = content.mcq.filter((x) => x.id !== id);
      saveContent();
    },

    /* ─── CRUD: Spot the Error ─── */
    addSpotError(q) {
      const item = { id: genId('err'), ...q };
      content.spotErrors.unshift(item);
      saveContent();
      return item;
    },
    updateSpotError(id, patch) {
      const idx = content.spotErrors.findIndex((x) => x.id === id);
      if (idx === -1) return null;
      content.spotErrors[idx] = { ...content.spotErrors[idx], ...patch, id };
      saveContent();
      return content.spotErrors[idx];
    },
    deleteSpotError(id) {
      content.spotErrors = content.spotErrors.filter((x) => x.id !== id);
      saveContent();
    },

    /* ─── CRUD: Matching / Memory Pairs ─── */
    addPair(p) {
      const item = { id: genId('pair'), ...p };
      content.pairs.unshift(item);
      saveContent();
      return item;
    },
    updatePair(id, patch) {
      const idx = content.pairs.findIndex((x) => x.id === id);
      if (idx === -1) return null;
      content.pairs[idx] = { ...content.pairs[idx], ...patch, id };
      saveContent();
      return content.pairs[idx];
    },
    deletePair(id) {
      content.pairs = content.pairs.filter((x) => x.id !== id);
      saveContent();
    },

    /* ─── CRUD: Games ─── */
    updateGame(id, patch) {
      const idx = content.games.findIndex((g) => g.id === id);
      if (idx === -1) return null;
      content.games[idx] = { ...content.games[idx], ...patch, id };
      saveContent();
      return content.games[idx];
    }
  };
})();
