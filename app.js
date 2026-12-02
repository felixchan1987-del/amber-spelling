/* Amber's Spelling Quest — 40 days of NAPLAN-style spelling practice */
(function () {
  "use strict";
  var DAYS = window.SPELL_DAYS, BANK = window.SPELL_BANK;
  var KEY = "amberSpelling.v1";
  var app = document.getElementById("app");

  // ---------- storage ----------
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.done) return s; } catch (e) {}
    return { done: {}, mistakes: {}, unlockAll: false };
  }
  var store = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }

  // ---------- helpers ----------
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function cap(w) { return w.charAt(0).toUpperCase() + w.slice(1); }
  function norm(s) { return String(s).trim().toLowerCase().replace(/[‘’`]/g, "'").replace(/\s+/g, " "); }
  function starsFor(pct) { return pct >= 0.9 ? 3 : pct >= 0.75 ? 2 : pct >= 0.5 ? 1 : 0; }
  function startsBlank(s) { return s.trim().indexOf("_") === 0; }
  function fullSentence(q) { return q.s.replace("_", startsBlank(q.s) ? cap(q.w) : q.w); }
  function isUnlocked(d) { return store.unlockAll || d === 1 || !!store.done[d - 1] || !!store.done[d]; }
  function nextDay() { for (var i = 1; i <= DAYS.length; i++) if (!store.done[i]) return i; return null; }

  // ---------- sound ----------
  var actx = null;
  function beep(good) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var notes = good ? [660, 880] : [300, 220], t = actx.currentTime;
      notes.forEach(function (f, i) {
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = good ? "triangle" : "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t + i * 0.11);
        g.gain.exponentialRampToValueAtTime(0.18, t + i * 0.11 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.11 + 0.18);
        o.connect(g); g.connect(actx.destination); o.start(t + i * 0.11); o.stop(t + i * 0.11 + 0.2);
      });
    } catch (e) {}
  }
  var voice = null;
  function pickVoice() {
    if (!("speechSynthesis" in window)) return;
    var vs = speechSynthesis.getVoices();
    voice = vs.filter(function (v) { return /en-AU/i.test(v.lang); })[0] ||
            vs.filter(function (v) { return /en-GB/i.test(v.lang); })[0] ||
            vs.filter(function (v) { return /^en/i.test(v.lang); })[0] || null;
  }
  if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function say(text) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.lang = voice ? voice.lang : "en-AU"; u.rate = 0.82;
    speechSynthesis.speak(u);
  }
  function confetti() {
    var box = document.getElementById("confetti"), cols = ["#7c4dff", "#ff7a59", "#ffb800", "#1fa971", "#3aa0ff"];
    for (var i = 0; i < 80; i++) {
      var p = document.createElement("i");
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = cols[i % cols.length];
      p.style.animationDuration = 1.6 + Math.random() * 1.6 + "s";
      p.style.animationDelay = Math.random() * 0.5 + "s";
      box.appendChild(p);
    }
    setTimeout(function () { box.innerHTML = ""; }, 4000);
  }

  // ---------- home ----------
  function home() {
    if (window.speechSynthesis) speechSynthesis.cancel();
    var doneCount = Object.keys(store.done).length, stars = 0, words = 0;
    Object.keys(store.done).forEach(function (d) { stars += store.done[d].stars || 0; words += DAYS[d - 1].q.length; });
    var nd = nextDay();
    var h = '<div class="wrap">' +
      '<div class="hero"><div class="badge">✏️</div><div><h1>Amber\'s Spelling Quest</h1>' +
      '<p>' + (nd ? "Today is Day " + nd + ". You can do it!" : "You finished all 40 days! 🎉") + '</p></div></div>' +
      '<div class="stats"><div class="stat"><b>' + doneCount + '/40</b><span>days done</span></div>' +
      '<div class="stat"><b>⭐ ' + stars + '</b><span>stars</span></div>' +
      '<div class="stat"><b>' + words + '</b><span>words practised</span></div></div>' +
      '<div class="bar"><i style="width:' + (doneCount / 40 * 100) + '%"></i></div>';
    if (nd) h += '<button class="btn block" data-go="' + nd + '">▶ Start Day ' + nd + '</button>';
    h += '<div class="section-title">My 40-day map</div><div class="days">';
    DAYS.forEach(function (d) {
      var rec = store.done[d.day], un = isUnlocked(d.day), cls = "day";
      if (rec) cls += " done"; else if (d.day === nd) cls += " next"; else if (!un) cls += " locked";
      if (d.q.some(function (q) { return q.l === "D"; })) cls += " diff";
      var st = rec ? "★★★".slice(0, rec.stars) + "☆☆☆".slice(rec.stars) : (un ? "" : "🔒");
      h += '<button class="' + cls + '" data-go="' + d.day + '"' + (un ? "" : " disabled") + '><small>DAY</small>' + d.day + '<span class="st">' + st + '</span></button>';
    });
    h += '</div><div class="legend"><span><i style="background:var(--mint);border:1px solid #bfe9d3"></i>Done</span>' +
      '<span><i style="background:var(--brand)"></i>Next</span><span><i style="background:var(--brand-2)"></i>Harder words</span></div>' +
      '<button class="parent-link" data-parent>For parents</button></div>';
    app.innerHTML = h;
    app.querySelectorAll("[data-go]").forEach(function (b) { b.onclick = function () { startDay(+b.dataset.go); }; });
    app.querySelector("[data-parent]").onclick = parent;
    window.scrollTo(0, 0);
  }

  // ---------- session ----------
  var S = null;
  function reviewWord(day) {
    var today = {}; day.q.forEach(function (q) { today[q.w] = 1; });
    var list = Object.keys(store.mistakes).filter(function (w) { return !today[w] && BANK[w]; })
      .sort(function (a, b) { return store.mistakes[b] - store.mistakes[a]; });
    return list[0] || day.fb;
  }
  function startDay(n) {
    var day = DAYS[n - 1];
    var qs = day.q.map(function (q) { return { w: q.w, s: q.s, m: q.m, t: q.t, l: q.l }; });
    if (day.review) {
      var w = reviewWord(day), b = BANK[w];
      qs.push({ w: w, s: b.s, m: b.m, t: "review", l: b.l });
    }
    S = { day: n, qs: qs, i: 0, right: 0, wrong: [], scored: true };
    question();
  }
  function practise(words) {
    var qs = words.map(function (w) { var b = BANK[w]; return { w: w, s: b.s, m: b.m, t: "review", l: b.l }; });
    S = { day: S.day, qs: shuffle(qs), i: 0, right: 0, wrong: [], scored: false };
    question();
  }

  var KIND = {
    choose: ["✔︎ Choose the right spelling", "choose"],
    fill: ["✎ Fill the gap", "fill"],
    spot: ["🔍 Find the mistake", "spot"],
    review: ["⟲ Review word", "review"]
  };

  function question() {
    var q = S.qs[S.i], n = S.qs.length;
    var h = '<div class="wrap"><div class="top"><button class="iconbtn" data-home aria-label="Home">🏠</button>' +
      '<div class="progress"><i style="width:' + (S.i / n * 100) + '%"></i></div><div class="count">' + (S.i + 1) + '/' + n + '</div></div>' +
      '<div class="card"><span class="kind ' + KIND[q.t][1] + '">' + KIND[q.t][0] + (S.scored ? "" : " · practice") + '</span>';
    var sentence = q.s;
    if (q.t === "choose") {
      h += '<p class="prompt">Which word is spelt correctly?</p>' +
        '<button class="speak" data-say="word">🔊 Hear the word</button>' +
        '<div class="opts">' + shuffle([q.w].concat(q.m)).map(function (o) { return '<button class="opt word" data-o="' + esc(o) + '">' + esc(o) + '</button>'; }).join("") + '</div>';
    } else if (q.t === "fill") {
      var capIt = startsBlank(sentence);
      h += '<p class="prompt">Choose the correct word to fill the gap.</p>' +
        '<div class="sentence">' + esc(sentence).replace("_", '<span class="blank" id="blank">&nbsp;</span>') + '</div>' +
        '<button class="speak" data-say="sent">🔊 Read it to me</button>' +
        '<div class="opts">' + shuffle([q.w].concat(q.m)).map(function (o) { var t = capIt ? cap(o) : o; return '<button class="opt word" data-o="' + esc(o) + '">' + esc(t) + '</button>'; }).join("") + '</div>';
    } else if (q.t === "spot") {
      var bad = startsBlank(sentence) ? cap(q.m[0]) : q.m[0];
      var toks = sentence.split(" ").map(function (tk, i) {
        var isT = tk.indexOf("_") >= 0;
        return '<span class="tok" data-t="' + i + '"' + (isT ? ' data-target="1"' : "") + '>' + esc(isT ? tk.replace("_", bad) : tk) + '</span>';
      }).join(" ");
      h += '<p class="prompt">One word is spelt wrong. Tap it, then write it correctly.</p>' +
        '<div class="sentence">' + toks + '</div>' +
        '<div id="typearea" style="display:none"><div class="typebox"><input id="inp" class="word" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Correct spelling">' +
        '<button class="btn" id="check">Check</button></div></div>';
    } else {
      var blankLetters = q.w.split("").map(function (c, i) { return i === 0 ? c : (/[a-z]/i.test(c) ? "_" : c); }).join(" ");
      h += '<p class="prompt">Listen, then write the missing word.</p>' +
        '<div class="sentence">' + esc(sentence).replace("_", '<span class="blank" id="blank">&nbsp;</span>') + '</div>' +
        '<button class="speak" data-say="sent">🔊 Read it to me</button>' +
        '<div class="letters">' + esc(blankLetters) + '</div>' +
        '<div class="typebox"><input id="inp" class="word" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type the word">' +
        '<button class="btn" id="check">Check</button></div>';
    }
    h += '<div class="feedback" id="fb"></div><div class="next-row" id="nx"><button class="btn block" id="next">' +
      (S.i + 1 < n ? "Next ➜" : "See my stars ⭐") + '</button></div></div></div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);

    app.querySelector("[data-home]").onclick = function () { if (S.i === 0 || confirm("Leave this day? Your answers so far won't be saved.")) home(); };
    var sp = app.querySelector("[data-say]");
    if (sp) sp.onclick = function () { say(sp.dataset.say === "word" ? q.w + ". " + fullSentence(q) + " " + q.w + "." : fullSentence(q)); };
    app.querySelector("#next").onclick = advance;

    if (q.t === "choose" || q.t === "fill") {
      app.querySelectorAll(".opt").forEach(function (b) {
        b.onclick = function () {
          var ok = b.dataset.o === q.w;
          app.querySelectorAll(".opt").forEach(function (x) { x.disabled = true; if (x.dataset.o === q.w) x.classList.add("right"); });
          if (!ok) b.classList.add("wrong");
          if (q.t === "fill") { var bl = document.getElementById("blank"); bl.textContent = startsBlank(q.s) ? cap(q.w) : q.w; }
          finish(ok);
        };
      });
    } else if (q.t === "spot") {
      var misses = 0;
      app.querySelectorAll(".tok").forEach(function (t) {
        t.onclick = function () {
          if (app.querySelector(".tok.found")) return;
          if (t.dataset.target) {
            t.classList.add("found");
            document.getElementById("typearea").style.display = "block";
            var inp = document.getElementById("inp"); inp.focus();
            wireType(q);
          } else {
            misses++; t.classList.remove("miss"); void t.offsetWidth; t.classList.add("miss");
            if (misses >= 2) app.querySelector('[data-target]').classList.add("hint");
          }
        };
      });
    } else {
      wireType(q);
      setTimeout(function () { var i = document.getElementById("inp"); if (i) i.focus(); }, 50);
    }
  }

  function wireType(q) {
    var inp = document.getElementById("inp"), btn = document.getElementById("check");
    function check() {
      if (!inp.value.trim() || inp.disabled) return;
      var ok = norm(inp.value) === norm(q.w);
      inp.disabled = true; btn.disabled = true; btn.style.display = "none";
      inp.classList.add(ok ? "right" : "wrong");
      var bl = document.getElementById("blank"); if (bl) bl.textContent = startsBlank(q.s) ? cap(q.w) : q.w;
      finish(ok);
    }
    btn.onclick = check;
    inp.onkeydown = function (e) { if (e.key === "Enter") check(); };
  }

  var CHEERS = ["Brilliant!", "Super speller!", "Yes! Spot on!", "Fantastic!", "You nailed it!", "Great work!", "Awesome!"];
  function finish(ok) {
    beep(ok);
    var q = S.qs[S.i], fb = document.getElementById("fb");
    if (ok) { S.right++; fb.className = "feedback show good"; fb.innerHTML = "🎉 " + CHEERS[Math.floor(Math.random() * CHEERS.length)]; }
    else {
      S.wrong.push(q.w);
      fb.className = "feedback show bad";
      fb.innerHTML = 'Not quite. The correct spelling is <span class="word">' + esc(q.w) + '</span>';
    }
    if (S.scored) {
      if (ok && q.t === "review") delete store.mistakes[q.w];
      if (!ok) store.mistakes[q.w] = (store.mistakes[q.w] || 0) + 1;
    }
    document.getElementById("nx").classList.add("show");
    document.getElementById("next").focus({ preventScroll: true });
  }
  function advance() { S.i++; if (S.i < S.qs.length) question(); else results(); }

  // ---------- results ----------
  function results() {
    var n = S.qs.length, pct = S.right / n, st = starsFor(pct);
    if (S.scored) {
      var prev = store.done[S.day];
      store.done[S.day] = {
        best: Math.max(prev ? prev.best : 0, S.right), total: n,
        stars: Math.max(prev ? prev.stars : 0, st), last: new Date().toISOString().slice(0, 10)
      };
      save();
    }
    if (st >= 2 || !S.scored) confetti();
    var msg = !S.scored ? "Practice done!" : st === 3 ? "Amazing, Amber!" : st === 2 ? "Great job, Amber!" : st === 1 ? "Good effort!" : "Keep practising!";
    var h = '<div class="wrap"><div class="card result">' +
      (S.scored ? '<div class="big-stars">' + [1, 2, 3].map(function (i) { return '<span class="' + (i <= st ? "" : "off") + '">⭐</span>'; }).join("") + '</div>' : '<div class="big-stars">💪</div>') +
      '<h2>' + msg + '</h2><div class="score">Day ' + S.day + ' · ' + S.right + ' out of ' + n + ' correct</div>';
    if (S.wrong.length) {
      h += '<div class="section-title">Words to practise</div><div class="misslist">' +
        S.wrong.map(function (w) { return '<span class="chip">' + esc(w) + '</span>'; }).join("") + '</div>';
    } else {
      h += '<div class="misslist"><span class="chip ok">Every word correct!</span></div>';
    }
    h += '<div class="stack">';
    if (S.wrong.length) h += '<button class="btn block" id="prac">✍️ Practise these words</button>';
    h += '<button class="btn block alt" id="home2">🏠 Back to my map</button>';
    h += '</div></div></div>';
    app.innerHTML = h;
    var wrong = S.wrong.slice();
    var p = document.getElementById("prac"); if (p) p.onclick = function () { practise(wrong); };
    document.getElementById("home2").onclick = home;
    window.scrollTo(0, 0);
  }

  // ---------- parent panel ----------
  function parent() {
    var doneDays = Object.keys(store.done).map(Number).sort(function (a, b) { return a - b; });
    var mist = Object.keys(store.mistakes).sort(function (a, b) { return store.mistakes[b] - store.mistakes[a] || a.localeCompare(b); });
    var h = '<div class="wrap"><div class="top"><button class="iconbtn" data-home aria-label="Home">🏠</button><h2 style="margin:0;font-weight:900">For parents</h2></div>' +
      '<div class="panel"><h3>How it works</h3><p>40 days, one session a day: 20 new words from the Common and Difficult lists (Common first, Difficult from about Day 22), plus a review word from Day 11 on. 821 questions in total.</p>' +
      '<p>Question types follow Year 3 NAPLAN spelling: choose the correct spelling, fill the gap in a sentence, and find and fix the misspelt word. The review word is typed from a spoken sentence and is picked from the words Amber has got wrong most often.</p>' +
      '<p>Progress is saved in this browser on this device only.</p></div>' +
      '<div class="panel"><h3>Results</h3>' + (doneDays.length ? '<table class="table">' + doneDays.map(function (d) { var r = store.done[d]; return '<tr><td>Day ' + d + ' ' + "★".repeat(r.stars) + '</td><td>best ' + r.best + '/' + r.total + ' · ' + r.last + '</td></tr>'; }).join("") + '</table>' : '<p>No days finished yet.</p>') + '</div>' +
      '<div class="panel"><h3>Words still to master (' + mist.length + ')</h3>' + (mist.length ? '<table class="table">' + mist.map(function (w) { return '<tr><td class="word">' + esc(w) + '</td><td>missed ' + store.mistakes[w] + '×</td></tr>'; }).join("") + '</table>' : '<p>None yet.</p>') + '</div>' +
      '<div class="panel"><label class="toggle">Unlock all 40 days<input type="checkbox" id="ul"' + (store.unlockAll ? " checked" : "") + '></label></div>' +
      '<div class="panel"><h3>Start again</h3><p>Clears all stars, results and the mistakes list on this device.</p><button class="btn alt" id="reset">Reset all progress</button></div></div>';
    app.innerHTML = h;
    app.querySelector("[data-home]").onclick = home;
    document.getElementById("ul").onchange = function (e) { store.unlockAll = e.target.checked; save(); };
    document.getElementById("reset").onclick = function () {
      if (confirm("Reset all of Amber's progress on this device?")) { store = { done: {}, mistakes: {}, unlockAll: false }; save(); home(); }
    };
    window.scrollTo(0, 0);
  }

  home();
})();
