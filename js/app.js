import { AI_FUNDAMENTALS_MODULE } from './data/ai-fundamentals.js';
import { AGENT_SKILLS_MODULE } from './data/agent-skills.js';
import { ANTIGRAVITY_MODULE } from './data/antigravity.js';
import { GLOSSARY_TERMS } from './data/glossary.js';
import { initAuth, renderSecurityModalContent } from './auth.js';
import {
  escapeHtml,
  renderDashboard,
  renderGlossary,
  renderLesson
} from './render.js';

const STORAGE_KEY = 'ai_mastery_hub_state_v1';
const MODULES = [AI_FUNDAMENTALS_MODULE, AGENT_SKILLS_MODULE, ANTIGRAVITY_MODULE];
const ALL_LESSONS = MODULES.flatMap((m) => m.lessons);

function loadState() {
  const defaults = {
    theme: 'light',
    completed: {},
    flashcardsMastered: {},
    quizAnswers: {},
    collapsedModules: {},
    lastLessonId: ALL_LESSONS[0].id,
    view: 'dashboard', // 'dashboard' | 'lesson' | 'glossary'
    activeLessonId: ALL_LESSONS[0].id,
    activeTab: 'theory'
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    return { ...defaults, ...JSON.parse(raw) };
  } catch {
    return defaults;
  }
}

const state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const icon = document.getElementById('theme-icon');
  const label = document.getElementById('theme-label');
  if (icon) icon.textContent = state.theme === 'dark' ? '☀️' : '🌙';
  if (label) label.textContent = state.theme === 'dark' ? 'Light' : 'Dark';
}

function updateProgressUI() {
  const doneCount = ALL_LESSONS.filter((l) => state.completed[l.id]).length;
  const total = ALL_LESSONS.length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  const textEl = document.getElementById('overall-progress-text');
  const fillEl = document.getElementById('overall-progress-fill');
  if (textEl) textEl.textContent = `${doneCount} / ${total} bài (${pct}%)`;
  if (fillEl) fillEl.style.width = `${pct}%`;
}

function renderSidebar() {
  const nav = document.getElementById('sidebar-nav');
  if (!nav) return;
  nav.innerHTML = MODULES.map((mod) => {
    const collapsed = Boolean(state.collapsedModules[mod.id]);
    const doneInMod = mod.lessons.filter((l) => state.completed[l.id]).length;
    return `
      <div class="nav-module">
        <button class="nav-module-header" data-toggle-mod="${mod.id}" aria-expanded="${!collapsed}">
          <span class="nav-module-title">
            <span class="nav-module-dot" style="background:${mod.accent}"></span>
            <span>${escapeHtml(mod.shortTitle)}</span>
          </span>
          <span class="nav-module-count">${doneInMod}/${mod.lessons.length} ${collapsed ? '▸' : '▾'}</span>
        </button>
        <div class="nav-lesson-list ${collapsed ? 'hidden' : ''}">
          ${mod.lessons
            .map((l) => {
              const isActive = state.view === 'lesson' && state.activeLessonId === l.id;
              const isDone = Boolean(state.completed[l.id]);
              return `
                <button class="nav-lesson-btn ${isActive ? 'active' : ''}" data-lesson-id="${l.id}">
                  <span class="lesson-status-dot ${isDone ? 'done' : ''}">${isDone ? '✓' : ''}</span>
                  <span><strong>${escapeHtml(l.number)}</strong> ${escapeHtml(l.title)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }).join('');

  document
    .getElementById('open-glossary-btn')
    ?.classList.toggle('active', state.view === 'glossary');

  nav.querySelectorAll('[data-toggle-mod]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleMod;
      state.collapsedModules[id] = !state.collapsedModules[id];
      saveState();
      renderSidebar();
    });
  });

  nav.querySelectorAll('[data-lesson-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLesson(btn.dataset.lessonId);
      closeMobileSidebar();
    });
  });

  updateProgressUI();
}

