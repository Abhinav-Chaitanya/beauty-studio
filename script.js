/* ==========================================================================
   Beauty Studio — renders the whole page from config.js (window.SALON).
   You should not need to edit this file for a new client.
   ========================================================================== */
(function () {
  "use strict";

  var S = window.SALON;
  if (!S) { console.error("config.js missing or broken"); return; }

  document.documentElement.classList.add("js");
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Links ---------- */
  var waLink = function (msg) {
    return "https://wa.me/" + String(S.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent(msg);
  };
  var telLink = "tel:" + String(S.phone).replace(/[^\d+]/g, "");
  var a = S.address || {};
  var fullAddress = [a.street, a.area, a.city + (a.pincode ? " " + a.pincode : "")].filter(Boolean).join(", ");
  var money = function (n) { return (S.currency || "₹") + Number(n).toLocaleString("en-IN"); };

  /* ---------- Basic text ---------- */
  document.title = S.name + " | " + (S.tagline || "") ;
  $$("[data-name]").forEach(function (el) { el.textContent = S.name; });
  $$("[data-tagline]").forEach(function (el) { el.textContent = S.tagline; });
  $$("[data-city]").forEach(function (el) { el.textContent = S.heroLabel || S.city || ""; });
  $$("[data-address]").forEach(function (el) { el.textContent = fullAddress; });
  $$("[data-wa]").forEach(function (el) {
    el.href = waLink(S.whatsappMessage || ("Hi " + S.name + "! I saw your website and would like to book an appointment."));
    el.target = "_blank"; el.rel = "noopener";
  });
  $$("[data-tel]").forEach(function (el) { el.href = telLink; });
  $$("[data-brand]").forEach(function (el) {
    el.innerHTML = S.logo ? '<img src="' + esc(S.logo) + '" alt="' + esc(S.name) + '">' : esc(S.name);
  });

  /* ---------- Hero image ---------- */
  $("#heroBg").style.backgroundImage = "url('" + S.heroImage + "')";
  $("#heroBg").setAttribute("aria-label", S.name + " salon");

  /* ---------- About + stats ---------- */
  var ab = S.about || {};
  $("#aboutHeading").textContent = ab.heading || "About " + S.name;
  $("#aboutText").textContent = ab.text || "";
  var aboutImg = $("#aboutImg");
  aboutImg.src = ab.image; aboutImg.alt = "Inside " + S.name;

  $("#stats").innerHTML = (S.stats || []).map(function (s) {
    return '<div class="stat"><div class="stat__num" data-count="' + Number(s.value) + '" data-suffix="' + esc(s.suffix || "") + '">0' + esc(s.suffix || "") + '</div><div class="stat__label">' + esc(s.label) + "</div></div>";
  }).join("");

  /* ---------- Services ---------- */
  $("#servicesGrid").innerHTML = (S.services || []).map(function (s, i) {
    return '<article class="card service reveal">' +
      '<div class="service__top"><h3 class="service__name">' + esc(s.name) + '</h3>' +
      '<span class="service__price">' + (s.from ? "<small>from</small>" : "") + esc(money(s.price)) + "</span></div>" +
      '<p class="service__desc">' + esc(s.description) + "</p>" +
      '<a class="btn btn--outline service__book" data-book data-service="' + i + '" target="_blank" rel="noopener" href="' + esc(waLink("Hi! I'd like to book a " + s.name + ".")) + '">Book this</a>' +
      "</article>";
  }).join("");

  /* ---------- Offers ---------- */
  var offers = S.offers || [];
  if (!offers.length) { $("#offers").remove(); $$('a[href="#offers"]').forEach(function (l) { l.remove(); }); }
  else {
    $("#offersGrid").innerHTML = offers.map(function (o) {
      return '<article class="offer reveal">' +
        (o.badge ? '<span class="offer__badge">' + esc(o.badge) + "</span>" : "") +
        '<h3 class="offer__title">' + esc(o.title) + "</h3>" +
        '<p class="offer__detail">' + esc(o.detail) + "</p>" +
        '<a class="btn btn--outline" target="_blank" rel="noopener" href="' + esc(waLink("Hi! I'd like to claim the offer: " + o.title + ".")) + '">Claim offer</a>' +
        "</article>";
    }).join("");
  }

  /* ---------- Gallery + lightbox ---------- */
  var gallery = S.gallery || [];
  $("#galleryGrid").innerHTML = gallery.map(function (g, i) {
    return '<button class="gallery__item reveal" data-index="' + i + '" aria-label="Open photo: ' + esc(g.alt) + '">' +
      '<img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="lazy" decoding="async" width="600" height="600"></button>';
  }).join("");

  var lb = $("#lightbox"), lbImg = $("img", lb), current = 0, lastFocus = null;
  function showPhoto(i) {
    current = (i + gallery.length) % gallery.length;
    lbImg.src = gallery[current].src; lbImg.alt = gallery[current].alt;
  }
  function openLb(i) { lastFocus = document.activeElement; showPhoto(i); lb.hidden = false; document.body.style.overflow = "hidden"; $(".lightbox__close", lb).focus(); }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  $("#galleryGrid").addEventListener("click", function (e) {
    var btn = e.target.closest(".gallery__item"); if (btn) openLb(+btn.dataset.index);
  });
  $(".lightbox__close", lb).addEventListener("click", closeLb);
  $(".lightbox__prev", lb).addEventListener("click", function () { showPhoto(current - 1); });
  $(".lightbox__next", lb).addEventListener("click", function () { showPhoto(current + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showPhoto(current - 1);
    if (e.key === "ArrowRight") showPhoto(current + 1);
  });
  var touchX = null; // swipe on phones
  lb.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showPhoto(current + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ---------- Timings (uses the salon's own time zone) ---------- */
  var tz = S.timezone || "Asia/Kolkata";
  function salonNow() {
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
      var get = function (t) { return (parts.find(function (p) { return p.type === t; }) || {}).value; };
      return { day: get("weekday"), mins: (+get("hour")) * 60 + (+get("minute")) };
    } catch (e) {
      var d = new Date();
      return { day: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d.getDay()], mins: d.getHours() * 60 + d.getMinutes() };
    }
  }
  var toMins = function (t) { var p = String(t).split(":"); return (+p[0]) * 60 + (+p[1] || 0); };
  var fmt = function (t) {
    var m = toMins(t), h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + (mm ? ":" + String(mm).padStart(2, "0") : "") + " " + ap;
  };
  var isClosed = function (h) { return !h.open || String(h.open).toLowerCase() === "closed"; };
  var now = salonNow();
  var hours = S.hours || [];
  $("#hoursTable tbody").innerHTML = hours.map(function (h) {
    var today = h.day === now.day;
    return '<tr class="' + (today ? "is-today" : "") + '"><td>' + esc(h.day) + (today ? '<span class="today-tag">Today</span>' : "") + "</td>" +
      "<td" + (isClosed(h) && !today ? ' class="closed"' : "") + ">" + (isClosed(h) ? "Closed" : fmt(h.open) + " – " + fmt(h.close)) + "</td></tr>";
  }).join("");
  var todayH = hours.find(function (h) { return h.day === now.day; });
  var st = $("#openStatus");
  if (todayH && !isClosed(todayH) && now.mins >= toMins(todayH.open) && now.mins < toMins(todayH.close)) {
    st.textContent = "Open now · closes at " + fmt(todayH.close); st.classList.add("status--open");
  } else {
    st.textContent = "Closed now"; st.classList.add("status--closed");
  }

  /* ---------- Location ---------- */
  $("#mapFrame").src = "https://maps.google.com/maps?q=" + encodeURIComponent(S.mapsQuery || fullAddress) + "&z=16&output=embed";
  $("#mapFrame").title = "Map showing " + S.name;
  $("#directionsBtn").href = S.mapsLink || ("https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(fullAddress));

  /* ---------- Contact & social ---------- */
  var so = S.social || {};
  var links = [
    { href: telLink, icon: "i-phone", label: "Call " + S.phone, cls: "" },
    { href: $("[data-wa]").href, icon: "i-wa", label: "WhatsApp", cls: "social--wa", ext: true },
    so.instagram && { href: so.instagram, icon: "i-ig", label: "Instagram", ext: true },
    so.youtube && { href: so.youtube, icon: "i-yt", label: "YouTube", ext: true },
    so.facebook && { href: so.facebook, icon: "i-fb", label: "Facebook", ext: true },
    S.email && { href: "mailto:" + S.email, icon: "i-mail", label: "Email " + S.email }
  ].filter(Boolean);
  $("#contactLinks").innerHTML = links.map(function (l) {
    return '<a class="social ' + (l.cls || "") + '" href="' + esc(l.href) + '" aria-label="' + esc(l.label) + '" title="' + esc(l.label) + '"' +
      (l.ext ? ' target="_blank" rel="noopener"' : "") + '><svg aria-hidden="true"><use href="#' + l.icon + '"/></svg></a>';
  }).join("");

  /* ---------- Footer ---------- */
  $("#copyright").textContent = "© " + new Date().getFullYear() + " " + S.name + ". All rights reserved.";
  if (S.credit && S.credit.name) {
    $("#credit").innerHTML = "Website by " + (S.credit.url ? '<a href="' + esc(S.credit.url) + '" target="_blank" rel="noopener">' + esc(S.credit.name) + "</a>" : esc(S.credit.name));
  }

  if (S.demoNotice) {
    $("#demoNotice").textContent = S.demoNotice;
    $("#demoNotice").hidden = false;
  }

  /* ---------- SEO: meta + LocalBusiness JSON-LD ---------- */
  var setMeta = function (attr, key, val) {
    if (!val) return;
    var m = $("meta[" + attr + '="' + key + '"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute(attr, key); document.head.appendChild(m); }
    m.setAttribute("content", val);
  };
  setMeta("name", "description", S.description);
  setMeta("property", "og:title", S.name + " | " + S.tagline);
  setMeta("property", "og:description", S.description);
  if (S.siteUrl) setMeta("property", "og:url", S.siteUrl);

  var dayCode = { Monday: "Mo", Tuesday: "Tu", Wednesday: "We", Thursday: "Th", Friday: "Fr", Saturday: "Sa", Sunday: "Su" };
  var abs = function (p) { return S.siteUrl ? S.siteUrl.replace(/\/$/, "") + "/" + p : p; };
  var ld = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: S.name,
    description: S.description,
    image: abs(S.ogImage || S.heroImage),
    telephone: S.phone,
    email: S.email || undefined,
    url: S.siteUrl || undefined,
    priceRange: S.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: [a.street, a.area].filter(Boolean).join(", "),
      addressLocality: a.city, addressRegion: a.state, postalCode: a.pincode, addressCountry: a.country
    },
    geo: S.geo ? { "@type": "GeoCoordinates", latitude: S.geo.lat, longitude: S.geo.lng } : undefined,
    hasMap: S.mapsLink,
    openingHours: hours.filter(function (h) { return !isClosed(h); }).map(function (h) { return dayCode[h.day] + " " + h.open + "-" + h.close; }),
    sameAs: [so.instagram, so.youtube, so.facebook].filter(Boolean),
    makesOffer: (S.services || []).map(function (s) {
      return { "@type": "Offer", itemOffered: { "@type": "Service", name: s.name }, price: s.price, priceCurrency: "INR" };
    })
  };
  var ldTag = document.createElement("script");
  ldTag.type = "application/ld+json";
  ldTag.textContent = JSON.stringify(ld);
  document.head.appendChild(ldTag);

  /* ---------- Booking form ---------- */
  if (S.bookingForm !== false) setupBooking();

  function setupBooking() {
    var modal = $("#booking"), form = $("#bookingForm");
    var nameIn = $("#bkName"), svcIn = $("#bkService"), noteIn = $("#bkNote");
    var daysEl = $("#bkDays"), slotsEl = $("#bkSlots"), errEl = $("#bkError");
    var services = S.services || [];
    var step = Number(S.slotMinutes) || 30;
    var ahead = Number(S.bookingDays) || 14;
    var LEAD = 30; // earliest slot today is at least this many minutes from now
    var WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var days = [], dayIdx = -1, slotMin = null, lastFocus = null, pendingUrl = null;
    var confirmEl = $("#bkConfirm");

    svcIn.innerHTML = '<option value="">Choose a service</option>' + services.map(function (sv, i) {
      return '<option value="' + i + '">' + esc(sv.name) + " · " + (sv.from ? "from " : "") + esc(money(sv.price)) + "</option>";
    }).join("");

    var mm = function (m) { return Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0"); };

    function salonToday() { // today's date in the salon's time zone, as a UTC timestamp
      try {
        var p = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()).split("-");
        return Date.UTC(+p[0], +p[1] - 1, +p[2]);
      } catch (e) {
        var d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
      }
    }

    function buildDays() {
      var base = salonToday(), nowM = salonNow().mins;
      days = [];
      for (var i = 0; i < ahead; i++) {
        var dt = new Date(base + i * 864e5);
        var h = hours.find(function (x) { return x.day === WEEK[dt.getUTCDay()]; });
        var slots = [];
        if (h && !isClosed(h)) {
          for (var m = toMins(h.open); m + step <= toMins(h.close); m += step) {
            if (i === 0 && m < nowM + LEAD) continue;
            slots.push(m);
          }
        }
        days.push({ dt: dt, slots: slots, closed: !h || isClosed(h) });
      }
    }

    function renderDays() {
      daysEl.innerHTML = days.map(function (d, i) {
        var label = i === 0 ? "Today" : i === 1 ? "Tmrw" : WEEK[d.dt.getUTCDay()].slice(0, 3);
        var aria = WEEK[d.dt.getUTCDay()] + " " + d.dt.getUTCDate() + " " + MON[d.dt.getUTCMonth()] + (d.slots.length ? "" : d.closed ? ", closed" : ", no slots left");
        return '<button type="button" class="day" data-i="' + i + '" aria-pressed="' + (i === dayIdx) + '" aria-label="' + aria + '"' + (d.slots.length ? "" : " disabled") + ">" +
          '<span class="day__wd">' + label + '</span><span class="day__d">' + d.dt.getUTCDate() + '</span><span class="day__m">' + MON[d.dt.getUTCMonth()] + "</span></button>";
      }).join("");
    }

    function renderSlots() {
      var d = days[dayIdx];
      if (!d) { slotsEl.innerHTML = '<p class="slots__empty">Pick a date first.</p>'; return; }
      slotsEl.innerHTML = d.slots.map(function (m) {
        return '<button type="button" class="slot" data-m="' + m + '" aria-pressed="' + (m === slotMin) + '">' + fmt(mm(m)) + "</button>";
      }).join("");
    }

    function selectDay(i) {
      dayIdx = i; slotMin = null;
      $$(".day", daysEl).forEach(function (b) { b.setAttribute("aria-pressed", +b.dataset.i === i); });
      renderSlots();
    }

    daysEl.addEventListener("click", function (e) {
      var b = e.target.closest(".day"); if (b && !b.disabled) { selectDay(+b.dataset.i); errEl.textContent = ""; }
    });
    slotsEl.addEventListener("click", function (e) {
      var b = e.target.closest(".slot"); if (!b) return;
      slotMin = +b.dataset.m; errEl.textContent = "";
      $$(".slot", slotsEl).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    });

    function openBooking(serviceIndex) {
      lastFocus = document.activeElement;
      buildDays();
      dayIdx = days.findIndex(function (d) { return d.slots.length; });
      slotMin = null;
      renderDays(); renderSlots();
      if (serviceIndex != null && serviceIndex !== "") svcIn.value = serviceIndex;
      errEl.textContent = "";
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      var sel = $(".day[aria-pressed=true]", daysEl);
      if (sel) sel.scrollIntoView({ block: "nearest", inline: "center" });
      setTimeout(function () { (nameIn.value ? svcIn : nameIn).focus({ preventScroll: true }); }, 50);
    }
    function closeBooking() {
      modal.hidden = true;
      confirmEl.hidden = true;
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    }

    $$("[data-close]", modal).forEach(function (b) { b.addEventListener("click", closeBooking); });
    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      var inConfirm = !confirmEl.hidden;
      if (e.key === "Escape") { if (inConfirm) closeConfirm(); else closeBooking(); }
      if (e.key === "Tab") { // keep keyboard focus inside the open box
        var f = $$("button:not(:disabled), input, select, textarea", inConfirm ? confirmEl : form);
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    // "Book Now" / "Book this" buttons open the form instead of WhatsApp
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-book]"); if (!b) return;
      e.preventDefault();
      openBooking(b.dataset.service);
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = nameIn.value.trim(), sv = services[svcIn.value], d = days[dayIdx];
      if (!name) { errEl.textContent = "Please enter your name."; nameIn.focus(); return; }
      if (!sv) { errEl.textContent = "Please choose a service."; svcIn.focus(); return; }
      if (!d) { errEl.textContent = "Please pick a date."; return; }
      if (slotMin === null) { errEl.textContent = "Please pick a time."; slotsEl.scrollIntoView({ block: "nearest" }); return; }

      var dateTxt = WEEK[d.dt.getUTCDay()].slice(0, 3) + ", " + d.dt.getUTCDate() + " " + MON[d.dt.getUTCMonth()] + " " + d.dt.getUTCFullYear();
      var lines = [
        // *text* shows as bold in WhatsApp
        "Hi *" + S.name + "*! I'd like to book an appointment.",
        "",
        "*Name:* " + name,
        "*Service:* " + sv.name + " (" + (sv.from ? "from " : "") + money(sv.price) + ")",
        "*Date:* " + dateTxt,
        "*Time:* " + fmt(mm(slotMin))
      ];
      var note = noteIn.value.trim();
      if (note) lines.push("*Note:* " + note);
      lines.push("", "Please confirm my slot. Thank you!");

      pendingUrl = waLink(lines.join("\n"));
      var rows = [["Name", name], ["Service", sv.name], ["Date", dateTxt], ["Time", fmt(mm(slotMin))]];
      if (note) rows.push(["Note", note]);
      $("#cfSummary").innerHTML = rows.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("");
      confirmEl.hidden = false;
      $("#cfBook").focus({ preventScroll: true });
    });

    // Review step: Cancel goes back to the form, Book Now opens WhatsApp
    function closeConfirm() {
      confirmEl.hidden = true;
      $(".booking__actions .btn--wa", form).focus({ preventScroll: true });
    }
    $("#cfCancel").addEventListener("click", closeConfirm);
    confirmEl.addEventListener("click", function (e) { if (e.target === confirmEl) closeConfirm(); });
    $("#cfBook").addEventListener("click", function () {
      if (!pendingUrl) return;
      var win = window.open(pendingUrl, "_blank");
      if (win) win.opener = null; else window.location.href = pendingUrl;
      confirmEl.hidden = true;
      closeBooking();
    });
  }

  /* ---------- Nav ---------- */
  var nav = $("#nav"), toggle = $("#navToggle"), menu = $("#navMenu");
  var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 40); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  function setMenu(open) {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", function () { setMenu(!menu.classList.contains("is-open")); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });

  /* ---------- Scroll reveal + counters ---------- */
  function countUp(el) {
    var target = +el.dataset.count, suffix = el.dataset.suffix || "";
    if (reduceMotion) { el.textContent = target + suffix; return; }
    var start = null, dur = 1400;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var reveals = $$(".reveal"), counters = $$("[data-count]");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
    counters.forEach(countUp);
    return;
  }
  // stagger cards that sit in the same grid
  $$(".services__grid, .offers__grid, .gallery__grid").forEach(function (grid) {
    Array.prototype.forEach.call(grid.children, function (c, i) { c.style.transitionDelay = Math.min(i % 3, 2) * 0.08 + "s"; });
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-visible");
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  reveals.forEach(function (el) { io.observe(el); });

  var co = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { countUp(en.target); co.unobserve(en.target); } });
  }, { threshold: 0.5 });
  counters.forEach(function (el) { co.observe(el); });
})();
