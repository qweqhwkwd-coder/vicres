/* Site behaviour: mobile menu, request form, archive search. No dependencies. */
(function () {
  // ---------- mobile menu ----------
  var mbtn = document.querySelector("[data-menu]");
  var nav = document.getElementById("nav");
  if (mbtn && nav) {
    mbtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      mbtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) { nav.classList.remove("open"); mbtn.setAttribute("aria-expanded", "false"); }
    });
  }

  // ---------- request form ----------
  var form = document.querySelector("[data-request]");
  if (form) {
    var status = form.querySelector(".status");
    var btn = form.querySelector("button[type=submit]");
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setErr(input, bad) {
      var field = input.closest(".field");
      if (field) field.classList.toggle("has-err", bad);
      input.setAttribute("aria-invalid", bad ? "true" : "false");
      return bad;
    }
    function show(msg, isError, withEmail) {
      status.textContent = msg;
      if (withEmail) {
        var a = document.createElement("a");
        a.href = "mailto:" + form.dataset.email;
        a.textContent = form.dataset.email;
        status.appendChild(document.createTextNode(" "));
        status.appendChild(a);
        status.appendChild(document.createTextNode("."));
      }
      status.className = "status show" + (isError ? " error" : "");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var els = form.elements;
      var bad = false;
      bad = setErr(els.name, !els.name.value.trim()) || bad;
      bad = setErr(els.email, !emailRe.test(els.email.value.trim())) || bad;
      bad = setErr(els.who, !els.who.value.trim()) || bad;
      bad = setErr(els.consent, !els.consent.checked) || bad;
      if (bad) {
        show(form.dataset.check, true, false);
        var first = form.querySelector('[aria-invalid="true"]');
        if (first) first.focus();
        return;
      }

      var payload = {
        name: els.name.value, email: els.email.value, who: els.who.value,
        place: els.place.value, years: els.years.value, format: els.format.value,
        lang: els.lang.value, company: els.company.value, consent: els.consent.checked
      };
      var label = btn.textContent;
      btn.disabled = true;
      btn.textContent = form.dataset.sending;
      status.className = "status";

      fetch("/api/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .then(function (res) {
          if (res && res.ok) {
            form.reset();
            show(form.dataset.ok, false, false);
          } else {
            show(form.dataset.fail, true, true);
          }
        })
        .catch(function () { show(form.dataset.fail, true, true); })
        .then(function () { btn.disabled = false; btn.textContent = label; });
    });

    form.addEventListener("input", function (e) {
      var f = e.target.closest(".field");
      if (f && f.classList.contains("has-err")) setErr(e.target, false);
    });
  }

  function norm(s) { return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l").trim(); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  // ---------- archive: search across all cases ----------
  var gs = document.querySelector("[data-global-search]");
  if (gs) {
    var gIn = gs.querySelector("input");
    var hits = document.querySelector("[data-hits]");
    var list = document.querySelector("[data-hit-list]");
    var gCount = hits.querySelector("[data-count]");
    var gNone = hits.querySelector("[data-none]");
    var lang = gs.dataset.lang, base = gs.dataset.base, data = null, normed = null;
    function load() {
      if (data) return Promise.resolve(data);
      return fetch(gs.dataset.index).then(function (r) { return r.json(); }).then(function (d) {
        data = d; normed = d.rows.map(function (r) { return norm(r[3]); }); return d;
      });
    }
    function gRun() {
      var q = norm(gIn.value);
      if (q.length < 2) { hits.hidden = true; return; }
      load().then(function (d) {
        list.textContent = "";
        var n = 0;
        for (var i = 0; i < d.rows.length; i++) {
          if (normed[i].indexOf(q) === -1) continue;
          n++;
          if (n > 200) continue;
          var r = d.rows[i], c = d.cases[r[0]];
          var li = el("li"), a = el("a");
          a.href = base + c.slug + "/#r" + (r[1] + 1) + "-" + (r[2] + 1);
          a.appendChild(el("b", null, r[3]));
          a.appendChild(el("span", null, c.title[lang] + " — " + c.sections[r[1]][lang]));
          li.appendChild(a); list.appendChild(li);
        }
        gCount.textContent = gs.dataset.found + ": " + n;
        gNone.hidden = n > 0;
        hits.hidden = false;
      });
    }
    var gt;
    gIn.addEventListener("input", function () { clearTimeout(gt); gt = setTimeout(gRun, 200); });
    gs.addEventListener("submit", function (e) { e.preventDefault(); gRun(); });
    var gq = new URLSearchParams(location.search).get("q");
    if (gq) { gIn.value = gq; gRun(); }
  }

  // ---------- archive: search inside one case ----------
  var cs = document.querySelector("[data-case-search]");
  if (cs) {
    var cIn = cs.querySelector("input");
    var cCount = document.querySelector("[data-count]");
    var cNone = document.querySelector("[data-none]");
    var sections = Array.prototype.slice.call(document.querySelectorAll("[data-section]")).map(function (sec) {
      return { el: sec, rows: Array.prototype.slice.call(sec.querySelectorAll("tbody tr")).map(function (tr) { return [tr, norm(tr.dataset.search)]; }) };
    });
    function cRun() {
      var q = norm(cIn.value), n = 0;
      sections.forEach(function (s) {
        var k = 0;
        s.rows.forEach(function (p) { var hit = !q || p[1].indexOf(q) !== -1; p[0].hidden = !hit; if (hit) k++; });
        s.el.hidden = k === 0;
        n += k;
      });
      cCount.textContent = q ? cCount.dataset.found + ": " + n : "";
      cNone.hidden = !q || n > 0;
    }
    var ct;
    cIn.addEventListener("input", function () { clearTimeout(ct); ct = setTimeout(cRun, 150); });
    cs.addEventListener("submit", function (e) { e.preventDefault(); cRun(); });
  }

  // ---------- archive: scan viewer ----------
  var dlg = document.querySelector("[data-viewer]");
  if (dlg && dlg.showModal) {
    var urls = JSON.parse(dlg.dataset.urls), cur = 1;
    var img = dlg.querySelector("[data-viewer-img]"), cap = dlg.querySelector("[data-viewer-cap]"), open = dlg.querySelector("[data-viewer-open]");
    var label = dlg.getAttribute("aria-label");
    function show(n) {
      cur = Math.min(Math.max(n, 1), urls.length);
      img.src = urls[cur - 1];
      img.alt = label + " " + cur;
      cap.textContent = label + " " + cur + " / " + urls.length;
      open.href = urls[cur - 1];
    }
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[data-scan]");
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      show(+a.dataset.scan);
      dlg.showModal();
    });
    dlg.querySelector("[data-viewer-prev]").addEventListener("click", function () { show(cur - 1); });
    dlg.querySelector("[data-viewer-next]").addEventListener("click", function () { show(cur + 1); });
    dlg.querySelector("[data-viewer-close]").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", function (e) {
      var rtl = document.documentElement.dir === "rtl";
      if (e.key === "ArrowRight") show(cur + (rtl ? -1 : 1));
      if (e.key === "ArrowLeft") show(cur + (rtl ? 1 : -1));
    });
  }
})();
