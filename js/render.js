export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderMath(el) {
  if (!el) return;
  if (typeof window.renderMathInElement === 'function') {
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '\\(', right: '\\)', display: false }
      ],
      throwOnError: false
    });
  }
}

function renderBlock(block) {
  if (!block) return '';
  switch (block.type) {
    case 'p':
      return `<p>${block.html}</p>`;

    case 'list': {
      const tag = block.ordered ? 'ol' : 'ul';
      return `<${tag}>${block.items.map((item) => `<li>${item}</li>`).join('')}</${tag}>`;
    }

    case 'keybox':
      return `
        <div class="keybox">
          <div class="keybox-title"><span class="callout-pill key-pill">📌 TRỌNG TÂM</span><span>${escapeHtml(block.title)}</span></div>
          <div class="keybox-body">${block.body}</div>
          ${block.formula ? `<div class="keybox-formula">${block.formula}</div>` : ''}
        </div>
      `;

    case 'warnbox':
      return `
        <div class="warnbox">
          <div class="warnbox-title"><span class="callout-pill warn-pill">⚠️ LƯU Ý QUAN TRỌNG</span><span>${escapeHtml(block.title)}</span></div>
          <div class="warnbox-body">${block.body}</div>
        </div>
      `;

    case 'table':
      return `
        <div class="table-wrap">
          ${block.caption ? `<div class="table-caption">${escapeHtml(block.caption)}</div>` : ''}
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>${block.headers.map((h) => `<th>${h}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${block.rows
                  .map(
                    (row) =>
                      `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;

    case 'code': {
      const codeId = 'code-' + Math.random().toString(36).slice(2, 9);
      return `
        <div class="code-card">
          <div class="code-header">
            <span>${escapeHtml(block.filename || block.lang || 'code')}</span>
            <button class="copy-btn" data-copy-target="${codeId}">Sao chép</button>
          </div>
          <pre id="${codeId}"><code>${escapeHtml(block.code)}</code></pre>
        </div>
      `;
    }

    case 'workflow':
      return `
        <div class="workflow-card">
          <h3>🧭 ${escapeHtml(block.title)}</h3>
          <div class="workflow-steps">
            ${block.steps
              .map(
                (s, idx) => `
              <div class="workflow-step">
                <div class="step-num">${idx + 1}</div>
                <div class="step-body">
                  <strong>${escapeHtml(s.title)}</strong>
                  <p>${s.detail}</p>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `;

    case 'example':
      return `
        <div class="example-card">
          <h3>
            <span>💡 ${escapeHtml(block.title)}</span>
            ${block.badge ? `<span class="badge">${escapeHtml(block.badge)}</span>` : ''}
          </h3>
          <div class="content-stack">
            ${(block.blocks || []).map(renderBlock).join('')}
          </div>
        </div>
      `;

    case 'widget':
      return renderWidgetShell(block.widgetId);

    default:
      return '';
  }
}

function renderWidgetShell(widgetId) {
  if (widgetId === 'token-cost-calc') {
    return `
      <div class="widget-card" data-widget="token-cost-calc">
        <h3>🧮 Công cụ thực hành: Tính Chi phí Token &amp; Ước lượng VRAM</h3>
        <p style="margin:0 0 10px;color:var(--text-muted);font-size:0.86rem;">
          Dựa trên bảng giá thực tế trong AI Fundamentals Handbook (Trang 15–19).
        </p>
        <div class="widget-grid">
          <div class="field-group">
            <label for="w-model">Chọn Model API</label>
            <select id="w-model">
              <option value="2,0.10,10">Claude Sonnet 5.5 ($2 / $0.10 / $10)</option>
              <option value="4,0.20,20">Claude Opus 5.5 ($4 / $0.20 / $20)</option>
              <option value="0.10,0.01,0.50">Claude Haiku 5.5 ($0.10 / $0.01 / $0.50)</option>
              <option value="10,0.25,50">Claude Fable 5.1 ($10 / $0.25 / $50)</option>
              <option value="10,1,50">GPT-6 Astra ($10 / $1 / $50)</option>
              <option value="2,0.10,10">GPT-6.1 Sol ($2 / $0.10 / $10)</option>
              <option value="0.10,0.01,0.50">GPT-6 Luna ($0.10 / $0.01 / $0.50)</option>
            </select>
          </div>
          <div class="field-group">
            <label for="w-uncached">Uncached Input (tokens)</label>
            <input id="w-uncached" type="number" min="0" value="61921" />
          </div>
          <div class="field-group">
            <label for="w-cached">Cached Input (tokens)</label>
            <input id="w-cached" type="number" min="0" value="363601" />
          </div>
          <div class="field-group">
            <label for="w-output">Output + Thinking (tokens)</label>
            <input id="w-output" type="number" min="0" value="1059" />
          </div>
        </div>
        <div id="w-cost-result" class="widget-output"></div>

        <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;" />
        <div class="widget-grid">
          <div class="field-group">
            <label for="w-params">Số tham số (Tỷ - B)</label>
            <input id="w-params" type="number" min="0.5" step="0.1" value="4.3" />
          </div>
          <div class="field-group">
            <label for="w-bits">Quantization (Bits/param)</label>
            <select id="w-bits">
              <option value="4">4-bit (Q4_K_M / NVFP4)</option>
              <option value="8">8-bit (Q8_0)</option>
              <option value="16">16-bit (FP16)</option>
            </select>
          </div>
        </div>
        <div id="w-vram-result" class="widget-output"></div>
      </div>
    `;
  }

  if (widgetId === 'skill-validator') {
    return `
      <div class="widget-card" data-widget="skill-validator">
        <h3>🧪 Trình kiểm tra nhanh chuẩn SKILL.md (agentskills.io)</h3>
        <p style="margin:0 0 10px;color:var(--text-muted);font-size:0.86rem;">
          Mô phỏng logic của <code>check-skill.mjs</code>: kiểm tra regex <code>name</code>, giới hạn 1,024 ký tự <code>description</code> và bẫy dấu hai chấm (<code>: </code>) trong YAML.
        </p>
        <div class="widget-grid">
          <div class="field-group">
            <label for="sv-folder">Tên thư mục Skill</label>
            <input id="sv-folder" type="text" value="release-readiness" />
          </div>
          <div class="field-group">
            <label for="sv-name">Trường name trong YAML</label>
            <input id="sv-name" type="text" value="release-readiness" />
          </div>
        </div>
        <div class="field-group" style="margin-bottom:10px;">
          <label for="sv-desc">Trường description (nhập thử có dấu ": " hoặc > 1024 ký tự)</label>
          <textarea id="sv-desc" rows="3">Checks whether a repo is ready for release. Use when asking for preflight or go/no-go. Not for doing the release.</textarea>
        </div>
        <div id="sv-result" class="widget-output"></div>
      </div>
    `;
  }

  if (widgetId === 'riegel-calc') {
    return `
      <div class="widget-card" data-widget="riegel-calc">
        <h3>🏃 Máy tính Pace &amp; Dự đoán Thành tích Riegel (Demo pace-calculator)</h3>
        <p style="margin:0 0 10px;color:var(--text-muted);font-size:0.86rem;">
          Thử chính phép tính \\(T_2 = T_1 (D_2/D_1)^{1.06}\\) từ bài thực hành Antigravity (mặc định 10 km trong 50:00 → Marathon 03:50:01 &amp; 15 km 01:16:51).
        </p>
        <div class="widget-grid">
          <div class="field-group">
            <label for="rc-dist">Cự ly đã chạy (km)</label>
            <input id="rc-dist" type="number" min="0.5" step="0.1" value="10" />
          </div>
          <div class="field-group">
            <label for="rc-time">Thời gian hoàn thành (mm:ss hoặc h:mm:ss)</label>
            <input id="rc-time" type="text" value="50:00" />
          </div>
        </div>
        <div id="rc-result" class="widget-output"></div>
      </div>
    `;
  }

  return '';
}

export function bindInteractiveWidgets(container) {
  if (!container) return;

  // Copy buttons
  container.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent);
        const old = btn.textContent;
        btn.textContent = 'Đã chép ✓';
        setTimeout(() => (btn.textContent = old), 1400);
      } catch {
        btn.textContent = 'Lỗi chép';
      }
    });
  });

  // Widget 1: Token Cost & VRAM
  const costWidget = container.querySelector('[data-widget="token-cost-calc"]');
  if (costWidget) {
    const updateCost = () => {
      const [pIn, pCache, pOut] = costWidget.querySelector('#w-model').value.split(',').map(Number);
      const u = Number(costWidget.querySelector('#w-uncached').value) || 0;
      const c = Number(costWidget.querySelector('#w-cached').value) || 0;
      const o = Number(costWidget.querySelector('#w-output').value) || 0;
      const withCache = (u / 1e6) * pIn + (c / 1e6) * pCache + (o / 1e6) * pOut;
      const withoutCache = ((u + c) / 1e6) * pIn + (o / 1e6) * pOut;
      const saved = withoutCache > 0 ? ((1 - withCache / withoutCache) * 100).toFixed(1) : '0.0';
      costWidget.querySelector('#w-cost-result').innerHTML = `
        <strong>Chi phí có Prompt Caching:</strong> <code>$${withCache.toFixed(4)}</code>
        &nbsp;|&nbsp; Không caching: <code>$${withoutCache.toFixed(4)}</code>
        &nbsp;|&nbsp; Tiết kiệm: <strong>${saved}%</strong>
      `;

      const params = Number(costWidget.querySelector('#w-params').value) || 0;
      const bits = Number(costWidget.querySelector('#w-bits').value) || 4;
      const gb = (params * 1e9 * bits) / 8 / 1e9;
      costWidget.querySelector('#w-vram-result').innerHTML = `
        <strong>Trọng số mô hình (~${params}B @ ${bits}-bit):</strong> ~<code>${gb.toFixed(2)} GB</code> (cần cộng thêm bộ nhớ cho Context Window).
      `;
    };
    costWidget.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', updateCost));
    updateCost();
  }

  // Widget 2: Skill Validator
  const svWidget = container.querySelector('[data-widget="skill-validator"]');
  if (svWidget) {
    const validate = () => {
      const folder = svWidget.querySelector('#sv-folder').value.trim();
      const name = svWidget.querySelector('#sv-name').value.trim();
      const desc = svWidget.querySelector('#sv-desc').value;
      const errors = [];
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64) {
        errors.push(`Tên không hợp lệ "${escapeHtml(name)}" (chỉ gồm a-z, 0-9, gạch nối đơn, 1–64 ký tự).`);
      }
      if (name !== folder) {
        errors.push(`name ("${escapeHtml(name)}") không trùng tên thư mục ("${escapeHtml(folder)}").`);
      }
      if (desc.trim().length < 1 || desc.length > 1024) {
        errors.push(`description dài ${desc.length} ký tự (chuẩn spec tối đa 1,024; khuyến nghị 200–400).`);
      }
      if (desc.includes(': ') && !(desc.trim().startsWith('"') || desc.trim().startsWith("'"))) {
        errors.push('Cảnh báo YAML: description chứa ": " (hai chấm + khoảng trắng) nhưng chưa bọc trong dấu nháy kép — có thể bị lỗi Nested mappings!');
      }
      const out = svWidget.querySelector('#sv-result');
      if (errors.length === 0) {
        out.innerHTML = `<span style="color:var(--emerald);font-weight:600;">✓ Hợp lệ chuẩn agentskills.io!</span> (description: ${desc.length}/1024 ký tự)`;
      } else {
        out.innerHTML = `<div style="color:var(--rose);font-weight:600;">✕ Phát hiện ${errors.length} vấn đề:</div><ul style="margin:6px 0 0;padding-left:18px;">${errors.map((e) => `<li>${e}</li>`).join('')}</ul>`;
      }
    };
    svWidget.querySelectorAll('input, textarea').forEach((el) => el.addEventListener('input', validate));
    validate();
  }

  // Widget 3: Riegel Calculator
  const rcWidget = container.querySelector('[data-widget="riegel-calc"]');
  if (rcWidget) {
    const fmt = (sec) => {
      const s = Math.round(sec);
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      const r = s % 60;
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    };
    const fmtPace = (secPerUnit) => {
      const s = Math.round(secPerUnit);
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${m}:${String(r).padStart(2, '0')}`;
    };
    const parseTime = (str) => {
      const parts = str.trim().split(':').map(Number);
      if (parts.some((n) => Number.isNaN(n) || n < 0)) return null;
      if (parts.length === 2) return parts[0] * 60 + parts[1];
      if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
      return null;
    };
    const update = () => {
      const d1 = Number(rcWidget.querySelector('#rc-dist').value);
      const t1 = parseTime(rcWidget.querySelector('#rc-time').value);
      const out = rcWidget.querySelector('#rc-result');
      if (!d1 || d1 <= 0 || !t1 || t1 <= 0) {
        out.innerHTML = '<span style="color:var(--rose)">Vui lòng nhập cự ly &gt; 0 và thời gian dạng mm:ss hoặc h:mm:ss.</span>';
        return;
      }
      const paceKm = fmtPace(t1 / d1);
      const paceMi = fmtPace(t1 / (d1 / 1.609344));
      const targets = [
        ['5K', 5],
        ['10K', 10],
        ['15K', 15],
        ['Half Marathon (21.0975 km)', 21.0975],
        ['Marathon (42.195 km)', 42.195]
      ];
      out.innerHTML = `
        <div style="margin-bottom:8px;">
          <strong>Pace trung bình:</strong> <code>${paceKm} /km</code> &nbsp;|&nbsp; <code>${paceMi} /mile</code>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          ${targets
            .map(([label, d2]) => {
              const t2 = t1 * Math.pow(d2 / d1, 1.06);
              return `<span class="badge">${label}: <strong>${fmt(t2)}</strong></span>`;
            })
            .join('')}
        </div>
      `;
    };
    rcWidget.querySelectorAll('input').forEach((el) => el.addEventListener('input', update));
    update();
  }
}

export function renderDashboard(container, { modules, state, onOpenLesson, onOpenGlossary }) {
  const allLessons = modules.flatMap((m) => m.lessons);
  const doneCount = allLessons.filter((l) => state.completed[l.id]).length;
  const pct = allLessons.length ? Math.round((doneCount / allLessons.length) * 100) : 0;
  const lastLesson = allLessons.find((l) => l.id === state.lastLessonId) || allLessons[0];
  const masteredCards = Object.values(state.flashcardsMastered || {}).filter(Boolean).length;
  const totalCards = allLessons.reduce((acc, l) => acc + l.flashcards.length, 0);

  container.innerHTML = `
    <section class="hero-card">
      <span class="hero-kicker">Không gian học tập cá nhân · 100% Tài liệu gốc</span>
      <h1>Hệ thống Hóa Kiến thức AI, Agent Skills &amp; Antigravity</h1>
      <p>
        Toàn bộ 122 trang từ 3 tài liệu nguồn (<strong>AI Fundamentals</strong>, <strong>Agent Skills</strong>, <strong>Antigravity</strong>) được cấu trúc thành 24 bài học tương tác kèm công thức KaTeX, Workflow thực chiến, Flashcards và 101 thuật ngữ AI. Tiến độ học được lưu tự động trên trình duyệt của bạn.
      </p>
      <div class="hero-actions">
        <button id="resume-btn" class="btn btn-primary">
          ▶ ${state.completed[lastLesson.id] ? 'Xem lại' : 'Học tiếp'}: Bài ${lastLesson.number} — ${escapeHtml(lastLesson.title)}
        </button>
        <button id="dash-glossary-btn" class="btn">
          📖 Tra cứu 101 Thuật ngữ AI
        </button>
      </div>
    </section>

    <section class="stats-row">
      <div class="stat-card">
        <div class="stat-label">Bài học đã hoàn thành</div>
        <div class="stat-value">${doneCount} / ${allLessons.length} <span style="font-size:0.9rem;color:var(--emerald)">(${pct}%)</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Flashcards đã thuộc</div>
        <div class="stat-value">${masteredCards} / ${totalCards}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Tổng tài liệu nguồn</div>
        <div class="stat-value">122 trang · 3 sách</div>
      </div>
    </section>

    <section class="module-grid">
      ${modules
        .map((mod) => {
          const modDone = mod.lessons.filter((l) => state.completed[l.id]).length;
          const modPct = Math.round((modDone / mod.lessons.length) * 100);
          return `
            <article class="module-card" style="--mod-accent:${mod.accent}">
              <div class="module-pill" style="background:${mod.accent}1a;color:${mod.accent};">
                ● ${mod.lessons.length} bài · ${mod.pagesTotal} trang
              </div>
              <h3>${escapeHtml(mod.title)}</h3>
              <p>${escapeHtml(mod.description)}</p>
              <div>
                <div class="progress-meta">
                  <span>Tiến độ học phần</span>
                  <strong>${modDone}/${mod.lessons.length} (${modPct}%)</strong>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${modPct}%;background:${mod.accent}"></div>
                </div>
              </div>
              <button class="btn btn-sm" data-start-module="${mod.id}">
                Mở Bài ${mod.lessons[0].number} →
              </button>
            </article>
          `;
        })
        .join('')}
    </section>
  `;

  container.querySelector('#resume-btn')?.addEventListener('click', () => onOpenLesson(lastLesson.id));
  container.querySelector('#dash-glossary-btn')?.addEventListener('click', onOpenGlossary);
  container.querySelectorAll('[data-start-module]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mod = modules.find((m) => m.id === btn.dataset.startModule);
      if (mod?.lessons[0]) onOpenLesson(mod.lessons[0].id);
    });
  });
}

export function renderLesson(
  container,
  {
    lesson,
    module,
    activeTab,
    prevLesson,
    nextLesson,
    state,
    onChangeTab,
    onToggleComplete,
    onToggleMastered,
    onRecordQuiz,
    onNavigateLesson
  }
) {
  const isDone = Boolean(state.completed[lesson.id]);

  container.innerHTML = `
    <header class="lesson-header" style="--mod-accent:${module.accent}">
      <div class="lesson-meta-row">
        <div class="lesson-badges">
          <span class="badge" style="color:${module.accent};border-color:${module.accent}44;">
            ${escapeHtml(module.shortTitle)}
          </span>
          <span class="badge">Bài ${escapeHtml(lesson.number)}</span>
          <span class="badge">📄 ${escapeHtml(lesson.pages)}</span>
          <span class="badge">⏱ ${escapeHtml(lesson.readingTime)}</span>
        </div>
        <button id="toggle-complete-btn" class="btn btn-sm ${isDone ? 'btn-success' : ''}">
          ${isDone ? '✓ Đã hoàn thành' : '○ Đánh dấu hoàn thành'}
        </button>
      </div>
      <h1>${escapeHtml(lesson.title)}</h1>
      <p class="lesson-summary">${escapeHtml(lesson.summary)}</p>
    </header>

    <div class="tabs-bar" role="tablist">
      <button class="tab-btn ${activeTab === 'theory' ? 'active' : ''}" data-tab="theory" role="tab">
        1. Lý thuyết cốt lõi &amp; Công thức
      </button>
      <button class="tab-btn ${activeTab === 'examples' ? 'active' : ''}" data-tab="examples" role="tab">
        2. Ví dụ &amp; Workflow giải bài
      </button>
      <button class="tab-btn ${activeTab === 'practice' ? 'active' : ''}" data-tab="practice" role="tab">
        3. Ôn tập &amp; Flashcards (${lesson.flashcards.length + lesson.quiz.length})
      </button>
    </div>

    <div id="tab-panel" class="content-stack"></div>

    <nav class="lesson-footer-nav" aria-label="Chuyển bài">
      <div>
        ${
          prevLesson
            ? `<button class="btn" id="prev-lesson-btn">← Bài ${prevLesson.number}: ${escapeHtml(prevLesson.title)}</button>`
            : ''
        }
      </div>
      <div>
        ${
          nextLesson
            ? `<button class="btn btn-primary" id="next-lesson-btn">Tiếp theo: Bài ${nextLesson.number} →</button>`
            : ''
        }
      </div>
    </nav>
  `;

  const panel = container.querySelector('#tab-panel');
  if (activeTab === 'theory') {
    panel.innerHTML = lesson.theory.map(renderBlock).join('');
  } else if (activeTab === 'examples') {
    panel.innerHTML = lesson.examples.map(renderBlock).join('');
    bindInteractiveWidgets(panel);
  } else {
    renderPracticeTab(panel, { lesson, state, onToggleMastered, onRecordQuiz });
  }

  // Bind copy buttons in theory too
  if (activeTab === 'theory') bindInteractiveWidgets(panel);

  renderMath(container);

  container.querySelector('#toggle-complete-btn')?.addEventListener('click', () => onToggleComplete(lesson.id));
  container.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => onChangeTab(btn.dataset.tab));
  });
  container.querySelector('#prev-lesson-btn')?.addEventListener('click', () => onNavigateLesson(prevLesson.id));
  container.querySelector('#next-lesson-btn')?.addEventListener('click', () => onNavigateLesson(nextLesson.id));
}

function renderPracticeTab(panel, { lesson, state, onToggleMastered, onRecordQuiz }) {
  let cardIdx = 0;
  let flipped = false;
  const cards = lesson.flashcards || [];
  const quizzes = lesson.quiz || [];

  panel.innerHTML = `
    <section class="content-stack">
      <div class="flashcards-header">
        <h2 style="margin:0;font-size:1.15rem;">🗂️ Flashcards tự kiểm tra (${cards.length} thẻ)</h2>
        <span id="fc-counter" class="badge"></span>
      </div>
      <div class="flashcard-stage">
        <div id="flashcard-el" class="flashcard" tabindex="0" role="button" aria-label="Lật thẻ ghi nhớ">
          <div class="flashcard-face flashcard-front">
            <span id="fc-tag-front" class="flashcard-tag"></span>
            <div id="fc-front-text" class="flashcard-body"></div>
            <span class="flashcard-hint">Nhấp vào thẻ (hoặc nhấn Space) để lật xem đáp án</span>
          </div>
          <div class="flashcard-face flashcard-back">
            <span class="flashcard-tag">ĐÁP ÁN / KIẾN THỨC GỐC</span>
            <div id="fc-back-text" class="flashcard-body"></div>
            <span class="flashcard-hint">Nhấp lại để quay về mặt câu hỏi</span>
          </div>
        </div>
      </div>
      <div class="flashcard-controls">
        <div style="display:flex;gap:8px;">
          <button id="fc-prev" class="btn btn-sm">← Trước</button>
          <button id="fc-flip" class="btn btn-sm">🔄 Lật thẻ</button>
          <button id="fc-next" class="btn btn-sm">Sau →</button>
        </div>
        <button id="fc-master" class="btn btn-sm"></button>
      </div>
    </section>

    <hr style="border:none;border-top:1px solid var(--border);margin:10px 0;" />

    <section class="content-stack">
      <h2 style="margin:0;font-size:1.15rem;">✅ Câu hỏi trắc nghiệm nhanh (${quizzes.length} câu)</h2>
      ${quizzes
        .map((q, qIdx) => {
          const savedAns = state.quizAnswers?.[`${lesson.id}:${qIdx}`];
          return `
            <div class="quiz-card" data-quiz-idx="${qIdx}">
              <p class="quiz-question">Câu ${qIdx + 1}: ${escapeHtml(q.question)}</p>
              <div class="quiz-options">
                ${q.options
                  .map((opt, oIdx) => {
                    let cls = 'quiz-option';
                    if (savedAns !== undefined) {
                      if (oIdx === q.correctIndex) cls += ' correct';
                      else if (oIdx === savedAns) cls += ' wrong';
                    }
                    return `<button class="${cls}" data-opt-idx="${oIdx}" ${savedAns !== undefined ? 'disabled' : ''}>${String.fromCharCode(65 + oIdx)}. ${escapeHtml(opt)}</button>`;
                  })
                  .join('')}
              </div>
              <div class="quiz-explain ${savedAns === undefined ? 'hidden' : ''}">
                <strong>Giải thích từ tài liệu:</strong> ${escapeHtml(q.explanation)}
              </div>
            </div>
          `;
        })
        .join('')}
    </section>
  `;

  const fcEl = panel.querySelector('#flashcard-el');
  const updateCard = () => {
    if (!cards.length) return;
    const c = cards[cardIdx];
    const key = `${lesson.id}:fc:${cardIdx}`;
    const isMastered = Boolean(state.flashcardsMastered?.[key]);
    fcEl.classList.toggle('flipped', flipped);
    panel.querySelector('#fc-counter').textContent = `Thẻ ${cardIdx + 1} / ${cards.length}`;
    panel.querySelector('#fc-tag-front').textContent = c.tag || 'Ghi nhớ';
    panel.querySelector('#fc-front-text').textContent = c.front;
    panel.querySelector('#fc-back-text').textContent = c.back;
    const masterBtn = panel.querySelector('#fc-master');
    masterBtn.className = `btn btn-sm ${isMastered ? 'btn-success' : ''}`;
    masterBtn.textContent = isMastered ? '✓ Đã thuộc thẻ này' : '○ Đánh dấu đã thuộc';
    renderMath(fcEl);
  };

  const toggleFlip = () => {
    flipped = !flipped;
    fcEl.classList.toggle('flipped', flipped);
  };

  fcEl?.addEventListener('click', toggleFlip);
  fcEl?.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      toggleFlip();
    }
  });
  panel.querySelector('#fc-flip')?.addEventListener('click', toggleFlip);
  panel.querySelector('#fc-prev')?.addEventListener('click', () => {
    flipped = false;
    cardIdx = (cardIdx - 1 + cards.length) % cards.length;
    updateCard();
  });
  panel.querySelector('#fc-next')?.addEventListener('click', () => {
    flipped = false;
    cardIdx = (cardIdx + 1) % cards.length;
    updateCard();
  });
  panel.querySelector('#fc-master')?.addEventListener('click', () => {
    const key = `${lesson.id}:fc:${cardIdx}`;
    onToggleMastered(key);
    updateCard();
  });
  updateCard();

  panel.querySelectorAll('.quiz-card').forEach((card) => {
    const qIdx = Number(card.dataset.quizIdx);
    const q = quizzes[qIdx];
    card.querySelectorAll('.quiz-option').forEach((optBtn) => {
      optBtn.addEventListener('click', () => {
        const chosen = Number(optBtn.dataset.optIdx);
        onRecordQuiz(`${lesson.id}:${qIdx}`, chosen);
        card.querySelectorAll('.quiz-option').forEach((b) => {
          b.disabled = true;
          const idx = Number(b.dataset.optIdx);
          if (idx === q.correctIndex) b.classList.add('correct');
          else if (idx === chosen) b.classList.add('wrong');
        });
        card.querySelector('.quiz-explain')?.classList.remove('hidden');
      });
    });
  });
}

export function renderGlossary(container, { terms, initialQuery = '' }) {
  const categories = ['Tất cả', ...Array.from(new Set(terms.map((t) => t.category)))];
  let activeCat = 'Tất cả';
  let query = initialQuery;

  container.innerHTML = `
    <header class="lesson-header" style="--mod-accent:${module.accent}">
      <div class="lesson-badges" style="margin-bottom:8px;">
        <span class="badge">AI Fundamentals Handbook · Trang 30–49</span>
        <span class="badge">101 Thuật ngữ gốc</span>
      </div>
      <h1>📖 Từ điển AI (101 Thuật ngữ chuẩn)</h1>
      <p class="lesson-summary">
        Đầy đủ toàn bộ 101 thuật ngữ từ phần AI Glossary trong sách gốc — lọc nhanh theo từ khóa hoặc nhóm chủ đề.
      </p>
    </header>

    <div class="glossary-controls">
      <input
        id="glossary-search-input"
        class="glossary-search"
        type="text"
        placeholder="Lọc thuật ngữ (ví dụ: MCP, RAG, Compaction, Slopsquatting, Worktrees...)"
        value="${escapeHtml(query)}"
      />
      <div id="glossary-chips" class="chip-row">
        ${categories
          .map((c) => `<button class="chip ${c === activeCat ? 'active' : ''}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`)
          .join('')}
      </div>
      <div id="glossary-count" style="font-size:0.84rem;color:var(--text-soft);"></div>
    </div>

    <div id="glossary-grid" class="glossary-grid"></div>
  `;

  const grid = container.querySelector('#glossary-grid');
  const countEl = container.querySelector('#glossary-count');

  const draw = () => {
    const q = query.trim().toLowerCase();
    const filtered = terms.filter((t) => {
      const catOk = activeCat === 'Tất cả' || t.category === activeCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        t.term.toLowerCase().includes(q) ||
        (t.aka && t.aka.toLowerCase().includes(q)) ||
        t.definition.toLowerCase().includes(q)
      );
    });
    countEl.textContent = `Hiển thị ${filtered.length} / ${terms.length} thuật ngữ`;
    grid.innerHTML = filtered
      .map(
        (t) => `
      <article class="glossary-card">
        <div class="glossary-card-top">
          <h4>${escapeHtml(t.term)}</h4>
          <span class="pill-count">${escapeHtml(t.category)}</span>
        </div>
        ${t.aka ? `<div class="glossary-aka">Also called: ${escapeHtml(t.aka)}</div>` : ''}
        <p class="glossary-def">${escapeHtml(t.definition)}</p>
      </article>
    `
      )
      .join('');
  };

  container.querySelector('#glossary-search-input')?.addEventListener('input', (e) => {
    query = e.target.value;
    draw();
  });

  container.querySelectorAll('#glossary-chips .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      activeCat = chip.dataset.cat;
      container.querySelectorAll('#glossary-chips .chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      draw();
    });
  });

  draw();
}
