/* witthandel.de – the live brand demo (09.12.2026). The example report on the brand page can be played with: type your
   brand, switch the month, compare "before" (many sellers, a price war) with "with Witthandel" (one partner, a stable
   price). Every number here is FICTITIOUS and fixed in this file – nothing is looked up, nothing is sent, no cookies.
   The button below carries the brand you typed into the free brand-check form. */
(function () {
  var root = document.getElementById("demo"); if (!root) return;
  var de = (root.dataset.lang || "de") === "de";
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var T = de ? {
    months: ["August", "September", "Oktober"], brand: "Beispielmarke", yours: "Ihre Marke",
    k: ["Absatz", "Umsatz", "Händler", "Preis"], vsPrev: " ggü. Vormonat", war: "Preiskampf",
    sellersAfter: "nur wir", sellersBefore: "bieten Ihre Marke an", priceAfter: "stabil auf UVP", priceBefore: "unter UVP",
    chart: "Verkaufspreis je Tag", products: ["250 ml", "3er-Pack", "Nachfüller"],
    watchAfter: "Marktbeobachtung: 2 unautorisierte Angebote gefunden und Ihnen gemeldet",
    watchBefore: function (n) { return n + " Händler bieten Ihre Marke an – 5 davon unter UVP"; }, cta: "Diesen Bericht für "
  } : {
    months: ["August", "September", "October"], brand: "Example brand", yours: "your brand",
    k: ["Units", "Revenue", "Sellers", "Price"], vsPrev: " vs last month", war: "price war",
    sellersAfter: "only us", sellersBefore: "sell your brand", priceAfter: "stable at RRP", priceBefore: "below RRP",
    chart: "Selling price per day", products: ["250 ml", "pack of 3", "refill"],
    watchAfter: "Market watch: 2 unauthorised offers found and reported to you",
    watchBefore: function (n) { return n + " sellers offer your brand – 5 of them below RRP"; }, cta: "Request this report for "
  };
  // fictitious example numbers: [units, revenue €, sellers, price vs RRP %] per month, before / with Witthandel
  var DATA = { 1: [[1022, 14880, 1, 0], [1088, 16140, 1, 0], [1284, 18420, 1, 0]],
               0: [[610, 8120, 14, -18], [640, 8430, 15, -21], [655, 8610, 14, -19]] };
  var SPLIT = [.48, .30, .22];
  var st = { m: 2, v: 1, brand: "" };
  var $ = function (k) { return root.querySelector('[data-d="' + k + '"]'); };
  var fmt = function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); };
  function count(el, to, suffix) { if (!el) return; var from = +(el.dataset.n || 0); el.dataset.n = to;
    if (still) { el.textContent = fmt(to) + (suffix || ""); return; }
    var t0 = performance.now(); (function step(t) { var k = Math.min(1, (t - t0) / 650), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(from + (to - from) * e) + (suffix || ""); if (k < 1) requestAnimationFrame(step); })(t0); }
  function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function chart() { var r = rnd(7 + st.m * 13 + st.v * 101), pts = [], y = st.v ? 52 : 46;
    for (var i = 0; i <= 30; i++) {
      if (st.v) y = 52 + (r() - .5) * 5;                        // one partner: the price holds
      else { y += (r() - .45) * 22; if (r() < .12) y += 26; y = Math.max(30, Math.min(128, y)); }   // many sellers: it slides
      pts.push([i * 20, y]); }
    var d = pts.map(function (p, i) { return (i ? "L" : "M") + p[0] + "," + p[1].toFixed(1); }).join(" ");
    var paths = root.querySelectorAll(".r-chart path");
    if (paths[0]) paths[0].setAttribute("d", d + " L600,150 L0,150 Z");
    if (paths[1]) { paths[1].setAttribute("d", d); paths[1].setAttribute("class", st.v ? "" : "war"); }
    var uvp = root.querySelector(".r-uvp"); if (uvp) uvp.setAttribute("y1", 52), uvp.setAttribute("y2", 52); }
  function draw() {
    var x = DATA[st.v][st.m], prev = st.m ? DATA[st.v][st.m - 1] : null, name = st.brand || T.brand;
    $("month").textContent = T.months[st.m];
    $("brand").textContent = name; $("brand2").textContent = st.brand || T.yours;
    count($("k0"), x[0]); count($("k1"), x[1], " €"); count($("k2"), x[2]);
    var p = $("k3"); p.textContent = st.v ? "±0 %" : x[3] + " %"; p.className = st.v ? "" : "bad";
    var pct = prev ? Math.round((x[0] - prev[0]) / prev[0] * 100) : null;
    $("k0s").textContent = pct == null ? "" : (pct >= 0 ? "▲ " : "▼ ") + Math.abs(pct) + " %" + T.vsPrev; $("k0s").className = pct >= 0 ? "up" : "";
    $("k1s").textContent = st.v ? "" : T.war;
    $("k2s").textContent = st.v ? T.sellersAfter : T.sellersBefore; $("k2s").className = st.v ? "up" : "bad";
    $("k3s").textContent = st.v ? T.priceAfter : T.priceBefore; $("k3s").className = st.v ? "up" : "bad";
    root.querySelectorAll(".r-rows div").forEach(function (row, i) {
      var u = i < 2 ? Math.round(x[0] * SPLIT[i]) : x[0] - Math.round(x[0] * SPLIT[0]) - Math.round(x[0] * SPLIT[1]);   // adds up to the total
      row.querySelector("span").textContent = name + " · " + T.products[i];
      row.querySelector("i").style.setProperty("--w", Math.round(SPLIT[i] / SPLIT[0] * 100 * (st.v ? 1 : .55)) + "%");
      count(row.querySelector("b"), u); });
    var w = root.querySelector(".r-watch"); w.classList.toggle("bad", !st.v);
    w.querySelector("[data-d=watch]").textContent = st.v ? T.watchAfter : T.watchBefore(x[2]);
    root.querySelector(".report").classList.toggle("before", !st.v);
    chart(); }
  root.querySelectorAll(".demo-seg button").forEach(function (b) { b.addEventListener("click", function () {
    var g = b.parentNode.dataset.g; st[g] = +b.dataset[g];
    b.parentNode.querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); draw(); }); });
  var inp = document.getElementById("demo-brand");
  inp.addEventListener("input", function () { st.brand = inp.value.replace(/[<>]/g, "").trim().slice(0, 40); draw(); });
  root.querySelector(".demo-cta").addEventListener("click", function (e) {
    var form = document.querySelector(".bc-form"); if (!form) return; e.preventDefault();
    var f = form.querySelector('[name="brand"]'); if (f && st.brand) f.value = st.brand;
    form.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "center" });
    setTimeout(function () { var m = form.querySelector(st.brand ? '[name="email"]' : '[name="brand"]'); if (m) m.focus({ preventScroll: true }); }, still ? 0 : 600); });
  draw();
})();
