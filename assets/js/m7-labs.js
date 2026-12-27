/* =========================================================================
   CDIN — M7 • Momento de Inércia de Massa (3 Bancadas HiDPI + Animações)
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;
  var st = {
    b1: { M: 10, R: 0.4, tau: 8 },
    b2: { ang: 25, t: 0, run: false },
    b3: { m1: 2, r1: 0.3, m2: 4, r2: 0.6 }
  };
  var active = 'geom', lastTs = 0;

  function drawB1() {
    var sc = L.setupCanvas('cv-m7-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1, MR2 = b.M * b.R * b.R;
    L.drawHeader(ctx, '1. Comparador de Momento de Inércia I, Raio k e α = τ/I', 'Mesma massa M e raio R', T, w);
    var shapes = [
      { n: 'Esfera maciça (2/5 MR²)', c: 0.4, cor: T.ok },
      { n: 'Disco / cilindro (1/2 MR²)', c: 0.5, cor: T.primary },
      { n: 'Casca esférica (2/3 MR²)', c: 2 / 3, cor: T.accent },
      { n: 'Anel / tubo fino (1·MR²)', c: 1.0, cor: T.danger }
    ];
    shapes.forEach(function (s, i) {
      var y = 78 + i * 74, I = s.c * MR2, k = Math.sqrt(s.c) * b.R, a = b.tau / I;
      ctx.fillStyle = T.text; ctx.font = '800 13px -apple-system, sans-serif'; ctx.textAlign = 'right';
      ctx.fillText(s.n, 260, y + 18);
      var h71 = L.emDesafioOculto('cv-m7-b1');
      ctx.fillStyle = T.textSec; ctx.font = '600 11px ui-monospace, monospace';
      ctx.fillText(h71 ? 'k = ??? m' : 'k = ' + L.fmt(k, 3) + ' m', 260, y + 36);
      ctx.fillStyle = T.gridMajor; ctx.fillRect(280, y + 6, 420, 32);
      ctx.fillStyle = s.cor; ctx.fillRect(280, y + 6, 420 * s.c, 32);
      ctx.fillStyle = T.text; ctx.font = '800 12px ui-monospace, monospace'; ctx.textAlign = 'left';
      ctx.fillText(h71 ? 'I = ??? kg·m²  |  α = ??? rad/s²' : 'I = ' + L.fmt(I, 2) + ' kg·m²  |  α = ' + L.fmt(a, 1) + ' rad/s²', 716, y + 26);
    });
    L.wm(ctx, w, h);
    L.setText('m7-b1-m-v', b.M + ' kg'); L.setText('m7-b1-r-v', L.fmt(b.R, 2) + ' m'); L.setText('m7-b1-tau-v', b.tau + ' N·m');
    L.setText('k-m7-iesf', L.fmt(0.4 * MR2, 2) + ' kg·m²'); L.setText('k-m7-idisc', L.fmt(0.5 * MR2, 2) + ' kg·m²'); L.setText('k-m7-ian', L.fmt(MR2, 2) + ' kg·m²');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m7-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var g = 9.81, sn = Math.sin((b.ang * Math.PI) / 180), Lramp = 5.0;
    L.drawHeader(ctx, '2. Corrida no Plano Inclinado (Rolamento Puro)', 'Independente de M e R — vence o menor fator c!', T, w);
    var runners = [
      { n: '1º Esfera (c=2/5)', c: 0.4, cor: T.ok, y0: 108 },
      { n: '2º Disco (c=1/2)', c: 0.5, cor: T.primary, y0: 198 },
      { n: '3º Anel (c=1)', c: 1.0, cor: T.danger, y0: 288 }
    ];
    runners.forEach(function (r) {
      var a = (g * sn) / (1 + r.c), s = Math.min(Lramp, 0.5 * a * b.t * b.t);
      ctx.strokeStyle = T.border; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(190, r.y0 + 26); ctx.lineTo(890, r.y0 + 26); ctx.stroke();
      ctx.fillStyle = r.cor; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'right';
      ctx.fillText(r.n, 174, r.y0 + 10);
      var x = 210 + (s / Lramp) * 650, ang = s / 0.25;
      L.drawWheel(ctx, x, r.y0, 24, ang, r.cor, false, '', T);
      ctx.fillStyle = T.textSec; ctx.font = '700 11px ui-monospace, monospace'; ctx.textAlign = 'left';
      ctx.fillText(L.emDesafioOculto('cv-m7-b2') ? 'a=??? m/s²' : 'a=' + L.fmt(a, 2) + ' m/s²', x + 32, r.y0 + 4);
    });
    L.wm(ctx, w, h);
    L.setText('m7-b2-ang-v', b.ang + '°');
    L.setText('k-m7-aesf', L.fmt((g * sn) / 1.4, 2) + ' m/s²'); L.setText('k-m7-adisc', L.fmt((g * sn) / 1.5, 2) + ' m/s²'); L.setText('k-m7-aan', L.fmt((g * sn) / 2.0, 2) + ' m/s²');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m7-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    var I1 = b.m1 * b.r1 * b.r1, I2 = b.m2 * b.r2 * b.r2, It = I1 + I2, k = Math.sqrt(It / (b.m1 + b.m2));
    L.drawHeader(ctx, '3. Sistema de Partículas: I = Σ mᵢ rᵢ²', 'Observe o peso quadrático de r²!', T, w);
    var cx = 480, cy = 198, scPx = 300;
    ctx.strokeStyle = T.axis; ctx.lineWidth = 3; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(cx, 54); ctx.lineTo(cx, 352); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = T.text; ctx.font = '800 12px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.fillText('Eixo de rotação', cx, 46);
    var x1 = cx - b.r1 * scPx, x2 = cx + b.r2 * scPx;
    ctx.strokeStyle = T.border; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x1, cy); ctx.lineTo(x2, cy); ctx.stroke();
    ctx.fillStyle = T.ok; ctx.beginPath(); ctx.arc(x1, cy, 16 + b.m1 * 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.fillText(b.m1 + 'kg', x1, cy + 4);
    ctx.fillStyle = T.primary; ctx.beginPath(); ctx.arc(x2, cy, 16 + b.m2 * 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.fillText(b.m2 + 'kg', x2, cy + 4);
    var h73 = L.emDesafioOculto('cv-m7-b3');
    ctx.fillStyle = T.text; ctx.font = '800 13px ui-monospace, monospace';
    ctx.fillText(h73 ? 'I₁ = ??? kg·m²' : 'I₁ = ' + L.fmt(I1, 2) + ' kg·m²', (x1 + cx) / 2, cy + 46);
    ctx.fillText(h73 ? 'I₂ = ??? kg·m²' : 'I₂ = ' + L.fmt(I2, 2) + ' kg·m²', (x2 + cx) / 2, cy + 46);
    ctx.fillStyle = T.primary; ctx.font = '800 15px ui-monospace, monospace';
    ctx.fillText(h73 ? 'I total = ??? kg·m²   |   Raio de giração k = ??? m' : 'I total = ' + L.fmt(It, 2) + ' kg·m²   |   Raio de giração k = ' + L.fmt(k, 3) + ' m', cx, 350);
    L.wm(ctx, w, h);
    L.setText('m7-b3-m1-v', b.m1 + ' kg'); L.setText('m7-b3-r1-v', L.fmt(b.r1, 2) + ' m');
    L.setText('m7-b3-m2-v', b.m2 + ' kg'); L.setText('m7-b3-r2-v', L.fmt(b.r2, 2) + ' m');
    L.setText('k-m7-it', L.fmt(It, 2) + ' kg·m²'); L.setText('k-m7-k', L.fmt(k, 3) + ' m'); L.setText('k-m7-p2', L.fmt((I2 / It) * 100, 0) + '%');
  }

  function drawActive() { if (active === 'geom') drawB1(); else if (active === 'rampa') drawB2(); else drawB3(); }
  function loop(ts) {
    if (!lastTs) lastTs = ts; var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (st.b2.run && active === 'rampa') { st.b2.t += dt; if (st.b2.t >= 2.8) { st.b2.t = 2.8; st.b2.run = false; L.setText('m7-b2-play', '▶ Largar'); } drawB2(); }
    requestAnimationFrame(loop);
  }
  function bind(id, obj, k, cb) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); if (cb) cb(); drawActive(); }); }
  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m7-b1-m', st.b1, 'M'); bind('m7-b1-r', st.b1, 'R'); bind('m7-b1-tau', st.b1, 'tau');
    bind('m7-b2-ang', st.b2, 'ang', function () { st.b2.t = 0; st.b2.run = false; });
    bind('m7-b3-m1', st.b3, 'm1'); bind('m7-b3-r1', st.b3, 'r1'); bind('m7-b3-m2', st.b3, 'm2'); bind('m7-b3-r2', st.b3, 'r2');
    var pl = document.getElementById('m7-b2-play'); if (pl) pl.addEventListener('click', function () { if (st.b2.t >= 2.8) st.b2.t = 0; st.b2.run = !st.b2.run; pl.textContent = st.b2.run ? '⏸ Pausar' : '▶ Largar'; });
    ['1', '2', '3'].forEach(function (n) { var b = document.getElementById('m7-b' + n + '-png'); if (b) b.addEventListener('click', function () { L.exportPng('cv-m7-b' + n, 'cdin-m7-lab' + n + '.png'); }); });
    L.bindAnims(window.CDIN_ANIMS_M7); L.observeTheme(drawActive); drawActive(); requestAnimationFrame(loop);
  });
})();
