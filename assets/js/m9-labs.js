/* =========================================================================
   CDIN — M9 • Torque, 2ª Lei & Energia na Rotação (3 Bancadas HiDPI)
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;
  var st = {
    b1: { m: 4, Mp: 8, R: 0.30, ang: 0, run: true },
    b2: { r: 0.6, F: 80, theta: 60 },
    b3: { P: 5000, rpm: 1800 }
  };
  var active = 'polia', lastTs = 0;

  function drawB1() {
    var sc = L.setupCanvas('cv-m9-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    var g = 9.81, I = 0.5 * b.Mp * b.R * b.R, a = (b.m * g) / (b.m + 0.5 * b.Mp);
    var alpha = a / b.R, tr = b.m * (g - a), tau = tr * b.R;
    L.drawHeader(ctx, '1. Polia Real com Bloco Suspenso (Στ = I·α)', 'a = mg / (m + M_p/2) = ' + L.fmt(a, 2) + ' m/s²', T, w);
    var cx = 290, cy = 148, Rpx = 78;
    L.drawWheel(ctx, cx, cy, Rpx, b.ang, T.primary, false, 'Polia M=' + b.Mp + ' kg', T);
    ctx.strokeStyle = T.axis; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.moveTo(cx + Rpx, cy); ctx.lineTo(cx + Rpx, 286); ctx.stroke();
    L.drawBlock(ctx, cx + Rpx - 28, 286, 56, 44, T.accent, b.m + ' kg', T);
    L.drawArrow(ctx, cx + Rpx, 330, cx + Rpx, 378, T.danger, 3, 'P=' + L.fmt(b.m * g, 0) + 'N', { offX: 46 });
    L.drawArrow(ctx, cx + Rpx, 286, cx + Rpx, 232, T.ok, 3, 'T=' + L.fmt(tr, 0) + 'N', { offX: 46 });

    ctx.fillStyle = T.dark ? '#1B2A47' : '#F8FAFC'; ctx.strokeStyle = T.border; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(530, 82, 380, 244, 12); ctx.fill(); ctx.stroke();
    var h9 = L.emDesafioOculto('cv-m9-b1');
    var rows = [
      ['Inércia polia (½MR²)', L.fmt(I, 3) + ' kg·m²', T.primary],
      ['Aceleração linear a', h9 ? '??? m/s²' : L.fmt(a, 2) + ' m/s²', T.accent],
      ['Aceleração angular α', h9 ? '??? rad/s²' : L.fmt(alpha, 2) + ' rad/s²', T.primary],
      ['Tração no cabo T', h9 ? '??? N' : L.fmt(tr, 2) + ' N', T.ok],
      ['Torque na polia (T·R)', h9 ? '??? N·m' : L.fmt(tau, 2) + ' N·m', T.danger],
      ['Comparação ideal (I=0)', '9,81 m/s² (queda livre)', T.textSec]
    ];
    ctx.font = '700 12.5px ui-monospace, monospace';
    rows.forEach(function (r, idx) {
      ctx.fillStyle = T.textSec; ctx.textAlign = 'left'; ctx.fillText(r[0], 552, 122 + idx * 32);
      ctx.fillStyle = r[2]; ctx.textAlign = 'right'; ctx.fillText(r[1], 888, 122 + idx * 32);
    });
    L.wm(ctx, w, h);
    L.setText('m9-b1-m-v', b.m + ' kg'); L.setText('m9-b1-mp-v', b.Mp + ' kg'); L.setText('m9-b1-r-v', L.fmt(b.R, 2) + ' m');
    L.setText('k-m9-a', L.fmt(a, 2) + ' m/s²'); L.setText('k-m9-al', L.fmt(alpha, 2) + ' rad/s²'); L.setText('k-m9-t', L.fmt(tr, 1) + ' N');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m9-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var rad = (b.theta * Math.PI) / 180, Fp = b.F * Math.sin(rad), tau = b.r * Fp;
    L.drawHeader(ctx, '2. Braço de Alavanca & Decomposição: τ = r·F·sen(θ)', 'Máximo em θ = 90°', T, w);
    var px = 150, py = 232, bx = px + b.r * 360;
    ctx.fillStyle = T.dark ? '#1E293B' : '#FFF7ED'; ctx.strokeStyle = T.primary; ctx.lineWidth = 3;
    ctx.fillRect(px, py - 12, bx - px, 24); ctx.strokeRect(px, py - 12, bx - px, 24);
    ctx.fillStyle = T.axis; ctx.beginPath(); ctx.arc(px, py, 10, 0, Math.PI * 2); ctx.fill();
    L.drawArrow(ctx, bx, py, bx + 110 * Math.cos(rad), py - 110 * Math.sin(rad), T.primary, 3.6, 'F=' + b.F + 'N', { offX: 16, offY: -12 });
    L.drawArrow(ctx, bx, py, bx, py - 110 * Math.sin(rad), T.ok, 3.2, 'F_⊥=' + L.fmt(Fp, 1) + 'N', { offX: -48 });

    var N = 90, vs = [];
    for (var i = 0; i <= N; i++) vs.push(b.r * b.F * Math.sin((i / N) * Math.PI));
    var gp = L.drawPlot(ctx, 560, 74, 356, 244, { T: T, vals: vs, min: 0, max: b.r * b.F * 1.15, color: T.primary, title: 'τ(θ) = r·F·sen(θ) [N·m]', xLabel: 'Ângulo θ (0° a 180°)' });
    ctx.fillStyle = T.accent; ctx.beginPath(); ctx.arc(560 + (b.theta / 180) * 356, gp.ty(tau), 7, 0, Math.PI * 2); ctx.fill();
    L.wm(ctx, w, h);
    L.setText('m9-b2-r-v', L.fmt(b.r, 2) + ' m'); L.setText('m9-b2-f-v', b.F + ' N'); L.setText('m9-b2-th-v', b.theta + '°');
    L.setText('k-m9-fp', L.fmt(Fp, 1) + ' N'); L.setText('k-m9-tau', L.fmt(tau, 2) + ' N·m'); L.setText('k-m9-tmax', L.fmt(b.r * b.F, 2) + ' N·m');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m9-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    var om = (2 * Math.PI * b.rpm) / 60, tau = b.P / om;
    L.drawHeader(ctx, '3. Curva de Motor Ideal: P = τ · ω = constante', 'P = ' + L.fmt(b.P / 1000, 1) + ' kW', T, w);
    var N = 100, vs = [], rMin = 300, rMax = 4000;
    for (var i = 0; i <= N; i++) { var r = rMin + (i / N) * (rMax - rMin); vs.push(b.P / ((2 * Math.PI * r) / 60)); }
    var gp = L.drawPlot(ctx, 76, 62, 844, 276, { T: T, vals: vs, min: 0, max: vs[0] * 1.1, color: T.primary, fill: 'rgba(154,52,18,0.14)', title: 'Torque disponível τ(N) [N·m] em potência fixa', xLabel: 'Rotação N (300 a 4000 rpm)' });
    var xP = 76 + ((b.rpm - rMin) / (rMax - rMin)) * 844;
    ctx.fillStyle = T.accent; ctx.beginPath(); ctx.arc(xP, gp.ty(tau), 8, 0, Math.PI * 2); ctx.fill();
    L.wm(ctx, w, h);
    L.setText('m9-b3-p-v', L.fmt(b.P / 1000, 1) + ' kW'); L.setText('m9-b3-rpm-v', b.rpm + ' rpm');
    L.setText('k-m9-w', L.fmt(om, 1) + ' rad/s'); L.setText('k-m9-tm', L.fmt(tau, 2) + ' N·m'); L.setText('k-m9-cv', L.fmt(b.P / 735.5, 2) + ' cv');
  }

  function drawActive() { if (active === 'polia') drawB1(); else if (active === 'alavanca') drawB2(); else drawB3(); }
  function loop(ts) {
    if (!lastTs) lastTs = ts; var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (active === 'polia' && st.b1.run) { st.b1.ang += 2.2 * dt; drawB1(); }
    requestAnimationFrame(loop);
  }
  function bind(id, obj, k) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); drawActive(); }); }
  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m9-b1-m', st.b1, 'm'); bind('m9-b1-mp', st.b1, 'Mp'); bind('m9-b1-r', st.b1, 'R');
    bind('m9-b2-r', st.b2, 'r'); bind('m9-b2-f', st.b2, 'F'); bind('m9-b2-th', st.b2, 'theta');
    bind('m9-b3-p', st.b3, 'P'); bind('m9-b3-rpm', st.b3, 'rpm');
    var pl = document.getElementById('m9-b1-play'); if (pl) pl.addEventListener('click', function () { st.b1.run = !st.b1.run; pl.textContent = st.b1.run ? '⏸ Pausar' : '▶ Girar'; });
    ['1', '2', '3'].forEach(function (n) { var b = document.getElementById('m9-b' + n + '-png'); if (b) b.addEventListener('click', function () { L.exportPng('cv-m9-b' + n, 'cdin-m9-lab' + n + '.png'); }); });
    L.bindAnims(window.CDIN_ANIMS_M9); L.observeTheme(drawActive); drawActive(); requestAnimationFrame(loop);
  });
})();
