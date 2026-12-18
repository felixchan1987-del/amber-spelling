/* Animal Groups — collective nouns practice. Each new group Amber gets right is added to her collection (and can go in My Room). */
(function () {
  "use strict";
  var A = window.ASQ;
  var app = document.getElementById("app");
  function S() { return A.store; }
  function C() { var st = S(); if (!st.cn) st.cn = { got: {}, miss: {}, best: 0 }; return st.cn; }
  function esc(s) { return A.esc(s); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // [group word, things (plural), emoji, sentence with ___ for the group word, fun fact]
  var CN = [
    ["pride", "lions", "🦁", "A ___ of lions rested in the shade of a tree.", "Lions are the only big cats that live together in family groups."],
    ["mob", "kangaroos", "🦘", "We saw a ___ of kangaroos hopping across the paddock.", "Aussie word! A group of kangaroos is called a mob."],
    ["herd", "elephants", "🐘", "A ___ of elephants splashed in the river.", "Elephant herds are led by the oldest female, called the matriarch."],
    ["flock", "sheep", "🐑", "The farmer's dog rounded up the ___ of sheep.", "Birds travel in flocks too!"],
    ["school", "fish", "🐟", "A ___ of fish swam past the coral.", "Fish swim in a school to stay safe from bigger fish."],
    ["pack", "wolves", "🐺", "The ___ of wolves howled at the moon.", "A wolf pack works together like a team when it hunts."],
    ["swarm", "bees", "🐝", "A ___ of bees buzzed around the hive.", "A swarm can have thousands of bees!"],
    ["colony", "ants", "🐜", "The ___ of ants marched towards the picnic.", "An ant colony can have millions of ants and one queen."],
    ["litter", "puppies", "🐶", "Our dog had a ___ of six puppies.", "Kittens come in litters too."],
    ["pod", "dolphins", "🐬", "A ___ of dolphins leapt out of the waves.", "Whales also travel in pods."],
    ["troop", "monkeys", "🐒", "A noisy ___ of monkeys swung through the trees.", "Monkeys in a troop groom each other to stay friends."],
    ["gaggle", "geese", "🪿", "A ___ of geese waddled across the grass.", "When geese are flying, the group is called a skein!"],
    ["parliament", "owls", "🦉", "A ___ of owls hooted in the night.", "It's called a parliament because owls look so wise!"],
    ["tower", "giraffes", "🦒", "A ___ of giraffes nibbled leaves from the tall trees.", "Giraffes are the tallest animals in the world."],
    ["dazzle", "zebras", "🦓", "A ___ of zebras galloped across the plain.", "Their stripes dazzle and confuse lions when they run together."],
    ["bloat", "hippos", "🦛", "A ___ of hippos wallowed in the mud.", "Hippos spend most of the day in water to keep cool."],
    ["crash", "rhinos", "🦏", "A ___ of rhinos charged through the grass.", "Rhinos can run as fast as 50 km per hour!"],
    ["band", "gorillas", "🦍", "A ___ of gorillas ate leaves in the jungle.", "A gorilla band is led by a big silverback."],
    ["flamboyance", "flamingos", "🦩", "A pink ___ of flamingos stood on one leg.", "Flamingos are pink because of the shrimp they eat."],
    ["bask", "crocodiles", "🐊", "A ___ of crocodiles lay in the sun on the riverbank.", "Crocodiles bask in the sun to warm up."],
    ["skulk", "foxes", "🦊", "A ___ of foxes crept through the bushes.", "Foxes skulk (sneak) around quietly at night."],
    ["sleuth", "bears", "🐻", "A ___ of bears searched for honey.", "Some people say a sloth of bears too."],
    ["colony", "penguins", "🐧", "A ___ of penguins huddled together in the cold.", "On land, a group of penguins can also be called a waddle!"],
    ["mischief", "mice", "🐭", "A ___ of mice nibbled the cheese.", "Mice get into all sorts of mischief!"],
    ["murder", "crows", "🐦‍⬛", "A ___ of crows cawed from the fence.", "A funny old name, but crows are very clever birds."],
    ["herd", "cows", "🐄", "A ___ of cows chewed grass in the field.", "Cows in a herd often have a best friend."],
    ["army", "frogs", "🐸", "The ___ of frogs croaked loudly by the pond.", "A big group of frogs is called an army!"],
    ["clutch", "eggs", "🥚", "The hen sat on her ___ of eggs.", "A clutch is all the eggs laid at one time."],
    ["bunch", "bananas", "🍌", "Mum bought a ___ of bananas.", "A single row of bananas on a bunch is called a hand!"],
    ["bunch", "grapes", "🍇", "I ate a whole ___ of grapes.", "Grapes grow in bunches on vines."],
    ["bouquet", "flowers", "💐", "Dad gave Mum a ___ of flowers.", "Bouquet comes from a French word for a little bunch."],
    ["fleet", "ships", "🚢", "A ___ of ships sailed into the harbour.", "Taxis and buses can be a fleet too."],
    ["deck", "cards", "🃏", "Shuffle the ___ of cards before we play.", "A deck has 52 cards (plus jokers)."],
    ["stack", "books", "📚", "There was a tall ___ of books on my desk.", "A pile of books works too."],
    ["galaxy", "stars", "⭐", "Our ___ of stars is called the Milky Way.", "There are billions of stars in a galaxy."],
    ["choir", "singers", "🎤", "The ___ of singers performed at assembly.", "A choir sings together in parts."],
    ["crew", "sailors", "⛵", "The ___ of sailors raised the sails.", "Planes and spaceships have crews too."],
    ["team", "players", "⚽", "The ___ of players ran onto the field.", "A soccer team has 11 players on the field."],
    ["band", "musicians", "🎸", "A ___ of musicians played at the fete.", "Gorillas live in bands too!"],
    ["forest", "trees", "🌳", "We walked through a ___ of tall trees.", "Forests are home to lots of animals."],
    ["range", "mountains", "🏔️", "A ___ of mountains stretched across the sky.", "The Great Dividing Range runs down eastern Australia."],
    ["bundle", "sticks", "🪵", "Grandpa carried a ___ of sticks for the fire.", "A bundle is things tied together."],
    ["bunch", "keys", "🔑", "Mum dropped her ___ of keys.", "Bananas, grapes and keys can all be in a bunch!"],
    ["string", "pearls", "📿", "Grandma wore a ___ of pearls.", "Pearls grow inside oysters."],
    ["crowd", "people", "👥", "A ___ of people cheered at the game.", "A big crowd can be very loud!"]
  ];
  CN.forEach(function (c, i) { c.id = "cn" + i; });
  var WORDS = []; CN.forEach(function (c) { if (WORDS.indexOf(c[0]) < 0) WORDS.push(c[0]); });
  function aOf(c) { return (/^[aeiou]/.test(c[0]) ? "an " : "a ") + c[0] + " of " + c[1]; }
  function grp(c, cls) { return '<span class="grp ' + (cls || "") + '"><i>' + c[2] + '</i><i>' + c[2] + '</i><i>' + c[2] + '</i></span>'; }
  function wrongGroups(c, n) { return shuffle(WORDS.filter(function (w) { return w !== c[0] && !CN.some(function (x) { return x[0] === w && x[1] === c[1]; }); })).slice(0, n); }
  function wrongThings(c, n) { return shuffle(CN.filter(function (x) { return x[1] !== c[1] && x[0] !== c[0]; })).slice(0, n); }

  // ---------- session ----------
  var G = null;
  function pickItems(n) {
    var got = C().got, miss = C().miss;
    var missed = shuffle(CN.filter(function (c) { return miss[c.id]; }));
    var fresh = shuffle(CN.filter(function (c) { return !got[c.id] && !miss[c.id]; }));
    var known = shuffle(CN.filter(function (c) { return got[c.id] && !miss[c.id]; }));
    var out = [], seen = {};
    missed.slice(0, 3).concat(fresh.slice(0, n), known).forEach(function (c) { if (out.length < n && !seen[c[1]]) { seen[c[1]] = 1; out.push(c); } });
    return out;
  }
  function start() {
    var items = pickItems(8), qs = [];
    items.forEach(function (c, i) { qs.push({ t: ["group", "thing", "sentence"][i % 3], c: c }); });
    qs = shuffle(qs);
    function set4(avoid) { var out = [], w = {}; shuffle(CN).forEach(function (c) { if (out.length < 4 && !w[c[0]] && avoid.indexOf(c) < 0) { w[c[0]] = 1; out.push(c); } }); return out; }
    var m1 = set4([]), m2 = set4(m1);
    qs.splice(4, 0, { t: "match", set: m1 }); qs.push({ t: "match", set: m2 });
    G = { qs: qs, i: 0, right: 0, won: [] };
    question();
  }
  function header() {
    return '<div class="wrap"><div class="top"><button class="iconbtn" data-back aria-label="Back">←</button><div class="progress"><i style="width:' + (G.i / G.qs.length * 100) + '%"></i></div><div class="count">' + (G.i + 1) + '/' + G.qs.length + '</div></div>';
  }
  function question() {
    var q = G.qs[G.i];
    if (q.t === "match") return matchRound(q);
    var c = q.c, opts, prompt, show;
    if (q.t === "group") {
      prompt = "What do we call a group of " + c[1] + "?";
      show = '<div class="cnshow">' + grp(c, "big") + '</div><div class="cnphrase">a <span class="blank">&nbsp;?&nbsp;</span> of ' + esc(c[1]) + '</div>';
      opts = shuffle([c[0]].concat(wrongGroups(c, 3))).map(function (w) { return { v: w, h: esc(w) }; });
    } else if (q.t === "thing") {
      prompt = "Which animals or things come in this group?";
      show = '<div class="cnphrase big">' + (/^[aeiou]/.test(c[0]) ? "an " : "a ") + '<b>' + esc(c[0]) + '</b> of <span class="blank">&nbsp;?&nbsp;</span></div>';
      opts = shuffle([c].concat(wrongThings(c, 3))).map(function (x) { return { v: x[1], h: '<span class="oe">' + x[2] + '</span>' + esc(x[1]) }; });
    } else {
      prompt = "Choose the word that fills the gap.";
      show = '<div class="cnshow">' + grp(c) + '</div><div class="sentence">' + esc(c[3]).replace("___", '<span class="blank" id="blank">&nbsp;</span>') + '</div>';
      opts = shuffle([c[0]].concat(wrongGroups(c, 3))).map(function (w) { return { v: w, h: esc(w) }; });
    }
    var ans = q.t === "thing" ? c[1] : c[0];
    var h = header() + '<div class="card cncard"><span class="kind choose">🦁 Animal Groups</span><p class="prompt">' + prompt + '</p>' + show +
      '<button class="speak" data-say>🔊 Hear it</button><div class="opts cnopts">' + opts.map(function (o) { return '<button class="opt" data-v="' + esc(o.v) + '">' + o.h + '</button>'; }).join("") + '</div>' +
      '<div class="feedback" id="fb"></div><div class="next-row" id="nx"><button class="btn block" id="next">' + (G.i + 1 < G.qs.length ? "Next ➜" : "See my animals 🦁") + '</button></div></div></div>';
    A.view(h);
    A.on("[data-back]", "click", function () { if (G.i === 0 || confirm("Stop playing? You keep the animals you've won.")) collection(); });
    A.on("[data-say]", "click", function () { A.say(q.t === "sentence" ? c[3].replace("___", c[0]) : aOf(c)); });
    A.on("#next", "click", next);
    app.querySelectorAll(".opt").forEach(function (b) {
      b.onclick = function () {
        var ok = b.dataset.v === ans;
        app.querySelectorAll(".opt").forEach(function (x) { x.disabled = true; if (x.dataset.v === ans) x.classList.add("right"); });
        if (!ok) b.classList.add("wrong");
        var bl = document.getElementById("blank"); if (bl) bl.textContent = c[0];
        app.querySelectorAll(".cnphrase .blank").forEach(function (x) { x.textContent = q.t === "thing" ? c[1] : c[0]; });
        result(c, ok, b);
      };
    });
  }
  function result(c, ok, anchor) {
    A.beep(ok);
    var fb = document.getElementById("fb"), isNew = ok && !C().got[c.id];
    if (ok) { G.right++; A.addCoins(1); A.coinBurst(1, anchor); delete C().miss[c.id]; }
    else C().miss[c.id] = (C().miss[c.id] || 0) + 1;
    if (isNew) { C().got[c.id] = A.today(); G.won.push(c); }
    A.save();
    fb.className = "feedback show " + (ok ? "good" : "bad");
    fb.innerHTML = (ok ? "🎉 Yes! " : "Not quite! It's ") + "<b>" + esc(aOf(c)) + "</b>." + '<div class="ocexp">💡 ' + esc(c[4]) + '</div>';
    document.getElementById("nx").classList.add("show");
    A.say(aOf(c));
    if (isNew) reward(c);
  }
  function reward(c) {
    var m = document.createElement("div"); m.className = "modal cnreward";
    m.innerHTML = '<div class="mbox"><div class="rays"></div>' + grp(c, "huge") + '<h3>You won ' + esc(aOf(c)) + '!</h3><p>They\'ve joined your Animal Park. You can put them in My Room too!</p><div class="mrow"><button class="btn" id="rok">Yay! 🎉</button></div></div>';
    document.body.appendChild(m); A.fanfare(); A.confetti();
    document.getElementById("rok").onclick = function () { m.remove(); };
  }
  function matchRound(q) {
    var left = shuffle(q.set), right = shuffle(q.set), sel = null, done = 0, mistakes = 0;
    var h = header() + '<div class="card cncard"><span class="kind fill">🔗 Match them up!</span><p class="prompt">Tap a group word, then tap the animals or things that match.</p>' +
      '<div class="match"><div class="mcol">' + left.map(function (c) { return '<button class="mt ml" data-id="' + c.id + '">' + (/^[aeiou]/.test(c[0]) ? "an " : "a ") + esc(c[0]) + ' of…</button>'; }).join("") + '</div>' +
      '<div class="mcol">' + right.map(function (c) { return '<button class="mt mr" data-id="' + c.id + '"><span class="oe">' + c[2] + '</span>' + esc(c[1]) + '</button>'; }).join("") + '</div></div>' +
      '<div class="feedback" id="fb"></div><div class="next-row" id="nx"><button class="btn block" id="next">' + (G.i + 1 < G.qs.length ? "Next ➜" : "See my animals 🦁") + '</button></div></div></div>';
    A.view(h);
    A.on("[data-back]", "click", function () { if (confirm("Stop playing? You keep the animals you've won.")) collection(); });
    A.on("#next", "click", next);
    app.querySelectorAll(".ml").forEach(function (b) { b.onclick = function () { if (b.disabled) return; app.querySelectorAll(".ml").forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); sel = b.dataset.id; A.pop(); }; });
    app.querySelectorAll(".mr").forEach(function (b) {
      b.onclick = function () {
        if (!sel || b.disabled) return;
        var lb = app.querySelector('.ml[data-id="' + sel + '"]');
        if (b.dataset.id === sel) {
          [lb, b].forEach(function (x) { x.classList.remove("sel"); x.classList.add("right"); x.disabled = true; });
          var c = CN.filter(function (x) { return x.id === sel; })[0]; A.say(aOf(c)); A.beep(true); done++; sel = null;
          if (done === 4) {
            var ok = mistakes === 0, fb = document.getElementById("fb");
            if (ok) { G.right++; A.addCoins(2); A.coinBurst(2, b); }
            fb.className = "feedback show " + (ok ? "good" : "bad");
            fb.innerHTML = ok ? "🎉 Perfect matching! +2 coins" : "All matched! Try for zero mistakes next time. 💪";
            q.set.forEach(function (c) { if (ok && !C().got[c.id]) { C().got[c.id] = A.today(); G.won.push(c); } });
            A.save(); document.getElementById("nx").classList.add("show");
          }
        } else { mistakes++; b.classList.add("wrong"); A.beep(false); setTimeout(function () { b.classList.remove("wrong"); }, 500); }
      };
    });
  }
  function next() { G.i++; if (G.i < G.qs.length) question(); else finish(); }
  function finish() {
    var n = G.qs.length, coins = G.right >= 9 ? 5 : 0;
    if (coins) A.addCoins(coins);
    C().best = Math.max(C().best || 0, G.right); A.markPlayed(); A.save();
    var h = '<div class="wrap">' + A.topbar(true) + '<div class="card result"><div class="big-stars">🦁</div><h2>' + G.right + ' / ' + n + '</h2><div class="score">Animal Groups</div>' +
      (coins ? '<div class="earn"><span>🪙 +5 bonus coins!</span></div>' : "") +
      (G.won.length ? '<div class="section-title">New in your Animal Park</div><div class="wonrow">' + G.won.map(function (c) { return '<div class="won">' + grp(c) + '<small>' + esc(aOf(c)) + '</small></div>'; }).join("") + '</div>' : '<p class="sub">Keep going to win more animals!</p>') +
      '<div class="stack"><button class="btn block" id="again">🔁 Play again</button><button class="btn block alt" id="park">🏞️ My Animal Park</button></div></div></div>';
    A.view(h); A.wireHome();
    if (G.right >= 7) { A.confetti(); A.fanfare(); }
    A.on("#again", "click", start); A.on("#park", "click", collection);
  }

  // ---------- collection ----------
  function collection() {
    var got = C().got, n = CN.filter(function (c) { return got[c.id]; }).length;
    var h = '<div class="wrap">' + A.topbar(true) + '<h2 class="pagetitle">🏞️ My Animal Park</h2>' +
      '<div class="pennyhero">' + A.penny(n ? "cheer" : "wink", 76) + '<div class="say">' + (n ? "You've collected <b>" + n + " of " + CN.length + "</b> groups! Get a group right to win it. 🦁" : "Learn the names of animal groups to fill your park! Get one right and the animals are yours. 🦁") + '</div></div>' +
      '<button class="btn block big" id="play">▶ Play Animal Groups</button><div class="bar" style="margin:14px 0 4px"><i style="width:' + (n / CN.length * 100) + '%"></i></div>' +
      '<div class="park">' + CN.map(function (c) {
        var g = got[c.id];
        return '<div class="pk' + (g ? " got" : "") + '">' + (g ? grp(c) : '<span class="q">?</span>') + '<small>' + (g ? esc(aOf(c)) : "a ??? of " + esc(c[1])) + '</small></div>';
      }).join("") + '</div><p class="sub" style="margin-top:12px">Tip: groups you win appear under My Things in My Room.</p></div>';
    A.view(h); A.wireHome();
    A.on("#play", "click", start);
  }

  A.collective = collection;
  A.CN = CN; A.cnGroup = grp;
})();
