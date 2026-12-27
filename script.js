/**
 * Angkor Web Academy - Core Application Script
 * Handles Theme, LocalStorage Progress, Search, Sidebar, 12-Section Lesson Renderer,
 * Sandboxed Code Playground, Quiz System, Mini Projects, and Dashboard.
 */
(function () {
  const STORAGE_KEY = 'kwda_student_state_v1';

  const defaultState = {
    theme: 'light',
    completed: [],
    bookmarks: [],
    notes: {},
    quizScores: {},
    lastLesson: { track: 'html', id: 'html-1', title: 'HTML Home' },
    xp: 20,
    streakDays: ['Mon', 'Tue', 'Wed']
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('LocalStorage unavailable:', e);
    }
  }

  let appState = loadState();

  function getAllLessons() {
    return [
      ...(window.KWDA_HTML_LESSONS || []),
      ...(window.KWDA_CSS_LESSONS || []),
      ...(window.KWDA_JS_LESSONS || [])
    ];
  }

  function getTrackPage(track) {
    if (track === 'html') return 'html-lessons.html';
    if (track === 'css') return 'css-lessons.html';
    return 'javascript-lessons.html';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightCode(raw) {
    const escaped = escapeHtml(raw);
    const tokenRegex = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|&lt;!--[\s\S]*?--&gt;)|("[^"\n]*"|'[^'\n]*'|`[^`\n]*`)|(&lt;\/?[a-zA-Z0-9-]+(?:\s|&gt;|&lt;|$))|\b(const|let|var|function|return|if|else|for|while|switch|case|break|continue|class|import|export|async|await|try|catch|new|document|window|console)\b/g;
    return escaped.replace(tokenRegex, (match, com, str, tag, kw) => {
      if (com) return `<span class="tok-com">${com}</span>`;
      if (str) return `<span class="tok-str">${str}</span>`;
      if (tag) return `<span class="tok-tag">${tag}</span>`;
      if (kw) return `<span class="tok-kw">${kw}</span>`;
      return match;
    });
  }

  function logActivity(text) {
    if (!Array.isArray(appState.recent)) appState.recent = [];
    appState.recent.unshift({ text, time: new Date().toLocaleTimeString() });
    appState.recent = appState.recent.slice(0, 6);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = days[new Date().getDay()];
    if (!Array.isArray(appState.streakDays)) appState.streakDays = [];
    if (!appState.streakDays.includes(today)) appState.streakDays.push(today);
    saveState(appState);
  }

  /* ==========================================================================
     Theme & Global Navigation
     ========================================================================== */
  function initTheme() {
    document.documentElement.setAttribute('data-theme', appState.theme);
    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
      btn.innerHTML = appState.theme === 'dark' ? '☀️ Light' : '🌙 Dark';
      btn.addEventListener('click', () => {
        appState.theme = appState.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', appState.theme);
        btn.innerHTML = appState.theme === 'dark' ? '☀️ Light' : '🌙 Dark';
        saveState(appState);
      });
    }
  }

  function initMobileNav() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    if (menuBtn && mainNav) {
      menuBtn.addEventListener('click', () => {
        mainNav.classList.toggle('open');
      });
    }
    const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
    const leftSidebar = document.getElementById('leftSidebar');
    const sidebarBackdrop = document.getElementById('sidebarBackdrop');
    const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');

    function closeSidebar() {
      leftSidebar?.classList.remove('open');
      sidebarBackdrop?.classList.remove('open');
    }

    if (sidebarToggleBtn && leftSidebar) {
      sidebarToggleBtn.addEventListener('click', () => {
        leftSidebar.classList.toggle('open');
        sidebarBackdrop?.classList.toggle('open');
      });
    }
    sidebarCloseBtn?.addEventListener('click', closeSidebar);
    sidebarBackdrop?.addEventListener('click', closeSidebar);
  }

  function initGlobalSearch() {
    const input = document.getElementById('globalSearchInput');
    const dropdown = document.getElementById('searchResultsDropdown');
    if (!input || !dropdown) return;

    const all = getAllLessons();

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        dropdown.classList.remove('open');
        dropdown.innerHTML = '';
        return;
      }

      const matches = all
        .filter(
          (l) =>
            l.title.toLowerCase().includes(q) ||
            l.khTitle.toLowerCase().includes(q) ||
            l.part.toLowerCase().includes(q)
        )
        .slice(0, 12);

      if (matches.length === 0) {
        dropdown.innerHTML = `<div class="search-result-item">រកមិនឃើញមេរៀន "${escapeHtml(q)}" ទេ</div>`;
      } else {
        dropdown.innerHTML = matches
          .map(
            (m) => `
          <a class="search-result-item" href="${getTrackPage(m.track)}?lesson=${m.id}">
            <span>${m.icon} ${m.number}. ${escapeHtml(m.title)}</span>
            <span class="search-result-badge badge-${m.track}">${m.track.toUpperCase()}</span>
          </a>`
          )
          .join('');
      }
      dropdown.classList.add('open');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.global-search-wrapper')) {
        dropdown.classList.remove('open');
      }
    });
  }

  /* ==========================================================================
     Sandboxed Interactive Code Playground
     ========================================================================== */
  function initPlayground(containerEl, initialCode) {
    if (!containerEl) return;

    let code = {
      html: initialCode?.html || '<h1>សួស្តី!</h1>',
      css: initialCode?.css || 'body { font-family: sans-serif; }',
      js: initialCode?.js || ''
    };
    let activeTab = 'html';

    containerEl.innerHTML = `
      <div class="playground-header">
        <div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap;">
          <strong>⚡ Interactive Code Playground</strong>
          <div class="playground-tabs">
            <button type="button" class="pg-tab active" data-tab="html">HTML</button>
            <button type="button" class="pg-tab" data-tab="css">CSS</button>
            <button type="button" class="pg-tab" data-tab="js">JS</button>
          </div>
        </div>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-accent btn-sm" id="pgRunBtn" title="Ctrl+Enter">▶ Run Code</button>
          <button type="button" class="btn btn-outline btn-sm" style="color:#f8fafc;border-color:#475569;" id="pgCopyBtn">📋 Copy</button>
          <button type="button" class="btn btn-outline btn-sm" style="color:#f8fafc;border-color:#475569;" id="pgResetBtn">↺ Reset</button>
        </div>
      </div>
      <div class="playground-body">
        <div class="pg-editor-pane">
          <textarea class="pg-textarea" id="pgEditor" spellcheck="false" aria-label="Code Editor"></textarea>
        </div>
        <div class="pg-preview-pane">
          <div class="pg-preview-label">
            <span>👁️ Live Preview (Sandboxed)</span>
            <span style="font-weight:400;">Shortcut: Ctrl + Enter</span>
          </div>
          <iframe class="pg-iframe" id="pgIframe" sandbox="allow-scripts allow-modals" title="Code Output Preview"></iframe>
          <div class="pg-console" id="pgConsole">Console Output: រង់ចាំការដំណើរការ...</div>
        </div>
      </div>
    `;

    const editor = containerEl.querySelector('#pgEditor');
    const iframe = containerEl.querySelector('#pgIframe');
    const consoleBox = containerEl.querySelector('#pgConsole');
    const tabs = containerEl.querySelectorAll('.pg-tab');

    editor.value = code[activeTab];

    function runCode() {
      code[activeTab] = editor.value;
      consoleBox.innerHTML = '<span style="color:#94a3b8;">Console Output:</span>';
      const srcDoc = `<!DOCTYPE html>
<html lang="km">
<head>
<meta charset="UTF-8">
<style>${code.css}</style>
</head>
<body>
${code.html}
<script>
(function(){
  const send = (type, msg) => parent.postMessage({ source: 'kwda-pg', type, msg: String(msg) }, '*');
  const origLog = console.log;
  console.log = function(...args) {
    send('log', args.map(a => typeof a === 'object' ? JSON.stringify(a) : a).join(' '));
    origLog.apply(console, args);
  };
  window.onerror = function(msg, url, line) {
    send('error', msg + ' (Line ' + line + ')');
    return true;
  };
  try {
    ${code.js}
  } catch (err) {
    send('error', err.message);
  }
})();
<\/script>
</body>
</html>`;
      iframe.srcdoc = srcDoc;
    }

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        code[activeTab] = editor.value;
        tabs.forEach((t) => t.classList.remove('active'));
        btn.classList.add('active');
        activeTab = btn.dataset.tab;
        editor.value = code[activeTab];
      });
    });

    editor.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        runCode();
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = editor.selectionStart;
        const end = editor.selectionEnd;
        editor.value = editor.value.substring(0, start) + '  ' + editor.value.substring(end);
        editor.selectionStart = editor.selectionEnd = start + 2;
      }
    });

    containerEl.querySelector('#pgRunBtn').addEventListener('click', runCode);
    containerEl.querySelector('#pgResetBtn').addEventListener('click', () => {
      code = {
        html: initialCode?.html || '',
        css: initialCode?.css || '',
        js: initialCode?.js || ''
      };
      editor.value = code[activeTab];
      runCode();
    });
    containerEl.querySelector('#pgCopyBtn').addEventListener('click', () => {
      navigator.clipboard?.writeText(editor.value);
      const btn = containerEl.querySelector('#pgCopyBtn');
      btn.textContent = '✅ Copied!';
      setTimeout(() => (btn.textContent = '📋 Copy'), 1500);
    });

    runCode();

    return {
      loadCode(newCode) {
        code = {
          html: newCode.html || '',
          css: newCode.css || '',
          js: newCode.js || ''
        };
        editor.value = code[activeTab];
        runCode();
      }
    };
  }

  window.addEventListener('message', (e) => {
    if (e.data && e.data.source === 'kwda-pg') {
      const consoleBox = document.getElementById('pgConsole');
      if (!consoleBox) return;
      const line = document.createElement('div');
      if (e.data.type === 'error') {
        line.className = 'pg-console-error';
        line.textContent = '❌ Error: ' + e.data.msg;
      } else {
        line.textContent = '> ' + e.data.msg;
      }
      consoleBox.appendChild(line);
    }
  });

  /* ==========================================================================
     Tutorial Page Renderer (HTML, CSS, JS)
     ========================================================================== */
  function initTutorialPage(track) {
    const lessons =
      track === 'html'
        ? window.KWDA_HTML_LESSONS
        : track === 'css'
        ? window.KWDA_CSS_LESSONS
        : window.KWDA_JS_LESSONS;

    if (!lessons || !lessons.length) return;

    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get('lesson') || lessons[0].id;
    let currentLesson = lessons.find((l) => l.id === requestedId) || lessons[0];

    const sidebarScroll = document.getElementById('sidebarScroll');
    const sidebarSearch = document.getElementById('sidebarSearch');
    const mainEl = document.getElementById('lessonMain');
    const tocList = document.getElementById('tocList');

    function updateSidebarProgress() {
      const completedCount = lessons.filter((l) => appState.completed.includes(l.id)).length;
      const pct = Math.round((completedCount / lessons.length) * 100);
      const textEl = document.getElementById('sidebarProgressText');
      const barEl = document.getElementById('sidebarProgressBar');
      if (textEl) textEl.textContent = `${completedCount}/${lessons.length} មេរៀន (${pct}%)`;
      if (barEl) barEl.style.width = `${pct}%`;
    }

    function renderSidebar(filter = '') {
      const q = filter.trim().toLowerCase();
      const parts = [...new Set(lessons.map((l) => l.part))];
      sidebarScroll.innerHTML = parts
        .map((part) => {
          const items = lessons.filter(
            (l) =>
              l.part === part &&
              (!q || l.title.toLowerCase().includes(q) || l.khTitle.toLowerCase().includes(q))
          );
          if (items.length === 0) return '';
          return `
          <div class="sidebar-group">
            <button type="button" class="sidebar-group-btn">
              <span>${escapeHtml(part)}</span>
              <span>▾</span>
            </button>
            <ul class="sidebar-lesson-list">
              ${items
                .map((l) => {
                  const isActive = l.id === currentLesson.id;
                  const isDone = appState.completed.includes(l.id);
                  const isBookmarked = appState.bookmarks.includes(l.id);
                  return `
                  <li class="sidebar-lesson-item ${isActive ? 'active' : ''}" data-id="${l.id}">
                    <span class="lesson-num">${l.number}.</span>
                    <span>${l.icon}</span>
                    <span style="flex:1;">${escapeHtml(l.title)}</span>
                    <span class="lesson-status-dot">${isBookmarked ? '🔖' : ''}${isDone ? '✅' : ''}</span>
                  </li>`;
                })
                .join('')}
            </ul>
          </div>`;
        })
        .join('');

      sidebarScroll.querySelectorAll('.sidebar-group-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          btn.parentElement.classList.toggle('collapsed');
        });
      });

      sidebarScroll.querySelectorAll('.sidebar-lesson-item').forEach((item) => {
        item.addEventListener('click', () => {
          const id = item.dataset.id;
          const found = lessons.find((l) => l.id === id);
          if (found) {
            currentLesson = found;
            const url = new URL(window.location);
            url.searchParams.set('lesson', id);
            window.history.replaceState({}, '', url);
            renderLesson(found);
            renderSidebar(sidebarSearch.value);
            document.getElementById('leftSidebar')?.classList.remove('open');
            document.getElementById('sidebarBackdrop')?.classList.remove('open');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      });

      updateSidebarProgress();
    }

    if (sidebarSearch) {
      sidebarSearch.addEventListener('input', () => renderSidebar(sidebarSearch.value));
    }

    function renderLesson(lesson) {
      appState.lastLesson = { track, id: lesson.id, title: lesson.title };
      saveState(appState);

      const idx = lessons.findIndex((l) => l.id === lesson.id);
      const prevLesson = idx > 0 ? lessons[idx - 1] : null;
      const nextLesson = idx < lessons.length - 1 ? lessons[idx + 1] : null;
      const isDone = appState.completed.includes(lesson.id);
      const isBookmarked = appState.bookmarks.includes(lesson.id);
      const levelClass =
        lesson.level === 'Beginner'
          ? 'pill-beginner'
          : lesson.level === 'Intermediate'
          ? 'pill-intermediate'
          : 'pill-advanced';

      mainEl.innerHTML = `
        <div class="lesson-header-card" id="sec-intro">
          <div class="lesson-meta-row">
            <span class="pill-badge ${levelClass}">${lesson.level}</span>
            <span class="pill-badge" style="background:var(--bg-surface-alt);">⏱️ ${lesson.duration}</span>
            <span class="pill-badge" style="background:var(--primary-light);color:var(--primary);">មេរៀនទី ${lesson.number} / ${lessons.length}</span>
          </div>
          <h1 class="lesson-title">${lesson.icon} ${escapeHtml(lesson.title)} — <span style="color:var(--primary);">${escapeHtml(lesson.khTitle)}</span></h1>
          <p>${escapeHtml(lesson.intro)}</p>
          <div class="lesson-toolbar">
            <button type="button" class="btn ${isDone ? 'btn-accent' : 'btn-primary'} btn-sm" id="markDoneBtn">
              ${isDone ? '✅ បានរៀនរួច (Completed)' : '☑️ សម្គាល់ថារៀនរួច'}
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="bookmarkBtn">
              ${isBookmarked ? '🔖 បានរក្សាទុក (Bookmarked)' : '📑 រក្សាទុកមេរៀន'}
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="downloadExampleBtn">⬇️ Download Code</button>
            <button type="button" class="btn btn-outline btn-sm" id="presentationBtn">👨‍🏫 Presentation</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="window.print()">🖨️ Print</button>
            <a href="${lesson.refUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">🔗 ឯកសារផ្លូវការ MDN</a>
          </div>
        </div>

        <section class="lesson-section" id="sec-objectives">
          <h2>🎯 ២. គោលបំណងនៃមេរៀន (Learning Objectives)</h2>
          <ul>${lesson.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}</ul>
        </section>

        <section class="lesson-section" id="sec-khmer">
          <h2>📘 ៣. ការពន្យល់លម្អិតជាភាសាខ្មែរ</h2>
          <p>${escapeHtml(lesson.explanation)}</p>
        </section>

        <section class="lesson-section" id="sec-syntax">
          <h2>📐 ៤. Syntax និងរចនាសម្ព័ន្ធ</h2>
          <div class="code-block-wrapper">
            <div class="code-block-header">
              <span>Syntax</span>
              <button type="button" class="code-btn copy-syntax-btn">📋 Copy</button>
            </div>
            <pre class="code-pre"><code>${highlightCode(lesson.syntax)}</code></pre>
          </div>
        </section>

        <section class="lesson-section" id="sec-examples">
          <h2>💻 ៥. ឧទាហរណ៍កូដ (Code Examples - ៣ កម្រិត)</h2>
          <div class="filter-tabs" id="exampleLevelTabs">
            <button type="button" class="filter-tab active" data-level="basic">1. Basic</button>
            <button type="button" class="filter-tab" data-level="intermediate">2. Intermediate</button>
            <button type="button" class="filter-tab" data-level="practical">3. Practical</button>
          </div>
          <div class="code-block-wrapper">
            <div class="code-block-header">
              <span id="exampleCodeLabel">Basic Example</span>
              <div class="code-block-actions">
                <button type="button" class="code-btn" id="loadToPgBtn">⚡ សាកល្បងក្នុង Playground</button>
                <button type="button" class="code-btn" id="copyExampleBtn">📋 Copy</button>
              </div>
            </div>
            <pre class="code-pre"><code id="exampleCodeDisplay"></code></pre>
          </div>
        </section>

        <section class="lesson-section" id="sec-output">
          <h2>📺 ៦. លទ្ធផលរំពឹងទុក និងការពន្យល់មួយបន្ទាត់ៗ</h2>
          <div class="output-box"><strong>លទ្ធផល (Expected Output)៖</strong> ${escapeHtml(lesson.expectedOutput)}</div>
          <h3 style="margin:1rem 0 0.5rem;font-size:1rem;">🔍 ការពន្យល់ Code មួយបន្ទាត់ៗ៖</h3>
          <ol>${lesson.lineByLine.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ol>
        </section>

        <section class="lesson-section" id="sec-playground">
          <h2>⚡ ៧. Interactive Code Playground (សាកល្បងសរសេរកូដផ្ទាល់)</h2>
          <div class="playground-container" id="lessonPlayground"></div>
        </section>

        <section class="lesson-section" id="sec-mistakes">
          <h2>⚠️ ៨. កំហុសដែលអ្នកចាប់ផ្តើមរៀនតែងជួបប្រទះ</h2>
          ${lesson.commonMistakes
            .map(
              (m) => `
            <div class="mistake-box">
              <strong>❌ កំហុស៖</strong> ${escapeHtml(m.mistake)}<br>
              <strong>✅ វិធីដោះស្រាយ៖</strong> ${escapeHtml(m.fix)}
            </div>`
            )
            .join('')}
        </section>

        <section class="lesson-section" id="sec-exercises">
          <h2>🏋️ ៩. លំហាត់អនុវត្ត (Practice Exercises)</h2>
          ${lesson.exercises
            .map(
              (ex, i) => `
            <div class="tip-box">
              <strong>លំហាត់ទី ${i + 1} (${escapeHtml(ex.level)})៖</strong> ${escapeHtml(ex.task)}
              <details style="margin-top:0.4rem;">
                <summary style="cursor:pointer;font-weight:600;color:var(--primary);">👁️ មើលចម្លើយណែនាំ (សម្រាប់គ្រូ & សិស្ស)</summary>
                <p style="margin-top:0.35rem;">${escapeHtml(ex.answer)}</p>
              </details>
            </div>`
            )
            .join('')}
        </section>

        <section class="lesson-section" id="sec-quiz">
          <h2>✅ ១០. សំណួរត្រួតពិនិត្យចំណេះដឹង (Knowledge Check)</h2>
          <div id="lessonQuizContainer"></div>
        </section>

        <section class="lesson-section" id="sec-notes">
          <h2>📝 ១១. កំណត់ត្រាការសិក្សាផ្ទាល់ខ្លួន (Learning Notes)</h2>
          <textarea class="notes-textarea" id="lessonNotesInput" placeholder="សរសេរកំណត់ត្រារបស់អ្នកសម្រាប់មេរៀននេះ (រក្សាទុកដោយស្វ័យប្រវត្តិ)...">${escapeHtml(appState.notes[lesson.id] || '')}</textarea>
        </section>

        <section class="lesson-section" id="sec-summary">
          <h2>📌 ១២. សង្ខេបមេរៀន</h2>
          <p>${escapeHtml(lesson.summary)}</p>
        </section>

        <div class="lesson-nav-footer">
          ${
            prevLesson
              ? `<button type="button" class="btn btn-outline" id="prevLessonBtn">← មេរៀនមុន៖ ${escapeHtml(prevLesson.title)}</button>`
              : `<span></span>`
          }
          ${
            nextLesson
              ? `<button type="button" class="btn btn-primary" id="nextLessonBtn">មេរៀនបន្ទាប់៖ ${escapeHtml(nextLesson.title)} →</button>`
              : `<span></span>`
          }
        </div>
      `;

      // Bind Toolbar
      document.getElementById('presentationBtn').addEventListener('click', () => {
        document.body.classList.toggle('presentation-mode');
      });

      document.getElementById('markDoneBtn').addEventListener('click', () => {
        if (appState.completed.includes(lesson.id)) {
          appState.completed = appState.completed.filter((id) => id !== lesson.id);
        } else {
          appState.completed.push(lesson.id);
          appState.xp = (appState.xp || 0) + 15;
          logActivity(`បានរៀនចប់៖ ${lesson.title}`);
        }
        saveState(appState);
        renderLesson(lesson);
        renderSidebar(sidebarSearch?.value || '');
      });

      document.getElementById('bookmarkBtn').addEventListener('click', () => {
        if (appState.bookmarks.includes(lesson.id)) {
          appState.bookmarks = appState.bookmarks.filter((id) => id !== lesson.id);
        } else {
          appState.bookmarks.push(lesson.id);
        }
        saveState(appState);
        renderLesson(lesson);
        renderSidebar(sidebarSearch?.value || '');
      });

      document.getElementById('downloadExampleBtn').addEventListener('click', () => {
        const ex = lesson.examples.basic;
        const fullHtml = `<!DOCTYPE html>\n<html lang="km">\n<head>\n<meta charset="UTF-8">\n<title>${lesson.title}</title>\n<style>${ex.css}</style>\n</head>\n<body>\n${ex.html}\n<script>${ex.js}<\/script>\n</body>\n</html>`;
        const blob = new Blob([fullHtml], { type: 'text/html' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${lesson.id}.html`;
        a.click();
      });

      // Example Switcher & Playground
      const pgController = initPlayground(
        document.getElementById('lessonPlayground'),
        lesson.examples.basic
      );

      let currentExLevel = 'basic';
      function formatExCode(exObj) {
        let out = '';
        if (exObj.html) out += `<!-- HTML -->\n${exObj.html}\n\n`;
        if (exObj.css) out += `/* CSS */\n${exObj.css}\n\n`;
        if (exObj.js) out += `// JavaScript\n${exObj.js}`;
        return out.trim();
      }

      const exDisplay = document.getElementById('exampleCodeDisplay');
      const exLabel = document.getElementById('exampleCodeLabel');
      exDisplay.innerHTML = highlightCode(formatExCode(lesson.examples.basic));

      document.querySelectorAll('#exampleLevelTabs .filter-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          document.querySelectorAll('#exampleLevelTabs .filter-tab').forEach((t) => t.classList.remove('active'));
          tab.classList.add('active');
          currentExLevel = tab.dataset.level;
          exLabel.textContent = currentExLevel.toUpperCase() + ' Example';
          exDisplay.innerHTML = highlightCode(formatExCode(lesson.examples[currentExLevel]));
        });
      });

      document.getElementById('loadToPgBtn').addEventListener('click', () => {
        pgController.loadCode(lesson.examples[currentExLevel]);
        document.getElementById('sec-playground').scrollIntoView({ behavior: 'smooth' });
      });

      document.getElementById('copyExampleBtn').addEventListener('click', () => {
        navigator.clipboard?.writeText(exDisplay.textContent);
      });

      document.querySelector('.copy-syntax-btn').addEventListener('click', (e) => {
        navigator.clipboard?.writeText(lesson.syntax);
        e.target.textContent = '✅ Copied!';
        setTimeout(() => (e.target.textContent = '📋 Copy'), 1500);
      });

      // Notes auto-save
      document.getElementById('lessonNotesInput').addEventListener('input', (e) => {
        appState.notes[lesson.id] = e.target.value;
        saveState(appState);
      });

      // Prev / Next
      document.getElementById('prevLessonBtn')?.addEventListener('click', () => {
        currentLesson = prevLesson;
        renderLesson(prevLesson);
        renderSidebar(sidebarSearch?.value || '');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      document.getElementById('nextLessonBtn')?.addEventListener('click', () => {
        currentLesson = nextLesson;
        renderLesson(nextLesson);
        renderSidebar(sidebarSearch?.value || '');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      // Quiz Renderer
      renderQuiz(document.getElementById('lessonQuizContainer'), lesson.quiz, lesson.id);

      // TOC Renderer
      if (tocList) {
        const tocItems = [
          ['#sec-intro', '១. សេចក្តីផ្តើម'],
          ['#sec-objectives', '២. គោលបំណង'],
          ['#sec-khmer', '៣. ការពន្យល់ខ្មែរ'],
          ['#sec-syntax', '៤. Syntax'],
          ['#sec-examples', '៥. ឧទាហរណ៍កូដ'],
          ['#sec-output', '៦. លទ្ធផលរំពឹងទុក'],
          ['#sec-playground', '៧. Code Playground'],
          ['#sec-mistakes', '៨. កំហុសឧស្សាហ៍ជួប'],
          ['#sec-exercises', '៩. លំហាត់អនុវត្ត'],
          ['#sec-quiz', '១០. សំណួរត្រួតពិនិត្យ'],
          ['#sec-notes', '១១. កំណត់ត្រា'],
          ['#sec-summary', '១២. សង្ខេប']
        ];
        tocList.innerHTML = tocItems
          .map(([href, label]) => `<li><a href="${href}">${label}</a></li>`)
          .join('');
      }
    }

    renderSidebar();
    renderLesson(currentLesson);
  }

  /* ==========================================================================
     Interactive Quiz System (Inspired by Reference Image 3)
     ========================================================================== */
  function renderQuiz(container, questions, quizId) {
    if (!container || !questions || !questions.length) return;
    let qIndex = 0;
    let score = 0;
    let answered = new Array(questions.length).fill(null);
    let secondsLeft = 300;
    if (container._timerId) clearInterval(container._timerId);

    function formatTime(s) {
      const m = String(Math.floor(s / 60)).padStart(2, '0');
      const sec = String(s % 60).padStart(2, '0');
      return `00 : ${m} : ${sec}`;
    }

    container._timerId = setInterval(() => {
      if (secondsLeft > 0) {
        secondsLeft--;
        const tEl = container.querySelector('#quizTimerVal');
        if (tEl) tEl.textContent = formatTime(secondsLeft);
      } else {
        clearInterval(container._timerId);
      }
    }, 1000);

    function draw() {
      const q = questions[qIndex];
      const chosen = answered[qIndex];

      container.innerHTML = `
        <div class="quiz-card">
          <div class="quiz-top-bar">
            <strong>❓ សំណួរទី ${qIndex + 1} នៃ ${questions.length}</strong>
            <div style="display:flex;gap:0.5rem;align-items:center;">
              <span class="quiz-timer" id="quizTimerVal">⏱️ ${formatTime(secondsLeft)}</span>
              <span class="pill-badge pill-beginner">ពិន្ទុ៖ ${score}/${questions.length}</span>
            </div>
          </div>
          <div class="quiz-nav-pills">
            ${questions
              .map(
                (_, i) =>
                  `<button type="button" class="quiz-nav-pill ${i === qIndex ? 'current' : answered[i] !== null ? 'done' : ''}" data-nav="${i}">${i + 1}</button>`
              )
              .join('')}
          </div>
          <h3 style="margin-bottom:0.75rem;">${escapeHtml(q.q)}</h3>
          <div class="quiz-options-grid">
            ${q.options
              .map((opt, idx) => {
                let cls = 'quiz-option';
                if (chosen !== null) {
                  if (idx === q.answer) cls += ' correct';
                  else if (idx === chosen) cls += ' wrong';
                }
                return `<button type="button" class="${cls}" data-idx="${idx}" ${chosen !== null ? 'disabled' : ''}>
                  <span>${['A', 'B', 'C', 'D'][idx]}.</span>
                  <span>${escapeHtml(opt)}</span>
                </button>`;
              })
              .join('')}
          </div>
          ${
            chosen !== null
              ? `<div class="tip-box"><strong>ការពន្យល់៖</strong> ${escapeHtml(q.explain)}</div>`
              : ''
          }
          <div style="display:flex;justify-content:space-between;margin-top:1rem;">
            <button type="button" class="btn btn-outline btn-sm" id="qPrev" ${qIndex === 0 ? 'disabled' : ''}>← មុន</button>
            ${
              qIndex < questions.length - 1
                ? `<button type="button" class="btn btn-primary btn-sm" id="qNext">បន្ទាប់ →</button>`
                : `<button type="button" class="btn btn-accent btn-sm" id="qFinish">🏆 បញ្ចប់ការប្រឡង</button>`
            }
          </div>
        </div>
      `;

      container.querySelectorAll('.quiz-nav-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
          qIndex = Number(pill.dataset.nav);
          draw();
        });
      });

      container.querySelectorAll('.quiz-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.idx);
          answered[qIndex] = idx;
          if (idx === q.answer) score++;
          appState.quizScores[quizId] = Math.round((score / questions.length) * 100);
          saveState(appState);
          draw();
        });
      });

      container.querySelector('#qPrev')?.addEventListener('click', () => {
        if (qIndex > 0) {
          qIndex--;
          draw();
        }
      });

      container.querySelector('#qNext')?.addEventListener('click', () => {
        if (qIndex < questions.length - 1) {
          qIndex++;
          draw();
        }
      });

      container.querySelector('#qFinish')?.addEventListener('click', () => {
        clearInterval(container._timerId);
        const pct = Math.round((score / questions.length) * 100);
        appState.quizScores[quizId] = pct;
        appState.xp = (appState.xp || 0) + score * 5;
        logActivity(`ប្រឡង ${quizId.toUpperCase()} បានពិន្ទុ ${pct}%`);
        saveState(appState);
        container.innerHTML = `
          <div class="quiz-card" style="text-align:center;">
            <h2>🎉 លទ្ធផលការប្រឡង</h2>
            <p style="font-size:2rem;font-weight:800;color:var(--primary);margin:0.5rem 0;">${score} / ${questions.length} (${pct}%)</p>
            <p>${pct >= 80 ? 'អស្ចារ្យណាស់! អ្នកយល់មេរៀននេះបានយ៉ាងច្បាស់។' : 'សូមព្យាយាមអានមេរៀនឡើងវិញ និងសាកល្បងម្តងទៀត!'}</p>
            <button type="button" class="btn btn-primary" style="margin-top:1rem;" id="qRetry">🔄 ធ្វើតេស្តម្តងទៀត</button>
          </div>
        `;
        container.querySelector('#qRetry').addEventListener('click', () => {
          qIndex = 0;
          score = 0;
          answered = new Array(questions.length).fill(null);
          draw();
        });
      });
    }

    draw();
  }

  /* ==========================================================================
     Homepage Dashboard, Mini Projects, Glossary & FAQ
     ========================================================================== */
  function initHomePage() {
    const htmlLessons = window.KWDA_HTML_LESSONS || [];
    const cssLessons = window.KWDA_CSS_LESSONS || [];
    const jsLessons = window.KWDA_JS_LESSONS || [];
    const all = getAllLessons();

    const htmlDone = htmlLessons.filter((l) => appState.completed.includes(l.id)).length;
    const cssDone = cssLessons.filter((l) => appState.completed.includes(l.id)).length;
    const jsDone = jsLessons.filter((l) => appState.completed.includes(l.id)).length;
    const totalDone = htmlDone + cssDone + jsDone;

    const setVal = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    const setBar = (id, done, total) => {
      const el = document.getElementById(id);
      if (el) el.style.width = `${total ? Math.round((done / total) * 100) : 0}%`;
    };

    setVal('statCompletedLessons', totalDone);
    setVal('statBookmarksCount', appState.bookmarks.length);
    setVal('statQuizAvg', Object.keys(appState.quizScores).length + ' តេស្ត');
    setVal('statXp', (appState.xp || 20) + ' XP');

    setVal('htmlProgText', `${htmlDone}/${htmlLessons.length} មេរៀន`);
    setVal('cssProgText', `${cssDone}/${cssLessons.length} មេរៀន`);
    setVal('jsProgText', `${jsDone}/${jsLessons.length} មេរៀន`);
    setBar('htmlProgBar', htmlDone, htmlLessons.length);
    setBar('cssProgBar', cssDone, cssLessons.length);
    setBar('jsProgBar', jsDone, jsLessons.length);

    // Continue Learning
    const last = appState.lastLesson || { track: 'html', id: 'html-1', title: 'HTML Home' };
    setVal('continueTitle', last.title);
    const contBtn = document.getElementById('continueBtn');
    if (contBtn) contBtn.href = `${getTrackPage(last.track)}?lesson=${last.id}`;

    // Bookmarks list
    const bmList = document.getElementById('bookmarksList');
    if (bmList) {
      if (appState.bookmarks.length === 0) {
        bmList.innerHTML = `<p style="color:var(--text-light);font-size:0.88rem;">មិនទាន់មានមេរៀនដែលបានរក្សាទុកទេ។ ចុច 📑 ក្នុងមេរៀនណាមួយដើម្បីរក្សាទុក។</p>`;
      } else {
        bmList.innerHTML = appState.bookmarks
          .map((id) => {
            const l = all.find((x) => x.id === id);
            if (!l) return '';
            return `<a class="search-result-item" href="${getTrackPage(l.track)}?lesson=${l.id}">
              <span>${l.icon} ${escapeHtml(l.title)}</span>
              <span class="search-result-badge badge-${l.track}">${l.track.toUpperCase()}</span>
            </a>`;
          })
          .join('');
      }
    }

    // Home Playground
    const homePg = document.getElementById('homePlayground');
    const pgCtrl = initPlayground(homePg, {
      html: `<div class="welcome-card">\n  <h2>សួស្តី Angkor Web Academy! 🚀</h2>\n  <p>សាកល្បងកែប្រែកូដ HTML, CSS, JavaScript នៅទីនេះ</p>\n  <button id="hiBtn">ចុចសួស្តី</button>\n</div>`,
      css: `.welcome-card { padding: 20px; border-radius: 12px; background: linear-gradient(135deg, #2563eb, #7c3aed); color: white; font-family: sans-serif; text-align: center; }\nbutton { margin-top: 10px; padding: 8px 16px; border: none; border-radius: 6px; background: #10b981; color: white; font-weight: bold; cursor: pointer; }`,
      js: `document.getElementById("hiBtn").onclick = () => {\n  console.log("ជោគជ័យ! អ្នកបានដំណើរការ JavaScript!");\n  alert("សួស្តីអ្នកសរសេរកូដវ័យក្មេង!");\n};`
    });

    // Mini Projects
    const projGrid = document.getElementById('projectsGrid');
    const extras = window.KWDA_EXTRAS;
    if (projGrid && extras) {
      function renderProjects(cat = 'ALL') {
        const list = cat === 'ALL' ? extras.projects : extras.projects.filter((p) => p.category === cat);
        projGrid.innerHTML = list
          .map(
            (p) => `
          <div class="card card-hover">
            <div class="card-header">
              <span class="pill-badge pill-beginner">${p.category}</span>
            </div>
            <h3 style="margin-bottom:0.35rem;">${escapeHtml(p.title)}</h3>
            <p style="font-size:0.85rem;color:var(--primary);font-weight:600;margin-bottom:0.5rem;">${escapeHtml(p.khTitle)}</p>
            <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:0.75rem;">${escapeHtml(p.desc)}</p>
            <details style="margin-bottom:0.75rem;font-size:0.84rem;">
              <summary style="cursor:pointer;font-weight:600;">📋 លក្ខខណ្ឌ & ជំហានអនុវត្ត</summary>
              <ul style="padding-left:1.2rem;margin-top:0.4rem;">
                ${p.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
              </ul>
            </details>
            <button type="button" class="btn btn-primary btn-sm try-proj-btn" data-id="${p.id}">⚡ សាកល្បងកូដ Project</button>
          </div>`
          )
          .join('');

        projGrid.querySelectorAll('.try-proj-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const found = extras.projects.find((x) => x.id === btn.dataset.id);
            if (found && pgCtrl) {
              pgCtrl.loadCode(found.code);
              document.getElementById('playgroundSection')?.scrollIntoView({ behavior: 'smooth' });
            }
          });
        });
      }

      renderProjects('ALL');
      document.querySelectorAll('#projectFilterTabs .filter-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          document.querySelectorAll('#projectFilterTabs .filter-tab').forEach((t) => t.classList.remove('active'));
          tab.classList.add('active');
          renderProjects(tab.dataset.cat);
        });
      });
    }

    // Glossary
    const glossaryGrid = document.getElementById('glossaryGrid');
    if (glossaryGrid && extras) {
      glossaryGrid.innerHTML = extras.glossary
        .map(
          (g) => `
        <div class="card">
          <h4 style="color:var(--primary);margin-bottom:0.35rem;">${escapeHtml(g.term)}</h4>
          <p style="font-size:0.88rem;color:var(--text-muted);">${escapeHtml(g.kh)}</p>
        </div>`
        )
        .join('');
    }

    // FAQ
    const faqList = document.getElementById('faqList');
    if (faqList && extras) {
      faqList.innerHTML = extras.faq
        .map(
          (f) => `
        <details class="card" style="margin-bottom:0.75rem;cursor:pointer;">
          <summary style="font-weight:700;">❓ ${escapeHtml(f.q)}</summary>
          <p style="margin-top:0.65rem;color:var(--text-muted);">${escapeHtml(f.a)}</p>
        </details>`
        )
        .join('');
    }

    // Streak Days
    const streakRow = document.getElementById('streakDaysRow');
    if (streakRow) {
      const activeDays = appState.streakDays || [];
      streakRow.querySelectorAll('.streak-day').forEach((el) => {
        const day = el.textContent.trim().slice(-3);
        if (activeDays.includes(day)) el.classList.add('active');
      });
    }

    // Recent Activities
    const recentList = document.getElementById('recentActivitiesList');
    if (recentList) {
      const rec = appState.recent || [];
      recentList.innerHTML = rec.length
        ? rec.map((r) => `<li>${escapeHtml(r.text)} <small style="opacity:0.7;">(${r.time})</small></li>`).join('')
        : '<li>មិនទាន់មានសកម្មភាពថ្មីៗនៅឡើយទេ — ចាប់ផ្តើមរៀនមេរៀនដំបូង!</li>';
    }

    // Badges
    const badgesRow = document.getElementById('badgesRow');
    if (badgesRow) {
      const badges = [
        { name: 'HTML Explorer', icon: '🌐', unlocked: htmlDone >= 1 },
        { name: 'CSS Designer', icon: '🎨', unlocked: cssDone >= 1 },
        { name: 'JS Ninja', icon: '⚡', unlocked: jsDone >= 1 },
        { name: 'Quiz Master', icon: '🏆', unlocked: Object.keys(appState.quizScores).length >= 1 }
      ];
      badgesRow.innerHTML = badges
        .map((b) => `<span class="badge-chip ${b.unlocked ? 'unlocked' : ''}">${b.icon} ${b.name} ${b.unlocked ? '✓' : '🔒'}</span>`)
        .join('');
    }

    // Export / Import Progress
    document.getElementById('exportProgressBtn')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(appState, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'kwda-progress.json';
      a.click();
    });

    document.getElementById('importProgressInput')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          appState = { ...defaultState, ...parsed };
          saveState(appState);
          location.reload();
        } catch {
          alert('ឯកសារ JSON មិនត្រឹមត្រូវ!');
        }
      };
      reader.readAsText(file);
    });

    // Certificate Generator
    document.getElementById('generateCertBtn')?.addEventListener('click', () => {
      const name = document.getElementById('certNameInput')?.value.trim() || 'សិស្សឆ្នើម';
      const course = document.getElementById('certCourseSelect')?.value || 'HTML5';
      const box = document.getElementById('certPreviewBox');
      if (!box) return;
      box.innerHTML = `
        <div class="certificate-preview">
          <p style="font-size:0.85rem;letter-spacing:0.1em;color:var(--primary);font-weight:700;">ANGKOR WEB ACADEMY</p>
          <h2 style="font-size:1.75rem;margin:0.5rem 0;">🎓 វិញ្ញាបនបត្របញ្ជាក់ការសិក្សា</h2>
          <p>សូមប្រគល់វិញ្ញាបនបត្រនេះជូន</p>
          <h3 style="font-size:1.5rem;color:var(--secondary);margin:0.5rem 0;">${escapeHtml(name)}</h3>
          <p>ដែលបានបញ្ចប់វគ្គសិក្សា <strong>${escapeHtml(course)}</strong> ដោយជោគជ័យ</p>
          <p style="margin-top:1rem;font-size:0.85rem;color:var(--text-light);">កាលបរិច្ឆេទ៖ ${new Date().toLocaleDateString()}</p>
        </div>
      `;
    });
  }

  /* ==========================================================================
     Bootstrap Application
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileNav();
    initGlobalSearch();

    const pageType = document.body.dataset.page;
    if (pageType === 'home') initHomePage();
    if (pageType === 'html' || pageType === 'css' || pageType === 'js') {
      initTutorialPage(pageType);
    }
  });
})();
