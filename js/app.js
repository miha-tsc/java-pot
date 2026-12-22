/* =========================================================
   JAVA POT — Učenje Jave v slogu VS Code
   Načini: learn (učne ure) · drill (vaja ukazov) · tasks (celotne vaje)
   ========================================================= */

const LS_KEY = "javaPot_v1";

// ---------- Stanje ----------
let state = loadState();
let mode = "learn";          // learn | drill | tasks
let activeTaskId = null;
let currentLessonId = null;
let drillSession = null;     // { drills:[], idx, score, sectionName }
let drafts = state.drafts || {};

function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem(LS_KEY));
    if (s && typeof s === "object") return Object.assign(defaultState(), s);
  } catch (e) { /* ignore */ }
  return defaultState();
}
function defaultState() {
  return { progress: {}, learned: {}, drills: {}, xp: 0, quizBest: 0, drafts: {}, ai: { provider: "", key: "", model: "" } };
}
function saveState() {
  state.drafts = drafts;
  localStorage.setItem(LS_KEY, JSON.stringify(state));
}

function taskStatus(id) { return (state.progress[id] && state.progress[id].status) || ""; }
function setTaskStatus(id, st) {
  state.progress[id] = state.progress[id] || {};
  state.progress[id].status = st;
  saveState();
}
function addXP(n) {
  state.xp = Math.max(0, state.xp + n);
  saveState();
  updateStatusBar();
  updateProgressUI();
}

// ---------- DOM pomočniki ----------
const $ = (sel) => document.querySelector(sel);
function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}
function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// ---------- Sintaktarna označevanje kode ----------
const JAVA_KEYWORDS = /\b(public|private|protected|class|static|void|new|return|if|else|switch|case|default|break|continue|for|while|do|import|package|this|super|null|true|false|instanceof|try|catch|finally|throw|throws|abstract|final|extends|implements|interface|enum)\b/;
const JAVA_TYPES = /\b(int|double|float|long|short|byte|char|boolean|String|Math|System|Scanner|Locale|Object)\b/;

function highlightJava(code) {
  const out = [];
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*")|('(?:[^'\\\n]|\\.)*')|(\b\d+(?:\.\d+)?[fFdDlL]?\b)|([A-Za-z_$][A-Za-z0-9_$]*)/g;
  let last = 0, m;
  while ((m = re.exec(code)) !== null) {
    if (m.index > last) out.push(escapeHtml(code.slice(last, m.index)));
    const tok = m[0];
    if (m[1]) out.push('<span class="tok-comment">' + escapeHtml(tok) + "</span>");
    else if (m[2] || m[3]) out.push('<span class="tok-str">' + escapeHtml(tok) + "</span>");
    else if (m[4]) out.push('<span class="tok-num">' + escapeHtml(tok) + "</span>");
    else {
      if (JAVA_KEYWORDS.test(tok)) out.push('<span class="tok-kw">' + escapeHtml(tok) + "</span>");
      else if (JAVA_TYPES.test(tok)) out.push('<span class="tok-type">' + escapeHtml(tok) + "</span>");
      else if (/^[A-Z]/.test(tok)) out.push('<span class="tok-type">' + escapeHtml(tok) + "</span>");
      else if (code[re.lastIndex] === "(") out.push('<span class="tok-fn">' + escapeHtml(tok) + "</span>");
      else out.push(escapeHtml(tok));
    }
    last = re.lastIndex;
  }
  out.push(escapeHtml(code.slice(last)));
  return out.join("");
}

// =========================================================
//  NAČINI (MODE)
// =========================================================
function setMode(m) {
  mode = m;
  document.querySelectorAll(".act-btn[data-mode]").forEach(b => b.classList.toggle("active", b.dataset.mode === m));
  $("#viewTasks").style.display = m === "tasks" ? "flex" : "none";
  $("#viewLearn").style.display = m === "learn" ? "flex" : "none";
  $("#viewDrill").style.display = m === "drill" ? "flex" : "none";
  renderSidebar();
  updateStatusBar();
  if (m === "tasks") showWelcome();
  if (m === "learn" && !currentLessonId) renderLearnIntro();
  if (m === "drill" && !drillSession) renderDrillIntro();
}

// =========================================================
//  RAZISKOVALEC (sidebar) — prikaz glede na način
// =========================================================
let sectionCollapsed = {};
let searchFilter = "";

function renderSidebar() {
  const tree = $("#tree");
  tree.innerHTML = "";
  const filter = searchFilter.trim().toLowerCase();
  if (mode === "tasks") buildTasksTree(tree, filter);
  else if (mode === "learn") buildLessonsTree(tree, filter);
  else buildDrillsTree(tree, filter);
  updateProgressUI();
}

function makeSectionHeader(name, secKey, count) {
  const collapsed = sectionCollapsed[secKey] && !searchFilter;
  const title = el("div", "section-title" + (collapsed ? " collapsed" : ""),
    '<span class="arrow">▼</span> ' + escapeHtml(name) +
    ' <span style="color:#6d6d6d;font-weight:400">(' + count + ")</span>");
  title.onclick = () => { sectionCollapsed[secKey] = !sectionCollapsed[secKey]; renderSidebar(); };
  return title;
}

function taskFileName(t) { return t.fname || ("Naloga" + t.id + ".java"); }
function taskNum(t) { return t.num !== undefined ? t.num : String(t.id); }

function makeSectorHeader(name, secKey, count) {
  const collapsed = sectionCollapsed[secKey] && !searchFilter;
  const title = el("div", "sector-title" + (collapsed ? " collapsed" : ""),
    '<span class="arrow">▼</span> 📁 ' + escapeHtml(name) +
    ' <span style="color:#6d6d6d;font-weight:400">(' + count + ")</span>");
  title.onclick = () => { sectionCollapsed[secKey] = !sectionCollapsed[secKey]; renderSidebar(); };
  return title;
}

