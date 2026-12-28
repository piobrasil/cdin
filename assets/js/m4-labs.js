/* =========================================================================
   CDIN — M4 • Teorema do Impulso Linear (3 Bancadas Engenharia)
   • Pulso F(t) com integral ao vivo, retângulo F_m·Δt e mola amortecedora
   • Comparativo Airbag vs. Rígido com dummy, barra de força g e F(t) duplo
   • Rebote vetorial na parede animado com diagrama Δp = p_f − p_i
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;

  var st = {
    b1: { m: 12, vi: 4.5, vf: 0, dt: 0.18, forma: 'tri', prog: 0, run: false },
    b2: { m: 70, vkmh: 54, dtRig: 0.02, dtAir: 0.12, phase: 0 },
    b3: { m: 0.5, vi: 20, vf: -15, dt: 0.02, phase: 0 }
  };
  var active = 'pulso', lastTs = 0;

  function drawB1() {
    var sc = L.setupCanvas('cv-m4-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    var hide = L.emDesafioOculto('cv-m4-b1');

    var dp = b.m * (b.vf - b.vi), J = Math.abs(dp), Fm = J / b.dt;
    var fat = b.forma === 'ret' ? 1 : (b.forma === 'sen' ? Math.PI / 2 : 2);
    var Fp = Fm * fat;
    var nomeF = b.forma === 'ret' ? 'Retangular (1× Fm)' : (b.forma === 'sen' ? 'Senoidal (π/2 × Fm)' : 'Triangular (2× Fm)');

    L.drawHeader(ctx, '1. Perfil F(t) vs. Tempo de Impacto — ' + nomeF, hide ? 'Modo Desafio: calcule F_pico' : 'Impulso J = ∫F(t)dt = |Δp| = ' + L.fmt(J, 1) + ' N·s', T, w);

    var tMax = Math.max(b.dt * 1.32, 0.35), N = 160, xs = [], vals = [];
    for (var i = 0; i <= N; i++) {
      var ti = (i / N) * tMax; xs.push(ti);
      if (ti > b.dt) { vals.push(0); continue; }
      var u = ti / b.dt;
      vals.push(b.forma === 'ret' ? Fp : b.forma === 'sen' ? Fp * Math.sin(Math.PI * u) : (u <= 0.5 ? Fp * 2 * u : Fp * 2 * (1 - u)));
    }

    var gp = L.drawPlot(ctx, 76, 62, 844, 198, {
      T: T, xs: xs, vals: vals, xMin: 0, xMax: tMax, min: 0, max: Math.max(Fp * 1.2, 200),
      color: T.primary, fill: L.rgba(T.primary, 0.18),
      title: hide ? 'Força F(t) [N] — Pico: ??? N' : 'Força F(t) [N] — Pico = ' + L.fmt(Fp, 0) + ' N (' + L.fmt(fat, 2) + '× F_m)',
      rightNote: 'Δt = ' + L.fmt(b.dt, 2) + ' s',
      xLabel: 'Tempo t (s)', xUnit: ' s', nx: 6, ny: 4,
      vLines: [{ x: b.dt, color: T.muted, label: 'Δt' }]
    });

    // Retângulo equivalente F_média × Δt
    ctx.save();
    ctx.fillStyle = L.rgba(T.accent, 0.12);
    ctx.strokeStyle = T.accent; ctx.lineWidth = 2.2; ctx.setLineDash([7, 4]);
    var rx0 = gp.txVal(0), rx1 = gp.txVal(b.dt), ryFm = gp.ty(Fm), ry0 = gp.ty(0);
    ctx.fillRect(rx0, ryFm, rx1 - rx0, ry0 - ryFm);
    ctx.strokeRect(rx0, ryFm, rx1 - rx0, ry0 - ryFm);
    ctx.setLineDash([]);
    L.drawBadge(ctx, rx1 + 10, ryFm, hide ? 'F_m = ??? N' : 'F_m = ' + L.fmt(Fm, 0) + ' N', T.accent, T.card, 'left');
    ctx.restore();

    // Ponto animado + pista inferior com amortecedor de mola
    var uCur = b.prog, tCur = uCur * b.dt;
    var fCur = b.forma === 'ret' ? Fp : b.forma === 'sen' ? Fp * Math.sin(Math.PI * uCur) : (uCur <= 0.5 ? Fp * 2 * uCur : Fp * 2 * (1 - uCur));
    if (uCur > 0.001) L.drawCursor(ctx, gp, gp.txVal(tCur), fCur, gp.y0, 62, T.danger, hide ? null : L.fmt(fCur, 0) + ' N', T);

    // Bancada física de impacto na base
    L.drawPanel(ctx, 30, 304, 900, 82, '', T);
    var wallX = 820, trackY = 362;
    L.drawHatch(ctx, wallX, 314, 22, 60, 'v', T);
    ctx.fillStyle = T.dark ? '#1E293B' : '#CBD5E1';
    ctx.fillRect(62, trackY, wallX - 62, 10);
    var comp = (fCur / Math.max(Fp, 1)) * 55;
    var xFace = wallX - 110 + comp;
    L.drawSpring(ctx, xFace, trackY - 22, wallX, trackY - 22, 9, 9, T.accent, 2.6);
    ctx.fillStyle = T.accent; ctx.fillRect(xFace - 6, trackY - 38, 6, 38);
    var blkX = uCur > 0 ? xFace - 78 : 180;
    L.drawBlock(ctx, blkX, trackY - 40, 72, 40, T.primary, b.m + ' kg', T);
    var fracJ = b.forma === 'ret' ? uCur : b.forma === 'sen' ? (1 - Math.cos(Math.PI * uCur)) / 2 : (uCur <= 0.5 ? 2 * uCur * uCur : 1 - 2 * (1 - uCur) * (1 - uCur));
    var vCur = b.vi + (b.vf - b.vi) * fracJ;
    if (Math.abs(vCur) > 0.15) L.drawArrow(ctx, blkX - 8, trackY - 20, blkX - 8 - Math.min(72, Math.abs(vCur) * 8), trackY - 20, T.ok, 2.6, 'v=' + L.fmt(vCur, 1) + ' m/s', { offY: -14 });
    if (fCur > 1) L.drawArrow(ctx, xFace - 6, trackY - 50, xFace - 6 - Math.min(90, 20 + (fCur / Math.max(Fp, 1)) * 70), trackY - 50, T.danger, 3, hide ? 'F(t)' : 'F=' + L.fmt(fCur, 0) + ' N', { offY: -12 });

    L.wm(ctx, w, h);
    L.setText('m4-b1-m-v', b.m + ' kg'); L.setText('m4-b1-vi-v', L.fmt(b.vi, 1) + ' m/s');
    L.setText('m4-b1-vf-v', L.fmt(b.vf, 1) + ' m/s'); L.setText('m4-b1-dt-v', L.fmt(b.dt, 2) + ' s');
    L.setText('k-m4-j', L.fmt(J, 1) + ' N·s'); L.setText('k-m4-fm', L.fmt(Fm, 0) + ' N'); L.setText('k-m4-fp', L.fmt(Fp, 0) + ' N');

    var fatTex = b.forma === 'ret' ? '1' : (b.forma === 'sen' ? '\\frac{\\pi}{2}' : '2');
    L.setEq('cv-m4-b1', hide
      ? 'J = \\int_0^{\\Delta t} F(t)\\,dt = m\\,|\\Delta v| = F_m\\,\\Delta t, \\qquad F_{\\text{pico}} = ' + fatTex + '\\,F_m'
      : 'J = ' + L.fmtTex(J, 1) + '\\;\\text{N}\\cdot\\text{s}, \\quad F_m = \\dfrac{J}{\\Delta t} = ' + L.fmtTex(Fm, 0) + '\\;\\text{N}, \\quad F_{\\text{pico}} = ' + fatTex + '\\,F_m = \\mathbf{' + L.fmtTex(Fp, 0) + '\\;\\text{N}}');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m4-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var v = b.vkmh / 3.6, J = b.m * v, fR = J / b.dtRig, fA = J / b.dtAir;
    var gR = fR / (b.m * 9.81), gA = fA / (b.m * 9.81);
    var fator = fR / fA;

    L.drawHeader(ctx, '2. Segurança Veicular: Sem Airbag vs. Com Airbag (Δt ampliado)', 'Mesma massa (' + b.m + ' kg) e mesmo impulso J = ' + L.fmt(J, 0) + ' N·s', T, w);

    // Gráfico comparativo F(t) à esquerda
    var tMax = Math.max(b.dtAir * 1.25, 0.14), N = 160, xs = [], vsR = [], vsA = [];
    for (var i = 0; i <= N; i++) {
      var ti = (i / N) * tMax; xs.push(ti);
      vsR.push(ti <= b.dtRig ? (2 * fR) * (1 - Math.abs(2 * ti / b.dtRig - 1)) : 0);
      vsA.push(ti <= b.dtAir ? (2 * fA) * (1 - Math.abs(2 * ti / b.dtAir - 1)) : 0);
    }
    var gp2 = L.drawPlot(ctx, 78, 66, 514, 212, {
      T: T, xMin: 0, xMax: tMax, min: 0, max: Math.max(2 * fR * 1.08, 2000),
      series: [
        { xs: xs, vals: vsR, color: T.danger, fill: L.rgba(T.danger, 0.20), width: 2.6 },
        { xs: xs, vals: vsA, color: T.ok, fill: L.rgba(T.ok, 0.24), width: 3.0 }
      ],
      title: 'Pulso de Força F(t) [N] — mesma área J!',
      rightNote: 'Pico: −' + L.fmt((1 - 1 / fator) * 100, 0) + '%',
      xLabel: 'Tempo de contato t (s)', xUnit: ' s', nx: 5, ny: 4
    });
    L.drawBadge(ctx, 336, 86, 'Vermelho: rígido (Δt = 0,02 s)', T.danger, T.card, 'center', '700 9.5px ui-monospace, monospace');
    L.drawBadge(ctx, 336, 108, 'Verde: airbag (Δt = ' + L.fmt(b.dtAir, 2) + ' s)', T.ok, T.card, 'center', '700 9.5px ui-monospace, monospace');

    // Animação sequencial fiel:
    //   0 → 0.5: SEM airbag (colisão rígida VIOLENTA) | 0.5 → 1.0: COM airbag (amortecida)
    // Dentro de cada fase (uSub: 0 → 1):
    //   0.00 → 0.36: aproximação livre (cursor ainda fora da curva!)
    //   0.36 → impEnd: COLISÃO real — no rígido, duração ~7× menor (MUITO mais rápido!)
    //   impEnd → 1.00: tremor/acomodação pós-choque
    var showAir = b.phase >= 0.5;
    var uSub = showAir ? (b.phase - 0.5) * 2 : b.phase * 2;
    var dtCur = showAir ? b.dtAir : b.dtRig;
    var fAvgCur = showAir ? fA : fR;
    var appEnd = 0.36;
    // Proporcional a dtRig/dtAir, com teto rígido bem curto p/ transmitir impacto súbito e perigoso
    var impLen = showAir ? 0.48 : Math.min(0.11, Math.max(0.055, 0.48 * (b.dtRig / Math.max(b.dtAir, 0.02))));
    var impEnd = appEnd + impLen;
    var inImpact = uSub >= appEnd && uSub <= impEnd;
    var afterImpact = uSub > impEnd;
    var uImp = inImpact ? (uSub - appEnd) / impLen : (afterImpact ? 1 : 0);

    // Rastro luminoso sutil na curva vermelha após o choque instantâneo (mostra o pico violento mesmo passando num piscar!)
    if (!showAir && (inImpact || (afterImpact && uSub < impEnd + 0.28))) {
      var uTrailEnd = inImpact ? uImp : 1;
      var fadeAlpha = inImpact ? 0.85 : Math.max(0, 0.85 * (1 - (uSub - impEnd) / 0.28));
      ctx.save();
      ctx.strokeStyle = L.rgba(T.danger, fadeAlpha);
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      for (var k = 0; k <= 24; k++) {
        var uk = (k / 24) * uTrailEnd;
        var tk = uk * dtCur;
        var fk = (2 * fAvgCur) * (1 - Math.abs(2 * uk - 1));
        if (k === 0) ctx.moveTo(gp2.txVal(tk), gp2.ty(fk));
        else ctx.lineTo(gp2.txVal(tk), gp2.ty(fk));
      }
      ctx.stroke();
      ctx.restore();
    }

    // Cursor na curva F(t) aparece SOMENTE durante o impacto!
    if (inImpact) {
      var tCur = uImp * dtCur;
      var fCur = (2 * fAvgCur) * (1 - Math.abs(2 * uImp - 1));
      L.drawCursor(ctx, gp2, gp2.txVal(tCur), fCur, gp2.y0, 66, showAir ? T.ok : T.danger, L.fmt(fCur / 1000, 1) + ' kN', T);
    }

    // Mini simulação visual do carrinho COLIDINDO DE VERDADE com a parede!
    L.drawPanel(ctx, 22, 314, 578, 70, '', T);
    var wallX = 556;
    L.drawHatch(ctx, wallX, 322, 22, 54, 'v', T);
    ctx.fillStyle = T.dark ? '#1E293B' : '#CBD5E1';
    ctx.fillRect(42, 368, wallX - 42, 8);

    // Posição da frente do carro = cartX + 26 → ambos colidem fisicamente na parede (wallX = 556)!
    var xStart = 220;
    var cartX, shakeY = 0;
    if (uSub < appEnd) {
      // Aproximação livre até a parede
      var uApp = uSub / appEnd;
      cartX = xStart + uApp * (wallX - 26 - xStart);
    } else if (inImpact) {
      // Durante impacto: para-choque encosta na parede (sem almofada externa!)
      var crush = showAir ? 2.5 * Math.sin(uImp * Math.PI) : 6 * Math.sin(uImp * Math.PI);
      cartX = wallX - 26 + crush;
      if (!showAir) shakeY = Math.sin(uImp * 38) * 2.5;
    } else {
      // Pós-choque: rígido sofre recuo + tremor violento; airbag apenas acomoda
      var dtAfter = uSub - impEnd;
      var shudder = (!showAir && dtAfter < 0.28) ? Math.sin(dtAfter * 85) * Math.exp(-dtAfter * 14) * 5.5 : 0;
      cartX = wallX - 28 - (showAir ? 0 : Math.min(4, dtAfter * 18)) + shudder;
      if (!showAir && dtAfter < 0.24) shakeY = Math.sin(dtAfter * 110) * Math.exp(-dtAfter * 15) * 2.4;
    }

    // Flash violento e linhas de choque no impacto rígido
    if (!showAir && (inImpact || (afterImpact && uSub < impEnd + 0.14))) {
      var flA = inImpact ? 0.72 : Math.max(0, 0.58 * (1 - (uSub - impEnd) / 0.14));
      ctx.fillStyle = L.rgba(T.danger, flA);
      ctx.beginPath(); ctx.arc(wallX - 2, 351, inImpact ? 19 : 14, 0, L.TAU); ctx.fill();
      ctx.strokeStyle = L.rgba(T.danger, Math.min(1, flA + 0.2));
      ctx.lineWidth = 2;
      for (var sl = -2; sl <= 2; sl++) {
        var sa = Math.PI + sl * 0.36;
        ctx.beginPath();
        ctx.moveTo(wallX - 4 + Math.cos(sa) * 14, 351 + Math.sin(sa) * 14);
        ctx.lineTo(wallX - 4 + Math.cos(sa) * 28, 351 + Math.sin(sa) * 28);
        ctx.stroke();
      }
    }

    var carY = 355 + shakeY;
    L.drawCar(ctx, cartX, carY, showAir ? T.ok : T.danger, showAir ? 'AIR' : 'RÍG', 1, T);

    // Airbag verde inflando DENTRO do carro, na cabine do motorista (janela dianteira)!
    if (showAir && (inImpact || afterImpact)) {
      var inflate = inImpact
        ? (uImp < 0.22 ? (uImp / 0.22) : (1 - 0.18 * ((uImp - 0.22) / 0.78)))
        : 0.72;
      var abX = cartX + 6.5, abY = carY - 9.8;
      var abRx = Math.max(1.5, 6.2 * inflate);
      var abRy = Math.max(1.2, 4.6 * inflate);
      ctx.save();
      ctx.fillStyle = L.rgba('#FFFFFF', 0.88);
      ctx.beginPath(); ctx.ellipse(abX, abY, abRx, abRy, 0, 0, L.TAU); ctx.fill();
      ctx.fillStyle = L.rgba(T.ok, inImpact ? 0.62 : 0.42);
      ctx.strokeStyle = T.ok;
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(abX, abY, abRx, abRy, 0, 0, L.TAU); ctx.fill(); ctx.stroke();
      // Chamada sutil identificando o airbag na cabine durante o acionamento
      if (inImpact) {
        ctx.strokeStyle = T.ok; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(abX, abY - abRy - 1); ctx.lineTo(abX - 10, carY - 24); ctx.stroke();
        L.drawBadge(ctx, abX - 14, carY - 26, 'Airbag ativo', T.ok, T.card, 'right', '700 8.5px ui-monospace, monospace');
      }
      ctx.restore();
    }
    var statusTxt = inImpact
      ? (showAir ? 'IMPACTO COM Airbag (Δt = ' + L.fmt(b.dtAir, 2) + ' s)' : '⚡ COLISÃO RÍGIDA! (Δt = 0,02 s — PICO!)')
      : (afterImpact && !showAir ? 'Pós-choque rígido — desaceleração severa!' : (showAir ? 'Fase 2: COM Airbag — aproximação' : 'Fase 1: SEM Airbag — aproximação'));
    L.drawBadge(ctx, 42, 338, statusTxt, showAir ? T.ok : T.danger, T.card, 'left');

    // Painel direito: Escala de desaceleração em múltiplos de g
    L.drawPanel(ctx, 616, 48, 324, 336, 'Comparativo de Força & Desaceleração (g)', T);
    var gMax = Math.max(gR * 1.15, 80);
    var barX = 646, barW = 264;
    function drawGB(y, title, valF, valG, color, dtTxt) {
      ctx.fillStyle = T.text; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(title + ' (' + dtTxt + ')', barX, y);
      ctx.fillStyle = T.gridMajor; ctx.beginPath(); ctx.roundRect(barX, y + 10, barW, 24, 5); ctx.fill();
      var wf = Math.min(barW, (valG / gMax) * barW);
      ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(barX, y + 10, Math.max(6, wf), 24, 5); ctx.fill();
      ctx.fillStyle = color; ctx.font = '800 11px ui-monospace, monospace';
      ctx.fillText('F_m = ' + L.fmt(valF / 1000, 1) + ' kN   •   ' + L.fmt(valG, 1) + ' g', barX, y + 50);
    }
    drawGB(102, 'Sem Airbag (Rígido)', fR, gR, T.danger, '0,02 s');
    drawGB(192, 'Com Airbag (Amortecido)', fA, gA, T.ok, L.fmt(b.dtAir, 2) + ' s');
    // Linha de referência 40 g
    var x40 = barX + Math.min(barW, (40 / gMax) * barW);
    ctx.strokeStyle = T.accent; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(x40, 108); ctx.lineTo(x40, 232); ctx.stroke(); ctx.setLineDash([]);
    L.drawBadge(ctx, Math.max(barX + 48, x40), 266, 'Limite típico lesão ~40 g', T.accent, null, 'center', '700 9.5px ui-monospace, monospace');

    // Badge de redução
    L.drawBadge(ctx, 778, 336, 'F_airbag = ' + L.fmt(fator, 1) + '× MENOR!', T.ok, L.rgba(T.ok, 0.14), 'center', '800 13px ui-monospace, monospace');

    L.wm(ctx, w, h);
    L.setText('m4-b2-v-v', b.vkmh + ' km/h'); L.setText('m4-b2-dt-v', L.fmt(b.dtAir, 2) + ' s');
    L.setText('k-m4-fr', L.fmt(fR / 1000, 1) + ' kN (' + L.fmt(gR, 0) + ' g)');
    L.setText('k-m4-fa', L.fmt(fA / 1000, 1) + ' kN (' + L.fmt(gA, 1) + ' g)');
    L.setText('k-m4-red', L.fmt(fator, 1) + '× menor!');

    L.setEq('cv-m4-b2',
      'F_m = \\dfrac{m\\,v}{\\Delta t} \\quad\\Longrightarrow\\quad F_{\\text{ríg}} = \\mathbf{' + L.fmtTex(fR / 1000, 1) + '\\;\\text{kN}} \\;(' + L.fmtTex(gR, 0) + '\\,g) \\quad \\text{vs.} \\quad F_{\\text{air}} = \\mathbf{' + L.fmtTex(fA / 1000, 1) + '\\;\\text{kN}} \\;(' + L.fmtTex(gA, 1) + '\\,g) \\;\\Rightarrow\\;' + L.fmtTex(fator, 1) + '\\times\\;\\text{menor}');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m4-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    var hide = L.emDesafioOculto('cv-m4-b3');
    var pI = b.m * b.vi, pF = b.m * b.vf;
    var jPar = Math.abs(pI), jReb = Math.abs(pF - pI), fReb = jReb / b.dt;
    var ratio = jReb / Math.max(0.01, jPar);

    L.drawHeader(ctx, '3. Efeito Vetorial do Rebote na Parede: J = p_f − p_i', 'Inverter o sentido quase dobra o impulso sobre a parede!', T, w);

    // Painel esquerdo: ida e volta SOBRE A MESMA RETA, sem pausa intermediária!
    L.drawPanel(ctx, 22, 48, 560, 336, 'Simulação Física: Ida (cobre) ↔ Volta (verde) na Mesma Reta', T);
    var wallX = 500, yLine = 216;
    L.drawHatch(ctx, wallX, 92, 36, 232, 'v', T);
    // Reta horizontal única de trajetória
    ctx.strokeStyle = L.rgba(T.axis, 0.35); ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(64, yLine); ctx.lineTo(wallX, yLine); ctx.stroke(); ctx.setLineDash([]);

    var p = b.phase; // 0→0.5 ida contínua; 0.5→1.0 volta contínua (sem pausa!)
    var rad = 18;
    var xLeft = 92, xWallHit = wallX - rad;
    var goingIn = p < 0.5;
    var xBall, squish = 1, distBack = Math.min(xWallHit - xLeft, Math.abs(b.vf) / Math.max(b.vi, 1) * (xWallHit - xLeft));
    if (goingIn) {
      xBall = xLeft + (p / 0.5) * (xWallHit - xLeft);
    } else if (b.vf < -0.1) {
      var uOut = (p - 0.5) / 0.5;
      xBall = xWallHit - uOut * distBack;
    } else {
      xBall = xWallHit;
    }
    if (Math.abs(p - 0.5) < 0.045) squish = 0.72; // achatamento instantâneo no contato

    // Vetor instantâneo sobre a mesma linha (acima = ida; abaixo = volta)
    if (goingIn) {
      L.drawArrow(ctx, xBall + rad + 4, yLine - 34, Math.min(wallX - 6, xBall + rad + 78), yLine - 34, T.primary, 3, 'p_i = +' + L.fmt(pI, 2), { offY: -13 });
    } else if (b.vf < -0.1) {
      L.drawArrow(ctx, xBall - rad - 4, yLine + 36, Math.max(58, xBall - rad - 74), yLine + 36, T.ok, 3, 'p_f = ' + L.fmtS(pF, 2), { offY: 14 });
    } else {
      L.drawBadge(ctx, xWallHit - 80, yLine + 38, 'Parada: p_f = 0', T.accent, T.card, 'center');
    }

    // Esfera única trocando de cor exatamente no impacto
    ctx.save();
    ctx.translate(xBall, yLine);
    ctx.scale(squish, 1 / Math.sqrt(squish));
    ctx.fillStyle = goingIn ? T.primary : T.ok;
    ctx.beginPath(); ctx.arc(0, 0, rad, 0, L.TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.34)';
    ctx.beginPath(); ctx.arc(-5, -5, 5, 0, L.TAU); ctx.fill();
    ctx.restore();

    // Legenda de cores clara na base do painel
    L.drawBadge(ctx, 180, 326, '● Ida (cobre): p_i = +' + L.fmt(pI, 2) + ' kg·m/s', T.primary, T.card, 'center', '700 9.5px ui-monospace, monospace');
    L.drawBadge(ctx, 410, 326, '● Volta (verde): p_f = ' + L.fmtS(pF, 2) + ' kg·m/s', T.ok, T.card, 'center', '700 9.5px ui-monospace, monospace');
    L.drawBadge(ctx, 295, 356, hide ? '|J_rebote| = ??? N·s' : 'Razão |J_rebote / J_parada| = ' + L.fmt(ratio, 2) + '×', T.danger, null, 'center');

    // Painel direito: Soma/Subtração vetorial Δp = p_f − p_i (ZERO sobreposição!)
    L.drawPanel(ctx, 598, 48, 342, 336, 'Subtração Vetorial: J = p_f − p_i', T);
    var pScale = Math.max(jReb, 1), pxMax = 248, rX = 890;
    ctx.font = '700 10.5px -apple-system, sans-serif'; ctx.textAlign = 'left'; ctx.fillStyle = T.textSec;
    ctx.fillText('1. Vetor final p_f', 620, 102);
    L.drawArrow(ctx, rX, 130, Math.max(624, rX - (Math.abs(pF) / pScale) * pxMax), 130, T.ok, 4, L.fmtS(pF, 2) + ' kg·m/s', { offY: -15 });

    ctx.fillStyle = T.textSec; ctx.fillText('2. Vetor oposto −p_i', 620, 166);
    L.drawArrow(ctx, rX, 194, Math.max(624, rX - (Math.abs(pI) / pScale) * pxMax), 194, T.primary, 4, '−' + L.fmt(pI, 2) + ' kg·m/s', { offY: -15 });

    ctx.fillStyle = T.textSec; ctx.fillText('3. Impulso resultante J = p_f − p_i', 620, 232);
    L.drawArrow(ctx, rX, 260, Math.max(624, rX - (jReb / pScale) * pxMax), 260, T.danger, 5, hide ? '??? N·s' : '−' + L.fmt(jReb, 2) + ' N·s', { offY: -16 });

    L.drawBadge(ctx, 769, 326, hide ? 'F_m = ??? N' : 'F_m (em Δt = 20 ms) = ' + L.fmt(fReb, 0) + ' N', T.danger, null, 'center');
    L.drawBadge(ctx, 769, 356, 'Parada simples: ' + L.fmt(jPar, 2) + ' N·s', T.textSec, null, 'center');

    L.wm(ctx, w, h);
    L.setText('m4-b3-m-v', L.fmt(b.m, 2) + ' kg'); L.setText('m4-b3-vi-v', b.vi + ' m/s'); L.setText('m4-b3-vf-v', b.vf + ' m/s');
    L.setText('k-m4-jpar', L.fmt(jPar, 2) + ' N·s'); L.setText('k-m4-jreb', L.fmt(jReb, 2) + ' N·s'); L.setText('k-m4-freb', L.fmt(fReb, 0) + ' N');

    L.setEq('cv-m4-b3', hide
      ? 'J = m(v_f - v_i) = ' + L.fmtTex(b.m, 2) + '\\,(' + b.vf + ' - ' + b.vi + '), \\qquad F_m = \\dfrac{|J|}{\\Delta t}'
      : 'J = ' + L.fmtTex(b.m, 2) + '\\,(' + b.vf + ' - ' + b.vi + ') = \\mathbf{-' + L.fmtTex(jReb, 2) + '\\;\\text{N}\\cdot\\text{s}} \\;(' + L.fmtTex(ratio, 2) + '\\times\\;\\text{parada}), \\qquad F_m = \\mathbf{' + L.fmtTex(fReb, 0) + '\\;\\text{N}}');
  }

  function drawActive() { if (active === 'pulso') drawB1(); else if (active === 'airbag') drawB2(); else drawB3(); }
  function loop(ts) {
    if (!lastTs) lastTs = ts; var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (st.b1.run && active === 'pulso') {
      st.b1.prog += dt * 0.45;
      if (st.b1.prog >= 1) { st.b1.prog = 1; st.b1.run = false; L.setText('m4-b1-play', '▶ Animar'); }
      drawB1();
    } else if (active === 'airbag') {
      st.b2.phase = (st.b2.phase + dt * 0.24) % 1;
      drawB2();
    } else if (active === 'parede') {
      st.b3.phase = (st.b3.phase + dt * 0.42) % 1;
      drawB3();
    }
    requestAnimationFrame(loop);
  }
  function bind(id, obj, k) {
    var e = document.getElementById(id); if (!e) return;
    var fn = function () { obj[k] = e.tagName === 'SELECT' ? e.value : parseFloat(e.value); drawActive(); };
    e.addEventListener('input', fn); e.addEventListener('change', fn);
  }

  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m4-b1-m', st.b1, 'm'); bind('m4-b1-vi', st.b1, 'vi'); bind('m4-b1-vf', st.b1, 'vf'); bind('m4-b1-dt', st.b1, 'dt'); bind('m4-b1-forma', st.b1, 'forma');
    bind('m4-b2-v', st.b2, 'vkmh'); bind('m4-b2-dt', st.b2, 'dtAir');
    bind('m4-b3-m', st.b3, 'm'); bind('m4-b3-vi', st.b3, 'vi'); bind('m4-b3-vf', st.b3, 'vf');
    var pl4 = document.getElementById('m4-b1-play');
    if (pl4) pl4.addEventListener('click', function () { if (st.b1.prog >= 1) st.b1.prog = 0; st.b1.run = !st.b1.run; pl4.textContent = st.b1.run ? '⏸ Pausar' : '▶ Animar'; });
    L.bindAnims(window.CDIN_ANIMS_M4);
    L.observeTheme(drawActive);
    drawActive();
    requestAnimationFrame(loop);
  });
})();
