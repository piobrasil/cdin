/* =========================================================================
   CDIN — M1 • Cinemática de Partículas: Cálculo (3 Bancadas HiDPI)
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB;
  if (!L) return;
  var st = {
    b1: { c3: 1, c2: -4, c1: 3, tmax: 5 },
    b2: { v0: 3, s0: 7.5, c2: 1, c1: -8, c0: 16, tmax: 4 },
    b3: { v0: 70, k: 2 }
  };
  var active = 'deriv';

  function drawB1() {
    var sc = L.setupCanvas('cv-m1-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    L.drawHeader(ctx, '1. Derivação Polinomial: s(t) → v(t) → a(t)', 'Pontos vermelhos indicam inversão (v = 0)', T, w);
    var N = 240, dt = b.tmax / N, sV = [], vV = [], aV = [], dist = 0;
    for (var i = 0; i <= N; i++) {
      var t = i * dt;
      var s = b.c3 * t * t * t + b.c2 * t * t + b.c1 * t;
      var v = 3 * b.c3 * t * t + 2 * b.c2 * t + b.c1;
      var a = 6 * b.c3 * t + 2 * b.c2;
      sV.push(s); vV.push(v); aV.push(a);
      if (i > 0) dist += Math.abs(sV[i] - sV[i - 1]);
    }
    L.drawPlot(ctx, 64, 54, 862, 86, { T: T, vals: sV, color: T.primary, title: 's(t) = ' + L.fmt(b.c3, 1) + 't³ + (' + L.fmt(b.c2, 1) + ')t² + (' + L.fmt(b.c1, 1) + ')t [m]' });
    var gpV = L.drawPlot(ctx, 64, 168, 862, 86, { T: T, vals: vV, color: T.accent, title: 'v(t) = ds/dt [m/s]' });
    for (var j = 1; j <= N; j++) {
      if ((vV[j - 1] < 0 && vV[j] >= 0) || (vV[j - 1] > 0 && vV[j] <= 0)) {
        ctx.fillStyle = T.danger; ctx.beginPath(); ctx.arc(gpV.tx(j), gpV.ty(0), 6, 0, Math.PI * 2); ctx.fill();
      }
    }
    L.drawPlot(ctx, 64, 282, 862, 86, { T: T, vals: aV, color: T.ok, title: 'a(t) = dv/dt [m/s²]', xLabel: 't de 0 até ' + L.fmt(b.tmax, 1) + ' s' });
    L.wm(ctx, w, h);
    L.setText('m1-b1-c3-v', L.fmt(b.c3, 1)); L.setText('m1-b1-c2-v', L.fmt(b.c2, 1));
    L.setText('m1-b1-c1-v', L.fmt(b.c1, 1)); L.setText('m1-b1-t-v', L.fmt(b.tmax, 1) + ' s');
    L.setText('k-m1-ds', L.fmt(sV[N] - sV[0], 2) + ' m'); L.setText('k-m1-d', L.fmt(dist, 2) + ' m');
    L.setText('k-m1-vf', L.fmt(vV[N], 2) + ' m/s'); L.setText('k-m1-af', L.fmt(aV[N], 2) + ' m/s²');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m1-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    L.drawHeader(ctx, '2. Integração Sucessiva: a(t) = (t − 4)² → v(t) → s(t)', 'SP1 • Cinemática de Partículas', T, w);
    var N = 160, dt = b.tmax / N, aV = [], vV = [], sV = [];
    var v = b.v0, s = b.s0;
    for (var i = 0; i <= N; i++) {
      var t = i * dt, a = b.c2 * t * t + b.c1 * t + b.c0;
      aV.push(a); vV.push(v); sV.push(s);
      if (i < N) { var vN = v + a * dt; s += 0.5 * (v + vN) * dt; v = vN; }
    }
    L.drawPlot(ctx, 64, 58, 862, 86, { T: T, vals: aV, color: T.ok, fill: 'rgba(21,128,61,0.18)', title: 'a(t) = ' + L.fmt(b.c2, 1) + 't² + (' + L.fmt(b.c1, 1) + ')t + ' + L.fmt(b.c0, 1) + ' [m/s²] — Área = Δv' });
    L.drawPlot(ctx, 64, 172, 862, 86, { T: T, vals: vV, color: T.accent, fill: 'rgba(217,119,6,0.16)', title: 'v(t) = v₀ + ∫a(t)dt [m/s] — Área = Δs' });
    L.drawPlot(ctx, 64, 286, 862, 86, { T: T, vals: sV, color: T.primary, title: 's(t) = s₀ + ∫v(t)dt [m]', xLabel: 'Tempo t (s)' });
    L.wm(ctx, w, h);
    L.setText('m1-b2-v0-v', L.fmt(b.v0, 1) + ' m/s'); L.setText('m1-b2-s0-v', L.fmt(b.s0, 1) + ' m'); L.setText('m1-b2-c2-v', L.fmt(b.c2, 2));
    L.setText('k-m1-v4', L.fmt(vV[N], 2) + ' m/s'); L.setText('k-m1-s4', L.fmt(sV[N], 2) + ' m');
    L.setText('k-m1-lim', vV[N] <= 20 ? 'CONFORME (≤20)' : 'EXCEDE 20 m/s!');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m1-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    L.drawHeader(ctx, '3. Freio Magnético Variável: a(t) = −k·t', 'SP2 • Barreira de segurança em 100 m', T, w);
    var tp = Math.sqrt((2 * b.v0) / b.k), sp = b.v0 * tp - (b.k * tp * tp * tp) / 6;
    var N = 120, vs = [], ss = [];
    for (var i = 0; i <= N; i++) {
      var t = (i / N) * tp;
      vs.push(Math.max(0, b.v0 - 0.5 * b.k * t * t));
      ss.push(b.v0 * t - (b.k * t * t * t) / 6);
    }
    var hide = L.emDesafioOculto('cv-m1-b3');
    L.drawPlot(ctx, 64, 62, 410, 260, { T: T, vals: vs, min: 0, max: b.v0 * 1.1, color: T.accent, fill: 'rgba(217,119,6,0.16)', title: 'v(t) = v₀ − ½kt² [m/s]', xLabel: hide ? 't até parada (??? s)' : 't até parada (' + L.fmt(tp, 2) + ' s)' });
    var gpS = L.drawPlot(ctx, 520, 62, 406, 260, { T: T, vals: ss, min: 0, max: Math.max(sp, 120) * 1.12, color: hide ? T.primary : (sp <= 100 ? T.ok : T.danger), title: 's(t) [m] vs. Barreira em 100 m', xLabel: hide ? 't até parada (??? s)' : 't até parada (' + L.fmt(tp, 2) + ' s)' });
    ctx.strokeStyle = T.danger; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(520, gpS.ty(100)); ctx.lineTo(926, gpS.ty(100)); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = T.danger; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'left';
    ctx.fillText('Barreira: 100 m', 528, gpS.ty(100) - 8);
    L.wm(ctx, w, h);
    L.setText('m1-b3-v0-v', b.v0 + ' m/s'); L.setText('m1-b3-k-v', L.fmt(b.k, 1) + ' m/s³');
    L.setText('k-m1-tp', L.fmt(tp, 2) + ' s'); L.setText('k-m1-sp', L.fmt(sp, 1) + ' m');
    L.setText('k-m1-safe', sp <= 100 ? 'PARA ANTES!' : 'COLIDE! (+k)');
  }

  function drawActive() { if (active === 'deriv') drawB1(); else if (active === 'integ') drawB2(); else drawB3(); }
  function bind(id, obj, k) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); drawActive(); }); }
  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m1-b1-c3', st.b1, 'c3'); bind('m1-b1-c2', st.b1, 'c2'); bind('m1-b1-c1', st.b1, 'c1'); bind('m1-b1-t', st.b1, 'tmax');
    bind('m1-b2-v0', st.b2, 'v0'); bind('m1-b2-s0', st.b2, 's0'); bind('m1-b2-c2', st.b2, 'c2');
    bind('m1-b3-v0', st.b3, 'v0'); bind('m1-b3-k', st.b3, 'k');
    ['1', '2', '3'].forEach(function (n) { var b = document.getElementById('m1-b' + n + '-png'); if (b) b.addEventListener('click', function () { L.exportPng('cv-m1-b' + n, 'cdin-m1-lab' + n + '.png'); }); });
    L.bindAnims(window.CDIN_ANIMS_M1); L.observeTheme(drawActive); drawActive();
  });
})();
