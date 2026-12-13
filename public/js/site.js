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

  // ---------- archive search ----------
  var search = document.querySelector("[data-archive-search]");
  if (search) {
    var input = search.querySelector("input");
    var rows = Array.prototype.slice.call(document.querySelectorAll("[data-rows] tr"));
    var count = document.querySelector("[data-count]");
    var empty = document.querySelector("[data-empty]");
    function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim(); }
    function run() {
      var q = norm(input.value);
      var n = 0;
      rows.forEach(function (tr) {
        var hit = !q || norm(tr.dataset.search || "").indexOf(q) !== -1;
        tr.hidden = !hit;
        if (hit) n++;
      });
      if (count) count.textContent = n + " / " + rows.length;
      if (empty) empty.classList.toggle("show", n === 0);
    }
    search.addEventListener("submit", function (e) { e.preventDefault(); run(); });
    input.addEventListener("input", run);
    var q = new URLSearchParams(location.search).get("q");
    if (q) input.value = q;
    run();
  }
})();
