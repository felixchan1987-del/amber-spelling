/* Original illustrations: Penny the Pencil mascot and a picture for every writing topic */
(function () {
  "use strict";
  var A = window.ASQ;
  var uid = 0;

  // ---------- Penny the Pencil ----------
  // expr: happy | wow | think | wink | cheer
  function penny(expr, size) {
    expr = expr || "happy"; size = size || 90; var id = "pp" + (++uid);
    var eyes, mouth, arms;
    if (expr === "wink") eyes = '<ellipse cx="44" cy="70" rx="5" ry="6.5" fill="#2b2340"/><circle cx="46" cy="67.5" r="1.8" fill="#fff"/><path d="M60 70 Q66 65 72 70" stroke="#2b2340" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    else if (expr === "think") eyes = '<ellipse cx="45" cy="67" rx="5" ry="6.5" fill="#2b2340"/><ellipse cx="67" cy="67" rx="5" ry="6.5" fill="#2b2340"/><circle cx="47" cy="64" r="1.8" fill="#fff"/><circle cx="69" cy="64" r="1.8" fill="#fff"/>';
    else if (expr === "wow") eyes = '<ellipse cx="44" cy="69" rx="7" ry="8.5" fill="#fff" stroke="#2b2340" stroke-width="2"/><ellipse cx="68" cy="69" rx="7" ry="8.5" fill="#fff" stroke="#2b2340" stroke-width="2"/><circle cx="44" cy="70" r="4" fill="#2b2340"/><circle cx="68" cy="70" r="4" fill="#2b2340"/>';
    else eyes = '<path d="M38 70 Q44 63 50 70" stroke="#2b2340" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M62 70 Q68 63 74 70" stroke="#2b2340" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    if (expr === "wow") mouth = '<ellipse cx="56" cy="88" rx="6" ry="7" fill="#c2456b"/>';
    else if (expr === "think") mouth = '<path d="M50 88 Q56 85 62 89" stroke="#c2456b" stroke-width="3" fill="none" stroke-linecap="round"/>';
    else mouth = '<path d="M46 84 Q56 96 66 84 Z" fill="#c2456b"/><path d="M50 89 Q56 93 62 89" fill="#ff8fa8"/>';
    if (expr === "cheer" || expr === "wow") arms = '<path d="M24 86 Q10 70 8 52" stroke="#f2b632" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="8" cy="50" r="5" fill="#ffd9b8"/><path d="M88 86 Q102 70 104 52" stroke="#f2b632" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="104" cy="50" r="5" fill="#ffd9b8"/>';
    else if (expr === "think") arms = '<path d="M24 92 Q12 100 14 112" stroke="#f2b632" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="14" cy="114" r="5" fill="#ffd9b8"/><path d="M88 96 Q96 90 74 92" stroke="#f2b632" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="70" cy="93" r="5" fill="#ffd9b8"/>';
    else arms = '<path d="M24 92 Q12 100 14 112" stroke="#f2b632" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="14" cy="114" r="5" fill="#ffd9b8"/><path d="M88 90 Q104 80 102 64" stroke="#f2b632" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="102" cy="61" r="5" fill="#ffd9b8"/>';
    return '<svg class="penny ' + expr + '" viewBox="0 0 112 190" width="' + size + '" height="' + Math.round(size * 190 / 112) + '" aria-label="Penny the Pencil">' +
      '<defs><linearGradient id="' + id + 'b" x1="0" x2="1"><stop offset="0" stop-color="#ffd84d"/><stop offset=".5" stop-color="#ffc21a"/><stop offset="1" stop-color="#f5a800"/></linearGradient></defs>' +
      '<ellipse cx="56" cy="184" rx="30" ry="5" fill="rgba(0,0,0,.12)"/>' +
      '<rect x="28" y="6" width="56" height="22" rx="10" fill="#ff8fb3"/>' +
      '<rect x="26" y="24" width="60" height="14" fill="#c9ced6"/><rect x="26" y="28" width="60" height="3" fill="#aab1bd"/><rect x="26" y="33" width="60" height="3" fill="#aab1bd"/>' +
      '<rect x="26" y="38" width="60" height="96" fill="url(#' + id + 'b)"/><rect x="44" y="38" width="4" height="96" fill="rgba(255,255,255,.35)"/><rect x="66" y="38" width="4" height="96" fill="rgba(0,0,0,.06)"/>' +
      '<path d="M26 134 L86 134 L56 176 Z" fill="#f3d2a2"/><path d="M47 163 L65 163 L56 176 Z" fill="#3d3548"/>' +
      eyes + '<circle cx="36" cy="80" r="5" fill="#ff9fb8" opacity=".7"/><circle cx="76" cy="80" r="5" fill="#ff9fb8" opacity=".7"/>' + mouth + arms +
      (expr === "think" ? '<circle cx="96" cy="28" r="4" fill="#fff" stroke="#c9bfe6" stroke-width="2"/><circle cx="104" cy="14" r="6" fill="#fff" stroke="#c9bfe6" stroke-width="2"/>' : "") +
      (expr === "cheer" || expr === "wow" ? '<text x="0" y="30" font-size="16">✨</text><text x="92" y="40" font-size="14">⭐</text>' : "") +
      '</svg>';
  }

  // ---------- topic scenes (emoji + shapes, all original compositions) ----------
  // each: [sky top, sky bottom, ground colour, ground style, items [emoji, x, y, size, animation]]
  var SCENES = [
    ["#ffe1b8", "#fff6e6", "#c98d5a", "step", [["🏠", 230, 112, 70], ["🚪", 150, 128, 46], ["🗝️", 92, 120, 52, "glow"], ["✨", 64, 92, 22, "twinkle"], ["✨", 124, 86, 16, "twinkle2"], ["🏷️", 118, 140, 22, "swing"], ["🌤️", 40, 40, 36, "drift"]]],
    ["#d6efff", "#f3fbff", "#e9c891", "floor", [["🏫", 250, 92, 64], ["🐹", 150, 128, 54, "bounce"], ["🥕", 196, 142, 26], ["🧒", 70, 118, 54], ["❤️", 120, 82, 20, "float"], ["📝", 34, 146, 28]]],
    ["#e9ddff", "#fbf7ff", "#d9c2a3", "floor", [["🛏️", 72, 120, 64], ["🚪", 200, 142, 30, "wiggle"], ["👀", 202, 120, 16, "blink"], ["❓", 232, 100, 26, "float"], ["🌙", 280, 34, 30, "twinkle"], ["🧸", 270, 138, 32]]],
    ["#ffe9c7", "#fffaf1", "#c9e4a5", "grass", [["📚", 70, 120, 54, "wiggle"], ["😩", 128, 92, 30], ["⚽", 230, 132, 36, "bounce"], ["🛝", 186, 112, 50], ["🎨", 274, 134, 30], ["❌", 98, 66, 22, "float"]]],
    ["#ffd6ec", "#fff0f8", "#a9dcff", "street", [["🏘️", 160, 102, 60], ["🍬", 40, 40, 22, "fall"], ["🍭", 90, 20, 24, "fall2"], ["🍬", 150, 30, 20, "fall3"], ["🍭", 220, 14, 22, "fall"], ["🍬", 280, 40, 22, "fall2"], ["☂️", 250, 120, 40, "wiggle"], ["😲", 86, 136, 32]]],
    ["#2e2a6b", "#5a4fb0", "#7b67c8", "floor", [["🛏️", 90, 124, 64], ["⏰", 210, 128, 36, "wiggle"], ["🌙", 260, 40, 34, "twinkle"], ["⭐", 60, 36, 18, "twinkle2"], ["⭐", 160, 26, 14, "twinkle"], ["😴", 86, 92, 26, "float"], ["🦉", 290, 112, 30]]],
    ["#bfe9ff", "#e9f8ff", "#ffe3a3", "beach", [["🌊", 40, 132, 40, "bounce"], ["🍾", 150, 140, 44, "wiggle"], ["📜", 186, 118, 26, "float"], ["🏝️", 266, 110, 56], ["☀️", 46, 40, 36, "spin"], ["🐚", 230, 150, 22], ["🦀", 100, 152, 24, "walk"]]],
    ["#d4f2ff", "#f2fbff", "#9fd98c", "hills", [["🏙️", 70, 96, 64], ["🆚", 160, 88, 28, "bounce"], ["🌳", 230, 104, 44], ["🐄", 280, 132, 34, "walk"], ["🌻", 200, 146, 26], ["🚕", 50, 146, 26, "walk"]]],
    ["#ffe0cc", "#fff5ee", "#e6c3a0", "floor", [["🧸", 80, 124, 52, "bounce"], ["🤖", 150, 128, 44, "wiggle"], ["🦖", 220, 126, 46, "bounce2"], ["🪀", 274, 138, 28, "spin"], ["🌙", 280, 36, 28], ["✨", 120, 84, 20, "twinkle"]]],
    ["#fff1cf", "#fffbef", "#f2d4a8", "table", [["🍝", 110, 118, 40], ["📱", 210, 112, 34, "wiggle"], ["🚫", 210, 112, 52, "pulse"], ["👨‍👩‍👧", 160, 70, 40], ["💬", 90, 70, 26, "float"], ["🍎", 270, 126, 26]]],
    ["#c7ecff", "#eefaff", "#f7d79a", "grass", [["🎡", 70, 96, 70, "spin-slow"], ["🎪", 180, 106, 54], ["🎈", 270, 60, 30, "float"], ["🍿", 250, 140, 28], ["😟", 130, 140, 30, "wiggle"], ["🎠", 290, 126, 32]]],
    ["#a8e4ff", "#e6f7ff", "#ffe39b", "beach", [["🏖️", 90, 112, 64], ["☀️", 270, 40, 40, "spin"], ["🏄‍♀️", 200, 124, 40, "bounce"], ["🍦", 270, 138, 28], ["🗓️", 150, 74, 30, "wiggle"], ["😎", 40, 140, 28]]]
  ];
  function ground(kind, col) {
    if (kind === "grass" || kind === "hills") return '<path d="M0 150 Q80 ' + (kind === "hills" ? 118 : 140) + ' 160 150 T320 146 V180 H0 Z" fill="' + col + '"/><path d="M0 160 Q90 152 170 162 T320 158 V180 H0 Z" fill="rgba(0,0,0,.06)"/>';
    if (kind === "beach") return '<path d="M0 140 Q80 132 160 142 T320 138 V180 H0 Z" fill="#7fd0f5"/><path d="M0 152 Q90 146 170 154 T320 150 V180 H0 Z" fill="' + col + '"/>';
    if (kind === "street") return '<rect y="148" width="320" height="32" fill="#9aa3b5"/><path d="M0 164 H320" stroke="#fff" stroke-width="3" stroke-dasharray="18 14"/>';
    if (kind === "table") return '<rect y="132" width="320" height="48" fill="' + col + '"/><rect y="132" width="320" height="6" fill="rgba(0,0,0,.08)"/>';
    if (kind === "step") return '<rect y="150" width="320" height="30" fill="' + col + '"/><rect x="110" y="142" width="90" height="10" rx="2" fill="#a4704a"/>';
    return '<rect y="146" width="320" height="34" fill="' + col + '"/><path d="M0 146 H320" stroke="rgba(0,0,0,.08)" stroke-width="4"/>';
  }
  function scene(i, cls) {
    var s = SCENES[i % SCENES.length], id = "sc" + (++uid);
    var o = '<svg class="scene ' + (cls || "") + '" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + s[0] + '"/><stop offset="1" stop-color="' + s[1] + '"/></linearGradient></defs>' +
      '<rect width="320" height="180" fill="url(#' + id + ')"/>' +
      '<circle cx="300" cy="10" r="40" fill="rgba(255,255,255,.35)"/><circle cx="20" cy="170" r="30" fill="rgba(255,255,255,.25)"/>' + ground(s[3], s[2]);
    s[4].forEach(function (it, k) {
      o += '<text class="si ' + (it[4] || "") + '" x="' + it[1] + '" y="' + it[2] + '" font-size="' + it[3] + '" text-anchor="middle" dominant-baseline="middle" style="animation-delay:' + (k * 0.27).toFixed(2) + 's">' + it[0] + '</text>';
    });
    return o + '</svg>';
  }

  // ---------- writer levels ----------
  var LEVELS = [
    [0, "🌱", "Word Sprout"], [0.35, "🐛", "Story Caterpillar"], [0.5, "🦋", "Sentence Butterfly"],
    [0.65, "🦉", "Wise Word Owl"], [0.8, "🧙‍♀️", "Word Wizard"], [0.9, "🏆", "Writing Superstar"]
  ];
  function level(pct) { var l = LEVELS[0]; LEVELS.forEach(function (x) { if (pct >= x[0]) l = x; }); return l; }

  // ---------- idea spinner ----------
  var SPIN = {
    narrative: [
      ["a brave kitten", "a shy dragon", "a robot who can't stop sneezing", "my best friend", "a grumpy pirate", "a tiny wizard", "a talking koala"],
      ["in a cloud castle", "under the sea", "at school after dark", "in the outback", "inside a giant cake", "on the moon", "in a secret garden"],
      ["loses something special", "gets stuck", "finds a strange map", "has to save a friend", "meets a scary noise", "shrinks to the size of an ant", "has one day to fix a mistake"]
    ],
    persuasive: [
      ["Imagine a world where…", "Wouldn't it be wonderful if…?", "Everyone knows that…", "Did you know…?", "Think about how you would feel if…", "The most important reason is…", "Without a doubt…"]
    ]
  };

  A.penny = penny; A.scene = scene; A.level = level; A.SPIN = SPIN;
})();
