/* =========================================================================
   CDIN — M2 • Método Gráfico por Partes (3 Bancadas HiDPI + Animações)
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;
  var st = {
    b1: { v0: 10, a1: 4, a2: 0, a3: -6 },
    b2: { v0: 70, a1: -10, a2: -4 },
    b3: { t: 4 }
  };
  var active = 'partes';

  function drawB1() {
    var sc = L.setupCanvas('cv-m2-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    L.drawHeader(ctx, '1. Integração Gráfica por Partes: a–t → v–t → s–t', 'Estágios: 0–5 s | 5–10 s | 10–15 s', T, w);
    var N = 240, dt = 15 / N, aV = [], vV = [], sV = [], v = b.v0, s = 0, d = 0;
    for (var i = 0; i <= N; i++) {
      var t = i * dt, a = t <= 5 ? b.a1 : (t <= 10 ? b.a2 : b.a3);
      aV.push(a); vV.push(v); sV.push(s);
      if (i < N) { var vn = v + a * dt; var ds = 0.5 * (v + vn) * dt; s += ds; d += Math.abs(ds); v = vn; }
    }
    L.drawPlot(ctx, 64, 54, 862, 86, { T: T, vals: aV, color: T.ok, fill: 'rgba(21,128,61,0.18)', title: 'a–t [m/s²] — Área = Δv' });
    L.drawPlot(ctx, 64, 168, 862, 86, { T: T, vals: vV, color: T.accent, fill: 'rgba(217,119,6,0.18)', title: 'v–t [m/s] — Inclinação = a | Área = Δs' });
    L.drawPlot(ctx, 64, 282, 862, 86, { T: T, vals: sV, color: T.primary, title: 's–t [m] — Inclinação = v', xLabel: '0 s → 5 s → 10 s → 15 s' });
    L.wm(ctx, w, h);
    L.setText('m2-b1-v0-v', b.v0 + ' m/s'); L.setText('m2-b1-a1-v', L.fmt(b.a1, 1));
    L.setText('m2-b1-a2-v', L.fmt(b.a2, 1)); L.setText('m2-b1-a3-v', L.fmt(b.a3, 1));
    L.setText('k-m2-v15', L.fmt(vV[N], 1) + ' m/s'); L.setText('k-m2-ds', L.fmt(sV[N], 1) + ' m'); L.setText('k-m2-d', L.fmt(d, 1) + ' m');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m2-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    L.drawHeader(ctx, '2. Pouso de Aeronave em Dois Estágios', 'SP1 • Pista regional útil: 400 m', T, w);
    var v5 = Math.max(5, b.v0 + b.a1 * 5), s1 = 0.5 * (b.v0 + v5) * 5;
    var t2 = v5 > 5 ? (v5 - 5) / Math.abs(b.a2) : 0, tTot = 5 + t2;
    var s2 = 0.5 * (v5 + 5) * t2, sTot = s1 + s2;
    var N = 120, vs = [], ss = [];
    for (var i = 0; i <= N; i++) {
      var t = (i / N) * tTot;
      if (t <= 5) { vs.push(Math.max(5, b.v0 + b.a1 * t)); ss.push(b.v0 * t + 0.5 * b.a1 * t * t); }
      else { var dt = t - 5; vs.push(Math.max(5, v5 + b.a2 * dt)); ss.push(s1 + v5 * dt + 0.5 * b.a2 * dt * dt); }
    }
    var hide = L.emDesafioOculto('cv-m2-b2');
    L.drawPlot(ctx, 64, 62, 410, 260, { T: T, vals: vs, min: 0, max: b.v0 * 1.1, color: T.accent, fill: 'rgba(217,119,6,0.18)', title: hide ? 'v(t) até 5 m/s (t\' = ??? s)' : 'v(t) até 5 m/s (t\' = ' + L.fmt(tTot, 2) + ' s)', xLabel: 'Tempo t (s)' });
    var gpS = L.drawPlot(ctx, 520, 62, 406, 260, { T: T, vals: ss, min: 0, max: Math.max(sTot, 440) * 1.08, color: hide ? T.primary : (sTot <= 400 ? T.ok : T.danger), title: 'Distância de pista consumida [m]', xLabel: 'Tempo t (s)' });
    ctx.strokeStyle = T.danger; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(520, gpS.ty(400)); ctx.lineTo(926, gpS.ty(400)); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = T.danger; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'left'; ctx.fillText('Limite: 400 m', 528, gpS.ty(400) - 8);
    L.wm(ctx, w, h);
    L.setText('m2-b2-v0-v', b.v0 + ' m/s'); L.setText('m2-b2-a1-v', L.fmt(b.a1, 1) + ' m/s²'); L.setText('m2-b2-a2-v', L.fmt(b.a2, 1) + ' m/s²');
    L.setText('k-m2-tp', L.fmt(tTot, 2) + ' s'); L.setText('k-m2-pista', L.fmt(sTot, 1) + ' m'); L.setText('k-m2-hom', sTot <= 400 ? 'HOMOLOGADO' : 'EXCEDE 400 m');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m2-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, tSel = st.b3.t;
    L.drawHeader(ctx, '3. Tangente & Concavidade: s(t) = −t³ + 12t² − 24t', 'Arraste t para ver a inclinação v(t)', T, w);
    var sF = function (t) { return -t * t * t + 12 * t * t - 24 * t + 40; };
    var vF = function (t) { return -3 * t * t + 24 * t - 24; };
    var aF = function (t) { return -6 * t + 24; };
    var N = 160, sV = [];
    for (var i = 0; i <= N; i++) sV.push(sF((i / N) * 8));
    var gp = L.drawPlot(ctx, 64, 58, 862, 276, { T: T, vals: sV, color: T.primary, title: 'Posição s(t) [m] — Ponto de inflexão em t = 4,0 s (a = 0)', xLabel: 'Tempo t (0 a 8 s)' });
    var iSel = Math.round((tSel / 8) * N), x0 = gp.tx(iSel), y0 = gp.ty(sF(tSel)), sl = vF(tSel);
    var yScale = 276 / (gp.max - gp.min), xScale = 862 / 8;
    var dx = 1.0;
    ctx.strokeStyle = T.accent; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x0 - dx * xScale, y0 + sl * dx * yScale); ctx.lineTo(x0 + dx * xScale, y0 - sl * dx * yScale); ctx.stroke();
    ctx.fillStyle = T.accent; ctx.beginPath(); ctx.arc(x0, y0, 7, 0, Math.PI * 2); ctx.fill();
    L.wm(ctx, w, h);
    L.setText('m2-b3-t-v', L.fmt(tSel, 2) + ' s');
    L.setText('k-m2-vtan', L.fmt(sl, 1) + ' m/s'); L.setText('k-m2-atan', L.fmt(aF(tSel), 1) + ' m/s²');
    L.setText('k-m2-conc', aF(tSel) > 0.1 ? '∪ (para cima)' : aF(tSel) < -0.1 ? '∩ (para baixo)' : 'Inflexão (a = 0)');
  }

  function drawActive() { if (active === 'partes') drawB1(); else if (active === 'aviao') drawB2(); else drawB3(); }
  function bind(id, obj, k) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); drawActive(); }); }
  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m2-b1-v0', st.b1, 'v0'); bind('m2-b1-a1', st.b1, 'a1'); bind('m2-b1-a2', st.b1, 'a2'); bind('m2-b1-a3', st.b1, 'a3');
    bind('m2-b2-v0', st.b2, 'v0'); bind('m2-b2-a1', st.b2, 'a1'); bind('m2-b2-a2', st.b2, 'a2');
    bind('m2-b3-t', st.b3, 't');
    ['1', '2', '3'].forEach(function (n) { var b = document.getElementById('m2-b' + n + '-png'); if (b) b.addEventListener('click', function () { L.exportPng('cv-m2-b' + n, 'cdin-m2-lab' + n + '.png'); }); });
    L.bindAnims(window.CDIN_ANIMS_M2); L.observeTheme(drawActive); drawActive();
  });
})();
