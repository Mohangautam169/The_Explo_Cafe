/* =========================================================
   The Explo Café — site script
   Handles: phone menu, Locations drop-down, menu tabs,
   and the "Order online" button.
   ========================================================= */

/* ---- SETTINGS: edit these when you have the links ---- */
var SITE_SETTINGS = {
  // Online ordering page for each café. Paste each link between the quotes,
  // e.g. "https://order.explocafe.com.au/canberra-city". Leave "" for "coming soon".
  // To add a new location later, copy one line in this list and in "locations" below.
  orderLinks: {
    "canberra-city": "https://the-explo-canberra-city.square.site",
    "fyshwick": "https://theexplofyshwick.square.site"
  },
  // The choices shown when someone taps "Order online"
  locations: [
    { id: "canberra-city", name: "Canberra City", address: "7 Akuna Street, Canberra City", hours: "Mon–Sun · 7am–2pm" },
    { id: "fyshwick", name: "Fyshwick", address: "17/65 Tennant St, Fyshwick", hours: "Mon–Fri · 7am–3pm" }
  ],
  // Where catering, event and booking enquiries go for each café.
  enquiryEmails: {
    "canberra-city": "navaarambh021@gmail.com",
    "fyshwick": "explocafe@gmail.com"
  },
  // Web3Forms access keys (one per café). Each key sends to that café's email.
  formKeys: {
    "canberra-city": "ebc3c390-5e9d-4195-b593-9c1a40d47d3b",
    "fyshwick": "d851564e-f321-4949-9b32-463edb71dc41"
  }
};

