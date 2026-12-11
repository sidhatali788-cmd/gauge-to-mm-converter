// Gauge to mm Converter — all maths runs locally in the popup.
// AWG diameter uses the standard AWG formula:
//   d (mm) = 0.127 * 92 ^ ((36 - n) / 39)
// Cross-checked against the site's own published values:
//   10 AWG = 2.588 mm, 12 AWG = 2.053 mm, 20 AWG = 0.812 mm.
"use strict";

function awgDiameterMm(n) {
  return 0.127 * Math.pow(92, (36 - n) / 39);
}
function areaMm2(d) {
  return Math.PI * Math.pow(d / 2, 2);
}
function fmt(n, dp) {
  return Number(n.toFixed(dp)).toString();
}

function showAwg() {
  const out = document.getElementById("awg-out");
  const n = Number(document.getElementById("awg").value);
  if (!Number.isInteger(n) || n < 0 || n > 40) {
    out.textContent = "Enter a whole AWG number from 0 to 40.";
    return;
  }
  const d = awgDiameterMm(n);
  out.innerHTML =
    "<b>" + fmt(d, 3) + " mm</b><br>" +
    "Diameter: " + fmt(d, 3) + " mm (" + fmt(d / 25.4, 4) + " in)<br>" +
    "Cross-section: " + fmt(areaMm2(d), 2) + " mm&sup2;";
}

function showMm() {
  const out = document.getElementById("mm-out");
  const d = Number(document.getElementById("mm").value);
  if (!(d > 0)) {
    out.textContent = "Enter a diameter in mm.";
    return;
  }
  let best = 0, bestDiff = Infinity;
  for (let n = 0; n <= 40; n++) {
    const diff = Math.abs(awgDiameterMm(n) - d);
    if (diff < bestDiff) { bestDiff = diff; best = n; }
  }
  out.innerHTML =
    "Nearest: <b>" + best + " AWG</b> (" + fmt(awgDiameterMm(best), 3) + " mm)<br>" +
    "Your size: " + fmt(d, 3) + " mm (" + fmt(d / 25.4, 4) + " in)";
}

function showInch() {
  const out = document.getElementById("inch-out");
  const v = Number(document.getElementById("inch").value);
  if (!(v >= 0)) {
    out.textContent = "Enter a value in inches.";
    return;
  }
  out.innerHTML = "<b>" + fmt(v * 25.4, 3) + " mm</b><br>" + fmt(v, 4) + " in &times; 25.4";
}

function showSoil() {
  const out = document.getElementById("soil-out");
  const l = Number(document.getElementById("soil-l").value);
  const w = Number(document.getElementById("soil-w").value);
  const dep = Number(document.getElementById("soil-d").value);
  if (!(l > 0 && w > 0 && dep > 0)) {
    out.textContent = "Enter length, width and depth.";
    return;
  }
  const cuFt = l * w * (dep / 12);
  const cuYd = cuFt / 27;
  out.innerHTML =
    "<b>" + fmt(cuYd, 2) + " cubic yards</b><br>" +
    fmt(cuFt, 2) + " cubic feet (" + fmt(l, 1) + " &times; " + fmt(w, 1) +
    " ft &times; " + fmt(dep, 1) + " in)";
}

function updateAll() { showAwg(); showMm(); showInch(); showSoil(); }

document.querySelectorAll(".tabs button").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".tabs button").forEach(function (b) { b.classList.remove("active"); });
    document.querySelectorAll(".panel").forEach(function (p) { p.classList.remove("active"); });
    btn.classList.add("active");
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
  });
});
document.querySelectorAll("input").forEach(function (el) {
  el.addEventListener("input", updateAll);
});
updateAll();
