/* =========================================================================
   CDIN — M0 • Revisão: MRU, MRUV & Leis de Newton (3 Bancadas Engenharia)
   • Frenagem com tempo de reação, marcas de pneu, semáforo e áreas em v(t)
   • Encontro de AGVs com pista dupla, cotas dinâmicas e encontro em s(t)
   • DCL no Plano Inclinado com hachuras, decomposição Pₓ/Pᵧ e barra μN
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB;
  if (!L) return;

  var st = {
    b1: { vkmh: 96, a: 2.37, tr: 0.8, dist: 150, t: 0, run: false },
    b2: { aA: 2.5, vAmax: 32, vB: 18, D: 2500, t: 0, run: false },
    b3: { m: 10, ang: 30, mu: 0.2, t: 0, run: false }
  };
  var lastTs = 0, active = 'frenagem';

  function paramsB1() {
    var b = st.b1, v0 = b.vkmh / 3.6, sR = v0 * b.tr, tf = v0 / b.a;
    var sF = (v0 * v0) / (2 * b.a), sT = sR + sF, tT = b.tr + tf;
    var aNec = b.dist > sR ? (v0 * v0) / (2 * (b.dist - sR)) : 99.9;
    return { v0: v0, sR: sR, tf: tf, sF: sF, sT: sT, tT: tT, aNec: aNec };
  }

  function drawB1() {
    var sc = L.setupCanvas('cv-m0-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1, p = paramsB1();
    var hide = L.emDesafioOculto('cv-m0-b1');

    L.drawSky(ctx, w, 178, T);
    L.drawHeader(ctx, '1. Frenagem com Tempo de Reação', 'Semáforo em ' + b.dist + ' m  •  Limite de conforto: |a| ≤ 3,0 m/s²', T, w);

    var padL = 58, padR = 42;
    var sMax = Math.max(b.dist * 1.15, hide ? b.dist * 1.45 : p.sT * 1.12, 120);
    var xOf = function (s) { return padL + (s / sMax) * (w - padL - padR); };
    var yR = 122, rH = 38;
    L.drawRoad(ctx, padL, yR, w - padL - padR, rH, T);

    // Estado atual
    var t = Math.min(b.t, p.tT), sCur, vCur, braking = false;
    if (t <= b.tr) { sCur = p.v0 * t; vCur = p.v0; }
    else {
      braking = true;
      var tb = t - b.tr;
      sCur = p.sR + p.v0 * tb - 0.5 * b.a * tb * tb;
      vCur = Math.max(0, p.v0 - b.a * tb);
    }

    // Zonas de reação e frenagem na pista
    var xSr = Math.min(xOf(p.sR), w - padR);
    var xSt = Math.min(xOf(p.sT), w - padR);
    ctx.fillStyle = L.rgba(T.accent, 0.28);
    ctx.fillRect(xOf(0), yR, Math.max(0, xSr - xOf(0)), rH);
    if (!hide) {
      ctx.fillStyle = L.rgba(T.primary, 0.26);
      ctx.fillRect(xSr, yR, Math.max(0, xSt - xSr), rH);
      // Marcas de pneu progressivas durante frenagem
      if (sCur > p.sR) {
        ctx.strokeStyle = T.dark ? 'rgba(15,23,42,0.55)' : 'rgba(30,41,59,0.40)';
        ctx.lineWidth = 3;
        ctx.setLineDash([7, 4]);
        ctx.beginPath();
        ctx.moveTo(xSr, yR + 14); ctx.lineTo(Math.min(xOf(sCur), w - padR), yR + 14);
        ctx.moveTo(xSr, yR + 28); ctx.lineTo(Math.min(xOf(sCur), w - padR), yR + 28);
        ctx.stroke(); ctx.setLineDash([]);
      }
    }

    // Cotas CAD acima da pista
    if (p.sR > 3) L.drawDim(ctx, xOf(0), yR - 14, xSr, yR - 14, 'Δsᵣ = ' + L.fmt(p.sR, 1) + ' m', T.accent, T, { bg: T.dark ? '#162238' : '#F3F6FA' });
    if (!hide && p.sF > 3) L.drawDim(ctx, xSr, yR - 14, xSt, yR - 14, 'Δs_f = ' + L.fmt(p.sF, 1) + ' m', T.primary, T, { bg: T.dark ? '#162238' : '#F3F6FA' });

    // Semáforo realista
    var xSem = xOf(b.dist), ok = p.sT <= b.dist;
    ctx.fillStyle = T.dark ? '#475569' : '#334155';
    ctx.fillRect(xSem - 2.5, yR - 64, 5, rH + 64);
    // Faixa de retenção
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(xSem - 4, yR + 2, 4, rH - 4);
    // Caixa do semáforo
    ctx.fillStyle = '#0F172A';
    ctx.beginPath(); ctx.roundRect(xSem - 10, yR - 80, 20, 42, 5); ctx.fill();
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.2; ctx.stroke();
    var lColors = [
      !hide && !ok ? '#EF4444' : '#450A0A',
      '#78350F',
      !hide && ok ? '#22C55E' : '#052E16'
    ];
    if (hide) lColors = ['#EF4444', '#451A03', '#052E16'];
    [yR - 70, yR - 59, yR - 48].forEach(function (ly, idx) {
      ctx.fillStyle = lColors[idx];
      ctx.beginPath(); ctx.arc(xSem, ly, 4.2, 0, L.TAU); ctx.fill();
    });
    L.drawBadge(ctx, xSem, yR - 92, b.dist + ' m', (!hide && ok) ? T.ok : T.danger, T.card, 'center');

    // Escala de distância na base da pista
    var xTickInfo = L.niceTicks(0, sMax, 6);
    ctx.fillStyle = T.textSec; ctx.font = '600 9.5px ui-monospace, monospace'; ctx.textAlign = 'center';
    xTickInfo.ticks.forEach(function (d) {
      if (d > sMax) return;
      var xd = xOf(d);
      ctx.strokeStyle = T.axis; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(xd, yR + rH); ctx.lineTo(xd, yR + rH + 4); ctx.stroke();
      ctx.fillText(Math.round(d) + ' m', xd, yR + rH + 14);
    });

    // Veículo
    var xCar = Math.max(padL + 26, Math.min(xOf(sCur), w - padR - 20));
    L.drawCar(ctx, xCar, yR + 12, T.primary, 'A', 1, T);
    if (braking && vCur > 0.1) {
      // Luz de freio acesa
      ctx.fillStyle = '#FF2A2A';
      ctx.shadowColor = '#EF4444'; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(xCar - 25, yR + 13, 4.5, 0, L.TAU); ctx.fill();
      ctx.shadowBlur = 0;
    }
    if (vCur > 0.4) {
      var vLen = Math.min(92, 18 + vCur * 2.1);
      L.drawArrow(ctx, xCar + 28, yR + 10, xCar + 28 + vLen, yR + 10, braking ? T.danger : T.ok, 2.8, L.fmt(vCur, 1) + ' m/s', { offY: -14, at: 'tip' });
    }
    if (braking && vCur > 0.1) {
      L.drawArrow(ctx, xCar - 28, yR + 10, xCar - 28 - Math.min(54, 16 + b.a * 6), yR + 10, T.blue, 2.4, 'a = −' + L.fmt(b.a, 2), { offY: -14 });
    }

    // Gráfico v(t) com áreas coloridas e cursor ao vivo
    var tMax = Math.max(p.tT * 1.12, 8);
    var N = 160, xs = [], vsR = [], vsF = [];
    for (var i = 0; i <= N; i++) {
      var ti = (i / N) * tMax;
      xs.push(ti);
      vsR.push(ti <= b.tr ? p.v0 : null);
      vsF.push(ti >= b.tr && ti <= p.tT ? Math.max(0, p.v0 - b.a * (ti - b.tr)) : (ti > p.tT ? 0 : null));
    }
    // Séries contínuas por segmento
    var xR = [0, b.tr], vR = [p.v0, p.v0];
    var xF = [b.tr, p.tT], vF = [p.v0, 0];
    var series = [{ xs: xR, vals: vR, color: T.accent, fill: L.rgba(T.accent, 0.22), width: 2.8 }];
    if (!hide) series.push({ xs: xF, vals: vF, color: T.primary, fill: L.rgba(T.primary, 0.22), width: 2.8 });
    else series.push({ xs: [b.tr, b.tr], vals: [p.v0, p.v0], color: T.primary, width: 1 });

    var gp = L.drawPlot(ctx, 68, 214, 594, 144, {
      T: T, series: series, xMin: 0, xMax: tMax, min: 0, max: Math.max(p.v0 * 1.22, 20),
      title: hide ? 'Perfil v(t) [m/s] — calcule Δs total!' : 'Perfil v(t) [m/s] — Área total = Δsᵣ + Δs_f = ' + L.fmt(p.sT, 1) + ' m',
      rightNote: hide ? '' : 't_parada = ' + L.fmt(p.tT, 2) + ' s',
      xLabel: 'Tempo t (s)', xUnit: ' s', nx: 6, ny: 4,
      vLines: b.tr > 0.05 ? [{ x: b.tr, color: T.accent, label: 'tᵣ=' + L.fmt(b.tr, 2) + 's' }] : []
    });
    // Cursor ao vivo
    if (!hide || t <= b.tr) {
      L.drawCursor(ctx, gp, gp.txVal(t), vCur, gp.y0, 214, braking ? T.primary : T.accent, L.fmt(vCur, 1) + ' m/s', T);
    }

    // Painel de diagnóstico à direita
    L.drawPanel(ctx, 692, 190, 246, 202, 'Diagnóstico da Parada', T);
    var rows = [
      ['v₀ (SI)', L.fmt(p.v0, 2) + ' m/s', T.text],
      ['Δsᵣ (MRU)', L.fmt(p.sR, 1) + ' m', T.accent],
      ['Δs_f (MRUV)', hide ? '??? m' : L.fmt(p.sF, 1) + ' m', T.primary],
      ['Δs total', hide ? '??? m' : L.fmt(p.sT, 1) + ' m', (!hide && ok) ? T.ok : T.danger],
      ['a nec. limite', hide ? '??? m/s²' : '−' + L.fmt(p.aNec, 2) + ' m/s²', T.blue],
      ['Conforto (≤3)', b.a <= 3.0 ? 'OK' : 'BRUSCA!', b.a <= 3.0 ? T.ok : T.danger]
    ];
    rows.forEach(function (r, idx) {
      var ry = 240 + idx * 24;
      ctx.fillStyle = T.textSec; ctx.font = '600 11px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(r[0], 706, ry);
      ctx.fillStyle = r[2]; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(r[1], 924, ry);
    });
    // Status pill
    var stTxt = hide ? 'MODO DESAFIO' : (ok ? 'PARA ' + L.fmt(b.dist - p.sT, 1) + ' m ANTES' : 'ULTRAPASSA ' + L.fmt(p.sT - b.dist, 1) + ' m!');
    L.drawBadge(ctx, 815, 376, stTxt, hide ? T.accent : (ok ? T.ok : T.danger), null, 'center');

    L.wm(ctx, w, h);
    L.setText('m0-b1-v0-v', b.vkmh + ' km/h'); L.setText('m0-b1-a-v', '−' + L.fmt(b.a, 2) + ' m/s²');
    L.setText('m0-b1-tr-v', L.fmt(b.tr, 2) + ' s'); L.setText('m0-b1-d-v', b.dist + ' m');
    L.setText('k-m0-v0', L.fmt(p.v0, 2) + ' m/s'); L.setText('k-m0-sr', L.fmt(p.sR, 1) + ' m');
    L.setText('k-m0-st', L.fmt(p.sT, 1) + ' m');
    L.setText('k-m0-st-sub', ok ? 'Para ' + L.fmt(b.dist - p.sT, 1) + ' m antes!' : 'Ultrapassa ' + L.fmt(p.sT - b.dist, 1) + ' m!');
    L.setText('k-m0-anec', '−' + L.fmt(p.aNec, 2) + ' m/s²');

    L.setEq('cv-m0-b1', hide
      ? '\\Delta s_{\\text{total}} = v_0\\,t_r + \\dfrac{v_0^2}{2|a|}, \\qquad v_0 = \\dfrac{' + b.vkmh + '}{3{,}6} = ' + L.fmtTex(p.v0, 2) + '\\;\\text{m/s}'
      : '\\Delta s_{\\text{total}} = \\underbrace{' + L.fmtTex(p.v0, 2) + ' \\cdot ' + L.fmtTex(b.tr, 2) + '}_{' + L.fmtTex(p.sR, 1) + '\\;\\text{m (MRU)}} + \\underbrace{\\dfrac{' + L.fmtTex(p.v0, 2) + '^2}{2\\cdot ' + L.fmtTex(b.a, 2) + '}}_{' + L.fmtTex(p.sF, 1) + '\\;\\text{m (MRUV)}} = \\mathbf{' + L.fmtTex(p.sT, 1) + '\\;\\text{m}}');
  }

  function posA(t) {
    var b = st.b2, t1 = b.vAmax / b.aA;
    if (t <= t1) return 0.5 * b.aA * t * t;
    return 0.5 * b.aA * t1 * t1 + b.vAmax * (t - t1);
  }
  function velA(t) {
    var b = st.b2, t1 = b.vAmax / b.aA;
    return t <= t1 ? b.aA * t : b.vAmax;
  }
  function calcB2() {
    var b = st.b2, t1 = b.vAmax / b.aA, s1 = 0.5 * b.aA * t1 * t1;
    var sB1 = b.D - b.vB * t1;
    var antes = s1 >= sB1;
    var tEnc = antes
      ? (-b.vB + Math.sqrt(b.vB * b.vB + 2 * b.aA * b.D)) / b.aA
      : t1 + (b.D - s1 - b.vB * t1) / (b.vAmax + b.vB);
    return { t1: t1, s1: s1, tEnc: tEnc, sEnc: posA(tEnc), antes: antes };
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m0-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2, c = calcB2();
    var hide = L.emDesafioOculto('cv-m0-b2');

    L.drawSky(ctx, w, 174, T);
    L.drawHeader(ctx, '2. Encontro de AGVs no Corredor Logístico (2 500 m)', 'SP2 • Transição MRUV → MRU em t₁ = ' + L.fmt(c.t1, 1) + ' s', T, w);

    var padL = 62, padR = 52;
    var xOf = function (s) { return padL + (s / b.D) * (w - padL - padR); };
    // Docas industriais nas extremidades
    ctx.fillStyle = L.rgba(T.primary, 0.22); ctx.fillRect(padL - 18, 92, 18, 68);
    ctx.fillStyle = L.rgba(T.accent, 0.22); ctx.fillRect(w - padR, 92, 18, 68);
    ctx.fillStyle = T.textSec; ctx.font = '800 9px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('0 m', padL, 172); ctx.fillText('2500 m', w - padR, 172);
    L.drawRoad(ctx, padL, 96, w - padL - padR, 60, T);

    var t = Math.min(b.t, c.tEnc * 1.02);
    var sA = Math.min(b.D, posA(t)), sB = Math.max(0, b.D - b.vB * t), vAnow = velA(t);
    var xA = xOf(sA), xB = xOf(sB);

    // Linha de encontro prevista
    if (!hide) {
      var xE = xOf(c.sEnc);
      ctx.strokeStyle = T.ok; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(xE, 80); ctx.lineTo(xE, 166); ctx.stroke(); ctx.setLineDash([]);
      L.drawBadge(ctx, xE, 72, 'Encontro: ' + L.fmt(c.sEnc, 0) + ' m', T.ok, T.card, 'center');
    }

    // Faixa de separação dinâmica entre os AGVs
    if (xB - xA > 65) {
      L.drawDim(ctx, xA + 26, 126, xB - 26, 126, 'Δ = ' + L.fmt(Math.max(0, sB - sA), 0) + ' m', T.blue, T, { bg: T.dark ? '#1E293B' : '#DCE3EC', ticks: false });
    }

    L.drawCar(ctx, xA, 108, T.primary, 'A', 1, T);
    L.drawCar(ctx, xB, 141, T.accent, 'B', -1, T);
    L.drawArrow(ctx, xA + 28, 108, xA + 28 + Math.max(14, vAnow * 1.8), 108, T.primary, 2.5, L.fmt(vAnow, 1) + ' m/s', { offY: -13, at: 'tip' });
    L.drawArrow(ctx, xB - 28, 141, xB - 28 - Math.max(14, b.vB * 1.8), 141, T.accent, 2.5, L.fmt(b.vB, 1) + ' m/s', { offY: 14, at: 'tip' });

    // Gráfico s(t)
    var N = 120, tMax = Math.max(c.tEnc * 1.25, 25), xs = [], sAs = [], sBs = [];
    for (var i = 0; i <= N; i++) {
      var ti = (i / N) * tMax;
      xs.push(ti); sAs.push(posA(ti)); sBs.push(b.D - b.vB * ti);
    }
    var gp = L.drawPlot(ctx, 72, 210, 588, 150, {
      T: T, xMin: 0, xMax: tMax, min: 0, max: b.D,
      series: [
        { xs: xs, vals: sAs, color: T.primary, width: 2.8 },
        { xs: xs, vals: sBs, color: T.accent, width: 2.8, dash: [7, 4] }
      ],
      title: 'Posições s_A(t) (cobre) e s_B(t) (âmbar) [m]',
      rightNote: c.antes ? 'Encontro em MRUV' : 'Encontro após t₁ (MRU)',
      xLabel: 'Tempo t (s)', xUnit: ' s', nx: 6, ny: 5,
      vLines: [{ x: c.t1, color: T.blue, label: 't₁=' + L.fmt(c.t1, 1) + 's' }]
    });
    if (!hide) {
      var ex = gp.txVal(c.tEnc), ey = gp.ty(c.sEnc);
      ctx.fillStyle = T.ok; ctx.strokeStyle = T.card; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(ex, ey, 6.5, 0, L.TAU); ctx.fill(); ctx.stroke();
      L.drawBadge(ctx, Math.min(620, Math.max(120, ex)), ey - 18, '(' + L.fmt(c.tEnc, 1) + ' s ; ' + L.fmt(c.sEnc, 0) + ' m)', T.ok, T.card, 'center');
    }
    if (t > 0.1) {
      L.drawCursor(ctx, gp, gp.txVal(t), sA, gp.y0, 210, T.primary, null, T);
      L.drawCursor(ctx, gp, gp.txVal(t), sB, gp.y0, 210, T.accent, null, T);
    }

    // Quadro resumo à direita
    L.drawPanel(ctx, 690, 190, 248, 202, 'Balizamento Cinemático', T);
    var rows = [
      ['Tempo acel. t₁', L.fmt(c.t1, 2) + ' s', T.blue],
      ['Dist. acel. s₁', L.fmt(c.s1, 1) + ' m', T.primary],
      ['Regime encontro', c.antes ? 'MRUV (t < t₁)' : 'MRU (t > t₁)', T.text],
      ['t encontro', hide ? '??? s' : L.fmt(c.tEnc, 2) + ' s', T.ok],
      ['s_A encontro', hide ? '??? m' : L.fmt(c.sEnc, 1) + ' m', T.primary],
      ['s_B percorrido', hide ? '??? m' : L.fmt(b.D - c.sEnc, 1) + ' m', T.accent]
    ];
    rows.forEach(function (r, idx) {
      ctx.fillStyle = T.textSec; ctx.font = '600 11px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(r[0], 704, 240 + idx * 25);
      ctx.fillStyle = r[2]; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(r[1], 924, 240 + idx * 25);
    });

    L.wm(ctx, w, h);
    L.setText('m0-b2-a-v', L.fmt(b.aA, 1) + ' m/s²'); L.setText('m0-b2-va-v', b.vAmax + ' m/s'); L.setText('m0-b2-vb-v', b.vB + ' m/s');
    L.setText('k-m0-t1', L.fmt(c.t1, 1) + ' s'); L.setText('k-m0-tenc', L.fmt(c.tEnc, 1) + ' s'); L.setText('k-m0-senc', L.fmt(c.sEnc, 1) + ' m');

    L.setEq('cv-m0-b2', hide
      ? 's_A(t_e) + s_B(t_e) = 2500\\;\\text{m}, \\qquad t_1 = \\dfrac{v_{A,\\max}}{a_A} = ' + L.fmtTex(c.t1, 2) + '\\;\\text{s}, \\quad s_1 = ' + L.fmtTex(c.s1, 1) + '\\;\\text{m}'
      : 't_e = t_1 + \\dfrac{D - s_1 - v_B t_1}{v_{A,\\max} + v_B} = ' + L.fmtTex(c.t1, 2) + ' + \\dfrac{' + L.fmtTex(b.D - c.s1 - b.vB * c.t1, 1) + '}{' + (b.vAmax + b.vB) + '} = \\mathbf{' + L.fmtTex(c.tEnc, 2) + '\\;\\text{s}} \\quad (s_A = ' + L.fmtTex(c.sEnc, 1) + '\\;\\text{m})');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m0-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    var hide = L.emDesafioOculto('cv-m0-b3');
    var g = 9.81, rad = (b.ang * Math.PI) / 180;
    var P = b.m * g, Px = P * Math.sin(rad), Py = P * Math.cos(rad), N = Py;
    var fatMax = b.mu * N, move = Px > fatMax + 1e-6, fat = move ? fatMax : Px;
    var a = move ? (Px - fatMax) / b.m : 0;
    var angLim = (Math.atan(b.mu) * 180) / Math.PI;

    L.drawHeader(ctx, '3. Diagrama de Corpo Livre (DCL) no Plano Inclinado', 'g = 9,81 m/s²  •  Ângulo limite θ_lim = arctan(μ) = ' + L.fmt(angLim, 1) + '°', T, w);

    // Painel esquerdo: rampa + DCL
    L.drawPanel(ctx, 20, 48, 520, 336, 'Rampa, Decomposição do Peso & Eixos (x, y)', T);
    var x0 = 64, y0 = 336, maxB = 410, maxH = 225;
    var base = Math.min(maxB, maxH / Math.tan(Math.max(rad, 0.08)));
    var topH = base * Math.tan(rad);
    // Hachura horizontal do solo
    L.drawHatch(ctx, x0 - 16, y0, base + 42, 14, 'h', T);
    // Cunha do plano inclinado
    ctx.fillStyle = L.rgba(T.primary, T.dark ? 0.16 : 0.10);
    ctx.strokeStyle = T.primary; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + base, y0); ctx.lineTo(x0 + base, y0 - topH); ctx.closePath();
    ctx.fill(); ctx.stroke();
    L.drawAngleArc(ctx, x0, y0, 52, 0, -rad, 'θ=' + b.ang + '°', T.primary, T, true);

    var sRamp = move ? 0.5 * a * b.t * b.t : 0;
    var frac = Math.max(0.14, 0.78 - sRamp * 0.22);
    var bx = x0 + base * frac, by = y0 - topH * frac;
    var slopeAng = -rad;
    var fScale = 86 / Math.max(P, 1);

    ctx.save();
    ctx.translate(bx, by); ctx.rotate(slopeAng);
    // Eixos locais (x descendo a rampa = -x da rotação)
    L.drawArrow(ctx, -108, -22, 92, -22, T.muted, 1.3, 'y', { dash: [4, 3], head: 6, offY: 14, labelColor: T.muted });
    L.drawBlock(ctx, -32, -44, 64, 44, T.primary, b.m + ' kg', T);
    // Centro de massa
    var cmX = 0, cmY = -22;
    // Decomposição Pₓ e Pᵧ em dashed box
    var lenPx = Px * fScale, lenPy = Py * fScale;
    ctx.strokeStyle = L.rgba(T.danger, 0.55); ctx.lineWidth = 1.4; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(-lenPx, cmY); ctx.lineTo(-lenPx, cmY + lenPy); ctx.lineTo(0, cmY + lenPy); ctx.stroke();
    ctx.setLineDash([]);
    // Vetores no referencial da rampa
    L.drawArrow(ctx, cmX, cmY, cmX, cmY - lenPy, T.ok, 3.0, 'N = ' + L.fmt(N, 1) + ' N', { at: 'tip', offY: -13 });
    L.drawArrow(ctx, cmX, cmY, cmX - lenPx, cmY, T.accent, 3.0, 'Pₓ = ' + L.fmt(Px, 1) + ' N', { at: 'tip', offY: -14 });
    L.drawArrow(ctx, cmX, cmY, cmX, cmY + lenPy, T.violet, 2.2, 'Pᵧ', { dash: [3, 2], at: 'tip', offX: 16, offY: 0 });
    if (fat > 0.3) {
      L.drawArrow(ctx, 32, -10, 32 + Math.max(18, fat * fScale), -10, T.danger, 2.8, 'f_at = ' + L.fmt(fat, 1) + ' N', { at: 'tip', offY: -14 });
    }
    ctx.fillStyle = T.card; ctx.beginPath(); ctx.arc(cmX, cmY, 3.8, 0, L.TAU); ctx.fill();
    ctx.restore();

    // Peso real sempre vertical para baixo (no referencial global)
    var wcmX = bx - (-22) * Math.sin(slopeAng), wcmY = by + (-22) * Math.cos(slopeAng);
    L.drawArrow(ctx, wcmX, wcmY, wcmX, wcmY + P * fScale, T.danger, 3.2, 'P = ' + L.fmt(P, 1) + ' N', { at: 'tip', offX: -48, offY: 2 });

    // Painel direito: Comparativo Pₓ vs μN + Equações
    L.drawPanel(ctx, 558, 48, 382, 148, 'Balanço na Rampa: Pₓ vs. f_at,máx', T);
    var mxF = Math.max(P, 10) * 0.92;
    var bw = 216, bx0 = 678;
    ctx.font = '700 11.5px -apple-system, sans-serif'; ctx.textAlign = 'right'; ctx.fillStyle = T.textSec;
    ctx.fillText('Pₓ = mg·sen θ', bx0 - 10, 104);
    ctx.fillStyle = T.gridMajor; ctx.beginPath(); ctx.roundRect(bx0, 91, bw, 18, 4); ctx.fill();
    ctx.fillStyle = T.accent; ctx.beginPath(); ctx.roundRect(bx0, 91, Math.min(bw, bw * (Px / mxF)), 18, 4); ctx.fill();
    ctx.fillStyle = T.accent; ctx.font = '800 10.5px ui-monospace, monospace'; ctx.textAlign = 'left';
    ctx.fillText(L.fmt(Px, 1) + ' N', bx0 + Math.min(bw, bw * (Px / mxF)) + 6, 104);

    ctx.font = '700 11.5px -apple-system, sans-serif'; ctx.textAlign = 'right'; ctx.fillStyle = T.textSec;
    ctx.fillText('f_at,máx = μ·N', bx0 - 10, 134);
    ctx.fillStyle = T.gridMajor; ctx.beginPath(); ctx.roundRect(bx0, 121, bw, 18, 4); ctx.fill();
    ctx.fillStyle = T.danger; ctx.beginPath(); ctx.roundRect(bx0, 121, Math.min(bw, bw * (fatMax / mxF)), 18, 4); ctx.fill();
    ctx.fillStyle = T.danger; ctx.font = '800 10.5px ui-monospace, monospace'; ctx.textAlign = 'left';
    ctx.fillText(L.fmt(fatMax, 1) + ' N', bx0 + Math.min(bw, bw * (fatMax / mxF)) + 6, 134);

    var stateTxt = hide ? 'DESAFIO: CALCULE a!' : (move ? 'DESLIZA (θ > θ_lim = ' + L.fmt(angLim, 1) + '°)' : 'REPOUSO (θ ≤ θ_lim = ' + L.fmt(angLim, 1) + '°)');
    L.drawBadge(ctx, 749, 170, stateTxt, hide ? T.accent : (move ? T.danger : T.ok), null, 'center');
    if (move && b.t > 0.01) {
      L.drawBadge(ctx, 130, 92, 't = ' + L.fmt(b.t, 2) + ' s  •  v = ' + L.fmt(a * b.t, 2) + ' m/s', T.primary, T.card, 'left');
    } else if (!move) {
      L.drawBadge(ctx, 130, 92, 'Equilíbrio estático (a = 0)', T.ok, T.card, 'left');
    }

    // Painel inferior direito: Tabela de resultados
    L.drawPanel(ctx, 558, 210, 382, 174, 'Equações da 2ª Lei de Newton', T);
    var rows = [
      ['P = m·g', L.fmt(P, 2) + ' N', T.danger],
      ['ΣF_y = 0 ⇒ N = P·cos θ', L.fmt(N, 2) + ' N', T.ok],
      ['Pₓ = P·sen θ', L.fmt(Px, 2) + ' N', T.accent],
      ['f_at atuante', L.fmt(fat, 2) + ' N', T.text],
      ['Aceleração a = (Pₓ − f)/m', hide ? '??? m/s²' : L.fmt(a, 2) + ' m/s²', T.primary]
    ];
    rows.forEach(function (r, idx) {
      var ry = 260 + idx * 24;
      ctx.fillStyle = T.textSec; ctx.font = '600 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(r[0], 574, ry);
      ctx.fillStyle = r[2]; ctx.font = '800 11.5px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(r[1], 924, ry);
    });

    L.wm(ctx, w, h);
    L.setText('m0-b3-m-v', b.m + ' kg'); L.setText('m0-b3-ang-v', b.ang + '°'); L.setText('m0-b3-mu-v', L.fmt(b.mu, 2));
    L.setText('k-m0-px', L.fmt(Px, 1) + ' N'); L.setText('k-m0-n', L.fmt(N, 1) + ' N'); L.setText('k-m0-a3', L.fmt(a, 2) + ' m/s²');

    L.setEq('cv-m0-b3', hide
      ? '\\sum F_x = m g(\\sin\\theta - \\mu\\cos\\theta) = m a, \\qquad \\theta_{\\lim} = \\arctan(\\mu) = ' + L.fmtTex(angLim, 1) + '^\\circ'
      : 'a = \\dfrac{P_x - f_{\\text{at}}}{m} = \\dfrac{' + L.fmtTex(Px, 1) + ' - ' + L.fmtTex(fat, 1) + '}{' + b.m + '} = \\mathbf{' + L.fmtTex(a, 2) + '\\;\\text{m/s}^2}' + (move ? '' : '\\;(\\text{repouso})'));
  }

  function drawActive() {
    if (active === 'frenagem') drawB1();
    else if (active === 'agv') drawB2();
    else drawB3();
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    var dirty = false;
    if (st.b1.run) {
      st.b1.t += dt * 2.1;
      if (st.b1.t >= paramsB1().tT) { st.b1.t = paramsB1().tT; st.b1.run = false; L.setText('m0-b1-play', '▶ Simular'); }
      dirty = true;
    }
    if (st.b2.run) {
      st.b2.t += dt * 9.0;
      if (st.b2.t >= calcB2().tEnc * 1.02) { st.b2.t = calcB2().tEnc * 1.02; st.b2.run = false; L.setText('m0-b2-play', '▶ Simular'); }
      dirty = true;
    }
    if (st.b3.run) {
      var r3 = (st.b3.ang * Math.PI) / 180;
      var a3 = Math.max(0, 9.81 * (Math.sin(r3) - st.b3.mu * Math.cos(r3)));
      if (a3 <= 1e-4) {
        st.b3.run = false; L.setText('m0-b3-play', '▶ Deslizar');
      } else {
        st.b3.t += dt;
        var tEnd3 = Math.sqrt((2 * 2.9) / a3);
        if (st.b3.t >= tEnd3) { st.b3.t = 0; }
      }
      dirty = true;
    }
    if (dirty) drawActive();
    requestAnimationFrame(loop);
  }

  function bindRange(id, obj, key, onCh) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', function () { obj[key] = parseFloat(el.value); if (onCh) onCh(); drawActive(); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bindRange('m0-b1-v0', st.b1, 'vkmh', function () { st.b1.t = 0; st.b1.run = false; L.setText('m0-b1-play', '▶ Simular'); });
    bindRange('m0-b1-a', st.b1, 'a', function () { st.b1.t = 0; st.b1.run = false; L.setText('m0-b1-play', '▶ Simular'); });
    bindRange('m0-b1-tr', st.b1, 'tr', function () { st.b1.t = 0; st.b1.run = false; L.setText('m0-b1-play', '▶ Simular'); });
    bindRange('m0-b1-d', st.b1, 'dist');
    bindRange('m0-b2-a', st.b2, 'aA', function () { st.b2.t = 0; st.b2.run = false; L.setText('m0-b2-play', '▶ Simular'); });
    bindRange('m0-b2-va', st.b2, 'vAmax', function () { st.b2.t = 0; st.b2.run = false; });
    bindRange('m0-b2-vb', st.b2, 'vB', function () { st.b2.t = 0; st.b2.run = false; });
    bindRange('m0-b3-m', st.b3, 'm', function () { st.b3.t = 0; });
    bindRange('m0-b3-ang', st.b3, 'ang', function () { st.b3.t = 0; });
    bindRange('m0-b3-mu', st.b3, 'mu', function () { st.b3.t = 0; });

    // Botões Play/Pause e Reset da bancada 3 (DCL Rampa) — agora presentes no HTML
    var p3 = document.getElementById('m0-b3-play');
    var r3b = document.getElementById('m0-b3-reset');
    if (p3) p3.addEventListener('click', function () { st.b3.run = !st.b3.run; p3.textContent = st.b3.run ? '⏸ Pausar' : '▶ Deslizar'; drawB3(); });
    if (r3b) r3b.addEventListener('click', function () { st.b3.t = 0; st.b3.run = false; if (p3) p3.textContent = '▶ Deslizar'; drawB3(); });

    var p1 = document.getElementById('m0-b1-play');
    if (p1) p1.addEventListener('click', function () { if (st.b1.t >= paramsB1().tT) st.b1.t = 0; st.b1.run = !st.b1.run; p1.textContent = st.b1.run ? '⏸ Pausar' : '▶ Simular'; });
    var r1 = document.getElementById('m0-b1-reset');
    if (r1) r1.addEventListener('click', function () {
      st.b1.vkmh = 96; st.b1.a = 2.37; st.b1.tr = 0.8; st.b1.dist = 150; st.b1.t = 0; st.b1.run = false;
      ['m0-b1-v0', 'm0-b1-a', 'm0-b1-tr', 'm0-b1-d'].forEach(function (i, k) { var el = document.getElementById(i); if (el) el.value = [96, 2.37, 0.8, 150][k]; });
      if (p1) p1.textContent = '▶ Simular'; drawB1();
    });
    var p2 = document.getElementById('m0-b2-play');
    if (p2) p2.addEventListener('click', function () { if (st.b2.t >= calcB2().tEnc) st.b2.t = 0; st.b2.run = !st.b2.run; p2.textContent = st.b2.run ? '⏸ Pausar' : '▶ Simular'; });

    L.bindAnims(window.CDIN_ANIMS_M0);
    L.observeTheme(drawActive);
    drawActive();
    requestAnimationFrame(loop);
  });
})();
