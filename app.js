(function () {
  const STORAGE_KEY = "ai_lab_python_prep_v1";
  const TOTAL_TRACKABLE = 9; // 3 main practical questions + 6 practice challenges

  const PRACTICAL = window.PRACTICAL_QUESTIONS || [];
  const ORAL = window.ORAL_QUESTIONS || [];
  const SURVIVAL = window.ORAL_SURVIVAL_RULES || [];
  const QUIZ_BANK = window.ORAL_QUIZ_BANK || [];

  function loadPersisted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { completed: [], drafts: {} };
      const parsed = JSON.parse(raw);
      return {
        completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        drafts: parsed.drafts && typeof parsed.drafts === "object" ? parsed.drafts : {}
      };
    } catch (err) {
      return { completed: [], drafts: {} };
    }
  }

  const persisted = loadPersisted();

  const state = {
    view: "overview",
    activeQuestionId: PRACTICAL[0]?.id || "q1-grades",
    activeStage: "understand",
    activeSolutionIdx: 0,
    activeLineIdx: 0,
    activePracticeIdx: 0,
    revealedHints: {},
    revealedPracticeSolution: {},
    completed: new Set(persisted.completed),
    drafts: persisted.drafts,
    oralFilter: "all",
    oralSearch: "",
    expandedOral: new Set(),
    quiz: null
  };

  function savePersisted() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          completed: Array.from(state.completed),
          drafts: state.drafts
        })
      );
    } catch (err) {
      // Storage may be unavailable in private mode; fail safely without crashing UI.
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineCode(str) {
    const escaped = escapeHtml(str);
    return escaped.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  }

  function getActiveQuestion() {
    return PRACTICAL.find((q) => q.id === state.activeQuestionId) || PRACTICAL[0];
  }

  function updateProgressPill() {
    const el = document.getElementById("progress-text");
    if (el) {
      el.textContent = `${state.completed.size} / ${TOTAL_TRACKABLE} مكتمل`;
    }
  }

  function updateNavTabs() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      const isActive = btn.dataset.view === state.view;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
  }

  function setView(viewName, extra = {}) {
    state.view = viewName;
    if (extra.questionId) {
      state.activeQuestionId = extra.questionId;
      state.activeSolutionIdx = 0;
      state.activeLineIdx = 0;
      state.activePracticeIdx = 0;
    }
    if (extra.stage) {
      state.activeStage = extra.stage;
    }
    updateNavTabs();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --- RENDER: OVERVIEW ---
  function renderOverview() {
    return `
      <section class="hero-banner">
        <div>
          <span class="badge badge-blue">Python فقط · بدون JavaScript</span>
          <h2>جاهز تقفّل امتحان عملي الـ AI؟</h2>
          <p>
            هنا هتفهم كل سؤال عملي عايز إيه بالظبط، تجرّب تكتب الكود وتشغّله بنفسك هنا في المتصفح (بما فيه NumPy)،
            تشوف الحل مشروح سطر بسطر، وتحل تمارين بنفس الفكرة — وبعدها تذاكر الشفوي والأسئلة المقترحة وتختبر نفسك!
          </p>
          <div class="hero-actions">
            <button class="btn btn-primary" type="button" data-action="go-practical">ابدأ بالأسئلة العملية</button>
            <button class="btn btn-secondary" type="button" data-action="go-oral">ذاكر الأسئلة الشفوية</button>
            <button class="btn btn-success" type="button" data-action="go-quiz">جرّب محاكي الشفوي</button>
          </div>
        </div>

        <aside class="exam-blueprint" aria-label="توزيع درجات الامتحان">
          <h3>خريطة الامتحان (15 درجة)</h3>
          <ul class="blueprint-list">
            <li><span>الورقة — السؤال الأول</span><strong>5 درجات</strong></li>
            <li><span>الورقة — السؤال التاني (نفس الفكرة بطريقة تانية!)</span><strong>5 درجات</strong></li>
            <li><span>الشفوي — 3 أسئلة لكل طالب</span><strong>5 درجات</strong></li>
            <li><span>مسألة إضافية في الورقة</span><strong>NumPy</strong></li>
          </ul>
        </aside>
      </section>

      <div class="callout callout-amber">
        <h4>أهم تركاية في امتحان الورقة:</h4>
        <p style="margin:0;">
          السؤال التاني في الورقة كان <strong>نفس فكرة السؤال الأول بس بطريقة حل تانية</strong> (مثلاً تحل الأول بـ
          <code class="inline-code">for loop</code> والتاني بـ <code class="inline-code">list comprehension</code>).
          لو كتبت نفس الطريقة مرتين مش هتاخد درجة السؤال التاني!
        </p>
      </div>

      <h3 class="section-title" style="margin-top:26px;">الأسئلة العملية الـ 3 (اضغط على أي سؤال وابدأ)</h3>
      <p class="section-subtitle">كل سؤال فيه 4 مراحل: افهم المطلوب ← اكتب وجرّب الكود ← شرح الحل سطر بسطر ← تمرينين بنفس الفكرة.</p>

      <div class="overview-grid">
        ${PRACTICAL.map((q) => {
          const doneMain = state.completed.has(q.id);
          const donePractices = q.practices.filter((p) => state.completed.has(p.id)).length;
          return `
            <article class="overview-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span class="badge badge-blue">${escapeHtml(q.tag)}</span>
                  ${
                    doneMain
                      ? '<span class="badge badge-green">✓ تم حل السؤال</span>'
                      : `<span class="badge badge-slate">تمارين: ${donePractices}/${q.practices.length}</span>`
                  }
                </div>
                <h3>${escapeHtml(q.shortTitle)}</h3>
                <p>${escapeHtml(q.summary)}</p>
              </div>
              <button class="btn btn-primary" type="button" data-open-question="${q.id}">
                افتح السؤال والتمارين
              </button>
            </article>
          `;
        }).join("")}
      </div>

      <section class="card">
        <h3 class="section-title">قسم الشفوي (5 درجات)</h3>
        <p class="section-subtitle" style="margin-bottom:14px;">
          جهّزنا لك الـ <strong>17 سؤال شفوي</strong> اللي جم في المرجع بشرح مفصّل ومثال كود وصيغ بديلة،
          وكمان <strong>10 أسئلة مقترحة ومشابهة</strong> متوقع تيجي كسؤال تالت ورابع وخامس، ومعاهم محاكي امتحان شفوي تفاعلي!
        </p>
        <div class="hero-actions">
          <button class="btn btn-secondary" type="button" data-action="go-oral">تصفّح الـ 27 سؤال شفوي</button>
          <button class="btn btn-primary" type="button" data-action="go-quiz">ابدأ محاكي الشفوي (3 أسئلة)</button>
        </div>
      </section>
    `;
  }

  // --- RENDER: PRACTICAL WORKSPACE ---
  function renderPractical() {
    const q = getActiveQuestion();
    const stages = [
      { id: "understand", num: "1", label: "افهم السؤال" },
      { id: "try", num: "2", label: "اكتب وجرّب بنفسك" },
      { id: "solution", num: "3", label: "الشرح سطر بسطر" },
      { id: "practice", num: "4", label: `تمارين مشابهة (${q.practices.length})` }
    ];

    let stageHtml = "";
    if (state.activeStage === "understand") {
      stageHtml = renderStageUnderstand(q);
    } else if (state.activeStage === "try") {
      stageHtml = renderStageTry(q);
    } else if (state.activeStage === "solution") {
      stageHtml = renderStageSolution(q);
    } else {
      stageHtml = renderStagePractice(q);
    }

    return `
      <div class="practical-layout">
        <aside class="question-sidebar" aria-label="قائمة الأسئلة العملية">
          <div class="sidebar-heading">الأسئلة العملية (Python)</div>
          ${PRACTICAL.map((item) => {
            const isActive = item.id === q.id;
            const mainDone = state.completed.has(item.id);
            const pracDone = item.practices.filter((p) => state.completed.has(p.id)).length;
            return `
              <button
                type="button"
                class="q-nav-btn ${isActive ? "active" : ""}"
                data-select-question="${item.id}"
              >
                <span class="q-nav-title">${escapeHtml(item.shortTitle)}</span>
                <span class="q-nav-meta">
                  <span>${escapeHtml(item.tag)}</span>
                  <span>${mainDone ? "✓" : ""} ${pracDone}/${item.practices.length}</span>
                </span>
              </button>
            `;
          }).join("")}
        </aside>

        <section>
          <div class="stage-bar" role="tablist" aria-label="مراحل دراسة السؤال">
            ${stages
              .map(
                (st) => `
              <button
                type="button"
                role="tab"
                aria-selected="${state.activeStage === st.id}"
                class="stage-btn ${state.activeStage === st.id ? "active" : ""}"
                data-select-stage="${st.id}"
              >
                <span class="stage-num">${st.num}</span>
                <span class="stage-label">${st.label}</span>
              </button>
            `
              )
              .join("")}
          </div>

          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
              <span class="badge badge-blue">${escapeHtml(q.number)}</span>
              ${
                state.completed.has(q.id)
                  ? '<span class="badge badge-green">✓ السؤال الأساسي محلول</span>'
                  : ""
              }
            </div>
            <h2 class="section-title">${escapeHtml(q.shortTitle)}</h2>
            ${stageHtml}
          </div>
        </section>
      </div>
    `;
  }

  function renderStageUnderstand(q) {
    return `
      <p class="section-subtitle">${formatInlineCode(q.summary)}</p>

      <h3 style="margin:18px 0 8px;font-family:var(--font-display);font-size:1.1rem;">المطلوب منك بالظبط:</h3>
      <ul class="req-list">
        ${q.requirements
          .map(
            (req, idx) => `
          <li>
            <span class="req-index">${idx + 1}</span>
            <span>${formatInlineCode(req)}</span>
          </li>
        `
          )
          .join("")}
      </ul>

      <div class="io-grid">
        <div class="io-box">
          <div class="io-box-label">المعطيات (Input)</div>
          <pre>${escapeHtml(q.sampleInput)}</pre>
        </div>
        <div class="io-box">
          <div class="io-box-label">الناتج المتوقع (Expected Output)</div>
          <pre>${escapeHtml(q.sampleOutput)}</pre>
        </div>
      </div>

      <div class="callout callout-amber">
        <h4>خد بالك من الفخاخ دي في الامتحان:</h4>
        <ul>
          ${q.traps.map((t) => `<li>${formatInlineCode(t)}</li>`).join("")}
        </ul>
      </div>

      <div style="display:flex;justify-content:flex-end;margin-top:20px;">
        <button class="btn btn-primary" type="button" data-select-stage="try">
          الخطوة الجاية: ازاي تفكّر وتكتب الكود ←
        </button>
      </div>
    `;
  }

  function renderStageTry(q) {
    const draft = state.drafts[q.id] !== undefined ? state.drafts[q.id] : q.starterCode;
    const shownHints = state.revealedHints[q.id] || 0;

    return `
      <p class="section-subtitle">اقرأ خطوات التفكير دي الأول، وبعدين حاول تكتب الكود بنفسك وجرّبه هنا قبل ما تبص على الحل!</p>

      <div class="callout callout-blue">
        <h4>خطة التفكير قبل ما تكتب سطر كود:</h4>
        <ul>
          ${q.thinkingSteps.map((s) => `<li>${formatInlineCode(s)}</li>`).join("")}
        </ul>
      </div>

      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:14px 0;">
        <button
          class="btn btn-ghost"
          type="button"
          data-reveal-hint="${q.id}"
          ${shownHints >= q.hints.length ? "disabled" : ""}
        >
          ${shownHints >= q.hints.length ? "تم عرض كل التلميحات" : `أظهر تلميح (${shownHints}/${q.hints.length})`}
        </button>
        <button class="btn btn-secondary" type="button" data-reset-code="${q.id}">
          رجّع الكود الافتراضي
        </button>
      </div>

      ${
        shownHints > 0
          ? `<div class="hints-stack">
              ${q.hints
                .slice(0, shownHints)
                .map((h) => `<div class="hint-item">${formatInlineCode(h)}</div>`)
                .join("")}
            </div>`
          : ""
      }

      ${renderEditorBlock({
        editorId: q.id,
        filename: `${q.id}.py`,
        code: draft,
        needsNumpy: q.needsNumpy,
        hasCheck: Boolean(q.checkCode)
      })}

      <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:20px;">
        <button class="btn btn-secondary" type="button" data-select-stage="understand">→ رجوع لفهم السؤال</button>
        <button class="btn btn-primary" type="button" data-select-stage="solution">شوف الحل المشروح سطر بسطر ←</button>
      </div>
    `;
  }

  function renderStageSolution(q) {
    const sol = q.solutions[state.activeSolutionIdx] || q.solutions[0];
    const lineIdx = Math.min(state.activeLineIdx, sol.lines.length - 1);
    const activeLine = sol.lines[lineIdx];

    return `
      <p class="section-subtitle">اضغط على أي سطر في الكود (أو استخدم أزرار السابق / التالي) عشان تفهم لازمته إيه وإيه اللي بيحصل في الذاكرة.</p>

      ${
        q.solutions.length > 1
          ? `
        <div class="method-switcher" role="tablist" aria-label="طرق الحل">
          ${q.solutions
            .map(
              (s, idx) => `
            <button
              type="button"
              class="btn ${idx === state.activeSolutionIdx ? "btn-primary" : "btn-secondary"}"
              data-select-solution="${idx}"
            >
              ${escapeHtml(s.title)}
            </button>
          `
            )
            .join("")}
        </div>
      `
          : ""
      }

      <div class="walkthrough-grid">
        <div class="code-lines-box">
          <div class="code-lines-header">
            <span>${escapeHtml(sol.title)} · ${escapeHtml(sol.badge)}</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button
                class="btn btn-primary"
                style="min-height:34px;padding:4px 12px;font-size:0.8rem;"
                type="button"
                data-run-solution="${q.id}"
              >
                ▶ شغّل الكود هنا
              </button>
              <button
                class="btn btn-ghost"
                style="min-height:34px;padding:4px 10px;font-size:0.8rem;color:#38bdf8;border-color:#334155;"
                type="button"
                data-copy-to-editor="${q.id}"
              >
                عدّل في المحرر
              </button>
            </div>
          </div>
          <div class="code-lines-list" role="listbox" aria-label="أسطر الكود">
            ${sol.lines
              .map(
                (line, idx) => `
              <button
                type="button"
                class="code-line-btn ${idx === lineIdx ? "active" : ""}"
                data-select-line="${idx}"
              >
                <span class="line-num">${idx + 1}</span>
                <span>${escapeHtml(line.code)}</span>
              </button>
            `
              )
              .join("")}
          </div>
          <div class="console-box">
            <div class="console-header">
              <span>الناتج الحقيقي بعد التشغيل (Output)</span>
              <span id="sol-run-status-${q.id}">ناتج محفوظ · اضغط "شغّل الكود هنا" للتشغيل الحي</span>
            </div>
            <pre class="console-output" id="sol-console-${q.id}">${escapeHtml(sol.expectedOutput)}</pre>
          </div>
        </div>

        <aside class="line-explainer-panel" aria-live="polite">
          <div class="line-explainer-controls">
            <span class="badge badge-blue">سطر ${lineIdx + 1} من ${sol.lines.length}</span>
            <div style="display:flex;gap:6px;">
              <button
                type="button"
                class="btn btn-secondary"
                style="min-height:36px;padding:4px 12px;"
                data-step-line="prev"
                ${lineIdx === 0 ? "disabled" : ""}
              >السابق</button>
              <button
                type="button"
                class="btn btn-primary"
                style="min-height:36px;padding:4px 12px;"
                data-step-line="next"
                ${lineIdx >= sol.lines.length - 1 ? "disabled" : ""}
              >التالي</button>
            </div>
          </div>

          <div class="line-code-preview">${escapeHtml(activeLine.code)}</div>
          <h4 class="line-explain-title">${escapeHtml(activeLine.title)}</h4>
          <p class="line-explain-body">${formatInlineCode(activeLine.explain)}</p>
          <div class="line-state-pill">
            <strong>اللي بيحصل هنا:</strong> ${formatInlineCode(activeLine.state)}
          </div>

          <div class="all-lines-guide">
            <h5 class="all-lines-guide-title">شرح كل السطور بالترتيب (اضغط على أي سطر):</h5>
            <div class="all-lines-list">
              ${sol.lines
                .map(
                  (line, idx) => `
                <button
                  type="button"
                  class="all-line-item ${idx === lineIdx ? "active" : ""}"
                  data-select-line="${idx}"
                >
                  <span class="all-line-item-head">
                    <span class="badge badge-slate">${idx + 1}</span>
                    <span>${escapeHtml(line.title)}</span>
                  </span>
                  <span class="all-line-item-desc">${formatInlineCode(line.explain)}</span>
                </button>
              `
                )
                .join("")}
            </div>
          </div>
        </aside>
      </div>

      <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:20px;">
        <button class="btn btn-secondary" type="button" data-select-stage="try">→ رجوع للمحرر</button>
        <button class="btn btn-success" type="button" data-select-stage="practice">
          يلا نطبّق على تمارين بنفس الفكرة ←
        </button>
      </div>
    `;
  }

  function renderStagePractice(q) {
    const p = q.practices[state.activePracticeIdx] || q.practices[0];
    const draft = state.drafts[p.id] !== undefined ? state.drafts[p.id] : p.starterCode;
    const shownHints = state.revealedHints[p.id] || 0;
    const showSol = Boolean(state.revealedPracticeSolution[p.id]);

    return `
      <p class="section-subtitle">دلوقتي دورك! دول تمرينين بنفس فكرة السؤال بالظبط عشان تثبّت طريقة الحل بإيدك.</p>

      <div class="practice-tabs" role="tablist" aria-label="اختر التمرين">
        ${q.practices
          .map((item, idx) => {
            const done = state.completed.has(item.id);
            return `
            <button
              type="button"
              class="btn ${idx === state.activePracticeIdx ? "btn-primary" : "btn-secondary"}"
              data-select-practice="${idx}"
            >
              ${done ? "✓ " : ""}${escapeHtml(item.title)}
            </button>
          `;
          })
          .join("")}
      </div>

      <div class="callout callout-blue">
        <h4>${escapeHtml(p.title)}</h4>
        <p style="margin:0;">${formatInlineCode(p.description)}</p>
      </div>

      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:14px 0;">
        <button
          class="btn btn-ghost"
          type="button"
          data-reveal-hint="${p.id}"
          ${shownHints >= p.hints.length ? "disabled" : ""}
        >
          ${shownHints >= p.hints.length ? "تم عرض كل التلميحات" : `أظهر تلميح (${shownHints}/${p.hints.length})`}
        </button>
        <button class="btn btn-secondary" type="button" data-reset-practice="${p.id}">
          رجّع الكود الافتراضي
        </button>
        <button class="btn btn-secondary" type="button" data-toggle-practice-sol="${p.id}">
          ${showSol ? "إخفاء الحل النموذجي" : "عرض الحل النموذجي"}
        </button>
      </div>

      ${
        shownHints > 0
          ? `<div class="hints-stack">
              ${p.hints
                .slice(0, shownHints)
                .map((h) => `<div class="hint-item">${formatInlineCode(h)}</div>`)
                .join("")}
            </div>`
          : ""
      }

      ${
        showSol
          ? `
        <div class="practice-split">
          <div>
            ${renderEditorBlock({
              editorId: p.id,
              filename: `${p.id}.py`,
              code: draft,
              needsNumpy: q.needsNumpy,
              hasCheck: Boolean(p.checkCode)
            })}
          </div>
          <div class="io-box" style="margin-top:16px;">
            <div class="io-box-label">الحل النموذجي (Python)</div>
            <pre>${escapeHtml(p.solutionCode)}</pre>
          </div>
        </div>
      `
          : renderEditorBlock({
              editorId: p.id,
              filename: `${p.id}.py`,
              code: draft,
              needsNumpy: q.needsNumpy,
              hasCheck: Boolean(p.checkCode)
            })
      }
    `;
  }

  function renderEditorBlock({ editorId, filename, code, needsNumpy, hasCheck }) {
    return `
      <div class="editor-shell" data-editor-shell="${editorId}">
        <div class="editor-toolbar">
          <span class="editor-title">${escapeHtml(filename)} · Python 3${needsNumpy ? " + NumPy" : ""}</span>
          <div class="editor-actions">
            <button
              type="button"
              class="btn btn-primary"
              style="min-height:38px;padding:6px 14px;"
              data-run-code="${editorId}"
            >
              ▶ تشغيل الكود
            </button>
            ${
              hasCheck
                ? `
              <button
                type="button"
                class="btn btn-success"
                style="min-height:38px;padding:6px 14px;"
                data-check-code="${editorId}"
              >
                ✓ تحقق من حلي
              </button>
            `
                : ""
            }
          </div>
        </div>
        <textarea
          class="code-textarea"
          id="editor-${editorId}"
          data-editor-id="${editorId}"
          aria-label="محرر كود Python"
          spellcheck="false"
        >${escapeHtml(code)}</textarea>
        <div class="console-box">
          <div class="console-header">
            <span>المخرجات (Console Output)</span>
            <span id="run-status-${editorId}">جاهز</span>
          </div>
          <pre class="console-output" id="console-${editorId}">اضغط "تشغيل الكود" عشان تشوف الناتج هنا...</pre>
        </div>
      </div>
      <div id="check-box-${editorId}" aria-live="polite"></div>
    `;
  }

  // --- RENDER: ORAL QUESTIONS ---
  function renderOral() {
    const filters = [
      { id: "all", label: `الكل (${ORAL.length})` },
      { id: "original", label: `أسئلة المرجع (${ORAL.filter((o) => !o.isPredicted).length})` },
      { id: "predicted", label: `أسئلة مقترحة 3 و 4 و 5 (${ORAL.filter((o) => o.isPredicted).length})` },
      { id: "أساسيات", label: "أساسيات" },
      { id: "أنواع بيانات", label: "أنواع بيانات" },
      { id: "حلقات ودوال", label: "حلقات ودوال" },
      { id: "مكتبات AI", label: "مكتبات AI" }
    ];

    const query = state.oralSearch.trim().toLowerCase();
    const filtered = ORAL.filter((item) => {
      if (state.oralFilter === "original" && item.isPredicted) return false;
      if (state.oralFilter === "predicted" && !item.isPredicted) return false;
      if (
        !["all", "original", "predicted"].includes(state.oralFilter) &&
        item.category !== state.oralFilter
      ) {
        return false;
      }
      if (!query) return true;
      const haystack = `${item.question} ${item.shortAnswer} ${item.deepExplain} ${item.category}`.toLowerCase();
      return haystack.includes(query);
    });

    return `
      <section class="card" style="margin-bottom:20px;">
        <h2 class="section-title">الأسئلة الشفوية بالتفصيل + أسئلة مقترحة متوقعة</h2>
        <p class="section-subtitle" style="margin-bottom:14px;">
          كل سؤال متفصّل فيه: <strong>الإجابة السريعة للشفوي</strong>، <strong>الفهم العميق</strong>، <strong>مثال كود Python</strong>، و<strong>صيغ تانية ممكن الدكتور يسأل بيها</strong>.
          والبطاقات اللي عليها خط أصفر هي <strong>أسئلة مقترحة</strong> مبنية على نفس ستايل الامتحان عشان متتفاجئش بالسؤال التالت والرابع!
        </p>

        <div class="oral-toolbar">
          <div class="oral-filters" role="group" aria-label="تصفية الأسئلة الشفوية">
            ${filters
              .map(
                (f) => `
              <button
                type="button"
                class="filter-chip ${state.oralFilter === f.id ? "active" : ""}"
                data-oral-filter="${f.id}"
              >
                ${escapeHtml(f.label)}
              </button>
            `
              )
              .join("")}
          </div>
          <input
            type="search"
            class="search-input"
            id="oral-search-input"
            placeholder="ابحث في الأسئلة (مثلاً: tuple, return, NumPy)..."
            value="${escapeHtml(state.oralSearch)}"
            aria-label="ابحث في الأسئلة الشفوية"
          />
        </div>

        ${
          filtered.length === 0
            ? `<div class="callout callout-amber">مفيش أسئلة مطابقة لبحثك. جرّب كلمة تانية أو اضغط على "الكل".</div>`
            : `
          <div class="oral-grid">
            ${filtered
              .map((item) => {
                const isOpen = state.expandedOral.has(item.id);
                return `
                <article class="oral-card ${item.isPredicted ? "is-predicted" : ""}">
                  <div class="oral-card-top">
                    <h3 class="oral-q-title">${formatInlineCode(item.question)}</h3>
                    <span class="badge ${item.isPredicted ? "badge-amber" : "badge-slate"}">
                      ${item.isPredicted ? "مقترح ★" : escapeHtml(item.category)}
                    </span>
                  </div>

                  <div class="oral-short-answer">
                    <strong>قول في الشفوي:</strong> ${formatInlineCode(item.shortAnswer)}
                  </div>

                  <button
                    type="button"
                    class="btn btn-secondary"
                    style="min-height:40px;"
                    data-toggle-oral="${item.id}"
                    aria-expanded="${isOpen}"
                  >
                    ${isOpen ? "إخفاء الشرح والمثال ▲" : "افهمها بالتفصيل + مثال كود + صيغ بديلة ▼"}
                  </button>

                  ${
                    isOpen
                      ? `
                    <div class="oral-details">
                      <div>
                        <strong>الفهم العميق:</strong>
                        <p style="margin:4px 0 0;color:var(--ink-secondary);font-size:0.93rem;">
                          ${formatInlineCode(item.deepExplain)}
                        </p>
                      </div>
                      <div>
                        <strong>مثال Python:</strong>
                        <pre class="oral-code">${escapeHtml(item.codeExample)}</pre>
                      </div>
                      ${
                        item.altPhrasings && item.altPhrasings.length
                          ? `
                        <div>
                          <strong>ممكن السؤال ييجي بصيغ تانية زي:</strong>
                          <ul class="alt-phrasings">
                            ${item.altPhrasings.map((p) => `<li>${formatInlineCode(p)}</li>`).join("")}
                          </ul>
                        </div>
                      `
                          : ""
                      }
                    </div>
                  `
                      : ""
                  }
                </article>
              `;
              })
              .join("")}
          </div>
        `
        }
      </section>

      <section class="card">
        <h3 class="section-title">دليل النجاة: لو السؤال جه ومش عارفه؟</h3>
        <div class="overview-grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));margin-bottom:0;">
          ${SURVIVAL.map(
            (r) => `
            <div class="callout callout-blue" style="margin:0;">
              <h4>${escapeHtml(r.num)}. ${escapeHtml(r.title)}</h4>
              <p style="margin:0;font-size:0.9rem;">${escapeHtml(r.body)}</p>
            </div>
          `
          ).join("")}
        </div>
      </section>
    `;
  }

  // --- RENDER: ORAL SIMULATOR / QUIZ ---
  function startQuiz(mode) {
    let pool = [];
    if (mode === "predicted") {
      pool = QUIZ_BANK.filter((q) => q.source === "predicted");
    } else if (mode === "original") {
      pool = QUIZ_BANK.filter((q) => q.source === "original");
    } else {
      pool = [...QUIZ_BANK];
    }

    // Fisher-Yates shuffle
    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const questions = mode === "exam3" ? shuffled.slice(0, 3) : shuffled;
    state.quiz = {
      mode,
      questions,
      index: 0,
      selected: null,
      score: 0,
      finished: false
    };
    render();
  }

  function renderQuiz() {
    if (!state.quiz) {
      return `
        <section class="card">
          <h2 class="section-title">محاكي الامتحان الشفوي</h2>
          <p class="section-subtitle">اختار نوع الاختبار واختبر نفسك في الأسئلة الأصلية والأسئلة المقترحة!</p>

          <div class="quiz-mode-grid">
            <article class="overview-card">
              <div>
                <span class="badge badge-green">زي الامتحان الحقيقي</span>
                <h3>محاكي الـ 3 أسئلة</h3>
                <p>3 أسئلة عشوائية (من الأصلي + المقترح) زي ما بيحصل في الشفوي بالظبط.</p>
              </div>
              <button class="btn btn-primary" type="button" data-start-quiz="exam3">ابدأ الـ 3 أسئلة</button>
            </article>

            <article class="overview-card">
              <div>
                <span class="badge badge-amber">مقترح 3 و 4 و 5</span>
                <h3>اختبار الأسئلة المقترحة</h3>
                <p>اختبر نفسك في الـ 8 أسئلة المقترحة اللي على نفس ستايل الامتحان.</p>
              </div>
              <button class="btn btn-primary" type="button" data-start-quiz="predicted">ابدأ اختبار المقترح</button>
            </article>

            <article class="overview-card">
              <div>
                <span class="badge badge-blue">مراجعة شاملة</span>
                <h3>كل الأسئلة (${QUIZ_BANK.length} سؤال)</h3>
                <p>مرّ على كل أسئلة المرجع والأسئلة المقترحة مع شرح فوري بعد كل إجابة.</p>
              </div>
              <button class="btn btn-secondary" type="button" data-start-quiz="all">ابدأ الاختبار الشامل</button>
            </article>
          </div>
        </section>
      `;
    }

    const qz = state.quiz;
    if (qz.finished) {
      const total = qz.questions.length;
      const pct = Math.round((qz.score / total) * 100);
      const feedback =
        pct >= 85
          ? "عاش يا بطل! إنت جاهز تقفّل الشفوي بإذن الله."
          : pct >= 60
          ? "كويس جداً! راجع الأسئلة اللي غلطت فيها وجرّب جولة تانية."
          : "محتاج تراجع قسم الشفوي شوية كمان وبعدين ترجع تجرّب تاني.";

      return `
        <section class="card quiz-card">
          <span class="badge ${pct >= 70 ? "badge-green" : "badge-amber"}">النتيجة النهائية</span>
          <h2 class="section-title" style="margin-top:10px;">جبت ${qz.score} من ${total} (${pct}%)</h2>
          <p class="section-subtitle">${feedback}</p>
          <div class="hero-actions">
            <button class="btn btn-primary" type="button" data-start-quiz="${qz.mode}">جولة جديدة</button>
            <button class="btn btn-secondary" type="button" data-exit-quiz="true">اختر وضع تاني</button>
            <button class="btn btn-ghost" type="button" data-action="go-oral">راجع الشفوي</button>
          </div>
        </section>
      `;
    }

    const current = qz.questions[qz.index];
    const answered = qz.selected !== null;

    return `
      <section class="card quiz-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
          <span class="badge badge-blue">سؤال ${qz.index + 1} من ${qz.questions.length}</span>
          <span class="badge badge-slate">النقاط: ${qz.score}</span>
        </div>

        <h3 class="section-title" style="font-size:1.22rem;">${formatInlineCode(current.question)}</h3>

        <div class="quiz-options">
          ${current.options
            .map((opt, idx) => {
              let cls = "";
              if (answered) {
                if (idx === current.correctIndex) cls = "correct";
                else if (idx === qz.selected) cls = "wrong";
              }
              return `
              <button
                type="button"
                class="quiz-option-btn ${cls}"
                data-quiz-option="${idx}"
                ${answered ? "disabled" : ""}
              >
                ${formatInlineCode(opt)}
              </button>
            `;
            })
            .join("")}
        </div>

        ${
          answered
            ? `
          <div class="callout ${qz.selected === current.correctIndex ? "callout-green" : "callout-red"}">
            <h4>${qz.selected === current.correctIndex ? "✓ إجابة صحيحة!" : "✗ مش مظبوطة — افهم الصح:"}</h4>
            <p style="margin:0;">${formatInlineCode(current.explanation)}</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;">
            <button class="btn btn-secondary" type="button" data-exit-quiz="true">إنهاء</button>
            <button class="btn btn-primary" type="button" data-quiz-next="true">
              ${qz.index + 1 < qz.questions.length ? "السؤال اللي بعده ←" : "عرض النتيجة ←"}
            </button>
          </div>
        `
            : `
          <div style="display:flex;justify-content:flex-start;margin-top:12px;">
            <button class="btn btn-secondary" type="button" data-exit-quiz="true">رجوع لاختيار الوضع</button>
          </div>
        `
        }
      </section>
    `;
  }

  // --- RUN / CHECK PYTHON HANDLER ---
  function findExerciseMeta(editorId) {
    for (const q of PRACTICAL) {
      if (q.id === editorId) {
        return { item: q, needsNumpy: q.needsNumpy, checkCode: q.checkCode };
      }
      for (const p of q.practices) {
        if (p.id === editorId) {
          return { item: p, needsNumpy: q.needsNumpy, checkCode: p.checkCode };
        }
      }
    }
    return null;
  }

  async function handleRun(editorId, withCheck) {
    const meta = findExerciseMeta(editorId);
    const textarea = document.getElementById(`editor-${editorId}`);
    const consoleEl = document.getElementById(`console-${editorId}`);
    const statusEl = document.getElementById(`run-status-${editorId}`);
    const checkBox = document.getElementById(`check-box-${editorId}`);
    const shell = document.querySelector(`[data-editor-shell="${editorId}"]`);

    if (!meta || !textarea || !consoleEl || !statusEl) return;

    const buttons = shell ? Array.from(shell.querySelectorAll("button")) : [];
    buttons.forEach((b) => (b.disabled = true));
    statusEl.textContent = "جاري التشغيل...";
    consoleEl.classList.remove("is-error");
    consoleEl.textContent = "جاري تنفيذ كود Python...";
    if (checkBox) checkBox.innerHTML = "";

    const code = textarea.value;
    state.drafts[editorId] = code;
    savePersisted();

    const result = await window.PyodideRunner.runPython(code, {
      needsNumpy: meta.needsNumpy,
      checkCode: withCheck ? meta.checkCode : null
    });

    buttons.forEach((b) => (b.disabled = false));

    if (!result.ok) {
      statusEl.textContent = "خطأ في الكود";
      consoleEl.classList.add("is-error");
      consoleEl.textContent = result.error || "حصل خطأ غير متوقع.";
      if (withCheck && checkBox) {
        checkBox.innerHTML = `<div class="test-result-box callout-red">✗ الكود فيه خطأ قبل التحقق. صلّح الخطأ اللي في الكونسول وجرّب تاني.</div>`;
      }
      return;
    }

    statusEl.textContent = "تم التشغيل بنجاح";
    consoleEl.classList.remove("is-error");
    consoleEl.textContent = result.stdout.trim()
      ? result.stdout
      : "(الكود اشتغل بدون أخطاء، ومطبعش حاجة على الشاشة)";

    if (withCheck && checkBox) {
      if (result.checkPassed) {
        state.completed.add(editorId);
        savePersisted();
        updateProgressPill();
        checkBox.innerHTML = `<div class="test-result-box callout-green">✓ ${escapeHtml(result.checkMessage)}</div>`;
      } else {
        checkBox.innerHTML = `<div class="test-result-box callout-amber">⚠ ${escapeHtml(result.checkMessage)}</div>`;
      }
    }
  }

  async function handleRunSolution(questionId, buttonEl) {
    const q = PRACTICAL.find((item) => item.id === questionId);
    if (!q) return;
    const sol = q.solutions[state.activeSolutionIdx] || q.solutions[0];
    const consoleEl = document.getElementById(`sol-console-${q.id}`);
    const statusEl = document.getElementById(`sol-run-status-${q.id}`);
    if (!consoleEl || !statusEl) return;

    if (buttonEl) buttonEl.disabled = true;
    statusEl.textContent = "جاري تشغيل كود الحل...";
    consoleEl.classList.remove("is-error");
    consoleEl.textContent = "جاري التنفيذ عبر Python...";

    const code = sol.lines.map((l) => l.code).join("\n");
    const result = await window.PyodideRunner.runPython(code, {
      needsNumpy: q.needsNumpy,
      checkCode: null
    });

    if (buttonEl) buttonEl.disabled = false;

    if (!result.ok) {
      statusEl.textContent = "خطأ في التشغيل";
      consoleEl.classList.add("is-error");
      consoleEl.textContent = result.error || "حصل خطأ غير متوقع.";
      return;
    }

    statusEl.textContent = "تم التشغيل الحي بنجاح ✓";
    consoleEl.classList.remove("is-error");
    consoleEl.textContent = result.stdout.trim() || "(تم التنفيذ بدون مخرجات)";
  }

  // --- MAIN RENDER ---
  function render() {
    const main = document.getElementById("main-content");
    if (!main) return;

    if (state.view === "overview") {
      main.innerHTML = renderOverview();
    } else if (state.view === "practical") {
      main.innerHTML = renderPractical();
    } else if (state.view === "oral") {
      main.innerHTML = renderOral();
    } else if (state.view === "quiz") {
      main.innerHTML = renderQuiz();
    }

    updateProgressPill();
  }

  // --- EVENT DELEGATION ---
  document.addEventListener("click", (e) => {
    const target = e.target.closest("button");
    if (!target) return;

    if (target.dataset.view) {
      setView(target.dataset.view);
      return;
    }

    if (target.dataset.action === "go-practical") {
      setView("practical");
      return;
    }
    if (target.dataset.action === "go-oral") {
      setView("oral");
      return;
    }
    if (target.dataset.action === "go-quiz") {
      setView("quiz");
      return;
    }

    if (target.dataset.openQuestion) {
      setView("practical", { questionId: target.dataset.openQuestion, stage: "understand" });
      return;
    }

    if (target.dataset.selectQuestion) {
      state.activeQuestionId = target.dataset.selectQuestion;
      state.activeStage = "understand";
      state.activeSolutionIdx = 0;
      state.activeLineIdx = 0;
      state.activePracticeIdx = 0;
      render();
      return;
    }

    if (target.dataset.selectStage) {
      state.activeStage = target.dataset.selectStage;
      state.activeLineIdx = 0;
      render();
      return;
    }

    if (target.dataset.selectSolution !== undefined) {
      state.activeSolutionIdx = Number(target.dataset.selectSolution);
      state.activeLineIdx = 0;
      render();
      return;
    }

    if (target.dataset.selectLine !== undefined) {
      state.activeLineIdx = Number(target.dataset.selectLine);
      render();
      return;
    }

    if (target.dataset.stepLine) {
      const q = getActiveQuestion();
      const sol = q.solutions[state.activeSolutionIdx] || q.solutions[0];
      if (target.dataset.stepLine === "next" && state.activeLineIdx < sol.lines.length - 1) {
        state.activeLineIdx += 1;
        render();
      } else if (target.dataset.stepLine === "prev" && state.activeLineIdx > 0) {
        state.activeLineIdx -= 1;
        render();
      }
      return;
    }

    if (target.dataset.runSolution) {
      handleRunSolution(target.dataset.runSolution, target);
      return;
    }

    if (target.dataset.copyToEditor) {
      const q = getActiveQuestion();
      const sol = q.solutions[state.activeSolutionIdx] || q.solutions[0];
      state.drafts[q.id] = sol.lines.map((l) => l.code).join("\n");
      savePersisted();
      state.activeStage = "try";
      render();
      return;
    }

    if (target.dataset.selectPractice !== undefined) {
      state.activePracticeIdx = Number(target.dataset.selectPractice);
      render();
      return;
    }

    if (target.dataset.revealHint) {
      const id = target.dataset.revealHint;
      state.revealedHints[id] = (state.revealedHints[id] || 0) + 1;
      render();
      return;
    }

    if (target.dataset.resetCode) {
      const q = getActiveQuestion();
      state.drafts[q.id] = q.starterCode;
      savePersisted();
      render();
      return;
    }

    if (target.dataset.resetPractice) {
      const id = target.dataset.resetPractice;
      const meta = findExerciseMeta(id);
      if (meta) {
        state.drafts[id] = meta.item.starterCode;
        savePersisted();
        render();
      }
      return;
    }

    if (target.dataset.togglePracticeSol) {
      const id = target.dataset.togglePracticeSol;
      state.revealedPracticeSolution[id] = !state.revealedPracticeSolution[id];
      render();
      return;
    }

    if (target.dataset.runCode) {
      handleRun(target.dataset.runCode, false);
      return;
    }

    if (target.dataset.checkCode) {
      handleRun(target.dataset.checkCode, true);
      return;
    }

    if (target.dataset.oralFilter) {
      state.oralFilter = target.dataset.oralFilter;
      render();
      return;
    }

    if (target.dataset.toggleOral) {
      const id = target.dataset.toggleOral;
      if (state.expandedOral.has(id)) {
        state.expandedOral.delete(id);
      } else {
        state.expandedOral.add(id);
      }
      render();
      return;
    }

    if (target.dataset.startQuiz) {
      startQuiz(target.dataset.startQuiz);
      return;
    }

    if (target.dataset.exitQuiz) {
      state.quiz = null;
      render();
      return;
    }

    if (target.dataset.quizOption !== undefined && state.quiz && state.quiz.selected === null) {
      const idx = Number(target.dataset.quizOption);
      const current = state.quiz.questions[state.quiz.index];
      state.quiz.selected = idx;
      if (idx === current.correctIndex) {
        state.quiz.score += 1;
      }
      render();
      return;
    }

    if (target.dataset.quizNext && state.quiz) {
      if (state.quiz.index + 1 < state.quiz.questions.length) {
        state.quiz.index += 1;
        state.quiz.selected = null;
      } else {
        state.quiz.finished = true;
      }
      render();
      return;
    }

    if (target.id === "reset-progress-btn") {
      if (window.confirm("عايز تمسح التقدّم والمسودات المحفوظة وتبدأ من الأول؟")) {
        state.completed.clear();
        state.drafts = {};
        savePersisted();
        render();
      }
    }
  });

  // Save code drafts on input & handle live search in Oral tab
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (el.matches("textarea[data-editor-id]")) {
      state.drafts[el.dataset.editorId] = el.value;
      savePersisted();
      return;
    }
    if (el.id === "oral-search-input") {
      const cursorPos = el.selectionStart;
      state.oralSearch = el.value;
      render();
      const freshInput = document.getElementById("oral-search-input");
      if (freshInput) {
        freshInput.focus();
        freshInput.setSelectionRange(cursorPos, cursorPos);
      }
    }
  });

  // Support Tab indentation inside Python code editors
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab" && !e.shiftKey && e.target.matches("textarea[data-editor-id]")) {
      e.preventDefault();
      const ta = e.target;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      ta.value = ta.value.substring(0, start) + "    " + ta.value.substring(end);
      ta.selectionStart = ta.selectionEnd = start + 4;
      state.drafts[ta.dataset.editorId] = ta.value;
      savePersisted();
    }
  });

  // Initial render
  updateNavTabs();
  render();
})();
