/* OC Prep — Thinking Skills, Mathematical Reasoning and Selective-style Writing practice */
(function () {
  "use strict";
  var A = window.ASQ;
  var app = document.getElementById("app");
  function S() { return A.store; }
  function O() { var st = S(); if (!st.oc) st.oc = { hist: [], seen: {}, miss: {} }; return st.oc; }
  function esc(s) { return A.esc(s); }
  function R(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function money(c) { return "$" + (c / 100).toFixed(2); }
  var NAMES = ["Mia", "Leo", "Ava", "Noah", "Zara", "Oliver", "Isla", "Jack", "Ruby", "Kai", "Chloe", "Sam", "Priya", "Tom", "Lily", "Max"];
  function ord(n) { var s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  var DAYS7 = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  // build a multiple-choice question; distractors are filled up with nearby numbers when needed
  function mc(q, ans, ds, e, n, fmt) {
    n = n || 5; fmt = fmt || String;
    var a = fmt(ans), seen = {}, opts = [a]; seen[a] = 1;
    ds.forEach(function (d) { var x = fmt(d); if (!seen[x] && opts.length < n && (typeof d !== "number" || d >= 0)) { seen[x] = 1; opts.push(x); } });
    var k = 1;
    while (opts.length < n && typeof ans === "number") { [ans + k, ans - k].forEach(function (d) { var x = fmt(d); if (!seen[x] && d >= 0 && opts.length < n) { seen[x] = 1; opts.push(x); } }); k++; }
    var o = shuffle(opts);
    return { q: q, o: o, a: o.indexOf(a), e: e };
  }

  // ---------- Mathematical Reasoning generators (Year 4 level, no calculator) ----------
  var MATHS = [
    function () { var a = R(12, 29), b = R(12, 35), item = pick([["boxes of pencils", "pencils"], ["packets of stickers", "stickers"], ["trays of muffins", "muffins"]]);
      return mc("A school orders " + a + " " + item[0] + ". Each one holds " + b + " " + item[1] + ". How many " + item[1] + " is that altogether?", a * b, [a * b + b, a * b - a, a * b + 10, (a + b) * 10], a + " × " + b + " = " + (a * b) + ". Tip: " + a + " × " + b + " = " + a + " × " + (b - b % 10) + " + " + a + " × " + (b % 10) + "."); },
    function () { var cap = R(8, 15), n; do { n = R(40, 130); } while (n % cap === 0); var ans = Math.ceil(n / cap);
      return mc(n + " students are going on an excursion. Each minibus can carry " + cap + " students. What is the smallest number of minibuses needed?", ans, [ans - 1, ans + 1, n % cap, Math.floor(n / cap) - 1], n + " ÷ " + cap + " = " + Math.floor(n / cap) + " remainder " + (n % cap) + ". The leftover " + (n % cap) + " students still need a bus, so " + ans + " minibuses."); },
    function () { var p = R(21, 99) * 5, q = R(2, 4), tot = p * q, pay = tot < 2000 ? 2000 : 5000, nm = pick(NAMES), it = pick(["pies", "sandwiches", "smoothies", "books"]);
      return mc(nm + " buys " + q + " " + it + " that cost " + money(p) + " each and pays with a " + money(pay).replace(".00", "") + " note. How much change should " + nm + " get?", pay - tot, [pay - p, pay - tot + 100, pay - tot - 50, tot], q + " × " + money(p) + " = " + money(tot) + ". " + money(pay) + " − " + money(tot) + " = " + money(pay - tot) + ".", 5, money); },
    function () { var h = R(1, 9), m = R(1, 11) * 5, dh = R(1, 2), dm = R(2, 11) * 5, st = h * 60 + m, en = st + dh * 60 + dm;
      function t(x) { var hh = Math.floor(x / 60) % 12; return (hh === 0 ? 12 : hh) + ":" + ("0" + x % 60).slice(-2) + " pm"; }
      var nocarry = (h + dh) + ":" + ("0" + ((m + dm) % 60)).slice(-2) + " pm";
      return mc("A movie starts at " + t(st) + " and goes for " + dh + " hour" + (dh > 1 ? "s" : "") + " and " + dm + " minutes. What time does it finish?", t(en), [t(en + 10), t(en - 60), t(en + 60), nocarry, t(en - 10)], "Add the hours first: " + t(st + dh * 60) + ". Then add " + dm + " minutes: " + t(en) + ".", 5); },
    function () { var den = pick([3, 4, 5, 6, 8]), num = R(1, den - 1), tot = den * R(4, 12), part = tot / den * num;
      return mc("There are " + tot + " children at a party. " + num + "/" + den + " of them ate pizza. The rest ate pasta. How many ate pasta?", tot - part, [part, tot / den, tot - tot / den, tot - part + den], "1/" + den + " of " + tot + " is " + (tot / den) + ", so " + num + "/" + den + " is " + part + ". " + tot + " − " + part + " = " + (tot - part) + " ate pasta."); },
    function () {
      var kind = R(0, 4), seq, ans, why;
      if (kind === 0) { var s0 = R(2, 30), d = R(3, 12); seq = [0, 1, 2, 3, 4].map(function (i) { return s0 + d * i; }); ans = s0 + d * 5; why = "Each number goes up by " + d + "."; }
      else if (kind === 1) { var b = R(2, 5); seq = [b, b + 1, b + 2, b + 3, b + 4].map(function (x) { return x * x; }); ans = (b + 5) * (b + 5); why = "These are square numbers: " + b + "×" + b + ", " + (b + 1) + "×" + (b + 1) + "… so next is " + (b + 5) + "×" + (b + 5) + "."; }
      else if (kind === 2) { var x = R(1, 4); seq = [x]; for (var i = 0; i < 4; i++) seq.push(seq[i] * 2 + 1); ans = seq[4] * 2 + 1; why = "Each number is doubled, then add 1."; }
      else if (kind === 3) { var p = R(1, 5), q = R(2, 6); seq = [p, q]; for (i = 0; i < 3; i++) seq.push(seq[i] + seq[i + 1]); ans = seq[3] + seq[4]; why = "Each number is the sum of the two before it: " + seq[3] + " + " + seq[4] + " = " + ans + "."; }
      else { var s1 = R(5, 20), u = R(4, 9), dn = R(1, 3); seq = [s1]; for (i = 0; i < 4; i++) seq.push(seq[i] + (i % 2 === 0 ? u : -dn)); ans = seq[4] + u; why = "The pattern goes +" + u + ", −" + dn + ", +" + u + ", −" + dn + "… so next is +" + u + "."; }
      return mc("What number comes next?\n" + seq.join(", ") + ", ?", ans, [ans + 1, ans - 2, ans + 3, seq[4] * 2], why); },
    function () { var x = R(3, 12), k = R(3, 9), c = R(2, 20), r = x * k - c;
      return mc("What number goes in the box?\n□ × " + k + " − " + c + " = " + r, x, [x + 1, x - 1, Math.round(r / k), x + 2], "Work backwards: " + r + " + " + c + " = " + (r + c) + ", then " + (r + c) + " ÷ " + k + " = " + x + "."); },
    function () { var w = R(3, 9), l = R(w + 1, 15), P = 2 * (w + l);
      return mc("A rectangle has a perimeter of " + P + " cm. One side is " + l + " cm long. What is its area?", w * l, [P, l * l, w * l + l, w * w, 2 * w * l], "Two long sides use " + (2 * l) + " cm, leaving " + (P - 2 * l) + " cm for two short sides, so each short side is " + w + " cm. Area = " + l + " × " + w + " = " + (w * l) + " cm².", 5, function (v) { return v + " cm²"; }); },
    function () { var nm = pick(NAMES), nm2 = pick(NAMES.filter(function (x) { return x !== nm; })), s = R(5, 9), m = R(2, 3), add = R(1, 4), t = s * m + add, y = R(2, 6);
      return mc(nm + " is " + s + " years old. " + nm2 + "'s age is " + m + " times " + nm + "'s age, plus " + add + " years. How old will " + nm2 + " be in " + y + " years?", t + y, [t, s * m + y, (s + y) * m + add, t + y + add], nm2 + " is " + s + " × " + m + " + " + add + " = " + t + " now. In " + y + " years: " + t + " + " + y + " = " + (t + y) + "."); },
    function () { var th = R(2, 8), hu = R(11, 19), te = R(11, 19), on = R(10, 19), v = th * 1000 + hu * 100 + te * 10 + on;
      return mc("What number is " + th + " thousands, " + hu + " hundreds, " + te + " tens and " + on + " ones?", v, [th * 1000 + (hu % 10) * 100 + (te % 10) * 10 + (on % 10), v + 1000, v - 100, v + 90], hu + " hundreds = " + (hu * 100) + ", " + te + " tens = " + (te * 10) + ". " + (th * 1000) + " + " + (hu * 100) + " + " + (te * 10) + " + " + on + " = " + v + "."); },
    function () { var m, a, b, c; do { m = R(6, 15); a = R(m - 4, m + 4); b = R(m - 4, m + 4); c = R(m - 4, m + 4); } while (4 * m - a - b - c < 1);
      return mc("The average of four test scores is " + m + ". Three of the scores are " + a + ", " + b + " and " + c + ". What is the fourth score?", 4 * m - a - b - c, [m, Math.round((a + b + c) / 3), 4 * m, 4 * m - a - b - c + 2], "Four scores with average " + m + " add up to 4 × " + m + " = " + (4 * m) + ". " + (4 * m) + " − " + (a + b + c) + " = " + (4 * m - a - b - c) + "."); },
    function () { var k = R(0, 3);
      if (k === 0) { var kg = pick([1.5, 2.5, 3.25, 0.75, 4.2]); return mc("How many grams are in " + kg + " kg?", kg * 1000, [kg * 100, kg * 10, kg * 1000 + 500, kg * 10000], "1 kg = 1000 g, so " + kg + " × 1000 = " + (kg * 1000) + " g.", 5, function (v) { return v + " g"; }); }
      if (k === 1) { var hh = R(2, 5); return mc("How many minutes are in " + hh + " and a half hours?", hh * 60 + 30, [hh * 60 + 50, hh * 100 + 50, hh * 60, hh * 60 + 15], hh + " hours = " + (hh * 60) + " minutes, plus half an hour (30 minutes) = " + (hh * 60 + 30) + "."); }
      if (k === 2) { var mt = pick([1.75, 2.4, 3.05, 0.85]); return mc("How many centimetres are in " + mt + " m?", Math.round(mt * 100), [Math.round(mt * 10), Math.round(mt * 1000), Math.round(mt * 100) + 10, Math.round(mt * 100) - 5], "1 m = 100 cm, so " + mt + " m = " + Math.round(mt * 100) + " cm.", 5, function (v) { return v + " cm"; }); }
      var L = pick([0.6, 1.25, 2.5, 0.35]); return mc("A jug holds " + L + " L. How many millilitres is that?", Math.round(L * 1000), [Math.round(L * 100), Math.round(L * 10), Math.round(L * 1000) + 100, Math.round(L * 10000)], "1 L = 1000 mL, so " + L + " L = " + Math.round(L * 1000) + " mL.", 5, function (v) { return v + " mL"; }); },
    function () { var a = R(2, 5), b = R(2, 5), c = R(2, 3), withHats = Math.random() < 0.5, ans = a * b * (withHats ? c : 1);
      return mc("Zara has " + a + " T-shirts and " + b + " pairs of shorts" + (withHats ? " and " + c + " hats" : "") + ". An outfit is one of each. How many different outfits can she make?", ans, [a + b + (withHats ? c : 0), a * b + (withHats ? c : 0), ans + a, ans * 2], "Multiply the choices: " + a + " × " + b + (withHats ? " × " + c : "") + " = " + ans + "."); },
    function () { var big = R(15, 60), small = R(5, big - 3), S2 = big + small, D = big - small;
      return mc("Two numbers add up to " + S2 + ". Their difference is " + D + ". What is the larger number?", big, [small, S2 - D, S2 + D, Math.round(S2 / 2)], "Add the sum and the difference, then halve: (" + S2 + " + " + D + ") ÷ 2 = " + big + ". Check: " + big + " + " + small + " = " + S2 + "."); },
    function () { var d0 = R(0, 6), dt = R(1, 10), add = R(10, 25), dd = (d0 + add) % 7, mo = pick(["March", "May", "July", "August", "October"]);
      return mc("If " + dt + " " + mo + " is a " + DAYS7[d0] + ", what day of the week is " + (dt + add) + " " + mo + "?", DAYS7[dd], [DAYS7[(dd + 1) % 7], DAYS7[(dd + 6) % 7], DAYS7[(dd + 2) % 7], DAYS7[(dd + 5) % 7]], "It is " + add + " days later. " + add + " = " + Math.floor(add / 7) + " weeks and " + (add % 7) + " days, so move " + (add % 7) + " day" + (add % 7 === 1 ? "" : "s") + " on from " + DAYS7[d0] + "."); },
    function () { var b = R(5, 20), f = R(2, 4), tot = b * (f + 1), n1 = pick(NAMES), n2 = pick(NAMES.filter(function (x) { return x !== n1; }));
      return mc(n1 + " and " + n2 + " share " + tot + " stickers. " + n1 + " gets " + f + " times as many as " + n2 + ". How many stickers does " + n1 + " get?", b * f, [b, Math.round(tot / f), Math.round(tot / 2), b * f + f], "Think of " + n2 + "'s share as 1 part and " + n1 + "'s as " + f + " parts: " + (f + 1) + " parts = " + tot + ", so 1 part = " + b + ". " + n1 + " gets " + f + " × " + b + " = " + (b * f) + "."); },
    function () { var n = R(6, 12), y = R(1, n - 1), val = 20 * (n - y) + 50 * y, nm = pick(NAMES);
      return mc(nm + " has " + n + " coins. Each coin is either 20c or 50c. Altogether they are worth " + money(val) + ". How many 50c coins does " + nm + " have?", y, [n - y, y + 1, y - 1, Math.round(val / 100)], "If all " + n + " were 20c, that's " + money(20 * n) + ". The extra " + money(val - 20 * n) + " comes from swapping 20c for 50c (+30c each): " + (val - 20 * n) + " ÷ 30 = " + y + "."); },
    function () { var c = R(3, 12), w = R(2, 9);
      return mc("On a farm there are some chickens and some cows. Altogether there are " + (c + w) + " heads and " + (2 * c + 4 * w) + " legs. How many cows are there?", w, [c, w + 1, w - 1, Math.round((c + w) / 2)], "If every animal had 2 legs: " + (c + w) + " × 2 = " + (2 * (c + w)) + " legs. The extra " + (2 * w) + " legs belong to cows (2 extra each), so " + (2 * w) + " ÷ 2 = " + w + " cows."); },
    function () { var a = R(10, 40), b = a + R(30, 60), k = R(3, 9), cnt = Math.floor(b / k) - Math.floor((a - 1) / k);
      return mc("How many numbers from " + a + " to " + b + " (including both) are multiples of " + k + "?", cnt, [cnt + 1, cnt - 1, Math.round((b - a) / k) + 2, cnt + 2], "Multiples of " + k + " up to " + b + ": " + Math.floor(b / k) + ". Up to " + (a - 1) + ": " + Math.floor((a - 1) / k) + ". " + Math.floor(b / k) + " − " + Math.floor((a - 1) / k) + " = " + cnt + "."); },
    function () { var n = R(1050, 9949), r = Math.round(n / 100) * 100;
      return mc("What is " + n + " rounded to the nearest hundred?", r, [r + 100, r - 100, Math.round(n / 10) * 10, Math.round(n / 1000) * 1000], "Look at the tens digit (" + Math.floor(n / 10) % 10 + "). " + (Math.floor(n / 10) % 10 >= 5 ? "5 or more, so round up" : "Less than 5, so round down") + ": " + r + "."); }
  ];

  // ---------- Thinking Skills: generators ----------
  var THINK_GEN = [
    function () {
      var ppl = shuffle(NAMES).slice(0, R(4, 5)), adj = pick([["taller", "shorter", "tallest", "shortest"], ["older", "younger", "oldest", "youngest"], ["faster", "slower", "fastest", "slowest"]]);
      var clues = [];
      for (var i = 0; i < ppl.length - 1; i++) clues.push(Math.random() < 0.5 ? ppl[i] + " is " + adj[0] + " than " + ppl[i + 1] + "." : ppl[i + 1] + " is " + adj[1] + " than " + ppl[i] + ".");
      var k = R(1, ppl.length - 2), top = Math.random() < 0.5;
      var ans = top ? ppl[k] : ppl[ppl.length - 1 - k], ord = ["", "second", "third", "fourth"][k];
      return mc(shuffle(clues).join(" ") + "\nWho is the " + ord + " " + (top ? adj[2] : adj[3]) + "?", ans, ppl.filter(function (p) { return p !== ans; }), "Put them in order from " + adj[2] + " to " + adj[3] + ": " + ppl.join(", ") + ". The " + ord + " " + (top ? adj[2] : adj[3]) + " is " + ans + ".", 4);
    },
    function () {
      var words = ["CAT", "DOG", "SUN", "BIRD", "FISH", "MOON", "STAR", "TREE", "BOOK", "FROG"], w1 = pick(words), w2 = pick(words.filter(function (x) { return x !== w1; })), sh = R(1, 3);
      function enc(w, k) { return w.split("").map(function (c) { return String.fromCharCode((c.charCodeAt(0) - 65 + k + 26) % 26 + 65); }).join(""); }
      return mc("In a secret code, " + w1 + " is written as " + enc(w1, sh) + ". How would " + w2 + " be written in the same code?", enc(w2, sh), [enc(w2, sh + 1), enc(w2, sh - 1), enc(w2, -sh), enc(w2, sh).split("").reverse().join("")], "Each letter moves " + sh + " place" + (sh > 1 ? "s" : "") + " forward in the alphabet (" + w1[0] + " → " + enc(w1[0], sh) + "). So " + w2 + " becomes " + enc(w2, sh) + ".", 4);
    },
    function () { var d0 = R(0, 6), n = R(20, 100), dd = (d0 + n) % 7;
      return mc("Today is " + DAYS7[d0] + ". What day of the week will it be in " + n + " days?", DAYS7[dd], [DAYS7[(dd + 1) % 7], DAYS7[(dd + 6) % 7], DAYS7[(dd + 3) % 7]], n + " days = " + Math.floor(n / 7) + " full weeks and " + (n % 7) + " extra day" + (n % 7 === 1 ? "" : "s") + ". Full weeks land on " + DAYS7[d0] + " again, then count on " + (n % 7) + ".", 4); },
    function () { var n = R(15, 35), k = R(3, n - 3), nm = pick(NAMES);
      return mc("There are " + n + " children in a line. " + nm + " is " + ord(k) + " from the front. What position is " + nm + " from the back?", ord(n - k + 1), [ord(n - k), ord(n - k + 2), ord(k), ord(n), ord(n - k - 1), ord(k + 1)], "There are " + (n - k) + " children behind " + nm + ", so " + nm + " is " + ord(n - k + 1) + " from the back. (Front position + back position = total + 1.)", 4); }
  ];

  // ---------- Thinking Skills: question bank (original) ----------
  var THINK = [
    ["Main idea", "“Our school should plant more trees in the playground. Trees give shade on hot days, and they are home to birds and insects. Students also say they feel calmer near plants.”\nWhich statement is the main conclusion?", ["Our school should plant more trees in the playground.", "Trees give shade on hot days.", "Birds and insects live in trees.", "Students feel calmer near plants."], 0, "The other sentences are reasons. They all support the main point: the school should plant more trees."],
    ["Assumption", "“Lily's dog barked all night, so there must have been a possum in the garden.”\nWhich assumption has been made?", ["Lily's dog only barks all night when there is a possum.", "Possums live in gardens.", "Lily was awake all night.", "Dogs do not like cats."], 0, "To be sure it was a possum, you have to assume nothing else makes the dog bark all night."],
    ["Strengthen", "Zoe says: “Eating breakfast helps students concentrate in class.”\nWhich statement best supports Zoe's claim?", ["In a study, students who ate breakfast answered more questions correctly in morning tests than students who did not.", "Many students like cereal.", "Some teachers eat breakfast at school.", "Lunch is the biggest meal of the day for some students."], 0, "Only the study links eating breakfast to better concentration and results."],
    ["Weaken", "“The new playground has made students happier, because there have been fewer arguments at lunchtime since it opened.”\nWhich statement most weakens this argument?", ["Since the playground opened, lunchtime has also been made 15 minutes shorter.", "The playground cost a lot of money.", "Students like the slide the most.", "The playground opened in winter."], 0, "If lunchtime is shorter, there may simply be less time to argue. The playground might not be the reason."],
    ["Who is right?", "Mr Lee said: “If it rains on Friday, sport will be cancelled.” Sport was cancelled on Friday.\nElla says: “So it must have rained on Friday.”\nTom says: “Sport might have been cancelled for a different reason.”\nWho is reasoning correctly?", ["Ella only", "Tom only", "Both Ella and Tom", "Neither Ella nor Tom"], 1, "Rain means sport is cancelled, but sport being cancelled doesn't prove it rained. Something else could have caused it."],
    ["Must be true", "If it rains, the grass gets wet. This morning the grass is not wet.\nWhich statement must be true?", ["It did not rain this morning.", "It rained this morning.", "Someone watered the grass.", "The grass will be wet tomorrow."], 0, "If it had rained, the grass would be wet. It isn't wet, so it did not rain."],
    ["Must be true", "Everyone in Ms Park's class has a library card. Jack does not have a library card.\nWhich statement must be true?", ["Jack is not in Ms Park's class.", "Jack is in Ms Park's class.", "Jack does not like reading.", "Jack lost his library card."], 0, "Everyone in the class has a card. Jack has no card, so he can't be in that class."],
    ["Must be true", "Some students who play chess also play the piano. Every student who plays the piano is in the music club.\nWhich statement must be true?", ["Some chess players are in the music club.", "All chess players are in the music club.", "No chess players play the piano.", "All music club members play chess."], 0, "The chess players who play piano must be in the music club, so at least some chess players are in it."],
    ["Spot the mistake", "Sam says: “My grandpa drank cola every day and lived to 98, so cola must be good for your health.”\nWhat is wrong with Sam's reasoning?", ["He uses one person's example to make a claim about everyone.", "His grandpa didn't like water.", "Cola has lots of sugar in it.", "98 is a very old age."], 0, "One example isn't enough to prove something is true for everyone. Grandpa might have lived long for other reasons."],
    ["Main idea", "“Koalas eat mostly eucalyptus leaves. These leaves give them very little energy, so koalas need to save energy. That is why koalas sleep for up to 20 hours a day.”\nWhich statement is the main conclusion?", ["Koalas sleep up to 20 hours a day to save energy.", "Koalas eat eucalyptus leaves.", "Eucalyptus leaves give little energy.", "Koalas are lazy animals."], 0, "The words “That is why” point to the conclusion. Everything else explains why koalas sleep so much."],
    ["Assumption", "“The canteen should sell fruit cups instead of lollies, because then students will eat healthier food.”\nWhich assumption has been made?", ["Students will buy fruit cups if lollies are not sold.", "Lollies are cheaper than fruit.", "The canteen is open every day.", "Teachers like fruit cups."], 0, "The argument only works if students actually buy and eat the fruit cups instead."],
    ["Weaken", "Max says his new shoes make him run faster, because he won the race on the first day he wore them.\nWhich statement most weakens Max's claim?", ["The fastest runner in the class was away sick on the day of the race.", "Max's shoes are red.", "Max's shoes were a present from his aunt.", "The race was 100 metres long."], 0, "If the fastest runner was away, Max may have won without any help from his shoes."],
    ["Must be true", "Everyone in a club is either 8 or 9 years old. There are 12 children in the club, and more than half of them are 9.\nWhich statement must be true?", ["At most 5 children are 8 years old.", "Exactly 6 children are 9 years old.", "There are more 8-year-olds than 9-year-olds.", "All the children are 9."], 0, "More than half of 12 means at least 7 are 9. So at most 12 − 7 = 5 are 8."],
    ["Who is right?", "A box has only red and blue counters. There are 10 counters, and there are more red than blue.\nElla says: “There are at least 6 red counters.”\nTom says: “There are at most 4 blue counters.”\nWho is correct?", ["Ella only", "Tom only", "Both Ella and Tom", "Neither Ella nor Tom"], 2, "With 10 counters and more red than blue, red could be 6, 7, 8, 9 or 10, and blue 4 or fewer. Both are right."],
    ["Strengthen", "Mum says: “Our tomatoes grew bigger this year because we used the new compost.”\nWhich statement best supports Mum's claim?", ["The tomatoes in the part of the garden without the new compost stayed small.", "Tomatoes are red when they are ripe.", "It rained less this year than last year.", "Dad likes eating tomatoes."], 0, "Comparing plants with and without compost shows the compost made the difference."],
    ["Spot the mistake", "“Nobody has ever seen a bunyip, so bunyips must be invisible.”\nWhat is wrong with this reasoning?", ["It ignores the possibility that bunyips simply don't exist.", "Bunyips live in water.", "Nobody goes looking for bunyips.", "It is only a story."], 0, "There's another explanation for nobody seeing one, and it hasn't been ruled out."],
    ["Must be true", "Only students who finish their homework can go on the excursion. Ava went on the excursion.\nWhich statement must be true?", ["Ava finished her homework.", "Ava did not finish her homework.", "Everyone who finished their homework went.", "Ava enjoys excursions."], 0, "Going on the excursion needed finished homework, so Ava must have finished hers."],
    ["Who is right?", "Jake's teacher said: “If you get 10 out of 10 on the spelling test, you'll get a sticker.” Jake did not get 10 out of 10.\nElla says: “So Jake will not get a sticker.”\nTom says: “Jake might still get a sticker for something else.”\nWho is reasoning correctly?", ["Ella only", "Tom only", "Both Ella and Tom", "Neither Ella nor Tom"], 1, "The teacher only said what happens if you get 10/10. She didn't say it is the only way to get a sticker."],
    ["Main idea", "“Lots of children walk to school on Walk Safely Day. The road near our school has no crossing, and cars drive fast there. A crossing must be built before Walk Safely Day.”\nWhich statement is the main conclusion?", ["A crossing must be built before Walk Safely Day.", "Lots of children walk to school.", "Cars drive fast near the school.", "The road has no crossing."], 0, "The other sentences are reasons. The writer wants the crossing built."],
    ["Assumption", "“Ben has more books than Lucy, so Ben must read more than Lucy.”\nWhich assumption has been made?", ["People who own more books read more.", "Ben likes books.", "Lucy borrows books from the library.", "Books are expensive."], 0, "Owning books isn't the same as reading them. The argument assumes it is."],
    ["Puzzle", "Four friends sat in a row. Ana sat next to Ben. Ben sat at one end. Cal did not sit next to Ana. Dan was also in the row.\nWho sat at the other end?", ["Cal", "Ana", "Dan", "Ben"], 0, "Ben is at one end with Ana next to him: Ben, Ana, ?, ?. Cal can't be next to Ana, so Dan is third and Cal is at the other end."],
    ["Puzzle", "A clock shows 3:00. The minute hand goes all the way around the clock 15 times. What time does the clock show now?", ["6:00", "3:15", "4:30", "6:15"], 0, "Each full turn of the minute hand is 1 hour. 15 turns = 15 hours. 3:00 + 15 hours = 6:00 (the next morning)."],
    ["Puzzle", "A large cube is painted red on every face. It is then cut into 27 equal small cubes (3 × 3 × 3). How many small cubes have no red paint at all?", ["1", "0", "6", "8"], 0, "Only the very middle cube is hidden inside. It touches no outside face."],
    ["Puzzle", "I am thinking of a number between 20 and 40. It is a multiple of 7. It is odd. Its digits add up to 8. What is my number?", ["35", "21", "28", "42"], 0, "Multiples of 7 between 20 and 40: 21, 28, 35. Odd ones: 21 and 35. Digits adding to 8: 3 + 5 = 8, so 35."],
    ["Puzzle", "A frog is at the bottom of a 10 m well. Each day it climbs up 3 m, but each night it slides back 2 m. On which day does it reach the top?", ["Day 8", "Day 10", "Day 7", "Day 9"], 0, "Each day-and-night it gains 1 m. After 7 days it is at 7 m. On day 8 it climbs 3 m to reach 10 m before it can slide back."],
    ["Puzzle", "In a code, A = 1, B = 2, C = 3 … Z = 26. The word BEE = 2 + 5 + 5 = 12. Which word has a total of 20?", ["DIG", "BIG", "HID", "FIB"], 0, "DIG = 4 + 9 + 7 = 20. BIG = 18, HID = 21, FIB = 17."],
    ["Puzzle", "Which number is the odd one out?\n16, 25, 36, 48, 64", ["48", "16", "25", "64"], 0, "16, 25, 36 and 64 are square numbers (4×4, 5×5, 6×6, 8×8). 48 is not."],
    ["Puzzle", "Five children meet, and each child shakes hands once with every other child. How many handshakes are there altogether?", ["10", "5", "20", "25"], 0, "The first child shakes 4 hands, the next 3 new ones, then 2, then 1: 4 + 3 + 2 + 1 = 10."],
    ["Fact or opinion", "Which statement is a fact, not an opinion?", ["The Sydney Harbour Bridge opened in 1932.", "The Sydney Harbour Bridge is the most beautiful bridge in the world.", "Everyone loves walking across the Harbour Bridge.", "The Harbour Bridge should be painted blue."], 0, "A fact can be checked and proved. The others are what someone thinks or wants."],
    ["Weaken", "Liam says: “Cats are smarter than dogs, because my cat can open the back door.”\nWhich statement most weakens Liam's argument?", ["Many dogs can also be trained to open doors.", "Liam's cat is grey.", "Cats sleep a lot during the day.", "Liam's family has had the cat for five years."], 0, "If dogs can do the same thing, opening a door doesn't show cats are smarter."],
    ["Strengthen", "“The library should open before school, because many students arrive early and have nowhere to wait.”\nWhich statement best supports this argument?", ["A survey showed 80 students arrive at school more than 30 minutes early every day.", "The library has new beanbags.", "Some students like to read at night.", "The librarian lives near the school."], 0, "It gives evidence that many students really do arrive early and need somewhere to go."],
    ["Must be true", "In Amber's family, everyone who likes swimming also likes going to the beach. Dad does not like going to the beach.\nWhich statement must be true?", ["Dad does not like swimming.", "Dad likes swimming.", "Dad likes the pool.", "Nobody in the family likes the beach."], 0, "If Dad liked swimming, he would also like the beach. He doesn't, so he can't like swimming."],
    ["Who is right?", "All the red apples in a basket are sweet. Some of the green apples are sweet too.\nElla says: “If an apple in the basket is sour, it must be green.”\nTom says: “If an apple in the basket is sweet, it must be red.”\nWho is correct?", ["Ella only", "Tom only", "Both Ella and Tom", "Neither Ella nor Tom"], 0, "Red apples are always sweet, so a sour apple can't be red. That makes Ella right. Tom is wrong because some green apples are sweet too."],
    ["Assumption", "“Our team lost the last game, so we need a new coach.”\nWhich assumption has been made?", ["The coach was the reason the team lost.", "The team plays every Saturday.", "The other team was very good.", "A new coach costs money."], 0, "The argument only works if the coach caused the loss. Other things, like players being sick, are ignored."],
    ["Puzzle", "Mia, Leo and Ava each have one pet: a cat, a dog or a fish. Mia's pet cannot swim. Leo is allergic to cats. Ava's pet barks.\nWho has the cat?", ["Mia", "Leo", "Ava", "Nobody"], 0, "Ava's pet barks, so Ava has the dog. Leo can't have the cat, so Leo has the fish. That leaves the cat for Mia (and a cat can't swim, so it fits)."],
    ["Puzzle", "A bus leaves the station every 15 minutes, starting at 7:00 am. Kai arrives at the bus stop at 8:20 am. How long must he wait for the next bus?", ["10 minutes", "5 minutes", "15 minutes", "20 minutes"], 0, "Buses leave at 8:00, 8:15, 8:30… Kai arrives at 8:20, so the next bus is at 8:30, a 10-minute wait."]
  ];

  // ---------- sessions ----------
  var CFG = {
    think: { name: "Thinking Skills", icon: "🧠", testN: 30, testMin: 30, opts: 4 },
    maths: { name: "Maths Reasoning", icon: "🔢", testN: 35, testMin: 40, opts: 5 }
  };
  function makeThinking(n) {
    var seen = O().seen, idx = THINK.map(function (_, i) { return i; });
    var fresh = shuffle(idx.filter(function (i) { return !seen["t" + i]; })), old = shuffle(idx.filter(function (i) { return seen["t" + i]; }));
    var missed = old.filter(function (i) { return O().miss["t" + i]; });
    var bank = missed.concat(fresh).concat(old.filter(function (i) { return !O().miss["t" + i]; }));
    var nBank = Math.min(bank.length, Math.round(n * 0.65)), out = [];
    bank.slice(0, nBank).forEach(function (i) { var t = THINK[i], o = shuffle(t[2].map(function (x, k) { return { x: x, ok: k === t[3] }; })); out.push({ id: "t" + i, tag: t[0], q: t[1], o: o.map(function (y) { return y.x; }), a: o.map(function (y) { return y.ok; }).indexOf(true), e: t[4] }); });
    while (out.length < n) { var g = pick(THINK_GEN)(); g.tag = "Puzzle"; out.push(g); }
    return shuffle(out);
  }
  function makeMaths(n) {
    var out = [], order = [];
    while (out.length < n) { if (!order.length) order = shuffle(MATHS.map(function (_, i) { return i; })); var g = MATHS[order.pop()](); g.tag = "Maths"; out.push(g); }
    return out;
  }
  var Q = null;
  function start(kind, mode) {
    var c = CFG[kind], n = mode === "test" ? c.testN : 10;
    Q = { kind: kind, mode: mode, qs: kind === "think" ? makeThinking(n) : makeMaths(n), i: 0, ans: [], t0: Date.now(), limit: mode === "test" ? c.testMin * 60 : 0, done: false };
    question();
  }
  var LET = "ABCDE";
  function clock() { var s = Q.limit ? Math.max(0, Q.limit - Math.floor((Date.now() - Q.t0) / 1000)) : Math.floor((Date.now() - Q.t0) / 1000); return Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }
  function question() {
    var q = Q.qs[Q.i], n = Q.qs.length, c = CFG[Q.kind], chosen = Q.ans[Q.i];
    var h = '<div class="wrap"><div class="top"><button class="iconbtn" data-x aria-label="Quit">✕</button><div class="progress"><i style="width:' + (Q.i / n * 100) + '%"></i></div>' +
      '<div class="pill">' + (Q.limit ? "⏳" : "⏱") + ' <b id="qclock">' + clock() + '</b></div></div>' +
      '<div class="card occard"><div class="ochead"><span class="kind ' + (Q.kind === "think" ? "choose" : "fill") + '">' + c.icon + ' ' + esc(q.tag || c.name) + '</span><span class="qnum">Question ' + (Q.i + 1) + ' of ' + n + '</span></div>' +
      '<div class="ocq">' + esc(q.q).replace(/\n/g, "<br>") + '</div><div class="ocopts">' +
      q.o.map(function (o, k) { return '<button class="ocopt' + (chosen === k ? " picked" : "") + '" data-k="' + k + '"><span class="ol">' + LET[k] + '</span><span>' + esc(o) + '</span></button>'; }).join("") + '</div>' +
      '<div class="feedback" id="fb"></div><div class="ocnav">' +
      (Q.mode === "test" ? '<button class="btn alt" id="prev"' + (Q.i ? "" : " disabled") + '>◀ Back</button><button class="btn" id="next">' + (Q.i + 1 < n ? "Next ▶" : "Finish ✓") + '</button>'
        : '<button class="btn block" id="next" style="display:none">' + (Q.i + 1 < n ? "Next ▶" : "See my results ⭐") + '</button>') + '</div></div></div>';
    A.view(h); window.ASQ_writing = true;
    A.on("[data-x]", "click", function () { if (confirm("Stop this practice? Your answers won't be saved.")) { Q = null; hub(); } });
    var tick = setInterval(function () {
      if (!Q || !document.getElementById("qclock")) { clearInterval(tick); return; }
      document.getElementById("qclock").textContent = clock();
      if (Q.limit && Date.now() - Q.t0 >= Q.limit * 1000 && !Q.done) { clearInterval(tick); A.toast("⏰ Time's up!"); finish(); }
    }, 1000);
    app.querySelectorAll(".ocopt").forEach(function (b) {
      b.onclick = function () {
        var k = +b.dataset.k;
        if (Q.mode === "test") { Q.ans[Q.i] = k; app.querySelectorAll(".ocopt").forEach(function (x) { x.classList.toggle("picked", x === b); }); A.pop(); return; }
        if (Q.ans[Q.i] !== undefined) return;
        Q.ans[Q.i] = k; var ok = k === q.a;
        app.querySelectorAll(".ocopt").forEach(function (x) { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (!ok) b.classList.add("wrong");
        A.beep(ok); if (ok) { A.addCoins(1); A.coinBurst(1, b); }
        var fb = document.getElementById("fb"); fb.className = "feedback show " + (ok ? "good" : "bad");
        fb.innerHTML = (ok ? "🎉 Correct! " : "Not quite — the answer is " + LET[q.a] + ". ") + '<div class="ocexp">💡 ' + esc(q.e) + '</div>';
        document.getElementById("next").style.display = "";
      };
    });
    A.on("#next", "click", function () { if (Q.i + 1 < Q.qs.length) { Q.i++; question(); } else finish(); });
    A.on("#prev", "click", function () { if (Q.i > 0) { Q.i--; question(); } });
  }
  function finish() {
    if (!Q || Q.done) return; Q.done = true;
    var score = 0, secs = Math.round((Date.now() - Q.t0) / 1000), n = Q.qs.length;
    Q.qs.forEach(function (q, i) {
      var ok = Q.ans[i] === q.a; if (ok) score++;
      if (q.id) { O().seen[q.id] = 1; if (ok) delete O().miss[q.id]; else O().miss[q.id] = (O().miss[q.id] || 0) + 1; }
    });
    var pct = score / n, coins = Q.mode === "test" ? score + (pct >= 0.8 ? 10 : 0) : 0;
    if (coins) A.addCoins(coins);
    O().hist.push({ d: A.today(), k: Q.kind, m: Q.mode, s: score, n: n, t: secs });
    A.markPlayed(); A.save();
    var expr = pct >= 0.8 ? "cheer" : pct >= 0.5 ? "wink" : "happy";
    var msg = pct >= 0.9 ? "Brain power to the max! 🧠⚡" : pct >= 0.7 ? "Super thinking, Amber! 🌟" : pct >= 0.5 ? "Good work — let's learn from the tricky ones! 💪" : "These are hard questions! Read the explanations and try again. 🌱";
    var h = '<div class="wrap">' + A.topbar(false) + '<div class="fbhero"><div class="fbpenny">' + A.penny(expr, 86) + '</div><div class="say big">' + msg + '</div></div>' +
      '<div class="card result"><div class="big-stars">' + CFG[Q.kind].icon + '</div><h2>' + score + ' / ' + n + '</h2><div class="score">' + CFG[Q.kind].name + (Q.mode === "test" ? " · full test" : " · quick practice") + ' · ' + Math.floor(secs / 60) + ' min ' + secs % 60 + ' s</div>' +
      (coins ? '<div class="earn"><span>🪙 +' + coins + ' coins</span></div>' : "") + '</div>' +
      '<div class="section-title">Check your answers</div><div class="review">' +
      Q.qs.map(function (q, i) {
        var a = Q.ans[i], ok = a === q.a;
        return '<details class="rv ' + (ok ? "ok" : "no") + '"><summary><span class="rvn">' + (ok ? "✅" : "❌") + ' ' + (i + 1) + '</span><span class="rvq">' + esc(q.q.split("\n").pop()).slice(0, 80) + '</span></summary>' +
          '<div class="rvb"><p>' + esc(q.q).replace(/\n/g, "<br>") + '</p><p><b>Your answer:</b> ' + (a === undefined ? "—" : LET[a] + ". " + esc(q.o[a])) + '<br><b>Correct answer:</b> ' + LET[q.a] + ". " + esc(q.o[q.a]) + '</p><p class="ocexp">💡 ' + esc(q.e) + '</p></div></details>';
      }).join("") + '</div>' +
      '<div class="stack" style="margin-top:14px"><button class="btn block" id="again">🔁 Try another set</button><button class="btn block alt" id="hub">🎓 OC Prep home</button></div></div>';
    var kind = Q.kind, mode = Q.mode;
    A.view(h); window.ASQ_writing = true;
    if (pct >= 0.7) { A.confetti(); A.fanfare(); }
    A.on("#again", "click", function () { start(kind, mode); });
    A.on("#hub", "click", hub);
  }

  // ---------- hub ----------
  function best(kind, mode) { var b = null; O().hist.forEach(function (x) { if (x.k === kind && x.m === mode && (!b || x.s / x.n > b.s / b.n)) b = x; }); return b; }
  function hub() {
    var hist = O().hist.slice(-6).reverse();
    function sec(kind, desc) {
      var c = CFG[kind], bq = best(kind, "quick"), bt = best(kind, "test");
      return '<div class="ocsec ' + kind + '"><div class="ocsh"><span class="ocic">' + c.icon + '</span><div><b>' + c.name + '</b><small>' + desc + '</small></div></div>' +
        '<div class="ocbtns"><button class="btn" data-start="' + kind + ':quick">⚡ Quick 10<small>with explanations</small></button>' +
        '<button class="btn alt" data-start="' + kind + ':test">⏱ Full test<small>' + c.testN + ' questions · ' + c.testMin + ' min</small></button></div>' +
        ((bq || bt) ? '<div class="ocbest">' + (bq ? "Best quick: " + bq.s + "/" + bq.n : "") + (bq && bt ? " · " : "") + (bt ? "Best test: " + bt.s + "/" + bt.n : "") + '</div>' : "") + '</div>';
    }
    var h = '<div class="wrap">' + A.topbar(true) + '<h2 class="pagetitle">🎓 OC Prep</h2>' +
      '<div class="pennyhero">' + A.penny("think", 80) + '<div class="say">Let\'s train your brain for the <b>Opportunity Class test</b>! Every question has an explanation, so tricky ones become easy ones. 🧠✨</div></div>' +
      sec("think", "Critical thinking & problem solving") +
      sec("maths", "Number, measurement & problem solving — no calculator!") +
      '<div class="ocsec write"><div class="ocsh"><span class="ocic">✍️</span><div><b>Writing</b><small>Selective-style prompts · 30 minutes · Penny gives feedback</small></div></div>' +
      '<div class="ocbtns"><button class="btn" id="ocw">✍️ Open writing prompts</button></div></div>' +
      (hist.length ? '<div class="section-title">Recent results</div><div class="panel"><table class="table">' + hist.map(function (x) { return '<tr><td>' + CFG[x.k].icon + ' ' + CFG[x.k].name + (x.m === "test" ? " (test)" : "") + '</td><td>' + x.s + '/' + x.n + ' · ' + x.d + '</td></tr>'; }).join("") + '</table></div>' : "") +
      '<p class="sub" style="margin-top:14px">The real OC test has three parts: Reading, Mathematical Reasoning and Thinking Skills, all multiple choice. Writing is part of the Selective High School test, so it\'s good practice for later too.</p></div>';
    A.view(h); window.ASQ_writing = true;
    A.wireHome();
    app.querySelectorAll("[data-start]").forEach(function (b) { b.onclick = function () { var p = b.dataset.start.split(":"); start(p[0], p[1]); }; });
    A.on("#ocw", "click", function () { A.ocWriting(); });
  }

  A.oc = hub;
})();
