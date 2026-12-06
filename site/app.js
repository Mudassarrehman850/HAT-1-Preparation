/* HAT-I Prep – a tiny single-page app. No build step, no libraries. */
(function () {
  "use strict";

  var HAT = window.HAT || { sections: [], vocab: [] };
  var TEST_DATE = new Date("2026-12-13T09:00:00+05:00");
  var STORE_KEY = "hat-progress-v1";

  // ---------- storage (never breaks the page if blocked) ----------
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  function save(p) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch (e) { /* ignore */ }
  }
  var progress = load();

  // ---------- helpers ----------
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function allLessons() {
    var out = [];
    HAT.sections.forEach(function (s) {
      s.lessons.forEach(function (l) { out.push({ section: s, lesson: l }); });
    });
    return out;
  }
  function findLesson(id) {
    var list = allLessons();
    for (var i = 0; i < list.length; i++) {
      if (list[i].lesson.id === id) return { item: list[i], index: i, list: list };
    }
    return null;
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // ---------- chrome ----------
  function renderCountdown() {
    var days = Math.ceil((TEST_DATE - new Date()) / 86400000);
    $("countdown").textContent = days > 1 ? days + " days to HAT" : days === 1 ? "HAT is tomorrow" : days === 0 ? "HAT is today – good luck!" : "";
  }

  function renderNav(activeId) {
    var html = '<div class="nav-section"><a class="nav-link' + (activeId === "home" ? " active" : "") + '" href="#/home">🏠 Start here</a>' +
      '<a class="nav-link' + (activeId === "mock" ? " active" : "") + '" href="#/mock">⏱ Mock test</a>' +
      '<a class="nav-link' + (activeId === "cards" ? " active" : "") + '" href="#/cards">🃏 Vocabulary cards</a></div>';
    HAT.sections.forEach(function (s) {
      html += '<div class="nav-section"><h4>' + esc(s.title) + "</h4>";
      s.lessons.forEach(function (l) {
        var done = progress[l.id] && progress[l.id].done;
        html += '<a class="nav-link' + (activeId === l.id ? " active" : "") + '" href="#/lesson/' + l.id + '">' +
          esc(l.title) + (done ? '<span class="tick">✓</span>' : "") + "</a>";
      });
      html += "</div>";
    });
    $("navList").innerHTML = html;

    var list = allLessons();
    var doneCount = list.filter(function (x) { return progress[x.lesson.id] && progress[x.lesson.id].done; }).length;
    var pct = list.length ? Math.round((doneCount / list.length) * 100) : 0;
    $("progressText").textContent = pct + "% (" + doneCount + "/" + list.length + ")";
    $("progressFill").style.width = pct + "%";
  }

  function closeMenu() { $("sidebar").classList.remove("open"); $("scrim").classList.remove("show"); }

  // ---------- quiz ----------
  function quizHtml(questions, prefix) {
    return questions.map(function (q, qi) {
      var opts = q.o.map(function (o, oi) {
        return '<button class="opt" data-q="' + qi + '" data-o="' + oi + '">' + String.fromCharCode(65 + oi) + ") " + o + "</button>";
      }).join("");
      return '<div class="qcard" id="' + prefix + qi + '"><div class="qtext">' + (qi + 1) + ". " + q.q + '</div><div class="opts">' + opts +
        '</div><div class="explain"><b>' + "Answer: " + String.fromCharCode(65 + q.a) + ".</b> " + q.e + "</div></div>";
    }).join("");
  }

  function wireQuiz(root, questions, onAllAnswered, immediate) {
    var answered = 0, correct = 0, picks = {};
    root.querySelectorAll(".opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qi = +btn.dataset.q, oi = +btn.dataset.o;
        if (!immediate) {
          // Mock test: answers can be changed until submit.
          btn.parentNode.querySelectorAll(".opt").forEach(function (b) { b.style.borderColor = ""; });
          btn.style.borderColor = "var(--blue)";
          picks[qi] = oi;
          return;
        }
        if (picks[qi] !== undefined) return;
        picks[qi] = oi;
        answered++;
        if (oi === questions[qi].a) correct++;
        reveal(root, questions, qi, oi);
        if (answered === questions.length && onAllAnswered) onAllAnswered(correct, questions.length, picks);
      });
    });
    return { picks: picks, reveal: function () {
      questions.forEach(function (q, qi) { reveal(root, questions, qi, picks[qi]); });
    } };
  }

  function reveal(root, questions, qi, picked) {
    var card = root.querySelectorAll(".qcard")[qi];
    card.querySelectorAll(".opt").forEach(function (b) {
      var oi = +b.dataset.o;
      b.disabled = true;
      if (oi === questions[qi].a) b.classList.add("right");
      else if (oi === picked) b.classList.add("wrong");
    });
    card.querySelector(".explain").classList.add("show");
  }

  // ---------- pages ----------
  function pageHome() {
    var list = allLessons();
    var next = list.find(function (x) { return !(progress[x.lesson.id] && progress[x.lesson.id].done); });
    var cards = HAT.sections.map(function (s) {
      var first = s.lessons[0];
      return '<a class="card" href="#/lesson/' + first.id + '"><h3>' + esc(s.title) + "</h3><p>" + esc(s.blurb || "") + "</p></a>";
    }).join("");
    return '<p class="eyebrow">HAT-I · MS/MPhil · Computer Science</p>' +
      "<h1>Learn the whole HAT paper, step by step</h1>" +
      '<p class="lead">Every topic explained simply, with worked examples you can open, practice questions that mark themselves, a timed mock test and vocabulary cards. All without a calculator, like the real test.</p>' +
      '<div class="card-grid">' +
      '<div class="card"><div class="stat">100</div><p>questions in 120 minutes (about 72 seconds each)</p></div>' +
      '<div class="card"><div class="stat">40 · 30 · 30</div><p>percent Quantitative · Analytical · Verbal</p></div>' +
      '<div class="card"><div class="stat">50 → 65+</div><p>pass mark → your target</p></div></div>' +
      '<div class="btn-row">' + (next ? '<a class="btn" href="#/lesson/' + next.lesson.id + '">' + (Object.keys(progress).length ? "Continue: " : "Start: ") + esc(next.lesson.title) + "</a>" : '<a class="btn" href="#/mock">Take the mock test</a>') +
      '<a class="btn secondary" href="#/mock">Mock test</a><a class="btn secondary" href="#/cards">Vocabulary cards</a></div>' +
      "<h2>The course</h2>" + '<div class="card-grid">' + cards + "</div>" +
      '<div class="box idea"><b class="t">How to use this site</b>Do one or two lessons a day. In each lesson: read the idea, follow the steps, try the worked example yourself before opening the solution, then do the practice questions at the bottom. A lesson gets a ✓ when you finish its practice. Your progress is saved in this browser.</div>';
  }

  function pageLesson(id) {
    var found = findLesson(id);
    if (!found) return pageHome();
    var l = found.item.lesson, s = found.item.section, list = found.list, i = found.index;
    var prev = list[i - 1], next = list[i + 1];
    var html = '<p class="eyebrow">' + esc(s.title) + "</p><h1>" + esc(l.title) + "</h1>" +
      (l.intro ? '<p class="lead">' + l.intro + "</p>" : "") + l.html;
    if (l.quiz && l.quiz.length) {
      var best = progress[l.id] && progress[l.id].total ? " (best so far: " + progress[l.id].score + "/" + progress[l.id].total + ")" : "";
      html += '<div class="quiz" id="quiz"><h2>Practice</h2><p class="small">Pick an answer. You’ll see right away if it’s correct, and why.' + best + "</p>" +
        quizHtml(l.quiz, "q") + '<div class="score-line" id="scoreLine"></div><div class="btn-row"><button class="btn secondary" id="retry">Try again</button></div></div>';
    } else {
      html += '<div class="btn-row"><button class="btn" id="markDone">Mark as done</button></div>';
    }
    html += '<div class="pager">' +
      (prev ? '<a class="btn secondary" href="#/lesson/' + prev.lesson.id + '">← ' + esc(prev.lesson.title) + "</a>" : "<span></span>") +
      (next ? '<a class="btn" href="#/lesson/' + next.lesson.id + '">' + esc(next.lesson.title) + " →</a>" : '<a class="btn" href="#/mock">Mock test →</a>') + "</div>";
    $("content").innerHTML = html;

    if (l.quiz && l.quiz.length) {
      wireQuiz($("quiz"), l.quiz, function (c, t) {
        var old = progress[l.id] || {};
        progress[l.id] = { done: true, score: Math.max(c, old.score || 0), total: t };
        save(progress);
        $("scoreLine").textContent = "You got " + c + " out of " + t + "." + (c === t ? " Perfect!" : c >= t * 0.6 ? " Good. Review the ones you missed." : " Re-read the steps above and try again.");
        renderNav(l.id);
      }, true);
      $("retry").addEventListener("click", function () { route(); });
    } else {
      $("markDone").addEventListener("click", function () {
        progress[l.id] = { done: true }; save(progress); renderNav(l.id);
        $("markDone").textContent = "Done ✓";
      });
    }
    return null;
  }

  function allQuestions() {
    var out = [];
    HAT.sections.forEach(function (s) {
      s.lessons.forEach(function (l) {
        (l.quiz || []).forEach(function (q) { out.push(Object.assign({ area: s.area || s.title }, q)); });
      });
    });
    return out;
  }

  var mockTimer = null;
  function pageMock() {
    clearInterval(mockTimer);
    var pool = allQuestions();
    var html = '<p class="eyebrow">Timed practice</p><h1>Mock test</h1>' +
      '<p class="lead">30 random questions mixed like the real paper (12 quantitative, 9 analytical, 9 verbal), 36 minutes. That is the real pace: 72 seconds a question. Answers are shown at the end.</p>' +
      '<div class="box steps"><b class="t">Rules, like the real test</b><ul><li>No calculator. Use paper.</li><li>Skip anything over 90 seconds and come back.</li><li>Answer everything before time runs out.</li></ul></div>' +
      '<div class="btn-row"><button class="btn" id="startMock">Start the 36-minute test</button></div>' +
      '<p class="small">' + pool.length + " questions in the bank, so every attempt is different." + (progress._mockBest ? " Your best: " + progress._mockBest + "/30." : "") + "</p>";
    $("content").innerHTML = html;
    $("startMock").addEventListener("click", function () { startMock(pool); });
    return null;
  }

  function startMock(pool) {
    function pick(area, n) { return shuffle(pool.filter(function (q) { return q.area === area; })).slice(0, n); }
    var qs = pick("Quantitative", 12).concat(pick("Analytical", 9), pick("Verbal", 9));
    var secs = 36 * 60;
    $("content").innerHTML = '<div class="timer" id="timer">36:00</div><h1>Mock test</h1>' +
      '<div id="mockQs">' + quizHtml(qs, "m") + '</div><div class="btn-row"><button class="btn" id="submitMock">Submit and see answers</button></div><div id="mockResult"></div>';
    var quiz = wireQuiz($("mockQs"), qs, null, false);
    function finish() {
      clearInterval(mockTimer);
      quiz.reveal();
      var c = 0; qs.forEach(function (q, i) { if (quiz.picks[i] === q.a) c++; });
      var byArea = {};
      qs.forEach(function (q, i) {
        byArea[q.area] = byArea[q.area] || [0, 0]; byArea[q.area][1]++; if (quiz.picks[i] === q.a) byArea[q.area][0]++;
      });
      progress._mockBest = Math.max(progress._mockBest || 0, c); save(progress);
      var rows = Object.keys(byArea).map(function (a) { return "<tr><td>" + a + "</td><td>" + byArea[a][0] + " / " + byArea[a][1] + "</td></tr>"; }).join("");
      $("mockResult").innerHTML = '<div class="box ' + (c >= 20 ? "ex" : c >= 15 ? "steps" : "trap") + '"><b class="t">Score: ' + c + " / 30 (" + Math.round(c / 30 * 100) + "%)</b>" +
        (c >= 20 ? "On track for 65+. Keep going." : c >= 15 ? "Around the pass mark. Review the explanations above, then redo your weakest section’s lessons." : "Below the pass mark for now. Go back to the lessons for your weakest section, then try again.") +
        "<table><tr><th>Section</th><th>Correct</th></tr>" + rows + '</table></div><div class="btn-row"><a class="btn" href="#/mock">Take another mock</a></div>';
      $("submitMock").remove();
      $("mockResult").scrollIntoView({ behavior: "smooth" });
    }
    $("submitMock").addEventListener("click", finish);
    mockTimer = setInterval(function () {
      secs--;
      var t = $("timer");
      if (!t) { clearInterval(mockTimer); return; }
      t.textContent = String(Math.floor(secs / 60)).padStart(2, "0") + ":" + String(secs % 60).padStart(2, "0");
      if (secs <= 300) t.classList.add("low");
      if (secs <= 0) finish();
    }, 1000);
  }

  function pageCards() {
    var deck = shuffle(HAT.vocab || []);
    var i = 0, known = 0;
    $("content").innerHTML = '<p class="eyebrow">Verbal</p><h1>Vocabulary cards</h1>' +
      '<p class="lead">' + deck.length + " words that often appear in HAT, GAT and similar tests. Tap the card to see the meaning. Say the meaning out loud before you flip.</p>" +
      '<div class="flash" id="flash"><div class="flash-inner"><div class="face front"><div class="word" id="fWord"></div><div class="hint">tap to flip</div></div>' +
      '<div class="face back"><div id="fMean" style="font-size:22px;font-weight:600"></div><div class="hint" id="fEx"></div></div></div></div>' +
      '<div class="btn-row"><button class="btn secondary" id="again">Again later</button><button class="btn" id="knew">I knew it</button></div>' +
      '<p class="small" id="fCount"></p>';
    function show() {
      if (i >= deck.length) {
        $("content").querySelector(".flash").outerHTML = '<div class="box ex"><b class="t">Round finished</b>You knew ' + known + " words this round. Reload the page to shuffle again.</div>";
        return;
      }
      $("flash").classList.remove("flipped");
      $("fWord").textContent = deck[i].w;
      $("fMean").textContent = deck[i].m;
      $("fEx").textContent = deck[i].x ? "e.g. " + deck[i].x : "";
      $("fCount").textContent = "Card " + (i + 1) + " of " + deck.length + " · known this round: " + known;
    }
    $("flash").addEventListener("click", function () { $("flash").classList.toggle("flipped"); });
    $("knew").addEventListener("click", function () { known++; i++; show(); });
    $("again").addEventListener("click", function () { deck.push(deck[i]); i++; show(); });
    show();
    return null;
  }

  // ---------- router ----------
  function route() {
    clearInterval(mockTimer);
    var hash = location.hash.replace(/^#\/?/, "") || "home";
    var parts = hash.split("/");
    var active = parts[0] === "lesson" ? parts[1] : parts[0];
    renderNav(active);
    var html = null;
    if (parts[0] === "lesson") html = pageLesson(parts[1]);
    else if (parts[0] === "mock") html = pageMock();
    else if (parts[0] === "cards") html = pageCards();
    else html = pageHome();
    if (html) $("content").innerHTML = html;
    closeMenu();
    window.scrollTo(0, 0);
  }

  // ---------- theme ----------
  function applyTheme(t) { document.documentElement.setAttribute("data-theme", t); }
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("hat-theme"); } catch (e) { /* ignore */ }
  applyTheme(savedTheme || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  $("themeBtn").addEventListener("click", function () {
    var t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(t);
    try { localStorage.setItem("hat-theme", t); } catch (e) { /* ignore */ }
  });

  $("menuBtn").addEventListener("click", function () { $("sidebar").classList.add("open"); $("scrim").classList.add("show"); });
  $("scrim").addEventListener("click", closeMenu);
  window.addEventListener("hashchange", route);
  renderCountdown();
  route();
})();