function updateBreadcrumbs() {
  const el = document.getElementById('breadcrumbs');
  if (!el) return;
  if (state.view === 'dashboard') {
    el.textContent = 'Tổng quan học tập';
  } else if (state.view === 'glossary') {
    el.textContent = 'Từ điển AI · 101 Thuật ngữ';
  } else {
    const lesson = ALL_LESSONS.find((l) => l.id === state.activeLessonId);
    const mod = MODULES.find((m) => m.id === lesson?.moduleId);
    el.textContent = lesson && mod ? `${mod.shortTitle} / Bài ${lesson.number}` : 'Bài học';
  }
}

function renderMain(glossaryQuery = '') {
  const container = document.getElementById('main-content');
  if (!container) return;

  if (state.view === 'dashboard') {
    renderDashboard(container, {
      modules: MODULES,
      state,
      onOpenLesson: openLesson,
      onOpenGlossary: () => openGlossary('')
    });
  } else if (state.view === 'glossary') {
    renderGlossary(container, { terms: GLOSSARY_TERMS, initialQuery: glossaryQuery });
  } else {
    const idx = ALL_LESSONS.findIndex((l) => l.id === state.activeLessonId);
    const lesson = ALL_LESSONS[idx] || ALL_LESSONS[0];
    const module = MODULES.find((m) => m.id === lesson.moduleId);
    renderLesson(container, {
      lesson,
      module,
      activeTab: state.activeTab || 'theory',
      prevLesson: idx > 0 ? ALL_LESSONS[idx - 1] : null,
      nextLesson: idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1] : null,
      state,
      onChangeTab: (tab) => {
        state.activeTab = tab;
        saveState();
        renderMain();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      onToggleComplete: (id) => {
        state.completed[id] = !state.completed[id];
        saveState();
        renderSidebar();
        renderMain();
      },
      onToggleMastered: (cardKey) => {
        state.flashcardsMastered[cardKey] = !state.flashcardsMastered[cardKey];
        saveState();
      },
      onRecordQuiz: (qKey, optIdx) => {
        state.quizAnswers[qKey] = optIdx;
        saveState();
      },
      onNavigateLesson: openLesson
    });
  }

  updateBreadcrumbs();
  renderSidebar();
}

