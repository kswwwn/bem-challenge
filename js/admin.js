/* ==========================================================================
   BEM CHALLENGE — Admin Control Panel (لوحة تحكم المشرف)
   Full LocalStorage CRUD for Subjects, Lessons, MCQs, Spot-Error, Pairs,
   and Games metadata + JSON Export / Import & Reset.
   ========================================================================== */

(function () {
  let currentTab = 'mcq';
  let filterSubject = 'all';

  function subjName(id) {
    const s = window.BEMStore.getContent().subjects.find((x) => x.id === id);
    return s ? s.name : id;
  }

  function subjSelectOptions(selected = 'all', includeAll = true) {
    const subjects = window.BEMStore.getContent().subjects;
    return [
      includeAll ? `<option value="all" ${selected === 'all' ? 'selected' : ''}>كل المواد</option>` : '',
      ...subjects.map((s) => `<option value="${s.id}" ${selected === s.id ? 'selected' : ''}>${s.icon} ${window.BEMUI.escapeHtml(s.name)}</option>`)
    ].join('');
  }

  function render(container) {
    const content = window.BEMStore.getContent();
    container.innerHTML = `
      <div class="container">
        <div class="page-header" style="display:flex;align-items:flex-end;justify-content:space-between;gap:14px;flex-wrap:wrap;">
          <div>
            <h1 class="page-title">🛠️ لوحة تحكم المشرف</h1>
            <p class="section-subtitle">أضف وعدّل واحذف المواد والدروس والأسئلة والتفسيرات والألعاب بسهولة.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" id="adm-export">📤 تصدير JSON</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
              📥 استيراد JSON
              <input type="file" id="adm-import" accept=".json,application/json" hidden>
            </label>
            <button class="btn btn-danger btn-sm" id="adm-reset">↺ استعادة الافتراضي</button>
          </div>
        </div>

        <div class="info-banner">
          <span>ℹ️</span>
          <span>تُحفظ جميع التعديلات محليًا في متصفحك عبر <strong>LocalStorage</strong> في هذه النسخة التجريبية دون خادم خارجي أو جمع بيانات شخصية. يمكنك استخدام «تصدير JSON» للاحتفاظ بنسخة احتياطية أو مشاركتها.</span>
        </div>

        <div class="admin-tabs">
          <button class="admin-tab ${currentTab === 'mcq' ? 'active' : ''}" data-tab="mcq">🎯 الأسئلة (${content.mcq.length})</button>
          <button class="admin-tab ${currentTab === 'error' ? 'active' : ''}" data-tab="error">🔎 اكتشف الخطأ (${content.spotErrors.length})</button>
          <button class="admin-tab ${currentTab === 'pairs' ? 'active' : ''}" data-tab="pairs">🧩 الربط والذاكرة (${content.pairs.length})</button>
          <button class="admin-tab ${currentTab === 'subjects' ? 'active' : ''}" data-tab="subjects">📚 المواد والدروس (${content.subjects.length})</button>
          <button class="admin-tab ${currentTab === 'games' ? 'active' : ''}" data-tab="games">🎮 الألعاب (${content.games.length})</button>
        </div>

        <div id="admin-tab-body"></div>
      </div>
    `;

    container.querySelectorAll('.admin-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentTab = btn.dataset.tab;
        render(container);
      });
    });

    document.getElementById('adm-export').addEventListener('click', () => {
      const json = window.BEMStore.exportAllJSON();
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `bem-challenge-content-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      window.BEMUI.toast('تم تصدير المحتوى بنجاح!', 'success');
    });

    document.getElementById('adm-import').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          window.BEMStore.importContentJSON(String(reader.result));
          window.BEMUI.toast('تم استيراد المحتوى وتحديث المنصة!', 'success');
          render(container);
        } catch (err) {
          window.BEMUI.toast(err.message || 'تعذر قراءة الملف', 'error');
        }
      };
      reader.readAsText(file, 'utf-8');
    });

    document.getElementById('adm-reset').addEventListener('click', () => {
      if (confirm('هل تريد استعادة جميع المواد والأسئلة الافتراضية؟ ستُحذف التعديلات المحلية المضافة.')) {
        window.BEMStore.resetContent();
        window.BEMUI.toast('تمت استعادة البيانات الافتراضية.', 'info');
        render(container);
      }
    });

    const body = document.getElementById('admin-tab-body');
    if (currentTab === 'mcq') renderMcqTab(body, container);
    else if (currentTab === 'error') renderErrorTab(body, container);
    else if (currentTab === 'pairs') renderPairsTab(body, container);
    else if (currentTab === 'subjects') renderSubjectsTab(body, container);
    else if (currentTab === 'games') renderGamesTab(body, container);
  }

  /* ─── MCQ Tab ─── */
  function renderMcqTab(body, root) {
    const content = window.BEMStore.getContent();
    const list = filterSubject === 'all' ? content.mcq : content.mcq.filter((q) => q.subjectId === filterSubject);

    body.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
        <select class="select" id="adm-filter-subj" style="max-width:240px;">${subjSelectOptions(filterSubject, true)}</select>
        <button class="btn btn-primary btn-sm" id="adm-add-mcq">+ إضافة سؤال جديد</button>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>السؤال</th>
              <th>المادة</th>
              <th>الدرس</th>
              <th>الصعوبة</th>
              <th>إجراءات</th>
            </tr>
          </thead>
          <tbody>
            ${list.length ? list.map((q) => {
              const d = window.BEMUI.diffLabel(q.difficulty);
              return `
                <tr>
                  <td style="max-width:340px;">${window.BEMUI.escapeHtml(window.BEMUI.stripTags(q.question)).slice(0, 85)}</td>
                  <td><span class="pill pill-purple">${window.BEMUI.escapeHtml(subjName(q.subjectId))}</span></td>
                  <td>${window.BEMUI.escapeHtml(q.lesson || '—')}</td>
                  <td><span class="pill ${d.cls}">${d.text}</span></td>
                  <td>
                    <div class="table-actions">
                      <button class="btn btn-secondary btn-sm" data-edit="${q.id}">تعديل</button>
                      <button class="btn btn-danger btn-sm" data-del="${q.id}">حذف</button>
                    </div>
                  </td>
                </tr>`;
            }).join('') : `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:26px;">لا توجد أسئلة مطابقة.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;

    document.getElementById('adm-filter-subj').addEventListener('change', (e) => {
      filterSubject = e.target.value;
      renderMcqTab(body, root);
    });
    document.getElementById('adm-add-mcq').addEventListener('click', () => openQuestionModal('mcq', null, () => render(root)));
    body.querySelectorAll('[data-edit]').forEach((b) => {
      b.addEventListener('click', () => {
        const q = content.mcq.find((x) => x.id === b.dataset.edit);
        if (q) openQuestionModal('mcq', q, () => render(root));
      });
    });
    body.querySelectorAll('[data-del]').forEach((b) => {
      b.addEventListener('click', () => {
        if (confirm('هل تريد حذف هذا السؤال؟')) {
          window.BEMStore.deleteMcq(b.dataset.del);
          window.BEMUI.toast('تم حذف السؤال.', 'info');
          render(root);
        }
      });
    });
  }

  /* ─── Spot Error Tab ─── */
  function renderErrorTab(body, root) {
    const content = window.BEMStore.getContent();
    const list = filterSubject === 'all' ? content.spotErrors : content.spotErrors.filter((q) => q.subjectId === filterSubject);

    body.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
        <select class="select" id="adm-err-subj" style="max-width:240px;">${subjSelectOptions(filterSubject, true)}</select>
        <button class="btn btn-primary btn-sm" id="adm-add-err">+ إضافة سؤال «اكتشف الخطأ»</button>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>العبارة التي تحتوي على خطأ</th><th>المادة</th><th>الدرس</th><th>إجراءات</th></tr>
          </thead>
          <tbody>
            ${list.length ? list.map((q) => `
              <tr>
                <td style="max-width:360px;">${window.BEMUI.escapeHtml(window.BEMUI.stripTags(q.statement || q.question)).slice(0, 90)}</td>
                <td><span class="pill pill-purple">${window.BEMUI.escapeHtml(subjName(q.subjectId))}</span></td>
                <td>${window.BEMUI.escapeHtml(q.lesson || '—')}</td>
                <td>
                  <div class="table-actions">
                    <button class="btn btn-secondary btn-sm" data-edit="${q.id}">تعديل</button>
                    <button class="btn btn-danger btn-sm" data-del="${q.id}">حذف</button>
                  </div>
                </td>
              </tr>
            `).join('') : `<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:26px;">لا توجد أسئلة.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;

    document.getElementById('adm-err-subj').addEventListener('change', (e) => {
      filterSubject = e.target.value;
      renderErrorTab(body, root);
    });
    document.getElementById('adm-add-err').addEventListener('click', () => openQuestionModal('error', null, () => render(root)));
    body.querySelectorAll('[data-edit]').forEach((b) => {
      b.addEventListener('click', () => {
        const q = content.spotErrors.find((x) => x.id === b.dataset.edit);
        if (q) openQuestionModal('error', q, () => render(root));
      });
    });
    body.querySelectorAll('[data-del]').forEach((b) => {
      b.addEventListener('click', () => {
        if (confirm('حذف هذا التحدي؟')) {
          window.BEMStore.deleteSpotError(b.dataset.del);
          window.BEMUI.toast('تم الحذف.', 'info');
          render(root);
        }
      });
    });
  }

  function openQuestionModal(kind, existing, onDone) {
    const isErr = kind === 'error';
    const subjects = window.BEMStore.getContent().subjects;
    const defSubj = existing?.subjectId || subjects[0]?.id || 'math';

    window.BEMUI.openModal(
      existing ? (isErr ? 'تعديل سؤال اكتشف الخطأ' : 'تعديل سؤال') : (isErr ? 'إضافة سؤال اكتشف الخطأ' : 'إضافة سؤال جديد'),
      `
      <form id="q-modal-form" class="form-grid">
        <div class="form-group">
          <label class="form-label">المادة</label>
          <select class="select" name="subjectId" required>${subjSelectOptions(defSubj, false)}</select>
        </div>
        <div class="form-group">
          <label class="form-label">مستوى الصعوبة</label>
          <select class="select" name="difficulty">
            <option value="easy" ${existing?.difficulty === 'easy' ? 'selected' : ''}>سهل</option>
            <option value="medium" ${!existing || existing?.difficulty === 'medium' ? 'selected' : ''}>متوسط</option>
            <option value="hard" ${existing?.difficulty === 'hard' ? 'selected' : ''}>صعب</option>
          </select>
        </div>
        <div class="form-group full">
          <label class="form-label">اسم الدرس</label>
          <input class="input" name="lesson" value="${window.BEMUI.escapeHtml(existing?.lesson || '')}" placeholder="مثال: الجذور التربيعية">
        </div>
        ${isErr ? `
        <div class="form-group full">
          <label class="form-label">العبارة أو العملية التي تحتوي على الخطأ</label>
          <textarea class="textarea" name="statement" required>${window.BEMUI.escapeHtml(existing?.statement || '')}</textarea>
        </div>` : ''}
        <div class="form-group full">
          <label class="form-label">نص السؤال</label>
          <textarea class="textarea" name="question" required>${window.BEMUI.escapeHtml(existing?.question || (isErr ? 'اكتشف الخطأ واختر التصحيح الصحيح:' : ''))}</textarea>
        </div>
        ${[0, 1, 2, 3].map((i) => `
        <div class="form-group">
          <label class="form-label">الخيار ${i + 1}</label>
          <input class="input" name="opt${i}" required value="${window.BEMUI.escapeHtml(existing?.options?.[i] || '')}">
        </div>`).join('')}
        <div class="form-group full">
          <label class="form-label">رقم الإجابة الصحيحة</label>
          <select class="select" name="correct">
            <option value="0" ${existing?.correct === 0 ? 'selected' : ''}>الخيار 1</option>
            <option value="1" ${existing?.correct === 1 ? 'selected' : ''}>الخيار 2</option>
            <option value="2" ${existing?.correct === 2 ? 'selected' : ''}>الخيار 3</option>
            <option value="3" ${existing?.correct === 3 ? 'selected' : ''}>الخيار 4</option>
          </select>
        </div>
        <div class="form-group full">
          <label class="form-label">تفسير الإجابة الصحيحة</label>
          <textarea class="textarea" name="explanation">${window.BEMUI.escapeHtml(existing?.explanation || '')}</textarea>
        </div>
        <div class="form-group full" style="flex-direction:row;justify-content:flex-end;gap:10px;margin-top:6px;">
          <button type="button" class="btn btn-secondary" onclick="window.BEMUI.closeModal()">إلغاء</button>
          <button type="submit" class="btn btn-primary">${existing ? 'حفظ التعديلات' : 'إضافة'}</button>
        </div>
      </form>
      `,
      (overlay) => {
        overlay.querySelector('#q-modal-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const payload = {
            subjectId: fd.get('subjectId'),
            difficulty: fd.get('difficulty'),
            lesson: String(fd.get('lesson') || 'عام').trim(),
            question: String(fd.get('question')).trim(),
            options: [0, 1, 2, 3].map((i) => String(fd.get('opt' + i)).trim()),
            correct: Number(fd.get('correct')),
            explanation: String(fd.get('explanation') || '').trim()
          };
          if (isErr) payload.statement = String(fd.get('statement') || '').trim();

          if (isErr) {
            existing ? window.BEMStore.updateSpotError(existing.id, payload) : window.BEMStore.addSpotError(payload);
          } else {
            existing ? window.BEMStore.updateMcq(existing.id, payload) : window.BEMStore.addMcq(payload);
          }
          window.BEMUI.closeModal();
          window.BEMUI.toast(existing ? 'تم تحديث السؤال بنجاح!' : 'تمت إضافة السؤال بنجاح!', 'success');
          onDone();
        });
      }
    );
  }

  /* ─── Pairs Tab ─── */
  function renderPairsTab(body, root) {
    const content = window.BEMStore.getContent();
    const list = filterSubject === 'all' ? content.pairs : content.pairs.filter((p) => p.subjectId === filterSubject);

    body.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
        <select class="select" id="adm-pr-subj" style="max-width:240px;">${subjSelectOptions(filterSubject, true)}</select>
        <button class="btn btn-primary btn-sm" id="adm-add-pair">+ إضافة زوج ربط / ذاكرة</button>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead><tr><th>المفهوم</th><th>التعريف / المقابل</th><th>المادة</th><th>إجراءات</th></tr></thead>
          <tbody>
            ${list.length ? list.map((p) => `
              <tr>
                <td><strong>${window.BEMUI.escapeHtml(window.BEMUI.stripTags(p.term))}</strong></td>
                <td>${window.BEMUI.escapeHtml(window.BEMUI.stripTags(p.def))}</td>
                <td><span class="pill pill-purple">${window.BEMUI.escapeHtml(subjName(p.subjectId))}</span></td>
                <td>
                  <div class="table-actions">
                    <button class="btn btn-secondary btn-sm" data-edit="${p.id}">تعديل</button>
                    <button class="btn btn-danger btn-sm" data-del="${p.id}">حذف</button>
                  </div>
                </td>
              </tr>
            `).join('') : `<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:26px;">لا توجد أزواج.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;

    document.getElementById('adm-pr-subj').addEventListener('change', (e) => { filterSubject = e.target.value; renderPairsTab(body, root); });
    document.getElementById('adm-add-pair').addEventListener('click', () => openPairModal(null, () => render(root)));
    body.querySelectorAll('[data-edit]').forEach((b) => {
      b.addEventListener('click', () => {
        const p = content.pairs.find((x) => x.id === b.dataset.edit);
        if (p) openPairModal(p, () => render(root));
      });
    });
    body.querySelectorAll('[data-del]').forEach((b) => {
      b.addEventListener('click', () => {
        if (confirm('حذف هذا الزوج؟')) {
          window.BEMStore.deletePair(b.dataset.del);
          window.BEMUI.toast('تم حذف الزوج.', 'info');
          render(root);
        }
      });
    });
  }

  function openPairModal(existing, onDone) {
    const defSubj = existing?.subjectId || window.BEMStore.getContent().subjects[0]?.id || 'math';
    window.BEMUI.openModal(
      existing ? 'تعديل زوج مطابقة' : 'إضافة زوج مطابقة وذاكرة',
      `
      <form id="pair-form" class="form-grid">
        <div class="form-group">
          <label class="form-label">المادة</label>
          <select class="select" name="subjectId">${subjSelectOptions(defSubj, false)}</select>
        </div>
        <div class="form-group">
          <label class="form-label">الدرس</label>
          <input class="input" name="lesson" value="${window.BEMUI.escapeHtml(existing?.lesson || '')}">
        </div>
        <div class="form-group full">
          <label class="form-label">المفهوم / العنصر</label>
          <input class="input" name="term" required value="${window.BEMUI.escapeHtml(existing?.term || '')}">
        </div>
        <div class="form-group full">
          <label class="form-label">التعريف / الإجابة المطابقة</label>
          <input class="input" name="def" required value="${window.BEMUI.escapeHtml(existing?.def || '')}">
        </div>
        <div class="form-group full" style="flex-direction:row;justify-content:flex-end;gap:10px;">
          <button type="button" class="btn btn-secondary" onclick="window.BEMUI.closeModal()">إلغاء</button>
          <button type="submit" class="btn btn-primary">${existing ? 'حفظ' : 'إضافة'}</button>
        </div>
      </form>
      `,
      (overlay) => {
        overlay.querySelector('#pair-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const payload = {
            subjectId: fd.get('subjectId'),
            lesson: String(fd.get('lesson') || 'عام').trim(),
            term: String(fd.get('term')).trim(),
            def: String(fd.get('def')).trim()
          };
          existing ? window.BEMStore.updatePair(existing.id, payload) : window.BEMStore.addPair(payload);
          window.BEMUI.closeModal();
          window.BEMUI.toast('تم حفظ الزوج بنجاح!', 'success');
          onDone();
        });
      }
    );
  }

  /* ─── Subjects & Lessons Tab ─── */
  function renderSubjectsTab(body, root) {
    const subjects = window.BEMStore.getContent().subjects;
    body.innerHTML = `
      <div style="display:flex;justify-content:flex-end;margin-bottom:16px;">
        <button class="btn btn-primary btn-sm" id="adm-add-subj">+ إضافة مادة جديدة</button>
      </div>
      <div class="list-stack">
        ${subjects.map((s) => `
          <div class="panel panel-tight">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="font-size:1.6rem;">${s.icon}</span>
                <div>
                  <strong style="font-size:1.05rem;">${window.BEMUI.escapeHtml(s.name)}</strong>
                  <div style="font-size:0.8rem;color:var(--text-muted);">المعامل: ${s.coef} • ${s.lessons.length} دروس</div>
                </div>
              </div>
              <div class="table-actions">
                <button class="btn btn-secondary btn-sm" data-add-lesson="${s.id}">+ درس</button>
                <button class="btn btn-secondary btn-sm" data-edit-subj="${s.id}">تعديل</button>
                <button class="btn btn-danger btn-sm" data-del-subj="${s.id}">حذف</button>
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${s.lessons.map((l) => `
                <span class="pill pill-cyan" style="gap:7px;">
                  ${window.BEMUI.escapeHtml(l)}
                  <button data-ren-lesson="${s.id}" data-lesson="${window.BEMUI.escapeHtml(l)}" title="إعادة تسمية" style="color:#fde68a;font-size:0.78rem;">✎</button>
                  <button data-del-lesson="${s.id}" data-lesson="${window.BEMUI.escapeHtml(l)}" title="حذف الدرس" style="color:#fda4af;font-size:0.8rem;">✕</button>
                </span>
              `).join('') || '<span style="color:var(--text-muted);font-size:0.84rem;">لا توجد دروس مسجلة.</span>'}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    document.getElementById('adm-add-subj').addEventListener('click', () => openSubjectModal(null, () => render(root)));
    body.querySelectorAll('[data-edit-subj]').forEach((b) => {
      b.addEventListener('click', () => {
        const s = subjects.find((x) => x.id === b.dataset.editSubj);
        if (s) openSubjectModal(s, () => render(root));
      });
    });
    body.querySelectorAll('[data-del-subj]').forEach((b) => {
      b.addEventListener('click', () => {
        if (confirm('تحذير: حذف المادة سيحذف جميع الأسئلة المرتبطة بها أيضًا. هل تريد المتابعة؟')) {
          window.BEMStore.deleteSubject(b.dataset.delSubj);
          window.BEMUI.toast('تم حذف المادة.', 'info');
          render(root);
        }
      });
    });
    body.querySelectorAll('[data-add-lesson]').forEach((b) => {
      b.addEventListener('click', () => {
        const name = prompt('أدخل اسم الدرس الجديد:');
        if (name && name.trim()) {
          window.BEMStore.addLesson(b.dataset.addLesson, name);
          window.BEMUI.toast('تمت إضافة الدرس.', 'success');
          render(root);
        }
      });
    });
    body.querySelectorAll('[data-ren-lesson]').forEach((b) => {
      b.addEventListener('click', () => {
        const next = prompt('أدخل الاسم الجديد للدرس:', b.dataset.lesson);
        if (next && next.trim()) {
          window.BEMStore.renameLesson(b.dataset.renLesson, b.dataset.lesson, next);
          window.BEMUI.toast('تم تحديث اسم الدرس.', 'success');
          render(root);
        }
      });
    });
    body.querySelectorAll('[data-del-lesson]').forEach((b) => {
      b.addEventListener('click', () => {
        if (confirm(`حذف الدرس «${b.dataset.lesson}» من القائمة؟`)) {
          window.BEMStore.deleteLesson(b.dataset.delLesson, b.dataset.lesson);
          render(root);
        }
      });
    });
  }

  function openSubjectModal(existing, onDone) {
    window.BEMUI.openModal(
      existing ? 'تعديل مادة' : 'إضافة مادة تعليمية جديدة',
      `
      <form id="subj-form" class="form-grid">
        <div class="form-group">
          <label class="form-label">اسم المادة</label>
          <input class="input" name="name" required value="${window.BEMUI.escapeHtml(existing?.name || '')}">
        </div>
        <div class="form-group">
          <label class="form-label">الرمز التعبيري (أيقونة)</label>
          <input class="input" name="icon" value="${window.BEMUI.escapeHtml(existing?.icon || '📘')}">
        </div>
        <div class="form-group">
          <label class="form-label">المعامل</label>
          <input class="input" type="number" min="1" max="10" name="coef" value="${existing?.coef || 2}">
        </div>
        <div class="form-group">
          <label class="form-label">اللون المميز</label>
          <input class="input" type="color" name="color" value="${existing?.color || '#7c5cfc'}" style="height:44px;padding:4px;">
        </div>
        <div class="form-group full">
          <label class="form-label">وصف قصير</label>
          <textarea class="textarea" name="desc">${window.BEMUI.escapeHtml(existing?.desc || '')}</textarea>
        </div>
        <div class="form-group full" style="flex-direction:row;justify-content:flex-end;gap:10px;">
          <button type="button" class="btn btn-secondary" onclick="window.BEMUI.closeModal()">إلغاء</button>
          <button type="submit" class="btn btn-primary">${existing ? 'حفظ' : 'إضافة'}</button>
        </div>
      </form>
      `,
      (overlay) => {
        overlay.querySelector('#subj-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const payload = {
            name: String(fd.get('name')).trim(),
            icon: String(fd.get('icon') || '📘').trim(),
            coef: Number(fd.get('coef')) || 2,
            color: String(fd.get('color') || '#7c5cfc'),
            desc: String(fd.get('desc') || '').trim()
          };
          existing ? window.BEMStore.updateSubject(existing.id, payload) : window.BEMStore.addSubject(payload);
          window.BEMUI.closeModal();
          window.BEMUI.toast('تم حفظ المادة بنجاح!', 'success');
          onDone();
        });
      }
    );
  }

  /* ─── Games Tab ─── */
  function renderGamesTab(body, root) {
    const games = window.BEMStore.getContent().games;
    body.innerHTML = `
      <div class="data-table-wrap">
        <table class="data-table">
          <thead><tr><th>اللعبة</th><th>الوصف</th><th>بطاقة النقاط</th><th>الحالة</th><th>تعديل</th></tr></thead>
          <tbody>
            ${games.map((g) => `
              <tr>
                <td><strong>${g.icon} ${window.BEMUI.escapeHtml(g.title)}</strong></td>
                <td style="max-width:300px;">${window.BEMUI.escapeHtml(g.desc)}</td>
                <td><span class="pill pill-amber">${window.BEMUI.escapeHtml(g.xpLabel)}</span></td>
                <td><span class="pill ${g.enabled !== false ? 'pill-emerald' : 'pill-rose'}">${g.enabled !== false ? 'مفعّلة' : 'موقوفة'}</span></td>
                <td><button class="btn btn-secondary btn-sm" data-edit-game="${g.id}">تعديل</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    body.querySelectorAll('[data-edit-game]').forEach((b) => {
      b.addEventListener('click', () => {
        const g = games.find((x) => x.id === b.dataset.editGame);
        if (!g) return;
        window.BEMUI.openModal(`تعديل لعبة: ${g.title}`, `
          <form id="game-edit-form" class="form-grid">
            <div class="form-group full">
              <label class="form-label">عنوان اللعبة</label>
              <input class="input" name="title" required value="${window.BEMUI.escapeHtml(g.title)}">
            </div>
            <div class="form-group">
              <label class="form-label">الأيقونة</label>
              <input class="input" name="icon" value="${window.BEMUI.escapeHtml(g.icon)}">
            </div>
            <div class="form-group">
              <label class="form-label">نص النقاط (XP)</label>
              <input class="input" name="xpLabel" value="${window.BEMUI.escapeHtml(g.xpLabel)}">
            </div>
            <div class="form-group full">
              <label class="form-label">الوصف</label>
              <textarea class="textarea" name="desc">${window.BEMUI.escapeHtml(g.desc)}</textarea>
            </div>
            <div class="form-group full">
              <label style="display:flex;align-items:center;gap:9px;cursor:pointer;font-weight:700;">
                <input type="checkbox" name="enabled" ${g.enabled !== false ? 'checked' : ''} style="width:18px;height:18px;">
                تفعيل هذه اللعبة للظهور للتلاميذ
              </label>
            </div>
            <div class="form-group full" style="flex-direction:row;justify-content:flex-end;gap:10px;">
              <button type="button" class="btn btn-secondary" onclick="window.BEMUI.closeModal()">إلغاء</button>
              <button type="submit" class="btn btn-primary">حفظ</button>
            </div>
          </form>
        `, (overlay) => {
          overlay.querySelector('#game-edit-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            window.BEMStore.updateGame(g.id, {
              title: String(fd.get('title')).trim(),
              icon: String(fd.get('icon') || g.icon).trim(),
              xpLabel: String(fd.get('xpLabel')).trim(),
              desc: String(fd.get('desc')).trim(),
              enabled: fd.get('enabled') === 'on'
            });
            window.BEMUI.closeModal();
            window.BEMUI.toast('تم تحديث بيانات اللعبة!', 'success');
            render(root);
          });
        });
      });
    });
  }

  window.BEMAdmin = { render };
})();
