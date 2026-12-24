// Port of `compare` in scripts/pw.py (ABurakk/paywall-expert, MIT). Same maths, same thresholds.
(function (g) {
  function cdf(x) { // normal CDF, series near 0 and continued fraction in the tails
    var a = Math.abs(x), pdf = Math.exp(-a * a / 2) / Math.sqrt(2 * Math.PI), up, i;
    if (a > 38) up = 0;
    else if (a < 3) { var t = a, s = a; for (i = 1; i < 120; i++) { t *= a * a / (2 * i + 1); s += t; } up = 0.5 - s * pdf; }
    else { var f = 0; for (i = 120; i > 0; i--) f = i / (a + f); up = pdf / (a + f); }
    return x > 0 ? 1 - up : up;
  }
  g.compareTest = function (n1, k1, v1, n2, k2, v2) {
    var p1 = k1 / n1, p2 = k2 / n2, pool = (k1 + k2) / (n1 + n2);
    var se0 = Math.sqrt(pool * (1 - pool) * (1 / n1 + 1 / n2));
    var pc = se0 ? 2 * (1 - cdf(Math.abs(p2 - p1) / se0)) : 1;
    var r1 = p1 * v1, p = p2 * v2, d = p - r1;
    var se = Math.sqrt(v1 * v1 * p1 * (1 - p1) / n1 + v2 * v2 * p2 * (1 - p2) / n2);
    var lo = d - 1.96 * se, hi = d + 1.96 * se;
    var small = Math.min(k1, k2, n1 - k1, n2 - k2) < 25, verdict, need = null;
    if (small) verdict = 'SMALL'; else if (lo > 0) verdict = 'SHIP'; else if (hi < 0) verdict = 'ROLL BACK'; else verdict = 'HOLD';
    if (((lo <= 0 && hi >= 0) || small) && d && se) {
      var m = Math.pow((1.96 + 0.84) * se / d, 2);
      if (m > 1) need = [Math.ceil(n1 * m), Math.ceil(n2 * m)];
    }
    return { p1: p1, p2: p2, pc: pc, r1: r1, r2: p, d: d, lo: lo, hi: hi, chance: se ? cdf(d / se) : null, verdict: verdict, need: need };
  };
})(typeof window === 'undefined' ? globalThis : window);
