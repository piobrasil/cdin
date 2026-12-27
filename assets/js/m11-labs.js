/* =========================================================================
   CDIN — M11 • Teorema do Impulso na Rotação (3 Bancadas HiDPI + Animações)
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;
  var st = {
    b1: { I: 4, w0: 2.5, a: 1, b: 2, t: 5 },
    b2: { M: 40, R: 0.5, w0: 18, M0: 1200, k: 200 },
    b3: { m: 0.5, v: 15, d: 0.6, e: 0.7, Mbar: 3, Lbar: 0.9, tAnim: 0, run: false }
  };
  var active = 'tauvar', lastTs = 0;

  function drawB1() {
    var sc = L.setupCanvas('cv-m11-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    var N = 120, dt = b.t / N, tV = [], wV = [];
    for (var i = 0; i <= N; i++) {
      var ti = i * dt, tau = b.a * ti * ti + b.b, J = (b.a * ti * ti * ti) / 3 + b.b * ti;
      tV.push(tau); wV.push(b.w0 + J / b.I);
    }
    var Jtot = (b.a * b.t * b.t * b.t) / 3 + b.b * b.t, wf = b.w0 + Jtot / b.I;
    L.drawHeader(ctx, '1. Torque Variável: ∫τ(t)dt = I·ω_f − I·ω_i', 'SP1 • Impulso na Rotação', T, w);
    L.drawPlot(ctx, 68, 58, 854, 134, { T: T, vals: tV, color: T.primary, fill: 'rgba(154,52,18,0.18)', title: 'τ(t) = ' + L.fmt(b.a, 1) + 't² + (' + L.fmt(b.b, 1) + ') [N·m] — Área = ΔL' });
    L.drawPlot(ctx, 68, 228, 854, 130, { T: T, vals: wV, color: T.accent, title: 'ω(t) = ω₀ + (1/I)∫τ(t)dt [rad/s]', xLabel: 'Tempo t (0 a ' + L.fmt(b.t, 1) + ' s)' });
    L.wm(ctx, w, h);
    L.setText('m11-b1-i-v', L.fmt(b.I, 1) + ' kg·m²'); L.setText('m11-b1-a-v', L.fmt(b.a, 1));
    L.setText('m11-b1-b-v', L.fmt(b.b, 1)); L.setText('m11-b1-t-v', L.fmt(b.t, 1) + ' s');
    L.setText('k-m11-j', L.fmt(Jtot, 2) + ' N·m·s'); L.setText('k-m11-l0', L.fmt(b.I * b.w0, 2) + ' N·m·s'); L.setText('k-m11-wf', L.fmt(wf, 2) + ' rad/s');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m11-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var I = 0.5 * b.M * b.R * b.R, L0 = I * b.w0;
    // -M0*t + 0.5*k*t^2 = -L0 => 0.5*k*t^2 - M0*t + L0 = 0
    var disc = b.M0 * b.M0 - 2 * b.k * L0;
    var tp = disc >= 0 ? (b.M0 - Math.sqrt(disc)) / b.k : L0 / b.M0;
    var tMax = Math.max(tp * 1.4, 0.12), N = 120, wV = [];
    for (var i = 0; i <= N; i++) {
      var ti = (i / N) * tMax, J = -b.M0 * ti + 0.5 * b.k * ti * ti;
      wV.push(Math.max(0, b.w0 + J / I));
    }
    L.drawHeader(ctx, '2. Frenagem Controlada: M(t) = −' + b.M0 + ' + ' + b.k + '·t', 'Aula #12 • Disco industrial parando', T, w);
    L.drawPlot(ctx, 76, 66, 844, 272, { T: T, vals: wV, min: 0, max: b.w0 * 1.15, color: T.danger, fill: 'rgba(220,38,38,0.16)', title: L.emDesafioOculto('cv-m11-b2') ? 'Velocidade angular ω(t) [rad/s] — t_parada: ??? s' : 'Velocidade angular ω(t) [rad/s] até parada em t = ' + L.fmt(tp, 4) + ' s', xLabel: 'Tempo t (s)' });
    L.wm(ctx, w, h);
    L.setText('m11-b2-w0-v', b.w0 + ' rad/s'); L.setText('m11-b2-m0-v', b.M0 + ' N·m');
    L.setText('k-m11-id', L.fmt(I, 2) + ' kg·m²'); L.setText('k-m11-ld', L.fmt(L0, 1) + ' N·m·s'); L.setText('k-m11-tp', L.fmt(tp, 4) + ' s');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m11-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    var hide = L.emDesafioOculto('cv-m11-b3');
    var IA = (b.Mbar * b.Lbar * b.Lbar) / 3;
    var om = (b.m * b.v * b.d * (1 + b.e)) / (IA + b.m * b.d * b.d);
    var vLinha = om * b.d - b.e * b.v, dPerc = (2 / 3) * b.Lbar;
    L.drawHeader(ctx, '3. Impacto Excêntrico em Barra Suspensa por Pino', 'SP2 • Impulso na Rotação (Centro de percussão: ⅔L)', T, w);
    var px = 310, py = 62, Lpx = 260, dy = (b.d / b.Lbar) * Lpx;

    // Animação: até t=0.6 projétil viaja; após t=0.6 barra gira e projétil rebate!
    var tHit = 0.6, barAng = 0, projX = 140;
    if (b.tAnim <= tHit) {
      projX = 140 + (b.tAnim / tHit) * (px - 20 - 140);
    } else {
      var dt2 = b.tAnim - tHit;
      barAng = -Math.min(1.05, om * dt2 * 0.35 * Math.exp(-dt2 * 0.6));
      projX = Math.max(40, Math.min(px + 200, (px - 20) + vLinha * dt2 * 14));
    }

    ctx.save();
    ctx.translate(px, py); ctx.rotate(barAng);
    ctx.fillStyle = T.dark ? 'rgba(251,146,60,0.22)' : '#FFF7ED'; ctx.strokeStyle = T.primary; ctx.lineWidth = 3;
    ctx.fillRect(-14, 0, 28, Lpx); ctx.strokeRect(-14, 0, 28, Lpx);
    ctx.restore();
    ctx.fillStyle = T.axis; ctx.beginPath(); ctx.arc(px, py, 10, 0, Math.PI * 2); ctx.fill();

    // Centro de percussão
    var yP = py + (2 / 3) * Lpx;
    ctx.strokeStyle = T.ok; ctx.lineWidth = 2; ctx.setLineDash([5, 3]);
    ctx.beginPath(); ctx.moveTo(px - 44, yP); ctx.lineTo(px + 44, yP); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = T.ok; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'left'; ctx.fillText('⅔L = ' + L.fmt(dPerc, 2) + ' m (percussão)', px + 52, yP + 4);
    // Projétil
    ctx.fillStyle = T.accent; ctx.beginPath(); ctx.arc(projX, py + dy, 13, 0, Math.PI * 2); ctx.fill();
    if (b.tAnim <= tHit) L.drawArrow(ctx, projX + 18, py + dy, Math.min(px - 20, projX + 95), py + dy, T.accent, 3.4, 'v=' + b.v + ' m/s', { offY: -16 });

    // Resumo (mascarado no Modo Desafio!)
    ctx.fillStyle = T.dark ? '#1B2A47' : '#F8FAFC'; ctx.strokeStyle = T.border; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(560, 74, 354, 246, 12); ctx.fill(); ctx.stroke();
    var rows = [
      ['I_A = ⅓ML²', L.fmt(IA, 3) + ' kg·m²', T.primary],
      ['Ponto de impacto d', L.fmt(b.d, 2) + ' m', T.ok],
      ['Restituição e', L.fmt(b.e, 2), T.accent],
      ['ω barra após choque', hide ? '??? (calcule!)' : L.fmt(om, 2) + ' rad/s', T.danger],
      ['v\' projétil após', hide ? '???' : L.fmt(vLinha, 2) + ' m/s', T.text],
      ['Segurança (≤5 rad/s)', hide ? 'Oculto no Desafio' : (om <= 5 ? 'SEGURO!' : 'EXCEDE 5 rad/s!'), hide ? T.textSec : (om <= 5 ? T.ok : T.danger)]
    ];
    ctx.font = '700 12.5px ui-monospace, monospace';
    rows.forEach(function (r, idx) {
      ctx.fillStyle = T.textSec; ctx.textAlign = 'left'; ctx.fillText(r[0], 582, 114 + idx * 33);
      ctx.fillStyle = r[2]; ctx.textAlign = 'right'; ctx.fillText(r[1], 892, 114 + idx * 33);
    });
    L.wm(ctx, w, h);
    L.setText('m11-b3-d-v', L.fmt(b.d, 2) + ' m'); L.setText('m11-b3-e-v', L.fmt(b.e, 2)); L.setText('m11-b3-v-v', b.v + ' m/s');
    L.setText('k-m11-om', L.fmt(om, 2) + ' rad/s'); L.setText('k-m11-vp', L.fmt(vLinha, 2) + ' m/s'); L.setText('k-m11-dperc', L.fmt(dPerc, 2) + ' m');
  }

  function drawActive() { if (active === 'tauvar') drawB1(); else if (active === 'frenagem') drawB2(); else drawB3(); }
  function loop(ts) {
    if (!lastTs) lastTs = ts; var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (st.b3.run && active === 'impacto') {
      st.b3.tAnim += dt * 0.9;
      if (st.b3.tAnim >= 2.2) { st.b3.run = false; L.setText('m11-b3-play', '▶ Disparar'); }
      drawB3();
    }
    requestAnimationFrame(loop);
  }
  function bind(id, obj, k) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); if (obj === st.b3) { st.b3.tAnim = 0; st.b3.run = false; } drawActive(); }); }
  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m11-b1-i', st.b1, 'I'); bind('m11-b1-a', st.b1, 'a'); bind('m11-b1-b', st.b1, 'b'); bind('m11-b1-t', st.b1, 't');
    bind('m11-b2-w0', st.b2, 'w0'); bind('m11-b2-m0', st.b2, 'M0');
    bind('m11-b3-d', st.b3, 'd'); bind('m11-b3-e', st.b3, 'e'); bind('m11-b3-v', st.b3, 'v');
    var pl3 = document.getElementById('m11-b3-play');
    if (pl3) pl3.addEventListener('click', function () { st.b3.tAnim = 0; st.b3.run = true; pl3.textContent = '⏸ Em voo...'; });
    var rs3 = document.getElementById('m11-b3-reset');
    if (rs3) rs3.addEventListener('click', function () { st.b3.tAnim = 0; st.b3.run = false; if (pl3) pl3.textContent = '▶ Disparar'; drawB3(); });
    ['1', '2', '3'].forEach(function (n) { var b = document.getElementById('m11-b' + n + '-png'); if (b) b.addEventListener('click', function () { L.exportPng('cv-m11-b' + n, 'cdin-m11-lab' + n + '.png'); }); });
    L.bindAnims(window.CDIN_ANIMS_M11); L.observeTheme(drawActive); drawActive(); requestAnimationFrame(loop);
  });
})();