function buildTasksTree(tree, filter) {
  const sectors = (typeof SECTORS !== "undefined" && SECTORS.length) ? SECTORS : [{ id: "_", name: "Naloge" }];
  sectors.forEach(sector => {
    const secs = SECTIONS.filter(s => (s.sector || "_") === sector.id);
    if (!secs.length) return;
    const sectorDiv = el("div", "tree-sector");
    const sectorCount = TASKS.filter(t => secs.some(s => s.id === t.section)).length;
    sectorDiv.appendChild(makeSectorHeader(sector.name, "sector_" + sector.id, sectorCount));
    const sectorCollapsed = sectionCollapsed["sector_" + sector.id] && !filter;
    const sectorBody = el("div", "sector-body" + (sectorCollapsed ? " hidden" : ""));
    secs.forEach(sec => {
      const tasks = TASKS.filter(t => t.section === sec.id)
        .filter(t => !filter || (t.title + " " + t.desc).toLowerCase().includes(filter));
      if (filter && tasks.length === 0) return;
      const secDiv = el("div", "tree-section");
      secDiv.appendChild(makeSectionHeader(sec.name, "ts_" + sec.id, TASKS.filter(t => t.section === sec.id).length));
      const collapsed = sectionCollapsed["ts_" + sec.id] && !filter;
      const list = el("div", "section-tasks" + (collapsed ? " hidden" : ""));
      tasks.forEach(t => {
        const st = taskStatus(t.id);
        const item = el("div", "task-item" + (t.id === activeTaskId ? " active" : ""));
        const statusHtml = st === "done"
          ? '<span class="status done" title="Opravljeno">✓</span>'
          : st === "attempted" ? '<span class="status attempted" title="Poskuseno">◐</span>'
          : st === "solution" ? '<span class="status attempted" title="Ogled rešitve">👁</span>'
          : '<span class="status" style="color:#555">○</span>';
        item.innerHTML = '<span class="file-icon" style="color:#519aba">J</span>' +
          '<span class="num">' + escapeHtml(taskNum(t)) + ".</span>" +
          '<span class="t-title">' + escapeHtml(t.title) + "</span>" + statusHtml;
        item.onclick = () => openTask(t.id);
        list.appendChild(item);
      });
      secDiv.appendChild(list);
      sectorBody.appendChild(secDiv);
    });
    sectorDiv.appendChild(sectorBody);
    tree.appendChild(sectorDiv);
  });
  // razdelki brez sektorja (varovalka)
  SECTIONS.filter(s => !s.sector).forEach(sec => {
    const tasks = TASKS.filter(t => t.section === sec.id);
    if (!tasks.length) return;
    const secDiv = el("div", "tree-section");
    secDiv.appendChild(makeSectionHeader(sec.name, "ts_" + sec.id, tasks.length));
    const list = el("div", "section-tasks");
    tasks.forEach(t => {
      const st = taskStatus(t.id);
      const item = el("div", "task-item" + (t.id === activeTaskId ? " active" : ""));
      item.innerHTML = '<span class="file-icon" style="color:#519aba">J</span>' +
        '<span class="num">' + escapeHtml(taskNum(t)) + ".</span>" +
        '<span class="t-title">' + escapeHtml(t.title) + "</span>";
      item.onclick = () => openTask(t.id);
      list.appendChild(item);
    });
    secDiv.appendChild(list);
    tree.appendChild(secDiv);
  });
}

function buildLessonsTree(tree, filter) {
  LESSON_SECTIONS.forEach(sec => {
    const lessons = LESSONS.filter(l => l.section === sec.id)
      .filter(l => !filter || (l.title + " " + l.content).toLowerCase().includes(filter));
    if (filter && lessons.length === 0) return;
    const secDiv = el("div", "tree-section");
    secDiv.appendChild(makeSectionHeader(sec.name, "ls_" + sec.id, LESSONS.filter(l => l.section === sec.id).length));
    const collapsed = sectionCollapsed["ls_" + sec.id] && !filter;
    const list = el("div", "section-tasks" + (collapsed ? " hidden" : ""));
    lessons.forEach(l => {
      const learned = !!state.learned[l.id];
      const item = el("div", "task-item" + (l.id === currentLessonId ? " active" : ""));
      item.innerHTML = '<span class="file-icon" style="color:#c586c0">📖</span>' +
        '<span class="t-title">' + escapeHtml(l.title) + "</span>" +
        (learned ? '<span class="status done" title="Naučeno">✓</span>' : '<span class="status" style="color:#555">○</span>');
      item.onclick = () => openLesson(l.id);
      list.appendChild(item);
    });
    secDiv.appendChild(list);
    tree.appendChild(secDiv);
  });
}

function buildDrillsTree(tree, filter) {
  DRILL_SECTIONS.forEach(sec => {
    const drills = DRILLS.filter(d => d.section === sec.id)
      .filter(d => !filter || (d.prompt + " " + d.answer).toLowerCase().includes(filter));
    if (filter && drills.length === 0) return;
    const secDiv = el("div", "tree-section");
    const title = makeSectionHeader(sec.name, "ds_" + sec.id, DRILLS.filter(d => d.section === sec.id).length);
    const startAll = el("span", "", "");
    startAll.style.cssText = "margin-left:auto;color:#3794ff;font-size:11px;cursor:pointer";
    startAll.textContent = "▶ vajaj na voljo";
    startAll.onclick = (e) => { e.stopPropagation(); startDrillSession(sec.id); };
    title.appendChild(startAll);
    secDiv.appendChild(title);
    const collapsed = sectionCollapsed["ds_" + sec.id] && !filter;
    const list = el("div", "section-tasks" + (collapsed ? " hidden" : ""));
    drills.forEach(d => {
      const done = !!state.drills[d.id];
      const item = el("div", "task-item" + (drillSession && drillSession.current && drillSession.current.id === d.id ? " active" : ""));
      item.innerHTML = '<span class="file-icon" style="color:#4ec9b0">⌨</span>' +
        '<span class="t-title">' + escapeHtml(d.prompt.length > 60 ? d.prompt.slice(0, 57) + "…" : d.prompt) + "</span>" +
        (done ? '<span class="status done" title="Uobljeno">✓</span>' : '<span class="status" style="color:#555">○</span>');
      item.onclick = () => startDrillSession(sec.id, d.id);
      list.appendChild(item);
    });
    secDiv.appendChild(list);
    tree.appendChild(secDiv);
  });
}

