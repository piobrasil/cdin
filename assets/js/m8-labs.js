/* =========================================================================
   CDIN — M8 • Teorema dos Eixos Paralelos / Steiner (3 Bancadas Engenharia)
   • Placa retangular oscilando no eixo excêntrico + parábola I(d) = I_G + Md²
   • Barra delgada como pêndulo físico (T real) + gráfico I_CM até I_ext = 4×
   • Superposição visual: Disco Cheio − Furo Excêntrico + deslocamento do CM
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;

  var st = {
    b1: { M: 8, a: 1.2, b: 0.4, d: 0.5, ph: 0 },
    b2: { M: 6, L: 1.6, d: 0.8, ph: 0 },
    b3: { R: 0.4, r: 0.12, d: 0.2 }
  };
  var active = 'placa', lastTs = 0;

  function drawB1() {
    var sc = L.setupCanvas('cv-m8-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    var hide = L.emDesafioOculto('cv-m8-b1');
    var Icm = (b.M * (b.a * b.a + b.b * b.b)) / 12, Md2 = b.M * b.d * b.d, I = Icm + Md2;

    L.drawHeader(ctx, '1. Placa Retangular Excêntrica — Teorema de Steiner', 'I_O = I_CM + M·d²  •  Eixo paralelo deslocado por d', T, w);

    // Painel esquerdo: placa girando em torno do pino excêntrico O
    L.drawPanel(ctx, 20, 48, 434, 336, 'Oscilação em Torno do Eixo O (d = ' + L.fmt(b.d, 2) + ' m)', T);
    var sPx = 152, pw = b.a * sPx, ph = b.b * sPx;
    var pivX = 258, pivY = 212;
    var osc = 0.18 * Math.sin(b.ph * (1.2 / Math.sqrt(I / Icm)));

    ctx.save();
    ctx.translate(pivX, pivY);
    ctx.rotate(osc);
    // Placa centrada em (-d, 0) relativo ao pivô O
    var gx = -b.d * sPx;
    ctx.fillStyle = L.rgba(T.primary, T.dark ? 0.22 : 0.14);
    ctx.strokeStyle = T.primary; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.roundRect(gx - pw / 2, -ph / 2, pw, ph, 4); ctx.fill(); ctx.stroke();
    // Eixos de simetria no CM
    ctx.strokeStyle = L.rgba(T.ok, 0.45); ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(gx - pw / 2, 0); ctx.lineTo(gx + pw / 2, 0); ctx.moveTo(gx, -ph / 2); ctx.lineTo(gx, ph / 2); ctx.stroke(); ctx.setLineDash([]);
    // Cota d entre G e O
    ctx.strokeStyle = T.accent; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(0, 0); ctx.stroke();
    // CM
    ctx.fillStyle = T.ok; ctx.beginPath(); ctx.arc(gx, 0, 6.5, 0, L.TAU); ctx.fill();
    ctx.fillStyle = T.ok; ctx.font = '800 10.5px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('CM', gx, -12);
    ctx.restore();

    L.drawPin(ctx, pivX, pivY, 9, T, T.danger);
    ctx.fillStyle = T.danger; ctx.font = '800 10.5px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('Eixo O', pivX, pivY + 24);
    L.drawBadge(ctx, 237, 354, hide ? 'I_O = ??? kg·m²' : ('Fator I_O / I_CM = ' + L.fmt(I / Icm, 2) + '×'), T.primary, null, 'center');

    // Painel direito: parábola I(d) = I_CM + M·d²
    var N = 80, dm = 1.0, xs = [], vs = [];
    for (var i = 0; i <= N; i++) { var dv = (i / N) * dm; xs.push(dv); vs.push(Icm + b.M * dv * dv); }
    var gp = L.drawPlot(ctx, 514, 78, 404, 246, {
      T: T, xs: xs, vals: vs, xMin: 0, xMax: dm, min: 0, max: vs[N] * 1.12,
      color: T.primary, fill: L.rgba(T.primary, 0.14),
      title: 'Parábola de Steiner: I(d) = I_CM + M·d² [kg·m²]',
      rightNote: hide ? '' : 'M·d² = ' + L.fmt(Md2, 2),
      xLabel: 'Distância d (m)', xUnit: ' m', nx: 5, ny: 5,
      hLines: [{ y: Icm, color: T.ok, label: 'I_CM = ' + L.fmt(Icm, 2), align: 'left' }]
    });
    if (!hide) {
      // Seta vertical destacando a parcela M·d²
      var px = gp.txVal(b.d), yCm = gp.ty(Icm), yTot = gp.ty(I);
      if (b.d > 0.05) {
        L.drawArrow(ctx, px, yCm, px, yTot, T.accent, 2.4, '+M·d²', { offX: 28, offY: 0, head: 7 });
      }
      L.drawCursor(ctx, gp, px, I, gp.y0, 78, T.danger, L.fmt(I, 2), T);
    }

    L.wm(ctx, w, h);
    L.setText('m8-b1-m-v', b.M + ' kg'); L.setText('m8-b1-a-v', L.fmt(b.a, 2) + ' m'); L.setText('m8-b1-d-v', L.fmt(b.d, 2) + ' m');
    L.setText('k-m8-icm', L.fmt(Icm, 3) + ' kg·m²'); L.setText('k-m8-itot', L.fmt(I, 3) + ' kg·m²'); L.setText('k-m8-fat', L.fmt(I / Icm, 2) + '×');

    L.setEq('cv-m8-b1', hide
      ? 'I_O = I_{\\text{CM}} + M d^2 = \\dfrac{M(a^2+b^2)}{12} + M d^2'
      : 'I_O = \\underbrace{' + L.fmtTex(Icm, 3) + '}_{I_{\\text{CM}}} + \\underbrace{' + b.M + '\\cdot(' + L.fmtTex(b.d, 2) + ')^2}_{' + L.fmtTex(Md2, 3) + '} = \\mathbf{' + L.fmtTex(I, 3) + '\\;\\text{kg}\\cdot\\text{m}^2} \\quad (' + L.fmtTex(I / Icm, 2) + '\\times I_{\\text{CM}})');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m8-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var hide = L.emDesafioOculto('cv-m8-b2');
    var Icm = (b.M * b.L * b.L) / 12, Md2 = b.M * b.d * b.d, I = Icm + Md2;
    var Tpend = b.d > 0.03 ? L.TAU * Math.sqrt(I / (b.M * 9.81 * b.d)) : Infinity;

    L.drawHeader(ctx, '2. Barra Delgada com Eixo Móvel (CM → Extremidade)', 'd = L/2 ⇒ I = ⅓ML² = 4× I_CM  •  Pêndulo físico com período mínimo em d = L/√12', T, w);

    // Painel esquerdo: barra oscilando como pêndulo físico real
    L.drawPanel(ctx, 20, 48, 434, 336, 'Pêndulo Físico (M = ' + b.M + ' kg, L = ' + L.fmt(b.L, 2) + ' m)', T);
    var pivX = 237, pivY = 126;
    var lenPx = 224, pxM = lenPx / b.L;
    var osc = b.d > 0.03 ? 0.28 * Math.sin(b.ph * (L.TAU / Math.max(0.8, Tpend))) : 0.28 * Math.sin(b.ph * 2.5);

    ctx.save();
    ctx.translate(pivX, pivY);
    ctx.rotate(osc);
    // Barra vertical centrada em y = +d (pivô O está acima do CM)
    var yG = b.d * pxM;
    L.drawBlock(ctx, -14, yG - lenPx / 2, 28, lenPx, T.primary, '', T, { radius: 5 });
    ctx.fillStyle = T.ok; ctx.beginPath(); ctx.arc(0, yG, 6, 0, L.TAU); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.font = '800 9.5px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('CM', 28, yG + 3);
    ctx.restore();
    L.drawPin(ctx, pivX, pivY, 9, T, T.danger);
    L.drawBadge(ctx, pivX, 354, isFinite(Tpend) ? ('Período T = ' + L.fmt(Tpend, 2) + ' s  •  I/I_CM = ' + L.fmt(I / Icm, 2) + '×') : 'd = 0 (eixo no CM)', T.blue, null, 'center');

    // Painel direito: parábola I(d) de 0 até L/2
    var N = 80, dMax = b.L / 2, xs = [], vs = [];
    for (var i = 0; i <= N; i++) { var dv = (i / N) * dMax; xs.push(dv); vs.push(Icm + b.M * dv * dv); }
    var gp = L.drawPlot(ctx, 514, 78, 404, 246, {
      T: T, xs: xs, vals: vs, xMin: 0, xMax: dMax, min: 0, max: (b.M * b.L * b.L / 3) * 1.1,
      color: T.primary, fill: L.rgba(T.primary, 0.14),
      title: 'I(d) do CM (d=0) até a extremidade (d=L/2)',
      rightNote: hide ? '' : '4× no extremo',
      xLabel: 'Afastamento d (m)', xUnit: ' m', nx: 4, ny: 4,
      hLines: [
        { y: Icm, color: T.ok, label: 'ML²/12', align: 'left' },
        { y: b.M * b.L * b.L / 3, color: T.danger, label: 'ML²/3 (4×)', align: 'left' }
      ]
    });
    if (!hide) L.drawCursor(ctx, gp, gp.txVal(Math.min(b.d, dMax)), I, gp.y0, 78, T.danger, L.fmt(I, 2), T);

    L.wm(ctx, w, h);
    L.setText('m8-b2-m-v', b.M + ' kg'); L.setText('m8-b2-l-v', L.fmt(b.L, 2) + ' m'); L.setText('m8-b2-d-v', L.fmt(b.d, 2) + ' m');
    L.setText('k-m8-b2cm', L.fmt(Icm, 3) + ' kg·m²'); L.setText('k-m8-b2tot', L.fmt(I, 3) + ' kg·m²'); L.setText('k-m8-b2f', L.fmt(I / Icm, 2) + '×');

    L.setEq('cv-m8-b2', hide
      ? 'I(d) = \\dfrac{M L^2}{12} + M d^2, \\qquad d = \\dfrac{L}{2} \\implies I = \\dfrac{M L^2}{3}'
      : 'I = \\underbrace{' + L.fmtTex(Icm, 3) + '}_{ML^2/12} + \\underbrace{' + L.fmtTex(Md2, 3) + '}_{Md^2} = \\mathbf{' + L.fmtTex(I, 3) + '\\;\\text{kg}\\cdot\\text{m}^2} \\quad (' + L.fmtTex(I / Icm, 2) + '\\times I_{\\text{CM}})');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m8-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    var hide = L.emDesafioOculto('cv-m8-b3');
    var sigma = 10, M1 = sigma * Math.PI * b.R * b.R, M2 = sigma * Math.PI * b.r * b.r;
    var I1 = 0.5 * M1 * b.R * b.R, Ifcm = 0.5 * M2 * b.r * b.r, Ifst = M2 * b.d * b.d;
    var I2 = Ifcm + Ifst, Iliq = I1 - I2;
    var xcm = (-M2 * b.d) / Math.max(0.01, M1 - M2);

    L.drawHeader(ctx, '3. Superposição: Disco com Furo Excêntrico (σ = 10 kg/m²)', 'I_O = I_disco − (I_furo,CM + m_f·d²)  •  Deslocamento do centro de massa!', T, w);

    // Painel esquerdo: Desenho técnico da chapa com furo e CM deslocado
    L.drawPanel(ctx, 20, 48, 490, 336, 'Seção Frontal & Centro de Massa Resultante (G)', T);
    var cx = 250, cy = 216, sPx = 290;
    // Eixos
    ctx.strokeStyle = T.gridMajor; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(cx - 160, cy); ctx.lineTo(cx + 180, cy); ctx.moveTo(cx, cy - 140); ctx.lineTo(cx, cy + 140); ctx.stroke();

    // Disco cheio
    ctx.fillStyle = L.rgba(T.primary, T.dark ? 0.24 : 0.16);
    ctx.strokeStyle = T.primary; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.arc(cx, cy, b.R * sPx, 0, L.TAU); ctx.fill(); ctx.stroke();

    // Furo excêntrico recortado
    var hx = cx + b.d * sPx;
    ctx.fillStyle = T.card;
    ctx.strokeStyle = T.danger; ctx.lineWidth = 2.4; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.arc(hx, cy, b.r * sPx, 0, L.TAU); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);

    // Centro geométrico O
    L.drawPin(ctx, cx, cy, 6, T, T.primary);
    ctx.fillStyle = T.primary; ctx.font = '800 10.5px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('O', cx, cy + 18);

    // Novo centro de massa G (deslocado para a esquerda!)
    var gx = cx + xcm * sPx;
    ctx.fillStyle = T.ok; ctx.beginPath(); ctx.arc(gx, cy, 6, 0, L.TAU); ctx.fill();
    ctx.fillStyle = T.ok; ctx.fillText('G', gx, cy - 12);

    // Cotas CAD
    L.drawDim(ctx, cx, cy + b.R * sPx + 18, hx, cy + b.R * sPx + 18, 'd = ' + L.fmt(b.d, 2) + ' m', T.danger, T);
    L.drawBadge(ctx, 265, 360, 'Novo CM deslocado: x_G = ' + L.fmtS(xcm, 3) + ' m', T.ok, null, 'center');

    // Painel direito: Tabela de superposição + barra comparativa
    L.drawPanel(ctx, 528, 48, 412, 336, 'Balanço de Superposição (eixo em O)', T);
    var rows = [
      ['Massa disco cheio (M₁)', L.fmt(M1, 3) + ' kg', T.primary],
      ['Massa removida (m_f)', '−' + L.fmt(M2, 3) + ' kg', T.danger],
      ['Disco cheio (I₁ = ½M₁R²)', L.fmt(I1, 4) + ' kg·m²', T.primary],
      ['Furo no CM (½m_f·r²)', L.fmt(Ifcm, 4) + ' kg·m²', T.textSec],
      ['Parcela Steiner (m_f·d²)', L.fmt(Ifst, 4) + ' kg·m²', T.accent],
      ['Total subtraído (I₂)', hide ? '???' : '−' + L.fmt(I2, 4) + ' kg·m²', T.danger],
      ['Inércia líquida (I₁ − I₂)', hide ? '??? kg·m²' : L.fmt(Iliq, 4) + ' kg·m²', T.ok]
    ];
    rows.forEach(function (r, idx) {
      var ry = 104 + idx * 30;
      ctx.fillStyle = T.textSec; ctx.font = '600 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(r[0], 548, ry);
      ctx.fillStyle = r[2]; ctx.font = '800 11.5px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(r[1], 920, ry);
    });

    // Barra visual I_liq vs I_2
    var bx = 548, bw = 372, frac = hide ? 0.5 : Math.max(0.05, Iliq / Math.max(I1, 1e-6));
    ctx.fillStyle = hide ? T.muted : T.ok; ctx.fillRect(bx, 326, bw * frac, 22);
    ctx.fillStyle = hide ? T.textSec : T.danger; ctx.fillRect(bx + bw * frac, 326, bw * (1 - frac), 22);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '800 10px ui-monospace, monospace'; ctx.textAlign = 'center';
    if (bw * frac > 80) ctx.fillText(hide ? 'I_líq' : 'Líquido ' + Math.round(frac * 100) + '%', bx + bw * frac / 2, 340);

    L.wm(ctx, w, h);
    L.setText('m8-b3-r-v', L.fmt(b.r, 2) + ' m'); L.setText('m8-b3-d-v', L.fmt(b.d, 2) + ' m');
    L.setText('k-m8-i1', L.fmt(I1, 3) + ' kg·m²'); L.setText('k-m8-i2', L.fmt(I2, 3) + ' kg·m²'); L.setText('k-m8-il', L.fmt(Iliq, 3) + ' kg·m²');

    L.setEq('cv-m8-b3', hide
      ? 'I_{\\text{líq}} = I_1 - \\left(\\tfrac{1}{2}m_f r^2 + m_f d^2\\right), \\qquad m = \\sigma\\pi R^2'
      : 'I_{\\text{líq}} = ' + L.fmtTex(I1, 4) + ' - (' + L.fmtTex(Ifcm, 4) + ' + ' + L.fmtTex(Ifst, 4) + ') = \\mathbf{' + L.fmtTex(Iliq, 4) + '\\;\\text{kg}\\cdot\\text{m}^2}');
  }

  function drawActive() { if (active === 'placa') drawB1(); else if (active === 'barra') drawB2(); else drawB3(); }
  function loop(ts) {
    if (!lastTs) lastTs = ts; var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (active === 'placa') { st.b1.ph += dt * 2.2; drawB1(); }
    else if (active === 'barra') { st.b2.ph += dt; drawB2(); }
    requestAnimationFrame(loop);
  }
  function bind(id, obj, k) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); drawActive(); }); }

  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m8-b1-m', st.b1, 'M'); bind('m8-b1-a', st.b1, 'a'); bind('m8-b1-d', st.b1, 'd');
    bind('m8-b2-m', st.b2, 'M'); bind('m8-b2-l', st.b2, 'L'); bind('m8-b2-d', st.b2, 'd');
    bind('m8-b3-r', st.b3, 'r'); bind('m8-b3-d', st.b3, 'd');
    L.bindAnims(window.CDIN_ANIMS_M8);
    L.observeTheme(drawActive);
    drawActive();
    requestAnimationFrame(loop);
  });
})();
