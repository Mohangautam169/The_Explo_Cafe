/* =========================================================
   The Explo Café — chat helper ("Ask us")
   Answers common questions. Menu items and prices are read
   straight from canberra-city.html and fyshwick.html, and
   ordering links from SITE_SETTINGS in main.js, so the chat
   updates itself whenever those pages change.
   Nothing visitors type is saved or sent anywhere.
   ========================================================= */
(function () {
  var S = window.SITE_SETTINGS || {};
  var CAFES = [
    { id: "canberra-city", name: "Canberra City", short: "City", page: "canberra-city.html",
      address: "7 Akuna Street, Canberra City ACT 2601", hours: "Mon–Sun · 7am–2pm",
      days: [0, 1, 2, 3, 4, 5, 6], open: 7, close: 14, phone: "0426 545 009", tel: "+61426545009",
      map: "https://www.google.com/maps/place/The+Explo+Cafe+%7C+Canberra+City/@-35.2815259,149.129875,17z" },
    { id: "fyshwick", name: "Fyshwick", short: "Fyshwick", page: "fyshwick.html",
      address: "17/65 Tennant St, Fyshwick ACT 2609", hours: "Mon–Fri · 7am–3pm (closed weekends)",
      days: [1, 2, 3, 4, 5], open: 7, close: 15, phone: "0449 560 308", tel: "+61449560308",
      map: "https://www.google.com/maps/search/?api=1&query=The+Explo+Cafe+17%2F65+Tennant+St+Fyshwick+ACT+2609" }
  ];
  var orderLink = function (c) { return (S.orderLinks || {})[c.id] || ""; };

  var esc = function (x) { return String(x).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var money = function (p) { return /^\d/.test(p) ? "$" + p.replace(/ \/ /g, " / $") : p; };

  /* ---------- styles ---------- */
  var css = [
    "#xc-btn{position:fixed;right:18px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:60;display:flex;align-items:center;justify-content:center;gap:8px;min-height:54px;padding:0 22px 0 18px;border:2px solid #fff;border-radius:999px;background:var(--maroon,#701717);color:#fff;font:700 16px/1 var(--head,Montserrat,sans-serif);box-shadow:0 10px 28px rgba(40,4,10,.35);cursor:pointer;transition:transform .25s,opacity .25s}",
    "#xc-btn svg{width:22px;height:22px;flex:none}",
    "#xc-btn.away{opacity:0;transform:translateY(16px) scale(.85);pointer-events:none}",
    "#xc{position:fixed;right:18px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:61;width:min(390px,calc(100vw - 24px));height:min(580px,calc(100dvh - 120px));display:flex;flex-direction:column;background:#fff;color:var(--ink,#2a1a1c);border:1px solid var(--line,#eadcd8);border-radius:22px;box-shadow:0 22px 60px rgba(40,4,10,.35);overflow:hidden;font:16px/1.5 var(--body,Lato,sans-serif)}",
    "#xc[hidden]{display:none}#xc:focus{outline:none}",
    "#xc header{display:flex;align-items:center;gap:12px;padding:12px 10px 12px 16px;background:var(--deep,#4e0614);color:#fff}",
    "#xc header img{width:38px;height:40px;object-fit:contain}",
    "#xc header b{display:block;font:800 16px/1.2 var(--head,Montserrat,sans-serif)}",
    "#xc header small{color:var(--pink,#f3d9d6);font-size:13px}",
    "#xc header button{margin-left:auto;width:44px;height:44px;border:0;border-radius:12px;background:transparent;color:#fff;font-size:28px;line-height:1;cursor:pointer}",
    "#xc-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:var(--cream,#fbf6f0)}",
    "#xc .m{max-width:90%;padding:11px 14px;border-radius:16px;background:#fff;border:1px solid var(--line,#eadcd8);overflow-wrap:anywhere}",
    "#xc .m.me{align-self:flex-end;background:var(--maroon,#701717);color:#fff;border-color:transparent}",
    "#xc .m p{margin:0 0 6px}#xc .m p:last-child{margin:0}",
    "#xc .m ul{margin:4px 0 8px;padding-left:18px}#xc .m li{margin:2px 0}",
    "#xc .m a{color:var(--maroon,#701717);font-weight:700}",
    "#xc .m h5{margin:8px 0 2px;font:800 14px/1.3 var(--head,Montserrat,sans-serif);color:var(--maroon,#701717)}",
    "#xc .tag{font-size:12px;color:var(--muted,#6b5558)}",
    "#xc .open{color:#1d7a3e;font-weight:700}#xc .shut{color:var(--muted,#6b5558);font-weight:700}",
    "#xc .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}",
    "#xc .chips button,#xc .chips a{min-height:40px;padding:6px 13px;border:1.5px solid var(--maroon,#701717);border-radius:999px;background:#fff;color:var(--maroon,#701717);font:700 14px/1.2 var(--body,Lato,sans-serif);text-decoration:none;display:inline-flex;align-items:center;cursor:pointer}",
    "#xc .chips a.fill{background:var(--maroon,#701717);color:#fff}",
    "#xc form{display:flex;gap:8px;padding:10px;border-top:1px solid var(--line,#eadcd8);background:#fff}",
    "#xc input{flex:1;min-height:46px;padding:0 14px;border:1.5px solid var(--line,#eadcd8);border-radius:14px;background:var(--cream,#fbf6f0);color:inherit;font:16px var(--body,Lato,sans-serif)}",
    "#xc form button{min-width:68px;border:0;border-radius:14px;background:var(--maroon,#701717);color:#fff;font:700 15px var(--head,Montserrat,sans-serif);cursor:pointer}",
    "#xc .note{font-size:14px;color:var(--muted,#6b5558)}",
    "#xc-btn:focus-visible,#xc button:focus-visible,#xc a:focus-visible,#xc input:focus-visible{outline:3px solid #c2410c;outline-offset:2px}",
    "@media(max-width:700px){#xc-btn{right:14px;bottom:calc(14px + env(safe-area-inset-bottom));width:58px;height:58px;padding:0;font-size:0;gap:0}#xc-btn svg{width:26px;height:26px}#xc{left:10px;right:10px;width:auto;bottom:calc(82px + env(safe-area-inset-bottom));height:min(560px,calc(100dvh - 110px))}}"
  ].join("\n");
  document.head.insertAdjacentHTML("beforeend", "<style>" + css + "</style>");

  /* ---------- widget ---------- */
  var icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/></svg>';
  document.body.insertAdjacentHTML("beforeend",
    '<button id="xc-btn" type="button" aria-expanded="false" aria-controls="xc" aria-label="Ask us a question">' + icon + 'Ask us</button>' +
    '<div id="xc" role="dialog" aria-label="Chat with The Explo Café" tabindex="-1" hidden>' +
    '<header><img src="images/mark-white.png" alt=""><span><b>The Explo helper</b><small>Quick answers about our cafés</small></span><button type="button" id="xc-x" aria-label="Close chat">×</button></header>' +
    '<div id="xc-log" aria-live="polite"></div>' +
    '<form id="xc-f"><input id="xc-q" autocomplete="off" placeholder="e.g. Is Fyshwick open Saturday?" aria-label="Type your question"><button type="submit">Send</button></form></div>');
  var $ = function (id) { return document.getElementById(id); };
  var btn = $("xc-btn"), box = $("xc"), log = $("xc-log"), q = $("xc-q");

  var say = function (html, me) { log.insertAdjacentHTML("beforeend", '<div class="m' + (me ? " me" : "") + '">' + html + "</div>"); log.scrollTop = log.scrollHeight; };
  var chips = function (list) {
    return '<div class="chips">' + list.map(function (c) {
      if (c.href) return '<a' + (c.fill ? ' class="fill"' : "") + ' href="' + esc(c.href) + '"' + (/^https/.test(c.href) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(c.t) + "</a>";
      return '<button type="button" data-q="' + esc(c.q || c.t) + '">' + esc(c.t) + "</button>";
    }).join("") + "</div>";
  };
  var MAIN = [{ t: "Opening hours" }, { t: "Menu & prices" }, { t: "Order online" }, { t: "Book a table" }, { t: "Catering & events" }, { t: "Find us" }, { t: "Call the café" }];
  var CALL = CAFES.map(function (c) { return { t: "Call " + c.name, href: "tel:" + c.tel }; });
  var more = '<p class="note">Anything else? Just ask, or call us:</p>' + chips(CALL);

  /* ---------- open now (Canberra time) ---------- */
  function now() {
    try {
      var p = new Intl.DateTimeFormat("en-AU", { timeZone: "Australia/Sydney", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
      var g = function (t) { return (p.filter(function (x) { return x.type === t; })[0] || {}).value; };
      return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(g("weekday")), h: (+g("hour") % 24) + (+g("minute")) / 60 };
    } catch (e) { return null; }
  }
  function status(c) {
    var n = now(); if (!n) return "";
    var fmt = function (h) { return h > 12 ? (h - 12) + "pm" : h + (h === 12 ? "pm" : "am"); };
    if (c.days.indexOf(n.day) > -1 && n.h >= c.open && n.h < c.close) return '<span class="open">Open now</span> · closes ' + fmt(c.close);
    if (c.days.indexOf(n.day) > -1 && n.h < c.open) return '<span class="shut">Closed now</span> · opens ' + fmt(c.open);
    return '<span class="shut">Closed now</span>';
  }

  /* ---------- menu: read from the café pages ---------- */
  var MENU = [], loading = null;
  function loadMenus() {
    if (loading) return loading;
    loading = Promise.all(CAFES.map(function (c) {
      return fetch(c.page).then(function (r) { return r.ok ? r.text() : ""; }).then(function (html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        doc.querySelectorAll("section.menu-cat").forEach(function (sec) {
          var ct = sec.querySelector(".cat-title h3"), cs = sec.querySelector(".cat-title span");
          var cat = ct ? ct.textContent.trim() : "", catNote = cs ? cs.textContent.trim() : "";
          sec.querySelectorAll("li.item").forEach(function (li) {
            var h = li.querySelector("h4"); if (!h) return;
            var tagEl = h.querySelector("small"), tags = tagEl ? tagEl.textContent.trim() : "";
            var name = h.textContent.replace(tags, "").trim();
            var pr = li.querySelector(".price"), d = li.querySelector("p");
            MENU.push({ cafe: c, cat: cat, catNote: catNote, sec: sec.id, name: name, tags: tags,
              price: pr ? pr.textContent.trim() : "", desc: d ? d.textContent.trim() : "" });
          });
        });
      }).catch(function () {});
    }));
    return loading;
  }
  var STOP = "the a an and or with of on in to for do you have is are what how much price cost can i get your any some there menu please me does it at explo cafe".split(" ");
  function words(t) { return t.split(/\s+/).filter(function (w) { return w.length > 2 && STOP.indexOf(w) < 0; }); }
  function sing(w) { return w.replace(/(es|s)$/, ""); }
  function searchMenu(t, cafe) {
    var ws = words(t).map(sing); if (!ws.length) return [];
    var scored = MENU.filter(function (m) { return !cafe || m.cafe === cafe; }).map(function (m) {
      var name = " " + m.name.toLowerCase() + " ", hay = (m.name + " " + m.cat + " " + m.desc).toLowerCase(), s = 0;
      ws.forEach(function (w) { if (name.indexOf(w) > -1) s += 3; else if (m.cat.toLowerCase().indexOf(w) > -1) s += 2; else if (hay.indexOf(w) > -1) s += 1; });
      return { m: m, s: s };
    }).filter(function (x) { return x.s >= Math.max(2, ws.length); });
    scored.sort(function (a, b) { return b.s - a.s; });
    /* if some dish names contain every word asked about, show just those */
    var exact = scored.filter(function (x) { var n = x.m.name.toLowerCase(); return ws.every(function (w) { return n.indexOf(w) > -1; }); });
    return (exact.length ? exact : scored).map(function (x) { return x.m; });
  }
  function itemLine(m) {
    return "<li><b>" + esc(m.name) + "</b> " + (m.price ? esc(money(m.price)) : "") + (m.tags ? ' <span class="tag">' + esc(m.tags) + "</span>" : "") + "</li>";
  }
  function byCafe(list, max) {
    return CAFES.map(function (c) {
      var mine = list.filter(function (m) { return m.cafe === c; });
      if (!mine.length) return "";
      return "<h5>" + esc(c.name) + "</h5><ul>" + mine.slice(0, max).map(itemLine).join("") + "</ul>" +
        (mine.length > max ? '<p class="note">+ ' + (mine.length - max) + ' more on the <a href="' + c.page + '#menu">' + esc(c.name) + " menu</a></p>" : "");
    }).join("");
  }
  function dietary(re, label, cafe) {
    var list = MENU.filter(function (m) { return (!cafe || m.cafe === cafe) && re.test(" " + m.tags.replace(/,/g, " ") + " "); });
    if (!list.length) return "<p>Sorry, I couldn't find " + label + " dishes marked on our menu. Please ask our team, we can often adjust dishes.</p>" + chips(CALL);
    return "<p>Here are dishes marked <b>" + label + "</b> on our menus:</p>" + byCafe(list, 6) + '<p class="note">Please tell our team about any allergies when you order.</p>';
  }

  /* ---------- answers ---------- */
  function whichCafe(t) {
    if (/fyshwick|fyshy/.test(t)) return CAFES[1];
    if (/canberra|city|civic|akuna/.test(t)) return CAFES[0];
    return null;
  }
  function hours(c) {
    var list = c ? [c] : CAFES;
    return list.map(function (x) { return "<p><b>" + esc(x.name) + "</b><br>" + esc(x.hours) + "<br>" + status(x) + "</p>"; }).join("") + more;
  }
  function dayAnswer(t, c) {
    var names = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], day = -1, label = "";
    var full = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
    full.forEach(function (d, i) { if (t.indexOf(d) > -1 || new RegExp("\\b" + names[i] + "\\b").test(t)) { day = i; label = d; } });
    if (/weekend/.test(t)) return CAFES.map(function (x) { return "<p><b>" + esc(x.name) + "</b>: " + (x.days.indexOf(6) > -1 ? "open Saturday and Sunday, " + esc(x.hours.split("·")[1].trim()) : "closed on weekends") + "</p>"; }).join("") + more;
    if (/today|now|right now|still open/.test(t)) { var n = now(); if (n) { day = n.day; label = "today"; } }
    if (/tomorrow/.test(t)) { var n2 = now(); if (n2) { day = (n2.day + 1) % 7; label = "tomorrow"; } }
    if (day < 0) return null;
    var cap = label.charAt(0).toUpperCase() + label.slice(1);
    return (c ? [c] : CAFES).map(function (x) {
      var open = x.days.indexOf(day) > -1;
      return "<p><b>" + esc(x.name) + "</b>: " + (open ? "open " + (label === "today" || label === "tomorrow" ? label : "on " + cap) + ", " + esc(x.hours.split("·")[1].replace(/\(.*\)/, "").trim()) : "closed " + (label === "today" || label === "tomorrow" ? label : "on " + cap + "s")) + (label === "today" ? "<br>" + status(x) : "") + "</p>";
    }).join("") + more;
  }
  function order(c) {
    var list = c ? [c] : CAFES;
    var links = list.map(function (x) { var l = orderLink(x); return l ? { t: "Order " + x.name, href: l, fill: 1 } : null; }).filter(Boolean);
    if (!links.length) return "<p>Online ordering is coming soon. For now, please call the café.</p>" + chips(CALL);
    return "<p>Order ahead for pickup or dine in. Pick your café:</p>" + chips(links);
  }
  function book(c) {
    var list = c ? [c] : CAFES;
    return "<p>Send us a booking request and we'll confirm by phone or email. Your booking is confirmed once we reply.</p><p>For a booking <b>today</b>, please call the café instead.</p>" +
      chips(list.map(function (x) { return { t: "Book " + x.name, href: "bookings.html#book-" + x.id, fill: 1 }; }).concat(list.map(function (x) { return { t: "Call " + x.name, href: "tel:" + x.tel }; })));
  }
  function find(c) {
    return (c ? [c] : CAFES).map(function (x) { return "<p><b>" + esc(x.name) + "</b><br>" + esc(x.address) + "<br>" + esc(x.hours) + "</p>" + chips([{ t: "Directions to " + x.name, href: x.map }]); }).join("");
  }
  function call(c) {
    return (c ? [c] : CAFES).map(function (x) { return "<p><b>" + esc(x.name) + "</b>: " + esc(x.phone) + "</p>"; }).join("") + chips(c ? CALL.filter(function (k) { return k.t.indexOf(c.name) > -1; }) : CALL);
  }
  var catering = function () {
    return "<p>We cater office lunches, morning teas, grazing tables, canapés and private celebrations, delivered to your workplace or served at our café.</p><p>Vegetarian, vegan and gluten-free options are available on request.</p>" +
      chips([{ t: "See catering options", href: "catering.html", fill: 1 }, { t: "Send an enquiry", href: "catering.html#enquire" }].concat(CALL));
  };
  function menuOverview(c) {
    return "<p>Each café has its own menu, with breakfast, burgers, lunch, coffee and more.</p>" +
      chips((c ? [c] : CAFES).map(function (x) { return { t: x.name + " menu", href: x.page + "#menu", fill: 1 }; })) +
      '<p class="note">Or ask me about a dish, like “avo smash” or “burgers”.</p>';
  }

  var RULES = [
    [/\b(hi|hello|hey|g'?day|good morning|good afternoon)\b/, function () { return "<p>Hi there! How can I help?</p>" + chips(MAIN); }],
    [/call|phone|number|contact|talk|speak|person|human/, function (t, c) { return call(c); }],
    [/order|takeaway|take away|pick ?up|uber|deliver/, function (t, c) { return order(c); }],
    [/cater|platter|grazing|canap|office|function|event|party|birthday|corporate/, catering],
    [/book|reserv|table|group/, function (t, c) { return book(c); }],
    [/where|address|located|location|direction|map|park|find you|find us/, function (t, c) { return find(c); }],
    [/hour|open|close|time|when/, function (t, c) { return dayAnswer(t, c) || hours(c); }],
    [/vegan/, function (t, c) { return dietary(/\s(VG|VE)\s/, "vegan", c); }],
    [/veg|vegetarian/, function (t, c) { return dietary(/\s(V|VG|VE|VO)\s/, "vegetarian", c); }],
    [/gluten|coeliac|celiac|\bgf\b/, function (t, c) { return dietary(/\s(GF|GFO)\s/, "gluten free or gluten-free option", c); }],
    [/dairy|lactose/, function (t, c) { return dietary(/\sDF\s/, "dairy free", c); }],
    [/nut|allerg/, function (t, c) { return dietary(/\sNF\s/, "nut free", c); }],
    [/kid|child|children|little one/, function (t, c) { var l = MENU.filter(function (m) { return (!c || m.cafe === c) && /mini|small meal/i.test(m.cat); }); return l.length ? "<p>Yes! We have meals for little ones:</p>" + byCafe(l, 6) + more : menuOverview(c); }],
    [/coffee|latte|cappuccino|flat white|tea|chai|matcha|milkshake|smoothie|juice|frappe/, null],
    [/menu|food|eat|breakfast|brekkie|brunch|lunch/, function (t, c) { return menuOverview(c); }],
    [/thank|cheers|ta\b/, function () { return "<p>You're welcome! Hope to see you soon. ☕</p>"; }]
  ];

  function answer(raw) {
    var t = " " + raw.toLowerCase().replace(/[^\w\s'&]/g, " ").replace(/\s+/g, " ") + " ";
    var c = whichCafe(t);
    if (/^ menu & prices $/.test(t)) return menuOverview(c);
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i];
      if (!r[0].test(t)) continue;
      if (r[1]) return r[1](t, c);
      break; /* drinks: fall through to the menu search */
    }
    var hits = searchMenu(t.replace(/fyshwick|canberra|city/g, " "), c);
    if (hits.length) {
      var tt = /latte|cappuccino|flat white|long black|espresso|macchiato|piccolo|mocha/.test(t) ? t + " coffee " : t;
      var notes = [];
      MENU.forEach(function (m) {
        var key = m.cafe.name + ": " + m.cat;
        if (m.catNote && (!c || m.cafe === c) && notes.indexOf(key) < 0 && words(tt).map(sing).some(function (w) { return m.cat.toLowerCase().indexOf(w) > -1; })) notes.push(key, m.catNote);
      });
      var catNote = "";
      for (var k = 0; k < notes.length; k += 2) catNote += '<p class="note"><b>' + esc(notes[k]) + "</b> · " + esc(notes[k + 1]) + "</p>";
      return "<p>Here's what I found" + (c ? " at " + esc(c.name) : "") + ":</p>" + byCafe(hits, 5) + catNote + chips(CAFES.filter(function (x) { return !c || x === c; }).map(function (x) { return { t: x.name + " menu", href: x.page + "#menu" }; }));
    }
    if (/price|cost|how much/.test(t)) return menuOverview(c);
    return "<p>Sorry, I'm not sure about that one. Our team will be happy to help:</p>" + chips(CALL) + chips([{ t: "Opening hours" }, { t: "Menu & prices" }]);
  }

  function ask(txt) {
    txt = txt.trim(); if (!txt) return;
    say("<p>" + esc(txt) + "</p>", true);
    loadMenus().then(function () { setTimeout(function () { say(answer(txt)); }, 200); });
  }

  /* ---------- open / close ---------- */
  var started = false;
  function open(o) {
    box.hidden = !o; btn.setAttribute("aria-expanded", o); sync();
    if (o) {
      loadMenus();
      if (!started) { started = true; say("<p>Hi! 👋 I can help with opening hours, our menus, ordering, bookings and catering at both Explo cafés.</p>" + chips(MAIN)); }
      if (matchMedia("(pointer:fine)").matches) q.focus(); else box.focus({ preventScroll: true });
    } else btn.focus();
  }
  /* phones: keep the button off the first screen so it never covers the welcome text */
  var hero = document.querySelector(".hero"), heroVisible = false, mq = matchMedia("(max-width:700px)");
  function sync() { btn.classList.toggle("away", mq.matches && heroVisible && box.hidden); }
  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { heroVisible = es[0].intersectionRatio > 0.35; sync(); }, { threshold: [0, 0.35, 1] }).observe(hero);
    if (mq.addEventListener) mq.addEventListener("change", sync);
  }
  btn.addEventListener("click", function () { open(box.hidden); });
  $("xc-x").addEventListener("click", function () { open(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) open(false); });
  $("xc-f").addEventListener("submit", function (e) { e.preventDefault(); ask(q.value); q.value = ""; });
  log.addEventListener("click", function (e) { var b = e.target.closest("button[data-q]"); if (b) ask(b.dataset.q); });
})();
