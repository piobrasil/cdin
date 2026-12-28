/* =========================================================================
   CDIN — M10 • Momento Angular & Conservação (3 Bancadas Engenharia)
   • Volante com massas móveis, anel fantasma r₀, vetores v_t e W_int = ΔK
   • Embreagem coaxial animada com engate, calor dissipado e gráfico ω(t)
   • Partícula em linha reta varrendo áreas iguais (d⊥ = r·sen φ = const.)
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;

  var st = {
    b1: { Ip: 4, m: 3, r0: 1.2, r: 0.4, w0: 2, th: 0, run: true },
    b2: { I1: 2, w1: 10, I2: 3, w2: 0, th1: 0, th2: 0, phase: 0 },
    b3: { m: 2, v: 5, d: 3, phase: 0 }
  };
  var active = 'volante', lastTs = 0;

  function drawB1() {
    var sc = L.setupCanvas('cv-m10-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    var hide = L.emDesafioOculto('cv-m10-b1');

    var I0 = b.Ip + 2 * b.m * b.r0 * b.r0;
    var If = b.Ip + 2 * b.m * b.r * b.r;
    var Lval = I0 * b.w0;
    var wf = Lval / If;
    var K0 = 0.5 * I0 * b.w0 * b.w0, Kf = 0.5 * If * wf * wf;
    var dK = Kf - K0;

    L.drawHeader(ctx, '1. Conservação do Momento Angular em Plataforma (Στ_ext = 0)', 'Sistema isolado • Volante com massas móveis  •  W_int = ΔK_rot', T, w);

    // Painel esquerdo: plataforma giratória + raio inicial fantasma r0 + vetores v
    L.drawPanel(ctx, 20, 48, 434, 336, 'Plataforma Giratória (r₀ = 1,20 m → r = ' + L.fmt(b.r, 2) + ' m)', T);
    var cx = 237, cy = 218, Rpl = 118;
    ctx.fillStyle = L.rgba(T.primary, T.dark ? 0.14 : 0.08);
    ctx.strokeStyle = T.primary; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(cx, cy, Rpl, 0, L.TAU); ctx.fill(); ctx.stroke();

    // Anel fantasma de r0
    var pr0 = (b.r0 / 1.4) * (Rpl - 12);
    var pr = (b.r / 1.4) * (Rpl - 12);
    ctx.strokeStyle = L.rgba(T.muted, 0.55); ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.arc(cx, cy, pr0, 0, L.TAU); ctx.stroke(); ctx.setLineDash([]);
    // Trajetória atual
    ctx.strokeStyle = L.rgba(T.accent, 0.5); ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.arc(cx, cy, pr, 0, L.TAU); ctx.stroke(); ctx.setLineDash([]);

    // Haste e massas
    var cs = Math.cos(b.th), sn = Math.sin(b.th);
    var x1 = cx + pr * cs, y1 = cy - pr * sn;
    var x2 = cx - pr * cs, y2 = cy + pr * sn;
    ctx.strokeStyle = T.axis; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    L.drawPin(ctx, cx, cy, 8, T, T.primary);

    // Vetores tangenciais v = ω·r
    var utx = -sn, uty = -cs;
    var vLen = Math.min(54, 14 + wf * b.r * 5.5);
    L.drawArrow(ctx, x1, y1, x1 + utx * vLen, y1 + uty * vLen, T.ok, 2.5, 'v', { at: 'tip', offX: utx * 10, offY: uty * 10, head: 7 });
    L.drawArrow(ctx, x2, y2, x2 - utx * vLen, y2 - uty * vLen, T.ok, 2.5, '', { head: 7 });

    [ [x1, y1], [x2, y2] ].forEach(function (pt) {
      ctx.fillStyle = T.accent; ctx.strokeStyle = T.card; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(pt[0], pt[1], 12, 0, L.TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0F172A'; ctx.font = '900 8.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(b.m + 'kg', pt[0], pt[1] + 3);
    });
    L.drawBadge(ctx, cx, 358, hide ? 'ω_f = ??? rad/s' : ('ω_f = ' + L.fmt(wf, 2) + ' rad/s (' + L.fmt(wf / b.w0, 2) + '× ω₀)'), T.accent, null, 'center');

    // Painel direito: Barras comparativas Antes → Depois
    L.drawPanel(ctx, 472, 48, 468, 336, 'Comparação Antes (cinza) → Depois (colorido)', T);
    function bar(y, lbl, v0, vf, u, cor, hideF) {
      var mx = Math.max(v0, vf, 0.1);
      var bx = 496, bw = 418;
      ctx.fillStyle = T.text; ctx.font = '800 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(lbl, bx, y - 6);
      ctx.fillStyle = cor; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(hideF ? (L.fmt(v0, 2) + ' → ??? ' + u) : (L.fmt(v0, 2) + ' → ' + L.fmt(vf, 2) + ' ' + u), bx + bw, y - 6);

      ctx.fillStyle = T.gridMajor; ctx.beginPath(); ctx.roundRect(bx, y, bw, 15, 4); ctx.fill();
      ctx.fillStyle = T.muted; ctx.beginPath(); ctx.roundRect(bx, y, bw * (v0 / mx), 15, 4); ctx.fill();
      ctx.fillStyle = T.gridMajor; ctx.beginPath(); ctx.roundRect(bx, y + 19, bw, 15, 4); ctx.fill();
      ctx.fillStyle = hideF ? T.muted : cor; ctx.beginPath(); ctx.roundRect(bx, y + 19, bw * (hideF ? 0.5 : vf / mx), 15, 4); ctx.fill();
    }
    bar(106, 'Momento de Inércia I', I0, If, 'kg·m²', T.primary, false);
    bar(174, 'Velocidade Angular ω', b.w0, wf, 'rad/s', T.accent, hide);
    bar(242, 'Energia Cinética K_rot', K0, Kf, 'J', dK >= 0 ? T.danger : T.blue, hide);
    bar(310, 'Momento Angular L = I·ω', Lval, Lval, 'kg·m²/s', T.ok, hide);

    L.drawBadge(ctx, 706, 364, hide ? 'ΔK = W_int = ??? J' : ('ΔK = W_interno = ' + (dK >= 0 ? '+' : '') + L.fmt(dK, 1) + ' J'), dK >= 0 ? T.danger : T.blue, null, 'center');

    L.wm(ctx, w, h);
    L.setText('m10-b1-r-v', L.fmt(b.r, 2) + ' m'); L.setText('m10-b1-m-v', b.m + ' kg'); L.setText('m10-b1-w0-v', L.fmt(b.w0, 1) + ' rad/s');
    L.setText('k-m10-l', L.fmt(Lval, 2) + ' kg·m²/s'); L.setText('k-m10-wf', L.fmt(wf, 2) + ' rad/s'); L.setText('k-m10-dk', (dK >= 0 ? '+' : '') + L.fmt(dK, 1) + ' J');

    L.setEq('cv-m10-b1', hide
      ? 'I_0\\omega_0 = I_f\\omega_f \\implies \\omega_f = \\omega_0\\dfrac{I_0}{I_f}, \\qquad W_{\\text{int}} = \\Delta K_{\\text{rot}}'
      : 'L = ' + L.fmtTex(I0, 2) + '\\cdot ' + L.fmtTex(b.w0, 1) + ' = \\mathbf{' + L.fmtTex(Lval, 2) + '\\;\\text{kg}\\cdot\\text{m}^2/\\text{s}} \\;\\Rightarrow\\; \\omega_f = \\mathbf{' + L.fmtTex(wf, 2) + '\\;\\text{rad/s}}, \\quad \\Delta K = ' + (dK >= 0 ? '+' : '') + L.fmtTex(dK, 1) + '\\;\\text{J}');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m10-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var hide = L.emDesafioOculto('cv-m10-b2');

    var wf = (b.I1 * b.w1 + b.I2 * b.w2) / (b.I1 + b.I2);
    var ki = 0.5 * b.I1 * b.w1 * b.w1 + 0.5 * b.I2 * b.w2 * b.w2;
    var kf = 0.5 * (b.I1 + b.I2) * wf * wf;
    var pct = ki > 0 ? Math.max(0, ((ki - kf) / ki) * 100) : 0;

    L.drawHeader(ctx, '2. Embreagem: Acoplamento Inelástico de Dois Discos Coaxiais', 'Atrito interno conserva L_total, mas dissipa fração I₂/(I₁+I₂) da energia cinética!', T, w);

    // Painel esquerdo: animação axial dos dois discos com CONTATO REAL no engate!
    L.drawPanel(ctx, 20, 48, 490, 336, 'Animação de Engate (Discos Coaxiais)', T);
    var p = b.phase; // 0→0.30 separados, 0.30→0.52 aproximando, 0.52→1.0 acoplados em contato real!
    var coupled = p >= 0.52;
    var r1w = 48, r2w = 52;
    var gap = p < 0.30 ? 96 : (p < 0.52 ? 96 * (1 - (p - 0.30) / 0.22) : 0);
    // Quando gap=0, as faces laterais/aros dos discos REALMENTE SE TOCAM (cx1 + r1w === cx2 - r2w)!
    var xMid = 265;
    var cx1 = xMid - r1w - gap / 2, cx2 = xMid + r2w + gap / 2, cy = 180;
    // Eixo comum horizontal
    ctx.strokeStyle = T.axis; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(64, cy); ctx.lineTo(466, cy); ctx.stroke();

    // Disco 1 e Disco 2 encostando perfeitamente em xMid quando coupled=true
    L.drawWheel(ctx, cx1, cy, r1w, b.th1, T.primary, false, 'D_1 (I_1=' + b.I1 + ')', T);
    L.drawWheel(ctx, cx2, cy, r2w, b.th2, T.accent, false, 'D_2 (I_2=' + b.I2 + ')', T);
    if (coupled) {
      L.drawBadge(ctx, 265, 102, hide ? 'ACOPLADO: ω_f = ???' : 'ACOPLADO: ω_f = ' + L.fmt(wf, 2) + ' rad/s', T.ok, T.card, 'center');
      // Interface de contato / atrito
      ctx.strokeStyle = T.danger; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(xMid, cy - r1w + 4); ctx.lineTo(xMid, cy + r1w - 4); ctx.stroke();
      if (p < 0.72) {
        var intensity = 1 - (p - 0.52) / 0.20;
        ctx.fillStyle = L.rgba(T.danger, 0.52 * intensity);
        ctx.beginPath(); ctx.arc(xMid, cy, 14 + 8 * intensity, 0, L.TAU); ctx.fill();
      }
    } else {
      L.drawArrow(ctx, cx1 + r1w + 4, cy - 36, cx2 - r2w - 4, cy - 36, T.ok, 2.4, 'engata', { offY: -12, head: 7 });
    }

    // Barra de energia dissipada na base do painel esquerdo
    var bx = 48, bw = 434;
    var fKeep = hide ? 0.5 : kf / Math.max(ki, 1);
    ctx.fillStyle = T.textSec; ctx.font = '700 10.5px ui-monospace, monospace'; ctx.textAlign = 'left';
    ctx.fillText('Kᵢ = ' + L.fmt(ki, 1) + ' J  →  K_f = ' + (hide ? '???' : L.fmt(kf, 1)) + ' J', bx, 294);
    ctx.fillStyle = hide ? T.muted : T.ok; ctx.fillRect(bx, 304, bw * fKeep, 26);
    ctx.fillStyle = hide ? T.textSec : T.danger; ctx.fillRect(bx + bw * fKeep, 304, bw * (1 - fKeep), 26);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '800 10px ui-monospace, monospace'; ctx.textAlign = 'center';
    if (!hide && bw * fKeep > 60) ctx.fillText('Útil ' + L.fmt(100 - pct, 0) + '%', bx + bw * fKeep / 2, 320);
    if (!hide && bw * (1 - fKeep) > 70) ctx.fillText('Calor ' + L.fmt(pct, 0) + '%', bx + bw * fKeep + bw * (1 - fKeep) / 2, 320);
    L.drawBadge(ctx, 265, 358, hide ? 'Perda térmica = ???%' : ('Dissipação no atrito: ' + L.fmt(pct, 1) + '% (= I₂/(I₁+I₂))'), T.danger, null, 'center');

    // Painel direito: gráfico ω(t) com BOLINHAS ANIMADAS sincronizadas com o engate à esquerda!
    var N = 80, xs = [], w1s = [], w2s = [];
    for (var i = 0; i <= N; i++) {
      var u = i / N; xs.push(u * 2.0);
      var kExp = u < 0.52 ? 0 : (1 - Math.exp(-(u - 0.52) * 11));
      w1s.push(b.w1 + (wf - b.w1) * kExp);
      w2s.push(b.w2 + (wf - b.w2) * kExp);
    }
    var hLines = hide ? [] : [{ y: wf, color: T.ok, label: 'ω_f = ' + L.fmt(wf, 2), align: 'right' }];
    var gpEm = L.drawPlot(ctx, 578, 78, 344, 246, {
      T: T, xMin: 0, xMax: 2.0, min: 0, max: Math.max(b.w1, 1) * 1.15,
      series: [
        { xs: xs, vals: w1s, color: T.primary, width: 2.8 },
        { xs: xs, vals: w2s, color: T.accent, width: 2.8 }
      ],
      title: 'Convergência ω_1(t) e ω_2(t) → ω_f [rad/s]',
      xLabel: 'Tempo (s)', xUnit: ' s', nx: 4, ny: 4,
      hLines: hLines,
      vLines: [{ x: 1.04, color: T.danger, label: 'engate' }]
    });
    // Cursores sincronizados (cobre = disco 1; âmbar = disco 2)
    var kNow = p < 0.52 ? 0 : (1 - Math.exp(-(p - 0.52) * 11));
    var w1Now = b.w1 + (wf - b.w1) * kNow;
    var w2Now = b.w2 + (wf - b.w2) * kNow;
    var tSync = p * 2.0;
    L.drawCursor(ctx, gpEm, gpEm.txVal(tSync), w1Now, gpEm.y0, 78, T.primary, hide ? null : L.fmt(w1Now, 1), T);
    L.drawCursor(ctx, gpEm, gpEm.txVal(tSync), w2Now, gpEm.y0, 78, T.accent, hide ? null : L.fmt(w2Now, 1), T);

    L.wm(ctx, w, h);
    L.setText('m10-b2-i1-v', b.I1 + ' kg·m²'); L.setText('m10-b2-w1-v', b.w1 + ' rad/s'); L.setText('m10-b2-i2-v', b.I2 + ' kg·m²');
    L.setText('k-m10-wf2', L.fmt(wf, 2) + ' rad/s'); L.setText('k-m10-dk2', '−' + L.fmt(ki - kf, 1) + ' J'); L.setText('k-m10-p2', L.fmt(pct, 1) + '%');

    L.setEq('cv-m10-b2', hide
      ? '\\omega_f = \\dfrac{I_1\\omega_1 + I_2\\omega_2}{I_1 + I_2}, \\qquad \\dfrac{|\\Delta K|}{K_i} = \\dfrac{I_2}{I_1 + I_2}'
      : '\\omega_f = \\dfrac{' + b.I1 + '\\cdot ' + b.w1 + '}{' + (b.I1 + b.I2) + '} = \\mathbf{' + L.fmtTex(wf, 2) + '\\;\\text{rad/s}}, \\qquad \\Delta K = -' + L.fmtTex(ki - kf, 1) + '\\;\\text{J}\\;(-' + L.fmtTex(pct, 1) + '\\%)');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m10-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    var hide = L.emDesafioOculto('cv-m10-b3');
    var pLin = b.m * b.v, Lo = pLin * b.d;

    L.drawHeader(ctx, '3. Partícula em Linha Reta: L_O = |r × p| = m · v · d⊥', 'Mesmo em MRU, L_O é constante e o raio vetor varre áreas iguais em tempos iguais!', T, w);

    L.drawPanel(ctx, 20, 48, 624, 336, 'Trajetória Retilínea & Triângulos de Área Igual', T);
    var ox = 250, oy = 310, ly = oy - b.d * 34;

    // 2 triângulos sombreados de mesma base (Δx) e mesma altura (d⊥) -> MESMA ÁREA!
    var baseX = 110;
    [ [120, T.blue], [420, T.ok] ].forEach(function (tr) {
      ctx.fillStyle = L.rgba(tr[1], 0.14);
      ctx.strokeStyle = L.rgba(tr[1], 0.5); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(tr[0], ly); ctx.lineTo(tr[0] + baseX, ly); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = tr[1]; ctx.font = '800 9.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('A = ½·Δx·d⊥', (ox + tr[0] + tr[0] + baseX) / 3, (oy + 2 * ly) / 3 + 4);
    });

    // Reta da trajetória
    ctx.strokeStyle = T.axis; ctx.lineWidth = 1.8; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(46, ly); ctx.lineTo(618, ly); ctx.stroke(); ctx.setLineDash([]);

    // Braço perpendicular d⊥ com símbolo de ângulo reto
    ctx.strokeStyle = T.ok; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox, ly); ctx.stroke();
    ctx.strokeRect(ox, ly, 10, 10);
    L.drawBadge(ctx, ox - 12, (oy + ly) / 2, 'd⊥ = ' + L.fmt(b.d, 1) + ' m', T.ok, T.card, 'right');

    // Partícula animada + vetor r(t)
    var px = 78 + b.phase * 510;
    L.drawArrow(ctx, ox, oy, px, ly, T.accent, 2.2, 'r(t)', { offY: 14, head: 7 });
    ctx.fillStyle = T.primary; ctx.strokeStyle = T.card; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(px, ly, 11, 0, L.TAU); ctx.fill(); ctx.stroke();
    L.drawArrow(ctx, px + 14, ly, Math.min(620, px + 14 + Math.min(90, 26 + b.v * 6)), ly, T.primary, 3, 'v=' + b.v + ' m/s', { offY: -15, at: 'tip', head: 8 });
    L.drawPin(ctx, ox, oy, 9, T, T.axis);
    ctx.fillStyle = T.text; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('Pivô O', ox, oy + 24);

    // Painel direito: Resultados e invariância
    L.drawPanel(ctx, 662, 48, 278, 336, 'Grandezas Angulares (eixo O)', T);
    var rows = [
      ['Massa m', b.m + ' kg', T.text],
      ['Velocidade v', b.v + ' m/s', T.primary],
      ['Momento linear p = mv', L.fmt(pLin, 1) + ' kg·m/s', T.primary],
      ['Braço d⊥ = r·sen φ', L.fmt(b.d, 1) + ' m', T.ok],
      ['Taxa área dA/dt = L/(2m)', hide ? '???' : L.fmt(Lo / (2 * b.m), 2) + ' m²/s', T.blue]
    ];
    rows.forEach(function (r, idx) {
      var ry = 108 + idx * 34;
      ctx.fillStyle = T.textSec; ctx.font = '600 11px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(r[0], 680, ry);
      ctx.fillStyle = r[2]; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(r[1], 922, ry);
    });
    L.drawBadge(ctx, 801, 314, hide ? 'L_O = ??? kg·m²/s' : ('L_O = ' + L.fmt(Lo, 1) + ' kg·m²/s'), T.primary, L.rgba(T.primary, 0.14), 'center', '800 13px ui-monospace, monospace');
    L.drawBadge(ctx, 801, 350, 'Constante em toda a reta!', T.ok, null, 'center');

    L.wm(ctx, w, h);
    L.setText('m10-b3-m-v', b.m + ' kg'); L.setText('m10-b3-v-v', b.v + ' m/s'); L.setText('m10-b3-d-v', L.fmt(b.d, 1) + ' m');
    L.setText('k-m10-lo', L.fmt(Lo, 1) + ' kg·m²/s'); L.setText('k-m10-p3', L.fmt(pLin, 1) + ' kg·m/s'); L.setText('k-m10-d3', L.fmt(b.d, 1) + ' m');

    L.setEq('cv-m10-b3', hide
      ? 'L_O = |\\vec{r} \\times m\\vec{v}| = m\\,v\\,d_\\perp'
      : 'L_O = ' + b.m + ' \\cdot ' + b.v + ' \\cdot ' + L.fmtTex(b.d, 1) + ' = \\mathbf{' + L.fmtTex(Lo, 1) + '\\;\\text{kg}\\cdot\\text{m}^2/\\text{s}} \\qquad \\left(\\dfrac{dA}{dt} = \\dfrac{L_O}{2m} = ' + L.fmtTex(Lo / (2 * b.m), 2) + '\\;\\text{m}^2/\\text{s}\\right)');
  }

  function drawActive() { if (active === 'volante') drawB1(); else if (active === 'embr') drawB2(); else drawB3(); }
  function loop(ts) {
    if (!lastTs) lastTs = ts; var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (active === 'volante' && st.b1.run) {
      var I0 = st.b1.Ip + 2 * st.b1.m * st.b1.r0 * st.b1.r0;
      var If = st.b1.Ip + 2 * st.b1.m * st.b1.r * st.b1.r;
      st.b1.th = (st.b1.th + Math.min(10, (I0 * st.b1.w0 / If) * 0.48) * dt) % L.TAU;
      drawB1();
    } else if (active === 'embr') {
      st.b2.phase = (st.b2.phase + dt * 0.22) % 1;
      var wf = (st.b2.I1 * st.b2.w1 + st.b2.I2 * st.b2.w2) / (st.b2.I1 + st.b2.I2);
      if (st.b2.phase < 0.55) {
        st.b2.th1 += st.b2.w1 * 0.35 * dt;
        st.b2.th2 += st.b2.w2 * 0.35 * dt;
      } else {
        st.b2.th1 += wf * 0.35 * dt;
        st.b2.th2 += wf * 0.35 * dt;
      }
      drawB2();
    } else if (active === 'partl') {
      st.b3.phase = (st.b3.phase + dt * 0.24) % 1;
      drawB3();
    }
    requestAnimationFrame(loop);
  }
  function bind(id, obj, k) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); drawActive(); }); }

  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m10-b1-r', st.b1, 'r'); bind('m10-b1-m', st.b1, 'm'); bind('m10-b1-w0', st.b1, 'w0');
    bind('m10-b2-i1', st.b2, 'I1'); bind('m10-b2-w1', st.b2, 'w1'); bind('m10-b2-i2', st.b2, 'I2');
    bind('m10-b3-m', st.b3, 'm'); bind('m10-b3-v', st.b3, 'v'); bind('m10-b3-d', st.b3, 'd');
    var pl = document.getElementById('m10-b1-play'); if (pl) pl.addEventListener('click', function () { st.b1.run = !st.b1.run; pl.textContent = st.b1.run ? '⏸ Pausar' : '▶ Girar'; });
    L.bindAnims(window.CDIN_ANIMS_M10);
    L.observeTheme(drawActive);
    drawActive();
    requestAnimationFrame(loop);
  });
})();
