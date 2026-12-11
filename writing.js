/* Writing Week — one NAPLAN-style writing topic a week, narrative and persuasive in turns, with a friendly coach */
(function () {
  "use strict";
  var A = window.ASQ;
  var app = document.getElementById("app");
  var KEYSTORE = "amberSpelling.coach";
  function S() { return A.store; }
  function esc(s) { return A.esc(s); }

  // ---------- topics (original prompts in the NAPLAN stimulus style) ----------
  var TOPICS = [
    { type: "narrative", title: "The Mysterious Key", icon: "🗝️",
      prompt: "One morning you find an old golden key on your doorstep. A tiny tag on it says: “Open me if you dare.” Write a story about what the key opens and what happens next.",
      ideas: ["Where is the lock? A door, a box, a gate… something stranger?", "Who left the key there, and why?", "What problem does your character have to solve?"] },
    { type: "persuasive", title: "Every classroom should have a class pet", icon: "🐹",
      prompt: "Some people think every classroom should have a class pet. Others think pets do not belong at school. What do you think? Write to convince a reader of your opinion.",
      ideas: ["Who would look after the pet on weekends and holidays?", "What could children learn from a pet?", "What about allergies, noise or mess?"] },
    { type: "narrative", title: "The Tiny Door", icon: "🚪",
      prompt: "When you wake up, there is a tiny door at the bottom of your bedroom wall that was never there before. You hear a knock from the other side. Write a story about what happens.",
      ideas: ["Who (or what) is knocking?", "How do you fit through the door?", "How does your story end — and how does your character feel?"] },
    { type: "persuasive", title: "Kids should not have homework", icon: "📚",
      prompt: "Should primary school children have homework? Write to persuade a reader to agree with your opinion.",
      ideas: ["Think about play, sport, family time and rest.", "Does homework help you remember what you learned?", "What could kids do instead?"] },
    { type: "narrative", title: "The Day It Rained Lollies", icon: "🍬",
      prompt: "Imagine you look out the window and lollies are falling from the sky instead of rain! Write a story about that day.",
      ideas: ["Is it fun at first… and then a problem?", "How do the people in your town react?", "How does the lolly storm stop?"] },
    { type: "persuasive", title: "Children should choose their own bedtime", icon: "🛏️",
      prompt: "Some people think children should be allowed to choose their own bedtime. Do you agree or disagree? Write to convince a reader.",
      ideas: ["What happens when children are tired?", "Is choosing a bedtime a way to learn to be responsible?", "What would your parents say?"] },
    { type: "narrative", title: "Message in a Bottle", icon: "🍾",
      prompt: "While walking along the beach, you find a bottle with a rolled-up message inside. Write a story about the message and the adventure that follows.",
      ideas: ["Who wrote the message, and when?", "Does the message ask for help, or tell of a treasure?", "Who goes on the adventure with you?"] },
    { type: "persuasive", title: "The country is better than the city", icon: "🌳",
      prompt: "Is it better to live in the country or in the city? Write to persuade a reader that your choice is best.",
      ideas: ["Think about space, nature, noise and animals.", "Think about shops, schools, friends and things to do.", "Which reason is your strongest? Save it for the end!"] },
    { type: "narrative", title: "The Night the Toys Woke Up", icon: "🧸",
      prompt: "When everyone in your house is asleep, your toys come to life. One night, you wake up and see them! Write a story about what happens.",
      ideas: ["Which toy is the leader? Which one is cheeky?", "What are the toys trying to do?", "What problem do you help them solve?"] },
    { type: "persuasive", title: "No screens at the dinner table", icon: "🍽️",
      prompt: "Some families have a rule: no phones, tablets or TV during dinner. Should every family have this rule? Write to convince a reader.",
      ideas: ["What do families talk about at dinner?", "Are there times a screen might be useful?", "How do people feel when others look at screens?"] },
    { type: "narrative", title: "Lost at the Show", icon: "🎡",
      prompt: "You are at a big show with rides and showbags, and suddenly you can't find your family. Write a story about what happens.",
      ideas: ["What do you see, hear and smell around you?", "Who helps you, or who do you help?", "How do you feel at the start, middle and end?"] },
    { type: "persuasive", title: "School holidays should be longer", icon: "🏖️",
      prompt: "Should the school holidays be longer? Write to persuade a reader to agree with you.",
      ideas: ["What do children do and learn in the holidays?", "Would longer holidays be hard for families or teachers?", "Use your best reason to finish strongly!"] }
  ];

  // NAPLAN writing criteria (ACARA marking guides)
  var CRIT = {
    narrative: [["Audience", 6], ["Text structure", 4], ["Ideas", 5], ["Character and setting", 4], ["Vocabulary", 5], ["Cohesion", 4], ["Paragraphing", 2], ["Sentence structure", 6], ["Punctuation", 5], ["Spelling", 6]],
    persuasive: [["Audience", 6], ["Text structure", 4], ["Ideas", 5], ["Persuasive devices", 4], ["Vocabulary", 5], ["Cohesion", 4], ["Paragraphing", 3], ["Sentence structure", 6], ["Punctuation", 5], ["Spelling", 6]]
  };
  var PLAN = {
    narrative: [["🌅 Beginning (orientation)", "Who? Where? When?"], ["⚡ Problem (complication)", "What goes wrong?"], ["🌈 Ending (resolution)", "How is it solved? How do they feel?"]],
    persuasive: [["📣 My opinion", "I strongly believe that…"], ["💡 Reasons", "Firstly… Secondly… Finally…"], ["🏁 Conclusion", "In conclusion… so you should agree that…"]]
  };
  var TOOLKIT = {
    narrative: ["Hook the reader in your first sentence ✨", "Use your 5 senses: see, hear, smell, touch, taste 👀👂", "Show feelings: “her knees wobbled” instead of “she was scared” 😱", "Use dialogue with speech marks: “Help!” cried Max.", "New paragraph for each new part of the story ¶"],
    persuasive: ["Say your opinion clearly at the start 📣", "Give 3 reasons, each in its own paragraph ¶", "Use linking words: firstly, secondly, also, however, finally 🔗", "Use strong words: must, definitely, everyone, imagine… 💪", "Ask the reader a question: “Wouldn't you love…?” ❓", "Finish by saying your opinion again 🏁"]
  };

  PLAN.diary = [["📅 When and where?", "Dear Diary, today…"], ["🎢 What happened?", "First… then… the best part was…"], ["💭 How did I feel?", "I felt… because…"]];
  PLAN.letter = [["👋 Greeting & why I'm writing", "Dear …, I am writing to…"], ["📝 Details & reasons", "Firstly… Also…"], ["✍️ Sign-off", "Thank you for… Yours sincerely,"]];
  TOOLKIT.diary = ["Write as “I” and talk to your diary 📔", "Say when and where it happened 📅", "Share your feelings and thoughts 💭", "Use vivid details so the reader can picture it 🎨", "Finish with what you learned or hope for next ✨"];
  TOOLKIT.letter = ["Start with “Dear …,” and say why you are writing ✉️", "Use polite, clear language 🎩", "One paragraph for each point ¶", "Give reasons or examples 💡", "Finish with a sign-off: Yours sincerely, Amber ✍️"];
  var LABEL = { narrative: ["📖", "Story", "Narrative · write a story"], persuasive: ["📣", "Persuasive", "Persuasive · convince the reader"], diary: ["📔", "Diary", "Diary entry · tell about your day"], letter: ["✉️", "Letter", "Letter · write to someone"] };

  // Selective-style writing prompts (original) for the OC section
  var OC_TOPICS = [
    { type: "narrative", title: "The Last Door on the Left", icon: "🚪", prompt: "Write a story that begins with: “Nobody had opened the last door on the left for a hundred years…”", ideas: ["Who finally opens the door, and why?", "What is behind it — wonderful, strange or a little bit scary?", "How does the character change by the end?"] },
    { type: "persuasive", title: "Should kids be paid for chores?", icon: "🧹", prompt: "Some families pay children pocket money for doing chores. Should children be paid for helping at home? Write to persuade a reader.", ideas: ["Is helping at home part of being in a family?", "Could earning money teach responsibility and saving?", "Think of an example from real life."] },
    { type: "diary", title: "A Day as a Bird", icon: "🐦", prompt: "Imagine you woke up as a bird. Write a diary entry about your day.", ideas: ["What did you see from up high?", "What was tricky about being a bird?", "Would you want to be a bird again tomorrow?"] },
    { type: "letter", title: "Dear Mayor", icon: "🏛️", prompt: "Write a letter to your local mayor asking for one change that would make your area better for children.", ideas: ["A new park, a bike path, a library, a crossing…?", "Why is it needed? Who would it help?", "Be polite and convincing!"] },
    { type: "narrative", title: "The Invention", icon: "⚙️", prompt: "Write a story about a character who invents a machine that does something unexpected.", ideas: ["What was the machine supposed to do?", "What does it actually do?", "How is the problem solved?"] },
    { type: "persuasive", title: "Are zoos a good idea?", icon: "🦒", prompt: "Some people think zoos protect animals. Others think animals should live only in the wild. What do you think? Persuade the reader.", ideas: ["Think about endangered animals and breeding programs.", "Think about space, freedom and natural behaviour.", "Answer the other side's best argument."] },
    { type: "diary", title: "The Big Storm", icon: "⛈️", prompt: "Write a diary entry about a night when a huge storm hit your town.", ideas: ["What did you hear and see?", "Who were you with? What did you do?", "What did the town look like the next morning?"] },
    { type: "narrative", title: "Footprints in the Sand", icon: "👣", prompt: "Write a story called “Footprints in the Sand”.", ideas: ["Whose footprints are they? Are they human?", "Where do they lead?", "Use your senses to describe the beach."] },
    { type: "letter", title: "Letter to My Future Self", icon: "💌", prompt: "Write a letter to yourself to open when you are 18 years old.", ideas: ["What is your life like now?", "What do you hope you will have done?", "What advice would you give your future self?"] },
    { type: "persuasive", title: "Everyone should learn a second language", icon: "🌏", prompt: "Should every child in Australia learn a second language at primary school? Write to persuade a reader.", ideas: ["Think about travel, friends, family and jobs.", "Is learning a language good for your brain?", "What might people who disagree say?"] },
    { type: "narrative", title: "The Choice", icon: "⚖️", prompt: "Write a story about a character who has to make a difficult choice.", ideas: ["What are the two options?", "Why is it so hard to choose?", "What do they choose, and what happens next?"] },
    { type: "persuasive", title: "Phones at primary school?", icon: "📱", prompt: "Should students be allowed to bring mobile phones to primary school? Persuade the reader.", ideas: ["Think about safety and contacting parents.", "Think about distraction and friendships.", "What rules might be fair?"] }
  ];
  var OC_CRIT = [["Ideas & imagination", 5], ["Structure & organisation", 5], ["Language & vocabulary", 5], ["Grammar, punctuation & spelling", 5]];

  var NAPLAN_TRACK = { id: "naplan", title: "✍️ Writing Week", topics: TOPICS, weekly: true, state: "writing", minutes: 40, scene: true, unit: "Week" };
  var OC_TRACK = { id: "oc", title: "✍️ OC & Selective Writing", topics: OC_TOPICS, weekly: false, state: "ocwriting", minutes: 30, scene: false, unit: "Prompt" };
  var TR = NAPLAN_TRACK;
  function critFor(t) { return TR.id === "oc" ? OC_CRIT : CRIT[t.type]; }
  function pic(i, cls) {
    if (TR.scene) return A.scene(i, cls);
    var t = TR.topics[i];
    return '<div class="ocbanner ' + (cls || "") + ' ' + t.type + '"><span>' + t.icon + '</span></div>';
  }
  function lab(type, k) { return (LABEL[type] || LABEL.narrative)[k]; }

  // ---------- state ----------
  function W() {
    var st = S();
    if (!st[TR.state]) st[TR.state] = { start: A.today(), entries: {}, drafts: {} };
    return st[TR.state];
  }
  function weekNow() {
    if (!TR.weekly) return TR.topics.length - 1;
    var d0 = new Date(W().start + "T00:00:00"), d1 = new Date(A.today() + "T00:00:00");
    return Math.min(TR.topics.length - 1, Math.max(0, Math.floor((d1 - d0) / 86400000 / 7)));
  }
  function coach() { try { return JSON.parse(localStorage.getItem(KEYSTORE)) || {}; } catch (e) { return {}; } }
  function setCoach(c) { try { localStorage.setItem(KEYSTORE, JSON.stringify(c)); } catch (e) {} }
  function words(t) { return (t.match(/[A-Za-z’']+/g) || []).length; }

  // ---------- writing home ----------
  function writing() {
    var now = weekNow();
    var tn = TR.topics[now];
    var h = '<div class="wrap">' + A.topbar(true) + '<h2 class="pagetitle">' + TR.title + '</h2>' +
      '<div class="pennyhero">' + A.penny("cheer", 86) + '<div class="say">' + (TR.weekly ? 'Hi Amber! I\'m <b>Penny the Pencil</b>. This week we\'re writing ' + (tn.type === "narrative" ? "a <b>story</b>" : "to <b>persuade</b>") + ' about <b>' + esc(tn.title) + '</b>! ' + tn.icon : 'Pick any prompt! In the Selective test you get <b>30 minutes</b> for one piece of writing. It could be a story, a persuasive piece, a diary entry or a letter. ✨') + '</div></div>' +
      (TR.weekly ? '<button class="bigweek" data-wk="' + now + '">' + pic(now) + '<span class="bwlabel"><small>Week ' + (now + 1) + ' · ' + lab(tn.type, 0) + ' ' + lab(tn.type, 1) + '</small><b>' + esc(tn.title) + '</b><em>Start writing ➜</em></span></button>' : "") +
      '<div class="section-title">' + (TR.weekly ? "All writing weeks" : "Writing prompts") + '</div><div class="wweeks">';
    TR.topics.forEach(function (t, i) {
      var open = i <= now, e = (W().entries[i] || []), last = e[e.length - 1];
      h += '<button class="wweek ' + t.type + (i === now && TR.weekly ? " now" : "") + (open ? "" : " locked") + '" data-wk="' + i + '"' + (open ? "" : " disabled") + '>' +
        '<span class="wthumb">' + (open ? pic(i, "thumb") : '<span class="lockic">🔒</span>') + '</span><span class="wt"><small>' + TR.unit + ' ' + (i + 1) + ' · ' + lab(t.type, 1) + '</small><b>' + (open ? esc(t.title) : "Coming soon") + '</b>' +
        (last ? '<em>' + (last.fb && last.fb.total != null ? "🏅 " + last.fb.total + "/" + last.fb.max : "✓ checked") + ' · ' + e.length + ' draft' + (e.length > 1 ? "s" : "") + '</em>' : (i === now && TR.weekly ? "<em>This week's topic!</em>" : "")) + '</span></button>';
    });
    h += '</div><button class="parent-link" id="wset">Grown-ups: writing coach settings</button></div>';
    A.view(h); window.ASQ_writing = true;
    if (TR.id === "oc") A.on("[data-home]", "click", function () { A.oc(); }); else A.wireHome();
    app.querySelectorAll("[data-wk]").forEach(function (b) { b.onclick = function () { editor(+b.dataset.wk); }; });
    A.on("#wset", "click", gate);
  }

  // ---------- editor ----------
  function editor(wk) {
    var t = TR.topics[wk], spinT = t.type === "persuasive" ? "persuasive" : "narrative", d = W().drafts[wk] || { plan: ["", "", ""], text: "" };
    var h = '<div class="wrap"><div class="top"><button class="iconbtn" data-back aria-label="Back">←</button><b class="gtitle">' + TR.unit + ' ' + (wk + 1) + '</b><div class="spacer"></div>' +
      '<button class="pill" id="tmr">⏱ <b id="tm">' + TR.minutes + ':00</b></button></div>' +
      '<div class="card stim ' + t.type + '"><div class="stimpic">' + pic(wk, "big") + '</div><div class="stimtag">' + lab(t.type, 0) + ' ' + lab(t.type, 2) + '</div>' +
      '<h2>' + t.icon + ' ' + esc(t.title) + '</h2><p class="stimtext">' + esc(t.prompt) + '</p>' +
      '<button class="speak" id="rd">🔊 Read it to me</button><ul class="ideas">' + t.ideas.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul></div>' +
      '<div class="spinner card"><div class="spinhead">' + A.penny("think", 46) + '<div><b>' + (spinT === "narrative" ? "Stuck? Spin for a story idea!" : "Need a powerful sentence starter?") + '</b><br><small>' + (spinT === "narrative" ? "Character + place + problem" : "Use one to hook your reader") + '</small></div></div>' +
      '<div class="reels" id="reels">' + (spinT === "narrative" ? '<span class="reel">❔</span><span class="reel">❔</span><span class="reel">❔</span>' : '<span class="reel wide">❔</span>') + '</div>' +
      '<button class="btn" id="spin">🎰 Spin!</button></div>' +
      '<details class="card toolkit"><summary>🧰 Writer\'s toolkit</summary><ul>' + TOOLKIT[t.type].map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul></details>' +
      '<div class="card"><div class="section-title" style="margin-top:0">1. Plan (5 minutes)</div><div class="plan">' +
      PLAN[t.type].map(function (p, i) { return '<label><b>' + p[0] + '</b><textarea rows="2" data-plan="' + i + '" placeholder="' + esc(p[1]) + '">' + esc(d.plan[i] || "") + '</textarea></label>'; }).join("") + '</div>' +
      '<div class="section-title">2. Write (' + (TR.minutes - 10) + ' minutes)</div>' +
      '<textarea id="essay" class="essay" placeholder="Start writing here… Leave an empty line between paragraphs.">' + esc(d.text || "") + '</textarea>' +
      '<div class="wcount"><span id="wc">0 words</span><span class="sub" style="margin:0">Aim for 150–300 words</span></div>' +
      '<div class="section-title">3. Check (5 minutes)</div><p class="sub">Read it again. Capital letters? Full stops? Paragraphs? Then ask Penny!</p>' +
      '<button class="btn block big" id="check">✏️ Ask Penny to check my writing</button></div></div>';
    A.view(h); window.ASQ_writing = true;
    A.on("[data-back]", "click", writing);
    A.on("#rd", "click", function () { A.say(t.title + ". " + t.prompt); });
    A.on("#spin", "click", function () {
      var reels = app.querySelectorAll(".reel"), lists = A.SPIN[spinT], n = 0;
      reels.forEach(function (r) { r.classList.add("spinning"); });
      var iv = setInterval(function () {
        n++;
        reels.forEach(function (r, k) { var L = lists[k]; r.textContent = L[Math.floor(Math.random() * L.length)]; });
        if (n > 12) {
          clearInterval(iv); reels.forEach(function (r) { r.classList.remove("spinning"); r.classList.add("landed"); });
          A.fanfare();
          if (spinT === "narrative") A.say("Your story is about " + reels[0].textContent + ", " + reels[1].textContent + ", who " + reels[2].textContent + ".");
          else A.say(reels[0].textContent);
        } else A.pop();
      }, 90);
    });
    var essay = document.getElementById("essay");
    function persist() {
      W().drafts[wk] = { plan: [].map.call(app.querySelectorAll("[data-plan]"), function (x) { return x.value; }), text: essay.value };
      document.getElementById("wc").textContent = words(essay.value) + " words";
      A.save();
    }
    persist();
    app.querySelectorAll("textarea").forEach(function (x) { x.addEventListener("input", persist); });
    // optional NAPLAN-style 40 minute timer
    var left = TR.minutes * 60, running = false, iv = null;
    A.on("#tmr", "click", function () {
      running = !running;
      if (running && !iv) iv = setInterval(function () {
        if (!document.getElementById("tm")) { clearInterval(iv); return; }
        if (!running) return;
        left = Math.max(0, left - 1);
        document.getElementById("tm").textContent = Math.floor(left / 60) + ":" + ("0" + left % 60).slice(-2);
        if (left === 300) A.toast("⏰ 5 minutes left — time to check your writing!");
        if (left === 0) { running = false; A.toast("⏰ Time's up! Great effort."); }
      }, 1000);
      document.getElementById("tmr").classList.toggle("on", running);
    });
    A.on("#check", "click", function () {
      persist();
      if (words(essay.value) < 20) { A.toast("✏️ Write a bit more first — at least a few sentences!"); return; }
      runCheck(wk, essay.value);
    });
  }

  // ---------- offline checks (always available) ----------
  var COMMON = { alot: "a lot", becuase: "because", becos: "because", freind: "friend", frend: "friend", wich: "which", thier: "their", untill: "until", realy: "really", ofcourse: "of course", whent: "went", wen: "when", wos: "was", sed: "said", becaus: "because", beacause: "because", tomorow: "tomorrow", alway: "always", allways: "always", beautifull: "beautiful", definately: "definitely", suprise: "surprise", wierd: "weird", thru: "through", gonna: "going to", wanna: "want to", gotta: "have got to", cuz: "because", dont: "don't", cant: "can't", didnt: "didn't", wont: "won't", im: "I'm", its: null };
  var BORING = { good: ["excellent", "fantastic", "brilliant"], nice: ["kind", "lovely", "delightful"], bad: ["terrible", "awful", "dreadful"], big: ["enormous", "gigantic", "huge"], small: ["tiny", "little", "miniature"], said: ["whispered", "shouted", "giggled"], happy: ["delighted", "thrilled", "overjoyed"], sad: ["miserable", "upset", "heartbroken"], went: ["raced", "wandered", "tiptoed"], got: ["grabbed", "received", "found"], scary: ["terrifying", "spooky", "eerie"], fun: ["exciting", "thrilling", "enjoyable"], very: ["extremely", "incredibly", "really really → pick one strong word!"], scared: ["terrified", "frightened", "nervous"], looked: ["peered", "stared", "glanced"] };
  var missMap = null;
  function buildMiss() {
    missMap = {};
    Object.keys(window.SPELL_BANK).forEach(function (w) { if (window.SPELL_BANK[w].h) return; window.SPELL_BANK[w].m.forEach(function (m) { if (!/[ ']/.test(m)) missMap[m.toLowerCase()] = w; }); });
    // remove real words that appear as distractors (homophones etc.)
    Object.keys(window.SPELL_BANK).forEach(function (w) { delete missMap[w.toLowerCase()]; });
    ["their", "there", "they're", "where", "were", "wear", "here", "hear", "to", "too", "two", "your", "you're", "its", "it's", "then", "than", "of", "off", "bear", "bare", "know", "no", "new", "knew", "right", "write", "whole", "hole", "weather", "whether"].forEach(function (x) { delete missMap[x]; });
  }
  function offline(text, type) {
    if (!missMap) buildMiss();
    var hl = [], seen = {};
    function add(re, type2, fix, tip) {
      var m; re.lastIndex = 0;
      while ((m = re.exec(text)) && hl.length < 25) { if (!seen[m.index]) { seen[m.index] = 1; hl.push({ start: m.index, end: m.index + m[0].length, text: m[0], type: type2, fix: typeof fix === "function" ? fix(m[0]) : fix, tip: tip }); } if (!re.global) break; }
    }
    // spelling from the word bank + common slips
    var re = /[A-Za-z']+/g, m;
    while ((m = re.exec(text))) {
      var w = m[0].toLowerCase();
      var fix = missMap[w] || (COMMON.hasOwnProperty(w) ? COMMON[w] : null);
      if (fix && !seen[m.index]) { seen[m.index] = 1; hl.push({ start: m.index, end: m.index + m[0].length, text: m[0], type: "spelling", fix: fix, tip: "Spelling detective 🔍 — this one is spelt “" + fix + "”." }); }
    }
    add(/(?<![A-Za-z'])i(?![A-Za-z'])/g, "punctuation", "I", "When you talk about yourself, “I” is always a capital letter — it's that important! 👑");
    add(/\b(should|could|would|must) of\b/gi, "grammar", function (x) { return x.replace(/of$/i, "have"); }, "It sounds like “of”, but the right words are “should have / could have / would have”. 🎧");
    add(/\b(\w+) \1\b/gi, "grammar", function (x) { return x.split(" ")[0]; }, "Echo, echo! 🦜 You wrote the same word twice.");
    add(/\b(me and (?:my )?\w+|(?:my )?\w+ and me) (went|were|was|are|had|did|saw|played)\b/gi, "grammar", function (x) { return x.replace(/^me and ((?:my )?\w+)|^((?:my )?\w+) and me/i, function (_, a, b) { var p = a || b; return p.charAt(0).toUpperCase() + p.slice(1) + " and I"; }); }, "Polite writers say “Mia and I went…” — put the other person first and use “I”. 🎩");
    add(/\b(we|they|you) was\b/gi, "grammar", function (x) { return x.replace(/was$/i, "were"); }, "“We was” sounds a bit wobbly! 🙃 Say “we were”, “they were”, “you were”.");
    add(/\b(he|she|it) were\b/gi, "grammar", function (x) { return x.replace(/were$/i, "was"); }, "One person or thing gets “was”: he was, she was, it was. ☝️");
    add(/\ba [aeio]\w*/gi, "grammar", function (x) { return (x.charAt(0) === "A" ? "An" : "an") + x.slice(1); }, "Before a vowel sound, “a” becomes “an”: an apple, an old key. 🍎");
    // sentence starts need capitals
    var sre = /(^|[.!?]\s+|\n\s*)([a-z])/g;
    while ((m = sre.exec(text))) { var at = m.index + m[0].length - 1; if (!seen[at]) { seen[at] = 1; var end = text.slice(at).search(/[\s,.!?]/); end = end < 0 ? text.length : at + end; hl.push({ start: at, end: end, text: text.slice(at, end), type: "punctuation", fix: text.slice(at, end).charAt(0).toUpperCase() + text.slice(at + 1, end), tip: "New sentence, new capital letter! 🔠" }); } }
    // boring words (only a few, so it isn't overwhelming)
    var vocabN = 0;
    Object.keys(BORING).forEach(function (bw) {
      var r2 = new RegExp("\\b" + bw + "\\b", "gi"), mm, n = 0;
      while ((mm = r2.exec(text)) && n < 1 && vocabN < 3) { n++; vocabN++; if (!seen[mm.index]) { seen[mm.index] = 1; hl.push({ start: mm.index, end: mm.index + mm[0].length, text: mm[0], type: "vocabulary", fix: BORING[bw].join(" / "), tip: "Wow-word power-up! ⚡ “" + mm[0] + "” is a bit plain — try a stronger word." }); } }
    });
    // long sentences
    text.split(/(?<=[.!?])\s+/).forEach(function (sn) {
      if (words(sn) > 35) { var i = text.indexOf(sn); if (i >= 0 && !seen[i]) { seen[i] = 1; var piece = sn.split(/\s+/).slice(0, 6).join(" "); hl.push({ start: i, end: i + piece.length, text: piece, type: "grammar", fix: "Split it into 2 or 3 sentences", tip: "This sentence is running a marathon! 🏃‍♀️💨 Let it rest with a full stop." }); } }
    });
    hl.sort(function (a, b) { return a.start - b.start; });
    var tips = [], paras = text.split(/\n\s*\n/).filter(function (p) { return p.trim(); }).length;
    if (paras < 3) tips.push("¶ Use paragraphs! Leave an empty line between each part of your " + (type === "narrative" ? "story (beginning, problem, ending)." : "writing (opinion, each reason, conclusion)."));
    if (!/[.!?]\s*$/.test(text.trim())) tips.push("🛑 Don't forget the full stop at the very end!");
    var thens = (text.match(/\b(and then|then)\b/gi) || []).length;
    if (thens >= 3) tips.push("🔁 You used “then” " + thens + " times. Try: after that, suddenly, a moment later, meanwhile.");
    if (type === "persuasive") {
      if (!/\b(firstly|first of all|secondly|also|another|finally|in conclusion)\b/i.test(text)) tips.push("🔗 Add linking words like Firstly, Secondly, Finally and In conclusion.");
      if (!/\b(should|must|definitely|certainly|everyone|surely)\b/i.test(text)) tips.push("💪 Use powerful persuading words: should, must, definitely, surely.");
      if (!/\?/.test(text)) tips.push("❓ Ask your reader a question to get them thinking, like “Wouldn't you agree?”");
    } else {
      if (!/["“”]/.test(text)) tips.push("💬 Try adding a little dialogue with speech marks: “Look out!” yelled Sam.");
      if (!/\b(saw|heard|smelt|smelled|felt|tasted)\b/i.test(text)) tips.push("👃 Use your senses — what could your character see, hear or smell?");
    }
    var stars = [];
    if (words(text) >= 150) stars.push("You wrote " + words(text) + " words — what a lot of ideas! 🌟");
    if (paras >= 3) stars.push("Great paragraphs — your writing is easy to follow. 👏");
    if (/[!?]/.test(text)) stars.push("You used ! or ? to make your writing lively. 🎉");
    if (/["“”]/.test(text) && type !== "persuasive") stars.push("You used dialogue — your characters are talking! 💬");
    if (!stars.length) stars.push("You finished a whole piece of writing. That's what real writers do! ✍️");
    return { mode: "basic", highlights: hl, stars: stars.slice(0, 2), wish: tips[0] || "Read it out loud and check every sentence ends with a full stop.", tips: tips.slice(1) };
  }

  // ---------- Super Coach (Claude API, optional) ----------
  function superCoach(text, t, cb) {
    var c = coach(), crit = critFor(t);
    var sys = (TR.id === "oc"
      ? "You are Penny the Pencil, a warm, funny writing coach for Amber, an 8-year-old Australian student preparing early for the NSW Opportunity Class and Selective High School placement tests. " +
        "Mark her " + t.type + " writing as Selective-test-style practice (a 30-minute open-response task), judging it against strong Year 4 writing. These are practice criteria, not official test criteria. Use Australian English spelling. "
      : "You are Penny the Pencil, a warm, funny writing coach for Amber, an 8-year-old Australian Year 3 student preparing for NAPLAN writing. " +
        "Mark her " + t.type + " writing using the ACARA NAPLAN " + t.type + " writing marking guide criteria, with Year 3 expectations in mind. Use Australian English spelling. ") +
      "Speak to Amber directly in simple, encouraging, playful language with a few emojis. Be honest about the score but always kind.\n" +
      "Criteria and maximum scores: " + crit.map(function (x) { return x[0] + " (0-" + x[1] + ")"; }).join(", ") + ".\n" +
      "Return ONLY a JSON object, no other text, in exactly this shape:\n" +
      '{"scores":[{"criterion":"Audience","score":3,"max":6,"comment":"one short kid-friendly sentence"}],' +
      '"total":0,"max":' + crit.reduce(function (a, x) { return a + x[1]; }, 0) + ',' +
      '"stars":["specific praise","specific praise"],"wish":"the single most useful next step, kid-friendly",' +
      '"highlights":[{"text":"exact words copied from her writing, max 10 words","type":"spelling|grammar|punctuation|vocabulary","fix":"the corrected or improved version","tip":"fun one-sentence explanation for an 8-year-old"}],' +
      '"word_upgrades":[{"word":"said","better":["whispered","shouted","giggled"]}],' +
      '"challenge":"a small fun rewrite challenge","parent_note":"2-3 sentences for her parent: strengths, the main area to work on, and how this compares with typical Year 3 writing"}\n' +
      "Rules: include all " + crit.length + " criteria in order; every highlight 'text' must appear exactly in her writing; give at most 12 highlights, most important first (spelling, grammar, punctuation, then vocabulary); 2-4 word_upgrades.";
    var user = "Topic (" + t.type + "): " + t.title + "\nTask: " + t.prompt + "\n\nAmber's writing:\n\"\"\"\n" + text + "\n\"\"\"";
    fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": c.key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
      body: JSON.stringify({ model: c.model || "claude-sonnet-5-5", max_tokens: 4000, system: sys, messages: [{ role: "user", content: user }] })
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); }).then(function (res) {
      if (!res.ok) throw new Error((res.j && res.j.error && res.j.error.message) || "API error");
      var txt = (res.j.content || []).map(function (b) { return b.text || ""; }).join("");
      var fb = JSON.parse(txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1));
      fb.mode = "super";
      fb.total = (fb.scores || []).reduce(function (a, x) { return a + (+x.score || 0); }, 0);
      // locate highlights in the text
      var used = {};
      fb.highlights = (fb.highlights || []).map(function (h) {
        var from = 0, i;
        while ((i = text.indexOf(h.text, from)) >= 0 && used[i]) from = i + 1;
        if (i < 0 || !h.text) return null;
        used[i] = 1; h.start = i; h.end = i + h.text.length; return h;
      }).filter(Boolean).sort(function (a, b) { return a.start - b.start; });
      cb(null, fb);
    }).catch(function (e) { cb(e); });
  }

  function runCheck(wk, text) {
    var t = TR.topics[wk], c = coach();
    A.view('<div class="wrap"><div class="card center thinking"><div class="pennythink">' + A.penny("think", 110) + '<div class="dots"><i></i><i></i><i></i></div></div><h2>Penny is reading your writing…</h2><p class="sub">' + (c.key ? (TR.id === "oc" ? "Checking it the Selective-test way." : "Checking it the NAPLAN way.") + " This takes about 20 seconds." : "Looking for spelling, capitals and wow words!") + '</p></div></div>');
    window.ASQ_writing = true;
    function done(fb) {
      var list = W().entries[wk] = W().entries[wk] || [];
      var coins = list.length === 0 ? 20 : list.length < 4 ? 5 : 0;
      list.push({ date: A.today(), text: text, fb: fb });
      A.addCoins(coins); A.markPlayed(); A.save();
      feedback(wk, list.length - 1, coins);
    }
    if (c.key) superCoach(text, t, function (err, fb) {
      if (err) { var f = offline(text, t.type); f.note = "Super Coach couldn't connect (" + err.message + "), so Penny did a quick check instead."; done(f); }
      else done(fb);
    });
    else setTimeout(function () { done(offline(text, t.type)); }, 900);
  }

  // ---------- feedback view ----------
  var TYPE = { spelling: ["🔤", "Spelling"], grammar: ["🧩", "Grammar"], punctuation: ["❗", "Punctuation"], vocabulary: ["⚡", "Wow word"] };
  function marked(text, hl) {
    var out = "", pos = 0;
    hl.forEach(function (h, k) {
      if (h.start < pos) return;
      out += esc(text.slice(pos, h.start)) + '<mark class="hl ' + (TYPE[h.type] ? h.type : "grammar") + '" data-h="' + k + '">' + esc(text.slice(h.start, h.end)) + '</mark>';
      pos = h.end;
    });
    out += esc(text.slice(pos));
    return out.replace(/\n/g, "<br>");
  }
  function feedback(wk, idx, coins) {
    var t = TR.topics[wk], e = W().entries[wk][idx], fb = e.fb;
    var counts = {}; fb.highlights.forEach(function (h) { counts[h.type] = (counts[h.type] || 0) + 1; });
    var h = '<div class="wrap"><div class="top"><button class="iconbtn" data-back aria-label="Back">←</button><b class="gtitle">Penny\'s feedback</b><div class="spacer"></div><div class="pill">🪙 <b id="coins">' + S().coins + '</b></div></div>';
    var pct = fb.mode === "super" && fb.max ? fb.total / fb.max : Math.max(0, Math.min(0.85, 0.35 + Math.min(words(e.text), 250) / 600 - fb.highlights.length / Math.max(1, words(e.text)) * 1.5 + (e.text.split(/\n\s*\n/).filter(function (p) { return p.trim(); }).length >= 3 ? 0.1 : 0)));
    var lv = A.level(pct), expr = pct >= 0.65 ? "cheer" : pct >= 0.45 ? "wink" : "happy";
    var cheer = pct >= 0.8 ? "WOW, Amber! That's seriously good writing! 🤩" : pct >= 0.6 ? "Ooh, I loved reading this! Let's make it even better. 😄" : pct >= 0.45 ? "Great work! I found some treasure to polish. 💎" : "Every writer starts somewhere — let's level up together! 🚀";
    h += '<div class="fbhero"><div class="fbpenny">' + A.penny(expr, 92) + '</div><div class="say big">' + cheer + '</div></div>' +
      '<div class="levelbadge"><span class="lvic">' + lv[1] + '</span><div><small>Writer level</small><b>' + lv[2] + '</b></div>' + (coins ? '<span class="lvcoins">🪙 +' + coins + '</span>' : "") + '</div>';
    if (fb.note) h += '<p class="sub">' + esc(fb.note) + '</p>';
    if (fb.mode === "super" && fb.scores) {
      h += '<div class="card"><div class="scorehead"><div class="pencil sm">✏️</div><div><small>' + (TR.id === "oc" ? "Selective-style practice score" : "NAPLAN-style score") + '</small><b>' + fb.total + ' / ' + fb.max + '</b></div></div><div class="crit">' +
        fb.scores.map(function (s) { return '<div class="cr"><div class="crt"><span>' + esc(s.criterion) + '</span><b>' + s.score + '/' + s.max + '</b></div><div class="crb"><i style="width:' + (s.score / s.max * 100) + '%"></i></div><small>' + esc(s.comment || "") + '</small></div>'; }).join("") + '</div></div>';
    }
    h += '<div class="card"><div class="section-title" style="margin-top:0">⭐ ⭐ Two stars</div><ul class="starlist">' + (fb.stars || []).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + '</ul>' +
      '<div class="section-title">🪄 One wish</div><p class="wish">' + esc(fb.wish || "") + '</p></div>';
    h += '<div class="card"><div class="section-title" style="margin-top:0">Your writing — tap a coloured word!</div><div class="legend2">' +
      Object.keys(TYPE).map(function (k) { return '<span class="hl ' + k + '">' + TYPE[k][0] + " " + TYPE[k][1] + (counts[k] ? " · " + counts[k] : "") + '</span>'; }).join("") + '</div>' +
      '<div class="essayview">' + marked(e.text, fb.highlights) + '</div><div class="tipcard" id="tip" hidden></div>' +
      (fb.highlights.length ? "" : '<p class="sub">No mistakes spotted — amazing! 🎉</p>') + '</div>';
    if ((fb.word_upgrades || []).length) h += '<div class="card"><div class="section-title" style="margin-top:0">⚡ Wow-word power-ups</div>' + fb.word_upgrades.map(function (u) { return '<div class="upg"><s>' + esc(u.word) + '</s> → ' + (u.better || []).map(function (b) { return '<span class="chip ok">' + esc(b) + '</span>'; }).join(" ") + '</div>'; }).join("") + '</div>';
    if ((fb.tips || []).length) h += '<div class="card"><div class="section-title" style="margin-top:0">🧰 Penny\'s tips</div><ul class="starlist">' + fb.tips.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + '</ul></div>';
    if (fb.challenge) h += '<div class="card challenge"><b>🎯 Mini challenge</b><p>' + esc(fb.challenge) + '</p></div>';
    if (fb.parent_note) h += '<details class="card"><summary>For grown-ups</summary><p class="sub" style="margin-top:8px">' + esc(fb.parent_note) + '</p></details>';
    if (fb.mode !== "super") h += '<p class="sub center">Penny did a quick check. A grown-up can switch on <b>Super Coach</b> for full scores.</p>';
    h += '<div class="stack"><button class="btn block" id="fix">✏️ Fix it up and check again</button><button class="btn block alt" id="wk">📚 ' + (TR.weekly ? "All writing weeks" : "All writing prompts") + '</button></div></div>';
    A.view(h); window.ASQ_writing = true;
    if (coins) A.confetti();
    A.on("[data-back]", "click", function () { editor(wk); });
    A.on("#fix", "click", function () { editor(wk); });
    A.on("#wk", "click", writing);
    var tip = document.getElementById("tip");
    app.querySelectorAll("mark.hl").forEach(function (m) {
      m.onclick = function () {
        var x = fb.highlights[+m.dataset.h], ty = TYPE[x.type] || TYPE.grammar;
        app.querySelectorAll("mark.hl.on").forEach(function (y) { y.classList.remove("on"); }); m.classList.add("on");
        tip.hidden = false; tip.className = "tipcard " + x.type;
        tip.innerHTML = '<div class="tiphead">' + A.penny(x.type === "vocabulary" ? "wink" : "wow", 34) + '<b>' + ty[0] + ' ' + ty[1] + '</b></div><p>' + esc(x.tip || "") + '</p>' + (x.fix ? '<div class="fixrow"><s>' + esc(x.text) + '</s> → <span class="word">' + esc(x.fix) + '</span></div>' : "");
        A.pop();
      };
    });
  }

  // ---------- grown-up settings ----------
  function gate() {
    var a = 6 + Math.floor(Math.random() * 7), b = 12 + Math.floor(Math.random() * 8);
    var m = document.createElement("div"); m.className = "modal";
    m.innerHTML = '<div class="mbox"><h3>Grown-ups only 🔐</h3><p>What is ' + a + ' × ' + b + '?</p><div class="typebox"><input id="ga" inputmode="numeric"><button class="btn" id="gok">OK</button></div><button class="parent-link" id="gx">Cancel</button></div>';
    document.body.appendChild(m);
    document.getElementById("gx").onclick = function () { m.remove(); };
    document.getElementById("gok").onclick = function () { if (+document.getElementById("ga").value === a * b) { m.remove(); settings(); } else document.getElementById("ga").classList.add("wrong"); };
  }
  function settings() {
    var c = coach();
    var all = [];
    Object.keys(W().entries).forEach(function (k) { W().entries[k].forEach(function (e) { all.push({ wk: +k, e: e }); }); });
    var h = '<div class="wrap"><div class="top"><button class="iconbtn" data-back aria-label="Back">←</button><b class="gtitle">Writing coach settings</b></div>' +
      '<div class="panel"><h3>Penny (always on)</h3><p>Without any setup, Penny checks spelling (using the spelling list and common slips), capital letters, “I”, doubled words, “should of”, long sentences, plain words and paragraphing, and gives tips for the text type.</p></div>' +
      '<div class="panel"><h3>Super Coach (optional)</h3><p>Uses Claude to mark each piece against the 10 NAPLAN writing criteria, with scores, highlighted grammar and vocabulary mistakes, and kid-friendly suggestions. It needs an Anthropic API key from console.anthropic.com (each check costs a few cents).</p>' +
      '<p>The key is stored only in this browser on this device and is sent only to Anthropic.</p>' +
      '<label class="fld">API key<input id="ak" type="password" autocomplete="off" placeholder="sk-ant-…" value="' + esc(c.key || "") + '"></label>' +
      '<label class="fld">Model<input id="am" value="' + esc(c.model || "claude-sonnet-5-5") + '"></label>' +
      '<div class="mrow"><button class="btn alt" id="aclear">Remove key</button><button class="btn" id="asave">Save</button></div></div>' +
      (TR.weekly ? '<div class="panel"><h3>Week 1 started on</h3><p>' + W().start + ' · now on week ' + (weekNow() + 1) + ' of ' + TR.topics.length + '. Topics switch between narrative and persuasive each week.</p><button class="btn alt" id="unlockw">Unlock all writing weeks</button></div>' : "") +
      '<div class="panel"><h3>Amber\'s writing (' + all.length + ')</h3>' + (all.length ? '<table class="table">' + all.reverse().map(function (x) { return '<tr><td>' + TR.unit + ' ' + (x.wk + 1) + ' · ' + esc(TR.topics[x.wk].title) + '</td><td>' + x.e.date + (x.e.fb.mode === "super" ? " · " + x.e.fb.total + "/" + x.e.fb.max : "") + '</td></tr>'; }).join("") + '</table>' : "<p>Nothing yet.</p>") + '</div></div>';
    A.view(h); window.ASQ_writing = true;
    A.on("[data-back]", "click", writing);
    A.on("#asave", "click", function () { setCoach({ key: document.getElementById("ak").value.trim(), model: document.getElementById("am").value.trim() || "claude-sonnet-5-5" }); A.toast("Saved ✓"); });
    A.on("#aclear", "click", function () { setCoach({}); settings(); A.toast("Key removed"); });
    A.on("#unlockw", "click", function () { var d = new Date(); d.setDate(d.getDate() - 7 * (TR.topics.length - 1)); W().start = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); A.save(); settings(); });
  }

  A.writing = function () { TR = NAPLAN_TRACK; writing(); };
  A.ocWriting = function () { TR = OC_TRACK; writing(); };
})();
