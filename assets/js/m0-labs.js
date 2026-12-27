/* =========================================================================
   CDIN — M0 • Revisão: MRU, MRUV & Newton (3 Bancadas HiDPI + Animações)
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB;
  if (!L) return;

  var st = {
    b1: { vkmh: 96, a: 2.37, tr: 0.8, dist: 150, t: 0, run: false },
    b2: { aA: 2.5, vAmax: 32, vB: 18, D: 2500, t: 0, run: false },
    b3: { m: 10, ang: 30, mu: 0.2 }
  };
  var raf = 0, lastTs = 0, active = 'frenagem';

  function paramsB1() {
    var b = st.b1, v0 = b.vkmh / 3.6, sR = v0 * b.tr, tf = v0 / b.a;
    var sF = (v0 * v0) / (2 * b.a), sT = sR + sF, tT = b.tr + tf;
    var aNec = b.dist > sR ? (v0 * v0) / (2 * (b.dist - sR)) : 99.9;
    return { v0: v0, sR: sR, tf: tf, sF: sF, sT: sT, tT: tT, aNec: aNec };
  }

  function drawB1() {
    var sc = L.setupCanvas('cv-m0-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1, p = paramsB1();
    L.drawSky(ctx, w, 175, T);
    L.drawHeader(ctx, '1. Frenagem com Tempo de Reação', 'Semáforo a ' + b.dist + ' m • Conforto ≤ 3,0 m/s²', T, w);

    var padL = 62, padR = 40, sMax = Math.max(b.dist, p.sT, 120) * 1.12;
    var xOf = function (s) { return padL + (s / sMax) * (w - padL - padR); };
    var yR = 132;
    L.drawRoad(ctx, padL, yR, w - padL - padR, 34, T);
    // Zonas de reação e frenagem
    ctx.fillStyle = 'rgba(217,119,6,0.32)'; ctx.fillRect(xOf(0), yR, Math.max(0, xOf(p.sR) - xOf(0)), 34);
    ctx.fillStyle = 'rgba(154,52,18,0.28)'; ctx.fillRect(xOf(p.sR), yR, Math.max(0, Math.min(xOf(p.sT), w - padR) - xOf(p.sR)), 34);

    // Semáforo
    var xSem = xOf(b.dist), ok = p.sT <= b.dist;
    ctx.fillStyle = T.axis; ctx.fillRect(xSem - 2, yR - 64, 4, 98);
    ctx.fillStyle = ok ? T.ok : T.danger;
    ctx.beginPath(); ctx.arc(xSem, yR - 68, 9, 0, Math.PI * 2); ctx.fill();
    ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(b.dist + ' m', xSem, yR - 83);

    // Estado atual
    var t = Math.min(b.t, p.tT), sCur, vCur;
    if (t <= b.tr) { sCur = p.v0 * t; vCur = p.v0; }
    else { var tb = t - b.tr; sCur = p.sR + p.v0 * tb - 0.5 * b.a * tb * tb; vCur = Math.max(0, p.v0 - b.a * tb); }
    var xCar = Math.min(xOf(sCur), w - padR - 26);
    L.drawCar(ctx, xCar, yR + 6, T.primary, 'A', 1, T);
    if (vCur > 0.3) L.drawArrow(ctx, xCar + 28, yR + 4, xCar + 28 + Math.min(90, vCur * 3), yR + 4, T.accent, 3, L.fmt(vCur, 1) + ' m/s', { offY: -16 });

    // Marcas de distância
    ctx.fillStyle = T.textSec; ctx.font = '600 10px ui-monospace, monospace'; ctx.textAlign = 'center';
    var step = Math.ceil(sMax / 6 / 10) * 10;
    for (var d = 0; d <= sMax; d += step) ctx.fillText(d + ' m', xOf(d), yR + 49);

    // Gráfico v(t)
    var N = 120, tMax = Math.max(p.tT * 1.1, 8), vs = [];
    for (var i = 0; i <= N; i++) {
      var ti = (i / N) * tMax;
      if (ti <= b.tr) vs.push(p.v0);
      else vs.push(Math.max(0, p.v0 - b.a * (ti - b.tr)));
    }
    var gp = L.drawPlot(ctx, 64, 224, w - 104, 134, {
      T: T, vals: vs, min: 0, max: Math.max(p.v0 * 1.2, 20), color: T.primary,
      fill: 'rgba(154,52,18,0.16)', title: 'Gráfico v(t) [m/s] — Área = Δs total (' + L.fmt(p.sT, 1) + ' m)', xLabel: 'Tempo t (s)'
    });
    // Destacar zona reação no gráfico
    var xTr = 64 + (b.tr / tMax) * (w - 104);
    ctx.fillStyle = 'rgba(217,119,6,0.22)'; ctx.fillRect(64, gp.ty(p.v0), xTr - 64, gp.ty(0) - gp.ty(p.v0));
    var txNow = 64 + (t / tMax) * (w - 104);
    ctx.fillStyle = T.accent; ctx.beginPath(); ctx.arc(txNow, gp.ty(vCur), 6, 0, Math.PI * 2); ctx.fill();

    L.wm(ctx, w, h);
    L.setText('m0-b1-v0-v', b.vkmh + ' km/h'); L.setText('m0-b1-a-v', '-' + L.fmt(b.a, 2) + ' m/s²');
    L.setText('m0-b1-tr-v', L.fmt(b.tr, 2) + ' s'); L.setText('m0-b1-d-v', b.dist + ' m');
    L.setText('k-m0-v0', L.fmt(p.v0, 2) + ' m/s'); L.setText('k-m0-sr', L.fmt(p.sR, 1) + ' m');
    L.setText('k-m0-st', L.fmt(p.sT, 1) + ' m');
    L.setText('k-m0-st-sub', ok ? 'Para ' + L.fmt(b.dist - p.sT, 1) + ' m antes!' : 'Ultrapassa ' + L.fmt(p.sT - b.dist, 1) + ' m!');
    L.setText('k-m0-anec', '-' + L.fmt(p.aNec, 2) + ' m/s²');
  }

  function posA(t) {
    var b = st.b2, t1 = b.vAmax / b.aA;
    if (t <= t1) return 0.5 * b.aA * t * t;
    return 0.5 * b.aA * t1 * t1 + b.vAmax * (t - t1);
  }
  function calcB2() {
    var b = st.b2, t1 = b.vAmax / b.aA, s1 = 0.5 * b.aA * t1 * t1;
    var sB1 = b.D - b.vB * t1;
    var tEnc = s1 >= sB1 ? Math.sqrt((2 * b.D) / b.aA) : t1 + (b.D - s1 - b.vB * t1) / (b.vAmax + b.vB);
    return { t1: t1, tEnc: tEnc, sEnc: posA(tEnc) };
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m0-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2, c = calcB2();
    L.drawSky(ctx, w, 175, T);
    L.drawHeader(ctx, '2. Encontro de AGVs no Corredor Logístico', 'SP2 • Revisão de Cinemática', T, w);
    var padL = 62, padR = 40, xOf = function (s) { return padL + (s / b.D) * (w - padL - padR); };
    L.drawRoad(ctx, padL, 108, w - padL - padR, 52, T);

    var t = Math.min(b.t, c.tEnc * 1.05);
    var sA = Math.min(b.D, posA(t)), sB = Math.max(0, b.D - b.vB * t);
    L.drawCar(ctx, xOf(sA), 120, T.primary, 'A', 1, T);
    L.drawCar(ctx, xOf(sB), 146, T.accent, 'B', -1, T);
    var xE = xOf(c.sEnc);
    ctx.strokeStyle = T.ok; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(xE, 92); ctx.lineTo(xE, 168); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = T.ok; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('Encontro: ' + L.fmt(c.sEnc, 0) + ' m', xE, 84);

    // Gráfico s(t)
    var N = 80, tMax = Math.max(c.tEnc * 1.25, 20), sAs = [], sBs = [];
    for (var i = 0; i <= N; i++) {
      var ti = (i / N) * tMax;
      sAs.push(posA(ti)); sBs.push(b.D - b.vB * ti);
    }
    var gp = L.drawPlot(ctx, 64, 218, w - 104, 140, {
      T: T, vals: sAs, min: 0, max: b.D * 1.05, color: T.primary, title: 'Posições s_A(t) (cobre) e s_B(t) (âmbar) [m]', xLabel: 'Tempo t (s)'
    });
    ctx.strokeStyle = T.accent; ctx.lineWidth = 2.8; ctx.beginPath();
    for (var j = 0; j <= N; j++) {
      var xx = gp.tx(j), yy = gp.ty(sBs[j]);
      if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
    var ex = 64 + (c.tEnc / tMax) * (w - 104), ey = gp.ty(c.sEnc);
    ctx.fillStyle = T.ok; ctx.beginPath(); ctx.arc(ex, ey, 6.5, 0, Math.PI * 2); ctx.fill();

    L.wm(ctx, w, h);
    L.setText('m0-b2-a-v', L.fmt(b.aA, 1) + ' m/s²'); L.setText('m0-b2-va-v', b.vAmax + ' m/s');
    L.setText('m0-b2-vb-v', b.vB + ' m/s');
    L.setText('k-m0-t1', L.fmt(c.t1, 1) + ' s'); L.setText('k-m0-tenc', L.fmt(c.tEnc, 1) + ' s');
    L.setText('k-m0-senc', L.fmt(c.sEnc, 1) + ' m');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m0-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    L.drawHeader(ctx, '3. DCL no Plano Inclinado & 2ª Lei de Newton', 'g = 9,81 m/s²', T, w);
    var g = 9.81, rad = (b.ang * Math.PI) / 180;
    var P = b.m * g, Px = P * Math.sin(rad), Py = P * Math.cos(rad), N = Py;
    var fatMax = b.mu * N, move = Px > fatMax, fat = move ? fatMax : Px;
    var a = move ? (Px - fatMax) / b.m : 0;

    // Desenho do plano inclinado
    var x0 = 100, y0 = 326, base = 360, topH = Math.min(220, base * Math.tan(rad));
    ctx.fillStyle = T.dark ? 'rgba(251,146,60,0.14)' : '#FFF7ED';
    ctx.strokeStyle = T.primary; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + base, y0); ctx.lineTo(x0 + base, y0 - topH); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = T.text; ctx.font = '800 13px ui-monospace, monospace'; ctx.fillText('θ = ' + b.ang + '°', x0 + 66, y0 - 12);

    var midX = x0 + base * 0.56, midY = y0 - topH * 0.56;
    var slopeAng = Math.atan2(-topH, base);
    ctx.save();
    ctx.translate(midX, midY); ctx.rotate(slopeAng);
    L.drawBlock(ctx, -34, -46, 68, 46, T.primary, b.m + ' kg', T);
    L.drawArrow(ctx, 0, -23, 0, -108, T.ok, 3, 'N=' + L.fmt(N, 0) + 'N', { offX: 38, offY: 0 });
    if (Px > 1) L.drawArrow(ctx, -34, -23, -34 - Math.min(95, Px * 0.9), -23, T.accent, 3, 'Pₓ=' + L.fmt(Px, 0) + 'N', { offY: -18 });
    if (fat > 1) L.drawArrow(ctx, 34, -14, 34 + Math.min(75, fat * 0.9), -14, T.danger, 2.8, 'f=' + L.fmt(fat, 0) + 'N', { offX: 18, offY: -24 });
    ctx.restore();
    // Peso sempre vertical
    L.drawArrow(ctx, midX, midY - 12, midX, midY + Math.min(92, P * 0.72), T.danger, 3.2, 'P=' + L.fmt(P, 0) + 'N', { offX: -46, offY: 4 });

    // Quadro resumo à direita
    var rx = 560, ry = 88;
    ctx.fillStyle = T.dark ? '#1B2A47' : '#F8FAFC'; ctx.strokeStyle = T.border; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(rx, ry, 360, 232, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = T.primary; ctx.font = '800 13.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Equações do DCL (eixos na rampa)', rx + 20, ry + 32);
    ctx.font = '600 12.5px ui-monospace, monospace';
    var lines = [
      ['P = m·g', L.fmt(P, 1) + ' N', T.danger],
      ['N = P·cos θ', L.fmt(N, 1) + ' N', T.ok],
      ['Pₓ = P·sen θ', L.fmt(Px, 1) + ' N', T.accent],
      ['f_at,máx = μ·N', L.fmt(fatMax, 1) + ' N', T.textSec],
      ['Estado', L.emDesafioOculto('cv-m0-b3') ? 'Oculto no Desafio' : (move ? 'DESLIZA (a > 0)' : 'REPOUSO (estático)'), L.emDesafioOculto('cv-m0-b3') ? T.textSec : (move ? T.danger : T.ok)],
      ['Aceleração a', L.emDesafioOculto('cv-m0-b3') ? '??? m/s²' : L.fmt(a, 2) + ' m/s²', T.primary]
    ];
    lines.forEach(function (ln, idx) {
      ctx.fillStyle = T.textSec; ctx.fillText(ln[0], rx + 20, ry + 68 + idx * 28);
      ctx.fillStyle = ln[2]; ctx.textAlign = 'right'; ctx.fillText(ln[1], rx + 340, ry + 68 + idx * 28); ctx.textAlign = 'left';
    });

    L.wm(ctx, w, h);
    L.setText('m0-b3-m-v', b.m + ' kg'); L.setText('m0-b3-ang-v', b.ang + '°'); L.setText('m0-b3-mu-v', L.fmt(b.mu, 2));
    L.setText('k-m0-px', L.fmt(Px, 1) + ' N'); L.setText('k-m0-n', L.fmt(N, 1) + ' N'); L.setText('k-m0-a3', L.fmt(a, 2) + ' m/s²');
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
      st.b1.t += dt * 2.0;
      if (st.b1.t >= paramsB1().tT) { st.b1.t = paramsB1().tT; st.b1.run = false; L.setText('m0-b1-play', '▶ Simular'); }
      dirty = true;
    }
    if (st.b2.run) {
      st.b2.t += dt * 8.0;
      if (st.b2.t >= calcB2().tEnc * 1.05) { st.b2.t = calcB2().tEnc * 1.05; st.b2.run = false; L.setText('m0-b2-play', '▶ Simular'); }
      dirty = true;
    }
    if (dirty) drawActive();
    raf = requestAnimationFrame(loop);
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
    bindRange('m0-b3-m', st.b3, 'm'); bindRange('m0-b3-ang', st.b3, 'ang'); bindRange('m0-b3-mu', st.b3, 'mu');

    var p1 = document.getElementById('m0-b1-play');
    if (p1) p1.addEventListener('click', function () { if (st.b1.t >= paramsB1().tT) st.b1.t = 0; st.b1.run = !st.b1.run; p1.textContent = st.b1.run ? '⏸ Pausar' : '▶ Simular'; });
    var r1 = document.getElementById('m0-b1-reset');
    if (r1) r1.addEventListener('click', function () { st.b1.vkmh = 96; st.b1.a = 2.37; st.b1.tr = 0.8; st.b1.dist = 150; st.b1.t = 0; st.b1.run = false; ['m0-b1-v0','m0-b1-a','m0-b1-tr','m0-b1-d'].forEach(function (i, k) { document.getElementById(i).value = [96, 2.37, 0.8, 150][k]; }); if (p1) p1.textContent = '▶ Simular'; drawB1(); });
    var png1 = document.getElementById('m0-b1-png'); if (png1) png1.addEventListener('click', function () { L.exportPng('cv-m0-b1', 'cdin-m0-frenagem.png'); });

    var p2 = document.getElementById('m0-b2-play');
    if (p2) p2.addEventListener('click', function () { if (st.b2.t >= calcB2().tEnc) st.b2.t = 0; st.b2.run = !st.b2.run; p2.textContent = st.b2.run ? '⏸ Pausar' : '▶ Simular'; });
    var png2 = document.getElementById('m0-b2-png'); if (png2) png2.addEventListener('click', function () { L.exportPng('cv-m0-b2', 'cdin-m0-agv.png'); });
    var png3 = document.getElementById('m0-b3-png'); if (png3) png3.addEventListener('click', function () { L.exportPng('cv-m0-b3', 'cdin-m0-dcl.png'); });

    L.bindAnims(window.CDIN_ANIMS_M0);
    L.observeTheme(drawActive);
    drawActive();
    raf = requestAnimationFrame(loop);
  });
})();