function updateProgressUI() {
  let txt = "", pct = 0;
  if (mode === "tasks") {
    const done = TASKS.filter(t => taskStatus(t.id) === "done").length;
    pct = Math.round((done / TASKS.length) * 100);
    txt = done + " / " + TASKS.length + " nalog opravljenih (" + pct + "%)";
  } else if (mode === "learn") {
    const done = LESSONS.filter(l => state.learned[l.id]).length;
    pct = Math.round((done / LESSONS.length) * 100);
    txt = "Naučenih ur: " + done + " / " + LESSONS.length + " (" + pct + "%)";
  } else {
    const done = DRILLS.filter(d => state.drills[d.id]).length;
    pct = Math.round((done / DRILLS.length) * 100);
    txt = "Uobljenih ukazov: " + done + " / " + DRILLS.length + " (" + pct + "%)";
  }
  $("#progressText").textContent = txt;
  $("#progressFill").style.width = pct + "%";
}

// =========================================================
//  NAČIN 1: UČNE URE
// =========================================================
function renderLearnIntro() {
  currentLessonId = null;
  $("#lessonFooter").style.display = "none";
  const sc = $("#lessonScroll");
  sc.innerHTML = "";
  const w = el("div", "intro-screen");
  w.innerHTML =
    "<div class='logo'>📚</div>" +
    "<h1>Učne ure</h1>" +
    "<p>Tu se naučiš vse ukaze in snov po vrstah: od strukture programa in izpisa, prek spremenljivk, Scannerja in aritmetike, do pogojnih stavkov, zank in razreda Math.</p>" +
    "<p style='color:#8a8a8a'>Izberi uro v raziskovalcu levo. Ko jo prebereš in razumeš primerе, jo označi kot naučeno (+10 XP).</p>" +
    "<p><button class='btn' onclick=\"setMode('drill')\">⌨️ Zapravljam: preidi na Vajo ukazov</button></p>";
  sc.appendChild(w);
  renderSidebar();
}

function openLesson(id) {
  currentLessonId = id;
  const l = LESSONS.find(x => x.id === id);
  if (!l) return;
  const sc = $("#lessonScroll");
  sc.innerHTML = "";
  sc.appendChild(el("div", "lesson-section-label", escapeHtml((LESSON_SECTIONS.find(s => s.id === l.section) || {}).name || "")));
  sc.appendChild(el("div", "lesson-title", "📖 " + escapeHtml(l.title)));
  const content = el("div", "lesson-content");
  content.textContent = l.content;
  sc.appendChild(content);

  (l.examples || []).forEach(ex => {
    const block = el("div", "example-block");
    block.appendChild(el("div", "ex-head", "<span>PRIMER KODE</span>"));
    const pre = el("pre");
    pre.innerHTML = highlightJava(ex.code);
    block.appendChild(pre);
    if (ex.note) block.appendChild(el("div", "ex-note", "💡 " + escapeHtml(ex.note)));
    sc.appendChild(block);
  });

  // noga: označi naučeno + navigacija
  const footer = $("#lessonFooter");
  footer.style.display = "flex";
  footer.innerHTML = "";
  const learned = !!state.learned[id];
  const markBtn = el("button", "btn " + (learned ? "secondary" : "success"), learned ? "✓ Naučeno (želiš razbluditi?)" : "✓ Označi kot naučeno (+10 XP)");
  markBtn.onclick = () => {
    if (!state.learned[id]) {
      state.learned[id] = true;
      addXP(10);
      termLineSafe("ok", "📚 Ura označena kot naučena: " + l.title + " · +10 XP");
    } else {
      delete state.learned[id];
      addXP(-10);
    }
    saveState();
    renderSidebar();
    openLesson(id); // osveži gumb
  };
  footer.appendChild(markBtn);

  const idx = LESSONS.findIndex(x => x.id === id);
  const prevBtn = el("button", "btn secondary", "← Prejšnja ura");
  prevBtn.disabled = idx <= 0;
  prevBtn.onclick = () => openLesson(LESSONS[idx - 1].id);
  footer.appendChild(prevBtn);
  const nextBtn = el("button", "btn secondary", "Naslednja ura →");
  nextBtn.disabled = idx >= LESSONS.length - 1;
  nextBtn.onclick = () => openLesson(LESSONS[idx + 1].id);
  footer.appendChild(nextBtn);

  const drillBtn = el("button", "btn", "⌨️ Vajaj te ukaze");
  drillBtn.onclick = () => setMode("drill");
  footer.appendChild(drillBtn);

  renderSidebar();
  updateStatusBar();
  sc.scrollTop = 0;
}

function termLineSafe(cls, html) {
  // terminal je v načinu tasks; sporočilo outimo v statusno vrstico, če ni viden
  const p = $("#panelTerminal");
  if (p && $("#viewTasks").style.display !== "none") {
    const d = el("div", "line " + cls, html);
    p.appendChild(d);
    p.scrollTop = p.scrollHeight;
  }
}

