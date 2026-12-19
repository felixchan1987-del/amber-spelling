/* Shop, My Room and My Doll — spend spelling coins on decorations and outfits */
(function () {
  "use strict";
  var A = window.ASQ;
  var app = document.getElementById("app");
  function S() { return A.store; }

  // ---------- catalogue ----------
  function svgBg(ch, bg, size) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '"><text x="50%" y="55%" font-size="' + (size * 0.36) + '" text-anchor="middle" dominant-baseline="middle" opacity=".55">' + ch + '</text></svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '"), ' + bg;
  }
  var WALLS = [
    { id: "w-cream", name: "Cream", price: 0, css: "#fff3df" },
    { id: "w-pink", name: "Bubblegum", price: 40, css: "#ffd9e8" },
    { id: "w-lav", name: "Lavender", price: 40, css: "#e6dcff" },
    { id: "w-mint", name: "Mint", price: 40, css: "#d6f5e8" },
    { id: "w-sky", name: "Sky", price: 40, css: "linear-gradient(180deg,#bfe3ff,#e8f5ff)" },
    { id: "w-stripes", name: "Candy stripes", price: 60, css: "repeating-linear-gradient(90deg,#ffe3ee 0 22px,#fff6fa 22px 44px)" },
    { id: "w-hearts", name: "Hearts", price: 70, css: svgBg("💗", "#ffeef5", 60) },
    { id: "w-stars", name: "Starry night", price: 80, css: svgBg("⭐", "linear-gradient(180deg,#1d2259,#3c3a8f)", 70) },
    { id: "w-rainbow", name: "Rainbow", price: 90, css: "linear-gradient(180deg,#ffd6d6,#ffe9c7,#fff8c4,#d9f7d6,#d4ecff,#e6dcff)" }
  ];
  var FLOORS = [
    { id: "f-wood", name: "Wood", price: 0, css: "repeating-linear-gradient(90deg,#d9a774 0 46px,#cf9b67 46px 92px)" },
    { id: "f-carpet", name: "Pink carpet", price: 40, css: "#f7b6cf" },
    { id: "f-grass", name: "Grass", price: 50, css: "linear-gradient(180deg,#8fd88a,#6cc46a)" },
    { id: "f-check", name: "Checkers", price: 50, css: "repeating-conic-gradient(#fff 0 25%,#c9b8ff 0 50%) 0 0/40px 40px" },
    { id: "f-cloud", name: "Clouds", price: 60, css: svgBg("☁️", "#e8f4ff", 54) }
  ];
  var DECOR = [
    ["🛏️", "Bed", 60], ["🛋️", "Sofa", 70], ["🪑", "Chair", 30], ["🪴", "Pot plant", 25], ["🌵", "Cactus", 20],
    ["🖼️", "Painting", 35], ["🪞", "Mirror", 40], ["🕰️", "Clock", 35], ["💡", "Lamp", 30], ["🪟", "Window", 50],
    ["📚", "Books", 25], ["🧸", "Teddy bear", 40], ["🎹", "Piano", 100], ["🎸", "Guitar", 60], ["🪁", "Kite", 25],
    ["🏮", "Lantern", 30], ["🎀", "Big bow", 15], ["🌈", "Rainbow", 50], ["🎠", "Carousel", 120], ["🪩", "Disco ball", 90],
    ["🏆", "Trophy", 80], ["🧁", "Cupcake", 20], ["🍰", "Cake", 35], ["🌙", "Moon light", 35], ["🎈", "Balloons", 20],
    ["🐠", "Fish", 45], ["🐈", "Cat", 60], ["🐕", "Dog", 60], ["🐇", "Bunny", 50], ["🦄", "Unicorn", 90]
  ].map(function (d, i) { return { id: "d" + i, e: d[0], name: d[1], price: d[2] }; });
  var POOL_SVG = '<svg class="pool-svg" viewBox="0 0 160 96" aria-label="Swimming pool">' +
    '<rect x="2" y="8" width="156" height="84" rx="22" fill="#eef5fb" stroke="#c7d6e4" stroke-width="3"/>' +
    '<path d="M2 30 H158 M2 52 H158 M2 74 H158 M40 8 V92 M80 8 V92 M120 8 V92" stroke="#d7e3ee" stroke-width="2"/>' +
    '<rect x="14" y="20" width="132" height="62" rx="16" fill="#38b6f0"/><rect x="14" y="20" width="132" height="62" rx="16" fill="url(#poolg)"/>' +
    '<defs><linearGradient id="poolg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fe0ff" stop-opacity=".9"/><stop offset="1" stop-color="#1e88d6" stop-opacity=".6"/></linearGradient></defs>' +
    '<path class="ripple" d="M30 40 q8 -5 16 0 t16 0 M84 58 q8 -5 16 0 t16 0 M40 66 q8 -5 16 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>' +
    '<path d="M126 4 V34 M140 4 V34" stroke="#9aa6b2" stroke-width="4" stroke-linecap="round"/><path d="M126 14 H140 M126 24 H140" stroke="#9aa6b2" stroke-width="3"/>' +
    '<text x="28" y="31" font-size="12">✨</text></svg>';
  DECOR.push({ id: "d-pool", e: POOL_SVG, name: "Swimming pool", price: 120 });
  DECOR.push({ id: "d-float", e: "🛟", name: "Pool ring", price: 25 });
  DECOR.push({ id: "d-dolphin", e: "🐬", name: "Dolphin", price: 60 });
  DECOR.push({ id: "d-shell", e: "🐚", name: "Seashell", price: 15 });

  var HAIR = [
    { id: "hc-brown", name: "Brown", price: 0, c: "#6b4226" }, { id: "hc-black", name: "Black", price: 0, c: "#2a2220" },
    { id: "hc-blonde", name: "Blonde", price: 30, c: "#f2c45a" }, { id: "hc-red", name: "Red", price: 30, c: "#c8572f" },
    { id: "hc-pink", name: "Pink", price: 60, c: "#ff8fbf" }, { id: "hc-purple", name: "Purple", price: 60, c: "#9a6bff" },
    { id: "hc-blue", name: "Blue", price: 60, c: "#4aa8ff" }
  ];
  var STYLES = [
    { id: "hs-long", name: "Long", price: 0 }, { id: "hs-pigtails", name: "Pigtails", price: 40 },
    { id: "hs-bun", name: "Top bun", price: 40 }, { id: "hs-bob", name: "Bob", price: 40 }
  ];
  var DRESSES = [
    { id: "dr-blue", name: "Blue dress", price: 0, fill: "#5aa7ff" }, { id: "dr-pink", name: "Pink dress", price: 30, fill: "#ff8fbf" },
    { id: "dr-yellow", name: "Sunny dress", price: 30, fill: "#ffd04d" }, { id: "dr-mint", name: "Mint dress", price: 30, fill: "#5fd3a5" },
    { id: "dr-dots", name: "Polka dots", price: 50, fill: "url(#pDots)" }, { id: "dr-stars", name: "Starry dress", price: 80, fill: "url(#pStars)" },
    { id: "dr-rainbow", name: "Rainbow dress", price: 80, fill: "url(#gRainbow)" }, { id: "dr-gown", name: "Princess gown", price: 120, fill: "url(#gGown)", long: true }
  ];
  var SHOES = [
    { id: "sh-brown", name: "Brown shoes", price: 0, c: "#7a4a2a" }, { id: "sh-red", name: "Red shoes", price: 20, c: "#e5484d" },
    { id: "sh-boots", name: "Rain boots", price: 40, c: "#ffcc00", boots: true }, { id: "sh-gold", name: "Sparkly shoes", price: 50, c: "#e8b400", sparkle: true }
  ];
  function acc(slot, list) { return list.map(function (d, i) { return { id: slot + i, e: d[0], name: d[1], price: d[2], slot: slot }; }); }
  var HEAD = acc("head", [["🎀", "Bow", 25], ["🌸", "Flower", 25], ["🌟", "Star clip", 30], ["🧢", "Cap", 35], ["🎩", "Top hat", 50], ["👑", "Crown", 80]]);
  var FACE = acc("face", [["👓", "Glasses", 30], ["🕶️", "Sunglasses", 40]]);
  var HAND = acc("hand", [["🍦", "Ice cream", 20], ["🎈", "Balloon", 25], ["🌻", "Sunflower", 25], ["🌂", "Umbrella", 35], ["💐", "Bouquet", 35], ["🧸", "Teddy", 40], ["🪄", "Magic wand", 60]]);
  var PET = acc("pet", [["🐢", "Turtle", 35], ["🐰", "Bunny", 45], ["🐶", "Puppy", 50], ["🐱", "Kitten", 50], ["🦜", "Parrot", 55], ["🦄", "Unicorn", 90]]);

  var FRIENDS = [
    { id: "fr-girl", name: "New doll friend", price: 100, kind: "girl", base: { hair: "hc-black", style: "hs-pigtails", dress: "dr-yellow", shoes: "sh-red" } },
    { id: "fr-mermaid", name: "Mermaid", price: 180, kind: "mermaid", base: { hair: "hc-purple", style: "hs-long", dress: "dr-mint", head: "head2" } },
    { id: "fr-fairy", name: "Fairy", price: 180, kind: "fairy", base: { hair: "hc-blonde", style: "hs-bun", dress: "dr-pink", shoes: "sh-gold", hand: "hand6" } }
  ];
  var MAX_DOLLS = 20;
  var ALL = {};
  [WALLS, FLOORS, DECOR, HAIR, STYLES, DRESSES, SHOES, HEAD, FACE, HAND, PET, FRIENDS].forEach(function (l) { l.forEach(function (x) { ALL[x.id] = x; }); });
  function owns(id) { return ALL[id] && !ALL[id].kind && (ALL[id].price === 0 || !!S().owned[id]); }
  function blankDoll() { return { kind: "girl", hair: "hc-brown", style: "hs-long", dress: "dr-blue", shoes: "sh-brown", head: null, face: null, hand: null, pet: null }; }
  function dolls() {
    var st = S();
    if (!st.dolls || !st.dolls.length) { st.dolls = [Object.assign(blankDoll(), st.doll || {}, { kind: "girl", name: "Amber's doll" })]; st.dollIdx = 0; }
    if (!st.dolls[st.dollIdx]) st.dollIdx = 0;
    st.room.items.forEach(function (it) { if (it.id === "doll") it.id = "doll:0"; });
    return st.dolls;
  }
  function cur() { return dolls()[S().dollIdx]; }
  function isDollItem(id) { return String(id).indexOf("doll:") === 0; }
  function dollOf(id) { return dolls()[+String(id).slice(5)]; }

  // ---------- doll drawing (original design) ----------
  function dollSVG(d, size) {
    var hair = ALL[d.hair] || HAIR[0], style = d.style || "hs-long", dress = ALL[d.dress] || DRESSES[0], shoes = ALL[d.shoes] || SHOES[0];
    var hc = hair.c, skin = "#ffd9b8", gown = !!dress.long;
    var o = '<svg viewBox="0 0 200 300" width="' + size + '" height="' + (size * 1.5) + '" class="dollsvg" aria-label="Doll">' +
      '<defs><pattern id="pDots" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#ff8fbf"/><circle cx="8" cy="8" r="3.5" fill="#fff"/></pattern>' +
      '<pattern id="pStars" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#3c3a8f"/><text x="11" y="15" font-size="11" text-anchor="middle" fill="#ffd84d">★</text></pattern>' +
      '<linearGradient id="gRainbow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".2" stop-color="#ffa94d"/><stop offset=".4" stop-color="#ffe066"/><stop offset=".6" stop-color="#69db7c"/><stop offset=".8" stop-color="#4dabf7"/><stop offset="1" stop-color="#b197fc"/></linearGradient>' +
      '<linearGradient id="gGown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc9e3"/><stop offset="1" stop-color="#d0a8ff"/></linearGradient></defs>';
    var kind = d.kind || "girl";
    if (kind === "fairy") o += '<g opacity=".8" stroke="#fff" stroke-width="2"><ellipse cx="62" cy="132" rx="36" ry="22" transform="rotate(-28 62 132)" fill="#bfe9ff"/><ellipse cx="138" cy="132" rx="36" ry="22" transform="rotate(28 138 132)" fill="#bfe9ff"/>' +
      '<ellipse cx="70" cy="170" rx="24" ry="14" transform="rotate(25 70 170)" fill="#ffd1ec"/><ellipse cx="130" cy="170" rx="24" ry="14" transform="rotate(-25 130 170)" fill="#ffd1ec"/></g>' +
      '<text x="36" y="112" font-size="14">✨</text><text x="154" y="198" font-size="12">✨</text>';
    if (kind === "mermaid") o += '<circle cx="40" cy="230" r="6" fill="none" stroke="#8fd3ff" stroke-width="2"/><circle cx="30" cy="205" r="4" fill="none" stroke="#8fd3ff" stroke-width="2"/><circle cx="44" cy="185" r="3" fill="none" stroke="#8fd3ff" stroke-width="2"/>';
    // back hair
    if (style === "hs-long") o += '<path d="M56 80 Q54 40 100 38 Q146 40 144 80 L150 170 Q100 182 50 170 Z" fill="' + hc + '"/>';
    if (style === "hs-pigtails") o += '<ellipse cx="50" cy="105" rx="16" ry="30" fill="' + hc + '"/><ellipse cx="150" cy="105" rx="16" ry="30" fill="' + hc + '"/>' +
      '<circle cx="58" cy="78" r="6" fill="#ff5c8a"/><circle cx="142" cy="78" r="6" fill="#ff5c8a"/>';
    if (style === "hs-bun") o += '<circle cx="100" cy="36" r="20" fill="' + hc + '"/>';
    if (style === "hs-bob") o += '<path d="M54 84 Q52 40 100 38 Q148 40 146 84 L146 118 Q100 126 54 118 Z" fill="' + hc + '"/>';
    // legs + shoes
    if (kind !== "mermaid") {
    var legEnd = gown ? 268 : 262;
    o += '<rect x="86" y="200" width="11" height="' + (legEnd - 200) + '" rx="5" fill="' + skin + '"/><rect x="103" y="200" width="11" height="' + (legEnd - 200) + '" rx="5" fill="' + skin + '"/>';
    if (shoes.boots) o += '<rect x="83" y="' + (legEnd - 22) + '" width="16" height="26" rx="5" fill="' + shoes.c + '"/><rect x="101" y="' + (legEnd - 22) + '" width="16" height="26" rx="5" fill="' + shoes.c + '"/>';
    else o += '<ellipse cx="89" cy="' + (legEnd + 2) + '" rx="11" ry="6" fill="' + shoes.c + '"/><ellipse cx="111" cy="' + (legEnd + 2) + '" rx="11" ry="6" fill="' + shoes.c + '"/>';
    if (shoes.sparkle) o += '<text x="80" y="' + (legEnd - 4) + '" font-size="10">✨</text><text x="112" y="' + (legEnd - 4) + '" font-size="10">✨</text>';
    }
    // arms
    o += '<path d="M78 136 L58 182" stroke="' + skin + '" stroke-width="10" stroke-linecap="round"/><path d="M122 136 L142 182" stroke="' + skin + '" stroke-width="10" stroke-linecap="round"/>';
    // dress (or mermaid tail)
    if (kind === "mermaid") o += '<path d="M74 156 Q100 166 126 156 Q130 206 108 246 L100 252 L92 246 Q70 206 74 156 Z" fill="' + dress.fill + '" stroke="rgba(0,0,0,.1)"/>' +
      '<path d="M100 244 Q78 254 62 278 Q88 276 100 260 Q112 276 138 278 Q122 254 100 244 Z" fill="' + dress.fill + '" stroke="rgba(0,0,0,.15)"/>' +
      '<path d="M84 186 Q92 192 100 186 Q108 192 116 186 M88 210 Q94 215 100 210 Q106 215 112 210" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="2"/>' +
      '<path d="M76 128 Q100 120 124 128 L128 160 Q100 168 72 160 Z" fill="#c9b8ff" stroke="rgba(0,0,0,.08)"/><circle cx="90" cy="142" r="7" fill="#ffd6e8"/><circle cx="110" cy="142" r="7" fill="#ffd6e8"/>';
    else if (gown) o += '<path d="M76 128 Q100 120 124 128 L130 160 L162 262 Q100 276 38 262 L70 160 Z" fill="' + dress.fill + '" stroke="rgba(0,0,0,.08)"/>';
    else o += '<path d="M76 128 Q100 120 124 128 L130 150 L148 212 Q100 224 52 212 L70 150 Z" fill="' + dress.fill + '" stroke="rgba(0,0,0,.08)"/>';
    o += '<path d="M84 128 Q100 140 116 128" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>';
    // neck + head
    o += '<rect x="93" y="112" width="14" height="18" fill="' + skin + '"/><circle cx="100" cy="82" r="40" fill="' + skin + '"/>';
    // fringe
    o += '<path d="M60 78 Q62 42 100 42 Q138 42 140 78 Q122 62 104 66 Q96 56 84 66 Q72 64 60 78 Z" fill="' + hc + '"/>';
    // face
    o += '<ellipse cx="86" cy="88" rx="5.5" ry="7" fill="#2b2340"/><ellipse cx="114" cy="88" rx="5.5" ry="7" fill="#2b2340"/>' +
      '<circle cx="88" cy="85" r="2" fill="#fff"/><circle cx="116" cy="85" r="2" fill="#fff"/>' +
      '<circle cx="76" cy="100" r="6" fill="#ffadc2" opacity=".7"/><circle cx="124" cy="100" r="6" fill="#ffadc2" opacity=".7"/>' +
      '<path d="M92 104 Q100 112 108 104" fill="none" stroke="#c2456b" stroke-width="3" stroke-linecap="round"/>';
    if (d.face && ALL[d.face]) o += '<text x="100" y="91" font-size="44" text-anchor="middle" dominant-baseline="middle">' + ALL[d.face].e + '</text>';
    if (d.head && ALL[d.head]) o += '<text x="' + (ALL[d.head].e === "🎀" || ALL[d.head].e === "🌸" || ALL[d.head].e === "🌟" ? 128 : 100) + '" y="' + (ALL[d.head].e === "🎀" || ALL[d.head].e === "🌸" || ALL[d.head].e === "🌟" ? 52 : 40) + '" font-size="38" text-anchor="middle" dominant-baseline="middle">' + ALL[d.head].e + '</text>';
    if (d.hand && ALL[d.hand]) o += '<text x="150" y="176" font-size="38" text-anchor="middle" dominant-baseline="middle">' + ALL[d.hand].e + '</text>';
    if (d.pet && ALL[d.pet]) o += '<text x="170" y="272" font-size="40" text-anchor="middle" dominant-baseline="middle">' + ALL[d.pet].e + '</text>';
    return o + '</svg>';
  }

  // ---------- shop ----------
  var shopTab = "room";
  function priceTag(x) { return owns(x.id) ? '<span class="owned">✓ Yours</span>' : '<span class="price">🪙 ' + x.price + '</span>'; }
  function card(x, preview) {
    return '<button class="sitem' + (owns(x.id) ? " got" : "") + '" data-buy="' + x.id + '"><span class="sprev">' + preview + '</span><span class="sname">' + A.esc(x.name) + '</span>' + priceTag(x) + '</button>';
  }
  function swatch(css) { return '<span class="sw" style="background:' + css.replace(/"/g, "'") + '"></span>'; }
  function shop() {
    var h = '<div class="wrap">' + A.topbar(true) + '<h2 class="pagetitle">🛍️ Shop</h2><p class="sub">Spend the coins you earn from spelling!</p>' +
      '<div class="tabs"><button data-tab="room" class="' + (shopTab === "room" ? "on" : "") + '">🏠 Room</button><button data-tab="doll" class="' + (shopTab === "doll" ? "on" : "") + '">👗 Doll</button></div>';
    if (shopTab === "room") {
      h += '<div class="section-title">Furniture & toys</div><div class="sgrid">' + DECOR.map(function (x) { return card(x, '<span class="emo">' + x.e + '</span>'); }).join("") + '</div>' +
        '<div class="section-title">Wallpaper</div><div class="sgrid">' + WALLS.map(function (x) { return card(x, swatch(x.css)); }).join("") + '</div>' +
        '<div class="section-title">Floors</div><div class="sgrid">' + FLOORS.map(function (x) { return card(x, swatch(x.css)); }).join("") + '</div>';
    } else {
      h += '<div class="section-title">Doll friends · you have ' + dolls().length + '/' + MAX_DOLLS + '</div><div class="sgrid">' + FRIENDS.map(function (x) {
          return card(x, dollSVG(Object.assign(blankDoll(), x.base, { kind: x.kind }), 44));
        }).join("") + '</div>' +
        '<div class="section-title">Dresses</div><div class="sgrid">' + DRESSES.map(function (x) { return card(x, dollSVG(Object.assign({}, cur(), { dress: x.id, head: null, face: null, hand: null, pet: null }), 44)); }).join("") + '</div>' +
        '<div class="section-title">Hair colour</div><div class="sgrid">' + HAIR.map(function (x) { return card(x, swatch(x.c)); }).join("") + '</div>' +
        '<div class="section-title">Hairstyle</div><div class="sgrid">' + STYLES.map(function (x) { return card(x, dollSVG(Object.assign({}, cur(), { style: x.id, head: null, face: null, hand: null, pet: null }), 44)); }).join("") + '</div>' +
        '<div class="section-title">Shoes</div><div class="sgrid">' + SHOES.map(function (x) { return card(x, swatch(x.c)); }).join("") + '</div>' +
        '<div class="section-title">Hats & hair clips</div><div class="sgrid">' + HEAD.map(function (x) { return card(x, '<span class="emo">' + x.e + '</span>'); }).join("") + '</div>' +
        '<div class="section-title">Glasses</div><div class="sgrid">' + FACE.map(function (x) { return card(x, '<span class="emo">' + x.e + '</span>'); }).join("") + '</div>' +
        '<div class="section-title">Things to hold</div><div class="sgrid">' + HAND.map(function (x) { return card(x, '<span class="emo">' + x.e + '</span>'); }).join("") + '</div>' +
        '<div class="section-title">Pets</div><div class="sgrid">' + PET.map(function (x) { return card(x, '<span class="emo">' + x.e + '</span>'); }).join("") + '</div>';
    }
    h += '</div><div class="modal" id="modal" hidden></div>';
    A.view(h);
    A.wireHome();
    app.querySelectorAll("[data-tab]").forEach(function (b) { b.onclick = function () { shopTab = b.dataset.tab; shop(); }; });
    app.querySelectorAll("[data-buy]").forEach(function (b) { b.onclick = function () { askBuy(ALL[b.dataset.buy], b); }; });
  }
  function askBuy(x, btn) {
    var m = document.getElementById("modal");
    if (owns(x.id)) return;
    if (x.kind && dolls().length >= MAX_DOLLS) {
      m.innerHTML = '<div class="mbox"><h3>Your doll house is full!</h3><p>You already have ' + MAX_DOLLS + ' dolls.</p><div class="mrow"><button class="btn" id="mno">OK</button></div></div>';
      m.hidden = false; document.getElementById("mno").onclick = function () { m.hidden = true; }; return;
    }
    var enough = S().coins >= x.price;
    var prev = btn.querySelector(".sprev").innerHTML;
    m.innerHTML = '<div class="mbox"><div class="mprev">' + prev + '</div><h3>' + A.esc(x.name) + '</h3>' +
      (enough ? '<p>Buy it for <b>🪙 ' + x.price + '</b>?</p><div class="mrow"><button class="btn alt" id="mno">Not now</button><button class="btn" id="myes">Buy it!</button></div>'
        : '<p>You need <b>🪙 ' + (x.price - S().coins) + '</b> more coins.<br>Keep spelling to earn them!</p><div class="mrow"><button class="btn" id="mno">OK</button></div>') + '</div>';
    m.hidden = false;
    document.getElementById("mno").onclick = function () { m.hidden = true; };
    m.onclick = function (e) { if (e.target === m) m.hidden = true; };
    var y = document.getElementById("myes");
    if (y) y.onclick = function () {
      S().coins -= x.price; if (!x.kind) S().owned[x.id] = true;
      // put it straight on: equip doll items / place room items
      var d = cur();
      if (x.kind) {
        var nd = Object.assign(blankDoll(), x.base, { kind: x.kind, name: x.kind === "girl" ? "Doll " + (dolls().length + 1) : x.name });
        dolls().push(nd); S().dollIdx = dolls().length - 1; d = nd;
        Object.keys(x.base).forEach(function (k) { S().owned[x.base[k]] = true; });
      } else if (/^hc-/.test(x.id)) d.hair = x.id; else if (/^hs-/.test(x.id)) d.style = x.id; else if (/^dr-/.test(x.id)) d.dress = x.id;
      else if (/^sh-/.test(x.id)) d.shoes = x.id; else if (x.slot) d[x.slot] = x.id;
      else if (/^w-/.test(x.id)) S().room.wall = x.id; else if (/^f-/.test(x.id)) S().room.floor = x.id;
      A.save(); A.fanfare(); A.confetti();
      var isRoom = !x.kind && /^[wfd]/.test(x.id) && !/^dr-/.test(x.id);
      m.innerHTML = '<div class="mbox"><div class="mprev big">' + prev + '</div><h3>' + (x.kind ? "Meet your new " + (x.kind === "girl" ? "friend" : x.name.toLowerCase()) + "! 🎉" : "It\'s yours! 🎉") + '</h3><p>' + (x.kind ? "She comes with her own outfit. Give her a name!" : isRoom ? (/^d(\d|-)/.test(x.id) ? "Put it in your room!" : "Your room has a new look!") : "Your doll is wearing it now!") + '</p>' +
        '<div class="mrow"><button class="btn alt" id="mmore">Keep shopping</button><button class="btn" id="mgo">' + (isRoom ? "🏠 Go to my room" : "👗 See my doll") + '</button></div></div>';
      document.getElementById("mmore").onclick = shop;
      document.getElementById("mgo").onclick = isRoom ? room : doll;
    };
  }

  // ---------- my room ----------
  function roomItems() {
    // owned decor + earned stickers
    var list = dolls().map(function (d, k) { return { id: "doll:" + k, e: '<span class="mini">' + dollSVG(d, 30) + '</span>' }; }).concat(DECOR.filter(function (x) { return S().owned[x.id]; }).map(function (x) { return { id: x.id, e: x.e }; }));
    Object.keys(S().done).forEach(function (d) { list.push({ id: "sd" + d, e: A.DAY_STICKERS[d - 1] }); });
    S().eggs.forEach(function (e) { list.push({ id: "se" + A.EGG_STICKERS.indexOf(e), e: e }); });
    if (A.CN && S().cn) A.CN.forEach(function (c) { if (S().cn.got[c.id]) list.push({ id: c.id, e: A.cnGroup(c) }); });
    return list;
  }
  function emojiFor(id) {
    if (/^cn\d/.test(id) && A.CN) return A.cnGroup(A.CN[+id.slice(2)]);
    if (ALL[id]) return ALL[id].e;
    if (/^sd/.test(id)) return A.DAY_STICKERS[+id.slice(2) - 1];
    if (/^se/.test(id)) return A.EGG_STICKERS[+id.slice(2)];
    return "❓";
  }
  var selected = null;
  function swimming(it, R) {
    if (!isDollItem(it.id) || !dollOf(it.id) || dollOf(it.id).kind !== "mermaid") return false;
    return R.items.some(function (p) { return p.id === "d-pool" && Math.abs(p.x - it.x) < 14 * (p.s || 1) && Math.abs(p.y - it.y) < 16 * (p.s || 1); });
  }
  function room() {
    dolls();
    var R = S().room, wall = ALL[R.wall] || WALLS[0], floor = ALL[R.floor] || FLOORS[0];
    var placed = {}; R.items.forEach(function (it) { placed[it.id] = 1; });
    var inv = roomItems();
    var h = '<div class="wrap">' + A.topbar(true) + '<h2 class="pagetitle">🏠 My Room</h2><p class="sub">Tap a thing below to put it in your room (your doll too!). Drag to move it, tap it to make it bigger or smaller.</p>' +
      '<div class="roombox" id="rb"><div class="rwall" style="background:' + wall.css.replace(/"/g, "'") + '"></div><div class="rfloor" style="background:' + floor.css.replace(/"/g, "'") + '"></div>' +
      R.items.map(function (it, k) { return '<div class="ritem' + (isDollItem(it.id) ? " dollitem" : "") + (it.id === "d-pool" ? " poolitem" : "") + (swimming(it, R) ? " swimming" : "") + (selected === k ? " sel" : "") + '" data-k="' + k + '" style="left:' + it.x + '%;top:' + it.y + '%;font-size:' + (it.s || 1) * 3.4 + 'em;transform:translate(-50%,-50%)' + (it.f ? " scaleX(-1)" : "") + '">' + (isDollItem(it.id) ? (dollOf(it.id) ? dollSVG(dollOf(it.id), 60) : "") : emojiFor(it.id)) + '</div>'; }).join("") +
      '</div><div class="rtools" id="rt"' + (selected === null ? " hidden" : "") + '><button class="btn alt" data-act="small">➖</button><button class="btn alt" data-act="big">➕</button><button class="btn alt" data-act="flip">↔️</button><button class="btn alt" data-act="back">⬇️ Back</button><button class="btn alt" data-act="front">⬆️ Front</button><button class="btn alt" data-act="del">🗑️</button></div>' +
      '<div class="section-title">My things</div>' +
      (inv.length ? '<div class="inv">' + inv.map(function (x) { return '<button class="ib' + (placed[x.id] ? " used" : "") + '" data-add="' + x.id + '">' + x.e + '</button>'; }).join("") + '</div>' : '<p class="sub">Nothing yet — buy furniture in the Shop, or finish a day to win a sticker!</p>') +
      '<div class="section-title">Walls & floors</div><div class="inv">' +
      WALLS.filter(function (x) { return owns(x.id); }).map(function (x) { return '<button class="ib sw2' + (R.wall === x.id ? " on" : "") + '" data-wall="' + x.id + '" style="background:' + x.css.replace(/"/g, "'") + '" title="' + x.name + '"></button>'; }).join("") +
      FLOORS.filter(function (x) { return owns(x.id); }).map(function (x) { return '<button class="ib sw2 fl' + (R.floor === x.id ? " on" : "") + '" data-floor="' + x.id + '" style="background:' + x.css.replace(/"/g, "'") + '" title="' + x.name + '"></button>'; }).join("") +
      '</div><button class="btn block" id="toshop" style="margin-top:18px">🛍️ Get more in the Shop</button></div>';
    A.view(h);
    A.wireHome();
    A.on("#toshop", "click", function () { shopTab = "room"; shop(); });
    app.querySelectorAll("[data-add]").forEach(function (b) {
      b.onclick = function () {
        var id = b.dataset.add, idx = -1;
        R.items.forEach(function (it, k) { if (it.id === id) idx = k; });
        if (idx >= 0) { selected = idx; room(); return; }
        R.items.push(isDollItem(id) ? { id: id, x: 50, y: 60, s: 1 } : { id: id, x: 30 + Math.random() * 40, y: 55 + Math.random() * 25, s: 1 });
        selected = R.items.length - 1; A.pop(); A.save(); room();
      };
    });
    app.querySelectorAll("[data-wall]").forEach(function (b) { b.onclick = function () { R.wall = b.dataset.wall; A.save(); room(); }; });
    app.querySelectorAll("[data-floor]").forEach(function (b) { b.onclick = function () { R.floor = b.dataset.floor; A.save(); room(); }; });
    app.querySelectorAll("[data-act]").forEach(function (b) {
      b.onclick = function () {
        var it = R.items[selected]; if (!it) return;
        var a = b.dataset.act;
        if (a === "small") it.s = Math.max(0.5, (it.s || 1) - 0.2);
        if (a === "big") it.s = Math.min(2.6, (it.s || 1) + 0.2);
        if (a === "flip") it.f = !it.f;
        if (a === "del") { R.items.splice(selected, 1); selected = null; }
        if (a === "back") { R.items.splice(selected, 1); R.items.unshift(it); selected = 0; }
        if (a === "front") { R.items.splice(selected, 1); R.items.push(it); selected = R.items.length - 1; }
        A.save(); room();
      };
    });
    // dragging
    var rb = document.getElementById("rb");
    app.querySelectorAll(".ritem").forEach(function (el) {
      el.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        var k = +el.dataset.k, it = R.items[k], moved = false, r = rb.getBoundingClientRect();
        var sx = e.clientX, sy = e.clientY;
        el.setPointerCapture(e.pointerId);
        app.querySelectorAll(".ritem.sel").forEach(function (x) { x.classList.remove("sel"); });
        el.classList.add("sel");
        function mv(ev) {
          if (Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) > 4) moved = true;
          it.x = Math.max(0, Math.min(100, (ev.clientX - r.left) / r.width * 100));
          it.y = Math.max(0, Math.min(100, (ev.clientY - r.top) / r.height * 100));
          el.style.left = it.x + "%"; el.style.top = it.y + "%";
        }
        function up() {
          el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up);
          selected = k; A.save();
          document.getElementById("rt").hidden = false;
          if (!moved) A.pop(); else if (isDollItem(it.id) || it.id === "d-pool") room();
        }
        el.addEventListener("pointermove", mv); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
      });
    });
    rb.addEventListener("pointerdown", function (e) { if (e.target === rb || e.target.classList.contains("rwall") || e.target.classList.contains("rfloor")) { selected = null; app.querySelectorAll(".ritem.sel").forEach(function (x) { x.classList.remove("sel"); }); document.getElementById("rt").hidden = true; } });
  }

  // ---------- my doll ----------
  var dollTab = "dress";
  var DTABS = [
    ["dress", "👗", DRESSES], ["hair", "🎨", HAIR], ["style", "💇‍♀️", STYLES], ["shoes", "👟", SHOES],
    ["head", "👑", HEAD], ["face", "🕶️", FACE], ["hand", "🎈", HAND], ["pet", "🐾", PET]
  ];
  function doll() {
    var d = cur();
    if (d.kind === "mermaid" && dollTab === "shoes") dollTab = "dress";
    var tabs = DTABS.filter(function (t) { return !(d.kind === "mermaid" && t[0] === "shoes"); });
    var tab = DTABS.filter(function (t) { return t[0] === dollTab; })[0], optional = ["head", "face", "hand", "pet"].indexOf(dollTab) >= 0;
    var opts = tab[2].filter(function (x) { return owns(x.id); });
    var h = '<div class="wrap">' + A.topbar(true) + '<h2 class="pagetitle">👗 My Dolls</h2>' +
      '<div class="dpick">' + dolls().map(function (x, k) { return '<button class="dp' + (k === S().dollIdx ? " on" : "") + '" data-pick="' + k + '">' + dollSVG(x, 34) + '<small>' + A.esc(x.name || "Doll") + '</small></button>'; }).join("") +
      (dolls().length < MAX_DOLLS ? '<button class="dp add" id="addfr"><span>＋</span><small>New friend</small></button>' : "") + '</div>' +
      '<div class="dollstage"><div class="sparkles">✨</div>' + dollSVG(d, 190) + '<button class="dname" id="rename">' + A.esc(d.name || "Doll") + ' ✏️</button></div>' +
      '<div class="dtabs" style="grid-template-columns:repeat(' + tabs.length + ',1fr)">' + tabs.map(function (t) { return '<button data-dt="' + t[0] + '" class="' + (t[0] === dollTab ? "on" : "") + '">' + t[1] + '</button>'; }).join("") + '</div>' +
      '<div class="inv">' + (optional ? '<button class="ib' + (!d[dollTab] ? " on" : "") + '" data-eq="">🚫</button>' : "") +
      opts.map(function (x) {
        var face = x.e ? x.e : x.c ? '<span class="sw sm" style="background:' + x.c + '"></span>' : dollTab === "style" ? '<span class="mini">' + dollSVG(Object.assign({}, d, { style: x.id, head: null, face: null, hand: null, pet: null }), 30) + '</span>' : '<span class="mini">' + dollSVG(Object.assign({}, d, { dress: x.id, head: null, face: null, hand: null, pet: null }), 30) + '</span>';
        return '<button class="ib' + (d[dollTab] === x.id ? " on" : "") + '" data-eq="' + x.id + '" title="' + A.esc(x.name) + '">' + face + '</button>';
      }).join("") + '</div>' +
      (opts.length < tab[2].length ? '<p class="sub" style="margin-top:10px">' + (tab[2].length - opts.length) + ' more to buy in the Shop!</p>' : "") +
      '<button class="btn block" id="toroom" style="margin-top:14px">🏠 Put her in my room</button>' +
      '<button class="btn block alt" id="toshop" style="margin-top:12px">🛍️ Get more in the Shop</button></div>';
    A.view(h);
    A.wireHome();
    A.on("#toshop", "click", function () { shopTab = "doll"; shop(); });
    A.on("#toroom", "click", function () {
      var R = S().room, idx = -1, id = "doll:" + S().dollIdx;
      R.items.forEach(function (it, k) { if (it.id === id) idx = k; });
      if (idx < 0) { R.items.push({ id: id, x: 35 + Math.random() * 30, y: 60, s: 1 }); idx = R.items.length - 1; A.save(); }
      selected = idx; room();
    });
    app.querySelectorAll("[data-pick]").forEach(function (b) { b.onclick = function () { S().dollIdx = +b.dataset.pick; A.pop(); A.save(); doll(); }; });
    A.on("#addfr", "click", function () { shopTab = "doll"; shop(); });
    A.on("#rename", "click", function () {
      var n = prompt("What is her name?", d.name || "");
      if (n && n.trim()) { d.name = n.trim().slice(0, 14); A.save(); doll(); }
    });
    app.querySelectorAll("[data-dt]").forEach(function (b) { b.onclick = function () { dollTab = b.dataset.dt; doll(); }; });
    app.querySelectorAll("[data-eq]").forEach(function (b) { b.onclick = function () { d[dollTab] = b.dataset.eq || null; A.pop(); A.save(); doll(); }; });
  }

  A.shop = shop; A.room = room; A.doll = doll; A.dollSVG = dollSVG; A.currentDoll = cur;
})();
