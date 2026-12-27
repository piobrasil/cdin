/* =========================================================================
   CDIN — M4 • Teorema do Impulso Linear (3 Bancadas HiDPI + Animações)
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;
  var st = {
    b1: { m: 12, vi: 4.5, vf: 0, dt: 0.18, forma: 'tri' },
    b2: { m: 70, vkmh: 54, dtRig: 0.02, dtAir: 0.12 },
    b3: { m: 0.5, vi: 20, vf: -15, dt: 0.02 }
  };
  var active = 'pulso';

  function drawB1() {
    var sc = L.setupCanvas('cv-m4-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    var dp = b.m * (b.vf - b.vi), J = Math.abs(dp), Fm = J / b.dt;
    var fat = b.forma === 'ret' ? 1 : (b.forma === 'sen' ? Math.PI / 2 : 2), Fp = Fm * fat;
    L.drawHeader(ctx, '1. Perfil F(t) vs. Tempo de Impacto', 'Área = Impulso J = |Δp| = ' + L.fmt(J, 1) + ' N·s', T, w);
    var N = 140, vals = [], tMax = Math.max(b.dt * 1.35, 0.45);
    for (var i = 0; i <= N; i++) {
      var t = (i / N) * tMax;
      if (t > b.dt) { vals.push(0); continue; }
      var u = t / b.dt;
      vals.push(b.forma === 'ret' ? Fp : b.forma === 'sen' ? Fp * Math.sin(Math.PI * u) : (u <= 0.5 ? Fp * 2 * u : Fp * 2 * (1 - u)));
    }
    var gp = L.drawPlot(ctx, 76, 62, 844, 276, { T: T, vals: vals, min: 0, max: Math.max(Fp * 1.2, 200), color: T.primary, fill: 'rgba(154,52,18,0.20)', title: 'Força F(t) [N] — Pico = ' + L.fmt(Fp, 0) + ' N (' + L.fmt(fat, 2) + '× Fm)', xLabel: 'Tempo t (0 a ' + L.fmt(tMax, 2) + ' s)' });
    ctx.strokeStyle = T.accent; ctx.lineWidth = 2.6; ctx.setLineDash([7, 4]);
    ctx.beginPath(); ctx.moveTo(76, gp.ty(Fm)); ctx.lineTo(76 + (b.dt / tMax) * 844, gp.ty(Fm)); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = T.accent; ctx.font = '800 12px ui-monospace, monospace'; ctx.textAlign = 'left';
    ctx.fillText('F méd = ' + L.fmt(Fm, 0) + ' N', 86, gp.ty(Fm) - 10);
    L.wm(ctx, w, h);
    L.setText('m4-b1-m-v', b.m + ' kg'); L.setText('m4-b1-vi-v', L.fmt(b.vi, 1) + ' m/s');
    L.setText('m4-b1-vf-v', L.fmt(b.vf, 1) + ' m/s'); L.setText('m4-b1-dt-v', L.fmt(b.dt, 2) + ' s');
    L.setText('k-m4-j', L.fmt(J, 1) + ' N·s'); L.setText('k-m4-fm', L.fmt(Fm, 0) + ' N'); L.setText('k-m4-fp', L.fmt(Fp, 0) + ' N');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m4-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var v = b.vkmh / 3.6, J = b.m * v, fR = J / b.dtRig, fA = J / b.dtAir;
    L.drawHeader(ctx, '2. Comparativo Direto: Sem Airbag vs. Com Airbag', 'Mesmo impulso J = ' + L.fmt(J, 0) + ' N·s', T, w);
    var tMax = Math.max(b.dtAir * 1.25, 0.14), N = 160, vsR = [], vsA = [];
    for (var i = 0; i <= N; i++) {
      var t = (i / N) * tMax;
      vsR.push(t <= b.dtRig ? (2 * fR) * (1 - Math.abs(2 * t / b.dtRig - 1)) : 0);
      vsA.push(t <= b.dtAir ? (2 * fA) * (1 - Math.abs(2 * t / b.dtAir - 1)) : 0);
    }
    var gp = L.drawPlot(ctx, 84, 62, 836, 276, { T: T, vals: vsR, min: 0, max: Math.max(2 * fR * 1.1, 1000), color: T.danger, fill: 'rgba(220,38,38,0.20)', title: 'Sem airbag (vermelho) vs. Com airbag (verde) — F(t) [N]', xLabel: 'Tempo t (s)' });
    ctx.fillStyle = 'rgba(21,128,61,0.24)'; ctx.strokeStyle = T.ok; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(gp.tx(0), gp.ty(0));
    for (var j = 0; j <= N; j++) ctx.lineTo(gp.tx(j), gp.ty(vsA[j]));
    ctx.lineTo(gp.tx(N), gp.ty(0)); ctx.closePath(); ctx.fill(); ctx.stroke();
    L.wm(ctx, w, h);
    L.setText('m4-b2-v-v', b.vkmh + ' km/h'); L.setText('m4-b2-dt-v', L.fmt(b.dtAir, 2) + ' s');
    L.setText('k-m4-fr', L.fmt(fR / 1000, 1) + ' kN (' + L.fmt(fR / (b.m * 9.81), 0) + ' g)');
    L.setText('k-m4-fa', L.fmt(fA / 1000, 1) + ' kN (' + L.fmt(fA / (b.m * 9.81), 1) + ' g)');
    L.setText('k-m4-red', L.fmt(fR / fA, 1) + '× menor!');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m4-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    var jPar = b.m * b.vi, jReb = b.m * Math.abs(b.vf - b.vi), fReb = jReb / b.dt;
    L.drawHeader(ctx, '3. Efeito Vetorial do Rebote na Parede', 'Impulso com inversão de sentido vs. parada', T, w);
    ctx.fillStyle = T.gridMajor; ctx.strokeStyle = T.axis; ctx.lineWidth = 2.5;
    ctx.fillRect(720, 74, 42, 260); ctx.strokeRect(720, 74, 42, 260);
    // Chegada
    ctx.fillStyle = T.primary; ctx.beginPath(); ctx.arc(170, 134, 22, 0, Math.PI * 2); ctx.fill();
    L.drawArrow(ctx, 200, 134, 680, 134, T.primary, 4, 'p_i = +' + L.fmt(b.m * b.vi, 1) + ' kg·m/s', { offY: -20 });
    // Volta
    ctx.fillStyle = b.vf < 0 ? T.ok : T.accent; ctx.beginPath(); ctx.arc(170, 254, 22, 0, Math.PI * 2); ctx.fill();
    var xEnd = 680 + (b.vf < 0 ? -480 * Math.min(1, Math.abs(b.vf) / 25) : 0);
    L.drawArrow(ctx, 680, 254, Math.min(660, xEnd), 254, T.ok, 4, 'p_f = ' + L.fmt(b.m * b.vf, 1) + ' kg·m/s', { offY: -20 });
    ctx.fillStyle = T.danger; ctx.font = '800 14px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('|J(rebote)| = ' + L.fmt(jReb, 2) + ' N·s  (' + L.fmt(jReb / Math.max(0.01, jPar), 2) + '× maior que parar!)', 410, 344);
    L.wm(ctx, w, h);
    L.setText('m4-b3-m-v', L.fmt(b.m, 2) + ' kg'); L.setText('m4-b3-vi-v', b.vi + ' m/s'); L.setText('m4-b3-vf-v', b.vf + ' m/s');
    L.setText('k-m4-jpar', L.fmt(jPar, 2) + ' N·s'); L.setText('k-m4-jreb', L.fmt(jReb, 2) + ' N·s'); L.setText('k-m4-freb', L.fmt(fReb, 0) + ' N');
  }

  function drawActive() { if (active === 'pulso') drawB1(); else if (active === 'airbag') drawB2(); else drawB3(); }
  function bind(id, obj, k) { var e = document.getElementById(id); if (e) { e.addEventListener('input', function () { obj[k] = e.tagName === 'SELECT' ? e.value : parseFloat(e.value); drawActive(); }); e.addEventListener('change', function () { obj[k] = e.tagName === 'SELECT' ? e.value : parseFloat(e.value); drawActive(); }); } }
  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m4-b1-m', st.b1, 'm'); bind('m4-b1-vi', st.b1, 'vi'); bind('m4-b1-vf', st.b1, 'vf'); bind('m4-b1-dt', st.b1, 'dt'); bind('m4-b1-forma', st.b1, 'forma');
    bind('m4-b2-v', st.b2, 'vkmh'); bind('m4-b2-dt', st.b2, 'dtAir');
    bind('m4-b3-m', st.b3, 'm'); bind('m4-b3-vi', st.b3, 'vi'); bind('m4-b3-vf', st.b3, 'vf');
    ['1', '2', '3'].forEach(function (n) { var b = document.getElementById('m4-b' + n + '-png'); if (b) b.addEventListener('click', function () { L.exportPng('cv-m4-b' + n, 'cdin-m4-lab' + n + '.png'); }); });
    L.bindAnims(window.CDIN_ANIMS_M4); L.observeTheme(drawActive); drawActive();
  });
})();