// =========================================================
//  NAČIN 2: VAJA POSAMEZNIH UKAZOV (drill)
// =========================================================
function renderDrillIntro() {
  drillSession = null;
  $("#drillHead").style.display = "none";
  $("#drillPromptBox").style.display = "none";
  $("#drillEditor").style.display = "none";
  $("#drillFeedback").style.display = "none";
  let intro = $("#drillIntro");
  if (!intro) {
    intro = el("div", "intro-screen");
    intro.id = "drillIntro";
    $("#viewDrill").appendChild(intro);
  }
  intro.style.display = "flex";
  const done = DRILLS.filter(d => state.drills[d.id]).length;
  intro.innerHTML =
    "<div class='logo'>⌨️</div>" +
    "<h1>Vaja posameznih ukazov</h1>" +
    "<p>Tu vadiš posamezne ukaze in sintakso: izpišeš, deklariraš spremenljivke, bereš s Scannerja, računaš, pogojuješ in uporabljaš Math. Vsak ukaz napišeš SAM/sama v okno in ga preveriš.</p>" +
    "<p style='color:#8a8a8a'>Klikni posamezen ukaz v raziskovalcu levo ali zaženi polno vajo za celo kategorijo. Uobljen ukaz = ✓ · +5 XP.</p>" +
    "<p><button class='btn' onclick='startDrillSession(\"d_izpis\")'>▶ Zaženi vajo: Izpis</button> " +
    "<button class='btn secondary' onclick='openQuiz()'>🧠 Klasični kviz</button></p>" +
    "<p style='font-size:12px'>Uobljenih ukazov: " + done + " / " + DRILLS.length + "</p>";
  renderSidebar();
}

function startDrillSession(sectionId, startDrillId) {
  let drills = shuffle(DRILLS.filter(d => d.section === sectionId));
  if (startDrillId) {
    const i = drills.findIndex(d => d.id === startDrillId);
    if (i > 0) drills = drills.slice(i).concat(drills.slice(0, i));
  }
  drillSession = { drills, idx: 0, score: 0, sectionName: (DRILL_SECTIONS.find(s => s.id === sectionId) || {}).name || "" };
  $("#drillIntro").style.display = "none";
  $("#drillHead").style.display = "flex";
  $("#drillPromptBox").style.display = "block";
  $("#drillEditor").style.display = "flex";
  $("#drillFeedback").style.display = "block";
  $("#drillFeedback").innerHTML = "";
  $("#drillInput").value = "";
  refreshDrillHighlight();
  renderDrillQuestion();
  renderSidebar();
}

function renderDrillQuestion() {
  if (!drillSession) return;
  const s = drillSession;
  if (s.idx >= s.drills.length) return endDrillSession();
  const d = s.current = s.drills[s.idx];
  $("#drillHead").innerHTML =
    "<b style='color:#fff'>" + escapeHtml(s.sectionName) + "</b>" +
    "<span style='color:#8a8a8a'>Vaja " + (s.idx + 1) + " / " + s.drills.length + "</span>" +
    "<span style='color:#4ec9b0'>Pravilno: " + s.score + "</span>" +
    "<span class='spacer' style='flex:1'></span>" +
    "<button class='btn secondary' onclick='renderDrillIntro()'>✕ Končaj vajo</button>";
  $("#drillPrompt").innerHTML = "<b style='color:#dcdcaa'>NALOG:</b> " + escapeHtml(d.prompt);
  $("#drillInput").value = "";
  refreshDrillHighlight();
  $("#drillInput").focus();
  $("#drillFeedback").innerHTML = "";
}

function checkDrill() {
  if (!drillSession) return;
  const d = drillSession.current;
  const answer = $("#drillInput").value;
  const fb = $("#drillFeedback");
  let ok = false;
  try { ok = new RegExp(d.re).test(answer); } catch (e) { ok = false; }
  if (ok) {
    drillSession.score++;
    const first = !state.drills[d.id];
    state.drills[d.id] = true;
    saveState();
    if (first) addXP(5);
    fb.innerHTML = "<div class='line ok'>✓ PRAVILNO! " + (first ? "+5 XP" : "") + "</div>" +
      "<div class='line dim'>Referenčna oblika:</div><div class='line info'></div>";
    const pre = el("pre");
    pre.style.cssText = "background:#1a1a1a;border:1px solid #3c3c3c;border-radius:4px;padding:8px 10px;margin:4px 0 8px;font-family:var(--font-code);font-size:12.5px;white-space:pre-wrap;color:#d4d4d4;";
    pre.innerHTML = highlightJava(d.answer);
    fb.appendChild(pre);
    const next = el("button", "btn success", drillSession.idx + 1 >= drillSession.drills.length ? "Zaključi vajo →" : "Naslednji ukaz →");
    next.onclick = () => { drillSession.idx++; renderDrillQuestion(); };
    fb.appendChild(next);
    renderSidebar();
  } else {
    fb.innerHTML = "<div class='line bad'>✗ Ni pravilno. Tvoj zapis ne ustreza zahtevani obliki.</div>" +
      "<div class='line warn'>💡 Namig: " + escapeHtml(d.hint) + "</div>" +
      "<div class='line dim'>Primer pravilne oblike (šele če si zagoren/a):</div>";
    const pre = el("pre");
    pre.style.cssText = "background:#1a1a1a;border:1px solid #3c3c3c;border-radius:4px;padding:8px 10px;margin:4px 0 8px;font-family:var(--font-code);font-size:12.5px;white-space:pre-wrap;color:#999;";
    pre.innerHTML = highlightJava(d.answer);
    fb.appendChild(pre);
  }
  fb.scrollTop = fb.scrollHeight;
}

function skipDrill() {
  if (!drillSession) return;
  drillSession.idx++;
  renderDrillQuestion();
  renderSidebar();
}

function endDrillSession() {
  const s = drillSession;
  drillSession = null;
  $("#drillHead").style.display = "none";
  $("#drillPromptBox").style.display = "none";
  $("#drillEditor").style.display = "none";
  $("#drillFeedback").style.display = "none";
  const intro = $("#drillIntro");
  intro.style.display = "flex";
  intro.innerHTML =
    "<div class='logo'>🏁</div>" +
    "<h1>Vaja končana!</h1>" +
    "<p>Kategorija: <b>" + escapeHtml(s.sectionName) + "</b><br>Pravilni odgovori: <b>" + s.score + " / " + s.drills.length + "</b></p>" +
    "<p><button class='btn' onclick='renderDrillIntro()'>→ Nazaj na kategorije</button></p>";
  renderSidebar();
}