(function () {
  document.documentElement.classList.add("js");

  /* ---- Toast message ---- */
  var toast;
  function showToast(text) {
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(showToast.t);
    showToast.t = setTimeout(function () { toast.classList.remove("show"); }, 2800);
  }

  /* ---- Order online: choose a location first ---- */
  var pinIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
  var orderDialog;
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function buildOrderDialog() {
    var d = document.createElement("div");
    d.className = "order-modal";
    d.hidden = true;
    d.innerHTML =
      '<div class="order-backdrop" data-close></div>' +
      '<div class="order-box" role="dialog" aria-modal="true" aria-labelledby="order-title">' +
        '<button class="order-close" type="button" data-close aria-label="Close">' +
          '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        '</button>' +
        '<p class="eyebrow">Order online</p>' +
        '<h2 id="order-title">Where would you like to order from?</h2>' +
        '<div class="order-choices">' +
          SITE_SETTINGS.locations.map(function (l) {
            var url = SITE_SETTINGS.orderLinks[l.id] || "";
            return '<a class="order-choice" href="' + (url ? esc(url) : "#") + '" data-loc="' + esc(l.id) + '"' +
              (url ? ' target="_blank" rel="noopener"' : "") + '>' +
              pinIcon +
              '<span class="order-choice-text"><b>' + esc(l.name) + '</b>' +
              '<span>' + esc(l.address) + '</span><span>' + esc(l.hours) + '</span></span>' +
              '<span class="order-go" aria-hidden="true">→</span></a>';
          }).join("") +
        '</div>' +
        '<p class="order-note" role="status"></p>' +
      '</div>';
    document.body.appendChild(d);
    d.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]")) { closeOrder(); return; }
      var choice = e.target.closest(".order-choice");
      if (choice && choice.getAttribute("href") === "#") {
        e.preventDefault();
        var loc = SITE_SETTINGS.locations.filter(function (l) { return l.id === choice.getAttribute("data-loc"); })[0];
        d.querySelector(".order-note").textContent =
          "Online ordering for " + (loc ? loc.name : "this café") + " is coming soon. See you in store!";
      }
    });
    return d;
  }
  var lastFocus;
  function openOrder() {
    if (!orderDialog) orderDialog = buildOrderDialog();
    lastFocus = document.activeElement;
    orderDialog.querySelector(".order-note").textContent = "";
    orderDialog.hidden = false;
    document.body.classList.add("modal-open");
    orderDialog.querySelector(".order-choice").focus();
  }
  function closeOrder() {
    if (!orderDialog || orderDialog.hidden) return;
    orderDialog.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("keydown", function (e) {
    if (!orderDialog || orderDialog.hidden) return;
    if (e.key === "Escape") closeOrder();
    if (e.key === "Tab") {  // keep keyboard focus inside the window
      var f = orderDialog.querySelectorAll("button, a[href]");
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  document.querySelectorAll("[data-order]").forEach(function (a) {
    var locId = a.getAttribute("data-loc");
    if (locId) {  // button on a café's own page: go straight to that café's ordering
      var url = SITE_SETTINGS.orderLinks[locId];
      if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; return; }
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var loc = SITE_SETTINGS.locations.filter(function (l) { return l.id === locId; })[0];
        showToast("Online ordering for " + (loc ? loc.name : "this café") + " is coming soon. See you in store!");
      });
      return;
    }
    a.setAttribute("aria-haspopup", "dialog");
    a.addEventListener("click", function (e) {
      e.preventDefault();
      if (header) { header.classList.remove("nav-open"); }
      if (burger) { burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Open menu"); }
      openOrder();
    });
  });

  /* ---- Phone menu (☰) ---- */
  var header = document.querySelector(".site-header");
  var burger = document.querySelector(".burger");
  if (header && burger) {
    burger.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  /* ---- Locations drop-down ---- */
  document.querySelectorAll(".dropdown").forEach(function (dd) {
    var btn = dd.querySelector("button");
    function setOpen(open) {
      dd.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(!dd.classList.contains("open"));
    });
    document.addEventListener("click", function (e) {
      if (!dd.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && dd.classList.contains("open")) { setOpen(false); btn.focus(); }
    });
  });

  /* ---- Menu: Food / Drinks switch and section buttons ---- */
  var menu = document.querySelector("[data-menu]");
  if (menu) {
    var groupBtns = menu.querySelectorAll("[data-group-btn]");
    var pills = menu.querySelectorAll("[data-cat-btn]");
    var cats = menu.querySelectorAll(".menu-cat");
    var notice = menu.querySelector("[data-food-only]");
    var state = { group: "food", cat: null };

    function render() {
      groupBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-group-btn") === state.group ? "true" : "false");
      });
      pills.forEach(function (p) {
        var inGroup = p.getAttribute("data-group") === state.group;
        p.hidden = !inGroup;
        p.setAttribute("aria-pressed", p.getAttribute("data-cat-btn") === state.cat ? "true" : "false");
      });
      cats.forEach(function (c) { c.hidden = c.id !== state.cat; });
      if (notice) notice.hidden = state.group !== "food";
    }
    function firstCat(group) {
      var p = menu.querySelector('[data-cat-btn][data-group="' + group + '"]');
      return p ? p.getAttribute("data-cat-btn") : null;
    }
    groupBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        state.group = b.getAttribute("data-group-btn");
        state.cat = firstCat(state.group);
        render();
      });
    });
    pills.forEach(function (p) {
      p.addEventListener("click", function () {
        state.cat = p.getAttribute("data-cat-btn");
        render();
      });
    });
    state.cat = firstCat("food");
    render();
  }

  /* ---- Enquiry and booking forms ---- */
  var cafeNames = { "canberra-city": "Canberra City", "fyshwick": "Fyshwick" };
  var cafePhones = { "canberra-city": "0426 545 009", "fyshwick": "0449 560 308" };
  document.querySelectorAll("form.enquiry").forEach(function (form) {
    var status = form.querySelector(".form-status");
    var kind = form.getAttribute("data-enquiry") || "Enquiry";
    var isBooking = form.hasAttribute("data-booking");
    var hint = form.querySelector("[data-hours-hint]");
    var time = form.querySelector('input[name="time"]');
    var date = form.querySelector('input[name="date"]');
    function cafe() { var c = form.querySelector('input[name="cafe"]:checked'); return c ? c.value : ""; }
    function setStatus(text, cls) { status.textContent = text; status.className = "form-status" + (cls ? " " + cls : ""); }
    // Booking time: visitors type it (e.g. "12:30 pm", "9am", "1.30"); we tidy it to "12:30 pm"
    function parseTime(str) {
      var t = String(str || "").trim().toLowerCase().replace(/\s+/g, "");
      var m = t.match(/^(\d{1,2})(?:[:.](\d{2}))?(am|pm|a|p)?$/);
      if (!m) return null;
      var h = +m[1], min = m[2] ? +m[2] : 0, ap = m[3] ? m[3].charAt(0) : "";
      if (min > 59) return null;
      if (ap) {
        if (h < 1 || h > 12) return null;
        if (ap === "p" && h < 12) h += 12;
        if (ap === "a" && h === 12) h = 0;
      } else if (h <= 6) { h += 12; }            // "1:30" means 1:30 pm at a café open 7am–3pm
      else if (h > 23) return null;
      return { h: h, m: min };
    }
    function formatTime(p) {
      var ap = p.h >= 12 ? "pm" : "am", h = p.h % 12 || 12;
      return h + ":" + (p.m < 10 ? "0" : "") + p.m + " " + ap;
    }
    function checkTime() {
      if (!time) return true;
      time.setCustomValidity("");
      if (!time.value.trim()) return true;
      var p = parseTime(time.value);
      if (!p) { time.setCustomValidity("Please enter a time like 12:30 pm"); return false; }
      time.value = formatTime(p);
      var close = cafe() === "fyshwick" ? 15 : 14, mins = p.h * 60 + p.m;
      if (mins < 7 * 60 || mins > close * 60) {
        time.setCustomValidity("Please choose a time between 7:00 am and " + close % 12 + ":00 pm");
        return false;
      }
      return true;
    }
    if (time) time.addEventListener("blur", checkTime);
    // Booking: keep times within the chosen café's hours and flag Fyshwick weekends
    function checkHours() {
      if (!isBooking || !hint) return true;
      var c = cafe(), ok = true;
      if (c === "fyshwick" && date && date.value) {
        var d = new Date(date.value + "T12:00:00").getDay();
        if (d === 0 || d === 6) {
          hint.textContent = "Fyshwick is closed on weekends. Please choose a weekday or our Canberra City café.";
          hint.classList.add("warn"); ok = false;
        }
      }
      if (ok) {
        hint.classList.remove("warn");
        hint.textContent = c === "fyshwick" ? "Fyshwick is open 7am–3pm, Monday to Friday." :
          c === "canberra-city" ? "Canberra City is open 7am–2pm every day." :
          "Canberra City is open 7am–2pm every day. Fyshwick is open 7am–3pm, Monday to Friday.";
      }
      return ok;
    }
    form.addEventListener("change", function (e) {
      if (e.target.getAttribute) e.target.removeAttribute("aria-invalid");
      checkHours();
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      checkTime();
      var bad = [];
      form.querySelectorAll("input, select, textarea").forEach(function (el) {
        var invalid = !el.checkValidity();
        if (el.type !== "radio") el.setAttribute("aria-invalid", invalid ? "true" : "false");
        if (invalid) bad.push(el);
      });
      if (bad.length) {
        var timeMsg = time && bad.indexOf(time) > -1 && time.value.trim() ? time.validationMessage + "." : "";
        setStatus(bad.length === 1 && timeMsg ? timeMsg : "Please fill in the highlighted fields." + (timeMsg ? " " + timeMsg : ""), "err");
        bad[0].focus();
        return;
      }
      if (!checkHours()) { setStatus("Please check the date: Fyshwick is closed on weekends.", "err"); return; }
      var c = cafe();
      var to = SITE_SETTINGS.enquiryEmails[c];
      var data = new FormData(form);
      var lines = [kind + " — The Explo Café " + cafeNames[c], ""];
      data.forEach(function (v, k) { if (k !== "cafe" && String(v).trim()) lines.push(k.charAt(0).toUpperCase() + k.slice(1) + ": " + v); });
      var key = SITE_SETTINGS.formKeys[c];
      var btn = form.querySelector('button[type="submit"]');
      var payload = new FormData();
      payload.append("access_key", key);
      payload.append("subject", kind + " – " + cafeNames[c]);
      payload.append("from_name", "The Explo Café website");
      payload.append("Café", cafeNames[c]);
      data.forEach(function (v, k) {
        if (k === "cafe") return;
        if (k === "botcheck") { payload.append("botcheck", v); return; }
        if (String(v).trim()) payload.append(k, v);
      });
      btn.disabled = true;
      setStatus("Sending…");
      fetch("https://api.web3forms.com/submit", { method: "POST", body: payload, headers: { Accept: "application/json" } })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.success) throw new Error(); }); })
        .then(function () {
          form.reset(); checkHours();
          setStatus("Thanks! Your " + kind.toLowerCase() + " has been sent to our " + cafeNames[c] + " team. We'll be in touch soon.", "ok");
        })
        .catch(function () {
          setStatus("Sorry, that didn't send. Please call " + cafePhones[c] + " or email " + to + ".", "err");
        })
        .then(function () { btn.disabled = false; });
    });
    checkHours();
    // Arriving from "Book a table" on the Home page: pre-select the café and jump to the form
    var pre = (location.hash.match(/^#book-(canberra-city|fyshwick)$/) || [])[1];
    if (isBooking && pre) {
      var radio = form.querySelector('input[name="cafe"][value="' + pre + '"]');
      if (radio) { radio.checked = true; checkHours(); }
      setTimeout(function () { form.scrollIntoView({ block: "start" }); var n = form.querySelector('input[name="name"]'); if (n) n.focus({ preventScroll: true }); }, 50);
    }
  });

  /* ---- Footer year ---- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
