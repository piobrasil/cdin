/* =========================================================================
   CDIN — M11 • Teorema do Impulso na Rotação (3 Bancadas Engenharia)
   • Torque variável τ(t) com volante acelerado em tempo real e área ∫τ dt
   • Frenagem industrial com pinça de freio animada, τ(t) e ω(t) até parar
   • Impacto excêntrico em barra com pino A e vetor reação R_A (= 0 em ⅔L!)
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;

  var st = {
    b1: { I: 4, w0: 2.5, a: 1, b: 2, t: 5, phase: 0 },
    b2: { M: 40, R: 0.5, w0: 30, M0: 1200, k: 200, tSim: 0, ang: 0, hold: 0, slowMo: 5 },
    b3: { m: 0.5, v: 15, d: 0.6, e: 0.7, Mbar: 3, Lbar: 0.9, tAnim: 0, run: false }
  };
  var active = 'tauvar', lastTs = 0;

  function drawB1() {
    var sc = L.setupCanvas('cv-m11-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    var hide = L.emDesafioOculto('cv-m11-b1');

    var N = 120, xs = [], tV = [], wV = [];
    for (var i = 0; i <= N; i++) {
      var ti = (i / N) * b.t;
      var tau = b.a * ti * ti + b.b;
      var J = (b.a * ti * ti * ti) / 3 + b.b * ti;
      xs.push(ti); tV.push(tau); wV.push(b.w0 + J / b.I);
    }
    var Jtot = (b.a * b.t * b.t * b.t) / 3 + b.b * b.t;
    var wf = b.w0 + Jtot / b.I;
    var tNow = b.phase * b.t;
    var tauNow = b.a * tNow * tNow + b.b;
    var JNow = (b.a * tNow * tNow * tNow) / 3 + b.b * tNow;
    var wNow = b.w0 + JNow / b.I;
    var thNow = b.w0 * tNow + ((b.a * Math.pow(tNow, 4)) / 12 + 0.5 * b.b * tNow * tNow) / b.I;

    L.drawHeader(ctx, '1. Torque Variável: J_τ = ∫τ(t)dt = I·ω_f − I·ω_i', 'SP1 • Volante acelerando com a integral acumulada de τ(t)', T, w);

    // Painel esquerdo: Volante animado
    L.drawPanel(ctx, 20, 48, 286, 336, 'Volante (I = ' + L.fmt(b.I, 1) + ' kg·m²)', T);
    L.drawWheel(ctx, 163, 198, 72, thNow * 0.4, T.primary, false, 'ω = ' + L.fmt(wNow, 2) + ' rad/s', T);
    L.drawCurvedArrow(ctx, 163, 198, 86, -0.7, 0.7, tauNow >= 0 ? T.accent : T.danger, tauNow < 0, 'τ=' + L.fmtS(tauNow, 1), 2.8);
    L.drawBadge(ctx, 163, 330, hide ? 'J_τ = ??? N·m·s' : ('J_τ = ' + L.fmtS(Jtot, 2) + ' N·m·s'), T.primary, null, 'center');
    L.drawBadge(ctx, 163, 358, hide ? 'ω_f = ??? rad/s' : ('ω_f = ' + L.fmtS(wf, 2) + ' rad/s'), T.accent, null, 'center');

    // Gráficos τ(t) e ω(t) empilhados à direita
    var gpT = L.drawPlot(ctx, 378, 66, 540, 128, {
      T: T, xs: xs, vals: tV, xMin: 0, xMax: b.t, color: T.primary, fill: L.rgba(T.primary, 0.18),
      title: 'τ(t) = ' + L.fmtS(b.a, 1) + 't² + (' + L.fmtS(b.b, 1) + ') [N·m] — Área = ΔL',
      rightNote: hide ? '' : '∫τ dt = ' + L.fmtS(Jtot, 1) + ' N·m·s',
      nx: 5, ny: 4, showXTicks: false
    });
    var gpW = L.drawPlot(ctx, 378, 232, 540, 128, {
      T: T, xs: xs, vals: wV, xMin: 0, xMax: b.t, color: T.accent,
      title: 'ω(t) = ω₀ + (1/I)∫τ(t)dt [rad/s]   (ω₀ = ' + L.fmt(b.w0, 1) + ' rad/s)',
      rightNote: hide ? '' : 'ω_f = ' + L.fmtS(wf, 2) + ' rad/s',
      xLabel: 'Tempo t (s)', xUnit: ' s', nx: 5, ny: 4
    });
    L.drawCursor(ctx, gpT, gpT.txVal(tNow), tauNow, gpT.y0, 66, T.primary, L.fmtS(tauNow, 1), T);
    L.drawCursor(ctx, gpW, gpW.txVal(tNow), wNow, gpW.y0, 232, T.accent, hide ? null : L.fmtS(wNow, 2), T);

    L.wm(ctx, w, h);
    L.setText('m11-b1-i-v', L.fmt(b.I, 1) + ' kg·m²'); L.setText('m11-b1-a-v', L.fmtS(b.a, 1));
    L.setText('m11-b1-b-v', L.fmtS(b.b, 1)); L.setText('m11-b1-t-v', L.fmt(b.t, 1) + ' s');
    L.setText('k-m11-j', L.fmtS(Jtot, 2) + ' N·m·s'); L.setText('k-m11-l0', L.fmt(b.I * b.w0, 2) + ' N·m·s'); L.setText('k-m11-wf', L.fmtS(wf, 2) + ' rad/s');

    L.setEq('cv-m11-b1', hide
      ? 'J_\\tau = \\int_0^t (a\\tau^2 + b)\\,d\\tau = \\dfrac{a t^3}{3} + b t, \\qquad \\omega_f = \\omega_0 + \\dfrac{J_\\tau}{I}'
      : 'J_\\tau = ' + L.fmtTex(Jtot, 2) + '\\;\\text{N}\\cdot\\text{m}\\cdot\\text{s}, \\qquad \\omega_f = ' + L.fmtTex(b.w0, 1) + ' + \\dfrac{' + L.fmtTex(Jtot, 2) + '}{' + L.fmtTex(b.I, 1) + '} = \\mathbf{' + L.fmtTex(wf, 2) + '\\;\\text{rad/s}}');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m11-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var hide = L.emDesafioOculto('cv-m11-b2');

    var I = 0.5 * b.M * b.R * b.R, L0 = I * b.w0;
    // −M₀·t + ½k·t² = −L₀  ⇒  ½k·t² − M₀·t + L₀ = 0
    var disc = b.M0 * b.M0 - 2 * b.k * L0;
    var tp = disc >= 0 ? (b.M0 - Math.sqrt(disc)) / b.k : L0 / b.M0;
    var stopsBeforeRev = disc >= 0;

    L.drawHeader(ctx, '2. Frenagem Controlada de Disco: M(t) = −' + b.M0 + ' + ' + b.k + '·t', 'Freio a disco eletromecânico • I = ½MR² = ' + L.fmt(I, 2) + ' kg·m²  •  L_0 = ' + L.fmt(L0, 1) + ' N·m·s', T, w);

    // Painel esquerdo: disco de freio assimétrico com câmera lenta honesta (5×) e motion blur real!
    var tMax = Math.max(tp * 1.35, 0.14);
    var tNow = Math.min(tp, b.tSim);
    var Jnow = -b.M0 * tNow + 0.5 * b.k * tNow * tNow;
    var wNow = Math.max(0, b.w0 + Jnow / I);
    var mNow = -b.M0 + b.k * tNow;
    var stopped = tNow >= tp - 1e-4 || wNow <= 0.01;
    // Potência instantânea dissipada P = |M(t)|·ω(t) — zera exatamente ao parar!
    var pMax = Math.max(1, b.M0 * b.w0);
    var heat = stopped ? 0 : Math.min(1, (Math.abs(mNow) * wNow) / pMax);

    L.drawPanel(ctx, 20, 48, 286, 336, 'Disco & Pinça de Freio (câm. lenta ' + b.slowMo + '×)', T);
    var cx = 163, cy = 194, Rpx = 76;

    // Desenho realista do rotor de freio assimétrico (período 360° — sem efeito estroboscópico de 4 raios!)
    ctx.save();
    ctx.translate(cx, cy);
    // Sombra base
    ctx.fillStyle = T.dark ? 'rgba(0,0,0,0.35)' : 'rgba(15,23,42,0.12)';
    ctx.beginPath(); ctx.arc(2, 4, Rpx, 0, L.TAU); ctx.fill();
    // Anel externo metálico do disco
    ctx.fillStyle = T.dark ? '#1E293B' : '#E2E8F0';
    ctx.strokeStyle = stopped ? T.ok : T.primary;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, Rpx, 0, L.TAU); ctx.fill(); ctx.stroke();

    // Motion blur radial proporcional à velocidade angular REAL ω(t)
    var blurRatio = Math.min(1, wNow / 45);
    if (blurRatio > 0.08) {
      var trailArc = Math.min(Math.PI * 1.45, 0.25 + (wNow / 140) * Math.PI * 1.2);
      ctx.save();
      ctx.rotate(b.ang);
      for (var stp = 1; stp <= 8; stp++) {
        var frac = stp / 8;
        ctx.strokeStyle = L.rgba(T.primary, 0.055 + 0.16 * blurRatio * (1 - frac));
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(0, 0, Rpx * 0.72, -trailArc * frac, -trailArc * (frac - 0.15));
        ctx.stroke();
      }
      ctx.restore();
    }

    // Elementos giratórios assimétricos (ranhuras + 1 marcador de referência bem destacado)
    ctx.save();
    ctx.rotate(b.ang);
    // Furos ventilados (mais sutis em alta rotação para reforçar sensação de giro)
    var holeAlpha = 0.22 + 0.65 * (1 - blurRatio * 0.75);
    for (var ih = 0; ih < 12; ih++) {
      var ha = (ih / 12) * L.TAU;
      ctx.fillStyle = L.rgba(T.dark ? '#0F172A' : '#64748B', holeAlpha * 0.55);
      ctx.beginPath();
      ctx.arc(Math.cos(ha) * Rpx * 0.80, Math.sin(ha) * Rpx * 0.80, 2.7, 0, L.TAU);
      ctx.fill();
    }
    // 3 ranhuras radiais assimétricas + 1 raio-guia cobre forte (período completo 360°!)
    ctx.strokeStyle = L.rgba(T.axis, 0.35 + 0.45 * (1 - blurRatio * 0.6));
    ctx.lineWidth = 2.2;
    [0.0, 2.25, 4.10].forEach(function (ga) {
      ctx.beginPath();
      ctx.moveTo(Math.cos(ga) * 26, Math.sin(ga) * 26);
      ctx.lineTo(Math.cos(ga) * (Rpx - 5), Math.sin(ga) * (Rpx - 5));
      ctx.stroke();
    });
    // Faixa marcadora única (permite contar voltas em baixa ω e acompanhar o borrão em alta ω)
    ctx.strokeStyle = stopped ? T.ok : T.primary;
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(26, 0); ctx.lineTo(Rpx - 8, 0);
    ctx.stroke();
    ctx.fillStyle = T.accent;
    ctx.beginPath(); ctx.arc(Rpx * 0.72, 0, 5.5, 0, L.TAU); ctx.fill();
    ctx.restore();

    // Cubo central fixo com leitura clara de ω e rpm
    ctx.fillStyle = T.card;
    ctx.strokeStyle = T.axis;
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, L.TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = stopped ? T.ok : T.text;
    ctx.font = '800 11px ui-monospace, monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(L.fmt(wNow, 0), 0, -5);
    ctx.fillStyle = T.textSec;
    ctx.font = '700 8px ui-monospace, monospace';
    ctx.fillText('rad/s', 0, 7);
    ctx.restore();

    // Seta curva indicando sentido real de giro (só enquanto gira)
    if (!stopped) {
      L.drawCurvedArrow(ctx, cx, cy, Rpx + 13, -2.5, -1.65, T.primary, false, 'ω', 2.4);
    }

    // Pinça de freio à direita com brilho térmico + faíscas proporcionais à potência dissipada |M|·ω
    ctx.fillStyle = T.dark ? '#334155' : '#475569';
    ctx.strokeStyle = heat > 0.15 ? T.danger : T.axis; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(cx + Rpx - 14, cy - 26, 30, 52, 6); ctx.fill(); ctx.stroke();
    if (heat > 0.08) {
      ctx.fillStyle = L.rgba(T.danger, heat * 0.58);
      ctx.beginPath(); ctx.arc(cx + Rpx - 4, cy, 10 + 16 * heat, 0, L.TAU); ctx.fill();
      // Faíscas saindo tangencialmente para baixo (sentido horário do disco!)
      var nSp = Math.round(2 + heat * 5);
      ctx.strokeStyle = L.rgba('#FBBF24', Math.min(1, 0.35 + heat * 0.65));
      ctx.lineWidth = 1.6;
      for (var sp = 0; sp < nSp; sp++) {
        var sx0 = cx + Rpx - 4 + ((sp * 7) % 9) - 4;
        var sy0 = cy + 20 + ((tNow * 140 + sp * 13) % 24);
        var slen = 4 + heat * 9;
        ctx.beginPath(); ctx.moveTo(sx0, sy0); ctx.lineTo(sx0 + 1.5, sy0 + slen); ctx.stroke();
      }
    }

    // Telemetria clara do instante atual (mostra t real / t_p + estado de parada!)
    L.drawBadge(ctx, cx, 302, 't = ' + L.fmt(tNow, 3) + ' s  /  ω = ' + L.fmt(wNow, 1) + ' rad/s (' + Math.round(wNow * 60 / L.TAU) + ' rpm)', stopped ? T.ok : T.primary, T.card, 'center', '700 8.8px ui-monospace, monospace');
    L.drawBadge(ctx, cx, 330, hide ? 't_p = ??? s' : (stopped ? '■ PARADO em t_p = ' + L.fmt(tp, 4) + ' s' : (stopsBeforeRev ? 'Parada prevista: t_p = ' + L.fmt(tp, 4) + ' s' : 'Torque inverte antes!')), stopped ? T.ok : (stopsBeforeRev ? T.blue : T.danger), null, 'center');
    L.drawBadge(ctx, cx, 358, 'M(t) = ' + L.fmtS(mNow, 0) + ' N·m  •  P = ' + L.fmt((Math.abs(mNow) * wNow) / 1000, 1) + ' kW', T.danger, null, 'center');

    // Gráficos M(t) e ω(t)
    var N = 120, xs = [], mV = [], wV = [];
    for (var i = 0; i <= N; i++) {
      var ti = (i / N) * tMax;
      xs.push(ti);
      mV.push(-b.M0 + b.k * ti);
      wV.push(Math.max(0, b.w0 + (-b.M0 * ti + 0.5 * b.k * ti * ti) / I));
    }
    var vLines = hide ? [] : [{ x: tp, color: T.danger, label: 't_p=' + L.fmt(tp, 3) + 's' }];
    var gpM = L.drawPlot(ctx, 378, 66, 540, 126, {
      T: T, xs: xs, vals: mV, xMin: 0, xMax: tMax, color: T.primary, fill: L.rgba(T.primary, 0.15),
      title: 'Torque de frenagem M(t) = −M₀ + k·t [N·m]',
      nx: 5, ny: 3, showXTicks: false, vLines: vLines
    });
    var gpW = L.drawPlot(ctx, 378, 232, 540, 128, {
      T: T, xs: xs, vals: wV, xMin: 0, xMax: tMax, min: 0, max: b.w0 * 1.15, color: T.danger, fill: L.rgba(T.danger, 0.16),
      title: hide ? 'Velocidade angular ω(t) [rad/s] — t_p = ??? s' : 'Velocidade angular ω(t) [rad/s] até parada em t_p = ' + L.fmt(tp, 4) + ' s',
      xLabel: 'Tempo t (s)', xUnit: ' s', nx: 5, ny: 4, vLines: vLines
    });
    L.drawCursor(ctx, gpM, gpM.txVal(tNow), mNow, gpM.y0, 66, T.primary, null, T);
    L.drawCursor(ctx, gpW, gpW.txVal(tNow), wNow, gpW.y0, 232, T.danger, hide ? null : L.fmt(wNow, 1), T);

    L.wm(ctx, w, h);
    L.setText('m11-b2-w0-v', b.w0 + ' rad/s (' + Math.round(b.w0 * 60 / L.TAU) + ' rpm)'); L.setText('m11-b2-m0-v', b.M0 + ' N·m');
    L.setText('k-m11-id', L.fmt(I, 2) + ' kg·m²'); L.setText('k-m11-ld', L.fmt(L0, 1) + ' N·m·s'); L.setText('k-m11-tp', L.fmt(tp, 4) + ' s');

    L.setEq('cv-m11-b2', hide
      ? '\\int_0^{t_p} (-M_0 + k t)\\,dt = -I\\omega_0 \\implies \\tfrac{1}{2}k t_p^2 - M_0 t_p + L_0 = 0'
      : '\\tfrac{1}{2}(200)t_p^2 - ' + b.M0 + '\\,t_p + ' + L.fmtTex(L0, 1) + ' = 0 \\quad\\Longrightarrow\\quad t_p = \\mathbf{' + L.fmtTex(tp, 4) + '\\;\\text{s}}');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m11-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    var hide = L.emDesafioOculto('cv-m11-b3');

    var IA = (b.Mbar * b.Lbar * b.Lbar) / 3;
    var om = (b.m * b.v * b.d * (1 + b.e)) / (IA + b.m * b.d * b.d);
    var vLinha = om * b.d - b.e * b.v;
    var dPerc = (2 / 3) * b.Lbar;
    // Impulso horizontal do projétil sobre a barra e reação no pino A!
    var Jproj = b.m * (b.v - vLinha);
    var vCmAfter = om * (b.Lbar / 2);
    var Rimp = b.Mbar * vCmAfter - Jproj; // positivo p/ direita, ZERO exatamente em d = 2/3 L!
    var atPerc = Math.abs(b.d - dPerc) < 0.02;

    L.drawHeader(ctx, '3. Impacto Excêntrico & Centro de Percussão (d_P = ⅔L)', 'SP2 • No centro de percussão (d = 0,60 m), o impulso no pino R_A se ANULA!', T, w);

    L.drawPanel(ctx, 20, 48, 520, 336, 'Barra Suspensa por Pino A (M = 3,0 kg, L = 0,90 m)', T);
    var px = 290, py = 86, Lpx = 248, dy = (b.d / b.Lbar) * Lpx;

    // Suporte hachurado
    L.drawHatch(ctx, px - 56, 68, 112, 12, 'top', T);

    // Animação física pêndulo pós-choque
    var tHit = 0.55, barAng = 0, projX = 86;
    if (b.tAnim <= tHit) {
      projX = 86 + (b.tAnim / tHit) * (px - 22 - 86);
    } else {
      var dt2 = b.tAnim - tHit;
      var omNat = Math.sqrt((b.Mbar * 9.81 * b.Lbar / 2) / IA);
      barAng = -Math.min(1.0, (om * 0.45 / omNat) * Math.sin(omNat * dt2));
      projX = Math.max(46, Math.min(px + 210, (px - 22) + vLinha * dt2 * 15));
    }

    // Linha do centro de percussão 2/3 L
    var yP = py + (2 / 3) * Lpx;
    ctx.strokeStyle = T.ok; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(px - 70, yP); ctx.lineTo(px + 66, yP); ctx.stroke(); ctx.setLineDash([]);
    L.drawBadge(ctx, px + 72, yP, '⅔L = ' + L.fmt(dPerc, 2) + ' m (R_A=0)', T.ok, T.card, 'left');

    // Barra girando
    ctx.save();
    ctx.translate(px, py); ctx.rotate(barAng);
    L.drawBlock(ctx, -14, 0, 28, Lpx, T.primary, '', T, { radius: 4 });
    // Marca do centro de percussão na barra
    ctx.strokeStyle = T.ok; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-14, (2 / 3) * Lpx); ctx.lineTo(14, (2 / 3) * Lpx); ctx.stroke();
    // Marca CM em L/2
    ctx.fillStyle = T.blue; ctx.beginPath(); ctx.arc(0, Lpx / 2, 4.5, 0, L.TAU); ctx.fill();
    ctx.restore();

    L.drawPin(ctx, px, py, 10, T, T.axis);

    // Vetor impulso de reação no pino R_A!
    if (!hide) {
      if (Math.abs(Rimp) > 0.08) {
        var rDir = Rimp >= 0 ? 1 : -1;
        var rLen = Math.min(72, 18 + Math.abs(Rimp) * 10);
        L.drawArrow(ctx, px, py, px + rDir * rLen, py, T.danger, 3.2, 'R_A=' + L.fmtS(Rimp, 2) + ' N·s', { at: 'tip', offY: -15 });
      } else {
        L.drawBadge(ctx, px + 60, py, 'R_A = 0 (PERCUSSÃO!)', T.ok, T.card, 'left');
      }
    }

    // Cota d
    L.drawDim(ctx, px - 52, py, px - 52, py + dy, 'd=' + L.fmt(b.d, 2) + 'm', T.accent, T);

    // Projétil
    ctx.fillStyle = T.accent; ctx.strokeStyle = T.card; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(projX, py + dy, 12, 0, L.TAU); ctx.fill(); ctx.stroke();
    if (b.tAnim <= tHit) L.drawArrow(ctx, projX + 16, py + dy, Math.min(px - 22, projX + 86), py + dy, T.accent, 3, 'v=' + b.v + ' m/s', { offY: -14, head: 8 });

    // Painel direito: Resultados SI
    L.drawPanel(ctx, 558, 48, 382, 336, 'Dinâmica do Impacto Excêntrico (SI)', T);
    var rows = [
      ['Inércia da barra I_A = ⅓ML²', L.fmt(IA, 3) + ' kg·m²', T.primary],
      ['Ponto de impacto d', L.fmt(b.d, 2) + ' m' + (atPerc ? ' (≈⅔L)' : ''), atPerc ? T.ok : T.accent],
      ['Coef. de restituição e', L.fmt(b.e, 2), T.accent],
      ['ω barra após choque', hide ? '??? rad/s' : L.fmt(om, 2) + ' rad/s', T.danger],
      ['v\' projétil após choque', hide ? '??? m/s' : L.fmtS(vLinha, 2) + ' m/s', T.text],
      ['Impulso no pino R_A', hide ? '??? N·s' : (atPerc ? '≈ 0,00 N·s!' : L.fmtS(Rimp, 2) + ' N·s'), atPerc ? T.ok : T.danger],
      ['Segurança (ω ≤ 5 rad/s)', hide ? 'Oculto' : (om <= 5 ? 'SEGURO!' : 'EXCEDE 5 rad/s!'), hide ? T.textSec : (om <= 5 ? T.ok : T.danger)]
    ];
    rows.forEach(function (r, idx) {
      var ry = 104 + idx * 34;
      ctx.fillStyle = T.textSec; ctx.font = '600 11.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(r[0], 578, ry);
      ctx.fillStyle = r[2]; ctx.font = '800 11.5px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(r[1], 920, ry);
    });
    L.drawBadge(ctx, 749, 354, atPerc ? 'Centro de percussão atingido: choque nulo no pino!' : 'Ajuste d = 0,60 m para anular R_A!', atPerc ? T.ok : T.blue, null, 'center');

    L.wm(ctx, w, h);
    L.setText('m11-b3-d-v', L.fmt(b.d, 2) + ' m'); L.setText('m11-b3-e-v', L.fmt(b.e, 2)); L.setText('m11-b3-v-v', b.v + ' m/s');
    L.setText('k-m11-om', L.fmt(om, 2) + ' rad/s'); L.setText('k-m11-vp', L.fmtS(vLinha, 2) + ' m/s'); L.setText('k-m11-dperc', L.fmt(dPerc, 2) + ' m');

    L.setEq('cv-m11-b3', hide
      ? '\\omega = \\dfrac{m v d (1+e)}{I_A + m d^2}, \\qquad d_P = \\dfrac{2}{3}L = ' + L.fmtTex(dPerc, 2) + '\\;\\text{m}'
      : '\\omega = \\mathbf{' + L.fmtTex(om, 2) + '\\;\\text{rad/s}}, \\quad v\' = \\mathbf{' + L.fmtTex(vLinha, 2) + '\\;\\text{m/s}}, \\quad R_A = ' + L.fmtTex(Rimp, 2) + '\\;\\text{N}\\cdot\\text{s}' + (atPerc ? '\\;(\\text{centro de percussão!})' : ''));
  }

  function drawActive() { if (active === 'tauvar') drawB1(); else if (active === 'frenagem') drawB2(); else drawB3(); }
  function loop(ts) {
    if (!lastTs) lastTs = ts; var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    if (active === 'tauvar') { st.b1.phase = (st.b1.phase + dt * 0.22) % 1; drawB1(); }
    else if (active === 'frenagem') {
      // Escala física honesta (câmera lenta fixa 5×) + integração incremental sem efeito estroboscópico!
      var b2 = st.b2;
      var I2 = 0.5 * b2.M * b2.R * b2.R, L02 = I2 * b2.w0;
      var disc2 = b2.M0 * b2.M0 - 2 * b2.k * L02;
      var tp2 = disc2 >= 0 ? (b2.M0 - Math.sqrt(disc2)) / b2.k : L02 / b2.M0;
      var dtPhys = dt / b2.slowMo;
      if (b2.tSim < tp2) {
        b2.tSim = Math.min(tp2, b2.tSim + dtPhys);
        var wInst = Math.max(0, b2.w0 + (-b2.M0 * b2.tSim + 0.5 * b2.k * b2.tSim * b2.tSim) / I2);
        // Evita efeito wagon-wheel acima de ~26°/frame enquanto o motion blur indica a alta velocidade real!
        var dAng = Math.min(0.45, wInst * dtPhys);
        b2.ang = (b2.ang + dAng) % L.TAU;
        b2.hold = 0;
      } else {
        // Pausa visível com disco realmente parado (ω = 0) antes de reiniciar o próximo teste
        b2.hold += dt;
        if (b2.hold >= 1.1) { b2.tSim = 0; b2.hold = 0; }
      }
      drawB2();
    }
    else if (st.b3.run && active === 'impacto') {
      st.b3.tAnim += dt * 0.9;
      if (st.b3.tAnim >= 2.6) { st.b3.run = false; L.setText('m11-b3-play', '▶ Disparar'); }
      drawB3();
    }
    requestAnimationFrame(loop);
  }
  function bind(id, obj, k) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); if (obj === st.b2) { st.b2.tSim = 0; st.b2.hold = 0; } if (obj === st.b3) { st.b3.tAnim = 0; st.b3.run = false; } drawActive(); }); }

  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m11-b1-i', st.b1, 'I'); bind('m11-b1-a', st.b1, 'a'); bind('m11-b1-b', st.b1, 'b'); bind('m11-b1-t', st.b1, 't');
    bind('m11-b2-w0', st.b2, 'w0'); bind('m11-b2-m0', st.b2, 'M0');
    bind('m11-b3-d', st.b3, 'd'); bind('m11-b3-e', st.b3, 'e'); bind('m11-b3-v', st.b3, 'v');
    var pl3 = document.getElementById('m11-b3-play');
    if (pl3) pl3.addEventListener('click', function () { st.b3.tAnim = 0; st.b3.run = true; pl3.textContent = '⏸ Em voo...'; });
    var rs3 = document.getElementById('m11-b3-reset');
    if (rs3) rs3.addEventListener('click', function () { st.b3.tAnim = 0; st.b3.run = false; if (pl3) pl3.textContent = '▶ Disparar'; drawB3(); });
    L.bindAnims(window.CDIN_ANIMS_M11);
    L.observeTheme(drawActive);
    drawActive();
    requestAnimationFrame(loop);
  });
})();