// =========================================================
//  NAČIN 3: CELOTNE VAJE (34 nalog)
// =========================================================
function openTask(id) {
  activeTaskId = id;
  const t = TASKS.find(x => x.id === id);
  if (!t) return;

  const w = $("#welcome"); if (w) w.style.display = "none";
  $("#breadcrumbs").style.display = "flex";
  $("#taskPanel").style.display = "block";
  $("#actionBar").style.display = "flex";
  $("#editorWrap").style.display = "flex";
  $("#bottomPanel").style.display = "flex";
  const tab = $("#tabLabel"); tab.style.display = "flex"; tab.textContent = taskFileName(t);
  $("#taskTitle").textContent = taskFileName(t) + " — " + t.title;
  $("#taskDescTitle").textContent = t.title;
  $("#checkCount").textContent = "";

  $("#taskDesc").textContent = t.desc;
  $("#theoryBody").textContent = t.theory;
  $("#theoryDetails").open = false;
  const hintsList = $("#hintsBody");
  hintsList.innerHTML = "";
  (t.hints || []).forEach(h => {
    const li = el("li"); li.textContent = h; hintsList.appendChild(li);
  });
  $("#hintsDetails").open = false;

  const saved = drafts[t.id];
  setEditorValue(saved !== undefined ? saved : t.starter);

  $("#panelTerminal").innerHTML = "";
  $("#panelAI").innerHTML = '<div class="line dim">AI pregled še ni na voljo. Odpri Nastavitve (⚙) in vpiši API ključ, ali pa uporabi samo lokalna preverjanja.</div>';
  $("#panelSolution").innerHTML = "";
  switchPanel("terminal");

  renderSidebar();
  updateStatusBar();
  syncScroll();
}

// ---------- Drill editor (vaja ukazov) ----------
function refreshDrillHighlight() {
  $("#drillHl").innerHTML = highlightJava($("#drillInput").value) + "\n";
}
function syncDrillScroll() {
  $("#drillHl").scrollTop = $("#drillInput").scrollTop;
  $("#drillHl").scrollLeft = $("#drillInput").scrollLeft;
}
function handleDrillKey(e) {
  if (e.key === "Tab") {
    e.preventDefault();
    const ta = $("#drillInput");
    const s = ta.selectionStart, en = ta.selectionEnd;
    ta.value = ta.value.slice(0, s) + "    " + ta.value.slice(en);
    ta.selectionStart = ta.selectionEnd = s + 4;
    refreshDrillHighlight();
  }
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); checkDrill(); }
}

// ---------- Editor ----------
const codeInput = () => $("#codeInput");
const hlLayer = () => $("#hlLayer");

function setEditorValue(code) {
  codeInput().value = code;
  refreshHighlight();
}
function refreshHighlight() {
  hlLayer().innerHTML = highlightJava(codeInput().value) + "\n";
  updateLineNumbers();
}
function updateLineNumbers() {
  const lines = codeInput().value.split("\n").length;
  let s = "";
  for (let i = 1; i <= lines; i++) s += i + "\n";
  $("#lineNumbers").textContent = s;
}
function syncScroll() {
  hlLayer().scrollTop = codeInput().scrollTop;
  hlLayer().scrollLeft = codeInput().scrollLeft;
  $("#lineNumbers").scrollTop = codeInput().scrollTop;
}

function saveDraft() {
  if (activeTaskId === null) return;
  drafts[activeTaskId] = codeInput().value;
  saveState();
}

function handleEditorKey(e) {
  if (e.key === "Tab") {
    e.preventDefault();
    const ta = codeInput();
    const s = ta.selectionStart, en = ta.selectionEnd;
    ta.value = ta.value.slice(0, s) + "    " + ta.value.slice(en);
    ta.selectionStart = ta.selectionEnd = s + 4;
    refreshHighlight(); saveDraft();
  }
  if ((e.ctrlKey || e.metaKey) && e.key === "s") { e.preventDefault(); saveDraft(); termLine("dim", "Draft shranjen. 💾"); }
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); runChecks(); }
}

// ---------- Terminal panel ----------
function switchPanel(name) {
  document.querySelectorAll(".panel-tab").forEach(t => t.classList.toggle("active", t.dataset.panel === name));
  document.querySelectorAll(".panel-body").forEach(b => b.classList.toggle("active", b.id === "panel" + cap(name)));
}
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

function termLine(cls, html) {
  const p = $("#panelTerminal");
  const d = el("div", "line " + cls, html);
  p.appendChild(d);
  p.scrollTop = p.scrollHeight;
  return d;
}

// ---------- Lokalna preverjanja ----------
function runChecks() {
  if (activeTaskId === null) return;
  const t = TASKS.find(x => x.id === activeTaskId);
  const code = codeInput().value;
  switchPanel("terminal");
  termLine("info", "<span class='tag'>══ Preverjanje " + taskFileName(t) + " ══</span>");

  let passed = 0;
  const totalChecks = t.checks.length;
  const results = t.checks.map(c => {
    let ok = false;
    try {
      const re = new RegExp(c.re, c.flags || "");
      ok = re.test(code);
    } catch (e) { ok = false; }
    if (ok) passed++;
    return { label: c.l, ok };
  });

  results.forEach(r => {
    termLine("check-row " + (r.ok ? "pass" : "fail"),
      '<span class="mark">' + (r.ok ? "✓" : "✗") + "</span>" + escapeHtml(r.label));
  });
  $("#checkCount").textContent = passed + "/" + totalChecks;

  const hasClass = /class\s+\w+/.test(code);
  const hasMain = /public\s+static\s+void\s+main\s*\(\s*String\s*\[\]\s*\w*\s*\)/.test(code);
  const braces = (code.match(/{/g) || []).length - (code.match(/}/g) || []).length;
  if (!hasClass) termLine("bad", "⚠ V kodi ni razreda (class). Java zahteva vsaj en razred.");
  if (hasClass && !hasMain) termLine("bad", "⚠ Manjka main metoda: public static void main(String[] args)");
  if (braces !== 0) termLine("bad", "⚠ Neustrezena števila oklepajov { } (razlika: " + braces + ").");
  if (hasClass && hasMain && braces === 0 && passed === totalChecks) {
    termLine("ok", "<span class='tag'>✓ VSE KROJNO!</span> Struktura kode je pravilna in vsi pogoji so izpolnjeni.");
  } else if (passed > 0) {
    termLine("warn", (totalChecks - passed) + " od " + totalChecks + " pogojev še ni izpolnjenih. Preberi spodaj in poskusi znova.");
  }

  const prev = taskStatus(t.id);
  if (passed === totalChecks && hasClass && hasMain && braces === 0) {
    if (prev !== "done") {
      setTaskStatus(t.id, "done");
      addXP(25);
      termLine("ok", "🎉 Naloga označena kot OPRAVLJENA! +25 XP");
      celebrate();
    } else {
      termLine("ok", "✓ Že opravljeno — dobro delo!");
    }
  } else if (passed > 0 && prev === "") {
    setTaskStatus(t.id, "attempted");
    addXP(2);
  }
  renderSidebar();
}

