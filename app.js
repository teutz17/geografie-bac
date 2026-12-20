(function () {
  'use strict';

  const STORAGE_KEY = 'bac_geo_state_v1';
  const THEME_KEY = 'bac_geo_theme';
  const EXAM_DURATION_SEC = 3 * 60 * 60; // 3 hours official BAC time

  let state = {
    selectedYear: 'all',
    selectedSession: 'all',
    activeExamId: null,
    activeTab: 'ALL',
    saved: loadSavedState(), // { [examId]: { answers: {}, manualScores: {}, graded: bool, elapsedSec: num, lastGrade: num, completedAt: iso } }
    timerInterval: null,
    timerPaused: false,
    remainingSec: EXAM_DURATION_SEC,
    lbZoom: 1,
    aiLoading: false,
    aiError: ''
  };

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function persistState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.saved));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function getExams() {
    const list = Array.isArray(window.BAC_EXAMS) ? window.BAC_EXAMS.slice() : [];
    const sessionOrder = (s) => {
      const low = (s || '').toLowerCase();
      if (low.includes('vară') && !low.includes('rezerv')) return 1;
      if (low.includes('rezerv')) return 2;
      if (low.includes('toamn')) return 3;
      if (low.includes('special')) return 4;
      if (low.includes('simulare')) return 5;
      if (low.includes('model')) return 6;
      return 7;
    };
    list.sort((a, b) => {
      if (b.year !== a.year) return b.year - a.year;
      return sessionOrder(a.session) - sessionOrder(b.session);
    });
    return list;
  }

  function getExamById(id) {
    return getExams().find(e => e.id === id) || null;
  }

  function getExamRecord(examId) {
    if (!state.saved[examId]) {
      state.saved[examId] = { answers: {}, manualScores: {}, aiEvaluations: {}, graded: false, elapsedSec: 0 };
    }
    if (!state.saved[examId].aiEvaluations) {
      state.saved[examId].aiEvaluations = {};
    }
    return state.saved[examId];
  }

  function escapeHtml(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatGradeRo(num) {
    return Number(num).toFixed(2).replace('.', ',');
  }

  function sessionBadgeClass(session) {
    const s = (session || '').toLowerCase();
    if (s.includes('vară')) return 'badge-vara';
    if (s.includes('toamn')) return 'badge-toamna';
    if (s.includes('special')) return 'badge-speciala';
    if (s.includes('simulare')) return 'badge-simulare';
    return 'badge-model';
  }

  function countExamItems(exam) {
    let total = 0;
    ['I', 'II', 'III'].forEach(k => {
      (exam.subjects[k]?.sections || []).forEach(sec => {
        total += (sec.items || []).length;
      });
    });
    return total;
  }

  function countAnsweredItems(exam, answers) {
    let done = 0;
    ['I', 'II', 'III'].forEach(k => {
      (exam.subjects[k]?.sections || []).forEach(sec => {
        (sec.items || []).forEach(item => {
          const val = answers[item.id];
          if (item.type === 'multi_short_text') {
            if (Array.isArray(val) && val.some(v => (v || '').trim().length > 0)) done++;
          } else if (typeof val === 'string' && val.trim().length > 0) {
            done++;
          }
        });
      });
    });
    return done;
  }

  // ==================== THEME ====================
  function initTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
      document.getElementById('btn-theme').textContent = '☀️';
    }
    document.getElementById('btn-theme').addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
      document.getElementById('btn-theme').textContent = isDark ? '☀️' : '🌙';
    });
  }

  // ==================== CATALOG VIEW ====================
  function updateDashboardStats() {
    const exams = getExams();
    document.getElementById('stat-total-exams').textContent = exams.length;

    const completedGrades = [];
    exams.forEach(ex => {
      const rec = state.saved[ex.id];
      if (rec && rec.graded && typeof rec.lastGrade === 'number') {
        completedGrades.push(rec.lastGrade);
      }
    });

    const hasAnyProgress = Object.keys(state.saved || {}).length > 0;
    const btnResetGrades = document.getElementById('btn-reset-grades');
    if (btnResetGrades) btnResetGrades.classList.toggle('hidden', !hasAnyProgress);

    document.getElementById('stat-completed').textContent = completedGrades.length;
    if (completedGrades.length > 0) {
      const avg = completedGrades.reduce((a, b) => a + b, 0) / completedGrades.length;
      const best = Math.max(...completedGrades);
      document.getElementById('stat-avg-grade').textContent = formatGradeRo(avg);
      document.getElementById('stat-best-grade').textContent = formatGradeRo(best);
    } else {
      document.getElementById('stat-avg-grade').textContent = '—';
      document.getElementById('stat-best-grade').textContent = '—';
    }
  }

  function renderCatalog() {
    updateDashboardStats();
    const grid = document.getElementById('exams-grid');
    const exams = getExams().filter(ex => {
      if (state.selectedYear !== 'all' && String(ex.year) !== String(state.selectedYear)) return false;
      if (state.selectedSession !== 'all') {
        if (!(ex.session || '').toLowerCase().includes(state.selectedSession)) return false;
      }
      return true;
    });

    if (exams.length === 0) {
      grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--text-soft);padding:32px;">Nu s-au găsit teste pentru filtrele selectate.</p>';
      return;
    }

    let html = '';
    let lastYear = null;

    exams.forEach(ex => {
      if (ex.year !== lastYear) {
        html += `<h2 class="year-group-title">BAC Geografie ${ex.year}</h2>`;
        lastYear = ex.year;
      }

      const rec = state.saved[ex.id];
      const totalItems = countExamItems(ex);
      const answered = rec ? countAnsweredItems(ex, rec.answers || {}) : 0;

      let statusPill = '';
      let primaryBtnText = 'Începe testul';
      if (rec && rec.graded && typeof rec.lastGrade === 'number') {
        const cls = rec.lastGrade >= 7 ? 'grade-high' : (rec.lastGrade >= 5 ? 'grade-mid' : 'grade-low');
        statusPill = `<span class="grade-pill ${cls}">Nota ${formatGradeRo(rec.lastGrade)}</span>`;
        primaryBtnText = 'Vezi corectarea / Reia';
      } else if (answered > 0) {
        statusPill = `<span class="grade-pill grade-draft">În lucru (${answered}/${totalItems})</span>`;
        primaryBtnText = 'Continuă testul';
      }

      html += `
        <article class="exam-card">
          <div class="exam-card-top">
            <span class="session-badge ${sessionBadgeClass(ex.session)}">${escapeHtml(ex.session)}</span>
            ${statusPill}
          </div>
          <h3>Geografie ${ex.year} — ${escapeHtml(ex.variant)}</h3>
          <div class="exam-card-meta">
            <span>📋 Subiectele I, II, III</span>
            <span>⏱ 3 ore</span>
            <span>🎯 100p</span>
          </div>
          <div class="exam-card-actions">
            <button class="btn btn-primary btn-sm" data-open-exam="${escapeHtml(ex.id)}">${primaryBtnText}</button>
            <a class="btn btn-outline btn-sm" href="${escapeHtml(ex.pdfSubject)}" target="_blank" rel="noopener" title="Deschide PDF-ul oficial">PDF</a>
          </div>
        </article>
      `;
    });

    grid.innerHTML = html;
    grid.querySelectorAll('[data-open-exam]').forEach(btn => {
      btn.addEventListener('click', () => openExam(btn.getAttribute('data-open-exam')));
    });
  }

  function showCatalog() {
    stopTimer();
    state.activeExamId = null;
    document.getElementById('view-exam').classList.add('hidden');
    document.getElementById('view-catalog').classList.remove('hidden');
    renderCatalog();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== TIMER ====================
  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return [h, m, r].map(v => String(v).padStart(2, '0')).join(':');
  }

  function startTimer(examId) {
    stopTimer();
    const rec = getExamRecord(examId);
    state.remainingSec = Math.max(0, EXAM_DURATION_SEC - (rec.elapsedSec || 0));
    state.timerPaused = Boolean(rec.graded);
    updateTimerDisplay();

    state.timerInterval = setInterval(() => {
      if (state.timerPaused || !state.activeExamId) return;
      if (state.remainingSec > 0) {
        state.remainingSec--;
        const r = getExamRecord(state.activeExamId);
        r.elapsedSec = EXAM_DURATION_SEC - state.remainingSec;
        if (state.remainingSec % 10 === 0) persistState();
        updateTimerDisplay();
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function updateTimerDisplay() {
    document.getElementById('timer-display').textContent = formatTime(state.remainingSec);
    document.getElementById('btn-timer-toggle').textContent = state.timerPaused ? '▶' : '⏸';
  }

  // ==================== EXAM VIEW ====================
  function openExam(examId) {
    const exam = getExamById(examId);
    if (!exam) return;

    state.activeExamId = examId;
    state.activeTab = 'ALL';

    document.getElementById('view-catalog').classList.add('hidden');
    document.getElementById('view-exam').classList.remove('hidden');

    document.getElementById('exam-title').textContent = `Geografie ${exam.year} — ${exam.variant}`;
    document.getElementById('exam-subtitle').textContent = `${exam.session} • Proba E. d)`;

    const pdfSub = document.getElementById('link-pdf-subject');
    pdfSub.href = exam.pdfSubject;

    const pdfBar = document.getElementById('link-pdf-barem');
    pdfBar.href = exam.pdfBarem;

    // Reset tabs UI
    document.querySelectorAll('#subject-tabs .tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === 'ALL');
    });

    renderExamBody(exam);
    startTimer(examId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateProgressPill(exam) {
    const rec = getExamRecord(exam.id);
    const done = countAnsweredItems(exam, rec.answers || {});
    const total = countExamItems(exam);
    document.getElementById('exam-progress-pill').textContent = `${done} / ${total} completate`;
  }

  function renderExamBody(exam) {
    const rec = getExamRecord(exam.id);
    const isGraded = Boolean(rec.graded);
    const gradeReport = isGraded ? window.BACGrader.gradeExam(exam, rec.answers, rec.manualScores, rec.aiEvaluations) : null;

    if (isGraded && gradeReport) {
      rec.lastGrade = gradeReport.finalGrade;
      persistState();
    }

    // Show/hide PDF barem link
    document.getElementById('link-pdf-barem').classList.toggle('hidden', !isGraded);

    // Grade banner
    const bannerEl = document.getElementById('grade-banner-container');
    if (isGraded && gradeReport) {
      bannerEl.classList.remove('hidden');
      bannerEl.innerHTML = buildGradeBannerHtml(exam, gradeReport);
      bindGradeBannerEvents(exam);
    } else {
      bannerEl.classList.add('hidden');
      bannerEl.innerHTML = '';
    }

    // Submit buttons label
    const submitLabel = isGraded ? '🔄 Recalculează nota' : 'Corectează testul';
    document.getElementById('btn-submit-exam').textContent = submitLabel;
    document.getElementById('btn-submit-exam-bottom').textContent = isGraded
      ? '🔄 Recalculează nota și derulează la rezultat'
      : '✅ Corectează testul și calculează nota';

    // Subjects
    const container = document.getElementById('exam-subjects-container');
    const keys = state.activeTab === 'ALL' ? ['I', 'II', 'III'] : [state.activeTab];

    let html = '';
    keys.forEach(subjKey => {
      const subj = exam.subjects[subjKey];
      if (!subj) return;
      html += buildSubjectHtml(exam, subjKey, subj, rec, gradeReport);
    });

    container.innerHTML = html;
    bindExamInputEvents(exam);
    updateProgressPill(exam);
  }

  function buildGradeBannerHtml(exam, rep) {
    const g = rep.finalGrade;
    const circleCls = g >= 7 ? 'pass' : (g >= 5 ? 'mid' : 'fail');
    const verdict = g >= 9 ? 'Excelent! Pregătit de nota 10!' :
                    g >= 7 ? 'Rezultat foarte bun!' :
                    g >= 5 ? 'Promovat! Mai poți crește punctajul.' :
                    'Sub nota 5 — verifică baremul și exersează din nou.';

    const aiCfg = window.BACGrader.getAIConfig();
    const aiName = aiCfg ? (aiCfg.provider === 'openai' ? 'ChatGPT' : 'Gemini') : '';
    let unconfirmedHint = '';
    if (state.aiLoading) {
      unconfirmedHint = `<p class="grade-note" style="color:var(--primary);font-weight:600;margin-top:6px;">⏳ Se corectează răspunsurile deschise cu <strong>${aiName}</strong> conform baremului oficial...</p>`;
    } else if (state.aiError) {
      unconfirmedHint = `<p class="grade-note" style="color:var(--warning);font-weight:600;margin-top:6px;">⚠️ ${aiName} indisponibil (${escapeHtml(state.aiError)}) — s-a folosit corectarea locală. <a href="#" id="btn-open-ai-from-banner" style="color:var(--primary);text-decoration:underline;">Setări AI</a></p>`;
    } else if (aiCfg) {
      unconfirmedHint = `<p class="grade-note" style="margin-top:6px;">Obiectiv: <strong>${rep.autoAwarded} / ${rep.autoMax}p</strong> • Răspunsuri deschise (corectate cu <strong>🤖 ${aiName}</strong>): <strong>${rep.openAwarded} / ${rep.openMax}p</strong></p>`;
    } else {
      unconfirmedHint = `<p class="grade-note" style="margin-top:6px;">Obiectiv: <strong>${rep.autoAwarded} / ${rep.autoMax}p</strong> • Răspunsuri deschise: <strong>${rep.openAwarded} / ${rep.openMax}p</strong> • <a href="#" id="btn-open-ai-from-banner" style="color:var(--primary);text-decoration:underline;">Conectează Gemini / ChatGPT</a></p>`;
    }

    return `
      <div class="grade-banner">
        <div class="grade-circle ${circleCls}">
          <span class="grade-number">${formatGradeRo(g)}</span>
          <span class="grade-outof">${rep.totalPoints} / 100p</span>
        </div>
        <div class="grade-breakdown">
          <h3>${verdict}</h3>
          <div class="breakdown-chips">
            <span class="b-chip">Subiectul I: ${rep.subjectScores.I} / ${rep.subjectMax.I}p</span>
            <span class="b-chip">Subiectul II: ${rep.subjectScores.II} / ${rep.subjectMax.II}p</span>
            <span class="b-chip">Subiectul III: ${rep.subjectScores.III} / ${rep.subjectMax.III}p</span>
            <span class="b-chip">Din oficiu: +${rep.dinOficiu}p</span>
          </div>
          ${unconfirmedHint}
        </div>
        <div class="grade-actions">
          <a href="${escapeHtml(exam.pdfBarem)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">✅ Barem oficial PDF</a>
          <button id="btn-print-report" class="btn btn-outline btn-sm">🖨 Printează raportul</button>
          <button id="btn-retry-exam" class="btn btn-primary btn-sm">↺ Reia testul</button>
        </div>
      </div>
    `;
  }

  function bindGradeBannerEvents(exam) {
    const btnPrint = document.getElementById('btn-print-report');
    if (btnPrint) btnPrint.addEventListener('click', () => window.print());
    const btnRetry = document.getElementById('btn-retry-exam');
    if (btnRetry) btnRetry.addEventListener('click', () => resetExam(exam));
    const btnAi = document.getElementById('btn-open-ai-from-banner');
    if (btnAi) {
      btnAi.addEventListener('click', (e) => {
        e.preventDefault();
        openAIModal();
      });
    }
  }

  function buildSubjectHtml(exam, subjKey, subj, rec, gradeReport) {
    const imgSrc = subj.mapImage || subj.chartImage || '';
    const imgCaption = subj.mapCaption || subj.chartCaption || '';
    const imgLabel = subjKey === 'I' ? 'Harta Europei (Subiectul I)' :
                     subjKey === 'II' ? 'Harta României (Subiectul al II-lea)' :
                     'Reprezentare grafică (Subiectul al III-lea)';

    const subjScoreBadge = gradeReport
      ? `${gradeReport.subjectScores[subjKey]} / ${subj.maxPoints} puncte`
      : `${subj.maxPoints} puncte`;

    let visualHtml = '';
    if (imgSrc) {
      visualHtml = `
        <figure class="visual-figure">
          <div class="visual-img-wrap" data-zoom-src="${escapeHtml(imgSrc)}" data-zoom-title="${escapeHtml(imgLabel)}">
            <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(imgLabel)}" loading="lazy">
            <span class="zoom-hint">🔍 Click pentru mărire</span>
          </div>
          ${imgCaption ? `<figcaption class="visual-caption">${escapeHtml(imgCaption)}</figcaption>` : ''}
        </figure>
      `;
    }

    let sectionsHtml = '';
    (subj.sections || []).forEach(sec => {
      sectionsHtml += buildSectionHtml(sec, rec, gradeReport);
    });

    return `
      <section class="subject-block" id="subject-${subjKey}">
        <div class="subject-header">
          <h3>${escapeHtml(subj.title)}</h3>
          <span class="subject-points">${subjScoreBadge}</span>
        </div>
        ${visualHtml}
        ${sectionsHtml}
      </section>
    `;
  }

  function buildSectionHtml(sec, rec, gradeReport) {
    let notesHtml = '';
    if (Array.isArray(sec.notes) && sec.notes.length > 0) {
      notesHtml = `<div class="section-notes">${sec.notes.map(n => `<p>${escapeHtml(n)}</p>`).join('')}</div>`;
    }

    let tableHtml = '';
    if (sec.table && Array.isArray(sec.table.headers) && Array.isArray(sec.table.rows)) {
      const ths = sec.table.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('');
      const trs = sec.table.rows.map(r => `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('');
      tableHtml = `
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr>${ths}</tr></thead>
            <tbody>${trs}</tbody>
          </table>
        </div>
      `;
    }

    const itemsHtml = (sec.items || []).map(item => buildItemHtml(item, rec, gradeReport)).join('');

    return `
      <div class="section-block">
        <div class="section-head">
          <p class="section-title">
            <span class="section-letter">${escapeHtml(sec.letter)}</span>
            ${escapeHtml(sec.instruction || '')}
          </p>
          <span class="section-pts">${sec.maxPoints} puncte</span>
        </div>
        ${notesHtml}
        ${tableHtml}
        ${itemsHtml}
      </div>
    `;
  }

  function buildItemHtml(item, rec, gradeReport) {
    const ans = rec.answers ? rec.answers[item.id] : undefined;
    const res = gradeReport ? gradeReport.itemResults[item.id] : null;
    const stateCls = res ? (res.status === 'correct' ? 'state-correct' : (res.status === 'partial' ? 'state-partial' : 'state-wrong')) : '';

    let inputHtml = '';
    if (item.type === 'mcq') {
      const opts = item.options || {};
      const letters = Object.keys(opts);
      inputHtml = `<div class="mcq-options">` + letters.map(letter => {
        const checked = ans === letter ? 'checked' : '';
        let optCls = ans === letter ? 'selected' : '';
        if (res) {
          if (letter === item.correctOption) optCls = 'opt-correct';
          else if (ans === letter && letter !== item.correctOption) optCls = 'opt-wrong';
        }
        return `
          <label class="mcq-option ${optCls}">
            <input type="radio" name="q_${escapeHtml(item.id)}" value="${escapeHtml(letter)}" data-item-id="${escapeHtml(item.id)}" ${checked}>
            <span><strong>${escapeHtml(letter)}.</strong> ${escapeHtml(opts[letter])}</span>
          </label>
        `;
      }).join('') + `</div>`;
    } else if (item.type === 'short_text') {
      const val = typeof ans === 'string' ? ans : '';
      const placeholder = item.unit ? `Scrie răspunsul (${item.unit})...` : 'Scrie răspunsul scurt...';
      inputHtml = `<input type="text" class="text-input" data-item-id="${escapeHtml(item.id)}" value="${escapeHtml(val)}" placeholder="${escapeHtml(placeholder)}">`;
    } else if (item.type === 'multi_short_text') {
      const vals = Array.isArray(ans) ? ans : [];
      const fields = Array.isArray(item.fields) ? item.fields : [];
      inputHtml = `<div class="multi-fields-grid">` + fields.map((f, idx) => `
        <div class="field-group">
          <label>${escapeHtml(f.label)} (${f.points}p)</label>
          <input type="text" class="text-input" data-item-id="${escapeHtml(item.id)}" data-field-idx="${idx}" value="${escapeHtml(vals[idx] || '')}" placeholder="Completează...">
        </div>
      `).join('') + `</div>`;
    } else {
      const val = typeof ans === 'string' ? ans : '';
      inputHtml = `<textarea class="textarea-input" data-item-id="${escapeHtml(item.id)}" placeholder="Redactează răspunsul complet aici...">${escapeHtml(val)}</textarea>`;
    }

    let feedbackHtml = '';
    if (res) {
      feedbackHtml = buildFeedbackHtml(item, res);
    }

    return `
      <div class="item-card ${stateCls}" data-card-id="${escapeHtml(item.id)}">
        <div class="item-prompt-row">
          <p class="item-prompt">${escapeHtml(item.prompt)}</p>
          <span class="item-pts-tag">${res ? `${res.awarded} / ${item.points}p` : `${item.points}p`}</span>
        </div>
        ${inputHtml}
        ${feedbackHtml}
      </div>
    `;
  }

  function buildFeedbackHtml(item, res) {
    const statusCls = res.status === 'correct' ? 'ok' : (res.status === 'partial' ? 'mid' : 'err');
    const icon = res.status === 'correct' ? '✓ Corect' : (res.status === 'partial' ? '◐ Parțial corect' : '✗ Incorect / Fără punctaj');

    let extraHtml = '';
    if (item.type === 'open_text') {
      const steps = Array.isArray(item.pointSteps) && item.pointSteps.length
        ? item.pointSteps
        : Array.from({ length: item.points + 1 }, (_, i) => i);

      const pills = steps.map(pt => `
        <button type="button" class="score-pill-btn ${res.awarded === pt ? 'active' : ''}" data-self-grade="${escapeHtml(item.id)}" data-score="${pt}">${pt}p</button>
      `).join('');

      const providerLabel = res.aiProvider === 'openai' ? 'ChatGPT' : 'Gemini';
      const estNote = res.confirmed
        ? 'Punctaj confirmat de tine:'
        : (res.aiProvider
          ? `Punctaj acordat de ${providerLabel} (poți ajusta după barem):`
          : 'Punctaj acordat automat (poți ajusta după barem):');

      const aiReasonBox = res.aiReason
        ? `<div class="ai-reason-box"><strong>🤖 Corectare ${providerLabel}:</strong> ${escapeHtml(res.aiReason)}</div>`
        : '';

      extraHtml = `
        ${aiReasonBox}
        ${item.modelAnswer ? `<div class="model-answer-box"><strong>Model de răspuns (punctaj maxim):</strong> ${escapeHtml(item.modelAnswer)}</div>` : ''}
        <div class="self-grade-row">
          <span class="self-grade-label">${estNote}</span>
          <div class="score-pills">${pills}</div>
        </div>
      `;
    }

    return `
      <div class="feedback-box">
        <div class="feedback-status ${statusCls}">
          <span>${icon}</span>
          <span>${res.awarded} / ${res.maxPoints} puncte</span>
        </div>
        <div class="barem-text"><strong>Barem oficial:</strong> ${escapeHtml(item.baremText || '')}</div>
        ${extraHtml}
      </div>
    `;
  }

  function bindExamInputEvents(exam) {
    const container = document.getElementById('exam-subjects-container');
    const rec = getExamRecord(exam.id);

    // Zoomable images
    container.querySelectorAll('[data-zoom-src]').forEach(el => {
      el.addEventListener('click', () => {
        openLightbox(el.getAttribute('data-zoom-src'), el.getAttribute('data-zoom-title'));
      });
    });

    // Radio inputs (MCQ)
    container.querySelectorAll('input[type="radio"][data-item-id]').forEach(input => {
      input.addEventListener('change', () => {
        const id = input.getAttribute('data-item-id');
        rec.answers[id] = input.value;
        persistState();
        // Highlight selected option card
        const card = input.closest('.item-card');
        if (card && !rec.graded) {
          card.querySelectorAll('.mcq-option').forEach(opt => opt.classList.remove('selected'));
          input.closest('.mcq-option').classList.add('selected');
        }
        updateProgressPill(exam);
      });
    });

    // Text inputs (short_text & multi_short_text)
    container.querySelectorAll('input[type="text"][data-item-id]').forEach(input => {
      input.addEventListener('input', () => {
        const id = input.getAttribute('data-item-id');
        const fIdx = input.getAttribute('data-field-idx');
        if (fIdx !== null) {
          if (!Array.isArray(rec.answers[id])) rec.answers[id] = [];
          rec.answers[id][Number(fIdx)] = input.value;
        } else {
          rec.answers[id] = input.value;
        }
        persistState();
        updateProgressPill(exam);
      });
    });

    // Textareas (open_text)
    container.querySelectorAll('textarea[data-item-id]').forEach(ta => {
      ta.addEventListener('input', () => {
        const id = ta.getAttribute('data-item-id');
        rec.answers[id] = ta.value;
        persistState();
        updateProgressPill(exam);
      });
    });

    // Self-grade score buttons
    container.querySelectorAll('[data-self-grade]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-self-grade');
        const score = Number(btn.getAttribute('data-score'));
        rec.manualScores[id] = score;
        persistState();
        renderExamBody(exam);
      });
    });
  }

  async function runAIEvaluationIfConfigured(exam) {
    const cfg = window.BACGrader.getAIConfig();
    if (!cfg) {
      state.aiLoading = false;
      state.aiError = '';
      renderExamBody(exam);
      return;
    }

    const rec = getExamRecord(exam.id);
    state.aiLoading = true;
    state.aiError = '';
    renderExamBody(exam);

    const res = await window.BACGrader.evaluateOpenWithAI(exam, rec.answers, rec.aiEvaluations);
    state.aiLoading = false;
    rec.aiEvaluations = res.evaluations || rec.aiEvaluations;
    state.aiError = (!res.ok && res.reason === 'api_error') ? (res.error || 'Eroare API') : '';
    persistState();

    if (state.activeExamId === exam.id) {
      renderExamBody(exam);
    }
  }

  async function submitExam() {
    const exam = getExamById(state.activeExamId);
    if (!exam) return;
    const rec = getExamRecord(exam.id);
    rec.graded = true;
    rec.completedAt = new Date().toISOString();
    state.timerPaused = true;
    updateTimerDisplay();
    persistState();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    await runAIEvaluationIfConfigured(exam);
  }

  function resetExam(exam) {
    if (!confirm('Sigur vrei să ștergi toate răspunsurile și să reiei acest test de la zero?')) return;
    state.saved[exam.id] = { answers: {}, manualScores: {}, aiEvaluations: {}, graded: false, elapsedSec: 0 };
    state.aiLoading = false;
    state.aiError = '';
    persistState();
    startTimer(exam.id);
    renderExamBody(exam);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== AI SETTINGS MODAL ====================
  function updateAIButtonBadge() {
    const btn = document.getElementById('btn-ai-settings');
    if (!btn) return;
    const cfg = window.BACGrader.getAIConfig();
    if (cfg) {
      btn.textContent = cfg.provider === 'openai' ? '🤖 ChatGPT ✓' : '🤖 Gemini ✓';
      btn.classList.add('btn-ai-active');
    } else {
      btn.textContent = '🤖 Corectare AI';
      btn.classList.remove('btn-ai-active');
    }
  }

  function showAIModalStatus(msg, type) {
    const el = document.getElementById('ai-modal-status');
    el.textContent = msg;
    el.className = `modal-status ${type}`;
    el.classList.remove('hidden');
  }

  function openAIModal() {
    const modal = document.getElementById('ai-modal');
    const cfg = window.BACGrader.getAIConfig();
    const sel = document.getElementById('ai-provider-select');
    const inp = document.getElementById('ai-key-input');
    const status = document.getElementById('ai-modal-status');
    status.classList.add('hidden');
    if (cfg && cfg.mode === 'server') {
      sel.value = cfg.provider;
      inp.value = '';
      const label = cfg.provider === 'openai' ? 'ChatGPT' : 'Google Gemini';
      showAIModalStatus(`✓ ${label} este activ automat prin server (nu trebuie să introduci cheia pe acest dispozitiv).`, 'ok');
    } else if (cfg) {
      sel.value = cfg.provider;
      inp.value = cfg.apiKey;
    } else {
      sel.value = 'gemini';
      inp.value = '';
    }
    modal.classList.remove('hidden');
    inp.focus();
  }

  function closeAIModal() {
    document.getElementById('ai-modal').classList.add('hidden');
  }

  function initAIModal() {
    updateAIButtonBadge();
    if (window.BACGrader.detectServerAI) {
      window.BACGrader.detectServerAI().then(() => {
        updateAIButtonBadge();
      });
    }
    const btnOpen = document.getElementById('btn-ai-settings');
    if (btnOpen) btnOpen.addEventListener('click', openAIModal);

    document.getElementById('ai-modal-close').addEventListener('click', closeAIModal);
    document.getElementById('ai-modal').addEventListener('click', (e) => {
      if (e.target.id === 'ai-modal') closeAIModal();
    });

    document.getElementById('ai-btn-test').addEventListener('click', async () => {
      const prov = document.getElementById('ai-provider-select').value;
      const key = document.getElementById('ai-key-input').value.trim();
      showAIModalStatus('⏳ Se testează conexiunea...', 'info');
      try {
        const cfg = await window.BACGrader.testAIConnection(prov, key);
        const label = cfg.provider === 'openai' ? `ChatGPT (${cfg.model})` : `Google Gemini (${cfg.model})`;
        showAIModalStatus(`✓ Conexiune reușită cu ${label}! Apasă „Salvează”.`, 'ok');
      } catch (err) {
        showAIModalStatus(`✗ Eroare: ${err.message || err}`, 'err');
      }
    });

    document.getElementById('ai-btn-save').addEventListener('click', async () => {
      const prov = document.getElementById('ai-provider-select').value;
      const key = document.getElementById('ai-key-input').value.trim();
      if (!key) {
        showAIModalStatus('Introdu o cheie API sau apasă „Dezactivează AI”.', 'err');
        return;
      }
      window.BACGrader.setAIConfig(prov, key);
      updateAIButtonBadge();
      closeAIModal();
      // If user is currently viewing a graded exam, immediately re-grade open items with AI!
      if (state.activeExamId) {
        const exam = getExamById(state.activeExamId);
        const rec = getExamRecord(state.activeExamId);
        if (exam && rec.graded) {
          rec.aiEvaluations = {};
          persistState();
          await runAIEvaluationIfConfigured(exam);
        }
      }
    });

    document.getElementById('ai-btn-clear').addEventListener('click', () => {
      window.BACGrader.clearAIConfig();
      updateAIButtonBadge();
      closeAIModal();
      if (state.activeExamId) {
        const exam = getExamById(state.activeExamId);
        if (exam) renderExamBody(exam);
      }
    });
  }

  // ==================== LIGHTBOX ====================
  function openLightbox(src, title) {
    state.lbZoom = 1;
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    document.getElementById('lightbox-caption').textContent = title || 'Hartă / Grafic';
    img.src = src;
    applyLightboxZoom();
    lb.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    document.getElementById('lightbox').classList.add('hidden');
    document.body.style.overflow = '';
  }

  function applyLightboxZoom() {
    const img = document.getElementById('lightbox-img');
    img.style.transform = `scale(${state.lbZoom})`;
    document.getElementById('lb-zoom-level').textContent = `${Math.round(state.lbZoom * 100)}%`;
  }

  function initLightbox() {
    document.getElementById('lb-close').addEventListener('click', closeLightbox);
    document.getElementById('lb-zoom-in').addEventListener('click', () => {
      state.lbZoom = Math.min(3, +(state.lbZoom + 0.25).toFixed(2));
      applyLightboxZoom();
    });
    document.getElementById('lb-zoom-out').addEventListener('click', () => {
      state.lbZoom = Math.max(0.5, +(state.lbZoom - 0.25).toFixed(2));
      applyLightboxZoom();
    });
    document.getElementById('lb-zoom-reset').addEventListener('click', () => {
      state.lbZoom = 1;
      applyLightboxZoom();
    });
    document.getElementById('lightbox-stage').addEventListener('click', (e) => {
      if (e.target.id === 'lightbox-stage') closeLightbox();
    });
    // Double-tap / double-click on lightbox image to toggle 2x zoom
    document.getElementById('lightbox-img').addEventListener('dblclick', () => {
      state.lbZoom = state.lbZoom > 1.1 ? 1 : 2;
      applyLightboxZoom();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !document.getElementById('lightbox').classList.contains('hidden')) {
        closeLightbox();
      }
    });
  }

  // ==================== INIT ====================
  function init() {
    initTheme();
    initLightbox();
    initAIModal();

    // Random exam
    document.getElementById('btn-random-exam').addEventListener('click', () => {
      const exams = getExams();
      if (exams.length === 0) return;
      const pick = exams[Math.floor(Math.random() * exams.length)];
      openExam(pick.id);
    });

    // Year filter chips
    document.querySelectorAll('#year-filters .chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#year-filters .chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        state.selectedYear = chip.getAttribute('data-year');
        renderCatalog();
      });
    });

    // Session filter select
    document.getElementById('session-filter').addEventListener('change', (e) => {
      state.selectedSession = e.target.value;
      renderCatalog();
    });

    // Reset all grades & saved progress (keeps AI key and theme intact)
    const btnResetGrades = document.getElementById('btn-reset-grades');
    if (btnResetGrades) {
      btnResetGrades.addEventListener('click', () => {
        if (!confirm('Sigur vrei să resetezi toate notele și progresul salvat pentru toate testele?\n(Cheia Gemini / ChatGPT și tema rămân salvate.)')) return;
        state.saved = {};
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
        renderCatalog();
      });
    }

    // Back to catalog
    document.getElementById('btn-back-catalog').addEventListener('click', showCatalog);

    // Subject tabs
    document.querySelectorAll('#subject-tabs .tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#subject-tabs .tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.activeTab = btn.getAttribute('data-tab');
        const exam = getExamById(state.activeExamId);
        if (exam) renderExamBody(exam);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Timer pause/resume
    document.getElementById('btn-timer-toggle').addEventListener('click', () => {
      state.timerPaused = !state.timerPaused;
      updateTimerDisplay();
    });

    // Submit & Reset
    document.getElementById('btn-submit-exam').addEventListener('click', submitExam);
    document.getElementById('btn-submit-exam-bottom').addEventListener('click', submitExam);
    document.getElementById('btn-reset-exam').addEventListener('click', () => {
      const exam = getExamById(state.activeExamId);
      if (exam) resetExam(exam);
    });

    renderCatalog();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
