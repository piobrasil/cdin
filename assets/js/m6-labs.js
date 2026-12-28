/* =========================================================================
   CDIN — M6 • Rotação de Corpos Rígidos & Transmissões (4 Bancadas HiDPI)
   Engrenamento geométrico exato (módulo comum, contato no círculo primitivo,
   fase sincronizada dente↔vão), vista frontal + corte axial e Atlas de
   Caixas de Redução (Simples → Médio → Complexo).
   ========================================================================= */
(function () {
  'use strict';
  var L = window.CDIN_LAB;
  if (!L) return;

  var TAU = Math.PI * 2;
  var active = 'correia';
  var lastTs = 0;

  var st = {
    b1: { r1: 0.10, r2: 0.25, w1: 12, cruzada: false, t1: 0, t2: 0, belt: 0, run: true },
    b2: { n1: 20, n2: 60, w1: 12, t1: 0, prim: true, run: true },
    b3: { i1: 3, i2: 4, nIn: 1800, t1: 0, prim: true, vista: 'corte', run: true },
    b4: {
      model: 'simples',
      plMode: 'anel', // 'anel' | 'portador' | 'sol'
      p1: 14, p2: 42, p3: 20,
      nIn: 1800, eta: 96,
      t: 0, run: true
    }
  };

  /* -----------------------------------------------------------------------
     HELPERS GEOMÉTRICOS DE ENGRENAGENS EXATAS (EXTERNA E INTERNA)
     ----------------------------------------------------------------------- */
  function rgbaHex(hex, a) {
    if (!hex || hex.charAt(0) !== '#' || hex.length < 7) return hex;
    var r = parseInt(hex.slice(1, 3), 16);
    var g = parseInt(hex.slice(3, 5), 16);
    var b = parseInt(hex.slice(5, 7), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }

  function meshAngle(z1, th1, phi, z2) {
    return (phi + Math.PI) - Math.PI / z2 - (z1 / z2) * (th1 - phi);
  }

  function drawGear(ctx, cx, cy, z, mod, angle, opts) {
    var o = opts || {};
    var T = o.T || L.tema();
    var color = o.color || T.primary;
    var rp = mod * z / 2;
    var ra = rp + 0.82 * mod;
    var rf = Math.max(4, rp - 1.02 * mod);
    var step = TAU / z;
    var halfRoot = step * 0.305;
    var halfPitch = step * 0.235;
    var halfTip = step * 0.145;

    ctx.save();
    if (o.alpha != null) ctx.globalAlpha = o.alpha;
    ctx.translate(cx, cy);
    if (o.shadow) {
      ctx.shadowColor = T.dark ? 'rgba(0,0,0,0.52)' : 'rgba(15,23,42,0.18)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 3;
    }

    ctx.save();
    ctx.rotate(angle);

    // Contorno dos dentes (perfil trapezoidal involutivo)
    ctx.beginPath();
    for (var i = 0; i < z; i++) {
      var c = i * step;
      var p0 = c - halfRoot;
      var p1 = c - halfPitch;
      var p2 = c - halfTip;
      var p3 = c + halfTip;
      var p4 = c + halfPitch;
      var p5 = c + halfRoot;
      if (i === 0) ctx.moveTo(rf * Math.cos(p0), rf * Math.sin(p0));
      else ctx.lineTo(rf * Math.cos(p0), rf * Math.sin(p0));
      ctx.lineTo(rp * Math.cos(p1), rp * Math.sin(p1));
      ctx.lineTo(ra * Math.cos(p2), ra * Math.sin(p2));
      ctx.lineTo(ra * Math.cos(p3), ra * Math.sin(p3));
      ctx.lineTo(rp * Math.cos(p4), rp * Math.sin(p4));
      ctx.lineTo(rf * Math.cos(p5), rf * Math.sin(p5));
    }
    ctx.closePath();

    ctx.fillStyle = o.fill || (T.dark ? rgbaHex(color, 0.22) : rgbaHex(color, 0.13));
    if (o.opaque) {
      ctx.fillStyle = T.dark ? '#1E293B' : '#FFFFFF';
      ctx.fill();
      ctx.fillStyle = o.fill || (T.dark ? rgbaHex(color, 0.26) : rgbaHex(color, 0.16));
    }
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.strokeStyle = color;
    ctx.lineWidth = o.lineWidth || Math.max(1.3, Math.min(2.4, mod * 0.42));
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Anel interno / alma da engrenagem
    var rWeb = Math.max(0, rf - Math.max(3, mod * 1.1));
    var rHub = Math.max(6, Math.min(rf * 0.34, 15));
    if (rWeb > rHub + 7 && !o.simpleWeb) {
      ctx.beginPath();
      ctx.arc(0, 0, rWeb, 0, TAU);
      ctx.fillStyle = T.dark ? 'rgba(15,23,42,0.45)' : 'rgba(255,255,255,0.68)';
      ctx.fill();
      ctx.strokeStyle = rgbaHex(color, 0.45);
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Raios estruturais
      var nSpokes = o.spokes || (rp > 58 ? 6 : rp > 34 ? 4 : 3);
      ctx.strokeStyle = rgbaHex(color, 0.40);
      ctx.lineWidth = Math.max(2, Math.min(5, rp * 0.08));
      for (var s = 0; s < nSpokes; s++) {
        var sa = (s * TAU) / nSpokes;
        ctx.beginPath();
        ctx.moveTo(rHub * Math.cos(sa), rHub * Math.sin(sa));
        ctx.lineTo(rWeb * Math.cos(sa), rWeb * Math.sin(sa));
        ctx.stroke();
      }
    }

    // Marca de fase (dente #0) para visualização inequívoca de rotação
    var rMark = Math.max(rHub + 2, rf * 0.72);
    if (rf > 11) {
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1.8, Math.min(2.8, mod * 0.6));
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(rMark, 0);
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(rMark, 0, Math.max(2.4, Math.min(4.2, mod * 0.85)), 0, TAU);
      ctx.fill();
    }

    // Cubo central e eixo
    if (o.drawHub !== false) {
      ctx.fillStyle = T.dark ? '#0F172A' : '#FFFFFF';
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, 0, rHub * 0.68, 0, TAU);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = o.locked ? '#64748B' : T.axis;
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(3, Math.min(5.2, rHub * 0.34)), 0, TAU);
      ctx.fill();
    }

    ctx.restore();

    // Círculo primitivo (tracejado)
    if (o.showPitch) {
      ctx.save();
      ctx.strokeStyle = rgbaHex(color, 0.72);
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(0, 0, rp, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
    return { rp: rp, ra: ra, rf: rf };
  }

  function drawInternalRing(ctx, cx, cy, z, mod, angle, opts) {
    var o = opts || {};
    var T = o.T || L.tema();
    var color = o.color || T.danger;
    var rp = mod * z / 2;
    var raIn = rp - 0.82 * mod;  // ponta interna dos dentes
    var rfOut = rp + 1.04 * mod; // raiz externa dos dentes
    var rOuter = rfOut + Math.max(10, 2.4 * mod);
    var step = TAU / z;
    var halfRoot = step * 0.305;
    var halfPitch = step * 0.235;
    var halfTip = step * 0.145;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    // Anel maciço com furo dentado interno (even-odd)
    ctx.beginPath();
    ctx.arc(0, 0, rOuter, 0, TAU);
    for (var i = z - 1; i >= 0; i--) {
      var c = i * step;
      var p5 = c + halfRoot;
      var p4 = c + halfPitch;
      var p3 = c + halfTip;
      var p2 = c - halfTip;
      var p1 = c - halfPitch;
      var p0 = c - halfRoot;
      if (i === z - 1) ctx.moveTo(rfOut * Math.cos(p5), rfOut * Math.sin(p5));
      else ctx.lineTo(rfOut * Math.cos(p5), rfOut * Math.sin(p5));
      ctx.lineTo(rp * Math.cos(p4), rp * Math.sin(p4));
      ctx.lineTo(raIn * Math.cos(p3), raIn * Math.sin(p3));
      ctx.lineTo(raIn * Math.cos(p2), raIn * Math.sin(p2));
      ctx.lineTo(rp * Math.cos(p1), rp * Math.sin(p1));
      ctx.lineTo(rfOut * Math.cos(p0), rfOut * Math.sin(p0));
    }
    ctx.closePath();

    ctx.fillStyle = T.dark ? rgbaHex(color, 0.26) : rgbaHex(color, 0.14);
    ctx.fill('evenodd');
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1.4, Math.min(2.2, mod * 0.4));
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Marca de referência na carcaça externa do anel
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(rfOut + 2, 0);
    ctx.lineTo(rOuter - 1, 0);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(rOuter + 5, 0, 3.6, 0, TAU);
    ctx.fill();

    ctx.restore();

    if (o.showPitch) {
      ctx.save();
      ctx.strokeStyle = rgbaHex(color, 0.65);
      ctx.lineWidth = 1.1;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(cx, cy, rp, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }

    // Travas de fixação (quando anel fixo)
    if (o.locked) {
      ctx.save();
      ctx.strokeStyle = T.textSec;
      ctx.fillStyle = T.dark ? '#334155' : '#E2E8F0';
      ctx.lineWidth = 1.6;
      [0, Math.PI / 2, Math.PI, Math.PI * 1.5].forEach(function (ang) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ang);
        ctx.fillRect(rOuter - 1, -7, 10, 14);
        ctx.strokeRect(rOuter - 1, -7, 10, 14);
        ctx.beginPath();
        ctx.moveTo(rOuter + 9, -11);
        ctx.lineTo(rOuter + 9, 11);
        ctx.stroke();
        ctx.restore();
      });
      ctx.restore();
    }

    return { rp: rp, rOuter: rOuter };
  }

  function drawPitchPoint(ctx, x, y, label, T, color) {
    ctx.save();
    ctx.fillStyle = T.dark ? '#0F172A' : '#FFFFFF';
    ctx.beginPath();
    ctx.arc(x, y, 5.5, 0, TAU);
    ctx.fill();
    ctx.fillStyle = color || T.ok;
    ctx.beginPath();
    ctx.arc(x, y, 3.4, 0, TAU);
    ctx.fill();
    if (label) {
      ctx.font = '800 10.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = T.dark ? 'rgba(19,30,51,0.94)' : 'rgba(255,255,255,0.94)';
      ctx.strokeText(label, x, y - 10);
      ctx.fillStyle = color || T.ok;
      ctx.fillText(label, x, y - 10);
    }
    ctx.restore();
  }

  function drawRotBadge(ctx, cx, cy, r, ccw, color, label) {
    var a1 = ccw ? -Math.PI * 0.25 : -Math.PI * 0.75;
    var a2 = ccw ? -Math.PI * 0.75 : -Math.PI * 0.25;
    L.drawCurvedArrow(ctx, cx, cy, r, a1, a2, color, ccw, label);
  }

  function drawLabelPill(ctx, x, y, text, color, T, opts) {
    var o = opts || {};
    ctx.save();
    ctx.font = o.font || '800 11px ui-monospace, SFMono-Regular, Menlo, monospace';
    var tw = ctx.measureText(text).width;
    var padX = 7, h = o.h || 19;
    var rx = x - tw / 2 - padX;
    var ry = y - h / 2;
    ctx.fillStyle = T.dark ? 'rgba(15,23,42,0.88)' : 'rgba(255,255,255,0.92)';
    ctx.strokeStyle = rgbaHex(color, 0.55);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(rx, ry, tw + padX * 2, h, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y + 0.5);
    ctx.restore();
  }

  function drawBearing(ctx, x, y, T) {
    ctx.save();
    ctx.fillStyle = T.dark ? '#334155' : '#CBD5E1';
    ctx.strokeStyle = T.textSec;
    ctx.lineWidth = 1.2;
    ctx.fillRect(x - 5, y - 9, 10, 18);
    ctx.strokeRect(x - 5, y - 9, 10, 18);
    ctx.beginPath();
    ctx.moveTo(x - 5, y - 9); ctx.lineTo(x + 5, y + 9);
    ctx.moveTo(x + 5, y - 9); ctx.lineTo(x - 5, y + 9);
    ctx.stroke();
    ctx.restore();
  }

  function drawAxialGearBox(ctx, cx, cy, halfH, thick, color, phase, T, label, dirSign) {
    ctx.save();
    ctx.fillStyle = T.dark ? rgbaHex(color, 0.25) : rgbaHex(color, 0.16);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cx - thick / 2, cy - halfH, thick, halfH * 2, 3);
    ctx.fill();
    ctx.stroke();

    // Riscos horizontais animados simulando dentes passando em vista lateral
    ctx.save();
    ctx.beginPath();
    ctx.rect(cx - thick / 2 + 1, cy - halfH + 1, thick - 2, halfH * 2 - 2);
    ctx.clip();
    var sp = 11;
    var off = ((phase * dirSign) % sp + sp) % sp;
    ctx.strokeStyle = rgbaHex(color, 0.65);
    ctx.lineWidth = 1.5;
    for (var y = cy - halfH - sp + off; y < cy + halfH + sp; y += sp) {
      ctx.beginPath();
      ctx.moveTo(cx - thick / 2 + 2, y);
      ctx.lineTo(cx + thick / 2 - 2, y);
      ctx.stroke();
    }
    ctx.restore();

    if (label) {
      ctx.fillStyle = color;
      ctx.font = '800 10.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3;
      ctx.strokeStyle = T.dark ? 'rgba(15,23,42,0.92)' : 'rgba(255,255,255,0.92)';
      ctx.strokeText(label, cx, cy);
      ctx.fillText(label, cx, cy);
    }
    ctx.restore();
  }

  function drawDivider(ctx, x, y1, y2, T, title) {
    ctx.save();
    ctx.strokeStyle = T.border;
    ctx.lineWidth = 1.2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(x, y1);
    ctx.lineTo(x, y2);
    ctx.stroke();
    ctx.setLineDash([]);
    if (title) {
      ctx.fillStyle = T.textSec;
      ctx.font = '800 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(title, x + 14, y1 + 10);
    }
    ctx.restore();
  }

  function drawBeltLine(ctx, x1, y1, x2, y2, offset, T) {
    ctx.save();
    ctx.strokeStyle = T.axis;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.strokeStyle = T.dark ? '#FDBA74' : '#F97316';
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 12]);
    ctx.lineDashOffset = -offset;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  /* -----------------------------------------------------------------------
     BANCADA 1 — CORREIAS (tangentes geométricas exatas + traços animados)
     ----------------------------------------------------------------------- */
  function drawB1() {
    var sc = L.setupCanvas('cv-m6-b1', 960, 400);
    if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b1;
    var w2 = (b.cruzada ? -1 : 1) * b.w1 * (b.r1 / b.r2);
    var v = b.w1 * b.r1;
    L.drawHeader(ctx, '1. Transmissão por Correia ' + (b.cruzada ? 'Cruzada (sentidos opostos)' : 'Aberta (mesmo sentido)'), 'v₁ = v₂ = ' + L.fmt(v, 2) + ' m/s', T, w);

    var R1 = Math.max(28, Math.min(84, b.r1 * 290));
    var R2 = Math.max(28, Math.min(106, b.r2 * 290));
    var cx1 = 270, cx2 = 690, cy = 208;
    var D = cx2 - cx1;

    if (b.cruzada) {
      var sinA = Math.min(0.95, (R1 + R2) / D);
      var cosA = Math.sqrt(1 - sinA * sinA);
      // Tangentes cruzadas exatas
      drawBeltLine(ctx, cx1 + R1 * sinA, cy - R1 * cosA, cx2 - R2 * sinA, cy + R2 * cosA, b.belt, T);
      drawBeltLine(ctx, cx1 + R1 * sinA, cy + R1 * cosA, cx2 - R2 * sinA, cy - R2 * cosA, -b.belt, T);
    } else {
      var sinB = Math.max(-0.95, Math.min(0.95, (R1 - R2) / D));
      var cosB = Math.sqrt(1 - sinB * sinB);
      drawBeltLine(ctx, cx1 + R1 * sinB, cy - R1 * cosB, cx2 + R2 * sinB, cy - R2 * cosB, b.belt, T);
      drawBeltLine(ctx, cx1 + R1 * sinB, cy + R1 * cosB, cx2 + R2 * sinB, cy + R2 * cosB, -b.belt, T);
    }

    L.drawWheel(ctx, cx1, cy, R1, b.t1, T.primary, false, 'Polia 1: ω₁ = ' + L.fmt(b.w1, 1) + ' rad/s', T);
    L.drawWheel(ctx, cx2, cy, R2, b.t2, T.accent, false, 'Polia 2: ω₂ = ' + L.fmt(w2, 1) + ' rad/s', T);
    L.drawCurvedArrow(ctx, cx1, cy, R1 + 16, -Math.PI * 0.78, -Math.PI * 0.25, T.ok, false, 'ω₁');
    L.drawCurvedArrow(ctx, cx2, cy, R2 + 16, b.cruzada ? -Math.PI * 0.25 : -Math.PI * 0.78, b.cruzada ? -Math.PI * 0.78 : -Math.PI * 0.25, b.cruzada ? T.danger : T.ok, b.cruzada, 'ω₂');

    drawLabelPill(ctx, (cx1 + cx2) / 2, 74, 'Sem escorregamento: v = ' + L.fmt(v, 2) + ' m/s (traços na correia)', T.ok, T);
    L.wm(ctx, w, h);

    L.setText('m6-b1-r1-v', Math.round(b.r1 * 100) + ' cm');
    L.setText('m6-b1-r2-v', Math.round(b.r2 * 100) + ' cm');
    L.setText('m6-b1-w1-v', b.w1 + ' rad/s');
    L.setText('k-m6-w2', L.fmt(w2, 2) + ' rad/s');
    L.setText('k-m6-v', L.fmt(v, 2) + ' m/s');
    L.setText('k-m6-i', L.fmt(b.r2 / b.r1, 2) + ' : 1');
    L.setEq('cv-m6-b1',
      'v = \\omega_1 r_1 = \\omega_2 r_2 = ' + L.fmtTex(v, 2) + '\\;\\text{m/s}, \\qquad \\omega_2 = ' + (b.cruzada ? '-' : '+') + '\\omega_1 \\dfrac{r_1}{r_2} = \\mathbf{' + L.fmtTex(b.cruzada ? -Math.abs(w2) : Math.abs(w2), 2) + '\\;\\text{rad/s}} \\qquad (i = ' + L.fmtTex(b.r2 / b.r1, 2) + ':1)');
  }

  /* -----------------------------------------------------------------------
     BANCADA 2 — ENGRENAGENS EXTERNAS (engrenamento real no primitivo)
     ----------------------------------------------------------------------- */
  function drawB2() {
    var sc = L.setupCanvas('cv-m6-b2', 960, 400);
    if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b2;
    var w2 = -b.w1 * (b.n1 / b.n2), raz = b.n2 / b.n1;
    L.drawHeader(ctx, '2. Engrenagens Externas (Engrenamento Exato)', 'Módulo comum • Contato no ponto primitivo P', T, w);

    // Módulo automático para caber com folga e raios estritamente proporcionais a N
    var maxW = 740, maxH = 235;
    var mod = Math.min(maxW / (b.n1 + b.n2 + 6), maxH / (Math.max(b.n1, b.n2) + 4));
    mod = Math.max(2.6, Math.min(7.2, mod));
    var r1 = mod * b.n1 / 2;
    var r2 = mod * b.n2 / 2;
    var totalW = 2 * r1 + 2 * r2;
    var cx1 = w / 2 - totalW / 2 + r1;
    var cx2 = cx1 + r1 + r2;
    var cy = 208;
    var px = cx1 + r1;

    var th1 = b.t1;
    var th2 = meshAngle(b.n1, th1, 0, b.n2);

    drawGear(ctx, cx1, cy, b.n1, mod, th1, { color: T.primary, showPitch: b.prim, T: T });
    drawGear(ctx, cx2, cy, b.n2, mod, th2, { color: T.accent, showPitch: b.prim, T: T });

    if (b.prim) {
      drawPitchPoint(ctx, px, cy, 'P', T, T.ok);
      var vLen = 30 + Math.min(30, b.w1 * 1.1);
      L.drawArrow(ctx, px, cy, px, cy + vLen, T.ok, 2.6, 'v₁=v₂', { offX: 28, offY: 0, align: 'left' });
    }

    drawRotBadge(ctx, cx1, cy, r1 + 0.85 * mod + 16, false, T.ok, 'ω₁');
    drawRotBadge(ctx, cx2, cy, r2 + 0.85 * mod + 16, true, T.danger, 'ω₂');

    drawLabelPill(ctx, cx1, 376, 'Pinhão: ' + b.n1 + 'd | ' + L.fmt(b.w1, 1) + ' rad/s', T.primary, T, { font: '800 10.5px ui-monospace, monospace' });
    drawLabelPill(ctx, cx2, 376, 'Coroa: ' + b.n2 + 'd | ' + L.fmt(w2, 1) + ' rad/s', T.accent, T, { font: '800 10.5px ui-monospace, monospace' });

    L.wm(ctx, w, h);

    L.setText('m6-b2-n1-v', b.n1 + ' d');
    L.setText('m6-b2-n2-v', b.n2 + ' d');
    L.setText('m6-b2-w1-v', b.w1 + ' rad/s');
    L.setText('k-m6-g2', L.fmt(w2, 2) + ' rad/s');
    L.setText('k-m6-raz', L.fmt(raz, 2) + ' : 1');
    L.setText('k-m6-tmult', L.fmt(raz, 2) + '× torque');
    L.setEq('cv-m6-b2',
      '\\dfrac{\\omega_2}{\\omega_1} = -\\dfrac{Z_1}{Z_2} = -\\dfrac{' + b.n1 + '}{' + b.n2 + '} \\quad\\Longrightarrow\\quad \\omega_2 = \\mathbf{' + L.fmtTex(w2, 2) + '\\;\\text{rad/s}}, \\qquad i = \\mathbf{' + L.fmtTex(raz, 2) + ':1}');
  }

  /* -----------------------------------------------------------------------
     BANCADA 3 — REDUTOR COMPOSTO DE 2 ESTÁGIOS (REDESENHADO!)
     A ↔ B no Plano 1 • B e C no mesmo eixo coaxial • C ↔ D no Plano 2
     Vista Frontal com contato exato + Corte Axial (Vista Superior)
     ----------------------------------------------------------------------- */
  function drawB3() {
    var sc = L.setupCanvas('cv-m6-b3', 960, 420);
    if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b3;

    var i1 = b.i1, i2 = b.i2;
    var iTot = i1 * i2;
    var nMid = b.nIn / i1;
    var nOut = nMid / i2;

    // Dentes inteiros exatos (i1, i2 têm passo 0.5 → 12*i é sempre inteiro)
    var zA = 12, zB = Math.round(12 * i1);
    var zC = 12, zD = Math.round(12 * i2);

    L.drawHeader(
      ctx,
      '3. Redutor Composto de Dois Estágios (Eixo Coaxial B/C)',
      'i_total = ' + L.fmt(i1, 1) + ' × ' + L.fmt(i2, 1) + ' = ' + L.fmt(iTot, 1) + ' : 1',
      T, w
    );

    // Fases sincronizadas exatas
    var thA = b.t1;
    var thB = meshAngle(zA, thA, 0, zB);
    var thC = thB; // MESMO EIXO RÍGIDO: ω_C = ω_B
    var thD = meshAngle(zC, thC, 0, zD);

    var cRed = T.danger;
    var cOk = T.ok;
    var cPri = T.primary;
    var cAcc = T.accent;

    if (b.vista === 'sep') {
      /* --- MODO ESTÁGIOS SEPARADOS (lado a lado com eixo coaxial visível) --- */
      var modS = Math.min(325 / (zA + zB + 5), 325 / (zC + zD + 5), 210 / (Math.max(zB, zD) + 4));
      modS = Math.max(2.2, Math.min(4.6, modS));
      var rAs = modS * zA / 2, rBs = modS * zB / 2, rCs = modS * zC / 2, rDs = modS * zD / 2;
      var cyS = 214;
      var gapMid = 104;
      var totS = 2 * rAs + 2 * rBs + gapMid + 2 * rCs + 2 * rDs;
      var xA = w / 2 - totS / 2 + rAs;
      var xB = xA + rAs + rBs;
      var xC = xB + rBs + gapMid + rCs;
      var xD = xC + rCs + rDs;

      // Eixo rígido ligando B e C (coaxial)
      ctx.save();
      ctx.fillStyle = T.dark ? '#334155' : '#E2E8F0';
      ctx.strokeStyle = T.axis;
      ctx.lineWidth = 2;
      ctx.fillRect(xB, cyS - 7, xC - xB, 14);
      ctx.strokeRect(xB, cyS - 7, xC - xB, 14);
      ctx.strokeStyle = T.axis; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo((xB + xC) / 2, 108); ctx.lineTo((xB + xC) / 2, cyS - 9); ctx.stroke();
      ctx.setLineDash([]);
      drawLabelPill(ctx, (xB + xC) / 2, 96, 'Eixo rígido (ωB = ωC)', T.axis, T, { font: '800 10px ui-monospace, monospace' });
      ctx.restore();

      drawGear(ctx, xA, cyS, zA, modS, thA, { color: cPri, showPitch: b.prim, T: T });
      drawGear(ctx, xB, cyS, zB, modS, thB, { color: cAcc, showPitch: b.prim, T: T });
      drawGear(ctx, xC, cyS, zC, modS, thC, { color: cOk, showPitch: b.prim, T: T });
      drawGear(ctx, xD, cyS, zD, modS, thD, { color: cRed, showPitch: b.prim, T: T });

      if (b.prim) {
        drawPitchPoint(ctx, xA + rAs, cyS, 'P₁', T, cOk);
        drawPitchPoint(ctx, xC + rCs, cyS, 'P₂', T, cOk);
      }

      drawLabelPill(ctx, (xA + xB) / 2, 58, 'ESTÁGIO 1 (Plano 1) • i₁ = ' + L.fmt(i1, 1) + ':1', cPri, T);
      drawLabelPill(ctx, (xC + xD) / 2, 58, 'ESTÁGIO 2 (Plano 2) • i₂ = ' + L.fmt(i2, 1) + ':1', cRed, T);
      drawLabelPill(ctx, xA, 356, 'A: ' + b.nIn + ' rpm', cPri, T, { font: '800 9.5px ui-monospace, monospace' });
      drawLabelPill(ctx, xB, 382, 'B (' + zB + 'd): ' + L.fmt(nMid, 0) + ' rpm', cAcc, T, { font: '800 9.5px ui-monospace, monospace' });
      drawLabelPill(ctx, xC, 356, 'C (' + zC + 'd): ' + L.fmt(nMid, 0) + ' rpm', cOk, T, { font: '800 9.5px ui-monospace, monospace' });
      drawLabelPill(ctx, xD, 382, 'D (' + zD + 'd): ' + L.fmt(nOut, 0) + ' rpm', cRed, T, { font: '800 9.5px ui-monospace, monospace' });
    } else {
      /* --- MODO PRINCIPAL: VISTA FRONTAL (contato exato) + CORTE AXIAL --- */
      var divX = 594;
      drawDivider(ctx, divX, 46, h - 18, T, 'CORTE AXIAL (Vista Superior)');

      ctx.fillStyle = T.textSec;
      ctx.font = '800 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('VISTA FRONTAL • PLANO 1 (A–B) atrás | PLANO 2 (C–D) à frente', 26, 56);

      // Escala automática para o conjunto A — B/C — D caber no painel esquerdo
      var spanUnits = zA + zB + zC + zD + 8;
      var maxUnitsY = Math.max(zB, zD) + 10;
      var mod = Math.min(520 / spanUnits, 260 / maxUnitsY);
      mod = Math.max(2.1, Math.min(3.8, mod));

      var rA = mod * zA / 2, rB = mod * zB / 2, rC = mod * zC / 2, rD = mod * zD / 2;
      var cy = 212;
      var leftW = rA * 2 + rB;
      var rightW = rC + rD * 2;
      var cxBC = 298 - (rightW - leftW) * 0.5;
      var cxA = cxBC - rB - rA;
      var cxD = cxBC + rC + rD;

      // PLANO 1 (FUNDO): A engrenada diretamente com B
      drawGear(ctx, cxA, cy, zA, mod, thA, { color: cPri, showPitch: b.prim, T: T, alpha: 0.94 });
      drawGear(ctx, cxBC, cy, zB, mod, thB, { color: cAcc, showPitch: b.prim, T: T, alpha: 0.88 });

      // PLANO 2 (FRENTE): C (coaxial a B) engrenada diretamente com D
      drawGear(ctx, cxBC, cy, zC, mod, thC, { color: cOk, showPitch: b.prim, T: T, opaque: true, shadow: true });
      drawGear(ctx, cxD, cy, zD, mod, thD, { color: cRed, showPitch: b.prim, T: T, opaque: true, shadow: true });

      // Eixo coaxial central destacado (pino comum B/C)
      ctx.save();
      ctx.fillStyle = T.axis;
      ctx.beginPath();
      ctx.arc(cxBC, cy, 5.2, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = T.dark ? '#0F172A' : '#FFFFFF';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();

      // Pontos de contato primitivo exatos P₁ e P₂
      if (b.prim) {
        drawPitchPoint(ctx, cxA + rA, cy, 'P₁', T, cOk);
        drawPitchPoint(ctx, cxBC + rC, cy, 'P₂', T, cOk);
      }

      // Setas de sentido de rotação
      drawRotBadge(ctx, cxA, cy, rA + 0.85 * mod + 12, false, cPri, 'ωA');
      drawRotBadge(ctx, cxBC, cy, rB + 0.85 * mod + 12, true, cAcc, 'ωB=ωC');
      drawRotBadge(ctx, cxD, cy, rD + 0.85 * mod + 12, false, cRed, 'ωD');

      // Legendas organizadas na base (sem sobrepor engrenagens)
      var ly = 360;
      drawLabelPill(ctx, cxA, ly, 'A (' + zA + 'd): ' + b.nIn + ' rpm', cPri, T, { font: '800 10px ui-monospace, monospace' });
      drawLabelPill(ctx, cxBC, ly + 22, 'B (' + zB + 'd) / C (' + zC + 'd): ' + L.fmt(nMid, 0) + ' rpm', cAcc, T, { font: '800 10px ui-monospace, monospace' });
      drawLabelPill(ctx, cxD, ly, 'D (' + zD + 'd): ' + L.fmt(nOut, 0) + ' rpm', cRed, T, { font: '800 10px ui-monospace, monospace' });

      // Legenda dos planos no topo esquerdo
      ctx.save();
      ctx.font = '700 10px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillStyle = T.textSec;
      ctx.textAlign = 'left';
      ctx.fillText('● P₁: contato A↔B (Plano 1)     ● P₂: contato C↔D (Plano 2)', 26, 74);
      ctx.restore();

      /* --- PAINEL DIREITO: CORTE AXIAL (VISTA SUPERIOR) --- */
      var p1x = 716; // Plano 1 (A–B)
      var p2x = 816; // Plano 2 (C–D)
      var sY1 = 132; // Eixo 1 (Entrada A)
      var sY2 = 216; // Eixo 2 (Intermediário Coaxial B–C)
      var sY3 = 304; // Eixo 3 (Saída D)

      // Faixas sutis dos planos
      ctx.save();
      ctx.fillStyle = T.dark ? 'rgba(251,146,60,0.06)' : 'rgba(154,52,18,0.05)';
      ctx.fillRect(p1x - 24, 78, 48, 286);
      ctx.fillStyle = T.dark ? 'rgba(74,222,128,0.06)' : 'rgba(21,128,61,0.05)';
      ctx.fillRect(p2x - 24, 78, 48, 286);
      ctx.fillStyle = cPri;
      ctx.font = '800 9.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('PLANO 1', p1x, 89);
      ctx.fillStyle = cOk;
      ctx.fillText('PLANO 2', p2x, 89);
      ctx.restore();

      // Eixos e mancais
      var drawShaft = function (y, xL, xR, lblL, lblR, col) {
        ctx.save();
        ctx.fillStyle = T.dark ? '#475569' : '#CBD5E1';
        ctx.strokeStyle = T.axis;
        ctx.lineWidth = 1.5;
        ctx.fillRect(xL, y - 5, xR - xL, 10);
        ctx.strokeRect(xL, y - 5, xR - xL, 10);
        drawBearing(ctx, 668, y, T);
        drawBearing(ctx, 864, y, T);
        if (lblL) {
          ctx.fillStyle = col || T.text;
          ctx.font = '800 9.5px ui-monospace, monospace';
          ctx.textAlign = 'right';
          ctx.fillText(lblL, 658, y + 3);
        }
        if (lblR) {
          ctx.fillStyle = col || T.text;
          ctx.font = '800 9.5px ui-monospace, monospace';
          ctx.textAlign = 'left';
          ctx.fillText(lblR, 874, y + 3);
        }
        ctx.restore();
      };

      drawShaft(sY1, 636, 870, 'E1', '', cPri);
      drawShaft(sY2, 662, 870, 'E2', 'coaxial', cAcc);
      drawShaft(sY3, 662, 902, 'E3', '', cRed);
      ctx.save();
      ctx.fillStyle = cRed;
      ctx.font = '800 9.5px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Saída', 908, sY3 + 3);
      ctx.restore();

      // Meias-alturas proporcionais (mas ajustadas p/ tocar exatamente nos planos!)
      var hA = 20, hB = (sY2 - sY1) - hA;
      var hC = 20, hD = (sY3 - sY2) - hC;
      var phBase = b.t1 * 18;

      drawAxialGearBox(ctx, p1x, sY1, hA, 22, cPri, phBase, T, 'A', 1);
      drawAxialGearBox(ctx, p1x, sY2, hB, 22, cAcc, phBase, T, 'B', -1);
      drawAxialGearBox(ctx, p2x, sY2, hC, 22, cOk, phBase / i1, T, 'C', -1);
      drawAxialGearBox(ctx, p2x, sY3, hD, 22, cRed, phBase / i1, T, 'D', 1);

      // Contatos no corte axial
      drawPitchPoint(ctx, p1x, sY1 + hA, '', T, cOk);
      drawPitchPoint(ctx, p2x, sY2 + hC, '', T, cOk);

      // Seta de entrada e saída
      L.drawArrow(ctx, 610, sY1 - 22, 650, sY1 - 22, cPri, 2.4, 'Motor', { offY: -10 });
      L.drawArrow(ctx, 882, sY3 - 22, 926, sY3 - 22, cRed, 2.4, L.fmt(nOut, 0) + ' rpm', { offY: -10 });

      // Nota clara sobre o fluxo de potência
      drawLabelPill(ctx, 766, 384, 'A → B (P₁) ══ eixo ══ C → D (P₂)', T.primary, T, { font: '800 9.5px ui-monospace, monospace' });
    }

    L.wm(ctx, w, h);

    L.setText('m6-b3-i1-v', L.fmt(i1, 1) + ':1');
    L.setText('m6-b3-i2-v', L.fmt(i2, 1) + ':1');
    L.setText('m6-b3-n-v', b.nIn + ' rpm');
    L.setText('k-m6-itot', L.fmt(iTot, 1) + ' : 1');
    L.setText('k-m6-zinfo', zA + '→' + zB + ' | ' + zC + '→' + zD);
    L.setText('k-m6-nmid', L.fmt(nMid, 0) + ' rpm');
    L.setText('k-m6-nout', L.fmt(nOut, 0) + ' rpm');
    L.setText('k-m6-dir', 'mesmo sentido de A (+' + L.fmt(iTot, 1) + '× τ)');
    L.setEq('cv-m6-b3',
      'i_{\\text{total}} = i_1 \\cdot i_2 = \\dfrac{Z_B}{Z_A}\\cdot\\dfrac{Z_D}{Z_C} = ' + L.fmtTex(i1, 1) + ' \\cdot ' + L.fmtTex(i2, 1) + ' = \\mathbf{' + L.fmtTex(iTot, 1) + ':1}, \\qquad N_{\\text{out}} = \\dfrac{' + b.nIn + '}{' + L.fmtTex(iTot, 1) + '} = \\mathbf{' + L.fmtTex(nOut, 0) + '\\;\\text{rpm}}');
  }

  /* -----------------------------------------------------------------------
     BANCADA 4 — ATLAS DE CAIXAS DE REDUÇÃO (6 MODELOS: SIMPLES → COMPLEXO)
     ----------------------------------------------------------------------- */
  var GB_META = {
    simples: {
      level: 'Simples',
      app: 'Redutor leve',
      eq: '$i = \\dfrac{Z_2}{Z_1}$',
      desc: '<strong>Par Simples (1 estágio):</strong> contato externo direto entre pinhão e coroa. Inverte o sentido de giro e multiplica o torque.',
      p1: { lbl: '$Z_1$', min: 10, max: 24, step: 2, val: 14, unit: ' d' },
      p2: { lbl: '$Z_2$', min: 20, max: 60, step: 2, val: 42, unit: ' d' },
      p3: null,
      etaDefault: 96
    },
    louca: {
      level: 'Simples',
      app: 'Inversor / sincronismo',
      eq: '$i = \\dfrac{Z_L}{Z_1}\\cdot\\dfrac{Z_2}{Z_L} = \\dfrac{Z_2}{Z_1}$',
      desc: '<strong>Trem com Roda Louca (Idler):</strong> a engrenagem intermediária L mantém entrada e saída no <em>mesmo sentido</em> e cancela na razão total.',
      p1: { lbl: '$Z_1$', min: 10, max: 24, step: 2, val: 14, unit: ' d' },
      p2: { lbl: '$Z_2$', min: 20, max: 52, step: 2, val: 42, unit: ' d' },
      p3: { lbl: '$Z_L$', min: 12, max: 32, step: 2, val: 20, unit: ' d' },
      etaDefault: 96
    },
    coaxial: {
      level: 'Médio',
      app: 'Caixa industrial / câmbio',
      eq: '$i = \\dfrac{Z_B}{Z_A}\\cdot\\dfrac{Z_D}{Z_C},\\;Z_A+Z_B=Z_C+Z_D$',
      desc: '<strong>Redutor Coaxial de 2 Estágios:</strong> eixos de entrada (A) e saída (D) ficam <em>perfeitamente alinhados</em> impondo $Z_A + Z_B = Z_C + Z_D$.',
      p1: { lbl: '$Z_A$', min: 10, max: 20, step: 2, val: 14, unit: ' d' },
      p2: { lbl: '$Z_B$', min: 26, max: 48, step: 2, val: 34, unit: ' d' },
      p3: { lbl: '$Z_C$', min: 10, max: 20, step: 2, val: 12, unit: ' d' },
      etaDefault: 96
    },
    tres: {
      level: 'Médio',
      app: 'Esteira / ponte rolante',
      eq: '$i = i_1 \\cdot i_2 \\cdot i_3$',
      desc: '<strong>Redutor Composto de 3 Estágios:</strong> 3 pares externos em série geram alta redução em volume compacto. Número ímpar de pares ⇒ saída invertida.',
      p1: { lbl: '$i_1$', min: 1.5, max: 4, step: 0.5, val: 2.5, unit: ':1' },
      p2: { lbl: '$i_2$', min: 1.5, max: 4, step: 0.5, val: 3.0, unit: ':1' },
      p3: { lbl: '$i_3$', min: 1.5, max: 4, step: 0.5, val: 2.5, unit: ':1' },
      etaDefault: 95
    },
    semfim: {
      level: 'Complexo',
      app: 'Guincho / elevador',
      eq: '$i = \\dfrac{Z_{\\text{coroa}}}{z_{\\text{entradas}}}$',
      desc: '<strong>Rosca Sem-Fim + Coroa (90°):</strong> redução extrema em um único estágio com eixos ortogonais. Perde mais energia por atrito, mas pode <em>auto-travar</em>!',
      p1: { lbl: 'Entr. $z$', min: 1, max: 4, step: 1, val: 1, unit: ' entr.' },
      p2: { lbl: '$Z_{\\text{coroa}}$', min: 16, max: 48, step: 2, val: 30, unit: ' d' },
      p3: null,
      etaDefault: 68
    },
    planetario: {
      level: 'Complexo',
      app: 'Câmbio auto / robótica',
      eq: '$\\omega_R Z_R + \\omega_S Z_S = \\omega_C(Z_S + Z_R)$',
      desc: '<strong>Planetário / Epicicloidal (Willis):</strong> Sol central + 3 Satélites + Anel interno. Alterne o elemento fixo (<strong>Anel</strong>, <strong>Portador</strong> ou <strong>Sol</strong>) para mudar razão e sentido!',
      p1: { lbl: '$Z_{\\text{sol}}$', min: 12, max: 24, step: 3, val: 18, unit: ' d' },
      p2: { lbl: '$Z_{\\text{sat}}$', min: 9, max: 18, step: 3, val: 12, unit: ' d' },
      p3: null,
      etaDefault: 97
    }
  };

  function syncB4Controls() {
    var m = GB_META[st.b4.model];
    if (!m) return;
    document.querySelectorAll('[data-gb-model]').forEach(function (btn) {
      btn.classList.toggle('ativo', btn.getAttribute('data-gb-model') === st.b4.model);
    });
    var plWrap = document.getElementById('m6-b4-plmode-wrap');
    if (plWrap) plWrap.style.display = st.b4.model === 'planetario' ? 'inline-flex' : 'none';

    var dTxt = document.getElementById('m6-b4-desc-txt');
    if (dTxt) {
      dTxt.innerHTML = m.desc;
      if (window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(dTxt);
    }
    L.setHtml('m6-b4-eq', m.eq);

    var cfg = function (num, spec) {
      var inp = document.getElementById('m6-b4-p' + num);
      var lbl = document.getElementById('m6-b4-p' + num + '-lbl');
      var wrap = document.getElementById('m6-b4-p' + num + '-wrap');
      if (wrap) wrap.style.display = spec ? '' : 'none';
      if (!inp || !spec) return;
      inp.min = spec.min;
      inp.max = spec.max;
      inp.step = spec.step;
      inp.value = spec.val;
      st.b4['p' + num] = spec.val;
      if (lbl) {
        lbl.innerHTML = spec.lbl;
        if (window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(lbl);
      }
    };
    cfg(1, m.p1);
    cfg(2, m.p2);
    cfg(3, m.p3);

    var etaEl = document.getElementById('m6-b4-eta');
    if (etaEl) {
      etaEl.value = m.etaDefault;
      st.b4.eta = m.etaDefault;
    }
  }

  function updateB4Kpis(info) {
    var m = GB_META[st.b4.model];
    var unitVal = function (val, spec) {
      if (!spec) return '';
      return (spec.step < 1 ? L.fmt(val, 1) : String(Math.round(val))) + spec.unit;
    };
    L.setText('m6-b4-p1-v', unitVal(st.b4.p1, m.p1));
    L.setText('m6-b4-p2-v', unitVal(st.b4.p2, m.p2));
    if (m.p3) L.setText('m6-b4-p3-v', unitVal(st.b4.p3, m.p3));
    L.setText('m6-b4-n-v', st.b4.nIn + ' rpm');
    L.setText('m6-b4-eta-v', st.b4.eta + '%');

    var etaTot = Math.pow(st.b4.eta / 100, info.stages);
    var absI = Math.abs(info.ratio);
    var nOut = st.b4.nIn / info.ratio;
    var tau = absI * etaTot;

    L.setText('k-m6-b4-i', L.fmt(absI, 2) + ' : 1');
    L.setText('k-m6-b4-isub', info.isub);
    L.setText('k-m6-b4-nout', L.fmt(Math.abs(nOut), 1) + ' rpm');
    L.setText('k-m6-b4-dir', info.dir);
    L.setText('k-m6-b4-tau', L.fmt(tau, 2) + '×');
    L.setText('k-m6-b4-eta', 'η total: ' + L.fmt(etaTot * 100, 1) + '%');
    L.setText('k-m6-b4-app', m.app);
    L.setText('k-m6-b4-cplx', 'Complexidade: ' + m.level);
    L.setEq('cv-m6-b4',
      'i_{\\text{total}} = \\mathbf{' + L.fmtTex(absI, 2) + ':1}, \\qquad N_{\\text{out}} = \\dfrac{' + st.b4.nIn + '}{' + L.fmtTex(absI, 2) + '} = \\mathbf{' + L.fmtTex(Math.abs(nOut), 1) + '\\;\\text{rpm}}, \\qquad \\dfrac{\\tau_{\\text{out}}}{\\tau_{\\text{in}}} = i\\cdot\\eta^{' + info.stages + '} = \\mathbf{' + L.fmtTex(tau, 2) + '\\times}');
  }

  function drawB4() {
    var sc = L.setupCanvas('cv-m6-b4', 960, 440);
    if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, T = sc.T, b = st.b4;
    var divX = 602;
    var mMeta = GB_META[b.model];

    if (b.model === 'simples') {
      var z1 = Math.round(b.p1), z2 = Math.round(b.p2);
      var iS = z2 / z1;
      L.drawHeader(ctx, '4. Caixa de Redução • Par Simples (1 Estágio)', 'i = ' + z2 + '/' + z1 + ' = ' + L.fmt(iS, 2) + ':1', T, w);
      drawDivider(ctx, divX, 46, h - 18, T, 'CORTE AXIAL');

      var mod = Math.min(500 / (z1 + z2 + 6), 240 / (Math.max(z1, z2) + 4));
      mod = Math.max(2.6, Math.min(6.4, mod));
      var r1 = mod * z1 / 2, r2 = mod * z2 / 2, cy = 220;
      var cx1 = 304 - (r1 + r2) + r1, cx2 = cx1 + r1 + r2;
      var th1 = b.t, th2 = meshAngle(z1, th1, 0, z2);

      drawGear(ctx, cx1, cy, z1, mod, th1, { color: T.primary, showPitch: true, T: T });
      drawGear(ctx, cx2, cy, z2, mod, th2, { color: T.accent, showPitch: true, T: T });
      drawPitchPoint(ctx, cx1 + r1, cy, 'P', T, T.ok);
      drawRotBadge(ctx, cx1, cy, r1 + 0.85 * mod + 14, false, T.primary, 'ω₁');
      drawRotBadge(ctx, cx2, cy, r2 + 0.85 * mod + 14, true, T.danger, 'ω₂');
      drawLabelPill(ctx, cx1, 386, 'A (' + z1 + 'd): ' + b.nIn + ' rpm', T.primary, T);
      drawLabelPill(ctx, cx2, 386, 'B (' + z2 + 'd): ' + L.fmt(b.nIn / iS, 0) + ' rpm', T.accent, T);

      // Corte axial
      var px = 776, y1 = 158, y2 = 278;
      ctx.fillStyle = T.dark ? '#475569' : '#CBD5E1'; ctx.strokeStyle = T.axis; ctx.lineWidth = 1.5;
      ctx.fillRect(654, y1 - 5, 210, 10); ctx.strokeRect(654, y1 - 5, 210, 10);
      ctx.fillRect(694, y2 - 5, 212, 10); ctx.strokeRect(694, y2 - 5, 212, 10);
      drawBearing(ctx, 712, y1, T); drawBearing(ctx, 840, y1, T);
      drawBearing(ctx, 712, y2, T); drawBearing(ctx, 840, y2, T);
      drawAxialGearBox(ctx, px, y1, 30, 26, T.primary, b.t * 18, T, 'A', 1);
      drawAxialGearBox(ctx, px, y2, (y2 - y1) - 30, 26, T.accent, b.t * 18, T, 'B', -1);
      drawPitchPoint(ctx, px, y1 + 30, '', T, T.ok);
      L.drawArrow(ctx, 626, y1 - 22, 668, y1 - 22, T.primary, 2.4, 'Entrada', { offY: -10 });
      L.drawArrow(ctx, 878, y2 - 22, 924, y2 - 22, T.accent, 2.4, 'Saída', { offY: -10 });
      drawLabelPill(ctx, 776, 386, 'Eixos paralelos • 1 inversão', T.textSec, T, { font: '800 10px ui-monospace, monospace' });

      updateB4Kpis({ ratio: iS, stages: 1, isub: '1 estágio (' + z1 + '→' + z2 + ')', dir: 'sentido oposto (−)' });

    } else if (b.model === 'louca') {
      var zl1 = Math.round(b.p1), zl2 = Math.round(b.p2), zL = Math.round(b.p3);
      var iL = zl2 / zl1;
      L.drawHeader(ctx, '4. Caixa de Redução • Trem com Roda Louca (Idler)', 'i = Z₂/Z₁ = ' + L.fmt(iL, 2) + ':1 (Z_L cancela!)', T, w);
      drawDivider(ctx, divX, 46, h - 18, T, 'CORTE AXIAL (MESMO PLANO)');

      var modL = Math.min(520 / (zl1 + zL + zl2 + 6), 240 / (Math.max(zl1, zL, zl2) + 4));
      modL = Math.max(2.3, Math.min(5.2, modL));
      var rL1 = modL * zl1 / 2, rLL = modL * zL / 2, rL2 = modL * zl2 / 2, cyL = 222;
      var totL = 2 * rL1 + 2 * rLL + 2 * rL2;
      var xL1 = 304 - totL / 2 + rL1;
      var xLL = xL1 + rL1 + rLL;
      var xL2 = xLL + rLL + rL2;

      var thL1 = b.t;
      var thLL = meshAngle(zl1, thL1, 0, zL);
      var thL2 = meshAngle(zL, thLL, 0, zl2);

      drawGear(ctx, xL1, cyL, zl1, modL, thL1, { color: T.primary, showPitch: true, T: T });
      drawGear(ctx, xLL, cyL, zL, modL, thLL, { color: T.ok, showPitch: true, T: T });
      drawGear(ctx, xL2, cyL, zl2, modL, thL2, { color: T.accent, showPitch: true, T: T });
      drawPitchPoint(ctx, xL1 + rL1, cyL, 'P₁', T, T.ok);
      drawPitchPoint(ctx, xLL + rLL, cyL, 'P₂', T, T.ok);
      drawRotBadge(ctx, xL1, cyL, rL1 + 0.85 * modL + 13, false, T.primary, 'ω₁');
      drawRotBadge(ctx, xLL, cyL, rLL + 0.85 * modL + 13, true, T.ok, 'ω_L');
      drawRotBadge(ctx, xL2, cyL, rL2 + 0.85 * modL + 13, false, T.accent, 'ω₂ (+)');

      drawLabelPill(ctx, xL1, 366, 'A (' + zl1 + 'd): ' + b.nIn + ' rpm', T.primary, T, { font: '800 10px ui-monospace, monospace' });
      drawLabelPill(ctx, xLL, 396, 'Louca (' + zL + 'd): ' + L.fmt(b.nIn * zl1 / zL, 0) + ' rpm', T.ok, T, { font: '800 10px ui-monospace, monospace' });
      drawLabelPill(ctx, xL2, 366, 'B (' + zl2 + 'd): ' + L.fmt(b.nIn / iL, 0) + ' rpm', T.accent, T, { font: '800 10px ui-monospace, monospace' });

      // Corte axial (único plano!)
      var pLx = 776, s1 = 128, s2 = 220, s3 = 312;
      ctx.fillStyle = T.dark ? 'rgba(21,128,61,0.08)' : 'rgba(21,128,61,0.06)';
      ctx.fillRect(pLx - 24, 82, 48, 274);
      [s1, s2, s3].forEach(function (yy) {
        ctx.fillStyle = T.dark ? '#475569' : '#CBD5E1'; ctx.strokeStyle = T.axis; ctx.lineWidth = 1.5;
        ctx.fillRect(674, yy - 5, 204, 10); ctx.strokeRect(674, yy - 5, 204, 10);
        drawBearing(ctx, 704, yy, T); drawBearing(ctx, 848, yy, T);
      });
      drawAxialGearBox(ctx, pLx, s1, 24, 24, T.primary, b.t * 18, T, 'A', 1);
      drawAxialGearBox(ctx, pLx, s2, 68, 24, T.ok, b.t * 18, T, 'L', -1);
      drawAxialGearBox(ctx, pLx, s3, 24, 24, T.accent, b.t * 18, T, 'B', 1);
      drawPitchPoint(ctx, pLx, s1 + 24, '', T, T.ok);
      drawPitchPoint(ctx, pLx, s2 + 68, '', T, T.ok);
      drawLabelPill(ctx, 776, 386, '2 inversões ⇒ MESMO sentido!', T.ok, T, { font: '800 10px ui-monospace, monospace' });

      updateB4Kpis({ ratio: iL, stages: 2, isub: 'A→L→B (L cancela)', dir: 'MESMO sentido (+)' });

    } else if (b.model === 'coaxial') {
      var zcA = Math.round(b.p1), zcB = Math.round(b.p2), zcC = Math.round(b.p3);
      var zcD = (zcA + zcB) - zcC; // CONDIÇÃO EXATA DE COAXIALIDADE!
      var iC1 = zcB / zcA, iC2 = zcD / zcC, iCT = iC1 * iC2;
      L.drawHeader(ctx, '4. Caixa de Redução • Coaxial 2 Estágios (Entrada ∥ Saída)', 'Z_A+Z_B = Z_C+Z_D = ' + (zcA + zcB) + ' • i = ' + L.fmt(iCT, 2) + ':1', T, w);
      drawDivider(ctx, divX, 46, h - 18, T, 'CORTE AXIAL (EIXO ALINHADO)');

      var modC = Math.min(460 / (zcA + zcB + Math.max(zcB, zcD) + 8), 255 / (Math.max(zcB, zcD) + 8));
      modC = Math.max(2.2, Math.min(4.6, modC));
      var rCA = modC * zcA / 2, rCB = modC * zcB / 2, rCC = modC * zcC / 2, rCD = modC * zcD / 2;
      var distC = rCA + rCB; // == rCC + rCD!
      var cyC = 220;
      var cxInOut = 304 - distC * 0.52;
      var cxMid = cxInOut + distC;

      var thCA = b.t;
      var thCB = meshAngle(zcA, thCA, 0, zcB);
      var thCC = thCB;
      var thCD = meshAngle(zcC, thCC, Math.PI, zcD);

      // Plano 1 (fundo): A ↔ B
      drawGear(ctx, cxInOut, cyC, zcA, modC, thCA, { color: T.primary, showPitch: true, T: T, alpha: 0.9 });
      drawGear(ctx, cxMid, cyC, zcB, modC, thCB, { color: T.accent, showPitch: true, T: T, alpha: 0.85 });

      // Plano 2 (frente): C ↔ D (eixo D EXATAMENTE em cima do eixo A!)
      drawGear(ctx, cxMid, cyC, zcC, modC, thCC, { color: T.ok, showPitch: true, T: T, opaque: true, shadow: true });
      drawGear(ctx, cxInOut, cyC, zcD, modC, thCD, { color: T.danger, showPitch: true, T: T, opaque: true, shadow: true });

      // Contorno tracejado sutil de A visível na frente de D para reforçar coaxialidade
      drawGear(ctx, cxInOut, cyC, zcA, modC, thCA, { color: T.primary, showPitch: false, T: T, alpha: 0.45, simpleWeb: true, drawHub: false });

      // Linha tracejada mostrando igualdade de distância entre centros
      ctx.save();
      ctx.strokeStyle = T.textSec; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(cxInOut, cyC); ctx.lineTo(cxMid, cyC); ctx.stroke();
      ctx.restore();
      drawPitchPoint(ctx, cxInOut + rCA, cyC, 'P₁', T, T.primary);
      drawPitchPoint(ctx, cxMid - rCC, cyC, 'P₂', T, T.ok);

      drawLabelPill(ctx, cxInOut, 376, 'A(' + zcA + 'd) & D(' + zcD + 'd) coaxiais!', T.danger, T, { font: '800 10px ui-monospace, monospace' });
      drawLabelPill(ctx, cxMid, 398, 'Interm. B(' + zcB + 'd)/C(' + zcC + 'd)', T.accent, T, { font: '800 10px ui-monospace, monospace' });

      // Corte axial: linha de centro compartilhada por A e D!
      var cp1 = 720, cp2 = 824, yTop = 186, yBot = 296;
      ctx.save();
      ctx.strokeStyle = rgbaHex(T.danger, 0.55); ctx.lineWidth = 1.3; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(626, yTop); ctx.lineTo(926, yTop); ctx.stroke();
      ctx.restore();

      // Eixo de entrada (termina após A!)
      ctx.fillStyle = T.dark ? '#475569' : '#CBD5E1'; ctx.strokeStyle = T.axis; ctx.lineWidth = 1.5;
      ctx.fillRect(634, yTop - 5, 114, 10); ctx.strokeRect(634, yTop - 5, 114, 10);
      // Eixo de saída (começa antes de D — folga central!)
      ctx.fillRect(796, yTop - 5, 114, 10); ctx.strokeRect(796, yTop - 5, 114, 10);
      // Eixo intermediário B/C (inteiriço embaixo)
      ctx.fillRect(674, yBot - 5, 200, 10); ctx.strokeRect(674, yBot - 5, 200, 10);
      drawBearing(ctx, 672, yTop, T); drawBearing(ctx, 876, yTop, T);
      drawBearing(ctx, 672, yBot, T); drawBearing(ctx, 876, yBot, T);

      var spanY = yBot - yTop;
      var hCA = Math.max(22, spanY * (zcA / (zcA + zcB)));
      var hCB = spanY - hCA;
      var hCC = Math.max(22, spanY * (zcC / (zcC + zcD)));
      var hCD = spanY - hCC;

      drawAxialGearBox(ctx, cp1, yTop, hCA, 22, T.primary, b.t * 18, T, 'A', 1);
      drawAxialGearBox(ctx, cp1, yBot, hCB, 22, T.accent, b.t * 18, T, 'B', -1);
      drawAxialGearBox(ctx, cp2, yBot, hCC, 22, T.ok, b.t * 18 / iC1, T, 'C', -1);
      drawAxialGearBox(ctx, cp2, yTop, hCD, 22, T.danger, b.t * 18 / iC1, T, 'D', 1);

      drawPitchPoint(ctx, cp1, yTop + hCA, '', T, T.ok);
      drawPitchPoint(ctx, cp2, yBot - hCC, '', T, T.ok);
      drawLabelPill(ctx, 772, 92, 'Mesmo eixo geométrico (A ∥ D)', T.danger, T, { font: '800 9.5px ui-monospace, monospace' });
      L.drawArrow(ctx, 622, yTop - 22, 660, yTop - 22, T.primary, 2.2, 'In', { offY: -9 });
      L.drawArrow(ctx, 882, yTop - 22, 922, yTop - 22, T.danger, 2.2, 'Out', { offY: -9 });
      drawLabelPill(ctx, 774, 386, 'Folga central separa eixos E_in e E_out', T.textSec, T, { font: '800 9.5px ui-monospace, monospace' });

      updateB4Kpis({ ratio: iCT, stages: 2, isub: zcA + '→' + zcB + ' | ' + zcC + '→' + zcD, dir: 'MESMO sentido (+)' });

    } else if (b.model === 'tres') {
      var ti1 = b.p1, ti2 = b.p2, ti3 = b.p3;
      var i3T = ti1 * ti2 * ti3;
      var z3A = 10, z3B = Math.round(10 * ti1);
      var z3C = 10, z3D = Math.round(10 * ti2);
      var z3E = 10, z3F = Math.round(10 * ti3);

      L.drawHeader(ctx, '4. Caixa de Redução • Trem Composto de 3 Estágios', 'i = ' + L.fmt(ti1, 1) + '×' + L.fmt(ti2, 1) + '×' + L.fmt(ti3, 1) + ' = ' + L.fmt(i3T, 1) + ':1', T, w);
      drawDivider(ctx, divX, 46, h - 18, T, 'CORTE AXIAL (3 PLANOS)');

      var maxSpan = z3A + z3B + z3C + z3D + z3E + z3F + 10;
      var mod3 = Math.min(545 / maxSpan, 240 / (Math.max(z3B, z3D, z3F) + 8));
      mod3 = Math.max(1.85, Math.min(3.5, mod3));

      var r3A = mod3 * z3A / 2, r3B = mod3 * z3B / 2, r3C = mod3 * z3C / 2;
      var r3D = mod3 * z3D / 2, r3E = mod3 * z3E / 2, r3F = mod3 * z3F / 2;
      var cy3 = 216;
      var tot3 = r3A * 2 + r3B + r3C + r3D + r3E + r3F * 2;
      var x3A = 304 - tot3 / 2 + r3A;
      var x3BC = x3A + r3A + r3B;
      var x3DE = x3BC + r3C + r3D;
      var x3F = x3DE + r3E + r3F;

      var th3A = b.t;
      var th3B = meshAngle(z3A, th3A, 0, z3B);
      var th3C = th3B;
      var th3D = meshAngle(z3C, th3C, 0, z3D);
      var th3E = th3D;
      var th3F = meshAngle(z3E, th3E, 0, z3F);

      // Plano 1 (atrás) → Plano 2 (meio) → Plano 3 (frente)
      drawGear(ctx, x3A, cy3, z3A, mod3, th3A, { color: T.primary, showPitch: true, T: T, alpha: 0.9 });
      drawGear(ctx, x3BC, cy3, z3B, mod3, th3B, { color: T.accent, showPitch: true, T: T, alpha: 0.8 });
      drawGear(ctx, x3BC, cy3, z3C, mod3, th3C, { color: T.ok, showPitch: true, T: T, opaque: true, shadow: true });
      drawGear(ctx, x3DE, cy3, z3D, mod3, th3D, { color: '#0284C7', showPitch: true, T: T, opaque: true, shadow: true });
      drawGear(ctx, x3DE, cy3, z3E, mod3, th3E, { color: '#7C3AED', showPitch: true, T: T, opaque: true, shadow: true });
      drawGear(ctx, x3F, cy3, z3F, mod3, th3F, { color: T.danger, showPitch: true, T: T, opaque: true, shadow: true });

      drawPitchPoint(ctx, x3A + r3A, cy3, 'P₁', T, T.primary);
      drawPitchPoint(ctx, x3BC + r3C, cy3, 'P₂', T, T.ok);
      drawPitchPoint(ctx, x3DE + r3E, cy3, 'P₃', T, '#7C3AED');

      drawLabelPill(ctx, 130, 382, 'E1: ' + b.nIn + ' rpm', T.primary, T, { font: '800 9.5px ui-monospace, monospace' });
      drawLabelPill(ctx, 260, 382, 'E2: ' + L.fmt(b.nIn / ti1, 0) + ' rpm', T.accent, T, { font: '800 9.5px ui-monospace, monospace' });
      drawLabelPill(ctx, 392, 382, 'E3: ' + L.fmt(b.nIn / (ti1 * ti2), 0) + ' rpm', '#0284C7', T, { font: '800 9.5px ui-monospace, monospace' });
      drawLabelPill(ctx, 520, 382, 'E4: ' + L.fmt(b.nIn / i3T, 1) + ' rpm', T.danger, T, { font: '800 9.5px ui-monospace, monospace' });

      // Corte axial dos 3 planos e 4 eixos
      var xp1 = 696, xp2 = 776, xp3 = 856;
      var ys = [116, 190, 264, 338];
      [xp1, xp2, xp3].forEach(function (xp, idx) {
        ctx.fillStyle = T.dark ? 'rgba(148,163,184,0.06)' : 'rgba(15,23,42,0.035)';
        ctx.fillRect(xp - 18, 78, 36, 286);
        ctx.fillStyle = T.textSec; ctx.font = '800 9px ui-monospace, monospace'; ctx.textAlign = 'center';
        ctx.fillText('P' + (idx + 1), xp, 88);
      });
      ys.forEach(function (yy, i) {
        ctx.fillStyle = T.dark ? '#475569' : '#CBD5E1'; ctx.strokeStyle = T.axis; ctx.lineWidth = 1.4;
        ctx.fillRect(654, yy - 4.5, 246, 9); ctx.strokeRect(654, yy - 4.5, 246, 9);
        drawBearing(ctx, 658, yy, T); drawBearing(ctx, 896, yy, T);
        ctx.fillStyle = T.textSec; ctx.font = '800 9.5px ui-monospace, monospace'; ctx.textAlign = 'right';
        ctx.fillText('E' + (i + 1), 646, yy + 3);
      });
      var ph3 = b.t * 18;
      drawAxialGearBox(ctx, xp1, ys[0], 20, 18, T.primary, ph3, T, 'A', 1);
      drawAxialGearBox(ctx, xp1, ys[1], 54, 18, T.accent, ph3, T, 'B', -1);
      drawAxialGearBox(ctx, xp2, ys[1], 20, 18, T.ok, ph3 / ti1, T, 'C', -1);
      drawAxialGearBox(ctx, xp2, ys[2], 54, 18, '#0284C7', ph3 / ti1, T, 'D', 1);
      drawAxialGearBox(ctx, xp3, ys[2], 20, 18, '#7C3AED', ph3 / (ti1 * ti2), T, 'E', 1);
      drawAxialGearBox(ctx, xp3, ys[3], 54, 18, T.danger, ph3 / (ti1 * ti2), T, 'F', -1);
      drawPitchPoint(ctx, xp1, ys[0] + 20, '', T, T.ok);
      drawPitchPoint(ctx, xp2, ys[1] + 20, '', T, T.ok);
      drawPitchPoint(ctx, xp3, ys[2] + 20, '', T, T.ok);
      drawLabelPill(ctx, 776, 386, '3 inversões ⇒ saída oposta (−)', T.danger, T, { font: '800 9.5px ui-monospace, monospace' });

      updateB4Kpis({ ratio: i3T, stages: 3, isub: 'i₁·i₂·i₃ (3 planos)', dir: 'sentido oposto (−)' });

    } else if (b.model === 'semfim') {
      var zEnt = Math.round(b.p1), zCor = Math.round(b.p2);
      var iW = zCor / zEnt;
      L.drawHeader(ctx, '4. Caixa de Redução • Rosca Sem-Fim + Coroa (90°)', 'i = Z_coroa / z_entr = ' + zCor + '/' + zEnt + ' = ' + L.fmt(iW, 1) + ':1', T, w);
      drawDivider(ctx, divX, 46, h - 18, T, 'VISTA SUPERIOR (90°)');

      // Coroa frontal engrenada na parte superior com a rosca sem-fim
      var modW = Math.min(200 / (zCor + 4), 6.2);
      modW = Math.max(3.2, modW);
      var rCor = modW * zCor / 2;
      var cxW = 304, cyW = 248;
      var thCor = b.t * (zEnt / zCor) * 2.1; // Coroa gira devagar!

      drawGear(ctx, cxW, cyW, zCor, modW, thCor, { color: T.accent, showPitch: true, T: T });

      // Rosca sem-fim horizontal acima da coroa (engrenada no topo!)
      var wy = cyW - rCor - 18;
      var wLen = 200, wH = 34;
      var wxL = cxW - wLen / 2;

      // Eixo da rosca sem-fim
      ctx.save();
      ctx.fillStyle = T.dark ? '#475569' : '#CBD5E1';
      ctx.strokeStyle = T.axis;
      ctx.lineWidth = 1.6;
      ctx.fillRect(wxL - 56, wy - 7, wLen + 112, 14);
      ctx.strokeRect(wxL - 56, wy - 7, wLen + 112, 14);
      drawBearing(ctx, wxL - 22, wy, T);
      drawBearing(ctx, wxL + wLen + 22, wy, T);

      // Corpo do parafuso sem-fim
      var gW = ctx.createLinearGradient(0, wy - wH / 2, 0, wy + wH / 2);
      if (T.dark) {
        gW.addColorStop(0, '#7C2D12'); gW.addColorStop(0.5, '#FB923C'); gW.addColorStop(1, '#7C2D12');
      } else {
        gW.addColorStop(0, '#7C2D12'); gW.addColorStop(0.45, '#FED7AA'); gW.addColorStop(1, '#9A3412');
      }
      ctx.fillStyle = gW;
      ctx.strokeStyle = T.primary;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(wxL, wy - wH / 2, wLen, wH, 4);
      ctx.fill();
      ctx.stroke();

      // Filetes helicoidais animados sincronizados à velocidade da coroa
      var toothPitchPx = TAU * rCor / zCor;
      var travelPx = (thCor * rCor) % toothPitchPx;
      ctx.save();
      ctx.beginPath();
      ctx.rect(wxL + 2, wy - wH / 2 - 4, wLen - 4, wH + 10);
      ctx.clip();
      var slope = 5 + zEnt * 2.5;
      for (var fx = wxL - toothPitchPx * 2 + travelPx; fx < wxL + wLen + toothPitchPx * 2; fx += toothPitchPx) {
        ctx.fillStyle = T.dark ? '#FDBA74' : '#9A3412';
        ctx.beginPath();
        ctx.moveTo(fx - 3.2, wy - wH / 2);
        ctx.lineTo(fx + 3.2, wy - wH / 2);
        ctx.lineTo(fx + slope + 3.2, wy + wH / 2 + 4);
        ctx.lineTo(fx + slope - 3.2, wy + wH / 2 + 4);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      ctx.restore();

      drawPitchPoint(ctx, cxW, cyW - rCor, '', T, T.ok);
      drawLabelPill(ctx, cxW + 52, cyW - rCor - 2, 'P (90°)', T.ok, T, { font: '800 9.5px ui-monospace, monospace', h: 16 });
      L.drawArrow(ctx, wxL - 44, wy - 28, wxL + 10, wy - 28, T.primary, 2.5, 'Sem-fim: ' + b.nIn + ' rpm', { offY: -11 });
      drawRotBadge(ctx, cxW, cyW, rCor * 0.56, false, T.accent, 'ω₂');

      var selfLock = iW >= 20 ? 'Auto-travante ✓' : 'Pode reverter';
      drawLabelPill(ctx, cxW, 392, 'Coroa (' + zCor + 'd): ' + L.fmt(b.nIn / iW, 1) + ' rpm • ' + selfLock, iW >= 20 ? T.ok : T.accent, T);

      // Vista superior esquemática (eixos ortogonais 90°)
      var tCx = 778, tCy = 216;
      // Eixo da coroa (vertical)
      ctx.fillStyle = T.dark ? '#475569' : '#CBD5E1'; ctx.strokeStyle = T.axis; ctx.lineWidth = 1.5;
      ctx.fillRect(tCx - 5, 108, 10, 214); ctx.strokeRect(tCx - 5, 108, 10, 214);
      drawBearing(ctx, tCx, 130, T); drawBearing(ctx, tCx, 302, T);
      // Coroa vista de cima (retângulo largo)
      drawAxialGearBox(ctx, tCx, tCy, 16, 128, T.accent, thCor * 18, T, 'COROA', 1);
      // Sem-fim vista de cima (horizontal cruzando 90° embaixo/acima)
      var wyTop = tCy + 34;
      ctx.fillStyle = T.dark ? '#475569' : '#CBD5E1';
      ctx.fillRect(654, wyTop - 5, 248, 10); ctx.strokeRect(654, wyTop - 5, 248, 10);
      drawBearing(ctx, 682, wyTop, T); drawBearing(ctx, 874, wyTop, T);
      ctx.fillStyle = rgbaHex(T.primary, 0.35); ctx.strokeStyle = T.primary; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(724, wyTop - 13, 108, 26, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = T.primary; ctx.font = '800 9.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('SEM-FIM (' + zEnt + ' entr.)', 778, wyTop + 3.5);
      // Símbolo de 90°
      ctx.strokeStyle = T.ok; ctx.lineWidth = 1.6;
      ctx.strokeRect(tCx + 6, wyTop - 18, 12, 12);
      ctx.fillStyle = T.ok; ctx.font = '800 10px ui-monospace, monospace';
      ctx.fillText('90°', tCx + 42, wyTop - 26);
      drawLabelPill(ctx, 778, 386, 'Saída ortogonal • alto torque', T.primary, T, { font: '800 9.5px ui-monospace, monospace' });

      updateB4Kpis({ ratio: iW, stages: 1, isub: zCor + ' / ' + zEnt + ' (' + selfLock + ')', dir: 'eixos a 90°' });

    } else if (b.model === 'planetario') {
      var zS = Math.round(b.p1), zP = Math.round(b.p2);
      var zR = zS + 2 * zP; // CONDIÇÃO GEOMÉTRICA EXATA
      var mode = b.plMode; // 'anel' | 'portador' | 'sol'
      var iPl, dirTxt, fixedLbl, inLbl, outLbl;
      var wS, wC, wR;

      // Velocidade de referência normalizada
      var baseW = b.t * 1.4;
      if (mode === 'anel') {
        // Anel fixo (ω_R = 0), Sol entrada, Portador saída
        iPl = 1 + zR / zS;
        wS = baseW; wR = 0; wC = baseW / iPl;
        dirTxt = 'MESMO sentido (+)'; fixedLbl = 'Anel fixo'; inLbl = 'Sol'; outLbl = 'Portador';
      } else if (mode === 'portador') {
        // Portador fixo (ω_C = 0), Sol entrada, Anel saída
        iPl = -zR / zS;
        wS = baseW; wC = 0; wR = -(zS / zR) * baseW;
        dirTxt = 'sentido oposto (−)'; fixedLbl = 'Portador fixo'; inLbl = 'Sol'; outLbl = 'Anel';
      } else {
        // Sol fixo (ω_S = 0), Portador entrada, Anel saída (multiplicadora!)
        iPl = zR / (zS + zR); // < 1 (overdrive)
        wC = baseW; wS = 0; wR = ((zS + zR) / zR) * baseW;
        dirTxt = 'MESMO sentido (mult.!)'; fixedLbl = 'Sol fixo'; inLbl = 'Portador'; outLbl = 'Anel';
      }

      L.drawHeader(
        ctx,
        '4. Caixa Planetária / Epicicloidal (' + fixedLbl + ')',
        inLbl + ' → ' + outLbl + ' • i = ' + L.fmt(Math.abs(iPl), 2) + ':1',
        T, w
      );
      drawDivider(ctx, divX, 46, h - 18, T, 'CORTE AXIAL (WILLIS)');

      var modP = Math.min(265 / (zR + 7), 4.6);
      modP = Math.max(2.3, modP);
      var rpS = modP * zS / 2, rpP = modP * zP / 2, rpR = modP * zR / 2;
      var rCarr = rpS + rpP;
      var cxP = 304, cyP = 224;

      // Anel interno (fase exata depende da paridade de zP)
      var ringOff = (zP % 2 === 0) ? 0 : Math.PI / zR;
      drawInternalRing(ctx, cxP, cyP, zR, modP, wR + ringOff, {
        color: T.danger, showPitch: true, T: T, locked: mode === 'anel'
      });

      // Portador (Carrier triangular conectando os 3 satélites)
      var nP = 3;
      var pCenters = [];
      for (var j = 0; j < nP; j++) {
        var psi = wC + (j * TAU) / nP;
        pCenters.push({ x: cxP + rCarr * Math.cos(psi), y: cyP + rCarr * Math.sin(psi), psi: psi });
      }
      ctx.save();
      ctx.strokeStyle = mode === 'portador' ? '#64748B' : T.ok;
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalAlpha = 0.25;
      ctx.beginPath();
      for (var k = 0; k < nP; k++) {
        ctx.moveTo(cxP, cyP);
        ctx.lineTo(pCenters[k].x, pCenters[k].y);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      // Sol central
      drawGear(ctx, cxP, cyP, zS, modP, wS, {
        color: T.primary, showPitch: true, T: T, locked: mode === 'sol'
      });

      // 3 Satélites sincronizados EXACTAMENTE com Sol e Anel simultaneamente!
      var thSrel = wS - wC;
      for (var p = 0; p < nP; p++) {
        var psiLocal = (p * TAU) / nP;
        var thPrel = (psiLocal + Math.PI) - Math.PI / zP + (zS / zP) * (psiLocal - thSrel);
        var thP = wC + thPrel;
        drawGear(ctx, pCenters[p].x, pCenters[p].y, zP, modP, thP, {
          color: T.accent, showPitch: true, T: T
        });
      }

      // Eixo central do portador
      ctx.fillStyle = mode === 'portador' ? '#64748B' : T.ok;
      ctx.beginPath(); ctx.arc(cxP, cyP, 4.5, 0, TAU); ctx.fill();

      drawLabelPill(ctx, cxP, 398, 'Sol ' + zS + 'd • 3× Sat. ' + zP + 'd • Anel ' + zR + 'd', T.textSec, T, { font: '800 10px ui-monospace, monospace' });

      // Esquema em corte axial (lado direito)
      var axX = 758, axY = 220;
      ctx.save();
      // Carcaça / anel (cima e baixo)
      ctx.fillStyle = rgbaHex(T.danger, 0.2); ctx.strokeStyle = T.danger; ctx.lineWidth = 2;
      ctx.fillRect(axX - 24, axY - 108, 48, 20); ctx.strokeRect(axX - 24, axY - 108, 48, 20);
      ctx.fillRect(axX - 24, axY + 88, 48, 20); ctx.strokeRect(axX - 24, axY + 88, 48, 20);
      // Satélites (cima e baixo)
      drawAxialGearBox(ctx, axX, axY - 58, 28, 36, T.accent, (wS - wC) * 18, T, 'Sat.', 1);
      drawAxialGearBox(ctx, axX, axY + 58, 28, 36, T.accent, (wS - wC) * 18, T, 'Sat.', -1);
      // Sol (centro)
      drawAxialGearBox(ctx, axX, axY, 28, 36, T.primary, wS * 18, T, 'Sol', 1);

      // Eixo do Sol (esquerda)
      ctx.fillStyle = mode === 'sol' ? '#64748B' : T.primary;
      ctx.fillRect(634, axY - 6, 106, 12);
      // Braço do Portador (direita)
      ctx.strokeStyle = mode === 'portador' ? '#64748B' : T.ok; ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(axX + 20, axY - 58); ctx.lineTo(axX + 40, axY - 58);
      ctx.lineTo(axX + 40, axY + 58); ctx.lineTo(axX + 20, axY + 58);
      ctx.moveTo(axX + 40, axY); ctx.lineTo(892, axY);
      ctx.stroke();
      // Ligação do Anel
      ctx.strokeStyle = mode === 'anel' ? '#64748B' : T.danger; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(axX + 24, axY - 98); ctx.lineTo(axX + 64, axY - 98);
      ctx.lineTo(axX + 64, axY + 98); ctx.lineTo(axX + 24, axY + 98);
      ctx.stroke();

      // Etiquetas claras (sem colisão com barras verticais)
      ctx.font = '800 9.5px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = mode === 'sol' ? T.textSec : T.primary;
      ctx.fillText('SOL (' + (mode === 'sol' ? 'FIXO' : 'ENTR.') + ')', 628, axY - 14);
      ctx.fillStyle = mode === 'portador' ? T.textSec : T.ok;
      ctx.fillText('PORTADOR', 832, axY - 22);
      ctx.fillText('(' + (mode === 'portador' ? 'FIXO' : mode === 'sol' ? 'ENTR.' : 'SAÍDA') + ')', 832, axY - 10);
      ctx.fillStyle = mode === 'anel' ? T.textSec : T.danger;
      ctx.textAlign = 'center';
      ctx.fillText('ANEL (' + (mode === 'anel' ? 'FIXO' : 'SAÍDA') + ')', axX, axY - 122);
      ctx.restore();

      drawLabelPill(ctx, axX, 386, 'ωR·ZR + ωS·ZS = ωC·(ZS+ZR)', T.primary, T, { font: '800 9.5px ui-monospace, monospace' });

      updateB4Kpis({
        ratio: iPl,
        stages: 1,
        isub: inLbl + ' → ' + outLbl + ' (' + fixedLbl + ')',
        dir: dirTxt
      });
    }

    L.wm(ctx, w, h);
  }

  function drawActive() {
    if (active === 'correia') drawB1();
    else if (active === 'eng') drawB2();
    else if (active === 'redutor') drawB3();
    else drawB4();
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    if (active === 'correia' && st.b1.run) {
      var v1 = st.b1.w1 * st.b1.r1;
      st.b1.t1 += st.b1.w1 * 0.16 * dt;
      st.b1.t2 += (st.b1.cruzada ? -1 : 1) * st.b1.w1 * (st.b1.r1 / st.b1.r2) * 0.16 * dt;
      st.b1.belt += v1 * 48 * dt;
      drawB1();
    } else if (active === 'eng' && st.b2.run) {
      st.b2.t1 += st.b2.w1 * 0.11 * dt;
      drawB2();
    } else if (active === 'redutor' && st.b3.run) {
      st.b3.t1 += 1.9 * dt;
      drawB3();
    } else if (active === 'caixas' && st.b4.run) {
      st.b4.t += 1.35 * dt;
      drawB4();
    }
    requestAnimationFrame(loop);
  }

  function bind(id, obj, k, onChg) {
    var e = document.getElementById(id);
    if (!e) return;
    e.addEventListener('input', function () {
      obj[k] = parseFloat(e.value);
      if (onChg) onChg();
      drawActive();
    });
  }

  function bindPlay(id, obj) {
    var b = document.getElementById(id);
    if (!b) return;
    b.addEventListener('click', function () {
      obj.run = !obj.run;
      b.textContent = obj.run ? '⏸ Pausar' : '▶ Girar';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    L.bindTabs(function (id) { active = id; drawActive(); });

    // Bancada 1
    bind('m6-b1-r1', st.b1, 'r1');
    bind('m6-b1-r2', st.b1, 'r2');
    bind('m6-b1-w1', st.b1, 'w1');
    var cz = document.getElementById('m6-b1-cruz');
    if (cz) cz.addEventListener('change', function () { st.b1.cruzada = cz.checked; drawB1(); });
    bindPlay('m6-b1-play', st.b1);

    // Bancada 2
    bind('m6-b2-n1', st.b2, 'n1');
    bind('m6-b2-n2', st.b2, 'n2');
    bind('m6-b2-w1', st.b2, 'w1');
    var prim2 = document.getElementById('m6-b2-prim');
    if (prim2) prim2.addEventListener('change', function () { st.b2.prim = prim2.checked; drawB2(); });
    bindPlay('m6-b2-play', st.b2);

    // Bancada 3
    bind('m6-b3-i1', st.b3, 'i1');
    bind('m6-b3-i2', st.b3, 'i2');
    bind('m6-b3-n', st.b3, 'nIn');
    var prim3 = document.getElementById('m6-b3-prim');
    if (prim3) prim3.addEventListener('change', function () { st.b3.prim = prim3.checked; drawB3(); });
    var v3 = document.getElementById('m6-b3-vista');
    if (v3) v3.addEventListener('click', function () {
      st.b3.vista = st.b3.vista === 'corte' ? 'sep' : 'corte';
      v3.textContent = st.b3.vista === 'corte' ? 'Vista: Frontal + Corte' : 'Vista: Estágios Separados';
      drawB3();
    });
    bindPlay('m6-b3-play', st.b3);

    // Bancada 4 — Caixas de Redução
    bind('m6-b4-p1', st.b4, 'p1');
    bind('m6-b4-p2', st.b4, 'p2');
    bind('m6-b4-p3', st.b4, 'p3');
    bind('m6-b4-n', st.b4, 'nIn');
    bind('m6-b4-eta', st.b4, 'eta');
    bindPlay('m6-b4-play', st.b4);

    document.querySelectorAll('[data-gb-model]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        st.b4.model = btn.getAttribute('data-gb-model');
        syncB4Controls();
        drawB4();
      });
    });

    document.querySelectorAll('[data-pl-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        st.b4.plMode = btn.getAttribute('data-pl-mode');
        document.querySelectorAll('[data-pl-mode]').forEach(function (b) {
          b.classList.toggle('ativo', b === btn);
        });
        drawB4();
      });
    });

    // Exportação PNG 2× em todas as 4 bancadas
    ['1', '2', '3', '4'].forEach(function (n) {
      var b = document.getElementById('m6-b' + n + '-png');
      if (b) b.addEventListener('click', function () { L.exportPng('cv-m6-b' + n, 'cdin-m6-lab' + n + '.png'); });
    });

    syncB4Controls();
    L.bindAnims(window.CDIN_ANIMS_M6);
    L.observeTheme(drawActive);
    drawActive();
    requestAnimationFrame(loop);
  });
})();
