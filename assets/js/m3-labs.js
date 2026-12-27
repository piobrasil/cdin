/* =========================================================================
   CDIN — M3 • Momento Linear & Colisões (3 Bancadas HiDPI + Animações)
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;
  var st = {
    b1: { m1: 4, v1: 6, m2: 2, v2: -2, e: 0.5, t: 0, run: false },
    b2: { h0: 4, e: 0.8 },
    b3: { mA: 420, vA: 1.8, mB: 280 }
  };
  var active = 'col1d', lastTs = 0;

  function calcB1() {
    var b = st.b1, p = b.m1 * b.v1 + b.m2 * b.v2;
    var v1f = (b.m1 * b.v1 + b.m2 * b.v2 - b.m2 * b.e * (b.v1 - b.v2)) / (b.m1 + b.m2);
    var v2f = v1f + b.e * (b.v1 - b.v2);
    var kI = 0.5 * b.m1 * b.v1 * b.v1 + 0.5 * b.m2 * b.v2 * b.v2;
    var kF = 0.5 * b.m1 * v1f * v1f + 0.5 * b.m2 * v2f * v2f;
    return { p: p, v1f: v1f, v2f: v2f, kI: kI, kF: kF, perda: kI > 1e-6 ? Math.max(0, ((kI - kF) / kI) * 100) : 0 };
  }

  function drawB1() {
    var sc = L.setupCanvas('cv-m3-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1, c = calcB1();
    L.drawSky(ctx, w, 196, T);
    L.drawHeader(ctx, '1. Colisão 1D (e = ' + L.fmt(b.e, 2) + ')', b.e >= 0.99 ? 'Elástica' : b.e <= 0.01 ? 'Perfeitamente inelástica' : 'Parcialmente inelástica', T, w);
    L.drawRoad(ctx, 40, 174, w - 80, 22, T);

    var mid = w * 0.5, sz1 = 44 + b.m1 * 3.5, sz2 = 44 + b.m2 * 3.5, scale = 30;
    var x1, x2, va, vb;
    if (b.t <= 1.0) { x1 = mid - sz1 + b.v1 * (b.t - 1) * scale; x2 = mid + b.v2 * (b.t - 1) * scale; va = b.v1; vb = b.v2; }
    else { x1 = mid - sz1 + c.v1f * (b.t - 1) * scale; x2 = mid + c.v2f * (b.t - 1) * scale; va = c.v1f; vb = c.v2f; }
    x1 = Math.max(50, Math.min(w - 110, x1)); x2 = Math.max(50, Math.min(w - 110, x2));
    L.drawBlock(ctx, x1, 174 - sz1 * 0.72, sz1, sz1 * 0.72, T.primary, 'A (' + b.m1 + 'kg)', T);
    L.drawBlock(ctx, x2, 174 - sz2 * 0.72, sz2, sz2 * 0.72, T.accent, 'B (' + b.m2 + 'kg)', T);
    var h1 = L.emDesafioOculto('cv-m3-b1');
    if (Math.abs(va) > 0.2) L.drawArrow(ctx, x1 + sz1 / 2, 112, x1 + sz1 / 2 + va * 10, 112, T.primary, 3, (h1 && b.t > 1) ? '??? m/s' : L.fmt(va, 1) + ' m/s', { offY: -16 });
    if (Math.abs(vb) > 0.2) L.drawArrow(ctx, x2 + sz2 / 2, 112, x2 + sz2 / 2 + vb * 10, 112, T.accent, 3, (h1 && b.t > 1) ? '??? m/s' : L.fmt(vb, 1) + ' m/s', { offY: -16 });

    // Barras de energia e momento
    var bw = 620, bx = 220, km = Math.max(c.kI, 1);
    ctx.font = '800 12px ui-monospace, monospace'; ctx.textAlign = 'right';
    ctx.fillStyle = T.text; ctx.fillText('K antes: ' + L.fmt(c.kI, 1) + ' J', bx - 16, 254);
    ctx.fillStyle = T.gridMajor; ctx.fillRect(bx, 238, bw, 22);
    ctx.fillStyle = T.ok; ctx.fillRect(bx, 238, bw, 22);

    ctx.fillStyle = T.text; ctx.fillText(h1 ? 'K depois: ??? J' : 'K depois: ' + L.fmt(c.kF, 1) + ' J', bx - 16, 294);
    ctx.fillStyle = T.gridMajor; ctx.fillRect(bx, 278, bw, 22);
    ctx.fillStyle = h1 ? T.textSec : (c.perda > 1 ? T.danger : T.ok); ctx.fillRect(bx, 278, h1 ? bw * 0.5 : bw * (c.kF / km), 22);

    ctx.fillStyle = T.ok; ctx.textAlign = 'center'; ctx.font = '800 13px ui-monospace, monospace';
    ctx.fillText(h1 ? 'p(antes) = p(depois) = ??? kg·m/s (100% CONSERVADO)' : 'p(antes) = p(depois) = ' + L.fmt(c.p, 2) + ' kg·m/s (100% CONSERVADO)', w / 2, 342);

    L.wm(ctx, w, h);
    L.setText('m3-b1-m1-v', b.m1 + ' kg'); L.setText('m3-b1-v1-v', L.fmt(b.v1, 1) + ' m/s');
    L.setText('m3-b1-m2-v', b.m2 + ' kg'); L.setText('m3-b1-v2-v', L.fmt(b.v2, 1) + ' m/s');
    L.setText('m3-b1-e-v', L.fmt(b.e, 2));
    L.setText('k-m3-v1f', L.fmt(c.v1f, 2) + ' m/s'); L.setText('k-m3-v2f', L.fmt(c.v2f, 2) + ' m/s');
    L.setText('k-m3-perda', L.fmt(c.perda, 1) + '%');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m3-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    L.drawHeader(ctx, '2. Rebote Vertical: hₙ = e²ⁿ · h₀', 'Solta sobre piso rígido (e = ' + L.fmt(b.e, 2) + ')', T, w);
    var gy = 338, maxH = 260, pxM = maxH / Math.max(b.h0, 1);
    ctx.strokeStyle = T.axis; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(60, gy); ctx.lineTo(w - 60, gy); ctx.stroke();
    var xStart = 120, gap = 125;
    for (var n = 0; n < 6; n++) {
      var hn = b.h0 * Math.pow(b.e, 2 * n), y = gy - hn * pxM, x = xStart + n * gap;
      if (n > 0) {
        var hp = b.h0 * Math.pow(b.e, 2 * (n - 1)), yp = gy - hp * pxM, xp = x - gap;
        ctx.strokeStyle = T.accent; ctx.lineWidth = 2.4; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(xp, yp); ctx.quadraticCurveTo(xp + gap * 0.25, gy, xp + gap * 0.48, gy);
        ctx.quadraticCurveTo(xp + gap * 0.75, gy, x, y); ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.fillStyle = n === 0 ? T.primary : T.accent;
      ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = T.text; ctx.font = '800 11.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText((L.emDesafioOculto('cv-m3-b2') && n > 0) ? 'h' + n + '=???' : 'h' + n + '=' + L.fmt(hn, 2) + 'm', x, y - 24);
    }
    L.wm(ctx, w, h);
    L.setText('m3-b2-h0-v', L.fmt(b.h0, 1) + ' m'); L.setText('m3-b2-e-v', L.fmt(b.e, 2));
    L.setText('k-m3-h1', L.fmt(b.h0 * b.e * b.e, 2) + ' m'); L.setText('k-m3-h3', L.fmt(b.h0 * Math.pow(b.e, 6), 2) + ' m');
    L.setText('k-m3-ret', L.fmt(b.e * b.e * 100, 1) + '%');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m3-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    L.drawHeader(ctx, '3. Engate Mecânico Industrial (e = 0)', 'SP1 • Aula #4', T, w);
    var vf = (b.mA * b.vA) / (b.mA + b.mB), ki = 0.5 * b.mA * b.vA * b.vA, kf = 0.5 * (b.mA + b.mB) * vf * vf;
    var perc = ki > 0 ? ((ki - kf) / ki) * 100 : 0;
    L.drawRoad(ctx, 50, 150, w - 100, 26, T);
    L.drawBlock(ctx, 110, 96, 110, 54, T.primary, 'A: ' + b.mA + ' kg', T);
    L.drawArrow(ctx, 224, 122, 320, 122, T.primary, 3, 'v_A=' + L.fmt(b.vA, 1) + ' m/s', { offY: -18 });
    L.drawBlock(ctx, 410, 102, 92, 48, T.accent, 'B: ' + b.mB + ' kg', T);
    ctx.fillStyle = T.textSec; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('v(B) = 0', 456, 86);
    L.drawArrow(ctx, 540, 124, 604, 124, T.ok, 3.2, '', {});
    var h3 = L.emDesafioOculto('cv-m3-b3');
    L.drawBlock(ctx, 640, 96, 152, 54, T.ok, 'A+B: ' + (b.mA + b.mB) + ' kg', T);
    L.drawArrow(ctx, 796, 122, 876, 122, T.ok, 3, h3 ? '??? m/s' : L.fmt(vf, 2) + ' m/s', { offY: -18 });

    // Barra de fração dissipada
    ctx.fillStyle = T.text; ctx.font = '800 12.5px ui-monospace, monospace'; ctx.textAlign = 'left';
    ctx.fillText(h3 ? 'Balanço de Energia Cinética: Kᵢ = ' + L.fmt(ki, 1) + ' J  →  K(f) = ??? J' : 'Balanço de Energia Cinética: Kᵢ = ' + L.fmt(ki, 1) + ' J  →  K(f) = ' + L.fmt(kf, 1) + ' J', 80, 244);
    ctx.fillStyle = T.ok; ctx.fillRect(80, 264, 800 * (h3 ? 0.5 : kf / Math.max(ki, 1)), 36);
    ctx.fillStyle = T.danger; ctx.fillRect(80 + 800 * (h3 ? 0.5 : kf / Math.max(ki, 1)), 264, 800 * (h3 ? 0.5 : (ki - kf) / Math.max(ki, 1)), 36);
    ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; ctx.font = '800 12px ui-monospace, monospace';
    ctx.fillText(h3 ? 'Útil: ???%' : 'Útil: ' + L.fmt(100 - perc, 1) + '%', 80 + 400 * (h3 ? 0.5 : kf / Math.max(ki, 1)), 286);
    ctx.fillText(h3 ? 'Dissipada: ???%' : 'Dissipada: ' + L.fmt(perc, 1) + '%', 80 + 800 * (h3 ? 0.5 : kf / Math.max(ki, 1)) + 400 * (h3 ? 0.5 : (ki - kf) / Math.max(ki, 1)), 286);

    L.wm(ctx, w, h);
    L.setText('m3-b3-ma-v', b.mA + ' kg'); L.setText('m3-b3-va-v', L.fmt(b.vA, 1) + ' m/s'); L.setText('m3-b3-mb-v', b.mB + ' kg');
    L.setText('k-m3-vf', L.fmt(vf, 2) + ' m/s'); L.setText('k-m3-dk', '-' + L.fmt(ki - kf, 1) + ' J'); L.setText('k-m3-pct', L.fmt(perc, 1) + '%');
  }

  function drawActive() { if (active === 'col1d') drawB1(); else if (active === 'rebote') drawB2(); else drawB3(); }
  function loop(ts) {
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (st.b1.run) {
      st.b1.t += dt;
      if (st.b1.t >= 2.1) { st.b1.t = 2.1; st.b1.run = false; L.setText('m3-b1-play', '▶ Colidir'); }
      drawB1();
    }
    requestAnimationFrame(loop);
  }
  function bind(id, obj, k, cb) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); if (cb) cb(); drawActive(); }); }
  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m3-b1-m1', st.b1, 'm1', function () { st.b1.t = 0; st.b1.run = false; });
    bind('m3-b1-v1', st.b1, 'v1', function () { st.b1.t = 0; st.b1.run = false; });
    bind('m3-b1-m2', st.b1, 'm2', function () { st.b1.t = 0; st.b1.run = false; });
    bind('m3-b1-v2', st.b1, 'v2', function () { st.b1.t = 0; st.b1.run = false; });
    bind('m3-b1-e', st.b1, 'e', function () { st.b1.t = 0; st.b1.run = false; });
    bind('m3-b2-h0', st.b2, 'h0'); bind('m3-b2-e', st.b2, 'e');
    bind('m3-b3-ma', st.b3, 'mA'); bind('m3-b3-va', st.b3, 'vA'); bind('m3-b3-mb', st.b3, 'mB');
    var pl = document.getElementById('m3-b1-play');
    if (pl) pl.addEventListener('click', function () { if (st.b1.t >= 2.1) st.b1.t = 0; st.b1.run = !st.b1.run; pl.textContent = st.b1.run ? '⏸ Pausar' : '▶ Colidir'; });
    ['1', '2', '3'].forEach(function (n) { var b = document.getElementById('m3-b' + n + '-png'); if (b) b.addEventListener('click', function () { L.exportPng('cv-m3-b' + n, 'cdin-m3-lab' + n + '.png'); }); });
    L.bindAnims(window.CDIN_ANIMS_M3); L.observeTheme(drawActive); drawActive(); requestAnimationFrame(loop);
  });
})();
