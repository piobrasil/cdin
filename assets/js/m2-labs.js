/* =========================================================================
   CDIN — M2 • Método Gráfico por Partes (3 Bancadas Engenharia)
   • Estágios 0–5–10–15 s com áreas coloridas rotuladas e cursor animado
   • Pouso de aeronave com pista em escala, aeronave animada e limite 400 m
   • Tangente & concavidade com triângulo Δs/Δt, bandas ∪/∩ e mini v(t)/a(t)
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;

  var st = {
    b1: { v0: 10, a1: 4, a2: 0, a3: -6, phase: 0 },
    b2: { v0: 70, a1: -10, a2: -4, phase: 0 },
    b3: { t: 4 }
  };
  var active = 'partes', lastTs = 0;

  function drawB1() {
    var sc = L.setupCanvas('cv-m2-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    var hide = L.emDesafioOculto('cv-m2-b1');

    L.drawHeader(ctx, '1. Integração Gráfica por Partes: a–t → v–t → s–t', 'Estágios: I (0–5 s)  |  II (5–10 s)  |  III (10–15 s)', T, w);
    var dv1 = b.a1 * 5, dv2 = b.a2 * 5, dv3 = b.a3 * 5;
    var v5 = b.v0 + dv1, v10 = v5 + dv2, v15 = v10 + dv3;
    var N = 240, xs = [], aV = [], vV = [], sV = [], v = b.v0, s = 0, d = 0, dt = 15 / N;
    for (var i = 0; i <= N; i++) {
      var ti = i * dt, a = ti < 5 ? b.a1 : (ti < 10 ? b.a2 : b.a3);
      xs.push(ti); aV.push(a); vV.push(v); sV.push(s);
      if (i < N) { var vn = v + a * dt; var ds = 0.5 * (v + vn) * dt; s += ds; d += Math.abs(ds); v = vn; }
    }
    var gX = 68, gW = 852;
    var stages = [{ x: 5, color: T.muted, label: '5 s' }, { x: 10, color: T.muted, label: '10 s' }];

    var gpA = L.drawPlot(ctx, gX, 58, gW, 80, {
      T: T, xs: xs, vals: aV, xMin: 0, xMax: 15, color: T.ok, fill: L.rgba(T.ok, 0.16),
      title: 'a(t) [m/s²] — Áreas dos retângulos = Δv', nx: 6, ny: 3, showXTicks: false, vLines: stages
    });
    // Áreas rotuladas em a(t)
    [[2.5, b.a1, dv1, 'I'], [7.5, b.a2, dv2, 'II'], [12.5, b.a3, dv3, 'III']].forEach(function (stInfo) {
      var cx = gpA.txVal(stInfo[0]), midY = (gpA.ty(stInfo[1]) + gpA.y0) / 2;
      L.drawBadge(ctx, cx, stInfo[1] === 0 ? gpA.y0 - 12 : midY, 'Δv_' + stInfo[3] + ' = ' + (stInfo[2] >= 0 ? '+' : '') + L.fmtS(stInfo[2], 0), stInfo[2] < 0 ? T.danger : T.ok, T.card, 'center', '800 9.5px ui-monospace, monospace');
    });

    var gpV = L.drawPlot(ctx, gX, 168, gW, 84, {
      T: T, xs: xs, vals: vV, xMin: 0, xMax: 15, color: T.accent, fill: L.rgba(T.accent, 0.16),
      title: 'v(t) [m/s] — Inclinação = a  |  Área = Δs', rightNote: hide ? '' : 'v(15) = ' + L.fmtS(v15, 1) + ' m/s',
      nx: 6, ny: 3, showXTicks: false, vLines: stages
    });
    var gpS = L.drawPlot(ctx, gX, 282, gW, 84, {
      T: T, xs: xs, vals: sV, xMin: 0, xMax: 15, color: T.primary,
      title: 's(t) [m] — Inclinação = v', rightNote: hide ? '' : 'Δs = ' + L.fmtS(sV[N], 1) + ' m  |  d = ' + L.fmt(d, 1) + ' m',
      xLabel: 'Tempo t (s)', xUnit: ' s', nx: 6, ny: 3, vLines: stages
    });

    // Cursor animado sincronizado nos 3 gráficos
    var idx = Math.min(N, Math.floor(b.phase * N)), tNow = xs[idx];
    L.drawCursor(ctx, gpA, gpA.txVal(tNow), aV[idx], gpA.y0, 58, T.ok, null, T);
    L.drawCursor(ctx, gpV, gpV.txVal(tNow), vV[idx], gpV.y0, 168, T.accent, hide ? null : L.fmtS(vV[idx], 1), T);
    L.drawCursor(ctx, gpS, gpS.txVal(tNow), sV[idx], gpS.y0, 282, T.primary, hide ? null : L.fmtS(sV[idx], 1), T);

    L.wm(ctx, w, h);
    L.setText('m2-b1-v0-v', b.v0 + ' m/s'); L.setText('m2-b1-a1-v', L.fmtS(b.a1, 1));
    L.setText('m2-b1-a2-v', L.fmtS(b.a2, 1)); L.setText('m2-b1-a3-v', L.fmtS(b.a3, 1));
    L.setText('k-m2-v15', L.fmtS(vV[N], 1) + ' m/s'); L.setText('k-m2-ds', L.fmtS(sV[N], 1) + ' m'); L.setText('k-m2-d', L.fmt(d, 1) + ' m');

    L.setEq('cv-m2-b1', hide
      ? 'v(15) = v_0 + \\Delta v_{\\text{I}} + \\Delta v_{\\text{II}} + \\Delta v_{\\text{III}}, \\qquad \\Delta s = \\int_0^{15} v(t)\\,dt'
      : 'v(15) = ' + b.v0 + ' + (' + L.fmtTex(dv1, 0) + ') + (' + L.fmtTex(dv2, 0) + ') + (' + L.fmtTex(dv3, 0) + ') = \\mathbf{' + L.fmtTex(v15, 1) + '\\;\\text{m/s}}, \\qquad \\Delta s = \\mathbf{' + L.fmtTex(sV[N], 1) + '\\;\\text{m}}');
  }

  function drawPlane(ctx, x, y, color, T) {
    ctx.save();
    ctx.translate(x, y);
    // Sombra na pista
    ctx.fillStyle = T.dark ? 'rgba(0,0,0,0.35)' : 'rgba(15,23,42,0.16)';
    ctx.beginPath(); ctx.ellipse(0, 12, 26, 3.5, 0, 0, L.TAU); ctx.fill();
    // Fuselagem
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-26, -1); ctx.lineTo(18, -3); ctx.quadraticCurveTo(28, 0, 22, 4);
    ctx.lineTo(-22, 5); ctx.closePath(); ctx.fill();
    // Cauda vertical
    ctx.beginPath(); ctx.moveTo(-22, -1); ctx.lineTo(-29, -14); ctx.lineTo(-17, -14); ctx.lineTo(-11, -1); ctx.closePath(); ctx.fill();
    // Asa
    ctx.fillStyle = T.dark ? '#F8FAFC' : '#334155';
    ctx.beginPath(); ctx.moveTo(-6, 1); ctx.lineTo(8, 1); ctx.lineTo(-4, 7); ctx.lineTo(-12, 7); ctx.closePath(); ctx.fill();
    // Janela cockpit
    ctx.fillStyle = '#E0F2FE';
    ctx.beginPath(); ctx.roundRect(14, -1.5, 7, 3, 1); ctx.fill();
    // Trem de pouso
    [-8, 12].forEach(function (wx) {
      ctx.strokeStyle = T.axis; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(wx, 4); ctx.lineTo(wx, 10); ctx.stroke();
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(wx, 10.5, 2.8, 0, L.TAU); ctx.fill();
    });
    ctx.restore();
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m2-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var hide = L.emDesafioOculto('cv-m2-b2');

    var v5 = Math.max(5, b.v0 + b.a1 * 5);
    var t1 = v5 > 5 ? 5 : (b.v0 - 5) / Math.abs(b.a1);
    var s1 = 0.5 * (b.v0 + v5) * t1;
    var t2 = v5 > 5 ? (v5 - 5) / Math.abs(b.a2) : 0;
    var s2 = 0.5 * (v5 + 5) * t2;
    var tTot = t1 + t2, sTot = s1 + s2;
    var hom = sTot <= 400;

    L.drawSky(ctx, w, 134, T);
    L.drawHeader(ctx, '2. Pouso de Aeronave em Dois Estágios', 'SP1 • Pista regional homologada: 400 m  •  v_taxi = 5 m/s', T, w);

    // Pista de pouso em escala
    var px0 = 64, pw = 836, sMax = Math.max(460, hide ? 460 : sTot * 1.12);
    var xOf = function (s) { return px0 + (s / sMax) * pw; };
    var ry = 88, rh = 34;
    ctx.fillStyle = T.dark ? '#1E293B' : '#475569';
    ctx.fillRect(px0, ry, pw, rh);
    // Zebra de cabeceira
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (var kz = 0; kz < 4; kz++) ctx.fillRect(px0 + 4, ry + 4 + kz * 7.5, 16, 4);
    // Faixa central tracejada
    ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 2; ctx.setLineDash([16, 12]);
    ctx.beginPath(); ctx.moveTo(px0 + 28, ry + rh / 2); ctx.lineTo(px0 + pw - 10, ry + rh / 2); ctx.stroke(); ctx.setLineDash([]);

    // Estágio 1 & 2 coloridos sobre a pista
    var xS1 = xOf(s1), xS2 = Math.min(px0 + pw, xOf(sTot));
    ctx.fillStyle = L.rgba(T.accent, 0.25); ctx.fillRect(xOf(0), ry, Math.max(0, xS1 - xOf(0)), rh);
    if (!hide) { ctx.fillStyle = L.rgba(hom ? T.ok : T.danger, 0.25); ctx.fillRect(xS1, ry, Math.max(0, xS2 - xS1), rh); }

    // Baliza de fim de pista útil (400 m)
    var x400 = xOf(400);
    ctx.strokeStyle = T.danger; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(x400, ry - 20); ctx.lineTo(x400, ry + rh + 6); ctx.stroke();
    L.drawBadge(ctx, x400, ry - 28, 'Limite 400 m', T.danger, T.card, 'center');

    // Aeronave animada
    var tNow = b.phase * tTot;
    var sNow = tNow <= t1 ? (b.v0 * tNow + 0.5 * b.a1 * tNow * tNow) : (s1 + v5 * (tNow - t1) + 0.5 * b.a2 * (tNow - t1) * (tNow - t1));
    var vNow = tNow <= t1 ? Math.max(5, b.v0 + b.a1 * tNow) : Math.max(5, v5 + b.a2 * (tNow - t1));
    drawPlane(ctx, Math.min(xOf(sNow), px0 + pw - 24), ry + 9, T.primary, T);
    L.drawArrow(ctx, Math.min(xOf(sNow), px0 + pw - 24) + 28, ry + 11, Math.min(xOf(sNow), px0 + pw - 24) + 28 + Math.max(12, vNow * 0.8), ry + 11, T.accent, 2.4, L.fmt(vNow, 0) + ' m/s', { offY: -13, at: 'tip' });

    // Cotas
    L.drawDim(ctx, xOf(0), ry + rh + 12, xS1, ry + rh + 12, 's₁=' + L.fmt(s1, 0) + ' m', T.accent, T, { bg: T.dark ? '#111B2E' : '#F8FAFC' });
    if (!hide && s2 > 10) L.drawDim(ctx, xS1, ry + rh + 12, xS2, ry + rh + 12, 's₂=' + L.fmt(s2, 0) + ' m', hom ? T.ok : T.danger, T, { bg: T.dark ? '#111B2E' : '#F8FAFC' });

    // 2 gráficos abaixo
    var N = 120, xs = [], vs = [], ss = [];
    for (var i = 0; i <= N; i++) {
      var ti = (i / N) * tTot; xs.push(ti);
      if (ti <= t1) { vs.push(Math.max(5, b.v0 + b.a1 * ti)); ss.push(b.v0 * ti + 0.5 * b.a1 * ti * ti); }
      else { var dt2 = ti - t1; vs.push(Math.max(5, v5 + b.a2 * dt2)); ss.push(s1 + v5 * dt2 + 0.5 * b.a2 * dt2 * dt2); }
    }
    var gpV = L.drawPlot(ctx, 68, 174, 392, 182, {
      T: T, xs: xs, vals: vs, xMin: 0, xMax: hide ? Math.max(tTot, 12) : tTot, min: 0, max: b.v0 * 1.12,
      color: T.accent, fill: L.rgba(T.accent, 0.16),
      title: hide ? 'v(t) até 5 m/s (t_total = ??? s)' : 'v(t) [m/s] — Estágio 1 + Estágio 2',
      rightNote: hide ? '' : 't_total = ' + L.fmt(tTot, 2) + ' s',
      xLabel: 'Tempo t (s)', xUnit: ' s', nx: 5, ny: 4,
      vLines: [{ x: t1, color: T.blue, label: 't=' + L.fmt(t1, 1) + 's' }],
      hLines: [{ y: 5, color: T.ok, label: 'taxi 5 m/s' }]
    });
    var gpS = L.drawPlot(ctx, 526, 174, 392, 182, {
      T: T, xs: xs, vals: ss, xMin: 0, xMax: hide ? Math.max(tTot, 12) : tTot, min: 0, max: Math.max(sTot, 440) * 1.08,
      color: hide ? T.primary : (hom ? T.ok : T.danger), fill: L.rgba(hide ? T.primary : (hom ? T.ok : T.danger), 0.14),
      title: 'Distância de pista s(t) [m]',
      rightNote: hide ? 's = ??? m' : (hom ? 'HOMOLOGADO' : 'EXCEDE 400 m!'),
      xLabel: 'Tempo t (s)', xUnit: ' s', nx: 5, ny: 4,
      hLines: [{ y: 400, color: T.danger, label: 'Limite 400 m', align: 'left' }]
    });
    L.drawCursor(ctx, gpV, gpV.txVal(tNow), vNow, gpV.y0, 174, T.accent, null, T);
    L.drawCursor(ctx, gpS, gpS.txVal(tNow), sNow, gpS.y0, 174, hide ? T.primary : (hom ? T.ok : T.danger), null, T);

    L.wm(ctx, w, h);
    L.setText('m2-b2-v0-v', b.v0 + ' m/s'); L.setText('m2-b2-a1-v', L.fmtS(b.a1, 1) + ' m/s²'); L.setText('m2-b2-a2-v', L.fmtS(b.a2, 1) + ' m/s²');
    L.setText('k-m2-tp', L.fmt(tTot, 2) + ' s'); L.setText('k-m2-pista', L.fmt(sTot, 1) + ' m'); L.setText('k-m2-hom', hom ? 'HOMOLOGADO' : 'EXCEDE 400 m');

    L.setEq('cv-m2-b2', hide
      ? 's_{\\text{pista}} = \\underbrace{\\frac{v_0 + v_5}{2}\\,t_1}_{\\text{trapézio 1}} + \\underbrace{\\frac{v_5 + 5}{2}\\,t_2}_{\\text{trapézio 2}}, \\qquad v_5 = ' + L.fmtTex(v5, 1) + '\\;\\text{m/s}'
      : 's_{\\text{pista}} = ' + L.fmtTex(s1, 1) + ' + ' + L.fmtTex(s2, 1) + ' = \\mathbf{' + L.fmtTex(sTot, 1) + '\\;\\text{m}} \\quad (' + (hom ? '\\le 400\\;\\text{m, homologado}' : '> 400\\;\\text{m, excede!}') + ')');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m2-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, tSel = st.b3.t;
    var sF = function (t) { return -t * t * t + 12 * t * t - 24 * t + 40; };
    var vF = function (t) { return -3 * t * t + 24 * t - 24; };
    var aF = function (t) { return -6 * t + 24; };
    var vNow = vF(tSel), aNow = aF(tSel), sNow = sF(tSel);

    L.drawHeader(ctx, '3. Tangente & Concavidade: s(t) = −t³ + 12t² − 24t + 40', 'Ponto de inflexão em t = 4,0 s  •  Inversões: t = 1,17 s e t = 6,83 s', T, w);

    var N = 180, xs = [], sV = [], vV = [], aV = [];
    for (var i = 0; i <= N; i++) { var ti = (i / N) * 8; xs.push(ti); sV.push(sF(ti)); vV.push(vF(ti)); aV.push(aF(ti)); }

    // Bandas de concavidade atrás do gráfico principal
    var gx = 64, gy = 64, gw = 548, gh = 282;
    ctx.save();
    ctx.fillStyle = L.rgba(T.ok, T.dark ? 0.09 : 0.06);
    ctx.fillRect(gx, gy, gw / 2, gh);
    ctx.fillStyle = L.rgba(T.danger, T.dark ? 0.09 : 0.06);
    ctx.fillRect(gx + gw / 2, gy, gw / 2, gh);
    ctx.restore();

    var gp = L.drawPlot(ctx, gx, gy, gw, gh, {
      T: T, xs: xs, vals: sV, xMin: 0, xMax: 8, color: T.primary, card: false,
      title: 'Posição s(t) [m] — verde: a > 0 (∪)  |  vermelho: a < 0 (∩)',
      xLabel: 'Tempo t (s)', xUnit: ' s', nx: 8, ny: 5,
      vLines: [{ x: 4, color: T.blue, label: 'Inflexão (t=4s)' }]
    });
    // Reta tangente + triângulo Δs / Δt
    var x0 = gp.txVal(tSel), y0 = gp.ty(sNow);
    var xScale = gw / 8, yScale = gh / (gp.max - gp.min);
    var dxT = 1.1;
    ctx.save();
    ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
    // Triângulo rise/run (Δt = 1 s)
    var x1 = gp.txVal(tSel + 1), y1 = gp.ty(sNow + vNow);
    ctx.fillStyle = L.rgba(T.accent, 0.14);
    ctx.strokeStyle = L.rgba(T.accent, 0.75);
    ctx.lineWidth = 1.4; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y1); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.setLineDash([]);
    // Tangente
    ctx.strokeStyle = T.accent; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x0 - dxT * xScale, y0 + vNow * dxT * yScale); ctx.lineTo(x0 + dxT * xScale, y0 - vNow * dxT * yScale); ctx.stroke();
    // Ponto de inflexão
    ctx.fillStyle = T.blue; ctx.strokeStyle = T.card; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(gp.txVal(4), gp.ty(sF(4)), 6, 0, L.TAU); ctx.fill(); ctx.stroke();
    // Ponto móvel
    ctx.fillStyle = T.accent; ctx.strokeStyle = T.card; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(x0, y0, 7, 0, L.TAU); ctx.fill(); ctx.stroke();
    ctx.restore();
    L.drawBadge(ctx, Math.min(gx + gw - 70, Math.max(gx + 70, x0)), Math.max(gy + 16, y0 - 20), 'incl. = ' + L.fmtS(vNow, 1) + ' m/s', T.accent, T.card, 'center');

    // Mini gráficos v(t) e a(t) empilhados à direita
    var gpV = L.drawPlot(ctx, 668, 64, 260, 122, {
      T: T, xs: xs, vals: vV, xMin: 0, xMax: 8, color: T.accent, fill: L.rgba(T.accent, 0.14),
      title: 'v(t) = −3t² + 24t − 24 [m/s]', nx: 4, ny: 3, showXTicks: false
    });
    var gpA = L.drawPlot(ctx, 668, 224, 260, 122, {
      T: T, xs: xs, vals: aV, xMin: 0, xMax: 8, color: aNow >= 0 ? T.ok : T.danger,
      title: 'a(t) = −6t + 24 [m/s²]', xLabel: 'Tempo t (s)', xUnit: ' s', nx: 4, ny: 3
    });
    L.drawCursor(ctx, gpV, gpV.txVal(tSel), vNow, gpV.y0, 64, T.accent, null, T);
    L.drawCursor(ctx, gpA, gpA.txVal(tSel), aNow, gpA.y0, 224, aNow >= 0 ? T.ok : T.danger, null, T);

    L.wm(ctx, w, h);
    L.setText('m2-b3-t-v', L.fmt(tSel, 2) + ' s');
    L.setText('k-m2-vtan', L.fmtS(vNow, 1) + ' m/s'); L.setText('k-m2-atan', L.fmtS(aNow, 1) + ' m/s²');
    L.setText('k-m2-conc', aNow > 0.1 ? '∪ (para cima)' : aNow < -0.1 ? '∩ (para baixo)' : 'Inflexão (a = 0)');

    L.setEq('cv-m2-b3',
      't = ' + L.fmtTex(tSel, 2) + '\\;\\text{s} \\quad\\Longrightarrow\\quad s = ' + L.fmtTex(sNow, 1) + '\\;\\text{m}, \\quad v = \\left.\\dfrac{ds}{dt}\\right|_t = \\mathbf{' + L.fmtTex(vNow, 1) + '\\;\\text{m/s}}, \\quad a = \\left.\\dfrac{d^2s}{dt^2}\\right|_t = \\mathbf{' + L.fmtTex(aNow, 1) + '\\;\\text{m/s}^2}');
  }

  function drawActive() { if (active === 'partes') drawB1(); else if (active === 'aviao') drawB2(); else drawB3(); }
  function loop(ts) {
    if (!lastTs) lastTs = ts; var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (active === 'partes') { st.b1.phase = (st.b1.phase + dt * 0.14) % 1; drawB1(); }
    else if (active === 'aviao') { st.b2.phase = (st.b2.phase + dt * 0.18) % 1; drawB2(); }
    requestAnimationFrame(loop);
  }
  function bind(id, obj, k) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); drawActive(); }); }

  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m2-b1-v0', st.b1, 'v0'); bind('m2-b1-a1', st.b1, 'a1'); bind('m2-b1-a2', st.b1, 'a2'); bind('m2-b1-a3', st.b1, 'a3');
    bind('m2-b2-v0', st.b2, 'v0'); bind('m2-b2-a1', st.b2, 'a1'); bind('m2-b2-a2', st.b2, 'a2');
    bind('m2-b3-t', st.b3, 't');
    L.bindAnims(window.CDIN_ANIMS_M2);
    L.observeTheme(drawActive);
    drawActive();
    requestAnimationFrame(loop);
  });
})();