function celebrate() {
  const bar = el("div", "score-banner", "🎉 Bravo! Naloga " + activeTaskId + " je opravljena. +25 XP");
  $("#editorArea").insertBefore(bar, $("#viewTasks"));
  setTimeout(() => bar.remove(), 4000);
}

// ---------- AI pregled ----------
async function aiCheck() {
  if (activeTaskId === null) { termLine("warn", "Najprej odpri nalogo."); return; }
  const ai = state.ai;
  if (!ai.provider && ai.key) ai.provider = "openai";
  if (!ai.key) {
    openSettings();
    termLine("warn", "Za AI pregled vpiši svoj API ključ v nastavitvah (⚙). Brez ključa delujejo samo lokalna preverjanja.");
    return;
  }
  const t = TASKS.find(x => x.id === activeTaskId);
  const code = codeInput().value;
  switchPanel("ai");
  const p = $("#panelAI");
  p.innerHTML = '<div class="line info">⟳ Pošiljam kodo AI asistentu (' + escapeHtml(ai.provider) + ")…</div>";

  const systemPrompt = "Si izkušen učitelj programiranja Jave, ki poučuje slovenske dijake. Ocenih kodo dijaka za dano nalogo.";
  const userPrompt =
    "NALOGA (št. " + taskNum(t) + "):\n" + t.desc + "\n\n" +
    "KODA DIJAKA (" + taskFileName(t) + "):\n```java\n" + code + "\n```\n\n" +
    "Odgovori STROGO z JSON objektom (brez dodatnega besedila zunaj JSON) s polji:\n" +
    "{\"ocena\": celo_stevilo_1_do_10, \"pravilno\": true/false, \"analiza\": \"krata slovenska razlaga kaj je pravilno in kaj ne\", \"boljsaKoda\": \"izboljsana razlica kode v Javi (slovenski komentarji)\", \"nasveti\": [\"nasvet1\", \"nasvet2\"]}";

  try {
    let text = "";
    if (ai.provider === "anthropic") {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-api-key": ai.key,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true"
        },
        body: JSON.stringify({
          model: ai.model || "claude-3-5-haiku-latest",
          max_tokens: 2000,
          system: systemPrompt,
          messages: [{ role: "user", content: userPrompt }]
        })
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error ? j.error.message : ("HTTP " + res.status));
      text = j.content && j.content[0] ? j.content[0].text : "";
    } else {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "content-type": "application/json", "authorization": "Bearer " + ai.key },
        body: JSON.stringify({
          model: ai.model || "gpt-4o-mini",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
          ]
        })
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error ? j.error.message : ("HTTP " + res.status));
      text = j.choices && j.choices[0] ? j.choices[0].message.content : "";
    }

    const parsed = parseAIJson(text);
    renderAIResult(parsed, text);
  } catch (err) {
    p.innerHTML = '<div class="line bad">✗ Napaka AI pregleda: ' + escapeHtml(String(err.message || err)) + "</div>" +
      '<div class="line dim">Preveri API ključ, povezavo do interneta in izbranega ponudnika v nastavitvah (⚙).</div>';
  }
}

function parseAIJson(text) {
  if (!text) return null;
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  try { return JSON.parse(text.slice(start, end + 1)); }
  catch (e) { return null; }
}

function renderAIResult(parsed, rawText) {
  const p = $("#panelAI");
  p.innerHTML = "";
  if (!parsed) {
    p.innerHTML = '<div class="line warn">AI ni vrnil veljavnega JSON-a. Surov odgovor:</div><div class="ai-block"><pre>' + escapeHtml(rawText) + "</pre></div>";
    return;
  }
  if (typeof parsed.ocena === "number") {
    const n = Math.max(0, Math.min(10, Math.round(parsed.ocena)));
    const stars = "★".repeat(n) + "☆".repeat(10 - n);
    p.appendChild(el("div", "line", "<span class='ai-score'>Ocena: <span class='n'>" + parsed.ocena + "/10</span> &nbsp;" + stars + "</span>"));
  }
  if (parsed.pravilno === true) p.appendChild(el("div", "line ok", "✓ AI meni, da je naloga pravilno rešena."));
  else if (parsed.pravilno === false) p.appendChild(el("div", "line bad", "✗ AI meni, da naloga še ni pravilno rešena."));
  if (parsed.analiza) p.appendChild(el("div", "ai-block", "<h4>Analiza</h4><p>" + escapeHtml(parsed.analiza) + "</p>"));
  if (Array.isArray(parsed.nasveti) && parsed.nasveti.length) {
    p.appendChild(el("div", "ai-block", "<h4>Nasveti</h4><ul style='margin-left:18px'>" +
      parsed.nasveti.map(n => "<li>" + escapeHtml(String(n)) + "</li>").join("") + "</ul>"));
  }
  if (parsed.boljsaKoda) {
    const block = el("div", "ai-block", "<h4>Izboljšana različica kode</h4>");
    const pre = el("pre"); pre.textContent = parsed.boljsaKoda;
    block.appendChild(pre);
    const btn = el("button", "btn secondary", "Uporabi to kodo v urejevalniku");
    btn.style.marginTop = "6px";
    btn.onclick = () => { setEditorValue(parsed.boljsaKoda); saveDraft(); termLine("info", "Koda AI različice prenesena v urejevalnik. Preveri jo in razumi vsako vrstico!"); };
    block.appendChild(btn);
    p.appendChild(block);
  }
  p.scrollTop = p.scrollHeight;
}

