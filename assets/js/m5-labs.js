/* =========================================================================
   CDIN — M5 • Rotação de Partículas (3 Bancadas HiDPI + Animações)
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;
  var st = {
    b1: { r: 0.18, rpm: 60, alpha: 2, th: 0.6, run: true },
    b2: { rpm: 1800 },
    b3: { omega: 40, r1: 0.10, r2: 0.25 }
  };
  var active = 'centrif', lastTs = 0;

  function drawB1() {
    var sc = L.setupCanvas('cv-m5-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    var f = b.rpm / 60, om = 2 * Math.PI * f, v = om * b.r, ac = om * om * b.r, at = b.alpha * b.r;
    L.drawHeader(ctx, '1. Vetores no Movimento Circular: v, a_c, a_t e a_res', 'SP • Centrífuga de Laboratório', T, w);
    var cx = 290, cy = 216, R = Math.min(130, 52 + b.r * 130);
    ctx.strokeStyle = T.gridMajor; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(cx - R - 30, cy); ctx.lineTo(cx + R + 30, cy); ctx.moveTo(cx, cy - R - 30); ctx.lineTo(cx, cy + R + 30); ctx.stroke();
    ctx.strokeStyle = T.axis; ctx.lineWidth = 2.4; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);

    var px = cx + R * Math.cos(b.th), py = cy - R * Math.sin(b.th);
    var urx = Math.cos(b.th), ury = -Math.sin(b.th), utx = -Math.sin(b.th), uty = -Math.cos(b.th);
    ctx.strokeStyle = T.textSec; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();
    var vL = Math.min(90, Math.max(24, v * 28)), acL = Math.min(95, Math.max(22, Math.sqrt(ac) * 14)), atL = Math.min(72, Math.abs(at) * 20);
    L.drawArrow(ctx, px, py, px + utx * vL, py + uty * vL, T.primary, 3, 'v', { offX: 12, offY: -10 });
    L.drawArrow(ctx, px, py, px - urx * acL, py - ury * acL, T.ok, 3, 'a_c', { offX: -12, offY: -10 });
    if (Math.abs(at) > 0.05) {
      var sg = at >= 0 ? 1 : -1;
      L.drawArrow(ctx, px, py, px + sg * utx * atL, py + sg * uty * atL, T.accent, 2.8, 'a_t', { offX: -14, offY: 12 });
      L.drawArrow(ctx, px, py, px - urx * acL + sg * utx * atL, py - ury * acL + sg * uty * atL, T.danger, 2.6, 'a_res');
    }
    ctx.fillStyle = T.primary; ctx.beginPath(); ctx.arc(px, py, 10, 0, Math.PI * 2); ctx.fill();

    // Quadro lateral
    ctx.fillStyle = T.dark ? '#1B2A47' : '#F8FAFC'; ctx.strokeStyle = T.border; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(548, 72, 370, 272, 12); ctx.fill(); ctx.stroke();
    var h5 = L.emDesafioOculto('cv-m5-b1');
    var rows = [
      ['Velocidade angular ω', h5 ? '??? rad/s' : L.fmt(om, 2) + ' rad/s', T.primary],
      ['Frequência / Período', L.fmt(f, 2) + ' Hz / ' + L.fmt(1 / Math.max(0.01, f), 2) + ' s', T.text],
      ['Velocidade linear v', h5 ? '??? m/s' : L.fmt(v, 2) + ' m/s', T.primary],
      ['Acel. centrípeta a_c', h5 ? '??? m/s²' : L.fmt(ac, 2) + ' m/s²', T.ok],
      ['Força g equivalente', h5 ? '??? g' : L.fmt(ac / 9.81, 1) + ' g', T.ok],
      ['Acel. tangencial a_t', L.fmt(at, 2) + ' m/s²', T.accent],
      ['|a_res| = √(a_c²+a_t²)', h5 ? '??? m/s²' : L.fmt(Math.hypot(ac, at), 2) + ' m/s²', T.danger]
    ];
    ctx.font = '700 12.5px ui-monospace, monospace';
    rows.forEach(function (r, i) {
      ctx.fillStyle = T.textSec; ctx.textAlign = 'left'; ctx.fillText(r[0], 570, 114 + i * 32);
      ctx.fillStyle = r[2]; ctx.textAlign = 'right'; ctx.fillText(r[1], 896, 114 + i * 32);
    });
    L.wm(ctx, w, h);
    L.setText('m5-b1-r-v', L.fmt(b.r, 2) + ' m'); L.setText('m5-b1-rpm-v', b.rpm + ' rpm'); L.setText('m5-b1-a-v', L.fmt(b.alpha, 1) + ' rad/s²');
    L.setText('k-m5-w', L.fmt(om, 2) + ' rad/s'); L.setText('k-m5-v', L.fmt(v, 2) + ' m/s'); L.setText('k-m5-ac', L.fmt(ac / 9.81, 1) + ' g');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m5-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, rpm = st.b2.rpm;
    var f = rpm / 60, om = 2 * Math.PI * f, period = f > 0 ? 1 / f : 0;
    L.drawHeader(ctx, '2. Tacômetro Industrial: RPM ↔ Hz ↔ rad/s', 'Conversão instantânea para o SI', T, w);
    var cx = 480, cy = 286, R = 175, frac = Math.min(1, rpm / 6000);
    ctx.lineWidth = 28; ctx.lineCap = 'round';
    ctx.strokeStyle = T.gridMajor; ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = frac > 0.75 ? T.danger : frac > 0.45 ? T.accent : T.ok;
    ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, Math.PI + frac * Math.PI); ctx.stroke();
    var ang = Math.PI + frac * Math.PI;
    ctx.strokeStyle = T.primary; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + (R - 22) * Math.cos(ang), cy + (R - 22) * Math.sin(ang)); ctx.stroke();
    ctx.fillStyle = T.axis; ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = T.text; ctx.font = '900 30px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(rpm + ' rpm', cx, cy + 56);
    ctx.fillStyle = T.primary; ctx.font = '800 18px ui-monospace, monospace';
    ctx.fillText('f = ' + L.fmt(f, 1) + ' Hz   |   ω = ' + L.fmt(om, 1) + ' rad/s   |   T = ' + L.fmt(period, 4) + ' s', cx, cy + 92);
    L.wm(ctx, w, h);
    L.setText('m5-b2-rpm-v', rpm + ' rpm');
    L.setText('k-m5-f', L.fmt(f, 2) + ' Hz'); L.setText('k-m5-om2', L.fmt(om, 1) + ' rad/s'); L.setText('k-m5-T', L.fmt(period, 4) + ' s');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m5-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    L.drawHeader(ctx, '3. Perfil Radial: v(r) = ω·r e a_c(r) = ω²·r', 'Mesma velocidade angular ω = ' + b.omega + ' rad/s', T, w);
    var N = 80, rM = 0.5, vs = [], acs = [];
    for (var i = 0; i <= N; i++) { var r = (i / N) * rM; vs.push(b.omega * r); acs.push(b.omega * b.omega * r); }
    var g1 = L.drawPlot(ctx, 64, 62, 410, 260, { T: T, vals: vs, color: T.primary, title: 'v(r) = ω·r [m/s] (linear)', xLabel: 'Raio r (0 a 0,50 m)' });
    ctx.fillStyle = T.ok; ctx.beginPath(); ctx.arc(64 + (b.r1 / rM) * 410, g1.ty(b.omega * b.r1), 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = T.accent; ctx.beginPath(); ctx.arc(64 + (b.r2 / rM) * 410, g1.ty(b.omega * b.r2), 7, 0, Math.PI * 2); ctx.fill();
    var g2 = L.drawPlot(ctx, 520, 62, 406, 260, { T: T, vals: acs, color: T.danger, title: 'a_c(r) = ω²·r [m/s²]', xLabel: 'Raio r (0 a 0,50 m)' });
    ctx.fillStyle = T.ok; ctx.beginPath(); ctx.arc(520 + (b.r1 / rM) * 406, g2.ty(b.omega * b.omega * b.r1), 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = T.accent; ctx.beginPath(); ctx.arc(520 + (b.r2 / rM) * 406, g2.ty(b.omega * b.omega * b.r2), 7, 0, Math.PI * 2); ctx.fill();
    L.wm(ctx, w, h);
    L.setText('m5-b3-w-v', b.omega + ' rad/s'); L.setText('m5-b3-r1-v', L.fmt(b.r1, 2) + ' m'); L.setText('m5-b3-r2-v', L.fmt(b.r2, 2) + ' m');
    L.setText('k-m5-v1', L.fmt(b.omega * b.r1, 2) + ' m/s'); L.setText('k-m5-v2', L.fmt(b.omega * b.r2, 2) + ' m/s');
    L.setText('k-m5-raz', L.fmt(b.r2 / b.r1, 2) + '×');
  }

  function drawActive() { if (active === 'centrif') drawB1(); else if (active === 'taco') drawB2(); else drawB3(); }
  function loop(ts) {
    if (!lastTs) lastTs = ts; var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (st.b1.run && active === 'centrif') { st.b1.th += Math.min(6, Math.max(0.5, (st.b1.rpm / 60) * 1.5)) * dt; drawB1(); }
    requestAnimationFrame(loop);
  }
  function bind(id, obj, k) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); drawActive(); }); }
  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m5-b1-r', st.b1, 'r'); bind('m5-b1-rpm', st.b1, 'rpm'); bind('m5-b1-a', st.b1, 'alpha');
    bind('m5-b2-rpm', st.b2, 'rpm');
    bind('m5-b3-w', st.b3, 'omega'); bind('m5-b3-r1', st.b3, 'r1'); bind('m5-b3-r2', st.b3, 'r2');
    var pl = document.getElementById('m5-b1-play'); if (pl) pl.addEventListener('click', function () { st.b1.run = !st.b1.run; pl.textContent = st.b1.run ? '⏸ Pausar' : '▶ Girar'; });
    ['1', '2', '3'].forEach(function (n) { var b = document.getElementById('m5-b' + n + '-png'); if (b) b.addEventListener('click', function () { L.exportPng('cv-m5-b' + n, 'cdin-m5-lab' + n + '.png'); }); });
    L.bindAnims(window.CDIN_ANIMS_M5); L.observeTheme(drawActive); drawActive(); requestAnimationFrame(loop);
  });
})();
