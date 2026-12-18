/* Amber's Spelling Quest — 40 days of NAPLAN-style spelling practice, plus rewards and arcade games */
(function () {
  "use strict";
  var DAYS = window.SPELL_DAYS, BANK = window.SPELL_BANK;
  var KEY = "amberSpelling.v1";
  var app = document.getElementById("app");

  // ---------- rewards data ----------
  var DAY_STICKERS = ["🦊","🐼","🐨","🦘","🐙","🦄","🐢","🦉","🐬","🦋","🐝","🐞","🦜","🐧","🦁","🐯","🐸","🐰","🐹","🐱",
    "🐶","🦔","🦦","🦥","🐳","🦭","🦩","🦚","🐲","🦖","🦕","🐠","🦀","🐌","🐿️","🦓","🦒","🐘","🦛","🏆"];
  var EGG_STICKERS = ["🌈","🍩","🧁","🍓","🚀","🪐","🌟","💎","🎈","🎀","🍦","🍉","🌻","🌸","🍄","⛄","🎨","🎸","👑","🐉"];
  function eggPrice() { return 40 + 5 * store.eggs.length; }

  // ---------- storage ----------
  function fresh() { return { done: {}, mistakes: {}, unlockAll: false, coins: 0, eggs: [], best: {}, dates: [], limit: 20, today: null, owned: {}, room: { wall: "w-cream", floor: "f-wood", items: [] }, dolls: null, dollIdx: 0, writing: null, ocwriting: null, oc: null, cn: null, doll: { hair: "hc-brown", style: "hs-long", dress: "dr-blue", shoes: "sh-brown", head: null, face: null, hand: null, pet: null } }; }
  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    var f = fresh();
    if (s && typeof s === "object") Object.keys(f).forEach(function (k) { if (s[k] !== undefined) f[k] = s[k]; });
    return f;
  }
  var store = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  function dkey(x) { return x.getFullYear() + "-" + ("0" + (x.getMonth() + 1)).slice(-2) + "-" + ("0" + x.getDate()).slice(-2); }
  function today() { return dkey(new Date()); }
  function markPlayed() { var t = today(); if (store.dates.indexOf(t) < 0) store.dates.push(t); }
  function streak() {
    var set = {}; store.dates.forEach(function (d) { set[d] = 1; });
    var d = new Date(), n = 0;
    if (!set[dkey(d)]) d.setDate(d.getDate() - 1);
    while (set[dkey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function addCoins(n) { store.coins = (store.coins || 0) + n; if (n > 0) todayStats().coins += n; }
  function todayStats() {
    var t = today();
    if (!store.today || store.today.date !== t) store.today = { date: t, secs: 0, answered: 0, correct: 0, coins: 0, days: [], extra: 0 };
    return store.today;
  }
  function tally(ok) { var t = todayStats(); t.answered++; if (ok) t.correct++; }
  function limitSecs() { return store.limit ? (store.limit + todayStats().extra) * 60 : Infinity; }
  function secsLeft() { return Math.max(0, limitSecs() - todayStats().secs); }

  // ---------- helpers ----------
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function cap(w) { return w.charAt(0).toUpperCase() + w.slice(1); }
  function norm(s) { return String(s).trim().toLowerCase().replace(/[‘’`]/g, "'").replace(/\s+/g, " "); }
  function starsFor(pct) { return pct >= 0.9 ? 3 : pct >= 0.75 ? 2 : pct >= 0.5 ? 1 : 0; }
  function startsBlank(s) { return s.trim().indexOf("_") === 0; }
  function fullSentence(w) { var s = BANK[w].s; return s.replace("_", startsBlank(s) ? cap(w) : w); }
  function blankSentence(w) { return esc(BANK[w].s).replace("_", '<span class="blank" id="blank">&nbsp;</span>'); }
  function fillBlank(w) { var bl = document.getElementById("blank"); if (bl) bl.textContent = startsBlank(BANK[w].s) ? cap(w) : w; }
  function isUnlocked(d) { return store.unlockAll || d === 1 || !!store.done[d - 1] || !!store.done[d]; }
  function nextDay() { for (var i = 1; i <= DAYS.length; i++) if (!store.done[i]) return i; return null; }
  function on(sel, ev, fn) { var el = typeof sel === "string" ? app.querySelector(sel) : sel; if (el) el["on" + ev] = fn; return el; }
  var timers = [];
  function stopTimers() { timers.forEach(function (t) { clearInterval(t); clearTimeout(t); }); timers = []; document.onkeydown = null; }
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function every(fn, ms) { timers.push(setInterval(fn, ms)); }
  function view(html) { window.ASQ_writing = false; stopTimers(); if (window.speechSynthesis) speechSynthesis.cancel(); app.innerHTML = html; window.scrollTo(0, 0); }

  // ---------- sound ----------
  var actx = null;
  function tone(freqs, type, gap, vol) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var t = actx.currentTime;
      freqs.forEach(function (f, i) {
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t + i * gap);
        g.gain.exponentialRampToValueAtTime(vol, t + i * gap + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * gap + 0.2);
        o.connect(g); g.connect(actx.destination); o.start(t + i * gap); o.stop(t + i * gap + 0.22);
      });
    } catch (e) {}
  }
  function beep(good) { good ? tone([660, 880], "triangle", 0.1, 0.18) : tone([300, 220], "sine", 0.11, 0.16); }
  function fanfare() { tone([523, 659, 784, 1047], "triangle", 0.12, 0.2); }
  function pop() { tone([900], "square", 0, 0.06); }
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
  function sayWord(w) { say(w + ". " + fullSentence(w) + " " + w + "."); }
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
  function coinBurst(n, anchor) {
    if (!n) return;
    var el = document.createElement("div"); el.className = "coinpop"; el.textContent = "+" + n + " 🪙";
    var r = anchor ? anchor.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0 };
    el.style.left = (r.left + r.width / 2) + "px"; el.style.top = r.top + "px";
    document.body.appendChild(el); setTimeout(function () { el.remove(); }, 1000);
    var c = document.getElementById("coins"); if (c) c.textContent = store.coins;
  }

  function topbar(back) {
    return '<div class="top">' + (back ? '<button class="iconbtn" data-home aria-label="Home">🏠</button>' : "") +
      '<div class="spacer"></div>' + (store.limit ? '<div class="pill" id="tleft">⏳ <b>' + Math.ceil(secsLeft() / 60) + '</b> min</div>' : "") + '<div class="pill">🔥 <b>' + streak() + '</b></div><div class="pill">🪙 <b id="coins">' + (store.coins || 0) + '</b></div></div>';
  }
  function wireHome(confirmMsg) { on("[data-home]", "click", function () { if (!confirmMsg || confirm(confirmMsg)) home(); }); }

  // ---------- home ----------
  function home() {
    inDay = false;
    var doneCount = Object.keys(store.done).length, stars = 0;
    Object.keys(store.done).forEach(function (d) { stars += store.done[d].stars || 0; });
    var nd = nextDay(), stickers = doneCount + store.eggs.length;
    var h = '<div class="wrap">' + topbar(false) +
      '<div class="hero"><div class="badge">✏️</div><div><h1>Amber\'s Spelling Quest</h1>' +
      '<p>' + (nd ? "Today is Day " + nd + ". You can do it!" : "You finished all 40 days! 🎉") + '</p></div></div>' +
      '<div class="bar"><i style="width:' + (doneCount / 40 * 100) + '%"></i></div>';
    if (nd) h += '<button class="btn block big" data-go="' + nd + '">▶ Start Day ' + nd + '</button>';
    h += '<div class="tiles">' +
      '<button class="tile arcade" data-arcade><span class="ti">🎮</span><b>Arcade</b><small>6 word games</small></button>' +
      '<button class="tile shop" data-shop><span class="ti">🛍️</span><b>Shop</b><small>Spend your coins</small></button>' +
      '<button class="tile room" data-room><span class="ti">🏠</span><b>My Room</b><small>Decorate it!</small></button>' +
      '<button class="tile dolly" data-doll><span class="ti">👗</span><b>My Doll</b><small>Dress her up</small></button>' +
      '<button class="tile oc wide" data-oc><span class="ti">🎓</span><b>OC Prep</b><small>Thinking · Maths · Writing</small></button>' +
      '<button class="tile write wide" data-write><span class="ti">✍️</span><b>Writing Week</b><small>NAPLAN writing coach</small></button>' +
      '<button class="tile book wide" data-book><span class="ti">📒</span><b>Sticker book</b><small>' + stickers + '/60 collected</small></button>' +
      '</div>' +
      '<div class="section-title">My 40-day map · ⭐ ' + stars + '</div><div class="days">';
    DAYS.forEach(function (d) {
      var rec = store.done[d.day], un = isUnlocked(d.day), cls = "day";
      if (rec) cls += " done"; else if (d.day === nd) cls += " next"; else if (!un) cls += " locked";
      if (d.q.some(function (q) { return q.l === "D"; })) cls += " diff";
      var top = rec ? '<span class="stk">' + DAY_STICKERS[d.day - 1] + '</span>' : "<small>DAY</small>";
      var st = rec ? "★★★".slice(0, rec.stars) + "☆☆☆".slice(rec.stars) : (un ? "" : "🔒");
      h += '<button class="' + cls + '" data-go="' + d.day + '"' + (un ? "" : " disabled") + '>' + top + d.day + '<span class="st">' + st + '</span></button>';
    });
    h += '</div><div class="legend"><span><i style="background:var(--mint);border:1px solid #bfe9d3"></i>Done</span>' +
      '<span><i style="background:var(--brand)"></i>Next</span><span><i style="background:var(--brand-2)"></i>Harder words</span></div>' +
      '<button class="parent-link" data-parent>For parents</button></div>';
    view(h);
    app.querySelectorAll("[data-go]").forEach(function (b) { b.onclick = function () { startDay(+b.dataset.go); }; });
    on("[data-parent]", "click", parent);
    on("[data-arcade]", "click", arcade);
    on("[data-book]", "click", book);
    on("[data-shop]", "click", function () { window.ASQ.shop(); });
    on("[data-write]", "click", function () { window.ASQ.writing(); });
    on("[data-oc]", "click", function () { window.ASQ.oc(); });
    on("[data-room]", "click", function () { window.ASQ.room(); });
    on("[data-doll]", "click", function () { window.ASQ.doll(); });
  }

  // ---------- daily session ----------
  var S = null, inDay = false, pendingLock = false;
  function reviewWord(day) {
    var todayW = {}; day.q.forEach(function (q) { todayW[q.w] = 1; });
    var list = Object.keys(store.mistakes).filter(function (w) { return !todayW[w] && BANK[w]; })
      .sort(function (a, b) { return store.mistakes[b] - store.mistakes[a]; });
    return list[0] || day.fb;
  }
  function startDay(n) {
    inDay = true;
    var day = DAYS[n - 1];
    var qs = day.q.map(function (q) { return { w: q.w, s: q.s, m: q.m, t: q.t, l: q.l }; });
    if (day.review) { var w = reviewWord(day), b = BANK[w]; qs.push({ w: w, s: b.s, m: b.m, t: "review", l: b.l }); }
    S = { day: n, qs: qs, i: 0, right: 0, wrong: [], scored: true, combo: 0, maxCombo: 0, coins: 0 };
    question();
  }
  function practise(words) {
    var qs = words.map(function (w) { var b = BANK[w]; return { w: w, s: b.s, m: b.m, t: "review", l: b.l }; });
    S = { day: S.day, qs: shuffle(qs), i: 0, right: 0, wrong: [], scored: false, combo: 0, maxCombo: 0, coins: 0 };
    question();
  }
  var KIND = {
    choose: ["✔︎ Choose the right spelling", "choose"], fill: ["✎ Fill the gap", "fill"],
    spot: ["🔍 Find the mistake", "spot"], review: ["⟲ Review word", "review"]
  };
  function typeBox(ph) {
    return '<div class="typebox"><input id="inp" class="word" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="' + ph + '">' +
      '<button class="btn" id="check">Check</button></div>';
  }
  function comboHtml(c) { return c >= 2 ? "🔥 " + c + " in a row!" : "&nbsp;"; }
  function question() {
    var q = S.qs[S.i], n = S.qs.length;
    var h = '<div class="wrap"><div class="top"><button class="iconbtn" data-home aria-label="Home">🏠</button>' +
      '<div class="progress"><i style="width:' + (S.i / n * 100) + '%"></i></div><div class="count">' + (S.i + 1) + '/' + n + '</div></div>' +
      '<div class="combo' + (S.combo >= 2 ? " hot" : "") + '" id="combo">' + comboHtml(S.combo) + '</div>' +
      '<div class="card"><span class="kind ' + KIND[q.t][1] + '">' + KIND[q.t][0] + (S.scored ? "" : " · practice") + '</span>';
    if (q.t === "choose") {
      h += '<p class="prompt">Which word is spelt correctly?</p><button class="speak" data-say>🔊 Hear the word</button>' +
        '<div class="opts">' + shuffle([q.w].concat(q.m)).map(function (o) { return '<button class="opt word" data-o="' + esc(o) + '">' + esc(o) + '</button>'; }).join("") + '</div>';
    } else if (q.t === "fill") {
      var capIt = startsBlank(q.s);
      h += '<p class="prompt">Choose the correct word to fill the gap.</p><div class="sentence">' + blankSentence(q.w) + '</div>' +
        '<button class="speak" data-say>🔊 Read it to me</button>' +
        '<div class="opts">' + shuffle([q.w].concat(q.m)).map(function (o) { return '<button class="opt word" data-o="' + esc(o) + '">' + esc(capIt ? cap(o) : o) + '</button>'; }).join("") + '</div>';
    } else if (q.t === "spot") {
      var bad = startsBlank(q.s) ? cap(q.m[0]) : q.m[0];
      var toks = q.s.split(" ").map(function (tk) {
        var isT = tk.indexOf("_") >= 0;
        return '<span class="tok"' + (isT ? ' data-target="1"' : "") + '>' + esc(isT ? tk.replace("_", bad) : tk) + '</span>';
      }).join(" ");
      h += '<p class="prompt">One word is spelt wrong. Tap it, then write it correctly.</p><div class="sentence">' + toks + '</div>' +
        '<div id="typearea" style="display:none">' + typeBox("Correct spelling") + '</div>';
    } else {
      var letters = q.w.split("").map(function (c, i) { return i === 0 ? c : (/[a-z]/i.test(c) ? "_" : c); }).join(" ");
      h += '<p class="prompt">Listen, then write the missing word.</p><div class="sentence">' + blankSentence(q.w) + '</div>' +
        '<button class="speak" data-say>🔊 Read it to me</button><div class="letters">' + esc(letters) + '</div>' + typeBox("Type the word");
    }
    h += '<div class="feedback" id="fb"></div><div class="next-row" id="nx"><button class="btn block" id="next">' +
      (S.i + 1 < n ? "Next ➜" : "See my stars ⭐") + '</button></div></div></div>';
    view(h);
    wireHome(S.i === 0 ? null : "Leave this day? Your answers so far won't be saved.");
    on("[data-say]", "click", function () { q.t === "choose" ? sayWord(q.w) : say(fullSentence(q.w)); });
    on("#next", "click", advance);
    if (q.t === "choose" || q.t === "fill") {
      app.querySelectorAll(".opt").forEach(function (b) {
        b.onclick = function () {
          var ok = b.dataset.o === q.w;
          app.querySelectorAll(".opt").forEach(function (x) { x.disabled = true; if (x.dataset.o === q.w) x.classList.add("right"); });
          if (!ok) b.classList.add("wrong");
          fillBlank(q.w);
          finish(ok, b);
        };
      });
    } else if (q.t === "spot") {
      var misses = 0;
      app.querySelectorAll(".tok").forEach(function (t) {
        t.onclick = function () {
          if (app.querySelector(".tok.found")) return;
          if (t.dataset.target) {
            t.classList.add("found"); document.getElementById("typearea").style.display = "block";
            document.getElementById("inp").focus(); wireType(q);
          } else {
            misses++; t.classList.remove("miss"); void t.offsetWidth; t.classList.add("miss");
            if (misses >= 2) app.querySelector("[data-target]").classList.add("hint");
          }
        };
      });
    } else {
      wireType(q);
      later(function () { var i = document.getElementById("inp"); if (i) i.focus(); }, 50);
    }
  }
  function wireType(q) {
    var inp = document.getElementById("inp"), btn = document.getElementById("check");
    function check() {
      if (!inp.value.trim() || inp.disabled) return;
      var ok = norm(inp.value) === norm(q.w);
      inp.disabled = true; btn.style.display = "none"; inp.classList.add(ok ? "right" : "wrong");
      fillBlank(q.w);
      finish(ok, inp);
    }
    btn.onclick = check; inp.onkeydown = function (e) { if (e.key === "Enter") check(); };
  }
  var CHEERS = ["Brilliant!", "Super speller!", "Yes! Spot on!", "Fantastic!", "You nailed it!", "Great work!", "Awesome!"];
  function finish(ok, anchor) {
    beep(ok); tally(ok);
    var q = S.qs[S.i], fb = document.getElementById("fb");
    if (ok) {
      S.right++; S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
      var c = S.scored ? 2 + (S.combo >= 3 ? 1 : 0) + (S.combo >= 6 ? 1 : 0) : 1;
      S.coins += c; addCoins(c); coinBurst(c, anchor);
      fb.className = "feedback show good"; fb.innerHTML = "🎉 " + pick(CHEERS) + (S.combo >= 3 ? ' <span class="small">🔥 combo bonus!</span>' : "");
    } else {
      S.combo = 0; S.wrong.push(q.w);
      fb.className = "feedback show bad"; fb.innerHTML = 'Not quite. The correct spelling is <span class="word">' + esc(q.w) + '</span>';
    }
    var cb = document.getElementById("combo");
    cb.className = "combo" + (S.combo >= 2 ? " hot" : ""); cb.innerHTML = comboHtml(S.combo);
    if (S.scored) {
      if (ok && q.t === "review") delete store.mistakes[q.w];
      if (!ok) store.mistakes[q.w] = (store.mistakes[q.w] || 0) + 1;
    }
    save();
    document.getElementById("nx").classList.add("show");
    document.getElementById("next").focus({ preventScroll: true });
  }
  function advance() { S.i++; if (S.i < S.qs.length) question(); else results(); }

  function results() {
    inDay = false;
    var n = S.qs.length, pct = S.right / n, st = starsFor(pct), newSticker = false;
    if (S.scored) {
      var prev = store.done[S.day];
      newSticker = !prev;
      var starCoins = Math.max(0, st - (prev ? prev.stars : 0)) * 5;
      addCoins(starCoins); S.coins += starCoins;
      if (todayStats().days.indexOf(S.day) < 0 && !prev) todayStats().days.push(S.day);
      store.done[S.day] = { best: Math.max(prev ? prev.best : 0, S.right), total: n, stars: Math.max(prev ? prev.stars : 0, st), last: today() };
    }
    markPlayed(); save();
    var msg = !S.scored ? "Practice done!" : st === 3 ? "Amazing, Amber!" : st === 2 ? "Great job, Amber!" : st === 1 ? "Good effort!" : "Keep practising!";
    var h = '<div class="wrap">' + topbar(false) + '<div class="card result">' +
      (S.scored ? '<div class="big-stars">' + [1, 2, 3].map(function (i) { return '<span class="' + (i <= st ? "" : "off") + '">⭐</span>'; }).join("") + '</div>' : '<div class="big-stars">💪</div>') +
      '<h2>' + msg + '</h2><div class="score">Day ' + S.day + ' · ' + S.right + ' out of ' + n + ' correct</div>' +
      '<div class="earn"><span>🪙 +' + S.coins + ' coins</span>' + (S.maxCombo >= 3 ? '<span>🔥 best combo ' + S.maxCombo + '</span>' : "") + '</div>';
    if (newSticker) h += '<div class="newsticker"><div class="stk-big">' + DAY_STICKERS[S.day - 1] + '</div><b>New sticker for your book!</b></div>';
    if (S.wrong.length) h += '<div class="section-title">Words to practise</div><div class="misslist">' + S.wrong.map(function (w) { return '<span class="chip">' + esc(w) + '</span>'; }).join("") + '</div>';
    else h += '<div class="misslist"><span class="chip ok">Every word correct!</span></div>';
    h += '<div class="stack">';
    if (S.wrong.length) h += '<button class="btn block" id="prac">✍️ Practise these words</button>';
    h += '<button class="btn block alt" id="arc">🎮 Play the arcade</button><button class="btn block alt" id="home2">🏠 Back to my map</button></div></div></div>';
    view(h);
    if (st >= 2 || !S.scored || newSticker) { confetti(); fanfare(); }
    if (pendingLock || secsLeft() <= 0) setTimeout(lockScreen, 3500);
    var wrong = S.wrong.slice();
    on("#prac", "click", function () { practise(wrong); });
    on("#arc", "click", arcade);
    on("#home2", "click", home);
  }

  // ---------- sticker book ----------
  function book() {
    var allEggs = store.eggs.length >= EGG_STICKERS.length;
    var h = '<div class="wrap">' + topbar(true) + '<h2 class="pagetitle">📒 My sticker book</h2>' +
      '<p class="sub">Finish a day to win its sticker. Get 3 stars to make it shine!</p><div class="album">';
    DAYS.forEach(function (d, i) {
      var rec = store.done[d.day];
      h += '<div class="slot' + (rec ? " got" : "") + (rec && rec.stars === 3 ? " gold" : "") + '">' + (rec ? DAY_STICKERS[i] : '<span class="q">?</span>') + '<small>' + d.day + '</small></div>';
    });
    h += '</div><div class="section-title">Mystery eggs</div>' +
      '<div class="eggrow"><button class="egg" id="buy"' + (store.coins < eggPrice() || allEggs ? " disabled" : "") + '>🥚</button>' +
      '<div><b>' + (allEggs ? "You hatched them all!" : "Hatch an egg for 🪙 " + eggPrice()) + '</b><br><small>' +
      (allEggs ? "" : store.coins < eggPrice() ? "You need " + (eggPrice() - store.coins) + " more coins" : "Tap the egg!") + ' · ' + store.eggs.length + '/' + EGG_STICKERS.length + ' hatched</small></div></div>' +
      '<div class="album small">' + EGG_STICKERS.map(function (e) { var g = store.eggs.indexOf(e) >= 0; return '<div class="slot' + (g ? " got" : "") + '">' + (g ? e : '<span class="q">?</span>') + '</div>'; }).join("") + '</div></div>';
    view(h);
    wireHome();
    on("#buy", "click", function () {
      var left = EGG_STICKERS.filter(function (e) { return store.eggs.indexOf(e) < 0; });
      if (store.coins < eggPrice() || !left.length) return;
      store.coins -= eggPrice(); var got = pick(left); store.eggs.push(got); save();
      document.getElementById("coins").textContent = store.coins;
      var egg = document.getElementById("buy"); egg.disabled = true; egg.classList.add("wobble");
      tone([400, 500, 600], "triangle", 0.15, 0.12);
      later(function () { egg.classList.remove("wobble"); egg.classList.add("hatched"); egg.textContent = got; fanfare(); confetti(); }, 1300);
      later(book, 3200);
    });
  }

  // ---------- arcade ----------
  function wordPool() {
    var days = Object.keys(store.done).map(Number);
    var nd = nextDay(); if (nd && days.indexOf(nd) < 0) days.push(nd);
    var pool = [];
    days.forEach(function (d) { DAYS[d - 1].q.forEach(function (q) { pool.push(q.w); }); });
    Object.keys(store.mistakes).forEach(function (w) { if (BANK[w]) pool.push(w, w, w); });
    return pool;
  }
  function draw(n, filter) {
    var pool = shuffle(wordPool().filter(filter || function () { return true; })), out = [], seen = {};
    for (var i = 0; i < pool.length && out.length < n; i++) if (!seen[pool[i]]) { seen[pool[i]] = 1; out.push(pool[i]); }
    return out;
  }
  function wrongOnce(w) { tally(false); store.mistakes[w] = (store.mistakes[w] || 0) + 1; }
  function rightOnce(w) { tally(true); if (store.mistakes[w]) { store.mistakes[w]--; if (store.mistakes[w] <= 0) delete store.mistakes[w]; } }

  var GAMES = [
    { id: "bubble", icon: "🫧", name: "Bubble Pop", desc: "Pop the bubble with the right spelling before it floats away!", run: bubbleGame },
    { id: "builder", icon: "🧩", name: "Letter Builder", desc: "Tap the letter tiles in the right order to build the word.", run: builderGame },
    { id: "speed", icon: "⚡", name: "Speed Check", desc: "Right or wrong? Answer as many as you can in 60 seconds.", run: speedGame },
    { id: "rocket", icon: "🚀", name: "Rocket Rescue", desc: "Guess the letters to fuel the rocket and blast off!", run: rocketGame },
    { id: "wsearch", icon: "🔎", name: "Word Search", desc: "Find your spelling words hidden in the letter grid!", run: wordSearchGame },
    { id: "groups", icon: "🦁", name: "Animal Groups", desc: "A pride of lions, a mob of kangaroos… learn group names and win the animals!", run: function () { window.ASQ.collective(); } }
  ];
  function arcade() {
    var h = '<div class="wrap">' + topbar(true) + '<h2 class="pagetitle">🎮 Arcade</h2><p class="sub">Play with the words you have learned. Every right answer earns coins!</p><div class="games">';
    GAMES.forEach(function (g) {
      h += '<button class="game g-' + g.id + '" data-g="' + g.id + '"><span class="gi">' + g.icon + '</span><span class="gt"><b>' + g.name + '</b><small>' + g.desc + '</small>' +
        (store.best[g.id] ? '<em>🏅 Best: ' + store.best[g.id] + '</em>' : "") + '</span></button>';
    });
    h += '</div></div>';
    view(h);
    wireHome();
    app.querySelectorAll("[data-g]").forEach(function (b) { b.onclick = function () { GAMES.filter(function (g) { return g.id === b.dataset.g; })[0].run(); }; });
  }
  function gameHeader(title, right) {
    return '<div class="wrap"><div class="top"><button class="iconbtn" data-back aria-label="Back">←</button><b class="gtitle">' + title + '</b><div class="spacer"></div>' + right + '</div>';
  }
  function wireBack() { on("[data-back]", "click", arcade); }
  function gameOver(id, title, score, label, coins, again) {
    var best = store.best[id] || 0, nb = score > best;
    if (nb) store.best[id] = score;
    addCoins(coins); markPlayed(); save();
    view('<div class="wrap">' + topbar(true) + '<div class="card result"><div class="big-stars">' + (nb ? "🏅" : "🎮") + '</div><h2>' + title + '</h2>' +
      '<div class="score">' + label + '</div><div class="earn"><span>🪙 +' + coins + ' coins</span>' + (nb ? "<span>🏅 New best!</span>" : "<span>Best: " + best + "</span>") + '</div>' +
      '<div class="stack"><button class="btn block" id="again">🔁 Play again</button><button class="btn block alt" id="arc">🎮 Other games</button></div></div></div>');
    if (score > 0) { confetti(); fanfare(); }
    wireHome(); on("#again", "click", again); on("#arc", "click", arcade);
  }

  // Bubble Pop
  function bubbleGame() {
    var words = draw(10), i = 0, score = 0, lives = 3;
    function round() {
      if (i >= words.length || lives <= 0) return gameOver("bubble", lives > 0 ? "All bubbles popped!" : "Out of hearts!", score, score + " correct out of " + words.length, score, bubbleGame);
      var w = words[i], opts = shuffle([w].concat(BANK[w].m)), capIt = startsBlank(BANK[w].s);
      var h = gameHeader("🫧 Bubble Pop", '<div class="pill">' + "❤️".repeat(lives) + "🤍".repeat(3 - lives) + '</div><div class="pill">' + (i + 1) + '/' + words.length + '</div>') +
        '<div class="card"><div class="sentence small">' + blankSentence(w) + '</div><button class="speak" data-say>🔊 Hear it</button>' +
        '<div class="pond" id="pond">' + opts.map(function (o, k) {
          return '<button class="bubble word" data-o="' + esc(o) + '" style="left:' + (2 + k * 24.5) + '%;animation-delay:' + (k * 0.4).toFixed(1) + 's;animation-duration:' + (9 + Math.random() * 2).toFixed(1) + 's">' + esc(capIt ? cap(o) : o) + '</button>';
        }).join("") + '</div><div class="feedback" id="fb"></div></div></div>';
      view(h); wireBack(); on("[data-say]", "click", function () { say(fullSentence(w)); }); say(fullSentence(w));
      var done = false;
      function end(ok, el) {
        if (done) return; done = true;
        app.querySelectorAll(".bubble").forEach(function (b) { b.style.animationPlayState = "paused"; b.disabled = true; if (b.dataset.o === w) b.classList.add("right"); });
        var fb = document.getElementById("fb");
        if (ok) { score++; rightOnce(w); pop(); beep(true); el.classList.add("popped"); fb.className = "feedback show good"; fb.innerHTML = "🎉 " + pick(CHEERS); }
        else { lives--; wrongOnce(w); beep(false); fb.className = "feedback show bad"; fb.innerHTML = 'The right spelling is <span class="word">' + esc(w) + '</span>'; }
        fillBlank(w); save(); i++; later(round, ok ? 1100 : 2200);
      }
      app.querySelectorAll(".bubble").forEach(function (b) {
        b.onclick = function () { if (b.dataset.o === w) end(true, b); else { b.classList.add("burst"); end(false, b); } };
        if (b.dataset.o === w) b.addEventListener("animationend", function () { end(false, b); });
      });
    }
    round();
  }

  // Letter Builder
  function builderGame() {
    var words = draw(8, function (w) { return /^[a-z]+$/i.test(w) && w.length >= 3 && w.length <= 11; }), i = 0, score = 0;
    function round() {
      if (i >= words.length) return gameOver("builder", "Words built!", score, score + " out of " + words.length + " built first try", score * 2, builderGame);
      var w = words[i], letters = w.toLowerCase().split(""), tiles = shuffle(letters);
      if (tiles.join("") === letters.join("")) tiles.reverse();
      var placed = [], mistakes = 0;
      var h = gameHeader("🧩 Letter Builder", '<div class="pill">' + (i + 1) + '/' + words.length + '</div>') +
        '<div class="card"><div class="sentence small">' + blankSentence(w) + '</div><button class="speak" data-say>🔊 Hear the word</button>' +
        '<div class="slots" id="slots">' + letters.map(function () { return '<span class="slotl"></span>'; }).join("") + '</div>' +
        '<div class="tiles2">' + tiles.map(function (c, k) { return '<button class="ltile word" data-k="' + k + '">' + c + '</button>'; }).join("") + '</div>' +
        '<div class="row2"><button class="btn alt" id="undo">⌫ Undo</button></div><div class="feedback" id="fb"></div></div></div>';
      view(h); wireBack(); on("[data-say]", "click", function () { sayWord(w); }); sayWord(w);
      var slots = app.querySelectorAll(".slotl"), busy = false;
      function render() { slots.forEach(function (s, k) { s.textContent = placed[k] !== undefined ? tiles[placed[k]] : ""; s.classList.toggle("filled", placed[k] !== undefined); }); }
      app.querySelectorAll(".ltile").forEach(function (b) {
        b.onclick = function () {
          if (b.disabled || busy) return;
          placed.push(+b.dataset.k); b.disabled = true; render(); pop();
          if (placed.length < letters.length) return;
          var attempt = placed.map(function (k) { return tiles[k]; }).join(""), fb = document.getElementById("fb");
          busy = true;
          if (attempt === letters.join("")) {
            if (!mistakes) { score++; rightOnce(w); }
            beep(true); document.getElementById("slots").classList.add("win");
            fb.className = "feedback show good"; fb.innerHTML = "🎉 " + pick(CHEERS);
            save(); i++; later(round, 1300);
          } else {
            mistakes++; if (mistakes === 1) wrongOnce(w); save(); beep(false);
            document.getElementById("slots").classList.add("shake");
            fb.className = "feedback show bad";
            fb.innerHTML = mistakes >= 2 ? 'It\'s spelt <span class="word">' + esc(w) + '</span>. Now you build it!' : "Not quite — try again!";
            later(function () {
              placed = []; busy = false;
              app.querySelectorAll(".ltile").forEach(function (t) { t.disabled = false; });
              document.getElementById("slots").classList.remove("shake"); render();
            }, 900);
          }
        };
      });
      on("#undo", "click", function () { if (busy) return; var k = placed.pop(); if (k !== undefined) { app.querySelector('.ltile[data-k="' + k + '"]').disabled = false; render(); } });
    }
    round();
  }

  // Speed Check
  function speedGame() {
    var pool = shuffle(wordPool()), t = 60, score = 0, combo = 0, answered = 0, cur = null, k = 0, locked = false;
    var h = gameHeader("⚡ Speed Check", '<div class="pill">⏱ <b id="time">60</b></div><div class="pill">⭐ <b id="sc">0</b></div>') +
      '<div class="card speedcard"><p class="prompt center">Is this word spelt correctly?</p><div class="combo" id="combo">&nbsp;</div>' +
      '<div class="bigword word" id="bw"></div><div class="feedback center" id="fb"></div>' +
      '<div class="yn"><button class="btn no" id="no">✗ Wrong</button><button class="btn yes" id="yes">✓ Right</button></div></div></div>';
    view(h); wireBack();
    function next() {
      var w = pool[k++ % pool.length], right = Math.random() < 0.5;
      cur = { w: w, shown: right ? w : pick(BANK[w].m), right: right };
      var bw = document.getElementById("bw"); if (!bw) return;
      bw.textContent = cur.shown; bw.className = "bigword word";
      document.getElementById("fb").className = "feedback center";
      locked = false;
    }
    function answer(saysRight) {
      if (locked || t <= 0) return; locked = true; answered++;
      var ok = saysRight === cur.right, fb = document.getElementById("fb"), bw = document.getElementById("bw");
      if (ok) { tally(true); combo++; score += combo >= 5 ? 2 : 1; beep(true); bw.classList.add("good"); fb.className = "feedback show good center"; fb.innerHTML = combo >= 5 ? "🔥 Double points!" : "✓ Yes!"; }
      else { combo = 0; beep(false); bw.classList.add("bad"); if (!cur.right) wrongOnce(cur.w); else tally(false); save(); fb.className = "feedback show bad center"; fb.innerHTML = cur.right ? "That one was spelt right!" : 'It should be <span class="word">' + esc(cur.w) + '</span>'; }
      document.getElementById("sc").textContent = score;
      var cb = document.getElementById("combo"); cb.className = "combo" + (combo >= 3 ? " hot" : ""); cb.innerHTML = combo >= 3 ? "🔥 " + combo + " in a row" : "&nbsp;";
      later(next, ok ? 500 : 1600);
    }
    on("#yes", "click", function () { answer(true); }); on("#no", "click", function () { answer(false); });
    document.onkeydown = function (e) { if (e.key === "ArrowRight") answer(true); if (e.key === "ArrowLeft") answer(false); };
    next();
    every(function () {
      t--; var el = document.getElementById("time"); if (el) el.textContent = t;
      if (t <= 0) gameOver("speed", "Time's up!", score, score + " points · " + answered + " answered", Math.ceil(score / 2), speedGame);
    }, 1000);
  }

  // Word Search
  function wordSearchGame() {
    var N = 10, DIRS = [[0, 1], [1, 0], [1, 1]], COLS = ["#ffd166", "#8fd3ff", "#b9f2a1", "#ffb3d1", "#d0b8ff", "#ffc49b", "#9ff0e0", "#f7e08a"];
    var cand = draw(14, function (w) { return /^[a-z]+$/i.test(w) && w.length >= 3 && w.length <= 9; });
    cand.sort(function (a, b) { return b.length - a.length; });
    var grid = [], placed = [];
    for (var r = 0; r < N; r++) { grid.push([]); for (var c = 0; c < N; c++) grid[r].push(""); }
    cand.forEach(function (w) {
      if (placed.length >= 8) return;
      var lw = w.toLowerCase();
      for (var t = 0; t < 300; t++) {
        var d = pick(DIRS), r0 = Math.floor(Math.random() * N), c0 = Math.floor(Math.random() * N);
        var r1 = r0 + d[0] * (lw.length - 1), c1 = c0 + d[1] * (lw.length - 1);
        if (r1 >= N || c1 >= N) continue;
        var ok = true;
        for (var i = 0; i < lw.length; i++) { var g = grid[r0 + d[0] * i][c0 + d[1] * i]; if (g && g !== lw[i]) { ok = false; break; } }
        if (!ok) continue;
        var cells = [];
        for (i = 0; i < lw.length; i++) { grid[r0 + d[0] * i][c0 + d[1] * i] = lw[i]; cells.push((r0 + d[0] * i) * N + c0 + d[1] * i); }
        placed.push({ w: w, cells: cells, found: false });
        return;
      }
    });
    var abc = "abcdefghijklmnoprstuwy";
    for (r = 0; r < N; r++) for (c = 0; c < N; c++) if (!grid[r][c]) grid[r][c] = abc[Math.floor(Math.random() * abc.length)];
    placed.sort(function (a, b) { return a.w.localeCompare(b.w); });
    var start = Date.now(), nFound = 0, hints = 0;
    var h = gameHeader("🔎 Word Search", '<div class="pill">⏱ <b id="clock">0:00</b></div><div class="pill"><b id="nf">0</b>/' + placed.length + '</div>') +
      '<div class="card"><p class="prompt" style="margin-bottom:10px">Find these words. Drag across a word, or tap its first and last letter.</p>' +
      '<div class="wlist">' + placed.map(function (p, k) { return '<button class="wl word" data-w="' + k + '">' + esc(p.w) + '</button>'; }).join("") + '</div>' +
      '<div class="wgrid" id="wg" style="grid-template-columns:repeat(' + N + ',1fr)">' +
      grid.map(function (row, r) { return row.map(function (ch, c) { return '<div class="wc word" data-i="' + (r * N + c) + '">' + ch + '</div>'; }).join(""); }).join("") +
      '</div><div class="row2"><button class="btn alt" id="hint">💡 Hint</button></div><div class="feedback" id="fb"></div></div></div>';
    view(h); wireBack();
    var cellsEl = app.querySelectorAll(".wc");
    every(function () { var el = document.getElementById("clock"), t = Math.floor((Date.now() - start) / 1000); if (el) el.textContent = Math.floor(t / 60) + ":" + ("0" + t % 60).slice(-2); }, 1000);
    app.querySelectorAll(".wl").forEach(function (b) { b.onclick = function () { sayWord(placed[+b.dataset.w].w); }; });
    function line(a, b) {
      var ra = Math.floor(a / N), ca = a % N, rb = Math.floor(b / N), cb = b % N, dr = rb - ra, dc = cb - ca;
      var len = Math.max(Math.abs(dr), Math.abs(dc));
      if (!(dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc))) return null;
      var out = [];
      for (var i = 0; i <= len; i++) out.push((ra + (len ? dr / len : 0) * i) * N + ca + (len ? dc / len : 0) * i);
      return out;
    }
    function paint(sel) { cellsEl.forEach(function (c) { c.classList.remove("sel"); }); (sel || []).forEach(function (i) { cellsEl[i].classList.add("sel"); }); }
    function check(sel) {
      paint(null);
      if (!sel || sel.length < 2) return;
      var key = sel.join(","), rkey = sel.slice().reverse().join(",");
      var hit = placed.filter(function (p) { return !p.found && (p.cells.join(",") === key || p.cells.join(",") === rkey); })[0];
      var fb = document.getElementById("fb");
      if (!hit) { beep(false); fb.className = "feedback show bad"; fb.innerHTML = "Not a word on the list — keep looking!"; return; }
      hit.found = true; nFound++;
      var col = COLS[(nFound - 1) % COLS.length];
      hit.cells.forEach(function (i) { cellsEl[i].classList.add("found"); cellsEl[i].style.background = col; });
      var lb = app.querySelector('.wl[data-w="' + placed.indexOf(hit) + '"]'); lb.classList.add("done"); lb.style.background = col;
      document.getElementById("nf").textContent = nFound;
      rightOnce(hit.w); addCoins(1); coinBurst(1, lb); save(); beep(true); say(hit.w);
      fb.className = "feedback show good"; fb.innerHTML = "🎉 " + pick(CHEERS) + ' <span class="word">' + esc(hit.w) + '</span>';
      if (nFound === placed.length) {
        var secs = Math.floor((Date.now() - start) / 1000), coins = Math.max(2, placed.length - hints);
        later(function () { gameOver("wsearch", "Puzzle solved!", placed.length - hints, "Found all " + placed.length + " words in " + Math.floor(secs / 60) + ":" + ("0" + secs % 60).slice(-2) + (hints ? " · " + hints + " hint" + (hints > 1 ? "s" : "") : " · no hints!"), coins, wordSearchGame); }, 1200);
      }
    }
    // pointer: drag from first to last letter, or tap first then last
    var wg = document.getElementById("wg"), anchor = null, dragging = false, startCell = null;
    function cellAt(e) { var el = document.elementFromPoint(e.clientX, e.clientY); return el && el.classList.contains("wc") ? +el.dataset.i : null; }
    wg.addEventListener("pointerdown", function (e) {
      var i = cellAt(e); if (i === null) return;
      e.preventDefault(); dragging = true; startCell = i;
      if (anchor === null) paint([i]); else paint(line(anchor, i) || [i]);
    });
    wg.addEventListener("pointermove", function (e) {
      if (!dragging) return; var i = cellAt(e); if (i === null) return;
      paint(line(anchor !== null ? anchor : startCell, i) || [anchor !== null ? anchor : startCell]);
    });
    function up(e) {
      if (!dragging) return; dragging = false;
      var i = cellAt(e); if (i === null) i = startCell;
      if (anchor !== null) { var a = anchor; anchor = null; check(line(a, i)); return; }
      if (i === startCell) { anchor = i; paint([i]); cellsEl[i].classList.add("anchor"); return; }
      check(line(startCell, i));
    }
    wg.addEventListener("pointerup", up); wg.addEventListener("pointercancel", function () { dragging = false; paint(null); });
    wg.addEventListener("pointerup", function () { cellsEl.forEach(function (c) { if (anchor === null) c.classList.remove("anchor"); }); });
    on("#hint", "click", function () {
      var left = placed.filter(function (p) { return !p.found; }); if (!left.length) return;
      var p = pick(left); hints++;
      var c0 = cellsEl[p.cells[0]]; c0.classList.remove("flash"); void c0.offsetWidth; c0.classList.add("flash");
      sayWord(p.w);
      var fb = document.getElementById("fb"); fb.className = "feedback show"; fb.innerHTML = '💡 <span class="word">' + esc(p.w) + '</span> starts at the flashing letter.';
    });
  }

  // Rocket Rescue (letter guessing)
  function rocketGame() {
    var words = draw(5, function (w) { return /^[a-z'-]+$/i.test(w) && w.replace(/[^a-z]/gi, "").length >= 4; }), i = 0, score = 0, MAXF = 6;
    function round() {
      if (i >= words.length) return gameOver("rocket", "Mission complete!", score, score + " out of " + words.length + " rockets launched", score * 3, rocketGame);
      var w = words[i], lw = w.toLowerCase(), guessed = {}, fuelLost = 0, over = false;
      var keys = "qwertyuiopasdfghjklzxcvbnm".split("");
      var h = gameHeader("🚀 Rocket Rescue", '<div class="pill">' + (i + 1) + '/' + words.length + '</div>') +
        '<div class="card"><div class="launch"><div class="fuel"><i id="fuel"></i><span>FUEL</span></div><div class="pad"><div class="rocket" id="rk">🚀</div></div></div>' +
        '<div class="sentence small">' + blankSentence(w) + '</div><button class="speak" data-say>🔊 Hear the word</button>' +
        '<div class="mask word" id="mask"></div><div class="kbd">' + keys.map(function (c) { return '<button class="key" data-c="' + c + '">' + c + '</button>'; }).join("") + '</div>' +
        '<div class="feedback" id="fb"></div></div></div>';
      view(h); wireBack(); on("[data-say]", "click", function () { sayWord(w); }); sayWord(w);
      function render() {
        document.getElementById("mask").innerHTML = lw.split("").map(function (c) {
          return /[a-z]/.test(c) ? '<span class="ml' + (guessed[c] ? " on" : "") + '">' + (guessed[c] ? c : "") + '</span>' : '<span class="ml punc">' + esc(c) + '</span>';
        }).join("");
        var f = document.getElementById("fuel"); f.style.height = ((MAXF - fuelLost) / MAXF * 100) + "%"; f.className = fuelLost >= 4 ? "low" : "";
      }
      render();
      function guess(c) {
        if (over || guessed[c] !== undefined) return;
        var btn = app.querySelector('.key[data-c="' + c + '"]'); btn.disabled = true;
        if (lw.indexOf(c) >= 0) { guessed[c] = true; btn.classList.add("hit"); pop(); }
        else { guessed[c] = false; fuelLost++; btn.classList.add("miss"); tone([200], "sine", 0, 0.12); }
        render();
        var solved = lw.split("").every(function (ch) { return !/[a-z]/.test(ch) || guessed[ch]; });
        var fb = document.getElementById("fb");
        if (solved) {
          over = true; score++; rightOnce(w); save(); fanfare(); fillBlank(w);
          document.getElementById("rk").classList.add("blast");
          fb.className = "feedback show good"; fb.innerHTML = '🚀 Blast off! <span class="word">' + esc(w) + '</span>';
          i++; later(round, 2200);
        } else if (fuelLost >= MAXF) {
          over = true; wrongOnce(w); save(); beep(false); fillBlank(w);
          lw.split("").forEach(function (ch) { guessed[ch] = true; }); render();
          fb.className = "feedback show bad"; fb.innerHTML = 'Out of fuel! The word was <span class="word">' + esc(w) + '</span>';
          i++; later(round, 2800);
        }
      }
      app.querySelectorAll(".key").forEach(function (b) { b.onclick = function () { guess(b.dataset.c); }; });
      document.onkeydown = function (e) { if (/^[a-z]$/i.test(e.key)) guess(e.key.toLowerCase()); };
    }
    round();
  }

  // ---------- parent panel ----------
  function parent() {
    var doneDays = Object.keys(store.done).map(Number).sort(function (a, b) { return a - b; });
    var mist = Object.keys(store.mistakes).sort(function (a, b) { return store.mistakes[b] - store.mistakes[a] || a.localeCompare(b); });
    var h = '<div class="wrap"><div class="top"><button class="iconbtn" data-home aria-label="Home">🏠</button><h2 style="margin:0;font-weight:900">For parents</h2></div>' +
      '<div class="panel"><h3>How it works</h3><p>40 days, one session a day: 20 new words from the Common and Difficult lists (Common first, Difficult from about Day 22), plus a review word from Day 11 on. 821 questions in total.</p>' +
      '<p>Question types follow Year 3 NAPLAN spelling: choose the correct spelling, fill the gap in a sentence, and find and fix the misspelt word. The review word is typed from a spoken sentence and is picked from the words Amber has got wrong most often.</p>' +
      '<p>Rewards: coins for right answers (bonus for combos and stars), a sticker for every finished day, and mystery-egg stickers bought with coins. Coins also buy furniture, wallpaper and doll outfits in the Shop, used in My Room and My Doll. Arcade games only use words from days she has reached, and show her mistakes more often.</p>' +
      '<p>Progress is saved in this browser on this device only.</p></div>' +
      '<div class="panel"><h3>Results · 🔥 ' + streak() + '-day streak · 🪙 ' + store.coins + '</h3>' + (doneDays.length ? '<table class="table">' + doneDays.map(function (d) { var r = store.done[d]; return '<tr><td>Day ' + d + ' ' + "★".repeat(r.stars) + '</td><td>best ' + r.best + '/' + r.total + ' · ' + r.last + '</td></tr>'; }).join("") + '</table>' : '<p>No days finished yet.</p>') + '</div>' +
      '<div class="panel"><h3>Words still to master (' + mist.length + ')</h3>' + (mist.length ? '<table class="table">' + mist.map(function (w) { return '<tr><td class="word">' + esc(w) + '</td><td>missed ' + store.mistakes[w] + '×</td></tr>'; }).join("") + '</table>' : '<p>None yet.</p>') + '</div>' +
      '<div class="panel"><h3>Daily time limit</h3><p>Used today: ' + Math.floor(todayStats().secs / 60) + ' min. When time is up, Amber sees a summary of her day and the game rests until tomorrow (she can always finish a day she has started).</p>' +
      '<label class="toggle">Minutes per day<select id="lim">' + [0, 10, 15, 20, 30, 45, 60].map(function (m) { return '<option value="' + m + '"' + ((store.limit || 0) === m ? " selected" : "") + '>' + (m ? m + " min" : "No limit") + '</option>'; }).join("") + '</select></label>' +
      '<button class="btn alt" id="plus10" style="margin-top:12px">+10 minutes today</button></div>' +
      '<div class="panel"><label class="toggle">Unlock all 40 days<input type="checkbox" id="ul"' + (store.unlockAll ? " checked" : "") + '></label></div>' +
      '<div class="panel"><h3>Start again</h3><p>Clears all stars, coins, stickers, results and the mistakes list on this device.</p><button class="btn alt" id="reset">Reset all progress</button></div></div>';
    view(h);
    wireHome();
    on("#ul", "change", function (e) { store.unlockAll = e.target.checked; save(); });
    on("#lim", "change", function (e) { store.limit = +e.target.value; save(); });
    on("#plus10", "click", function () { todayStats().extra += 10; save(); toast("Added 10 minutes for today ✓"); });
    on("#reset", "click", function () { if (confirm("Reset all of Amber's progress on this device?")) { store = fresh(); save(); home(); } });
  }

  // ---------- daily time limit ----------
  var locked = false, warned = false;
  function toast(msg) {
    var t = document.createElement("div"); t.className = "toast"; t.innerHTML = msg;
    document.body.appendChild(t); setTimeout(function () { t.classList.add("out"); }, 3200); setTimeout(function () { t.remove(); }, 3800);
  }
  var LINES_GREAT = ["You're a spelling superstar! 🌟", "Your brain worked SO hard today! 🧠✨", "Wow, look at all those right answers!", "Your teacher would be so proud of you! 🍎"];
  var LINES_OK = ["Every word you practise makes you a stronger speller! 💪", "Tricky words get easier every time you try them.", "Mistakes help your brain learn — well done for trying! 🌱", "Little steps every day make a big speller! 👣"];
  var LINES_BYE = ["Your eyes and brain need a rest now. See you tomorrow! 👋", "Time to go play, read or help Mum and Dad. See you tomorrow! 🌈", "Come back tomorrow for more words and more coins! 🪙"];
  function lockScreen() {
    if (locked || secsLeft() > 0) return;
    locked = true; pendingLock = false; stopTimers(); if (window.speechSynthesis) speechSynthesis.cancel();
    var t = todayStats(), pct = t.answered ? Math.round(t.correct / t.answered * 100) : 0, mins = Math.round(t.secs / 60);
    var msgs = [];
    if (t.days.length) msgs.push("You finished Day " + t.days.join(" and Day ") + " and won " + (t.days.length > 1 ? "new stickers " : "a new sticker ") + t.days.map(function (d) { return DAY_STICKERS[d - 1]; }).join(" ") + "!");
    msgs.push(pick(t.answered && pct >= 80 ? LINES_GREAT : LINES_OK));
    var doll = window.ASQ.dollSVG ? '<div class="lockdoll">' + window.ASQ.dollSVG(window.ASQ.currentDoll(), 90) + '<div class="bubble-say">Great job, Amber!</div></div>' : '<div class="big-stars">🌙</div>';
    var o = document.createElement("div"); o.className = "lock"; o.id = "lock";
    o.innerHTML = '<div class="lockbox">' + doll + '<h2>Time\'s up for today!</h2>' +
      '<div class="lstats"><div><b>⏱ ' + mins + '</b><span>minutes</span></div><div><b>✏️ ' + t.answered + '</b><span>answers</span></div>' +
      '<div><b>✅ ' + (t.answered ? pct + "%" : "–") + '</b><span>correct</span></div><div><b>🪙 ' + t.coins + '</b><span>coins earned</span></div></div>' +
      msgs.map(function (m) { return '<p class="lmsg">' + m + '</p>'; }).join("") +
      '<p class="lbye">' + pick(LINES_BYE) + '</p>' +
      '<button class="parent-link" id="lp">Grown-ups: more time</button><div id="gate"></div></div>';
    document.body.appendChild(o); confetti(); fanfare();
    document.getElementById("lp").onclick = function () {
      var a = 6 + Math.floor(Math.random() * 7), b = 12 + Math.floor(Math.random() * 8);
      var g = document.getElementById("gate");
      g.innerHTML = '<p class="sub">What is ' + a + ' × ' + b + '?</p><div class="typebox"><input id="ga" inputmode="numeric"><button class="btn" id="gok">+10 min</button></div>';
      document.getElementById("gok").onclick = function () {
        if (+document.getElementById("ga").value === a * b) { todayStats().extra += 10; save(); unlock(); toast("10 more minutes ⏳"); }
        else document.getElementById("ga").classList.add("wrong");
      };
    };
  }
  function unlock() { locked = false; warned = false; var l = document.getElementById("lock"); if (l) l.remove(); home(); }
  setInterval(function () {
    var t = todayStats();
    if (locked) { if (secsLeft() > 0) unlock(); return; }   // new day or more time given
    if (document.hidden || window.ASQ_writing) return;
    t.secs++;
    if (t.secs % 10 === 0) save();
    var left = secsLeft(), el = document.getElementById("tleft");
    if (el) el.innerHTML = "⏳ <b>" + Math.ceil(left / 60) + "</b> min";
    if (left === 120 && !warned) { warned = true; toast("⏳ 2 minutes left today!"); }
    if (left <= 0) {
      if (inDay) { if (!pendingLock) { pendingLock = true; save(); toast("⏰ Time's nearly up — finish this day!"); } }
      else lockScreen();
    }
  }, 1000);

  window.ASQ = {
    get store() { return store; }, save: save, view: view, topbar: topbar, wireHome: wireHome, home: home, on: on, esc: esc,
    confetti: confetti, fanfare: fanfare, addCoins: addCoins, toast: toast, markPlayed: markPlayed, today: today, beep: beep, say: say, tone: tone, pop: pop, later: later, coinBurst: coinBurst,
    DAY_STICKERS: DAY_STICKERS, EGG_STICKERS: EGG_STICKERS
  };
  home();
  if (secsLeft() <= 0) lockScreen();
})();