// ---------- Rešitev ----------
function showSolution() {
  if (activeTaskId === null) return;
  const t = TASKS.find(x => x.id === activeTaskId);
  switchPanel("solution");
  const p = $("#panelSolution");
  p.innerHTML = "";
  p.appendChild(el("div", "line warn", "⚠ Rešitev: " + taskFileName(t) + ". Branje rešitve pred lastnim poskusom ne priporočamo — najprej poskusi sam!"));
  const pre = el("pre");
  pre.style.cssText = "background:#1a1a1a;border:1px solid #3c3c3c;border-radius:4px;padding:10px;overflow:auto;font-family:var(--font-code);font-size:12.5px;line-height:1.5;white-space:pre-wrap;";
  pre.innerHTML = highlightJava(t.solution);
  p.appendChild(pre);
  const btn = el("button", "btn warn", "Kopiraj rešitev v urejevalnik (samo za primerjavo!)");
  btn.style.marginTop = "8px";
  btn.onclick = () => {
    setEditorValue(t.solution);
    saveDraft();
    setTaskStatus(t.id, "solution");
    renderSidebar();
    termLine("warn", "Rešitev kopirana v urejevalnik. Preveri, ali jo razumeš vrstico za vrstico!");
  };
  p.appendChild(btn);
}

// =========================================================
//  KVIZ (klasične večkratne izbire)
// =========================================================
let quizState = null;

function openQuiz() {
  const overlay = $("#modalOverlay");
  overlay.classList.add("open");
  $("#modalTitle").textContent = "Hitri kviz — preveri znanje";
  const body = $("#modalBody");
  body.innerHTML = "";
  $("#modalFooter").innerHTML = "";

  const questions = shuffle(QUIZ.slice());
  quizState = { qs: questions, idx: 0, correct: 0 };
  renderQuizQuestion();

  const closeBtn = el("button", "btn secondary", "Zapri");
  closeBtn.onclick = closeModal;
  $("#modalFooter").appendChild(closeBtn);
}

function renderQuizQuestion() {
  const body = $("#modalBody");
  const qs = quizState.qs, i = quizState.idx;
  body.innerHTML = "";
  if (i >= qs.length) {
    const pct = Math.round((quizState.correct / qs.length) * 100);
    body.innerHTML =
      "<div class='quiz-q'>Kviz končan! 🎉</div>" +
      "<p>Pravilni odgovori: <b>" + quizState.correct + " / " + qs.length + "</b> (" + pct + "%)</p>";
    if (quizState.correct > state.quizBest) {
      state.quizBest = quizState.correct;
      addXP(quizState.correct * 5);
      body.innerHTML += "<p class='note'>Nov rekord! + " + (quizState.correct * 5) + " XP</p>";
      saveState();
    } else {
      addXP(Math.max(0, quizState.correct * 2));
    }
    const again = el("button", "btn", "Igraj znova");
    again.onclick = openQuiz;
    body.appendChild(again);
    updateStatusBar();
    return;
  }
  const q = qs[i];
  body.appendChild(el("div", "quiz-progress", "Vprašanje " + (i + 1) + " / " + qs.length + " — najboljši rezultat: " + state.quizBest + "/" + QUIZ.length));
  body.appendChild(el("div", "quiz-q", escapeHtml(q.q)));
  const opts = el("div", "quiz-opts");
  q.opts.forEach((o, oi) => {
    const b = el("div", "quiz-opt", escapeHtml(o));
    b.onclick = () => answerQuiz(oi, b);
    opts.appendChild(b);
  });
  body.appendChild(opts);
  const fb = el("div", "quiz-feedback");
  fb.id = "quizFeedback";
  body.appendChild(fb);
}

