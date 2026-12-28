/* =========================================================================
   CDIN — M7 • Momento de Inércia de Massa (3 Bancadas Engenharia)
   • Comparador 3D sombreado (Esfera, Disco, Casca, Anel) girando sob τ
   • Corrida em plano inclinado REAL θ com rolamento puro, E_t/E_r e μ_mín
   • Rotor de partículas giratório destacando o peso quadrático de r² e k
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;

  var st = {
    b1: { M: 10, R: 0.4, tau: 8, t: 0 },
    b2: { ang: 25, t: 0, run: false },
    b3: { m1: 2, r1: 0.3, m2: 4, r2: 0.6, th: 0 }
  };
  var active = 'geom', lastTs = 0;

  function drawB1() {
    var sc = L.setupCanvas('cv-m7-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1, MR2 = b.M * b.R * b.R;
    var hide = L.emDesafioOculto('cv-m7-b1');

    L.drawHeader(ctx, '1. Comparador de Momento de Inércia I, Raio de Giração k e α = τ/I', 'Mesma massa M = ' + b.M + ' kg, raio R = ' + L.fmt(b.R, 2) + ' m e torque τ = ' + b.tau + ' N·m', T, w);

    var shapes = [
      { n: 'Barra fina (eixo no centro, L = 2R)', eq: '⅓ MR²  (ML²/12)', kind: 'barra', c: 1 / 3, cor: T.blue },
      { n: 'Esfera maciça', eq: '⅖ MR²', kind: 'esfera', c: 0.4, cor: T.ok },
      { n: 'Disco / cilindro maciço', eq: '½ MR²', kind: 'disco', c: 0.5, cor: T.primary },
      { n: 'Casca esférica fina', eq: '⅔ MR²', kind: 'casca', c: 2 / 3, cor: T.accent },
      { n: 'Cilindro oco (R_i = 0,6R)', eq: '½ M(R² + R_i²)', kind: 'ciloco', c: 0.68, cor: T.violet },
      { n: 'Anel / tubo fino', eq: '1 · MR²', kind: 'anel', c: 1.0, cor: T.danger }
    ];

    shapes.forEach(function (s, i) {
      var yCard = 46 + i * 57, yc = yCard + 25.5;
      L.drawPanel(ctx, 22, yCard, 916, 51, '', T, { noShadow: true, radius: 9 });

      var I = s.c * MR2, k = Math.sqrt(s.c) * b.R, alpha = b.tau / I;
      var ang = 0.5 * Math.min(8, alpha * 0.25) * b.t * b.t;
      L.drawCrossSection(ctx, 64, yc, 19, ang, s.cor, s.kind, T);

      ctx.fillStyle = T.text; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(s.n, 102, yc - 5);
      ctx.fillStyle = s.cor; ctx.font = '800 10.2px ui-monospace, monospace';
      ctx.fillText('I = ' + s.eq + (hide ? '' : '  •  k = ' + L.fmt(k, 3) + ' m'), 102, yc + 11);

      var bx = 376, bw = 310;
      ctx.fillStyle = T.gridMajor; ctx.beginPath(); ctx.roundRect(bx, yc - 10, bw, 20, 5); ctx.fill();
      ctx.fillStyle = hide ? T.muted : s.cor;
      ctx.beginPath(); ctx.roundRect(bx, yc - 10, bw * (hide ? 0.5 : s.c), 20, 5); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.font = '800 9.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      if (!hide && s.c >= 0.25) ctx.fillText(L.fmt(s.c * 100, 0) + '% de MR²', bx + (bw * s.c) / 2, yc + 3.5);

      ctx.fillStyle = T.text; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(hide ? 'I = ??? kg·m²' : 'I = ' + L.fmt(I, 3) + ' kg·m²', 918, yc - 4);
      ctx.fillStyle = s.cor; ctx.font = '700 10.5px ui-monospace, monospace';
      ctx.fillText(hide ? 'α = ??? rad/s²' : 'α = ' + L.fmt(alpha, 2) + ' rad/s²', 918, yc + 11);
    });

    L.wm(ctx, w, h);
    L.setText('m7-b1-m-v', b.M + ' kg'); L.setText('m7-b1-r-v', L.fmt(b.R, 2) + ' m'); L.setText('m7-b1-tau-v', b.tau + ' N·m');
    L.setText('k-m7-iesf', L.fmt(0.4 * MR2, 2) + ' kg·m²'); L.setText('k-m7-idisc', L.fmt(0.5 * MR2, 2) + ' kg·m²'); L.setText('k-m7-ian', L.fmt(MR2, 2) + ' kg·m²');

    L.setEq('cv-m7-b1', hide
      ? 'I = c\\,M R^2, \\qquad k = \\sqrt{\\dfrac{I}{M}} = \\sqrt{c}\\,R, \\qquad \\alpha = \\dfrac{\\tau}{I}'
      : 'MR^2 = ' + L.fmtTex(MR2, 2) + '\\;\\text{kg}\\cdot\\text{m}^2 \\;\\Longrightarrow\\; I_{\\text{esf}}=' + L.fmtTex(0.4 * MR2, 2) + ',\\quad I_{\\text{disc}}=' + L.fmtTex(0.5 * MR2, 2) + ',\\quad I_{\\text{anel}}=' + L.fmtTex(MR2, 2) + '\\;\\text{kg}\\cdot\\text{m}^2');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m7-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var hide = L.emDesafioOculto('cv-m7-b2');
    var g = 9.81, rad = (b.ang * Math.PI) / 180, sn = Math.sin(rad), Lramp = 5.0;

    L.drawHeader(ctx, '2. Corrida no Plano Inclinado (Rolamento Puro sem Escorregamento)', 'a = g·sen θ / (1 + c) — independe de M e R!  Vence quem concentra massa no centro', T, w);

    // Painel esquerdo: RAMPA INCLINADA REAL em ângulo θ
    L.drawPanel(ctx, 20, 48, 560, 336, 'Plano Inclinado (θ = ' + b.ang + '°  •  Comprimento = 5,0 m)', T);
    var runners = [
      { n: '1º Esfera (c=⅖)', kind: 'esfera', c: 0.4, cor: T.ok, yOff: -42 },
      { n: '2º Disco (c=½)', kind: 'disco', c: 0.5, cor: T.primary, yOff: -12 },
      { n: '3º Anel (c=1)', kind: 'anel', c: 1.0, cor: T.danger, yOff: 18 }
    ];
    // Geometria da rampa
    var rx1 = 68, ry1 = 152, rx2 = 528;
    var slopeH = Math.min(180, Math.max(70, (rx2 - rx1) * Math.tan(Math.min(rad, 0.58))));
    var ry2 = ry1 + slopeH;
    var rampAng = Math.atan2(ry2 - ry1, rx2 - rx1);
    var rampLenPx = Math.hypot(rx2 - rx1, ry2 - ry1);

    // Cunha da rampa
    ctx.fillStyle = L.rgba(T.primary, T.dark ? 0.14 : 0.08);
    ctx.strokeStyle = T.primary; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(rx1, ry1 + 26); ctx.lineTo(rx2, ry2 + 26); ctx.lineTo(rx1, ry2 + 26); ctx.closePath();
    ctx.fill(); ctx.stroke();
    L.drawHatch(ctx, rx1 - 12, ry2 + 26, rx2 - rx1 + 36, 12, 'h', T);
    L.drawAngleArc(ctx, rx2, ry2 + 26, 46, Math.PI, Math.PI + rampAng, 'θ=' + b.ang + '°', T.primary, T, false);

    // Chegada
    ctx.strokeStyle = T.ok; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(rx2, ry2 - 60); ctx.lineTo(rx2, ry2 + 26); ctx.stroke(); ctx.setLineDash([]);
    L.drawBadge(ctx, rx2, ry2 - 68, '5,0 m', T.ok, T.card, 'center');

    // Desenha os 3 corpos em camadas visuais claras sobre a rampa
    runners.forEach(function (r, idx) {
      var a = (g * sn) / (1 + r.c);
      var s = Math.min(Lramp, 0.5 * a * b.t * b.t);
      var u = s / Lramp;
      var cx = rx1 + u * (rx2 - rx1);
      var cy = ry1 + u * (ry2 - ry1) + 26;
      // Raio pequeno e escalonado com pequeno deslocamento vertical de pista
      var radPx = 14;
      var laneY = (idx - 1) * 0; // mesma rampa, leves fantasmas de trilha
      // Rola na mesma pista com leve alpha para sobreposição limpa
      var nx = Math.sin(rampAng), ny = -Math.cos(rampAng);
      var bx = cx + nx * radPx;
      var by = cy + ny * radPx + laneY;
      ctx.save();
      ctx.globalAlpha = idx === 0 ? 1 : (idx === 1 ? 0.92 : 0.85);
      // Pequeno deslocamento longitudinal visual quando parados
      var trackOffset = (idx - 1) * 0;
      L.drawCrossSection(ctx, bx + trackOffset, by - (2 - idx) * 26, radPx, s / 0.25, r.cor, r.kind, T);
      // Mini pista tracejada para cada corpo (efeito 3 raias paralelas!)
      ctx.strokeStyle = L.rgba(r.cor, 0.35); ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(rx1 + nx * 1, ry1 + 26 - (2 - idx) * 26);
      ctx.lineTo(rx2 + nx * 1, ry2 + 26 - (2 - idx) * 26);
      ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
    });

    // Painel direito: Energia (Translação vs Rotação) e atrito mínimo μ_mín
    L.drawPanel(ctx, 598, 48, 342, 336, 'Partilha de Energia & Atrito Mínimo (μ_mín)', T);
    runners.forEach(function (r, idx) {
      var yy = 104 + idx * 88;
      var fTrans = 1 / (1 + r.c), fRot = r.c / (1 + r.c);
      var a = (g * sn) / (1 + r.c);
      var muMin = (r.c / (1 + r.c)) * Math.tan(rad);
      var bw = 300, bx = 618;

      ctx.fillStyle = r.cor; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(r.n, bx, yy);
      ctx.fillStyle = T.text; ctx.font = '800 10.5px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(hide ? 'a = ??? m/s²' : 'a = ' + L.fmt(a, 2) + ' m/s²', bx + bw, yy);

      // Barra empilhada E_trans + E_rot
      ctx.fillStyle = T.blue; ctx.fillRect(bx, yy + 10, bw * fTrans, 22);
      ctx.fillStyle = T.accent; ctx.fillRect(bx + bw * fTrans, yy + 10, bw * fRot, 22);
      ctx.fillStyle = '#FFFFFF'; ctx.font = '800 9.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('Trans ' + Math.round(fTrans * 100) + '%', bx + (bw * fTrans) / 2, yy + 24);
      ctx.fillText('Rot ' + Math.round(fRot * 100) + '%', bx + bw * fTrans + (bw * fRot) / 2, yy + 24);

      ctx.fillStyle = T.textSec; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'left';
      ctx.fillText('μ_mín p/ não escorregar = ' + (hide ? '???' : L.fmt(muMin, 3)), bx, yy + 48);
    });
    L.drawBadge(ctx, 769, 360, 't = ' + L.fmt(b.t, 2) + ' s  •  Clique em Largar!', T.primary, null, 'center');

    L.wm(ctx, w, h);
    L.setText('m7-b2-ang-v', b.ang + '°');
    L.setText('k-m7-aesf', L.fmt((g * sn) / 1.4, 2) + ' m/s²'); L.setText('k-m7-adisc', L.fmt((g * sn) / 1.5, 2) + ' m/s²'); L.setText('k-m7-aan', L.fmt((g * sn) / 2.0, 2) + ' m/s²');

    L.setEq('cv-m7-b2', hide
      ? 'a = \\dfrac{g\\sin\\theta}{1 + c}, \\qquad \\mu_{\\min} = \\dfrac{c}{1+c}\\tan\\theta'
      : 'a_{\\text{esf}}=' + L.fmtTex((g * sn) / 1.4, 2) + ',\\quad a_{\\text{disc}}=' + L.fmtTex((g * sn) / 1.5, 2) + ',\\quad a_{\\text{anel}}=' + L.fmtTex((g * sn) / 2.0, 2) + '\\;\\text{m/s}^2 \\quad (\\theta=' + b.ang + '^\\circ)');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m7-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    var hide = L.emDesafioOculto('cv-m7-b3');
    var I1 = b.m1 * b.r1 * b.r1, I2 = b.m2 * b.r2 * b.r2, It = I1 + I2;
    var k = Math.sqrt(It / (b.m1 + b.m2));
    var p1 = (I1 / It) * 100, p2 = (I2 / It) * 100;

    L.drawHeader(ctx, '3. Sistema de Partículas: I = Σ mᵢ rᵢ²  e  Raio de Giração k', 'Observe o efeito quadrático da distância r sobre a inércia!', T, w);

    // Painel esquerdo: Rotor giratório em perspectiva 3D REAL com ordenação de profundidade (z-sort)!
    L.drawPanel(ctx, 20, 48, 560, 336, 'Vista em Perspectiva 3D do Rotor (eixo vertical fixo)', T);
    var cx = 300, cy = 212, scPx = 232, tilt = 0.30;
    var cs = Math.cos(b.th), sn = Math.sin(b.th);
    // Profundidade z: negativo = atrás do eixo, positivo = à frente do eixo
    var p1 = { x: cx - b.r1 * scPx * cs, y: cy - b.r1 * scPx * sn * tilt, z: -sn, r: 12 + b.m1 * 1.6, m: b.m1, cor: T.ok, lbl: 'm_1' };
    var p2 = { x: cx + b.r2 * scPx * cs, y: cy + b.r2 * scPx * sn * tilt, z: sn, r: 12 + b.m2 * 1.6, m: b.m2, cor: T.primary, lbl: 'm_2' };

    // 1. Metade traseira das órbitas elípticas
    [[b.r1, T.ok], [b.r2, T.primary]].forEach(function (pt) {
      ctx.strokeStyle = L.rgba(pt[1], 0.25); ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.ellipse(cx, cy, pt[0] * scPx, pt[0] * scPx * tilt, 0, Math.PI, L.TAU); ctx.stroke(); ctx.setLineDash([]);
    });

    // 2. Seta de velocidade angular ω em perspectiva (metade traseira atrás do eixo)
    var wY = 112, wRx = 34, wRy = 34 * tilt;
    ctx.strokeStyle = L.rgba(T.primary, 0.45); ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(cx, wY, wRx, wRy, 0, Math.PI * 1.05, L.TAU * 0.96); ctx.stroke();

    function drawSphere(pt) {
      var sc = 1 + 0.16 * pt.z; // escala perspectiva real!
      var rad = pt.r * sc;
      // Sombra projetada no plano base
      ctx.fillStyle = T.dark ? 'rgba(0,0,0,0.28)' : 'rgba(15,23,42,0.12)';
      ctx.beginPath(); ctx.ellipse(pt.x, pt.y + rad * 0.85, rad * 0.72, rad * 0.24, 0, 0, L.TAU); ctx.fill();
      var rg = ctx.createRadialGradient(pt.x - rad * 0.3, pt.y - rad * 0.3, rad * 0.1, pt.x, pt.y, rad);
      rg.addColorStop(0, '#FFFFFF'); rg.addColorStop(0.32, L.rgba(pt.cor, 0.88)); rg.addColorStop(1, pt.cor);
      ctx.fillStyle = rg; ctx.strokeStyle = T.card; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, rad, 0, L.TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.font = '800 ' + Math.round(9.5 * sc) + 'px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(pt.m + ' kg', pt.x, pt.y + 3.5);
    }

    // 3. Partícula que estiver ATRÁS (z < 0)
    var backP = p1.z < p2.z ? p1 : p2;
    var frontP = p1.z < p2.z ? p2 : p1;
    if (backP.z < 0) {
      ctx.strokeStyle = T.border; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(backP.x, backP.y); ctx.stroke();
      drawSphere(backP);
    }

    // 4. Eixo vertical fixo + suporte inferior
    L.drawHatch(ctx, cx - 32, 326, 64, 10, 'h', T);
    ctx.strokeStyle = T.axis; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(cx, 84); ctx.lineTo(cx, 326); ctx.stroke();
    L.drawPin(ctx, cx, cy, 6.5, T, T.axis);

    // 5. Metade frontal das órbitas elípticas
    [[b.r1, T.ok], [b.r2, T.primary]].forEach(function (pt) {
      ctx.strokeStyle = L.rgba(pt[1], 0.55); ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.ellipse(cx, cy, pt[0] * scPx, pt[0] * scPx * tilt, 0, 0, Math.PI); ctx.stroke(); ctx.setLineDash([]);
    });

    // 6. Seta de velocidade angular ω (metade frontal + ponta em perspectiva!)
    ctx.strokeStyle = T.primary; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.ellipse(cx, wY, wRx, wRy, 0, 0.12, Math.PI * 0.92); ctx.stroke();
    var aTip = 0.12;
    var txW = cx + wRx * Math.cos(aTip), tyW = wY + wRy * Math.sin(aTip);
    ctx.fillStyle = T.primary;
    ctx.beginPath(); ctx.moveTo(txW, tyW); ctx.lineTo(txW - 6, tyW - 7); ctx.lineTo(txW - 9, tyW + 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = T.primary; ctx.font = '800 12px ui-monospace, monospace'; ctx.textAlign = 'left';
    ctx.fillText('ω', cx + wRx + 8, wY + 4);

    // 7. Barra e partícula(s) à FRENTE (z >= 0)
    if (backP.z >= 0) {
      ctx.strokeStyle = T.border; ctx.lineWidth = 6.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(backP.x, backP.y); ctx.stroke();
      drawSphere(backP);
    }
    ctx.strokeStyle = T.border; ctx.lineWidth = 6.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(frontP.x, frontP.y); ctx.stroke(); ctx.lineCap = 'butt';
    drawSphere(frontP);

    // Cotas r_1, r_2 e k na base
    L.drawDim(ctx, cx - b.r1 * scPx, 304, cx, 304, 'r_1 = ' + L.fmt(b.r1, 2) + ' m', T.ok, T);
    L.drawDim(ctx, cx, 304, cx + b.r2 * scPx, 304, 'r_2 = ' + L.fmt(b.r2, 2) + ' m', T.primary, T);
    if (!hide) L.drawDim(ctx, cx, 354, cx + k * scPx, 354, 'k = ' + L.fmt(k, 3) + ' m', T.accent, T);

    // Painel direito: Decomposição % de I_1 e I_2
    L.drawPanel(ctx, 598, 48, 342, 336, 'Contribuição Relativa à Inércia Total', T);
    var barX = 626, barW = 286;
    ctx.fillStyle = T.textSec; ctx.font = '700 11px ui-monospace, monospace'; ctx.textAlign = 'left';
    ctx.fillText('Partição I_1 + I_2 = I_total:', barX, 112);
    ctx.fillStyle = hide ? T.muted : T.ok;
    ctx.fillRect(barX, 124, barW * (hide ? 0.5 : p1 / 100), 34);
    ctx.fillStyle = hide ? T.textSec : T.primary;
    ctx.fillRect(barX + barW * (hide ? 0.5 : p1 / 100), 124, barW * (hide ? 0.5 : p2 / 100), 34);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '800 10.5px ui-monospace, monospace'; ctx.textAlign = 'center';
    if (!hide && p1 > 18) ctx.fillText('I_1: ' + L.fmt(p1, 0) + '%', barX + (barW * p1) / 200, 145);
    if (!hide && p2 > 18) ctx.fillText('I_2: ' + L.fmt(p2, 0) + '%', barX + (barW * p1) / 100 + (barW * p2) / 200, 145);

    var rows = [
      ['I_1 = m_1·r_1²', hide ? '??? kg·m²' : L.fmt(I1, 3) + ' kg·m²', T.ok],
      ['I_2 = m_2·r_2²', hide ? '??? kg·m²' : L.fmt(I2, 3) + ' kg·m²', T.primary],
      ['I_total = I_1 + I_2', hide ? '??? kg·m²' : L.fmt(It, 3) + ' kg·m²', T.danger],
      ['Massa total M', (b.m1 + b.m2) + ' kg', T.text],
      ['Raio giração k = √(I/M)', hide ? '??? m' : L.fmt(k, 3) + ' m', T.accent]
    ];
    rows.forEach(function (r, idx) {
      var ry = 204 + idx * 30;
      ctx.fillStyle = T.textSec; ctx.font = '600 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(r[0], barX, ry);
      ctx.fillStyle = r[2]; ctx.font = '800 11.5px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(r[1], barX + barW, ry);
    });

    L.wm(ctx, w, h);
    L.setText('m7-b3-m1-v', b.m1 + ' kg'); L.setText('m7-b3-r1-v', L.fmt(b.r1, 2) + ' m');
    L.setText('m7-b3-m2-v', b.m2 + ' kg'); L.setText('m7-b3-r2-v', L.fmt(b.r2, 2) + ' m');
    L.setText('k-m7-it', L.fmt(It, 2) + ' kg·m²'); L.setText('k-m7-k', L.fmt(k, 3) + ' m'); L.setText('k-m7-p2', L.fmt(p2, 0) + '%');

    L.setEq('cv-m7-b3', hide
      ? 'I = m_1 r_1^2 + m_2 r_2^2, \\qquad k = \\sqrt{\\dfrac{I}{m_1 + m_2}}'
      : 'I = ' + b.m1 + '(' + L.fmtTex(b.r1, 2) + ')^2 + ' + b.m2 + '(' + L.fmtTex(b.r2, 2) + ')^2 = \\mathbf{' + L.fmtTex(It, 3) + '\\;\\text{kg}\\cdot\\text{m}^2}, \\qquad k = \\mathbf{' + L.fmtTex(k, 3) + '\\;\\text{m}}');
  }

  function drawActive() { if (active === 'geom') drawB1(); else if (active === 'rampa') drawB2(); else drawB3(); }
  function loop(ts) {
    if (!lastTs) lastTs = ts; var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (active === 'geom') { st.b1.t = (st.b1.t + dt) % 5.0; drawB1(); }
    else if (st.b2.run && active === 'rampa') { st.b2.t += dt; if (st.b2.t >= 2.8) { st.b2.t = 2.8; st.b2.run = false; L.setText('m7-b2-play', '▶ Largar'); } drawB2(); }
    else if (active === 'part') { st.b3.th = (st.b3.th + dt * 1.15) % L.TAU; drawB3(); }
    requestAnimationFrame(loop);
  }
  function bind(id, obj, k, cb) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); if (cb) cb(); drawActive(); }); }

  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m7-b1-m', st.b1, 'M'); bind('m7-b1-r', st.b1, 'R'); bind('m7-b1-tau', st.b1, 'tau');
    bind('m7-b2-ang', st.b2, 'ang', function () { st.b2.t = 0; st.b2.run = false; });
    bind('m7-b3-m1', st.b3, 'm1'); bind('m7-b3-r1', st.b3, 'r1'); bind('m7-b3-m2', st.b3, 'm2'); bind('m7-b3-r2', st.b3, 'r2');
    var pl = document.getElementById('m7-b2-play'); if (pl) pl.addEventListener('click', function () { if (st.b2.t >= 2.8) st.b2.t = 0; st.b2.run = !st.b2.run; pl.textContent = st.b2.run ? '⏸ Pausar' : '▶ Largar'; });
    L.bindAnims(window.CDIN_ANIMS_M7);
    L.observeTheme(drawActive);
    drawActive();
    requestAnimationFrame(loop);
  });
})();
