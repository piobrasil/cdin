/* =========================================================================
   CDIN — M6 • Rotação de Corpos Rígidos & Transmissões (3 Bancadas HiDPI)
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;
  var st = {
    b1: { r1: 0.10, r2: 0.25, w1: 12, cruzada: false, t1: 0, t2: 0, run: true },
    b2: { n1: 20, n2: 60, w1: 12, t1: 0, t2: 0, run: true },
    b3: { i1: 3, i2: 4, nIn: 1800, t1: 0, run: true }
  };
  var active = 'correia', lastTs = 0;

  function drawB1() {
    var sc = L.setupCanvas('cv-m6-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    var w2 = (b.cruzada ? -1 : 1) * b.w1 * (b.r1 / b.r2), v = b.w1 * b.r1;
    L.drawHeader(ctx, '1. Transmissão por Correia ' + (b.cruzada ? 'Cruzada (sentidos opostos)' : 'Aberta (mesmo sentido)'), 'v₁ = v₂ = ' + L.fmt(v, 2) + ' m/s', T, w);
    var R1 = Math.max(30, Math.min(92, b.r1 * 310)), R2 = Math.max(30, Math.min(110, b.r2 * 310));
    var cx1 = 270, cx2 = 690, cy = 212;
    ctx.strokeStyle = T.axis; ctx.lineWidth = 4;
    if (b.cruzada) {
      ctx.beginPath(); ctx.moveTo(cx1, cy - R1); ctx.lineTo(cx2, cy + R2); ctx.moveTo(cx1, cy + R1); ctx.lineTo(cx2, cy - R2); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(cx1, cy - R1); ctx.lineTo(cx2, cy - R2); ctx.moveTo(cx1, cy + R1); ctx.lineTo(cx2, cy + R2); ctx.stroke();
    }
    L.drawWheel(ctx, cx1, cy, R1, b.t1, T.primary, false, 'Polia 1: ω₁=' + L.fmt(b.w1, 1) + ' rad/s', T);
    L.drawWheel(ctx, cx2, cy, R2, b.t2, T.accent, false, 'Polia 2: ω₂=' + L.fmt(w2, 1) + ' rad/s', T);
    L.wm(ctx, w, h);
    L.setText('m6-b1-r1-v', Math.round(b.r1 * 100) + ' cm'); L.setText('m6-b1-r2-v', Math.round(b.r2 * 100) + ' cm'); L.setText('m6-b1-w1-v', b.w1 + ' rad/s');
    L.setText('k-m6-w2', L.fmt(w2, 2) + ' rad/s'); L.setText('k-m6-v', L.fmt(v, 2) + ' m/s'); L.setText('k-m6-i', L.fmt(b.r2 / b.r1, 2) + ' : 1');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m6-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var w2 = -b.w1 * (b.n1 / b.n2), raz = b.n2 / b.n1;
    L.drawHeader(ctx, '2. Engrenagens Externas (Sincronismo Exato)', 'Sentidos opostos • ω₂ = −ω₁·(N₁/N₂)', T, w);
    var R1 = 42 + b.n1 * 1.15, R2 = 42 + b.n2 * 1.15;
    var cx1 = 480 - R2 * 0.52, cx2 = cx1 + R1 + R2 + 4, cy = 204;
    L.drawWheel(ctx, cx1, cy, R1, b.t1, T.primary, true, 'Pinhão: ' + b.n1 + ' dentes', T);
    L.drawWheel(ctx, cx2, cy, R2, b.t2, T.accent, true, 'Coroa: ' + b.n2 + ' dentes', T);
    L.drawCurvedArrow(ctx, cx1, cy, R1 + 18, -Math.PI * 0.8, -Math.PI * 0.25, T.ok, false, 'ω₁');
    L.drawCurvedArrow(ctx, cx2, cy, R2 + 18, -Math.PI * 0.25, -Math.PI * 0.8, T.danger, true, 'ω₂ (inv.)');
    L.wm(ctx, w, h);
    L.setText('m6-b2-n1-v', b.n1 + ' d'); L.setText('m6-b2-n2-v', b.n2 + ' d'); L.setText('m6-b2-w1-v', b.w1 + ' rad/s');
    L.setText('k-m6-g2', L.fmt(w2, 2) + ' rad/s'); L.setText('k-m6-raz', L.fmt(raz, 2) + ' : 1'); L.setText('k-m6-tmult', L.fmt(raz, 2) + '× torque');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m6-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    var iTot = b.i1 * b.i2, nMid = b.nIn / b.i1, nOut = nMid / b.i2;
    L.drawHeader(ctx, '3. Redutor Composto de Dois Estágios (Eixo Coaxial)', 'i_total = i₁ × i₂ = ' + L.fmt(iTot, 1) + ' : 1', T, w);
    L.drawWheel(ctx, 180, 210, 44, b.t1, T.primary, true, 'A: ' + b.nIn + ' rpm', T);
    L.drawWheel(ctx, 360, 210, 92, -b.t1 / b.i1, T.accent, true, 'B/C (mesmo eixo): ' + L.fmt(nMid, 0) + ' rpm', T);
    L.drawWheel(ctx, 360, 210, 40, -b.t1 / b.i1, T.ok, true, '', T);
    L.drawWheel(ctx, 640, 210, 102, b.t1 / iTot, T.danger, true, 'D saída: ' + L.fmt(nOut, 0) + ' rpm', T);
    L.drawArrow(ctx, 790, 210, 900, 210, T.ok, 4, 'Saída ' + L.fmt(nOut, 0) + ' rpm', { offY: -22 });
    L.wm(ctx, w, h);
    L.setText('m6-b3-i1-v', b.i1 + ':1'); L.setText('m6-b3-i2-v', b.i2 + ':1'); L.setText('m6-b3-n-v', b.nIn + ' rpm');
    L.setText('k-m6-itot', L.fmt(iTot, 1) + ' : 1'); L.setText('k-m6-nmid', L.fmt(nMid, 0) + ' rpm'); L.setText('k-m6-nout', L.fmt(nOut, 0) + ' rpm');
  }

  function drawActive() { if (active === 'correia') drawB1(); else if (active === 'eng') drawB2(); else drawB3(); }
  function loop(ts) {
    if (!lastTs) lastTs = ts; var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (active === 'correia' && st.b1.run) { st.b1.t1 += st.b1.w1 * 0.16 * dt; st.b1.t2 += (st.b1.cruzada ? -1 : 1) * st.b1.w1 * (st.b1.r1 / st.b1.r2) * 0.16 * dt; drawB1(); }
    if (active === 'eng' && st.b2.run) { st.b2.t1 += st.b2.w1 * 0.16 * dt; st.b2.t2 -= st.b2.w1 * (st.b2.n1 / st.b2.n2) * 0.16 * dt; drawB2(); }
    if (active === 'redutor' && st.b3.run) { st.b3.t1 += 3.0 * dt; drawB3(); }
    requestAnimationFrame(loop);
  }
  function bind(id, obj, k) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); drawActive(); }); }
  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m6-b1-r1', st.b1, 'r1'); bind('m6-b1-r2', st.b1, 'r2'); bind('m6-b1-w1', st.b1, 'w1');
    var cz = document.getElementById('m6-b1-cruz'); if (cz) cz.addEventListener('change', function () { st.b1.cruzada = cz.checked; drawB1(); });
    bind('m6-b2-n1', st.b2, 'n1'); bind('m6-b2-n2', st.b2, 'n2'); bind('m6-b2-w1', st.b2, 'w1');
    bind('m6-b3-i1', st.b3, 'i1'); bind('m6-b3-i2', st.b3, 'i2'); bind('m6-b3-n', st.b3, 'nIn');
    ['1', '2', '3'].forEach(function (n) { var b = document.getElementById('m6-b' + n + '-png'); if (b) b.addEventListener('click', function () { L.exportPng('cv-m6-b' + n, 'cdin-m6-lab' + n + '.png'); }); });
    var p1 = document.getElementById('m6-b1-play'); if (p1) p1.addEventListener('click', function () { st.b1.run = !st.b1.run; p1.textContent = st.b1.run ? '⏸ Pausar' : '▶ Girar'; });
    L.bindAnims(window.CDIN_ANIMS_M6); L.observeTheme(drawActive); drawActive(); requestAnimationFrame(loop);
  });
})();