function answerQuiz(chosen, btnEl) {
  const q = quizState.qs[quizState.idx];
  const opts = btnEl.parentElement.children;
  for (const o of opts) o.style.pointerEvents = "none";
  const correct = chosen === q.ans;
  if (correct) {
    quizState.correct++;
    btnEl.classList.add("correct");
  } else {
    btnEl.classList.add("wrong");
    opts[q.ans].classList.add("reveal");
  }
  const fb = $("#quizFeedback");
  fb.className = "quiz-feedback show " + (correct ? "good" : "bad");
  fb.innerHTML = (correct ? "<b>Pravilno!</b> " : "<b>Netočno.</b> ") + escapeHtml(q.razlaga);
  const next = el("button", "btn", quizState.idx + 1 >= quizState.qs.length ? "Zaključi kviz" : "Naslednje vprašanje →");
  next.style.marginTop = "12px";
  next.onclick = () => { quizState.idx++; renderQuizQuestion(); };
  fb.appendChild(document.createElement("br"));
  fb.appendChild(next);
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// =========================================================
//  NASTAVITVE (AI)
// =========================================================
function openSettings() {
  const overlay = $("#modalOverlay");
  overlay.classList.add("open");
  $("#modalTitle").textContent = "Nastavitve — AI asistent za pregled kode";
  const body = $("#modalBody");
  body.innerHTML =
    "<p style='margin-bottom:8px'>AI pregled kode uporabi tvoj lastni API ključ. Zahteva teče neposredno iz brskalnika; ključ se shrani lokalno in se pošlje samo izbranemu ponudniku (Anthropic ali OpenAI).</p>" +
    "<label>Ponudnik</label>" +
    "<select id='setProvider'>" +
    "<option value=''>— brez (samo lokalna preverjanja) —</option>" +
    "<option value='anthropic'>Anthropic (Claude)</option>" +
    "<option value='openai'>OpenAI</option>" +
    "</select>" +
    "<label>API ključ</label>" +
    "<input type='password' id='setKey' placeholder='sk-ant-... ali sk-...' autocomplete='off'>" +
    "<label>Model (če pustiš prazno, se uporabi privzeto)</label>" +
    "<input type='text' id='setModel' placeholder='npr. claude-3-5-haiku-latest / gpt-4o-mini'>" +
    "<div class='note'>API ključ dobiš pri <a href='https://console.anthropic.com' target='_blank'>console.anthropic.com</a> ali <a href='https://platform.openai.com/api-keys' target='_blank'>platform.openai.com</a>. Ključ ostane shranjen samo lokalno v tvojem brskalniku.</div>";
  $("#setProvider").value = state.ai.provider || "";
  $("#setKey").value = state.ai.key || "";
  $("#setModel").value = state.ai.model || "";

  const foot = $("#modalFooter");
  foot.innerHTML = "";
  const resetBtn = el("button", "btn warn", "Ponastavi ves napredek");
  resetBtn.onclick = () => {
    if (confirm("Ali res ponastaviš VES napredek (XP, statusi, drafti)? Tega ni mogoče razveljaviti.")) {
      localStorage.removeItem(LS_KEY);
      location.reload();
    }
  };
  foot.appendChild(resetBtn);
  const cancel = el("button", "btn secondary", "Prekliči");
  cancel.onclick = closeModal;
  foot.appendChild(cancel);
  const save = el("button", "btn success", "Shrani");
  save.onclick = () => {
    state.ai.provider = $("#setProvider").value;
    state.ai.key = $("#setKey").value.trim();
    state.ai.model = $("#setModel").value.trim();
    saveState();
    updateStatusBar();
    closeModal();
    termLineSafe("info", "Nastavitve AI shranjene. " + (state.ai.key ? "AI pregled je na voljo." : "Brez ključa delujejo samo lokalna preverjanja."));
  };
  foot.appendChild(save);
}

function closeModal() {
  $("#modalOverlay").classList.remove("open");
  quizState = null;
}

// ---------- Status bar ----------
function updateStatusBar() {
  if (mode === "tasks") {
    const t = activeTaskId !== null ? TASKS.find(x => x.id === activeTaskId) : null;
    $("#sbFile").textContent = t ? taskFileName(t) : "celotne vaje";
    const done = TASKS.filter(x => taskStatus(x.id) === "done").length;
    $("#sbProgress").textContent = done + "/" + TASKS.length;
  } else if (mode === "learn") {
    $("#sbFile").textContent = "učne ure";
    const done = LESSONS.filter(x => state.learned[x.id]).length;
    $("#sbProgress").textContent = done + "/" + LESSONS.length;
  } else {
    $("#sbFile").textContent = "vaja ukazov";
    const done = DRILLS.filter(x => state.drills[x.id]).length;
    $("#sbProgress").textContent = done + "/" + DRILLS.length;
  }
  $("#sbAI").textContent = state.ai.key ? "AI: ✓" : "AI: ✗";
  $("#sbXP").textContent = "⭐ " + state.xp + " XP";
  $("#xpBadge").textContent = "⭐ " + state.xp + " XP";
}

// ---------- Welcome (način tasks) ----------
function showWelcome() {
  activeTaskId = null;
  $("#breadcrumbs").style.display = "none";
  $("#taskPanel").style.display = "none";
  $("#actionBar").style.display = "none";
  $("#editorWrap").style.display = "none";
  $("#bottomPanel").style.display = "none";
  let w = $("#welcome");
  if (!w) {
    w = el("div", "welcome");
    w.id = "welcome";
    w.innerHTML =
      "<div class='logo'>☕</div>" +
      "<h1>Celotne vaje iz Jave</h1>" +
      "<p>Tu rešuješ vseh <b>" + TASKS.length + " vaj</b> iz letnega programa — od prvega <b>System.out.println</b> do zank, nizov in razreda <b>Math</b>. Izberi nalogo v raziskovalcu levo: preberi navodila in teorijo, napiši kodo, preveri jo (Ctrl+Enter) in po potrebi zahtevaj AI pregled.</p>" +
      "<p class='keys'>Bližnjice: <kbd>Ctrl</kbd>+<kbd>Enter</kbd> preveri kodo · <kbd>Ctrl</kbd>+<kbd>S</kbd> shrani draft · <kbd>Tab</kbd> 4 presledke</p>" +
      "<p><button class='btn' onclick='openQuiz()'>🧠 Zaženi hitri kviz</button></p>";
    $("#viewTasks").prepend(w);
  }
  w.style.display = "flex";
  renderSidebar();
  updateStatusBar();
}

// ---------- Init ----------
function init() {
  renderSidebar();
  setMode("learn");

  $("#searchInput").addEventListener("input", e => { searchFilter = e.target.value; renderSidebar(); });

  const ta = codeInput();
  ta.addEventListener("input", () => { refreshHighlight(); saveDraft(); });
  ta.addEventListener("scroll", syncScroll);
  ta.addEventListener("keydown", handleEditorKey);

  // drill editor: barvanje ob tipkanju, Tab, Ctrl+Enter preveri
  const di = $("#drillInput");
  di.addEventListener("input", () => { refreshDrillHighlight(); syncDrillScroll(); });
  di.addEventListener("scroll", syncDrillScroll);
  di.addEventListener("keydown", handleDrillKey);

  document.querySelectorAll(".panel-tab").forEach(t => {
    t.addEventListener("click", () => switchPanel(t.dataset.panel));
  });

  document.querySelectorAll(".act-btn[data-mode]").forEach(b => {
    b.addEventListener("click", () => setMode(b.dataset.mode));
  });
  $("#actSettings").onclick = () => openSettings();

  $("#modalOverlay").addEventListener("click", e => { if (e.target.id === "modalOverlay") closeModal(); });
  $("#modalClose").onclick = closeModal;

  $("#sbAI").onclick = () => openSettings();
  $("#sbXP").onclick = () => openQuiz();
  $("#sbProgress").onclick = () => { /* napredek je v sidebaru */ };
}

document.addEventListener("DOMContentLoaded", init);