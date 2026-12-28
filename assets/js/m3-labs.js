/* =========================================================================
   CDIN — M3 • Momento Linear & Colisões (3 Bancadas Engenharia)
   • Colisão 1D com carrinhos, para-choque de mola, conservação p e perda K
   • Rebote vertical com trajetórias parabólicas reais y(t) e animação
   • Engate mecânico industrial animado (e = 0) com barras p e K
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;

  var st = {
    b1: { m1: 4, v1: 6, m2: 2, v2: -2, e: 0.5, t: 0, run: false },
    b2: { h0: 4, e: 0.8, phase: 0 },
    b3: { mA: 420, vA: 1.8, mB: 280, t: 0, phase: 0 }
  };
  var active = 'col1d', lastTs = 0;

  function calcB1() {
    var b = st.b1, p = b.m1 * b.v1 + b.m2 * b.v2;
    var v1f = (b.m1 * b.v1 + b.m2 * b.v2 - b.m2 * b.e * (b.v1 - b.v2)) / (b.m1 + b.m2);
    var v2f = v1f + b.e * (b.v1 - b.v2);
    var kI = 0.5 * b.m1 * b.v1 * b.v1 + 0.5 * b.m2 * b.v2 * b.v2;
    var kF = 0.5 * b.m1 * v1f * v1f + 0.5 * b.m2 * v2f * v2f;
    var p1i = b.m1 * b.v1, p2i = b.m2 * b.v2, p1f = b.m1 * v1f, p2f = b.m2 * v2f;
    return { p: p, p1i: p1i, p2i: p2i, p1f: p1f, p2f: p2f, v1f: v1f, v2f: v2f, kI: kI, kF: kF, perda: kI > 1e-6 ? Math.max(0, ((kI - kF) / kI) * 100) : 0 };
  }

  function drawCart(ctx, x, y, w, h, color, label, T) {
    ctx.save();
    L.drawBlock(ctx, x, y, w, h - 7, color, label, T, { radius: 6 });
    [x + 12, x + w - 12].forEach(function (wx) {
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(wx, y + h - 3, 6.5, 0, L.TAU); ctx.fill();
      ctx.fillStyle = '#CBD5E1'; ctx.beginPath(); ctx.arc(wx, y + h - 3, 2.5, 0, L.TAU); ctx.fill();
    });
    ctx.restore();
  }

  function drawB1() {
    var sc = L.setupCanvas('cv-m3-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1, c = calcB1();
    var hide = L.emDesafioOculto('cv-m3-b1');
    var regime = b.e >= 0.99 ? 'Elástica (ΔK = 0)' : (b.e <= 0.01 ? 'Perfeitamente inelástica (acoplam)' : 'Parcialmente inelástica');

    L.drawSky(ctx, w, 198, T);
    L.drawHeader(ctx, '1. Colisão Unidimensional — e = ' + L.fmt(b.e, 2), regime, T, w);

    // Trilho de ar com batentes hachurados
    var tx0 = 56, tx1 = w - 56, ry = 176;
    L.drawHatch(ctx, tx0 - 16, ry - 48, 16, 62, 'v', T);
    L.drawHatch(ctx, tx1, ry - 48, 16, 62, 'v', T);
    ctx.fillStyle = T.dark ? '#1E293B' : '#CBD5E1';
    ctx.fillRect(tx0, ry, tx1 - tx0, 14);
    ctx.strokeStyle = T.axis; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(tx0, ry); ctx.lineTo(tx1, ry); ctx.stroke();

    // Posições sem sobreposição
    var mid = w * 0.5, sz1 = 56 + b.m1 * 3.0, sz2 = 56 + b.m2 * 3.0;
    var gap = 16; // folga para mola
    var scPx = 28;
    var x1, x2, va, vb, impacted = b.t >= 1.0;
    if (!impacted) {
      x1 = mid - gap / 2 - sz1 + b.v1 * (b.t - 1) * scPx;
      x2 = mid + gap / 2 + b.v2 * (b.t - 1) * scPx;
      va = b.v1; vb = b.v2;
    } else {
      x1 = mid - gap / 2 - sz1 + c.v1f * (b.t - 1) * scPx;
      x2 = mid + gap / 2 + c.v2f * (b.t - 1) * scPx;
      va = c.v1f; vb = c.v2f;
    }
    // Impede atravessar paredes e sobrepor
    x1 = Math.max(tx0 + 4, Math.min(tx1 - sz1 - sz2 - 6, x1));
    x2 = Math.max(x1 + sz1 + 4, Math.min(tx1 - sz2 - 4, x2));
    var h1 = 44 + b.m1 * 1.4, h2 = 44 + b.m2 * 1.4;

    // Mola entre os carros quando próximos do impacto
    var sep = x2 - (x1 + sz1);
    if (sep < 52) {
      L.drawSpring(ctx, x1 + sz1, ry - 26, x2, ry - 26, 6, Math.max(4, 9 - sep * 0.08), T.accent, 2.2);
    }
    if (Math.abs(b.t - 1.0) < 0.08) {
      // Flash de contato
      ctx.fillStyle = L.rgba(T.accent, 0.35);
      ctx.beginPath(); ctx.arc((x1 + sz1 + x2) / 2, ry - 26, 20, 0, L.TAU); ctx.fill();
    }

    drawCart(ctx, x1, ry - h1, sz1, h1, T.primary, 'A • ' + b.m1 + ' kg', T);
    drawCart(ctx, x2, ry - h2, sz2, h2, T.accent, 'B • ' + b.m2 + ' kg', T);

    // Vetores de velocidade
    if (Math.abs(va) > 0.15) {
      var l1 = Math.sign(va) * Math.min(95, 18 + Math.abs(va) * 10);
      L.drawArrow(ctx, x1 + sz1 / 2, ry - h1 - 16, x1 + sz1 / 2 + l1, ry - h1 - 16, T.primary, 2.8, (hide && impacted) ? '??? m/s' : L.fmtS(va, 2) + ' m/s', { offY: -13 });
    }
    if (Math.abs(vb) > 0.15) {
      var l2 = Math.sign(vb) * Math.min(95, 18 + Math.abs(vb) * 10);
      L.drawArrow(ctx, x2 + sz2 / 2, ry - h2 - 16, x2 + sz2 / 2 + l2, ry - h2 - 16, T.accent, 2.8, (hide && impacted) ? '??? m/s' : L.fmtS(vb, 2) + ' m/s', { offY: -13 });
    }

    // Painel inferior esquerdo: Conservação de Momento Linear (p)
    L.drawPanel(ctx, 28, 212, 444, 174, 'Conservação do Momento Linear (p = m·v)', T);
    var pScale = Math.max(Math.abs(c.p), Math.abs(c.p1i) + Math.abs(c.p2i), 1) * 1.1;
    var pMid = 266, pHalf = 152;
    ctx.strokeStyle = T.axis; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(pMid, 250); ctx.lineTo(pMid, 336); ctx.stroke();
    function pBar(y, lbl, val, color) {
      var len = Math.max(-pHalf, Math.min(pHalf, (val / pScale) * pHalf));
      ctx.fillStyle = T.textSec; ctx.font = '700 10.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(lbl, 44, y + 12);
      ctx.fillStyle = color;
      if (len >= 0) ctx.fillRect(pMid, y, Math.max(2, len), 16);
      else ctx.fillRect(pMid + len, y, Math.max(2, -len), 16);
      ctx.fillStyle = color; ctx.font = '800 10px ui-monospace, monospace';
      ctx.textAlign = len >= 0 ? 'left' : 'right';
      ctx.fillText(hide && lbl.indexOf('depois') >= 0 ? '???' : L.fmtS(val, 1), pMid + len + (len >= 0 ? 5 : -5), y + 12);
    }
    pBar(258, 'p antes', c.p, T.ok);
    pBar(284, 'p depois', c.p, T.ok);
    pBar(310, 'p₁f / p₂f', c.p1f, T.primary);
    L.drawBadge(ctx, 250, 360, hide ? 'p(antes) = p(depois) = ??? kg·m/s' : 'p(antes) = p(depois) = ' + L.fmtS(c.p, 2) + ' kg·m/s (100% CONSERVADO)', T.ok, null, 'center');

    // Painel inferior direito: Balanço de Energia Cinética (K)
    L.drawPanel(ctx, 488, 212, 444, 174, 'Balanço de Energia Cinética (K = ½mv²)', T);
    var kMax = Math.max(c.kI, 1);
    var bw = 300, bx = 602;
    ctx.fillStyle = T.textSec; ctx.font = '700 11px -apple-system, sans-serif'; ctx.textAlign = 'right';
    ctx.fillText('K antes', bx - 10, 274);
    ctx.fillStyle = T.ok; ctx.beginPath(); ctx.roundRect(bx, 259, bw, 22, 4); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.font = '800 10.5px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(L.fmt(c.kI, 1) + ' J (100%)', bx + bw / 2, 274);

    ctx.fillStyle = T.textSec; ctx.font = '700 11px -apple-system, sans-serif'; ctx.textAlign = 'right';
    ctx.fillText('K depois', bx - 10, 314);
    ctx.fillStyle = T.gridMajor; ctx.beginPath(); ctx.roundRect(bx, 299, bw, 22, 4); ctx.fill();
    var wKeep = hide ? bw * 0.5 : bw * (c.kF / kMax);
    var wLost = hide ? bw * 0.5 : Math.max(0, bw - wKeep);
    ctx.fillStyle = hide ? T.muted : T.blue; ctx.fillRect(bx, 299, wKeep, 22);
    if (wLost > 2) { ctx.fillStyle = hide ? T.textSec : T.danger; ctx.fillRect(bx + wKeep, 299, wLost, 22); }
    L.drawBadge(ctx, 710, 360, hide ? 'K_f = ??? J  |  Perda = ???%' : 'K_f = ' + L.fmt(c.kF, 1) + ' J  •  Dissipada = ' + L.fmt(c.perda, 1) + '%', hide ? T.accent : (c.perda > 1 ? T.danger : T.ok), null, 'center');

    L.wm(ctx, w, h);
    L.setText('m3-b1-m1-v', b.m1 + ' kg'); L.setText('m3-b1-v1-v', L.fmtS(b.v1, 1) + ' m/s');
    L.setText('m3-b1-m2-v', b.m2 + ' kg'); L.setText('m3-b1-v2-v', L.fmtS(b.v2, 1) + ' m/s');
    L.setText('m3-b1-e-v', L.fmt(b.e, 2));
    L.setText('k-m3-v1f', L.fmtS(c.v1f, 2) + ' m/s'); L.setText('k-m3-v2f', L.fmtS(c.v2f, 2) + ' m/s');
    L.setText('k-m3-perda', L.fmt(c.perda, 1) + '%');

    L.setEq('cv-m3-b1', hide
      ? 'm_1 v_1 + m_2 v_2 = m_1 v_1\' + m_2 v_2\', \\qquad e = \\dfrac{v_2\' - v_1\'}{v_1 - v_2} = ' + L.fmtTex(b.e, 2)
      : 'v_1\' = \\mathbf{' + L.fmtTex(c.v1f, 2) + '\\;\\text{m/s}}, \\quad v_2\' = \\mathbf{' + L.fmtTex(c.v2f, 2) + '\\;\\text{m/s}}, \\qquad p = ' + L.fmtTex(c.p, 2) + '\\;\\text{kg}\\cdot\\text{m/s}, \\quad \\Delta K/K_i = -' + L.fmtTex(c.perda, 1) + '\\%');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m3-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var hide = L.emDesafioOculto('cv-m3-b2');
    var g = 9.81, nMax = 6;
    L.drawHeader(ctx, '2. Rebote Vertical Sucessivo: hₙ = e²ⁿ · h₀', 'Coeficiente de restituição e = ' + L.fmt(b.e, 2) + '  •  Retenção de energia por choque: e² = ' + L.fmt(b.e * b.e * 100, 1) + '%', T, w);

    // Painel esquerdo: vista frontal vertical + trajetórias parabólicas reais y(t)
    L.drawPanel(ctx, 20, 48, 620, 336, 'Vista Frontal Vertical  •  Trajetórias Parabólicas Reais y(t)', T);
    var gy = 342, topY = 92, maxH = gy - topY;
    var pxM = maxH / Math.max(b.h0, 0.5);
    // Régua vertical
    var hInfo = L.niceTicks(0, b.h0, 4);
    hInfo.ticks.forEach(function (hv) {
      if (hv > b.h0 + 0.01) return;
      var yy = gy - hv * pxM;
      ctx.strokeStyle = T.gridMinor; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(64, yy); ctx.lineTo(620, yy); ctx.stroke();
      ctx.fillStyle = T.textSec; ctx.font = '600 9.5px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(L.fmt(hv, 1) + ' m', 58, yy + 3);
    });
    L.drawHatch(ctx, 64, gy, 556, 16, 'h', T);

    // Barra vertical frontal de guia (x = 92)
    var vx = 92;
    ctx.strokeStyle = L.rgba(T.axis, 0.45); ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(vx, topY - 4); ctx.lineTo(vx, gy - 2); ctx.stroke();
    ctx.lineCap = 'butt';
    ctx.fillStyle = T.textSec; ctx.font = '800 9px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('Frontal', vx, topY - 12);

    // Tempos reais de cada arco
    var arcs = [];
    var tTotal = Math.sqrt(2 * b.h0 / g); // queda inicial
    arcs.push({ t0: 0, dur: tTotal, hPeak: b.h0, isFirst: true });
    var accT = tTotal;
    for (var n = 1; n < nMax; n++) {
      var hn = b.h0 * Math.pow(b.e, 2 * n);
      var dur = 2 * Math.sqrt(2 * hn / g);
      arcs.push({ t0: accT, dur: Math.max(dur, 0.04), hPeak: hn, isFirst: false });
      accT += Math.max(dur, 0.04);
    }
    var xStart = 148, xSpan = 456;
    var xOfT = function (t) { return xStart + (t / accT) * xSpan; };

    // Desenha arcos parabólicos exatos
    ctx.strokeStyle = T.accent; ctx.lineWidth = 2.4; ctx.beginPath();
    var steps = 200;
    for (var s = 0; s <= steps; s++) {
      var ts = (s / steps) * accT;
      var yVal = 0;
      for (var k = 0; k < arcs.length; k++) {
        var ar = arcs[k];
        if (ts >= ar.t0 && ts <= ar.t0 + ar.dur) {
          var u = (ts - ar.t0) / ar.dur;
          yVal = ar.isFirst ? ar.hPeak * (1 - u * u) : ar.hPeak * 4 * u * (1 - u);
          break;
        }
      }
      var xx = xOfT(ts), yy = gy - yVal * pxM;
      if (s === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.stroke();

    // Marcadores de pico h_n (na curva e na barra frontal)
    arcs.forEach(function (ar, idx) {
      var tPk = ar.isFirst ? 0 : ar.t0 + ar.dur / 2;
      var px = xOfT(tPk), py = gy - ar.hPeak * pxM;
      // Traço horizontal de nível na guia frontal
      ctx.strokeStyle = L.rgba(idx === 0 ? T.primary : T.accent, 0.45); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(vx - 8, py); ctx.lineTo(vx + 8, py); ctx.stroke();
      ctx.fillStyle = idx === 0 ? T.primary : T.accent;
      ctx.strokeStyle = T.card; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(px, py, 5, 0, L.TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = T.text; ctx.font = '800 9.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText((hide && idx > 0) ? 'h_' + idx + '=?' : ('h_' + idx + '=' + L.fmt(ar.hPeak, 2) + 'm'), px, py - 11);
    });

    // Bola animada com achatamento no impacto (sincronizada na vista frontal + curva!)
    var tNow = b.phase * accT, ballY = 0, squish = 1;
    for (var a = 0; a < arcs.length; a++) {
      var arc = arcs[a];
      if (tNow >= arc.t0 && tNow <= arc.t0 + arc.dur) {
        var ua = (tNow - arc.t0) / arc.dur;
        ballY = arc.isFirst ? arc.hPeak * (1 - ua * ua) : arc.hPeak * 4 * ua * (1 - ua);
        if (ballY < 0.08 * b.h0) squish = 0.72;
        break;
      }
    }
    var yScreen = gy - ballY * pxM;
    // Linha de projeção horizontal conectando guia frontal à curva
    ctx.strokeStyle = L.rgba(T.primary, 0.35); ctx.lineWidth = 1.3; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(vx, yScreen - 10 * squish); ctx.lineTo(xOfT(tNow), yScreen - 10 * squish); ctx.stroke(); ctx.setLineDash([]);
    // Barra preenchida de amplitude na vista frontal
    ctx.strokeStyle = L.rgba(T.primary, 0.65); ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(vx, gy - 2); ctx.lineTo(vx, yScreen); ctx.stroke(); ctx.lineCap = 'butt';
    // Bolas (frontal + curva)
    [[vx, yScreen], [xOfT(tNow), yScreen]].forEach(function (pos) {
      ctx.save();
      ctx.translate(pos[0], pos[1] - 10 * squish);
      ctx.scale(1 / Math.sqrt(squish), squish);
      ctx.fillStyle = T.primary;
      ctx.beginPath(); ctx.arc(0, 0, 10, 0, L.TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.beginPath(); ctx.arc(-3, -3, 3.2, 0, L.TAU); ctx.fill();
      ctx.restore();
    });

    // Painel direito: Tabela de rebotes & energia
    L.drawPanel(ctx, 656, 48, 284, 336, 'Progressão Geométrica hₙ & Energia', T);
    ctx.fillStyle = T.textSec; ctx.font = '800 10px ui-monospace, monospace';
    ctx.textAlign = 'left'; ctx.fillText('Rebote', 674, 96);
    ctx.textAlign = 'right'; ctx.fillText('Altura hₙ', 816, 96);
    ctx.fillText('E / E₀', 920, 96);
    for (var r = 0; r < nMax; r++) {
      var hr = b.h0 * Math.pow(b.e, 2 * r), er = Math.pow(b.e, 2 * r) * 100;
      var ry2 = 122 + r * 36;
      ctx.fillStyle = r === 0 ? T.primary : T.text; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'left';
      ctx.fillText('n = ' + r, 674, ry2);
      ctx.textAlign = 'right';
      ctx.fillText((hide && r > 0) ? '??? m' : L.fmt(hr, 3) + ' m', 816, ry2);
      ctx.fillStyle = r === 0 ? T.ok : T.accent;
      ctx.fillText((hide && r > 0) ? '???%' : L.fmt(er, 1) + '%', 920, ry2);
      // Mini barra de energia
      ctx.fillStyle = T.gridMajor; ctx.fillRect(674, ry2 + 7, 246, 5);
      ctx.fillStyle = r === 0 ? T.ok : T.accent; ctx.fillRect(674, ry2 + 7, 246 * (hide && r > 0 ? 0.5 : Math.pow(b.e, 2 * r)), 5);
    }
    var hTot = b.e < 0.999 ? b.h0 * (1 + b.e * b.e) / (1 - b.e * b.e) : Infinity;
    L.drawBadge(ctx, 798, 356, hide ? 'Dist. total = ??? m' : ('Dist. total (∞) = ' + (isFinite(hTot) ? L.fmt(hTot, 2) + ' m' : '∞')), T.primary, null, 'center');

    L.wm(ctx, w, h);
    L.setText('m3-b2-h0-v', L.fmt(b.h0, 1) + ' m'); L.setText('m3-b2-e-v', L.fmt(b.e, 2));
    L.setText('k-m3-h1', L.fmt(b.h0 * b.e * b.e, 2) + ' m'); L.setText('k-m3-h3', L.fmt(b.h0 * Math.pow(b.e, 6), 2) + ' m');
    L.setText('k-m3-ret', L.fmt(b.e * b.e * 100, 1) + '%');

    L.setEq('cv-m3-b2', hide
      ? 'h_n = e^{2n}\\,h_0, \\qquad e = \\sqrt{\\dfrac{h_1}{h_0}} = ' + L.fmtTex(b.e, 2)
      : 'h_1 = ' + L.fmtTex(b.e, 2) + '^2 \\cdot ' + L.fmtTex(b.h0, 1) + ' = \\mathbf{' + L.fmtTex(b.h0 * b.e * b.e, 2) + '\\;\\text{m}}, \\qquad h_3 = \\mathbf{' + L.fmtTex(b.h0 * Math.pow(b.e, 6), 3) + '\\;\\text{m}}, \\qquad d_{\\text{total}} = h_0\\dfrac{1+e^2}{1-e^2}');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m3-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    var hide = L.emDesafioOculto('cv-m3-b3');
    var vf = (b.mA * b.vA) / (b.mA + b.mB);
    var ki = 0.5 * b.mA * b.vA * b.vA, kf = 0.5 * (b.mA + b.mB) * vf * vf;
    var perc = ki > 0 ? ((ki - kf) / ki) * 100 : 0;

    L.drawSky(ctx, w, 198, T);
    L.drawHeader(ctx, '3. Engate Mecânico Industrial (Colisão Perfeitamente Inelástica, e = 0)', 'Acoplamento ferroviário/industrial  •  Perda teórica: m_B / (m_A + m_B)', T, w);

    // Trilho industrial animado
    var ry = 166;
    ctx.fillStyle = T.dark ? '#1E293B' : '#CBD5E1';
    ctx.fillRect(46, ry, w - 92, 16);
    for (var sl = 58; sl < w - 58; sl += 28) {
      ctx.fillStyle = T.dark ? '#334155' : '#94A3B8'; ctx.fillRect(sl, ry + 16, 10, 7);
    }
    var p = st.b3.phase; // 0→0.48 aproximação, 0.48→1 acoplado
    var xMeet = 430, wA = 104, wB = 88;
    if (p < 0.48) {
      var u = p / 0.48;
      var xA = 80 + u * (xMeet - wA - 80);
      drawCart(ctx, xA, ry - 58, wA, 58, T.primary, 'A • ' + b.mA + ' kg', T);
      drawCart(ctx, xMeet + 4, ry - 52, wB, 52, T.accent, 'B • ' + b.mB + ' kg', T);
      L.drawArrow(ctx, xA + wA / 2, ry - 74, xA + wA / 2 + 64, ry - 74, T.primary, 3, 'v_A = ' + L.fmt(b.vA, 1) + ' m/s', { offY: -13 });
      L.drawBadge(ctx, xMeet + 4 + wB / 2, ry - 66, 'v_B = 0', T.textSec, T.card, 'center');
    } else {
      var u2 = (p - 0.48) / 0.52;
      var xC = (xMeet - wA) + u2 * 300;
      drawCart(ctx, xC, ry - 58, wA, 58, T.ok, 'A', T);
      drawCart(ctx, xC + wA + 3, ry - 52, wB, 52, T.ok, 'B', T);
      // Trava de acoplamento
      ctx.fillStyle = '#FEF08A'; ctx.strokeStyle = T.axis; ctx.lineWidth = 1.5;
      ctx.fillRect(xC + wA - 4, ry - 26, 11, 8); ctx.strokeRect(xC + wA - 4, ry - 26, 11, 8);
      L.drawArrow(ctx, xC + wA, ry - 74, xC + wA + 68, ry - 74, T.ok, 3.2, hide ? 'v_f = ??? m/s' : 'v_f = ' + L.fmt(vf, 2) + ' m/s', { offY: -13 });
    }

    // Painéis de Momentum e Energia Cinética abaixo
    L.drawPanel(ctx, 28, 212, 444, 174, 'Conservação do Momento (pᵢ = p_f)', T);
    var pTot = b.mA * b.vA;
    L.drawBadge(ctx, 250, 272, 'Antes: p_A = ' + b.mA + ' × ' + L.fmt(b.vA, 1) + ' = ' + L.fmt(pTot, 1) + ' kg·m/s', T.primary, null, 'center');
    L.drawBadge(ctx, 250, 312, hide ? 'Depois: p_AB = (m_A + m_B)·v_f = ???' : 'Depois: ' + (b.mA + b.mB) + ' × ' + L.fmt(vf, 2) + ' = ' + L.fmt(pTot, 1) + ' kg·m/s', T.ok, null, 'center');
    L.drawBadge(ctx, 250, 354, hide ? 'v_f = ??? m/s' : '100% CONSERVADO  •  v_f = ' + L.fmt(vf, 2) + ' m/s', T.ok, null, 'center');

    L.drawPanel(ctx, 488, 212, 444, 174, 'Energia Cinética & Fração Dissipada (ΔK)', T);
    var barX = 516, barW = 388;
    var fKeep = hide ? 0.5 : kf / Math.max(ki, 1);
    ctx.fillStyle = T.textSec; ctx.font = '700 10.5px ui-monospace, monospace'; ctx.textAlign = 'left';
    ctx.fillText('Kᵢ = ' + L.fmt(ki, 1) + ' J', barX, 266);
    ctx.textAlign = 'right';
    ctx.fillText(hide ? 'K_f = ??? J' : 'K_f = ' + L.fmt(kf, 1) + ' J  |  ΔK = −' + L.fmt(ki - kf, 1) + ' J', barX + barW, 266);

    ctx.fillStyle = hide ? T.muted : T.ok;
    ctx.fillRect(barX, 278, barW * fKeep, 38);
    ctx.fillStyle = hide ? T.textSec : T.danger;
    ctx.fillRect(barX + barW * fKeep, 278, barW * (1 - fKeep), 38);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '800 11.5px ui-monospace, monospace'; ctx.textAlign = 'center';
    if (barW * fKeep > 70) ctx.fillText(hide ? 'Útil: ?' : 'Útil: ' + L.fmt(100 - perc, 1) + '%', barX + barW * fKeep / 2, 301);
    if (barW * (1 - fKeep) > 80) ctx.fillText(hide ? 'Perda: ?' : 'Perda: ' + L.fmt(perc, 1) + '%', barX + barW * fKeep + barW * (1 - fKeep) / 2, 301);
    L.drawBadge(ctx, 710, 354, hide ? 'm_B/(m_A+m_B) = ???%' : 'Calor/deformação = m_B/(m_A+m_B) = ' + L.fmt(perc, 1) + '%', T.danger, null, 'center');

    L.wm(ctx, w, h);
    L.setText('m3-b3-ma-v', b.mA + ' kg'); L.setText('m3-b3-va-v', L.fmt(b.vA, 1) + ' m/s'); L.setText('m3-b3-mb-v', b.mB + ' kg');
    L.setText('k-m3-vf', L.fmt(vf, 2) + ' m/s'); L.setText('k-m3-dk', '−' + L.fmt(ki - kf, 1) + ' J'); L.setText('k-m3-pct', L.fmt(perc, 1) + '%');

    L.setEq('cv-m3-b3', hide
      ? 'v_f = \\dfrac{m_A v_A}{m_A + m_B}, \\qquad \\dfrac{|\\Delta K|}{K_i} = \\dfrac{m_B}{m_A + m_B}'
      : 'v_f = \\dfrac{' + b.mA + '\\cdot ' + L.fmtTex(b.vA, 1) + '}{' + (b.mA + b.mB) + '} = \\mathbf{' + L.fmtTex(vf, 2) + '\\;\\text{m/s}}, \\qquad \\frac{|\\Delta K|}{K_i} = \\frac{' + b.mB + '}{' + (b.mA + b.mB) + '} = \\mathbf{' + L.fmtTex(perc, 1) + '\\%}');
  }

  function drawActive() { if (active === 'col1d') drawB1(); else if (active === 'rebote') drawB2(); else drawB3(); }
  function loop(ts) {
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (st.b1.run && active === 'col1d') {
      st.b1.t += dt;
      if (st.b1.t >= 2.2) { st.b1.t = 2.2; st.b1.run = false; L.setText('m3-b1-play', '▶ Colidir'); }
      drawB1();
    } else if (active === 'rebote') {
      st.b2.phase = (st.b2.phase + dt * 0.25) % 1;
      drawB2();
    } else if (active === 'engate') {
      st.b3.phase = (st.b3.phase + dt * 0.28) % 1;
      drawB3();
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
    if (pl) pl.addEventListener('click', function () { if (st.b1.t >= 2.2) st.b1.t = 0; st.b1.run = !st.b1.run; pl.textContent = st.b1.run ? '⏸ Pausar' : '▶ Colidir'; });
    L.bindAnims(window.CDIN_ANIMS_M3);
    L.observeTheme(drawActive);
    drawActive();
    requestAnimationFrame(loop);
  });
})();
