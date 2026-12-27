/* =========================================================================
   CDIN — M10 • Momento Angular & Conservação (3 Bancadas HiDPI + Animações)
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;
  var st = {
    b1: { Ip: 4, m: 3, r0: 1.2, r: 0.4, w0: 2, th: 0, run: true },
    b2: { I1: 2, w1: 10, I2: 3, w2: 0 },
    b3: { m: 2, v: 5, d: 3 }
  };
  var active = 'volante', lastTs = 0;

  function drawB1() {
    var sc = L.setupCanvas('cv-m10-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    var I0 = b.Ip + 2 * b.m * b.r0 * b.r0, If = b.Ip + 2 * b.m * b.r * b.r, Lval = I0 * b.w0;
    var wf = Lval / If, K0 = 0.5 * I0 * b.w0 * b.w0, Kf = 0.5 * If * wf * wf;
    L.drawHeader(ctx, '1. Conservação de L em Volante / Plataforma (τ_ext = 0)', 'SP • Aula #11', T, w);
    var cx = 260, cy = 212, Rpl = 128;
    ctx.fillStyle = T.dark ? 'rgba(251,146,60,0.12)' : '#FFF7ED'; ctx.strokeStyle = T.primary; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, Rpl, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    var pr = (b.r / 1.5) * (Rpl - 18);
    var x1 = cx + pr * Math.cos(b.th), y1 = cy - pr * Math.sin(b.th), x2 = cx - pr * Math.cos(b.th), y2 = cy + pr * Math.sin(b.th);
    ctx.strokeStyle = T.axis; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.fillStyle = T.accent; ctx.beginPath(); ctx.arc(x1, y1, 14, 0, Math.PI * 2); ctx.arc(x2, y2, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = T.axis; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();

    // Barras comparativas
    var bx = 480, bw = 420;
    var h101 = L.emDesafioOculto('cv-m10-b1');
    function bar(y, lbl, v0, vf, u, cor) {
      var mx = Math.max(v0, vf, 0.1);
      ctx.fillStyle = T.text; ctx.font = '800 12px ui-monospace, monospace'; ctx.textAlign = 'left';
      ctx.fillText(h101 ? lbl + ': ' + L.fmt(v0, 2) + ' → ??? ' + u : lbl + ': ' + L.fmt(v0, 2) + ' → ' + L.fmt(vf, 2) + ' ' + u, bx, y - 8);
      ctx.fillStyle = T.gridMajor; ctx.fillRect(bx, y, bw, 18); ctx.fillRect(bx, y + 22, bw, 18);
      ctx.fillStyle = T.textSec; ctx.globalAlpha = 0.55; ctx.fillRect(bx, y, bw * (v0 / mx), 18); ctx.globalAlpha = 1;
      ctx.fillStyle = h101 ? T.textSec : cor; ctx.fillRect(bx, y + 22, h101 ? bw * 0.5 : bw * (vf / mx), 18);
    }
    bar(98, 'Inércia I', I0, If, 'kg·m²', T.primary);
    bar(182, 'Velocidade ω', b.w0, wf, 'rad/s', T.accent);
    bar(266, 'Energia K_rot', K0, Kf, 'J', T.danger);
    ctx.fillStyle = T.ok; ctx.font = '800 13.5px ui-monospace, monospace';
    ctx.fillText(h101 ? 'L = ??? kg·m²/s (INVARIÁVEL)' : 'L = ' + L.fmt(Lval, 2) + ' kg·m²/s (INVARIÁVEL)', bx, 342);
    L.wm(ctx, w, h);
    L.setText('m10-b1-r-v', L.fmt(b.r, 2) + ' m'); L.setText('m10-b1-m-v', b.m + ' kg'); L.setText('m10-b1-w0-v', L.fmt(b.w0, 1) + ' rad/s');
    L.setText('k-m10-l', L.fmt(Lval, 2) + ' kg·m²/s'); L.setText('k-m10-wf', L.fmt(wf, 2) + ' rad/s'); L.setText('k-m10-dk', (Kf - K0 >= 0 ? '+' : '') + L.fmt(Kf - K0, 1) + ' J');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m10-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var wf = (b.I1 * b.w1 + b.I2 * b.w2) / (b.I1 + b.I2);
    var ki = 0.5 * b.I1 * b.w1 * b.w1 + 0.5 * b.I2 * b.w2 * b.w2;
    var kf = 0.5 * (b.I1 + b.I2) * wf * wf, pct = ki > 0 ? ((ki - kf) / ki) * 100 : 0;
    L.drawHeader(ctx, '2. Embreagem: Acoplamento de Dois Discos Coaxiais', 'Atrito interno conserva L, mas dissipa calor!', T, w);
    L.drawWheel(ctx, 200, 170, 62, 0.3, T.primary, false, 'Disco 1: I₁=' + b.I1 + ', ω₁=' + b.w1, T);
    L.drawWheel(ctx, 390, 170, 68, -0.2, T.accent, false, 'Disco 2: I₂=' + b.I2 + ', ω₂=' + b.w2, T);
    L.drawArrow(ctx, 495, 170, 580, 170, T.ok, 4, 'acopla', { offY: -18 });
    var h102 = L.emDesafioOculto('cv-m10-b2');
    L.drawWheel(ctx, 720, 170, 74, 0.6, T.ok, false, h102 ? 'Conjunto: ω_f=??? rad/s' : 'Conjunto: ω_f=' + L.fmt(wf, 2) + ' rad/s', T);

    ctx.fillStyle = T.ok; ctx.fillRect(120, 298, 720 * (h102 ? 0.5 : kf / Math.max(ki, 1)), 30);
    ctx.fillStyle = T.danger; ctx.fillRect(120 + 720 * (h102 ? 0.5 : kf / Math.max(ki, 1)), 298, 720 * (h102 ? 0.5 : Math.max(0, ki - kf) / Math.max(ki, 1)), 30);
    ctx.fillStyle = T.text; ctx.font = '800 13px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(h102 ? 'Kᵢ = ' + L.fmt(ki, 1) + ' J  →  K(f) = ??? J  (dissipado: ???%)' : 'Kᵢ = ' + L.fmt(ki, 1) + ' J  →  K(f) = ' + L.fmt(kf, 1) + ' J  (dissipado em calor: ' + L.fmt(Math.max(0, pct), 1) + '%)', 480, 354);
    L.wm(ctx, w, h);
    L.setText('m10-b2-i1-v', b.I1 + ' kg·m²'); L.setText('m10-b2-w1-v', b.w1 + ' rad/s'); L.setText('m10-b2-i2-v', b.I2 + ' kg·m²');
    L.setText('k-m10-wf2', L.fmt(wf, 2) + ' rad/s'); L.setText('k-m10-dk2', '-' + L.fmt(ki - kf, 1) + ' J'); L.setText('k-m10-p2', L.fmt(Math.max(0, pct), 1) + '%');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m10-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    var Lo = b.m * b.v * b.d;
    L.drawHeader(ctx, '3. Partícula em Linha Reta: L_O = m · v · d_⊥', 'Mesmo sem curva, existe momento angular em relação a O!', T, w);
    var ox = 240, oy = 300, ly = oy - b.d * 42;
    ctx.strokeStyle = T.gridMajor; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(80, ly); ctx.lineTo(880, ly); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = T.axis; ctx.beginPath(); ctx.arc(ox, oy, 10, 0, Math.PI * 2); ctx.fill();
    ctx.font = '800 13px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.fillText('Pivô O', ox, oy + 28);
    ctx.strokeStyle = T.ok; ctx.lineWidth = 2.6; ctx.setLineDash([5, 3]);
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox, ly); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = T.ok; ctx.fillText('d⊥ = ' + L.fmt(b.d, 1) + ' m', ox - 68, (oy + ly) / 2);
    ctx.fillStyle = T.primary; ctx.beginPath(); ctx.arc(540, ly, 16, 0, Math.PI * 2); ctx.fill();
    L.drawArrow(ctx, 560, ly, 780, ly, T.primary, 4, 'p = mv = ' + L.fmt(b.m * b.v, 1) + ' kg·m/s', { offY: -22 });
    L.drawArrow(ctx, ox, oy, 526, ly + 8, T.accent, 2.4, 'r', { offY: 16 });
    ctx.fillStyle = T.primary; ctx.font = '900 18px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(L.emDesafioOculto('cv-m10-b3') ? 'L(O) = m · v · d⊥ = ??? kg·m²/s' : 'L(O) = m · v · d⊥ = ' + L.fmt(Lo, 1) + ' kg·m²/s', 480, 360);
    L.wm(ctx, w, h);
    L.setText('m10-b3-m-v', b.m + ' kg'); L.setText('m10-b3-v-v', b.v + ' m/s'); L.setText('m10-b3-d-v', L.fmt(b.d, 1) + ' m');
    L.setText('k-m10-lo', L.fmt(Lo, 1) + ' kg·m²/s'); L.setText('k-m10-p3', L.fmt(b.m * b.v, 1) + ' kg·m/s'); L.setText('k-m10-d3', L.fmt(b.d, 1) + ' m');
  }

  function drawActive() { if (active === 'volante') drawB1(); else if (active === 'embr') drawB2(); else drawB3(); }
  function loop(ts) {
    if (!lastTs) lastTs = ts; var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (active === 'volante' && st.b1.run) {
      var I0 = st.b1.Ip + 2 * st.b1.m * st.b1.r0 * st.b1.r0, If = st.b1.Ip + 2 * st.b1.m * st.b1.r * st.b1.r;
      st.b1.th += Math.min(10, (I0 * st.b1.w0 / If) * 0.45) * dt; drawB1();
    }
    requestAnimationFrame(loop);
  }
  function bind(id, obj, k) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); drawActive(); }); }
  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m10-b1-r', st.b1, 'r'); bind('m10-b1-m', st.b1, 'm'); bind('m10-b1-w0', st.b1, 'w0');
    bind('m10-b2-i1', st.b2, 'I1'); bind('m10-b2-w1', st.b2, 'w1'); bind('m10-b2-i2', st.b2, 'I2');
    bind('m10-b3-m', st.b3, 'm'); bind('m10-b3-v', st.b3, 'v'); bind('m10-b3-d', st.b3, 'd');
    var pl = document.getElementById('m10-b1-play'); if (pl) pl.addEventListener('click', function () { st.b1.run = !st.b1.run; pl.textContent = st.b1.run ? '⏸ Pausar' : '▶ Girar'; });
    ['1', '2', '3'].forEach(function (n) { var b = document.getElementById('m10-b' + n + '-png'); if (b) b.addEventListener('click', function () { L.exportPng('cv-m10-b' + n, 'cdin-m10-lab' + n + '.png'); }); });
    L.bindAnims(window.CDIN_ANIMS_M10); L.observeTheme(drawActive); drawActive(); requestAnimationFrame(loop);
  });
})();