function openDashboard() {
  state.view = 'dashboard';
  saveState();
  renderMain();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openLesson(lessonId, tab = 'theory') {
  state.view = 'lesson';
  state.activeLessonId = lessonId;
  state.lastLessonId = lessonId;
  state.activeTab = tab;
  const lesson = ALL_LESSONS.find((l) => l.id === lessonId);
  if (lesson) state.collapsedModules[lesson.moduleId] = false;
  saveState();
  renderMain();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openGlossary(query = '') {
  state.view = 'glossary';
  saveState();
  renderMain(query);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------- Mobile Sidebar ----------
function openMobileSidebar() {
  document.getElementById('sidebar')?.classList.add('open');
  document.getElementById('sidebar-backdrop')?.classList.add('open');
}
function closeMobileSidebar() {
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('sidebar-backdrop')?.classList.remove('open');
}

// ---------- Search Index & Modal ----------
function stripHtml(html) {
  return String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function flattenBlockText(block) {
  if (!block) return '';
  if (block.type === 'p') return stripHtml(block.html);
  if (block.type === 'list') return block.items.map(stripHtml).join(' ');
  if (block.type === 'keybox' || block.type === 'warnbox')
    return `${block.title} ${stripHtml(block.body)} ${block.formula || ''}`;
  if (block.type === 'table')
    return `${block.caption || ''} ${block.rows.flat().map(stripHtml).join(' ')}`;
  if (block.type === 'code') return `${block.filename || ''} ${block.code}`;
  if (block.type === 'workflow')
    return `${block.title} ${block.steps.map((s) => `${s.title} ${stripHtml(s.detail)}`).join(' ')}`;
  if (block.type === 'example')
    return `${block.title} ${(block.blocks || []).map(flattenBlockText).join(' ')}`;
  return '';
}

const SEARCH_INDEX = [
  ...ALL_LESSONS.map((l) => {
    const mod = MODULES.find((m) => m.id === l.moduleId);
    const body = [...l.theory, ...l.examples].map(flattenBlockText).join(' ');
    return {
      kind: 'lesson',
      id: l.id,
      meta: `${mod.shortTitle} · Bài ${l.number}`,
      title: l.title,
      snippet: l.summary,
      haystack: `${l.number} ${l.title} ${l.summary} ${body}`.toLowerCase()
    };
  }),
  ...GLOSSARY_TERMS.map((t) => ({
    kind: 'glossary',
    term: t.term,
    meta: `Từ điển AI · ${t.category}`,
    title: t.term,
    snippet: t.definition,
    haystack: `${t.term} ${t.aka || ''} ${t.definition}`.toLowerCase()
  }))
];

function openModal(id) {
  document.getElementById(id)?.classList.remove('hidden');
}
function closeModal(id) {
  document.getElementById(id)?.classList.add('hidden');
}

function renderSearchResults(q) {
  const resultsEl = document.getElementById('search-results');
  if (!resultsEl) return;
  const query = q.trim().toLowerCase();
  const matches = query
    ? SEARCH_INDEX.filter((item) => item.haystack.includes(query)).slice(0, 18)
    : SEARCH_INDEX.slice(0, 10);

  if (!matches.length) {
    resultsEl.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-soft);">Không tìm thấy kết quả phù hợp cho "${escapeHtml(q)}".</div>`;
    return;
  }

  resultsEl.innerHTML = matches
    .map(
      (m, idx) => `
    <button class="search-item" data-search-idx="${idx}">
      <div class="search-item-meta">${escapeHtml(m.meta)}</div>
      <div class="search-item-title">${escapeHtml(m.title)}</div>
      <div class="search-item-snippet">${escapeHtml(m.snippet.slice(0, 130))}${m.snippet.length > 130 ? '…' : ''}</div>
    </button>
  `
    )
    .join('');

  resultsEl.querySelectorAll('[data-search-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = matches[Number(btn.dataset.searchIdx)];
      closeModal('search-modal');
      if (item.kind === 'lesson') {
        openLesson(item.id);
      } else {
        openGlossary(item.term);
      }
      closeMobileSidebar();
    });
  });
}

function openSearchModal() {
  openModal('search-modal');
  const input = document.getElementById('global-search-input');
  if (input) {
    input.value = '';
    renderSearchResults('');
    setTimeout(() => input.focus(), 40);
  }
}

// ---------- Boot ----------
function initApp() {
  applyTheme();

  document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });

  document.getElementById('go-home-btn')?.addEventListener('click', () => {
    openDashboard();
    closeMobileSidebar();
  });

  document.getElementById('open-glossary-btn')?.addEventListener('click', () => {
    openGlossary('');
    closeMobileSidebar();
  });

  document.getElementById('open-security-btn')?.addEventListener('click', () => {
    renderSecurityModalContent();
    openModal('security-modal');
    closeMobileSidebar();
  });

  document.getElementById('open-sidebar-btn')?.addEventListener('click', openMobileSidebar);
  document.getElementById('close-sidebar-btn')?.addEventListener('click', closeMobileSidebar);
  document.getElementById('sidebar-backdrop')?.addEventListener('click', closeMobileSidebar);

  document.getElementById('open-search-btn')?.addEventListener('click', openSearchModal);
  document.getElementById('topbar-search-btn')?.addEventListener('click', openSearchModal);

  document.getElementById('global-search-input')?.addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => closeModal(el.dataset.closeModal));
  });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
    } else if (e.key === 'Escape') {
      closeModal('search-modal');
      closeModal('security-modal');
    }
  });

  initAuth({
    onUnlock: () => {
      renderMain();
    }
  });
}

document.addEventListener('DOMContentLoaded', initApp);
