/* =========================================================================
   CDIN — M5 • Rotação de Partículas (3 Bancadas Engenharia)
   • Centrífuga giratória com rastro, paralelogramo a_c + a_t = a_res e g-force
   • Tacômetro industrial graduado + rotor animado projetando senoide sin(ωt)
   • Plataforma giratória síncrona comparando r₁ e r₂ + gráficos v(r) e a_c(r)
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;

  var st = {
    b1: { r: 0.18, rpm: 60, alpha: 2, th: 0.6, run: true },
    b2: { rpm: 1800, th: 0 },
    b3: { omega: 40, r1: 0.10, r2: 0.25, th: 0 }
  };
  var active = 'centrif', lastTs = 0;

  function drawB1() {
    var sc = L.setupCanvas('cv-m5-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    var hide = L.emDesafioOculto('cv-m5-b1');
    var f = b.rpm / 60, om = L.TAU * f, v = om * b.r, ac = om * om * b.r, at = b.alpha * b.r;
    var aRes = Math.hypot(ac, at), phi = Math.atan2(Math.abs(at), Math.max(ac, 1e-6)) * 180 / Math.PI;

    L.drawHeader(ctx, '1. Decomposição Vetorial no Movimento Circular: v, a_c, a_t e a_res', 'SP • Centrífuga de Laboratório  •  a_res = √(a_c² + a_t²)', T, w);

    L.drawPanel(ctx, 20, 48, 514, 336, 'Rotor da Centrífuga & Vetores Instantâneos', T);
    var cx = 276, cy = 222, R = Math.min(118, 52 + b.r * 130);

    // Eixos cartesianos + círculo da trajetória
    ctx.strokeStyle = T.gridMajor; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(cx - R - 38, cy); ctx.lineTo(cx + R + 38, cy); ctx.moveTo(cx, cy - R - 38); ctx.lineTo(cx, cy + R + 38); ctx.stroke();
    ctx.strokeStyle = L.rgba(T.axis, 0.55); ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, L.TAU); ctx.stroke(); ctx.setLineDash([]);

    // Rastro angular
    ctx.strokeStyle = L.rgba(T.primary, 0.30); ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy, R, -b.th, -b.th + 0.9, false); ctx.stroke(); ctx.lineCap = 'butt';

    // Arco de ângulo θ
    L.drawAngleArc(ctx, cx, cy, 34, 0, -b.th, 'θ', T.primary, T, true);

    var px = cx + R * Math.cos(b.th), py = cy - R * Math.sin(b.th);
    var urx = Math.cos(b.th), ury = -Math.sin(b.th), utx = -Math.sin(b.th), uty = -Math.cos(b.th);

    // Braço rígido da centrífuga + contrapeso
    var oppX = cx - R * Math.cos(b.th), oppY = cy + R * Math.sin(b.th);
    ctx.strokeStyle = T.textSec; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(oppX, oppY); ctx.lineTo(px, py); ctx.stroke();
    ctx.fillStyle = T.muted; ctx.beginPath(); ctx.arc(oppX, oppY, 7, 0, L.TAU); ctx.fill();
    L.drawPin(ctx, cx, cy, 10, T, T.primary);

    // Escalas visuais para vetores
    var vL = Math.min(84, Math.max(24, v * 20));
    var acL = Math.min(82, Math.max(24, Math.sqrt(ac) * 14));
    var atL = Math.min(62, Math.abs(at) * 18);
    var sg = at >= 0 ? 1 : -1;

    // Paralelogramo tracejado a_c + a_t = a_res
    // Desenha v primeiro e a_t ligeiramente deslocado p/ ambos os vetores tangentes ficarem 100% visíveis!
    L.drawArrow(ctx, px, py, px + utx * vL, py + uty * vL, T.primary, 2.8, 'v', { at: 'tip', offX: -urx * 13 + utx * 14, offY: -ury * 13 + uty * 14 });
    L.drawArrow(ctx, px, py, px - urx * acL, py - ury * acL, T.ok, 3.0, 'a_c', { at: 'tip', offX: -urx * 16, offY: -ury * 12 });
    if (Math.abs(at) > 0.05) {
      var tipAcX = px - urx * acL, tipAcY = py - ury * acL;
      var tipAtX = px + sg * utx * atL, tipAtY = py + sg * uty * atL;
      var tipResX = tipAcX + sg * utx * atL, tipResY = tipAcY + sg * uty * atL;
      ctx.strokeStyle = L.rgba(T.danger, 0.45); ctx.lineWidth = 1.4; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(tipAcX, tipAcY); ctx.lineTo(tipResX, tipResY); ctx.lineTo(tipAtX, tipAtY); ctx.stroke(); ctx.setLineDash([]);
      // Pequeno deslocamento radial externo (4px) p/ a_t não se esconder sob v
      var oxAt = urx * 4, oyAt = ury * 4;
      L.drawArrow(ctx, px + oxAt, py + oyAt, tipAtX + oxAt, tipAtY + oyAt, T.accent, 3.2, 'a_t', { at: 'tip', offX: urx * 16 + sg * utx * 8, offY: ury * 16 + sg * uty * 8 });
      L.drawArrow(ctx, px, py, tipResX, tipResY, T.danger, 2.8, 'a_res', { at: 'tip', offX: -urx * 18, offY: -ury * 14 });
    }

    // Tubo/massa na ponta
    ctx.fillStyle = T.primary; ctx.strokeStyle = T.card; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(px, py, 10, 0, L.TAU); ctx.fill(); ctx.stroke();

    // Painel direito: Leituras & força g
    L.drawPanel(ctx, 550, 48, 390, 336, 'Grandezas Instantâneas (SI)', T);
    var rows = [
      ['Velocidade angular ω', hide ? '??? rad/s' : L.fmt(om, 2) + ' rad/s', T.primary],
      ['Frequência f / Período T', L.fmt(f, 2) + ' Hz  /  ' + L.fmt(1 / Math.max(0.01, f), 2) + ' s', T.text],
      ['Velocidade linear v = ω·r', hide ? '??? m/s' : L.fmt(v, 2) + ' m/s', T.primary],
      ['Acel. centrípeta a_c = ω²·r', hide ? '??? m/s²' : L.fmt(ac, 2) + ' m/s²', T.ok],
      ['Acel. tangencial a_t = α·r', L.fmtS(at, 2) + ' m/s²', T.accent],
      ['|a_res| = √(a_c² + a_t²)', hide ? '??? m/s²' : L.fmt(aRes, 2) + ' m/s²', T.danger],
      ['Ângulo com raio (φ)', hide ? '???°' : L.fmt(phi, 1) + '°', T.blue]
    ];
    rows.forEach(function (r, i) {
      var ry = 104 + i * 32;
      ctx.fillStyle = T.textSec; ctx.font = '600 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(r[0], 570, ry);
      ctx.fillStyle = r[2]; ctx.font = '800 11.5px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(r[1], 920, ry);
    });
    // Medidor de força g
    var gVal = ac / 9.81;
    ctx.fillStyle = T.textSec; ctx.font = '700 10.5px ui-monospace, monospace'; ctx.textAlign = 'left';
    ctx.fillText('Força g equivalente:', 570, 338);
    ctx.fillStyle = T.gridMajor; ctx.beginPath(); ctx.roundRect(570, 346, 350, 18, 5); ctx.fill();
    ctx.fillStyle = gVal > 10 ? T.danger : gVal > 4 ? T.accent : T.ok;
    ctx.beginPath(); ctx.roundRect(570, 346, Math.max(8, Math.min(350, (gVal / 20) * 350)), 18, 5); ctx.fill();
    L.drawBadge(ctx, 888, 335, hide ? '??? g' : L.fmt(gVal, 2) + ' g', T.ok, null, 'right');

    L.wm(ctx, w, h);
    L.setText('m5-b1-r-v', L.fmt(b.r, 2) + ' m'); L.setText('m5-b1-rpm-v', b.rpm + ' rpm'); L.setText('m5-b1-a-v', L.fmt(b.alpha, 1) + ' rad/s²');
    L.setText('k-m5-w', L.fmt(om, 2) + ' rad/s'); L.setText('k-m5-v', L.fmt(v, 2) + ' m/s'); L.setText('k-m5-ac', L.fmt(gVal, 1) + ' g');

    L.setEq('cv-m5-b1', hide
      ? '\\omega = \\dfrac{2\\pi N}{60}, \\qquad a_c = \\omega^2 r, \\qquad a_t = \\alpha r, \\qquad a_{\\text{res}} = \\sqrt{a_c^2 + a_t^2}'
      : '\\omega = ' + L.fmtTex(om, 2) + '\\;\\text{rad/s}, \\quad v = ' + L.fmtTex(v, 2) + '\\;\\text{m/s}, \\quad a_c = \\mathbf{' + L.fmtTex(ac, 2) + '\\;\\text{m/s}^2}\\;(' + L.fmtTex(gVal, 1) + '\\,g), \\quad a_{\\text{res}} = ' + L.fmtTex(aRes, 2) + '\\;\\text{m/s}^2');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m5-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, rpm = st.b2.rpm;
    var f = rpm / 60, om = L.TAU * f, period = f > 0 ? 1 / f : 0;

    L.drawHeader(ctx, '2. Tacômetro Industrial & Projeção Harmônica: RPM ↔ Hz ↔ rad/s', 'Conversão exata para o SI  •  1 volta = 2π rad', T, w);

    // Painel esquerdo: Mostrador analógico graduado
    L.drawPanel(ctx, 20, 48, 456, 336, 'Tacômetro Graduado (0 – 6 000 rpm)', T);
    var cx = 248, cy = 246, R = 148, frac = Math.min(1, rpm / 6000);
    // Zonas de cor
    ctx.lineWidth = 22; ctx.lineCap = 'butt';
    ctx.strokeStyle = L.rgba(T.ok, 0.35); ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, Math.PI + 0.55 * Math.PI); ctx.stroke();
    ctx.strokeStyle = L.rgba(T.accent, 0.40); ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI + 0.55 * Math.PI, Math.PI + 0.80 * Math.PI); ctx.stroke();
    ctx.strokeStyle = L.rgba(T.danger, 0.45); ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI + 0.80 * Math.PI, Math.PI * 2); ctx.stroke();

    // Ticks
    for (var tk = 0; tk <= 6; tk++) {
      var ta = Math.PI + (tk / 6) * Math.PI;
      ctx.strokeStyle = T.axis; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx + (R - 14) * Math.cos(ta), cy + (R - 14) * Math.sin(ta));
      ctx.lineTo(cx + (R + 12) * Math.cos(ta), cy + (R + 12) * Math.sin(ta));
      ctx.stroke();
      ctx.fillStyle = T.textSec; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(tk + 'k', cx + (R + 26) * Math.cos(ta), cy + (R + 26) * Math.sin(ta) + 3);
    }
    // Ponteiro
    var ang = Math.PI + frac * Math.PI;
    ctx.strokeStyle = T.primary; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + (R - 16) * Math.cos(ang), cy + (R - 16) * Math.sin(ang)); ctx.stroke();
    ctx.fillStyle = T.axis; ctx.beginPath(); ctx.arc(cx, cy, 12, 0, L.TAU); ctx.fill();
    ctx.fillStyle = T.text; ctx.font = '900 28px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(rpm + ' rpm', cx, cy + 56);
    ctx.fillStyle = T.primary; ctx.font = '800 13px ui-monospace, monospace';
    ctx.fillText('f = ' + L.fmt(f, 2) + ' Hz   |   ω = ' + L.fmt(om, 1) + ' rad/s', cx, cy + 84);
    ctx.fillStyle = T.textSec; ctx.font = '700 12px ui-monospace, monospace';
    ctx.fillText('Período T = 1/f = ' + L.fmt(period, 4) + ' s', cx, cy + 108);

    // Painel direito: Rotor animado + senoide sin(θ) mostrando o período T
    L.drawPanel(ctx, 494, 48, 446, 336, 'Rotor Giratório & Onda Periódica y(t) = sen(ωt)', T);
    var rcx = 582, rcy = 212, rR = 54;
    L.drawWheel(ctx, rcx, rcy, rR, -st.b2.th, T.primary, false, 'ω', T);
    var dotX = rcx + rR * Math.cos(-st.b2.th), dotY = rcy + rR * Math.sin(-st.b2.th);
    // Projeção horizontal para a senoide
    var wx0 = 668, wW = 248;
    ctx.strokeStyle = L.rgba(T.accent, 0.7); ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(dotX, dotY); ctx.lineTo(wx0, dotY); ctx.stroke(); ctx.setLineDash([]);
    // Eixo da onda
    ctx.strokeStyle = T.axis; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(wx0, rcy); ctx.lineTo(wx0 + wW, rcy); ctx.stroke();
    // 2 ciclos completos de senoide
    ctx.strokeStyle = T.accent; ctx.lineWidth = 2.6; ctx.beginPath();
    for (var s = 0; s <= 120; s++) {
      var u = s / 120;
      var sy = rcy + rR * Math.sin(-st.b2.th - u * L.TAU * 2);
      var sx = wx0 + u * wW;
      if (s === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.fillStyle = T.accent; ctx.strokeStyle = T.card; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(wx0, dotY, 6, 0, L.TAU); ctx.fill(); ctx.stroke();
    // Cota do período T = 1 ciclo
    L.drawDim(ctx, wx0, rcy + rR + 30, wx0 + wW / 2, rcy + rR + 30, '1 ciclo: T = ' + L.fmt(period, 4) + ' s', T.blue, T);

    L.wm(ctx, w, h);
    L.setText('m5-b2-rpm-v', rpm + ' rpm');
    L.setText('k-m5-f', L.fmt(f, 2) + ' Hz'); L.setText('k-m5-om2', L.fmt(om, 1) + ' rad/s'); L.setText('k-m5-T', L.fmt(period, 4) + ' s');

    L.setEq('cv-m5-b2',
      'f = \\dfrac{' + rpm + '}{60} = \\mathbf{' + L.fmtTex(f, 2) + '\\;\\text{Hz}}, \\qquad \\omega = 2\\pi f = \\mathbf{' + L.fmtTex(om, 1) + '\\;\\text{rad/s}}, \\qquad T = \\dfrac{1}{f} = \\mathbf{' + L.fmtTex(period, 4) + '\\;\\text{s}}');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m5-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    L.drawHeader(ctx, '3. Perfil Radial: v(r) = ω·r  e  a_c(r) = ω²·r', 'Mesmo corpo rígido ⇒ mesma ω = ' + b.omega + ' rad/s para todos os raios!', T, w);

    // Painel esquerdo: disco girando com r1 e r2 sincronizados
    L.drawPanel(ctx, 20, 48, 304, 336, 'Disco Giratório (ω comum)', T);
    var cx = 172, cy = 216, Rmax = 114;
    ctx.fillStyle = T.dark ? 'rgba(251,146,60,0.08)' : '#FFF7ED';
    ctx.strokeStyle = T.border; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, Rmax, 0, L.TAU); ctx.fill(); ctx.stroke();
    var pR1 = (b.r1 / 0.5) * Rmax, pR2 = (b.r2 / 0.5) * Rmax;
    [ [pR1, T.ok, 'r₁=' + L.fmt(b.r1, 2) + 'm'], [pR2, T.accent, 'r₂=' + L.fmt(b.r2, 2) + 'm'] ].forEach(function (pt) {
      ctx.strokeStyle = L.rgba(pt[1], 0.35); ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.arc(cx, cy, pt[0], 0, L.TAU); ctx.stroke(); ctx.setLineDash([]);
    });
    // Raio sólido girando
    var ex = cx + Rmax * Math.cos(b.th), ey = cy - Rmax * Math.sin(b.th);
    ctx.strokeStyle = T.axis; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
    L.drawPin(ctx, cx, cy, 7, T, T.primary);

    var utx = -Math.sin(b.th), uty = -Math.cos(b.th);
    [[pR1, T.ok, b.omega * b.r1, '1'], [pR2, T.accent, b.omega * b.r2, '2']].forEach(function (pt) {
      var x = cx + pt[0] * Math.cos(b.th), y = cy - pt[0] * Math.sin(b.th);
      var vl = Math.min(54, 14 + pt[2] * 2.2);
      L.drawArrow(ctx, x, y, x + utx * vl, y + uty * vl, pt[1], 2.5, 'v' + pt[3], { at: 'tip', offX: utx * 10, offY: uty * 10 });
      ctx.fillStyle = pt[1]; ctx.strokeStyle = T.card; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(x, y, 7, 0, L.TAU); ctx.fill(); ctx.stroke();
    });
    L.drawBadge(ctx, cx, 358, 'Razão r₂/r₁ = v₂/v₁ = a_c2/a_c1 = ' + L.fmt(b.r2 / b.r1, 2) + '×', T.primary, null, 'center');

    // Gráficos v(r) e a_c(r) à direita
    var N = 60, rM = 0.5, xs = [], vs = [], acs = [];
    for (var i = 0; i <= N; i++) { var r = (i / N) * rM; xs.push(r); vs.push(b.omega * r); acs.push(b.omega * b.omega * r); }

    var g1 = L.drawPlot(ctx, 386, 76, 250, 254, {
      T: T, xs: xs, vals: vs, xMin: 0, xMax: rM, color: T.primary, fill: L.rgba(T.primary, 0.14),
      title: 'v(r) = ω·r [m/s]', rightNote: 'incl. = ω', xLabel: 'Raio r (m)', xUnit: '', nx: 5, ny: 4
    });
    var g2 = L.drawPlot(ctx, 692, 76, 250, 254, {
      T: T, xs: xs, vals: acs, xMin: 0, xMax: rM, color: T.danger, fill: L.rgba(T.danger, 0.12),
      title: 'a_c(r) = ω²·r [m/s²]', rightNote: 'incl. = ω²', xLabel: 'Raio r (m)', xUnit: '', nx: 5, ny: 4
    });
    L.drawCursor(ctx, g1, g1.txVal(b.r1), b.omega * b.r1, g1.y0, 76, T.ok, 'r₁', T);
    L.drawCursor(ctx, g1, g1.txVal(b.r2), b.omega * b.r2, g1.y0, 76, T.accent, 'r₂', T);
    L.drawCursor(ctx, g2, g2.txVal(b.r1), b.omega * b.omega * b.r1, g2.y0, 76, T.ok, 'r₁', T);
    L.drawCursor(ctx, g2, g2.txVal(b.r2), b.omega * b.omega * b.r2, g2.y0, 76, T.accent, 'r₂', T);

    L.wm(ctx, w, h);
    L.setText('m5-b3-w-v', b.omega + ' rad/s'); L.setText('m5-b3-r1-v', L.fmt(b.r1, 2) + ' m'); L.setText('m5-b3-r2-v', L.fmt(b.r2, 2) + ' m');
    L.setText('k-m5-v1', L.fmt(b.omega * b.r1, 2) + ' m/s'); L.setText('k-m5-v2', L.fmt(b.omega * b.r2, 2) + ' m/s');
    L.setText('k-m5-raz', L.fmt(b.r2 / b.r1, 2) + '×');

    L.setEq('cv-m5-b3',
      'v_1 = ' + L.fmtTex(b.omega * b.r1, 2) + '\\;\\text{m/s}, \\quad v_2 = ' + L.fmtTex(b.omega * b.r2, 2) + '\\;\\text{m/s}, \\qquad a_{c,1} = ' + L.fmtTex(b.omega * b.omega * b.r1, 1) + '\\;\\text{m/s}^2, \\quad a_{c,2} = ' + L.fmtTex(b.omega * b.omega * b.r2, 1) + '\\;\\text{m/s}^2');
  }

  function drawActive() { if (active === 'centrif') drawB1(); else if (active === 'taco') drawB2(); else drawB3(); }
  function loop(ts) {
    if (!lastTs) lastTs = ts; var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (st.b1.run && active === 'centrif') { st.b1.th = (st.b1.th + Math.min(6, Math.max(0.5, (st.b1.rpm / 60) * 1.4)) * dt) % L.TAU; drawB1(); }
    else if (active === 'taco') { st.b2.th = (st.b2.th + Math.min(8, Math.max(0.5, (st.b2.rpm / 600))) * dt) % L.TAU; drawB2(); }
    else if (active === 'raios') { st.b3.th = (st.b3.th + Math.min(3.5, Math.max(0.4, st.b3.omega / 22)) * dt) % L.TAU; drawB3(); }
    requestAnimationFrame(loop);
  }
  function bind(id, obj, k) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); drawActive(); }); }

  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m5-b1-r', st.b1, 'r'); bind('m5-b1-rpm', st.b1, 'rpm'); bind('m5-b1-a', st.b1, 'alpha');
    bind('m5-b2-rpm', st.b2, 'rpm');
    bind('m5-b3-w', st.b3, 'omega'); bind('m5-b3-r1', st.b3, 'r1'); bind('m5-b3-r2', st.b3, 'r2');
    var pl = document.getElementById('m5-b1-play'); if (pl) pl.addEventListener('click', function () { st.b1.run = !st.b1.run; pl.textContent = st.b1.run ? '⏸ Pausar' : '▶ Girar'; });
    L.bindAnims(window.CDIN_ANIMS_M5);
    L.observeTheme(drawActive);
    drawActive();
    requestAnimationFrame(loop);
  });
})();
