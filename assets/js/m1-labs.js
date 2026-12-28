/* =========================================================================
   CDIN — M1 • Cinemática de Partículas: Cálculo (3 Bancadas Engenharia)
   • Derivação polinomial com trilho 1D animado, inversões v=0 e 3 gráficos
   • Integração sucessiva analítica exata com áreas sombreadas ao vivo
   • Freio magnético a(t) = −k·t com bobinas, barreira em 100 m e curvas
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB;
  if (!L) return;

  var st = {
    b1: { c3: 1, c2: -4, c1: 3, tmax: 5, phase: 0 },
    b2: { v0: 3, s0: 7.5, c2: 1, c1: -8, c0: 16, tmax: 4, phase: 0.99 },
    b3: { v0: 70, k: 2, phase: 0 }
  };
  var active = 'deriv', lastTs = 0;

  function drawB1() {
    var sc = L.setupCanvas('cv-m1-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    var hide = L.emDesafioOculto('cv-m1-b1');

    var fnS = function (t) { return b.c3 * t * t * t + b.c2 * t * t + b.c1 * t; };
    var fnV = function (t) { return 3 * b.c3 * t * t + 2 * b.c2 * t + b.c1; };
    var fnA = function (t) { return 6 * b.c3 * t + 2 * b.c2; };

    L.drawHeader(ctx, '1. Derivação Polinomial: s(t) → v(t) → a(t)', 'Trilho 1D sincronizado  •  Pontos vermelhos: inversões (v = 0)', T, w);

    // Trilho superior com partícula se movendo em s(t) real
    var N = 240, xs = [], sV = [], vV = [], aV = [], dist = 0;
    var sMin = Infinity, sMax = -Infinity;
    for (var i = 0; i <= N; i++) {
      var ti = (i / N) * b.tmax;
      var s = fnS(ti), v = fnV(ti), a = fnA(ti);
      xs.push(ti); sV.push(s); vV.push(v); aV.push(a);
      if (s < sMin) sMin = s; if (s > sMax) sMax = s;
      if (i > 0) dist += Math.abs(sV[i] - sV[i - 1]);
    }
    var sPad = Math.max(1, (sMax - sMin) * 0.12);
    var rMin = sMin - sPad, rMax = sMax + sPad;
    var rx0 = 66, rw = 858, ry = 66;
    var xOfS = function (sv) { return rx0 + ((sv - rMin) / (rMax - rMin)) * rw; };

    // Régua do trilho
    ctx.strokeStyle = T.border; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(rx0, ry); ctx.lineTo(rx0 + rw, ry); ctx.stroke();
    ctx.lineCap = 'butt';
    // Marca do zero se visível
    if (rMin <= 0 && rMax >= 0) {
      ctx.strokeStyle = T.axis; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(xOfS(0), ry - 10); ctx.lineTo(xOfS(0), ry + 10); ctx.stroke();
      ctx.fillStyle = T.textSec; ctx.font = '700 9px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('s = 0', xOfS(0), ry + 21);
    }
    // Raízes de v(t) = 0 (pontos de inversão)
    var roots = [];
    var A = 3 * b.c3, B = 2 * b.c2, C = b.c1;
    if (Math.abs(A) < 1e-6) {
      if (Math.abs(B) > 1e-6) { var r0 = -C / B; if (r0 > 0.02 && r0 < b.tmax - 0.02) roots.push(r0); }
    } else {
      var disc = B * B - 4 * A * C;
      if (disc >= 0) {
        [(-B - Math.sqrt(disc)) / (2 * A), (-B + Math.sqrt(disc)) / (2 * A)].forEach(function (rr) {
          if (rr > 0.02 && rr < b.tmax - 0.02) roots.push(rr);
        });
      }
    }
    roots.sort(function (a, c) { return a - c; });
    roots.forEach(function (rr) {
      var sx = xOfS(fnS(rr));
      ctx.fillStyle = L.rgba(T.danger, 0.22); ctx.beginPath(); ctx.arc(sx, ry, 10, 0, L.TAU); ctx.fill();
      ctx.fillStyle = T.danger; ctx.beginPath(); ctx.arc(sx, ry, 3.8, 0, L.TAU); ctx.fill();
      ctx.font = '700 8.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('v=0 (t=' + L.fmt(rr, 2) + 's)', sx, ry - 15);
    });
    // Partícula animada
    var tNow = b.phase * b.tmax;
    var sNow = fnS(tNow), vNow = fnV(tNow), aNow = fnA(tNow);
    var pxNow = xOfS(sNow);
    // Rastro sutil
    var iEnd = Math.floor(b.phase * N);
    ctx.strokeStyle = L.rgba(T.primary, 0.35); ctx.lineWidth = 3; ctx.beginPath();
    for (var tr = Math.max(0, iEnd - 30); tr <= iEnd; tr++) {
      var txp = xOfS(sV[tr]);
      if (tr === Math.max(0, iEnd - 30)) ctx.moveTo(txp, ry); else ctx.lineTo(txp, ry);
    }
    ctx.stroke();
    ctx.fillStyle = T.primary; ctx.strokeStyle = T.card; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(pxNow, ry, 8.5, 0, L.TAU); ctx.fill(); ctx.stroke();
    if (Math.abs(vNow) > 0.3) {
      var vl = Math.sign(vNow) * Math.min(58, 12 + Math.abs(vNow) * 1.4);
      L.drawArrow(ctx, pxNow, ry, pxNow + vl, ry, T.accent, 2.5, '', { head: 7 });
    }
    L.drawBadge(ctx, rx0 + 4, ry + 21, 't = ' + L.fmt(tNow, 2) + ' s  •  s = ' + L.fmtS(sNow, 1) + ' m  •  v = ' + L.fmtS(vNow, 1) + ' m/s', T.primary, T.card, 'left', '700 9.5px ui-monospace, monospace');
    L.drawBadge(ctx, rx0 + rw - 4, ry + 21, roots.length + (roots.length === 1 ? ' inversão' : ' inversões') + ' no intervalo', roots.length ? T.danger : T.ok, T.card, 'right', '700 9.5px ui-monospace, monospace');

    // 3 gráficos lado a lado SEM sobreposição de cards (padL=46, padR=14 → gap=74px deixa 14px livres!)
    var gW = 232, gH = 216, gY = 132, gap = 74, gx0 = 74;
    var vLines = roots.map(function (rr) { return { x: rr, color: L.rgba(T.danger, 0.75), dash: [4, 3] }; });

    var gpS = L.drawPlot(ctx, gx0, gY, gW, gH, {
      T: T, xs: xs, vals: sV, xMin: 0, xMax: b.tmax, color: T.primary,
      title: 'Posição s(t) [m]', rightNote: hide ? '' : 'Δs=' + L.fmtS(sV[N] - sV[0], 1),
      xLabel: 't (s)', nx: 5, ny: 4, vLines: vLines
    });
    var gpV = L.drawPlot(ctx, gx0 + gW + gap, gY, gW, gH, {
      T: T, xs: xs, vals: vV, xMin: 0, xMax: b.tmax, color: T.accent,
      fill: L.rgba(T.accent, 0.14),
      title: 'Velocidade v(t) = ds/dt [m/s]',
      xLabel: 't (s)', nx: 5, ny: 4, vLines: vLines
    });
    var gpA = L.drawPlot(ctx, gx0 + (gW + gap) * 2, gY, gW, gH, {
      T: T, xs: xs, vals: aV, xMin: 0, xMax: b.tmax, color: T.ok,
      title: 'Aceleração a(t) = dv/dt [m/s²]',
      xLabel: 't (s)', nx: 5, ny: 4, vLines: vLines
    });

    // Pontos de inversão destacados em s(t) e v(t)
    roots.forEach(function (rr) {
      ctx.fillStyle = T.danger; ctx.strokeStyle = T.card; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(gpS.txVal(rr), gpS.ty(fnS(rr)), 5, 0, L.TAU); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(gpV.txVal(rr), gpV.ty(0), 5, 0, L.TAU); ctx.fill(); ctx.stroke();
    });

    // Cursores sincronizados
    L.drawCursor(ctx, gpS, gpS.txVal(tNow), sNow, gpS.y0, gY, T.primary, null, T);
    L.drawCursor(ctx, gpV, gpV.txVal(tNow), vNow, gpV.y0, gY, T.accent, null, T);
    L.drawCursor(ctx, gpA, gpA.txVal(tNow), aNow, gpA.y0, gY, T.ok, null, T);

    L.wm(ctx, w, h);
    L.setText('m1-b1-c3-v', L.fmtS(b.c3, 1)); L.setText('m1-b1-c2-v', L.fmtS(b.c2, 1));
    L.setText('m1-b1-c1-v', L.fmtS(b.c1, 1)); L.setText('m1-b1-t-v', L.fmt(b.tmax, 1) + ' s');
    L.setText('k-m1-ds', L.fmtS(sV[N] - sV[0], 2) + ' m'); L.setText('k-m1-d', L.fmt(dist, 2) + ' m');
    L.setText('k-m1-vf', L.fmtS(vV[N], 2) + ' m/s'); L.setText('k-m1-af', L.fmtS(aV[N], 2) + ' m/s²');

    var sgn = function (n) { return n >= 0 ? ' + ' + L.fmtTex(n, 1) : ' - ' + L.fmtTex(Math.abs(n), 1); };
    L.setEq('cv-m1-b1',
      's(t)=' + L.fmtTex(b.c3, 1) + 't^3' + sgn(b.c2) + 't^2' + sgn(b.c1) + 't' +
      '\\quad\\Longrightarrow\\quad v(t)=' + L.fmtTex(3 * b.c3, 1) + 't^2' + sgn(2 * b.c2) + 't' + sgn(b.c1) +
      '\\quad\\Longrightarrow\\quad a(t)=' + L.fmtTex(6 * b.c3, 1) + 't' + sgn(2 * b.c2));
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m1-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var hide = L.emDesafioOculto('cv-m1-b2');

    // Integração analítica exata!
    var fnA = function (t) { return b.c2 * t * t + b.c1 * t + b.c0; };
    var fnV = function (t) { return b.v0 + (b.c2 / 3) * t * t * t + (b.c1 / 2) * t * t + b.c0 * t; };
    var fnS = function (t) { return b.s0 + b.v0 * t + (b.c2 / 12) * Math.pow(t, 4) + (b.c1 / 6) * t * t * t + (b.c0 / 2) * t * t; };

    L.drawHeader(ctx, '2. Integração Sucessiva Exata: a(t) → v(t) → s(t)', 'SP1 • Somar sempre condições iniciais (v₀ e s₀)!', T, w);
    var N = 160, xs = [], aV = [], vV = [], sV = [];
    for (var i = 0; i <= N; i++) {
      var ti = (i / N) * b.tmax;
      xs.push(ti); aV.push(fnA(ti)); vV.push(fnV(ti)); sV.push(fnS(ti));
    }
    var tNow = b.phase * b.tmax;

    var gW = 232, gH = 258, gY = 76, gap = 74, gx0 = 74;
    var gpA = L.drawPlot(ctx, gx0, gY, gW, gH, {
      T: T, xs: xs, vals: aV, xMin: 0, xMax: b.tmax, color: T.ok,
      fill: L.rgba(T.ok, 0.20),
      title: '1. a(t) [m/s²]', rightNote: 'Área = Δv',
      xLabel: 'Tempo t (s)', nx: 4, ny: 4
    });
    var gpV = L.drawPlot(ctx, gx0 + gW + gap, gY, gW, gH, {
      T: T, xs: xs, vals: vV, xMin: 0, xMax: b.tmax, color: T.accent,
      fill: L.rgba(T.accent, 0.18),
      title: '2. v(t) = v₀ + ∫a dt [m/s]', rightNote: 'Área = Δs',
      xLabel: 'Tempo t (s)', nx: 4, ny: 4,
      hLines: [{ y: 20, color: T.danger, label: 'limite 20 m/s' }]
    });
    var gpS = L.drawPlot(ctx, gx0 + (gW + gap) * 2, gY, gW, gH, {
      T: T, xs: xs, vals: sV, xMin: 0, xMax: b.tmax, color: T.primary,
      title: '3. s(t) = s₀ + ∫v dt [m]',
      xLabel: 'Tempo t (s)', nx: 4, ny: 4
    });

    // Conectores "∫" centralizados exatamente no vão entre os cards (gap livre = 14px)
    [gx0 + gW + 14 + (gap - 60) / 2, gx0 + 2 * gW + gap + 14 + (gap - 60) / 2].forEach(function (mx) {
      L.drawBadge(ctx, mx, gY + gH / 2, '∫', T.primary, T.card, 'center', '900 13px Georgia, serif');
    });

    L.drawCursor(ctx, gpA, gpA.txVal(tNow), fnA(tNow), gpA.y0, gY, T.ok, hide ? '' : L.fmt(fnA(tNow), 1), T);
    L.drawCursor(ctx, gpV, gpV.txVal(tNow), fnV(tNow), gpV.y0, gY, T.accent, hide ? '???' : L.fmt(fnV(tNow), 1), T);
    L.drawCursor(ctx, gpS, gpS.txVal(tNow), fnS(tNow), gpS.y0, gY, T.primary, hide ? '???' : L.fmt(fnS(tNow), 1), T);

    // Status de conformidade abaixo dos gráficos
    var vf = fnV(b.tmax), sf = fnS(b.tmax), ok = vf <= 20;
    L.drawBadge(ctx, 480, 378, hide ? 'MODO DESAFIO: calcule v(4) e s(4)' : ('v(' + L.fmt(b.tmax, 0) + ') = ' + L.fmt(vf, 2) + ' m/s  •  s(' + L.fmt(b.tmax, 0) + ') = ' + L.fmt(sf, 2) + ' m  •  ' + (ok ? 'CONFORME (≤ 20 m/s)' : 'EXCEDE LIMITE DE 20 m/s!')), hide ? T.accent : (ok ? T.ok : T.danger), T.card, 'center');

    L.wm(ctx, w, h);
    L.setText('m1-b2-v0-v', L.fmt(b.v0, 1) + ' m/s'); L.setText('m1-b2-s0-v', L.fmt(b.s0, 1) + ' m'); L.setText('m1-b2-c2-v', L.fmt(b.c2, 2));
    L.setText('k-m1-v4', L.fmt(vf, 2) + ' m/s'); L.setText('k-m1-s4', L.fmt(sf, 2) + ' m');
    L.setText('k-m1-lim', ok ? 'CONFORME (≤20)' : 'EXCEDE 20 m/s!');

    L.setEq('cv-m1-b2', hide
      ? 'v(t) = v_0 + \\int_0^t \\left(' + L.fmtTex(b.c2, 2) + '\\tau^2 - 8\\tau + 16\\right)d\\tau, \\qquad s(t) = s_0 + \\int_0^t v(\\tau)\\,d\\tau'
      : 'v(' + L.fmtTex(b.tmax, 0) + ') = ' + L.fmtTex(b.v0, 1) + ' + \\Delta v = \\mathbf{' + L.fmtTex(vf, 2) + '\\;\\text{m/s}}, \\qquad s(' + L.fmtTex(b.tmax, 0) + ') = ' + L.fmtTex(b.s0, 1) + ' + \\Delta s = \\mathbf{' + L.fmtTex(sf, 2) + '\\;\\text{m}}');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m1-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    var hide = L.emDesafioOculto('cv-m1-b3');
    var tp = Math.sqrt((2 * b.v0) / b.k);
    var sp = b.v0 * tp - (b.k * tp * tp * tp) / 6;
    var safe = sp <= 100;

    L.drawHeader(ctx, '3. Freio Magnético Variável: a(t) = −k·t', 'SP2 • Barreira de segurança fixa em s = 100 m', T, w);

    // Pista superior com bobinas eletromagnéticas e barreira hachurada
    var px0 = 62, pw = 838, py = 74;
    var sMax = Math.max(125, hide ? 130 : sp * 1.12);
    var xOf = function (s) { return px0 + (s / sMax) * pw; };

    // Bobinas de frenagem ao longo do trilho
    ctx.fillStyle = T.dark ? '#1E293B' : '#E2E8F0';
    ctx.fillRect(px0, py + 12, pw, 16);
    var tNow = b.phase * tp;
    var sNow = Math.max(0, b.v0 * tNow - (b.k * tNow * tNow * tNow) / 6);
    var vNow = Math.max(0, b.v0 - 0.5 * b.k * tNow * tNow);
    var aMag = b.k * tNow;
    for (var bx = px0 + 18; bx < px0 + pw - 20; bx += 36) {
      var activeCoil = bx <= xOf(Math.min(sNow, sMax));
      ctx.fillStyle = activeCoil ? L.rgba(T.blue, 0.45) : L.rgba(T.muted, 0.28);
      ctx.strokeStyle = activeCoil ? T.blue : T.border;
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(bx, py + 14, 20, 12, 3); ctx.fill(); ctx.stroke();
    }
    // Barreira em 100 m
    var xBar = xOf(100);
    L.drawHatch(ctx, xBar, py - 24, 18, 56, 'v', T);
    ctx.strokeStyle = T.danger; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(xBar, py - 24); ctx.lineTo(xBar, py + 32); ctx.stroke();
    L.drawBadge(ctx, xBar + 9, py - 32, 'Barreira 100 m', T.danger, T.card, 'center');

    // Cápsula maglev animada
    var xPod = Math.min(xOf(sNow), w - 58);
    L.drawBlock(ctx, xPod - 28, py - 10, 56, 22, T.primary, 'MAG', T, { radius: 8, font: '900 9.5px ui-monospace, monospace' });
    if (vNow > 0.5) L.drawArrow(ctx, xPod + 30, py + 1, xPod + 30 + Math.min(68, vNow * 0.9), py + 1, T.accent, 2.6, L.fmt(vNow, 0) + ' m/s', { offY: -13, at: 'tip' });
    if (aMag > 0.5) L.drawArrow(ctx, xPod - 30, py + 1, xPod - 30 - Math.min(64, aMag * 3.0), py + 1, T.blue, 2.4, '−' + L.fmt(aMag, 1) + ' m/s²', { offY: -13, at: 'tip' });

    // 2 gráficos sincronizados abaixo
    var N = 140, xs = [], vs = [], ss = [];
    for (var i = 0; i <= N; i++) {
      var ti = (i / N) * tp;
      xs.push(ti);
      vs.push(Math.max(0, b.v0 - 0.5 * b.k * ti * ti));
      ss.push(b.v0 * ti - (b.k * ti * ti * ti) / 6);
    }
    var gpV = L.drawPlot(ctx, 68, 152, 392, 200, {
      T: T, xs: xs, vals: vs, xMin: 0, xMax: hide ? Math.max(tp * 1.1, 8) : tp, min: 0, max: b.v0 * 1.12,
      color: T.accent, fill: L.rgba(T.accent, 0.16),
      title: 'v(t) = v₀ − ½k·t² [m/s]',
      rightNote: hide ? 't_p = ??? s' : 't_p = ' + L.fmt(tp, 2) + ' s',
      xLabel: 'Tempo t (s)', xUnit: ' s', nx: 5, ny: 4
    });
    var gpS = L.drawPlot(ctx, 526, 152, 392, 200, {
      T: T, xs: xs, vals: ss, xMin: 0, xMax: hide ? Math.max(tp * 1.1, 8) : tp, min: 0, max: Math.max(sp, 115) * 1.08,
      color: hide ? T.primary : (safe ? T.ok : T.danger), fill: L.rgba(hide ? T.primary : (safe ? T.ok : T.danger), 0.14),
      title: 's(t) = v₀t − ⅙k·t³ [m]',
      rightNote: hide ? 's_p = ??? m' : 's_p = ' + L.fmt(sp, 1) + ' m (' + (safe ? 'SEGURO' : 'COLIDE!') + ')',
      xLabel: 'Tempo t (s)', xUnit: ' s', nx: 5, ny: 4,
      hLines: [{ y: 100, color: T.danger, label: 'Barreira: 100 m', align: 'left' }]
    });
    L.drawCursor(ctx, gpV, gpV.txVal(tNow), vNow, gpV.y0, 152, T.accent, null, T);
    L.drawCursor(ctx, gpS, gpS.txVal(tNow), sNow, gpS.y0, 152, hide ? T.primary : (safe ? T.ok : T.danger), null, T);

    L.wm(ctx, w, h);
    L.setText('m1-b3-v0-v', b.v0 + ' m/s'); L.setText('m1-b3-k-v', L.fmt(b.k, 1) + ' m/s³');
    L.setText('k-m1-tp', L.fmt(tp, 2) + ' s'); L.setText('k-m1-sp', L.fmt(sp, 1) + ' m');
    L.setText('k-m1-safe', safe ? 'PARA ANTES!' : 'COLIDE! (+k)');

    L.setEq('cv-m1-b3', hide
      ? 'a(t) = -k t \\implies v(t) = v_0 - \\tfrac{1}{2}k t^2 = 0 \\implies t_p = \\sqrt{\\dfrac{2v_0}{k}}, \\qquad s_p = v_0 t_p - \\tfrac{1}{6}k t_p^3'
      : 't_p = \\sqrt{\\dfrac{2\\cdot ' + b.v0 + '}{' + L.fmtTex(b.k, 1) + '}} = \\mathbf{' + L.fmtTex(tp, 2) + '\\;\\text{s}}, \\qquad s_p = \\mathbf{' + L.fmtTex(sp, 1) + '\\;\\text{m}} \\;(' + (safe ? '\\le 100\\;\\text{m, seguro}' : '> 100\\;\\text{m, colide!}') + ')');
  }

  function drawActive() {
    if (active === 'deriv') drawB1();
    else if (active === 'integ') drawB2();
    else drawB3();
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (active === 'deriv') { st.b1.phase = (st.b1.phase + dt * 0.16) % 1; drawB1(); }
    else if (active === 'integ') { st.b2.phase = (st.b2.phase + dt * 0.18) % 1; drawB2(); }
    else if (active === 'freio') { st.b3.phase = (st.b3.phase + dt * 0.22) % 1; drawB3(); }
    requestAnimationFrame(loop);
  }

  function bind(id, obj, k) {
    var e = document.getElementById(id);
    if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); drawActive(); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m1-b1-c3', st.b1, 'c3'); bind('m1-b1-c2', st.b1, 'c2'); bind('m1-b1-c1', st.b1, 'c1'); bind('m1-b1-t', st.b1, 'tmax');
    bind('m1-b2-v0', st.b2, 'v0'); bind('m1-b2-s0', st.b2, 's0'); bind('m1-b2-c2', st.b2, 'c2');
    bind('m1-b3-v0', st.b3, 'v0'); bind('m1-b3-k', st.b3, 'k');
    L.bindAnims(window.CDIN_ANIMS_M1);
    L.observeTheme(drawActive);
    drawActive();
    requestAnimationFrame(loop);
  });
})();
