/* =========================================================================
   CDIN — M8 • Teorema dos Eixos Paralelos (Steiner) (3 Bancadas HiDPI)
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB; if (!L) return;
  var st = {
    b1: { M: 8, a: 1.2, b: 0.4, d: 0.5 },
    b2: { M: 6, L: 1.6, d: 0.8 },
    b3: { R: 0.4, r: 0.12, d: 0.2 }
  };
  var active = 'placa';

  function drawB1() {
    var sc = L.setupCanvas('cv-m8-b1', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    var Icm = (b.M * (b.a * b.a + b.b * b.b)) / 12, Md2 = b.M * b.d * b.d, I = Icm + Md2;
    L.drawHeader(ctx, '1. Placa Retangular Excêntrica (Aula #9)', 'I(d) = I_cm + M·d²', T, w);
    var cx = 230, cy = 212, sPx = 150, pw = b.a * sPx, ph = b.b * sPx;
    ctx.fillStyle = T.dark ? 'rgba(251,146,60,0.16)' : '#FFF7ED'; ctx.strokeStyle = T.primary; ctx.lineWidth = 2.6;
    ctx.fillRect(cx - pw / 2, cy - ph / 2, pw, ph); ctx.strokeRect(cx - pw / 2, cy - ph / 2, pw, ph);
    ctx.fillStyle = T.ok; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
    var ex = cx + b.d * sPx;
    ctx.strokeStyle = T.accent; ctx.lineWidth = 2.4; ctx.setLineDash([5, 3]); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, cy); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = T.danger; ctx.beginPath(); ctx.arc(ex, cy, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = T.danger; ctx.font = '800 11.5px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.fillText('Eixo (d=' + L.fmt(b.d, 2) + 'm)', ex, cy + 28);

    var N = 80, vs = [], dm = 1.0;
    for (var i = 0; i <= N; i++) { var dv = (i / N) * dm; vs.push(Icm + b.M * dv * dv); }
    var gp = L.drawPlot(ctx, 510, 68, 410, 260, { T: T, vals: vs, min: 0, max: vs[N] * 1.1, color: T.primary, title: 'Parábola I(d) = I_cm + M·d² [kg·m²]', xLabel: 'Deslocamento d (0 a 1,0 m)' });
    ctx.fillStyle = T.danger; ctx.beginPath(); ctx.arc(510 + (b.d / dm) * 410, gp.ty(I), 7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = T.ok; ctx.setLineDash([5, 3]); ctx.beginPath(); ctx.moveTo(510, gp.ty(Icm)); ctx.lineTo(920, gp.ty(Icm)); ctx.stroke(); ctx.setLineDash([]);
    L.wm(ctx, w, h);
    L.setText('m8-b1-m-v', b.M + ' kg'); L.setText('m8-b1-a-v', L.fmt(b.a, 2) + ' m'); L.setText('m8-b1-d-v', L.fmt(b.d, 2) + ' m');
    L.setText('k-m8-icm', L.fmt(Icm, 3) + ' kg·m²'); L.setText('k-m8-itot', L.fmt(I, 3) + ' kg·m²'); L.setText('k-m8-fat', L.fmt(I / Icm, 2) + '×');
  }

  function drawB2() {
    var sc = L.setupCanvas('cv-m8-b2', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var Icm = (b.M * b.L * b.L) / 12, I = Icm + b.M * b.d * b.d;
    L.drawHeader(ctx, '2. Barra Delgada com Eixo Móvel (CM → Extremidade)', 'd = L/2 ⇒ I = 4× I_cm = ⅓ML²', T, w);
    var cx = 480, cy = 140, len = 560, pxM = len / b.L;
    ctx.fillStyle = T.dark ? '#1E293B' : '#FFEDD5'; ctx.strokeStyle = T.primary; ctx.lineWidth = 3;
    ctx.fillRect(cx - len / 2, cy - 18, len, 36); ctx.strokeRect(cx - len / 2, cy - 18, len, 36);
    ctx.fillStyle = T.ok; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
    var ex = cx + b.d * pxM;
    ctx.strokeStyle = T.danger; ctx.lineWidth = 3.5; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(ex, 68); ctx.lineTo(ex, 214); ctx.stroke(); ctx.setLineDash([]);
    var h82 = L.emDesafioOculto('cv-m8-b2');
    ctx.fillStyle = T.text; ctx.font = '800 14px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(h82 ? 'I(cm) = ???   |   M·d² = ???   |   I = ??? kg·m²' : 'I(cm) = ' + L.fmt(Icm, 3) + ' kg·m²   |   M·d² = ' + L.fmt(b.M * b.d * b.d, 3) + ' kg·m²   |   I = ' + L.fmt(I, 3) + ' kg·m²', cx, 290);
    ctx.fillStyle = T.primary; ctx.font = '800 13px ui-monospace, monospace';
    ctx.fillText(h82 ? 'Fator de multiplicação sobre o CM: ???×' : 'Fator de multiplicação sobre o CM: ' + L.fmt(I / Icm, 2) + '×', cx, 326);
    L.wm(ctx, w, h);
    L.setText('m8-b2-m-v', b.M + ' kg'); L.setText('m8-b2-l-v', L.fmt(b.L, 2) + ' m'); L.setText('m8-b2-d-v', L.fmt(b.d, 2) + ' m');
    L.setText('k-m8-b2cm', L.fmt(Icm, 3) + ' kg·m²'); L.setText('k-m8-b2tot', L.fmt(I, 3) + ' kg·m²'); L.setText('k-m8-b2f', L.fmt(I / Icm, 2) + '×');
  }

  function drawB3() {
    var sc = L.setupCanvas('cv-m8-b3', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;
    var sigma = 10, M1 = sigma * Math.PI * b.R * b.R, M2 = sigma * Math.PI * b.r * b.r;
    var I1 = 0.5 * M1 * b.R * b.R, I2 = 0.5 * M2 * b.r * b.r + M2 * b.d * b.d, Iliq = I1 - I2;
    L.drawHeader(ctx, '3. Superposição: Disco com Furo Excêntrico (σ = 10 kg/m²)', 'I_total = I_disco − (I_furo + M_furo·d²)', T, w);
    var cx = 290, cy = 208, sPx = 300;
    ctx.fillStyle = T.dark ? 'rgba(251,146,60,0.2)' : '#FFEDD5'; ctx.strokeStyle = T.primary; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, b.R * sPx, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = T.bg; ctx.strokeStyle = T.danger; ctx.lineWidth = 2.6; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.arc(cx + b.d * sPx, cy, b.r * sPx, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = T.ok; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = T.dark ? '#1B2A47' : '#F8FAFC'; ctx.strokeStyle = T.border; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(520, 82, 390, 240, 12); ctx.fill(); ctx.stroke();
    var h8 = L.emDesafioOculto('cv-m8-b3');
    var rows = [
      ['Disco cheio (I₁)', L.fmt(I1, 4) + ' kg·m²', T.primary],
      ['Massa removida (m_f)', L.fmt(M2, 3) + ' kg', T.danger],
      ['I_furo no CM', L.fmt(0.5 * M2 * b.r * b.r, 4) + ' kg·m²', T.textSec],
      ['Parcela Steiner (m_f·d²)', L.fmt(M2 * b.d * b.d, 4) + ' kg·m²', T.accent],
      ['I_furo subtraído (I₂)', h8 ? '???' : '-' + L.fmt(I2, 4) + ' kg·m²', T.danger],
      ['I resultante (I₁ − I₂)', h8 ? '??? kg·m²' : L.fmt(Iliq, 4) + ' kg·m²', T.ok]
    ];
    ctx.font = '700 12.5px ui-monospace, monospace';
    rows.forEach(function (r, idx) {
      ctx.fillStyle = T.textSec; ctx.textAlign = 'left'; ctx.fillText(r[0], 542, 120 + idx * 32);
      ctx.fillStyle = r[2]; ctx.textAlign = 'right'; ctx.fillText(r[1], 888, 120 + idx * 32);
    });
    L.wm(ctx, w, h);
    L.setText('m8-b3-r-v', L.fmt(b.r, 2) + ' m'); L.setText('m8-b3-d-v', L.fmt(b.d, 2) + ' m');
    L.setText('k-m8-i1', L.fmt(I1, 3) + ' kg·m²'); L.setText('k-m8-i2', L.fmt(I2, 3) + ' kg·m²'); L.setText('k-m8-il', L.fmt(Iliq, 3) + ' kg·m²');
  }

  function drawActive() { if (active === 'placa') drawB1(); else if (active === 'barra') drawB2(); else drawB3(); }
  function bind(id, obj, k) { var e = document.getElementById(id); if (e) e.addEventListener('input', function () { obj[k] = parseFloat(e.value); drawActive(); }); }
  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });
    bind('m8-b1-m', st.b1, 'M'); bind('m8-b1-a', st.b1, 'a'); bind('m8-b1-d', st.b1, 'd');
    bind('m8-b2-m', st.b2, 'M'); bind('m8-b2-l', st.b2, 'L'); bind('m8-b2-d', st.b2, 'd');
    bind('m8-b3-r', st.b3, 'r'); bind('m8-b3-d', st.b3, 'd');
    ['1', '2', '3'].forEach(function (n) { var b = document.getElementById('m8-b' + n + '-png'); if (b) b.addEventListener('click', function () { L.exportPng('cv-m8-b' + n, 'cdin-m8-lab' + n + '.png'); }); });
    L.bindAnims(window.CDIN_ANIMS_M8); L.observeTheme(drawActive); drawActive();
  });
})();
