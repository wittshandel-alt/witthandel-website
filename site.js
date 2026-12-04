/* witthandel.de (03.12.2026): cards come in gently as you scroll, and the example report can be touched – point at the
   chart for the day's units (fictitious numbers, like the rest of the example). No cookies, no tracking, nothing sent. */
(function () {
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || still) return;
  document.documentElement.classList.add("js");
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".rv, .report").forEach(function (el) { io.observe(el); });

  var rep = document.querySelector(".report"), svg = rep && rep.querySelector(".r-chart");
  if (!svg) return;
  var line = svg.querySelectorAll("path")[1], d = line ? line.getAttribute("d") : "";
  var pts = (d.match(/-?\d+(?:\.\d+)?,-?\d+(?:\.\d+)?/g) || []).map(function (p) { var a = p.split(","); return [+a[0], +a[1]]; });
  if (pts.length < 2) return;
  var tip = document.createElement("span"), dot = document.createElement("span");
  tip.className = "r-tip"; dot.className = "r-dot"; rep.append(tip, dot);
  var de = (document.documentElement.lang || "de").indexOf("de") === 0;
  function at(clientX) {
    var r = svg.getBoundingClientRect(), x = (clientX - r.left) / r.width * 600;
    var i = Math.max(0, Math.min(pts.length - 1, Math.round(x / (600 / (pts.length - 1)))));
    var p = pts[i], rr = rep.getBoundingClientRect();
    var left = r.left - rr.left + p[0] / 600 * r.width, top = r.top - rr.top + p[1] / 150 * r.height;
    var units = Math.round(28 + (150 - p[1]) * 0.45);   // the example's own shape, fictitious
    dot.style.left = tip.style.left = left + "px"; dot.style.top = tip.style.top = top + "px";
    tip.textContent = (de ? "Tag " : "Day ") + (i + 1) + " · " + units + (de ? " verkauft" : " sold");
    tip.classList.add("on"); dot.classList.add("on");
  }
  function off() { tip.classList.remove("on"); dot.classList.remove("on"); }
  svg.addEventListener("pointermove", function (e) { at(e.clientX); });
  svg.addEventListener("pointerleave", off);
  svg.addEventListener("touchend", function () { setTimeout(off, 1200); }, { passive: true });
})();
