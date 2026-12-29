/* =========================================================================
   CDIN — M9 • Torque, 2ª Lei & Energia na Rotação (3 Bancadas Engenharia)
   • Polia real acelerando bloco em queda (a, α, T reais + balanço U→Kₜ+Kᵣ)
   • Chave sextavada & braço de alavanca d⊥ = r·sen θ + gráfico τ(θ)
   • Motor ideal P = τ·ω com retângulo de área constante e eixo animado
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;

  var st = {
    b1: { m: 4, Mp: 8, R: 0.30, t: 0, run: true },
    b2: { r: 0.6, F: 80, theta: 60, ang: 0, omega: 0, run: true },
    b3: { P: 5000, rpm: 1800, ang: 0 }
  };
  var active = 'polia', lastTs = 0;

  function drawB1() {
    var sc = L.setupCanvas('cv-m9-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    var hide = L.emDesafioOculto('cv-m9-b1');
    var g = 9.81, I = 0.5 * b.Mp * b.R * b.R;
    var a = (b.m * g) / (b.m + 0.5 * b.Mp);
    var alpha = a / b.R, tr = b.m * (g - a), tau = tr * b.R;
    var fallH = 2.0; // metros simulados até o piso
    var tFall = Math.sqrt((2 * fallH) / a);
    var tCur = Math.min(b.t, tFall);
    var yDrop = 0.5 * a * tCur * tCur;
    var thetaCur = yDrop / b.R;

    L.drawHeader(ctx, '1. Polia Real com Bloco Suspenso: Στ = I·α  e  ΣF = m·a', 'a = mg / (m + ½M_p) — sempre menor que g = 9,81 m/s²!', T, w);

    // Painel esquerdo: suporte, polia, cabo desenrolando e DCL
    L.drawPanel(ctx, 20, 48, 490, 336, 'Dinâmica Acoplada (queda h = 2,0 m)', T);
    var cx = 240, cy = 168;
    // Raio visual proporcional ao slider R (0,10 m → 24 px; 0,80 m → 76 px)
    var Rpx = 24 + ((b.R - 0.1) / 0.7) * 52;
    // Teto/mancal fixo
    L.drawHatch(ctx, cx - 54, 72, 108, 12, 'top', T);
    ctx.strokeStyle = T.axis; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, 84); ctx.lineTo(cx, cy); ctx.stroke();

    // Cabo desenrolando proporcional à queda real (sem colidir com a polia no R máximo)
    var blkW = 48, blkH = 34;
    var blkTop = 224 + (yDrop / fallH) * 90;
    ctx.strokeStyle = T.axis; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(cx + Rpx, cy); ctx.lineTo(cx + Rpx, blkTop); ctx.stroke();

    L.drawWheel(ctx, cx, cy, Rpx, thetaCur, T.primary, false, '', T);
    L.drawCurvedArrow(ctx, cx, cy, Rpx + 14, Math.PI - 0.55, Math.PI + 0.55, T.danger, false, hide ? 'α=?' : 'α', 2.4);

    // Piso
    L.drawHatch(ctx, 64, 354, 412, 12, 'h', T);
    // Bloco
    L.drawBlock(ctx, cx + Rpx - blkW / 2, blkTop, blkW, blkH, T.accent, b.m + ' kg', T);
    // Vetores DCL
    L.drawArrow(ctx, cx + Rpx, blkTop + blkH, cx + Rpx, Math.min(368, blkTop + blkH + 34), T.danger, 2.8, 'P=' + L.fmt(b.m * g, 0) + 'N', { offX: 46, offY: 0, head: 7 });
    L.drawArrow(ctx, cx + Rpx, blkTop, cx + Rpx, blkTop - 36, T.ok, 2.8, hide ? 'T=?' : 'T=' + L.fmt(tr, 0) + 'N', { offX: 46, offY: 0, head: 7 });
    // Legenda fixa da polia sem sobrepor cabo/bloco em nenhum raio R
    L.drawBadge(ctx, 134, 332, 'Polia M=' + b.Mp + ' kg • R=' + L.fmt(b.R, 2) + ' m', T.primary, T.card, 'center', '700 10px ui-monospace, monospace');

    // Painel direito: Tabela + Balanço de Energia U → K_trans + K_rot
    L.drawPanel(ctx, 528, 48, 412, 336, 'Resultados SI & Conservação de Energia', T);
    var rows = [
      ['Inércia da polia (½M_p·R²)', L.fmt(I, 3) + ' kg·m²', T.primary],
      ['Aceleração linear a', hide ? '??? m/s²' : L.fmt(a, 2) + ' m/s²', T.accent],
      ['Aceleração angular α = a/R', hide ? '??? rad/s²' : L.fmt(alpha, 2) + ' rad/s²', T.primary],
      ['Tração no cabo T = m(g−a)', hide ? '??? N' : L.fmt(tr, 2) + ' N', T.ok],
      ['Torque na polia τ = T·R', hide ? '??? N·m' : L.fmt(tau, 2) + ' N·m', T.danger]
    ];
    rows.forEach(function (r, idx) {
      var ry = 104 + idx * 29;
      ctx.fillStyle = T.textSec; ctx.font = '600 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(r[0], 548, ry);
      ctx.fillStyle = r[2]; ctx.font = '800 11.5px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(r[1], 920, ry);
    });

    // Barra de partição energética U_g = K_trans + K_rot
    var U = b.m * g * fallH;
    var fT = b.m / (b.m + 0.5 * b.Mp), fR = 1 - fT;
    var bx = 548, bw = 372;
    ctx.fillStyle = T.textSec; ctx.font = '700 10.5px ui-monospace, monospace'; ctx.textAlign = 'left';
    ctx.fillText('Energia ao cair 2,0 m (U = ' + L.fmt(U, 1) + ' J):', bx, 272);
    ctx.fillStyle = hide ? T.muted : T.blue; ctx.fillRect(bx, 282, bw * (hide ? 0.5 : fT), 26);
    ctx.fillStyle = hide ? T.textSec : T.primary; ctx.fillRect(bx + bw * (hide ? 0.5 : fT), 282, bw * (hide ? 0.5 : fR), 26);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '800 10px ui-monospace, monospace'; ctx.textAlign = 'center';
    if (!hide && bw * fT > 70) ctx.fillText('K_trans ' + Math.round(fT * 100) + '%', bx + bw * fT / 2, 298);
    if (!hide && bw * fR > 70) ctx.fillText('K_rot ' + Math.round(fR * 100) + '%', bx + bw * fT + bw * fR / 2, 298);

    L.drawBadge(ctx, 734, 348, 't = ' + L.fmt(tCur, 2) + ' / ' + L.fmt(tFall, 2) + ' s  •  y = ' + L.fmt(yDrop, 2) + ' m', T.primary, null, 'center');

    L.wm(ctx, w, h);
    L.setText('m9-b1-m-v', b.m + ' kg'); L.setText('m9-b1-mp-v', b.Mp + ' kg'); L.setText('m9-b1-r-v', L.fmt(b.R, 2) + ' m');
    L.setText('k-m9-a', L.fmt(a, 2) + ' m/s²'); L.setText('k-m9-al', L.fmt(alpha, 2) + ' rad/s²'); L.setText('k-m9-t', L.fmt(tr, 1) + ' N');

    L.setEq('cv-m9-b1', hide
      ? 'a = \\dfrac{m g}{m + \\tfrac{1}{2}M_p}, \\qquad T = m(g - a), \\qquad \\tau = T R = I\\alpha'
      : 'a = \\dfrac{' + b.m + '\\cdot 9{,}81}{' + b.m + ' + ' + L.fmtTex(0.5 * b.Mp, 1) + '} = \\mathbf{' + L.fmtTex(a, 2) + '\\;\\text{m/s}^2}, \\quad \\alpha = \\mathbf{' + L.fmtTex(alpha, 2) + '\\;\\text{rad/s}^2}, \\quad T = \\mathbf{' + L.fmtTex(tr, 1) + '\\;\\text{N}}');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m9-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var rad = (b.theta * Math.PI) / 180;
    var Fp = b.F * Math.sin(rad), Fpar = b.F * Math.cos(rad);
    var dPerp = b.r * Math.sin(rad), tau = b.r * Fp;

    L.drawHeader(ctx, '2. Braço de Alavanca & Decomposição do Torque: τ = r · F · sen θ = F · d⊥', 'Torque máximo em θ = 90°  •  Nulo em θ = 0° e 180°', T, w);

    // Painel esquerdo: chave de boca girando com aceleração angular α = τ / I_chave!
    L.drawPanel(ctx, 20, 48, 492, 336, 'Chave Sextavada & Giro Dinâmico (α = τ / I)', T);
    var px = 216, py = 218, lenPx = Math.max(82, b.r * 195);
    var Ikey = Math.max(0.08, 0.5 * b.r * b.r + 0.12);
    var alphaK = tau / Ikey;

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-b.ang);
    var bxL = lenPx;

    // Braço da chave metálico
    ctx.fillStyle = T.dark ? '#334155' : '#E2E8F0';
    ctx.strokeStyle = T.primary; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(0, -12, bxL, 24, 6); ctx.fill(); ctx.stroke();

    // Porca hexagonal no pivô
    ctx.fillStyle = T.dark ? '#1E293B' : '#CBD5E1';
    ctx.strokeStyle = T.axis; ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (var s = 0; s < 6; s++) {
      var a = s * Math.PI / 3;
      var hx = 23 * Math.cos(a), hy = 23 * Math.sin(a);
      if (s === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Vetor F e componentes girando solidários à chave
    var fLen = Math.min(82, 34 + b.F * 0.24);
    var fx = bxL + fLen * Math.cos(rad), fy = -fLen * Math.sin(rad);
    ctx.strokeStyle = L.rgba(T.muted, 0.5); ctx.lineWidth = 1.3; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, 0); ctx.moveTo(fx, fy); ctx.lineTo(bxL, fy); ctx.stroke(); ctx.setLineDash([]);
    L.drawAngleArc(ctx, bxL, 0, 26, 0, -rad, 'θ', T.accent, T, true);
    if (Math.abs(Fp) > 1) L.drawArrow(ctx, bxL, 0, bxL, fy, T.ok, 2.8, 'F_⊥', { at: 'tip', offX: -20, offY: -6, head: 7 });
    if (Math.abs(Fpar) > 1) L.drawArrow(ctx, bxL, 0, fx, 0, T.muted, 2.0, 'F_∥', { at: 'tip', offY: 14, head: 6 });
    L.drawArrow(ctx, bxL, 0, fx, fy, T.primary, 3.2, 'F', { at: 'tip', offX: 12, offY: -8, head: 8 });
    ctx.restore();

    L.drawPin(ctx, px, py, 8.5, T, T.primary);
    // Seta curva de torque na porca
    if (tau > 0.5) L.drawCurvedArrow(ctx, px, py, 36, -0.4, -2.0, T.ok, true, 'τ', 2.8);
    L.drawBadge(ctx, 266, 330, 'r = ' + L.fmt(b.r, 2) + ' m  •  F = ' + b.F + ' N  •  θ = ' + b.theta + '°  •  α = ' + L.fmt(alphaK, 1) + ' rad/s²', T.primary, T.card, 'center', '700 9.5px ui-monospace, monospace');
    L.drawBadge(ctx, 266, 356, 'd_⊥ = r·sen θ = ' + L.fmt(dPerp, 3) + ' m  •  τ = ' + L.fmt(tau, 2) + ' N·m', T.ok, null, 'center');

    // Gráfico τ(θ) à direita
    var N = 90, xs = [], vs = [];
    for (var i = 0; i <= N; i++) { var th = (i / N) * 180; xs.push(th); vs.push(b.r * b.F * Math.sin(th * Math.PI / 180)); }
    var gp = L.drawPlot(ctx, 578, 78, 344, 246, {
      T: T, xs: xs, vals: vs, xMin: 0, xMax: 180, min: 0, max: b.r * b.F * 1.15,
      color: T.primary, fill: L.rgba(T.primary, 0.14),
      title: 'Torque τ(θ) = r·F·sen θ [N·m]',
      rightNote: 'Máx = ' + L.fmt(b.r * b.F, 1),
      xLabel: 'Ângulo θ (°)', xUnit: '°', nx: 6, ny: 4,
      vLines: [{ x: 90, color: T.ok, label: 'Máx (90°)' }]
    });
    L.drawCursor(ctx, gp, gp.txVal(b.theta), tau, gp.y0, 78, T.accent, L.fmt(tau, 1) + ' N·m', T);

    L.wm(ctx, w, h);
    L.setText('m9-b2-r-v', L.fmt(b.r, 2) + ' m'); L.setText('m9-b2-f-v', b.F + ' N'); L.setText('m9-b2-th-v', b.theta + '°');
    L.setText('k-m9-fp', L.fmt(Fp, 1) + ' N'); L.setText('k-m9-tau', L.fmt(tau, 2) + ' N·m'); L.setText('k-m9-tmax', L.fmt(b.r * b.F, 2) + ' N·m');

    L.setEq('cv-m9-b2',
      '\\tau = r\\,F\\sin\\theta = ' + L.fmtTex(b.r, 2) + ' \\cdot ' + b.F + ' \\cdot \\sin(' + b.theta + '^\\circ) = \\mathbf{' + L.fmtTex(tau, 2) + '\\;\\text{N}\\cdot\\text{m}} \\qquad (d_\\perp = ' + L.fmtTex(dPerp, 3) + '\\;\\text{m})');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m9-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    var om = (L.TAU * b.rpm) / 60, tau = b.P / om, cv = b.P / 735.5;

    L.drawHeader(ctx, '3. Curva de Motor Ideal (Potência Constante): P = τ · ω', 'Área do retângulo (N × τ) é sempre proporcional a P = ' + L.fmt(b.P / 1000, 1) + ' kW!', T, w);

    // Hipérbole τ(N)
    var N = 120, rMin = 300, rMax = 4000, xs = [], vs = [];
    for (var i = 0; i <= N; i++) {
      var r = rMin + (i / N) * (rMax - rMin);
      xs.push(r); vs.push(b.P / ((L.TAU * r) / 60));
    }
    var gp = L.drawPlot(ctx, 76, 68, 608, 274, {
      T: T, xs: xs, vals: vs, xMin: 0, xMax: rMax, min: 0, max: vs[0] * 1.12,
      color: T.primary, fill: L.rgba(T.primary, 0.08),
      title: 'Torque disponível τ(N) [N·m] — Hipérbole P = const.',
      rightNote: L.fmt(b.P / 1000, 1) + ' kW = ' + L.fmt(cv, 1) + ' cv',
      xLabel: 'Rotação N (rpm)', xUnit: '', nx: 8, ny: 5
    });

    // Retângulo sombreado τ × ω = P constante
    var xOp = gp.txVal(b.rpm), yOp = gp.ty(tau), x0 = gp.txVal(0), y0 = gp.y0;
    ctx.save();
    ctx.fillStyle = L.rgba(T.accent, 0.22);
    ctx.strokeStyle = T.accent; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
    ctx.fillRect(x0, yOp, xOp - x0, y0 - yOp);
    ctx.strokeRect(x0, yOp, xOp - x0, y0 - yOp);
    ctx.setLineDash([]);
    ctx.restore();
    L.drawBadge(ctx, (x0 + xOp) / 2, (yOp + y0) / 2, 'Área ∝ P = ' + L.fmt(b.P / 1000, 1) + ' kW', T.accent, T.card, 'center');
    L.drawCursor(ctx, gp, xOp, tau, y0, 68, T.danger, L.fmt(tau, 1) + ' N·m', T);

    // Painel direito: Eixo do motor animado
    L.drawPanel(ctx, 708, 48, 232, 336, 'Eixo em Operação', T);
    L.drawWheel(ctx, 824, 174, 58, b.ang, T.primary, false, b.rpm + ' rpm', T);
    L.drawCurvedArrow(ctx, 824, 174, 72, -0.8, 0.6, T.accent, false, 'τ', 2.8);
    var rows = [
      ['ω (SI)', L.fmt(om, 1) + ' rad/s', T.blue],
      ['Torque τ', L.fmt(tau, 2) + ' N·m', T.primary],
      ['Potência', L.fmt(b.P / 1000, 2) + ' kW', T.ok],
      ['Equivalente', L.fmt(cv, 2) + ' cv', T.accent]
    ];
    rows.forEach(function (r, idx) {
      var ry = 282 + idx * 24;
      ctx.fillStyle = T.textSec; ctx.font = '600 11px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(r[0], 726, ry);
      ctx.fillStyle = r[2]; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(r[1], 922, ry);
    });

    L.wm(ctx, w, h);
    L.setText('m9-b3-p-v', L.fmt(b.P / 1000, 1) + ' kW'); L.setText('m9-b3-rpm-v', b.rpm + ' rpm');
    L.setText('k-m9-w', L.fmt(om, 1) + ' rad/s'); L.setText('k-m9-tm', L.fmt(tau, 2) + ' N·m'); L.setText('k-m9-cv', L.fmt(cv, 2) + ' cv');

    L.setEq('cv-m9-b3',
      'P = \\tau\\,\\omega \\quad\\Longrightarrow\\quad \\tau = \\dfrac{' + b.P + '}{' + L.fmtTex(om, 1) + '} = \\mathbf{' + L.fmtTex(tau, 2) + '\\;\\text{N}\\cdot\\text{m}} \\qquad (\\omega = \\dfrac{2\\pi\\cdot ' + b.rpm + '}{60} = ' + L.fmtTex(om, 1) + '\\;\\text{rad/s})');
  }

  function drawActive() { if (active === 'polia') drawB1(); else if (active === 'alavanca') drawB2(); else drawB3(); }
  function loop(ts) {
    if (!lastTs) lastTs = ts; var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (active === 'polia' && st.b1.run) {
      var a = (st.b1.m * 9.81) / (st.b1.m + 0.5 * st.b1.Mp);
      var tFall = Math.sqrt(4.0 / a);
      st.b1.t = (st.b1.t + dt * 0.65) % (tFall * 1.15);
      drawB1();
    } else if (active === 'alavanca' && st.b2.run) {
      var tau2 = st.b2.r * st.b2.F * Math.sin((st.b2.theta * Math.PI) / 180);
      var I2 = Math.max(0.08, 0.5 * st.b2.r * st.b2.r + 0.12);
      var alpha2 = tau2 / I2;
      // Velocidade angular visivelmente proporcional a α (com amortecimento para não disparar ao infinito)
      var wTarget = Math.min(4.8, alpha2 * 0.025);
      st.b2.omega += (wTarget - st.b2.omega) * Math.min(1, dt * 3.0);
      st.b2.ang = (st.b2.ang + st.b2.omega * dt) % L.TAU;
      drawB2();
    } else if (active === 'motor') {
      st.b3.ang = (st.b3.ang + dt * Math.min(7, Math.max(0.6, st.b3.rpm / 500))) % L.TAU;
      drawB3();
    }
    requestAnimationFrame(loop);
  }
  function bind(id, obj, k) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); if (obj === st.b1) st.b1.t = 0; drawActive(); }); }

  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m9-b1-m', st.b1, 'm'); bind('m9-b1-mp', st.b1, 'Mp'); bind('m9-b1-r', st.b1, 'R');
    bind('m9-b2-r', st.b2, 'r'); bind('m9-b2-f', st.b2, 'F'); bind('m9-b2-th', st.b2, 'theta');
    bind('m9-b3-p', st.b3, 'P'); bind('m9-b3-rpm', st.b3, 'rpm');
    var pl = document.getElementById('m9-b1-play'); if (pl) pl.addEventListener('click', function () { st.b1.run = !st.b1.run; pl.textContent = st.b1.run ? '⏸ Pausar' : '▶ Girar'; });
    // Botões Play/Pause e Reset da bancada 2 (chave sextavada) — agora presentes no HTML
    var p92 = document.getElementById('m9-b2-play');
    var r92 = document.getElementById('m9-b2-reset');
    if (p92) p92.addEventListener('click', function () { st.b2.run = !st.b2.run; p92.textContent = st.b2.run ? '⏸ Pausar' : '▶ Girar'; drawB2(); });
    if (r92) r92.addEventListener('click', function () { st.b2.ang = 0; st.b2.omega = 0; drawB2(); });
    L.bindAnims(window.CDIN_ANIMS_M9);
    L.observeTheme(drawActive);
    drawActive();
    requestAnimationFrame(loop);
  });
})();
