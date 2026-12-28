/* =========================================================================
   CDIN — Central de Dinâmica • Motor Visual HiDPI v2 (Padrão Engenharia)
   • Eixos e grades com escalas arredondadas (niceTicks)
   • Gráficos multi-série, áreas sombreadas, cursores e projeções
   • Primitivas de Mecânica Clássica (hachuras, molas, pinos, cotas CAD,
     seções transversais 3D, vetores com halo anti-colisão)
   • Faixa de equação KaTeX ao vivo (L.setEq) abaixo de cada bancada
   • Suporte completo a tema Claro/Escuro e Modo Desafio sem spoilers
   ========================================================================= */
(function () {
  'use strict';

  var TAU = Math.PI * 2;
  var _eqCache = {};

  function fmt(n, c) {
    if (!isFinite(n)) return '—';
    var dec = c != null ? c : 1;
    var val = Math.abs(n) < Math.pow(10, -(dec + 1)) ? 0 : n;
    if (window.CFIS && typeof window.CFIS.fmtBr === 'function') return window.CFIS.fmtBr(val, dec);
    return Number(val).toFixed(dec).replace('.', ',');
  }

  // Formata número com sinal de menos tipográfico (−) e separador decimal BR
  function fmtS(n, c) {
    var s = fmt(n, c);
    return s.replace(/^-/, '−');
  }

  // Formata número para LaTeX (vírgula entre chaves para KaTeX)
  function fmtTex(n, c) {
    if (!isFinite(n)) return '—';
    var dec = c != null ? c : 1;
    var val = Math.abs(n) < Math.pow(10, -(dec + 1)) ? 0 : n;
    return Number(val).toFixed(dec).replace('.', '{,}');
  }

  function rgba(hex, a) {
    if (!hex) return 'rgba(154,52,18,' + a + ')';
    if (hex.indexOf('rgb') === 0) return hex;
    if (hex.charAt(0) !== '#') return hex;
    var h = hex.slice(1);
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var r = parseInt(h.slice(0, 2), 16);
    var g = parseInt(h.slice(2, 4), 16);
    var b = parseInt(h.slice(4, 6), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }

  function tema() {
    var t = (window.CFIS && typeof window.CFIS.temaCanvas === 'function')
      ? window.CFIS.temaCanvas()
      : null;
    if (t && t.bg) {
      if (!t.blue) t.blue = t.dark ? '#38BDF8' : '#0369A1';
      if (!t.violet) t.violet = t.dark ? '#A78BFA' : '#6D28D9';
      if (!t.card) t.card = t.dark ? '#17233B' : '#FFFFFF';
      if (!t.panel) t.panel = t.dark ? '#1B2945' : '#F8FAFC';
      if (!t.muted) t.muted = t.dark ? '#64748B' : '#94A3B8';
      return t;
    }
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return dark ? {
      dark: true,
      bg: '#131E33',
      card: '#17233B',
      panel: '#1B2945',
      gridMinor: 'rgba(148,163,184,0.10)',
      gridMajor: 'rgba(148,163,184,0.22)',
      axis: '#CBD5E1',
      text: '#F1F5F9',
      textSec: '#94A3B8',
      muted: '#64748B',
      primary: '#FB923C',
      accent: '#FBBF24',
      ok: '#4ADE80',
      danger: '#F87171',
      blue: '#38BDF8',
      violet: '#A78BFA',
      border: '#3B4F70'
    } : {
      dark: false,
      bg: '#FFFFFF',
      card: '#FFFFFF',
      panel: '#F8FAFC',
      gridMinor: 'rgba(148,163,184,0.17)',
      gridMajor: 'rgba(100,116,139,0.27)',
      axis: '#334155',
      text: '#0F172A',
      textSec: '#475569',
      muted: '#94A3B8',
      primary: '#9A3412',
      accent: '#D97706',
      ok: '#15803D',
      danger: '#DC2626',
      blue: '#0369A1',
      violet: '#6D28D9',
      border: '#CBD5E1'
    };
  }

  /* -----------------------------------------------------------------------
     RENDERIZADOR MATEMÁTICO NATIVO EM CANVAS (subscritos, sobrescritos & √)
     Elimina underscores "_" literais e desenha barra horizontal (vinculum)
     completa sobre o radicando em qualquer √(...)!
     ----------------------------------------------------------------------- */
  function _hasRichMath(s) {
    return typeof s === 'string' && (s.indexOf('_') >= 0 || s.indexOf('^') >= 0 || s.indexOf('√(') >= 0);
  }

  function _parseFontSize(fontStr) {
    var m = /(\d+(?:\.\d+)?)px/.exec(fontStr || '');
    return m ? parseFloat(m[1]) : 12;
  }

  function _scaledFont(fontStr, scale) {
    return String(fontStr || '12px sans-serif').replace(/(\d+(?:\.\d+)?)px/, function (_, n) {
      return Math.max(6.5, parseFloat(n) * scale).toFixed(1) + 'px';
    });
  }

  function _parseMathTokens(str) {
    var s = String(str || '');
    var tokens = [];
    var i = 0, buf = '';
    function flush() { if (buf) { tokens.push({ t: 'txt', v: buf }); buf = ''; } }
    while (i < s.length) {
      var ch = s[i];
      // Raiz quadrada com barra horizontal √(...)
      if (ch === '√' && s[i + 1] === '(') {
        flush();
        var depth = 0, j = i + 1;
        while (j < s.length) {
          if (s[j] === '(') depth++;
          else if (s[j] === ')') { depth--; if (depth === 0) break; }
          j++;
        }
        if (depth === 0) {
          tokens.push({ t: 'sqrt', inner: _parseMathTokens(s.slice(i + 2, j)) });
          i = j + 1;
          continue;
        }
      }
      // Subscrito _... ou _{...}
      if (ch === '_' && i > 0 && /[^\s=+\-*/·•(,]/.test(s[i - 1]) && i + 1 < s.length) {
        var subStr = '', end = i + 1;
        if (s[i + 1] === '{') {
          var cb = s.indexOf('}', i + 2);
          if (cb > i + 1) { subStr = s.slice(i + 2, cb); end = cb + 1; }
        } else {
          while (end < s.length && /[A-Za-zÀ-ÿ0-9τθαβγΔωμρσπ⊥∥,'′]/.test(s[end])) {
            if (s[end] === ',' && (end + 1 >= s.length || !/[A-Za-zÀ-ÿ0-9]/.test(s[end + 1]))) break;
            end++;
          }
          subStr = s.slice(i + 1, end);
        }
        if (subStr) {
          flush();
          tokens.push({ t: 'sub', v: subStr });
          i = end;
          continue;
        }
      }
      // Sobrescrito ^... ou ^{...}
      if (ch === '^' && i > 0 && i + 1 < s.length) {
        var supStr = '', endS = i + 1;
        if (s[i + 1] === '{') {
          var cbS = s.indexOf('}', i + 2);
          if (cbS > i + 1) { supStr = s.slice(i + 2, cbS); endS = cbS + 1; }
        } else {
          while (endS < s.length && /[A-Za-z0-9+\-−']/.test(s[endS])) endS++;
          supStr = s.slice(i + 1, endS);
        }
        if (supStr) {
          flush();
          tokens.push({ t: 'sup', v: supStr });
          i = endS;
          continue;
        }
      }
      buf += ch;
      i++;
    }
    flush();
    return tokens;
  }

  function _measureTokens(ctx, tokens, baseFont, origMeasure) {
    var fs = _parseFontSize(baseFont);
    var subFont = _scaledFont(baseFont, 0.72);
    var total = 0;
    for (var i = 0; i < tokens.length; i++) {
      var tk = tokens[i];
      if (tk.t === 'txt') {
        ctx.font = baseFont;
        total += origMeasure.call(ctx, tk.v).width;
      } else if (tk.t === 'sub' || tk.t === 'sup') {
        ctx.font = subFont;
        total += origMeasure.call(ctx, tk.v).width + 0.5;
      } else if (tk.t === 'sqrt') {
        var innerW = _measureTokens(ctx, tk.inner, baseFont, origMeasure);
        total += fs * 0.68 + innerW + 3;
      }
    }
    ctx.font = baseFont;
    return total;
  }

  function _drawTokens(ctx, tokens, x, baseY, baseFont, origFill, origStroke, origMeasure, isStroke) {
    var fs = _parseFontSize(baseFont);
    var subFont = _scaledFont(baseFont, 0.72);
    var cx = x;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    for (var i = 0; i < tokens.length; i++) {
      var tk = tokens[i];
      if (tk.t === 'txt') {
        ctx.font = baseFont;
        if (isStroke) origStroke.call(ctx, tk.v, cx, baseY);
        else origFill.call(ctx, tk.v, cx, baseY);
        cx += origMeasure.call(ctx, tk.v).width;
      } else if (tk.t === 'sub') {
        ctx.font = subFont;
        var sy = baseY + fs * 0.24;
        if (isStroke) origStroke.call(ctx, tk.v, cx, sy);
        else origFill.call(ctx, tk.v, cx, sy);
        cx += origMeasure.call(ctx, tk.v).width + 0.5;
      } else if (tk.t === 'sup') {
        ctx.font = subFont;
        var uy = baseY - fs * 0.36;
        if (isStroke) origStroke.call(ctx, tk.v, cx, uy);
        else origFill.call(ctx, tk.v, cx, uy);
        cx += origMeasure.call(ctx, tk.v).width + 0.5;
      } else if (tk.t === 'sqrt') {
        var radW = fs * 0.68;
        var innerW = _measureTokens(ctx, tk.inner, baseFont, origMeasure);
        var topY = baseY - fs * 0.92;
        var botY = baseY + fs * 0.14;
        if (!isStroke) {
          ctx.save();
          ctx.strokeStyle = ctx.fillStyle;
          ctx.lineWidth = Math.max(1.2, fs * 0.095);
          ctx.lineJoin = 'round';
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(cx + fs * 0.05, baseY - fs * 0.32);
          ctx.lineTo(cx + fs * 0.22, baseY - fs * 0.38);
          ctx.lineTo(cx + fs * 0.38, botY);
          ctx.lineTo(cx + radW * 0.88, topY);
          ctx.lineTo(cx + radW + innerW + 2, topY);
          ctx.stroke();
          ctx.restore();
        }
        cx += radW;
        cx = _drawTokens(ctx, tk.inner, cx, baseY, baseFont, origFill, origStroke, origMeasure, isStroke);
        cx += 3;
      }
    }
    ctx.font = baseFont;
    return cx;
  }

  function _wrapCtxMath(ctx) {
    if (!ctx || ctx.__cdinMathWrapped) return ctx;
    var proto = Object.getPrototypeOf(ctx);
    var origFill = proto && proto.fillText ? proto.fillText : ctx.fillText;
    var origStroke = proto && proto.strokeText ? proto.strokeText : ctx.strokeText;
    var origMeasure = proto && proto.measureText ? proto.measureText : ctx.measureText;
    if (typeof origFill !== 'function' || typeof origMeasure !== 'function') return ctx;
    var guard = false;

    ctx.measureText = function (text) {
      var s = String(text == null ? '' : text);
      if (guard || !_hasRichMath(s)) return origMeasure.call(this, s);
      guard = true;
      try {
        var bf = this.font;
        var w = _measureTokens(this, _parseMathTokens(s), bf, origMeasure);
        this.font = bf;
        return { width: w };
      } finally { guard = false; }
    };

    function drawRich(target, text, x, y, isStroke) {
      var s = String(text == null ? '' : text);
      if (guard || !_hasRichMath(s)) {
        return isStroke ? origStroke.call(target, s, x, y) : origFill.call(target, s, x, y);
      }
      guard = true;
      try {
        var bf = target.font, al = target.textAlign, bl = target.textBaseline;
        var fs = _parseFontSize(bf);
        var tokens = _parseMathTokens(s);
        var w = _measureTokens(target, tokens, bf, origMeasure);
        var xStart = al === 'center' ? x - w / 2 : (al === 'right' ? x - w : x);
        var baseY = bl === 'middle' ? y + fs * 0.34 : (bl === 'top' ? y + fs * 0.84 : (bl === 'bottom' ? y - fs * 0.14 : y));
        _drawTokens(target, tokens, xStart, baseY, bf, origFill, origStroke, origMeasure, isStroke);
        target.font = bf; target.textAlign = al; target.textBaseline = bl;
      } finally { guard = false; }
    }

    ctx.fillText = function (text, x, y) { return drawRich(this, text, x, y, false); };
    ctx.strokeText = function (text, x, y) { return drawRich(this, text, x, y, true); };
    ctx.__cdinMathWrapped = true;
    return ctx;
  }

  function setupCanvas(id, lw, lh) {
    var c = document.getElementById(id);
    if (!c) return null;
    lw = lw || 960;
    lh = lh || 400;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (c.width !== Math.round(lw * dpr) || c.height !== Math.round(lh * dpr)) {
      c.width = Math.round(lw * dpr);
      c.height = Math.round(lh * dpr);
    }
    var ctx = _wrapCtxMath(c.getContext('2d'));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var T = tema();
    // Fundo sutil com leve profundidade técnica
    ctx.fillStyle = T.dark ? '#111B2E' : '#F8FAFC';
    ctx.fillRect(0, 0, lw, lh);
    return { ctx: ctx, w: lw, h: lh, canvas: c, T: T };
  }

  function wm(ctx, w, h) {
    if (window.CFIS && typeof window.CFIS.desenharMarcaDagua === 'function') {
      window.CFIS.desenharMarcaDagua(ctx, w, h);
    }
  }

  function drawSky(ctx, w, gy, T) {
    var g = ctx.createLinearGradient(0, 0, 0, gy);
    if (T.dark) {
      g.addColorStop(0, '#0F172A');
      g.addColorStop(1, '#1A2742');
    } else {
      g.addColorStop(0, '#FFF7ED');
      g.addColorStop(1, '#F1F5F9');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, gy);
  }

  function drawHeader(ctx, title, subtitle, T, w) {
    w = w || 960;
    ctx.save();
    // Filete superior cobre elegante
    ctx.fillStyle = T.primary;
    ctx.fillRect(0, 0, w, 3);
    ctx.fillStyle = T.primary;
    ctx.font = '800 14.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(title, 24, 26);
    if (subtitle) {
      ctx.fillStyle = T.textSec;
      ctx.font = '600 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(subtitle, w - 22, 26);
    }
    ctx.strokeStyle = rgba(T.border, 0.7);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(22, 34);
    ctx.lineTo(w - 22, 34);
    ctx.stroke();
    ctx.restore();
  }

  function drawPanel(ctx, x, y, w, h, title, T, opts) {
    var o = opts || {};
    ctx.save();
    if (!o.noShadow) {
      ctx.shadowColor = T.dark ? 'rgba(0,0,0,0.34)' : 'rgba(15,23,42,0.06)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 2;
    }
    ctx.fillStyle = o.bg || T.card;
    ctx.strokeStyle = o.border || T.border;
    ctx.lineWidth = o.lineWidth || 1.25;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, o.radius != null ? o.radius : 12);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.stroke();
    if (title) {
      ctx.fillStyle = o.titleColor || T.primary;
      ctx.font = '800 12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(title, x + 14, y + 20);
      if (o.subtitle) {
        ctx.fillStyle = T.textSec;
        ctx.font = '600 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.textAlign = 'right';
        ctx.fillText(o.subtitle, x + w - 14, y + 20);
      }
      ctx.strokeStyle = rgba(T.border, 0.55);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 12, y + 27);
      ctx.lineTo(x + w - 12, y + 27);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBadge(ctx, x, y, text, color, bg, align, font) {
    ctx.save();
    ctx.font = font || '800 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    var tw = ctx.measureText(text).width;
    var pw = tw + 12, ph = 19;
    var bx = align === 'left' ? x : (align === 'right' ? x - pw : x - pw / 2);
    var by = y - ph / 2;
    ctx.fillStyle = bg || rgba(color, 0.14);
    ctx.strokeStyle = rgba(color, 0.45);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.roundRect(bx, by, pw, ph, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + pw / 2, y + 0.5);
    ctx.restore();
  }

  function drawHatch(ctx, x, y, w, h, dir, T) {
    ctx.save();
    ctx.fillStyle = T.dark ? '#1E293B' : '#E2E8F0';
    ctx.fillRect(x, y, w, h);
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.strokeStyle = T.dark ? 'rgba(148,163,184,0.28)' : 'rgba(71,85,105,0.34)';
    ctx.lineWidth = 1.2;
    var step = 8, i;
    if (dir === 'v') {
      for (i = -h; i < w + h; i += step) {
        ctx.beginPath(); ctx.moveTo(x + i, y); ctx.lineTo(x + i + h, y + h); ctx.stroke();
      }
    } else {
      for (i = -h; i < w + h; i += step) {
        ctx.beginPath(); ctx.moveTo(x + i, y + h); ctx.lineTo(x + i + h, y); ctx.stroke();
      }
    }
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = T.axis;
    ctx.lineWidth = 2;
    if (dir === 'v') {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.stroke();
    } else if (dir === 'top') {
      ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
    }
    ctx.restore();
  }

  function drawPin(ctx, x, y, r, T, color) {
    r = r || 9;
    ctx.save();
    ctx.fillStyle = T.dark ? '#0F172A' : '#FFFFFF';
    ctx.strokeStyle = color || T.axis;
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = color || T.axis;
    ctx.beginPath(); ctx.arc(x, y, Math.max(2.5, r * 0.36), 0, TAU); ctx.fill();
    ctx.restore();
  }

  function drawSpring(ctx, x1, y1, x2, y2, coils, amp, color, lw) {
    coils = coils || 8;
    amp = amp || 7;
    var dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    if (len < 12) return;
    var ux = dx / len, uy = dy / len;
    var nx = -uy, ny = ux;
    var lead = Math.min(10, len * 0.14);
    var body = len - 2 * lead;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw || 2.2;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 + ux * lead, y1 + uy * lead);
    for (var i = 0; i < coils; i++) {
      var u = (i + 0.5) / coils;
      var side = i % 2 === 0 ? 1 : -1;
      var px = x1 + ux * (lead + u * body) + nx * side * amp;
      var py = y1 + uy * (lead + u * body) + ny * side * amp;
      ctx.lineTo(px, py);
    }
    ctx.lineTo(x2 - ux * lead, y2 - uy * lead);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function drawDim(ctx, x1, y1, x2, y2, label, color, T, opts) {
    var o = opts || {};
    var dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    if (len < 8) return;
    var ang = Math.atan2(dy, dx), head = 6.5;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = o.lw || 1.5;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    // Setas nas duas pontas
    [[x1, y1, ang + Math.PI], [x2, y2, ang]].forEach(function (pt) {
      var px = pt[0], py = pt[1], a = pt[2];
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px - head * Math.cos(a - 0.42), py - head * Math.sin(a - 0.42));
      ctx.lineTo(px - head * Math.cos(a + 0.42), py - head * Math.sin(a + 0.42));
      ctx.closePath();
      ctx.fill();
    });
    if (o.ticks !== false) {
      var nx = -Math.sin(ang) * 5, ny = Math.cos(ang) * 5;
      ctx.beginPath();
      ctx.moveTo(x1 - nx, y1 - ny); ctx.lineTo(x1 + nx, y1 + ny);
      ctx.moveTo(x2 - nx, y2 - ny); ctx.lineTo(x2 + nx, y2 + ny);
      ctx.stroke();
    }
    if (label) {
      var mx = (x1 + x2) / 2 + (o.offX || 0);
      var my = (y1 + y2) / 2 + (o.offY || 0);
      ctx.font = o.font || '800 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      var tw = ctx.measureText(label).width;
      ctx.fillStyle = o.bg || T.card;
      ctx.fillRect(mx - tw / 2 - 4, my - 7.5, tw + 8, 15);
      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, mx, my);
    }
    ctx.restore();
  }

  function drawAngleArc(ctx, cx, cy, r, a1, a2, label, color, T, ccw) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = rgba(color, 0.14);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a1, a2, !!ccw);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, r, a1, a2, !!ccw);
    ctx.stroke();
    if (label) {
      var diff = a2 - a1;
      if (ccw && diff > 0) diff -= TAU;
      if (!ccw && diff < 0) diff += TAU;
      var am = a1 + diff / 2;
      ctx.fillStyle = color;
      ctx.font = '800 11px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, cx + (r + 15) * Math.cos(am), cy + (r + 15) * Math.sin(am));
    }
    ctx.restore();
  }

  // Cálculo de ticks arredondados (1, 2, 2.5, 5 × 10^n)
  function niceStep(range, targetTicks) {
    targetTicks = targetTicks || 5;
    if (!isFinite(range) || range <= 0) return 1;
    var raw = range / targetTicks;
    var mag = Math.pow(10, Math.floor(Math.log10(raw)));
    var norm = raw / mag;
    var mult = norm <= 1.1 ? 1 : norm <= 2.2 ? 2 : norm <= 3.1 ? 2.5 : norm <= 5.5 ? 5 : 10;
    return mult * mag;
  }

  function niceTicks(min, max, targetTicks) {
    if (!isFinite(min) || !isFinite(max)) return { min: 0, max: 10, step: 2, ticks: [0, 2, 4, 6, 8, 10] };
    if (Math.abs(max - min) < 1e-9) { min -= 1; max += 1; }
    var step = niceStep(max - min, targetTicks || 5);
    var lo = Math.floor(min / step) * step;
    var hi = Math.ceil(max / step) * step;
    var ticks = [];
    var guard = 0;
    for (var v = lo; v <= hi + step * 1e-6 && guard < 30; v += step, guard++) {
      ticks.push(Math.abs(v) < step * 1e-9 ? 0 : v);
    }
    return { min: lo, max: hi, step: step, ticks: ticks };
  }

  function tickDecimals(step) {
    if (step >= 1) return 0;
    return Math.min(3, Math.max(1, -Math.floor(Math.log10(step))));
  }

  function drawGrid(ctx, x, y, w, h, nx, ny, T) {
    ctx.save();
    ctx.strokeStyle = T.gridMinor;
    ctx.lineWidth = 1;
    var i;
    for (i = 0; i <= nx; i++) {
      var gx = x + (i / nx) * w;
      ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke();
    }
    for (i = 0; i <= ny; i++) {
      var gy = y + (i / ny) * h;
      ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke();
    }
    ctx.strokeStyle = rgba(T.border, 0.85);
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, w, h);
    ctx.restore();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width, label, opts) {
    var o = opts || {};
    var dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    if (len < 4) return;
    var ang = Math.atan2(dy, dx), head = o.head || Math.min(11, Math.max(7, len * 0.25));
    var T = o.T || tema();
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width || 2.8;
    ctx.lineCap = 'round';
    if (o.dash) ctx.setLineDash(o.dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2 - head * 0.58 * Math.cos(ang), y2 - head * 0.58 * Math.sin(ang));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.40), y2 - head * Math.sin(ang - 0.40));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.40), y2 - head * Math.sin(ang + 0.40));
    ctx.closePath();
    ctx.fill();
    if (label) {
      ctx.font = o.font || '800 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = o.align || 'center';
      ctx.textBaseline = 'middle';
      var base = o.at === 'tip' ? 0.96 : (o.at === 'start' ? 0.1 : 0.52);
      var lx = x1 + dx * base + (o.offX || 0);
      var ly = y1 + dy * base + (o.offY != null ? o.offY : -14);
      ctx.lineWidth = 4.2;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = T.dark ? 'rgba(19,30,51,0.92)' : 'rgba(255,255,255,0.94)';
      ctx.strokeText(label, lx, ly);
      ctx.fillStyle = o.labelColor || color;
      ctx.fillText(label, lx, ly);
    }
    ctx.restore();
  }

  function drawCurvedArrow(ctx, cx, cy, r, a1, a2, color, ccw, label, lw) {
    var T = tema();
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw || 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, r, a1, a2, !!ccw);
    ctx.stroke();
    var tx = cx + r * Math.cos(a2), ty = cy + r * Math.sin(a2);
    var tang = a2 + (ccw ? -Math.PI / 2 : Math.PI / 2);
    var head = 8.5;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(tx - head * Math.cos(tang - 0.44), ty - head * Math.sin(tang - 0.44));
    ctx.lineTo(tx - head * Math.cos(tang + 0.44), ty - head * Math.sin(tang + 0.44));
    ctx.closePath();
    ctx.fill();
    if (label) {
      var diff = a2 - a1;
      if (ccw && diff > 0) diff -= TAU;
      if (!ccw && diff < 0) diff += TAU;
      var am = a1 + diff / 2;
      var lx = cx + (r + 16) * Math.cos(am), ly = cy + (r + 16) * Math.sin(am);
      ctx.font = '800 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = T.dark ? 'rgba(19,30,51,0.9)' : 'rgba(255,255,255,0.94)';
      ctx.strokeText(label, lx, ly);
      ctx.fillStyle = color;
      ctx.fillText(label, lx, ly);
    }
    ctx.restore();
  }

  function drawRoad(ctx, x, y, w, h, T) {
    ctx.save();
    var g = ctx.createLinearGradient(0, y, 0, y + h);
    if (T.dark) {
      g.addColorStop(0, '#1E293B'); g.addColorStop(1, '#162032');
    } else {
      g.addColorStop(0, '#E2E8F0'); g.addColorStop(1, '#CBD5E1');
    }
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = T.dark ? '#334155' : '#64748B';
    ctx.fillRect(x, y, w, 2.5);
    ctx.fillRect(x, y + h - 2.5, w, 2.5);
    if (h >= 18) {
      ctx.strokeStyle = T.dark ? 'rgba(241,245,249,0.22)' : 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([14, 12]);
      ctx.beginPath();
      ctx.moveTo(x + 8, y + h / 2);
      ctx.lineTo(x + w - 8, y + h / 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  function drawCar(ctx, x, y, color, label, dir, T) {
    ctx.save();
    ctx.translate(x, y);
    if (dir < 0) ctx.scale(-1, 1);
    ctx.fillStyle = T && T.dark ? 'rgba(0,0,0,0.35)' : 'rgba(15,23,42,0.18)';
    ctx.beginPath(); ctx.ellipse(0, 12.5, 27, 4.2, 0, 0, TAU); ctx.fill();
    // Carroceria estilizada
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(-26, -5, 52, 14, [4, 7, 3, 3]);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-16, -5);
    ctx.lineTo(-10, -16);
    ctx.lineTo(10, -16);
    ctx.lineTo(17, -5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 1;
    ctx.stroke();
    // Janelas
    ctx.fillStyle = T && T.dark ? '#38BDF8' : '#E0F2FE';
    ctx.globalAlpha = 0.88;
    ctx.beginPath();
    ctx.moveTo(-12, -6); ctx.lineTo(-8, -13.5); ctx.lineTo(-1, -13.5); ctx.lineTo(-1, -6);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(1.5, -6); ctx.lineTo(1.5, -13.5); ctx.lineTo(8.5, -13.5); ctx.lineTo(13, -6);
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
    // Farol + lanterna traseira
    ctx.fillStyle = '#FEF08A'; ctx.fillRect(22, -1, 4, 5);
    ctx.fillStyle = '#EF4444'; ctx.fillRect(-26, -1, 3, 5);
    [-14, 14].forEach(function (wx) {
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(wx, 10.5, 5.8, 0, TAU); ctx.fill();
      ctx.fillStyle = '#CBD5E1'; ctx.beginPath(); ctx.arc(wx, 10.5, 2.4, 0, TAU); ctx.fill();
    });
    if (dir < 0) ctx.scale(-1, 1);
    if (label) {
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 9.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 0, 2.5);
    }
    ctx.restore();
  }

  function drawBlock(ctx, x, y, w, h, color, label, T, opts) {
    var o = opts || {};
    ctx.save();
    ctx.fillStyle = T.dark ? 'rgba(0,0,0,0.34)' : 'rgba(15,23,42,0.14)';
    ctx.beginPath(); ctx.roundRect(x + 2.5, y + 3.5, w, h, o.radius || 6); ctx.fill();
    var g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, color);
    g.addColorStop(1, rgba(color, 0.85));
    ctx.fillStyle = g;
    ctx.strokeStyle = T.dark ? 'rgba(255,255,255,0.28)' : 'rgba(15,23,42,0.22)';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, o.radius || 6); ctx.fill(); ctx.stroke();
    // Reflexo superior
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.beginPath(); ctx.roundRect(x + 2, y + 2, w - 4, Math.min(7, h * 0.25), 3); ctx.fill();
    if (label) {
      ctx.fillStyle = '#FFFFFF';
      ctx.font = o.font || '800 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x + w / 2, y + h / 2 + 0.5);
    }
    ctx.restore();
  }

  function drawWheel(ctx, cx, cy, R, ang, color, teeth, lbl, T) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    // Sombra suave
    ctx.save();
    ctx.shadowColor = T.dark ? 'rgba(0,0,0,0.4)' : 'rgba(15,23,42,0.14)';
    ctx.shadowBlur = 7; ctx.shadowOffsetY = 2;
    ctx.fillStyle = T.dark ? '#1E293B' : rgba(color, 0.12);
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = color; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.stroke();
    if (teeth) {
      var n = Math.max(10, Math.round(R * 0.42));
      ctx.fillStyle = color;
      for (var i = 0; i < n; i++) {
        ctx.save();
        ctx.rotate((i / n) * TAU);
        ctx.fillRect(R - 1, -3, 5.5, 6);
        ctx.restore();
      }
    }
    // Anel interno + 4 raios
    if (R > 16) {
      ctx.strokeStyle = rgba(color, 0.30);
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, R * 0.78, 0, TAU); ctx.stroke();
      for (var s = 0; s < 4; s++) {
        var sa = (s * Math.PI) / 2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(sa) * (R - 4), Math.sin(sa) * (R - 4)); ctx.stroke();
      }
    }
    // Marca de referência de fase
    ctx.strokeStyle = color; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(R - 3, 0); ctx.stroke();
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(R * 0.62, 0, Math.max(2.8, R * 0.085), 0, TAU); ctx.fill();
    ctx.fillStyle = T.dark ? '#0F172A' : '#FFFFFF';
    ctx.strokeStyle = T.axis; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, Math.max(4, R * 0.14), 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();
    if (lbl) {
      ctx.save();
      ctx.fillStyle = color;
      ctx.font = '800 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(lbl, cx, cy + R + 19);
      ctx.restore();
    }
  }

  // Seções transversais com sombreamento 3D para M7 (esfera, disco, casca, anel)
  function drawCrossSection(ctx, cx, cy, R, ang, color, kind, T) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    if (kind === 'esfera') {
      var rg = ctx.createRadialGradient(-R * 0.32, -R * 0.32, R * 0.08, 0, 0, R);
      rg.addColorStop(0, T.dark ? '#FFFFFF' : '#FFFFFF');
      rg.addColorStop(0.28, rgba(color, 0.78));
      rg.addColorStop(1, color);
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill();
      ctx.strokeStyle = rgba(color, 0.9); ctx.lineWidth = 2; ctx.stroke();
      // Meridiano girando
      ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(0, 0, R * 0.38, R - 1, 0, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-R + 2, 0); ctx.lineTo(R - 2, 0); ctx.stroke();
    } else if (kind === 'disco') {
      ctx.fillStyle = T.dark ? '#1E293B' : rgba(color, 0.22);
      ctx.strokeStyle = color; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill(); ctx.stroke();
      // Raios + marca de fase
      ctx.strokeStyle = rgba(color, 0.45); ctx.lineWidth = 1.6;
      for (var i = 0; i < 6; i++) {
        var a = i * TAU / 6;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(R * Math.cos(a), R * Math.sin(a)); ctx.stroke();
      }
      ctx.strokeStyle = color; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(R - 2, 0); ctx.stroke();
      ctx.fillStyle = color; ctx.beginPath(); ctx.arc(R * 0.6, 0, 3.2, 0, TAU); ctx.fill();
    } else if (kind === 'casca') {
      ctx.strokeStyle = color; ctx.lineWidth = Math.max(4, R * 0.16);
      ctx.beginPath(); ctx.arc(0, 0, R - Math.max(2, R * 0.08), 0, TAU); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.arc(0, 0, R - Math.max(2, R * 0.08), 0, TAU); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = color; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(R - 3, 0); ctx.stroke();
    } else if (kind === 'ciloco') {
      // Cilindro oco de parede espessa (R_i = 0,6 R -> I = 0,68 MR²)
      var ri = R * 0.6;
      ctx.fillStyle = rgba(color, T.dark ? 0.34 : 0.24);
      ctx.strokeStyle = color; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, TAU);
      ctx.arc(0, 0, ri, 0, TAU, true);
      ctx.fill('evenodd');
      ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, ri, 0, TAU); ctx.stroke();
      ctx.strokeStyle = color; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(ri, 0); ctx.lineTo(R - 1, 0); ctx.stroke();
    } else if (kind === 'barra') {
      // Barra delgada girando pelo centro (L = 2R)
      ctx.fillStyle = rgba(color, 0.85);
      ctx.strokeStyle = color; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-R, -4.5, R * 2, 9, 3); ctx.fill(); ctx.stroke();
    } else {
      // Anel fino (aro)
      ctx.strokeStyle = color; ctx.lineWidth = Math.max(5.5, R * 0.24);
      ctx.beginPath(); ctx.arc(0, 0, R - Math.max(2.7, R * 0.12), 0, TAU); ctx.stroke();
      ctx.fillStyle = T.bg;
      ctx.beginPath(); ctx.arc(0, 0, R * 0.72, 0, TAU); ctx.fill();
      ctx.strokeStyle = rgba(color, 0.55); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(R - 3, 0); ctx.stroke();
      ctx.fillStyle = color; ctx.beginPath(); ctx.arc(R * 0.85, 0, 3.2, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = T.dark ? '#0F172A' : '#FFFFFF';
    ctx.strokeStyle = T.axis; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(0, 0, Math.max(3, R * 0.12), 0, TAU); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  /* -----------------------------------------------------------------------
     GRÁFICO PADRÃO ENGENHARIA (drawPlot v2)
     Suporta:
       • ticks arredondados automáticos nos eixos X e Y (niceTicks)
       • xs[] ou xMin / xMax
       • múltiplas séries (opts.series: [{vals, xs, color, fill, dash, width, label}])
       • card arredondado de fundo (opts.card !== false)
       • linhas de referência (hLines / vLines)
       • cursor/ponto ativo (opts.cursorX) com linhas tracejadas até os eixos
     ----------------------------------------------------------------------- */
  function drawPlot(ctx, x, y, w, h, opts) {
    var T = opts.T || tema();
    var series = opts.series || [{
      vals: opts.vals || [0],
      xs: opts.xs || null,
      color: opts.color || T.primary,
      fill: opts.fill || null,
      width: opts.lineWidth || 2.6,
      dash: opts.dash || null,
      label: opts.seriesLabel || null
    }];

    // Intervalo Y
    var rawMin = opts.min, rawMax = opts.max;
    if (rawMin == null || rawMax == null) {
      var mn = Infinity, mx = -Infinity;
      series.forEach(function (s) {
        (s.vals || []).forEach(function (v) {
          if (isFinite(v)) { if (v < mn) mn = v; if (v > mx) mx = v; }
        });
      });
      if (!isFinite(mn)) { mn = 0; mx = 1; }
      if (opts.includeZero !== false) { mn = Math.min(mn, 0); mx = Math.max(mx, 0); }
      if (Math.abs(mx - mn) < 1e-6) { mn -= 1; mx += 1; }
      var pad = (mx - mn) * 0.08;
      if (rawMin == null) rawMin = mn - (mn === 0 && opts.includeZero !== false ? 0 : pad);
      if (rawMax == null) rawMax = mx + pad;
    }

    var yInfo = opts.exactY
      ? { min: rawMin, max: rawMax, step: niceStep(rawMax - rawMin, opts.ny || 4), ticks: [] }
      : niceTicks(rawMin, rawMax, opts.ny || 4);
    if (opts.exactY) {
      var nyE = opts.ny || 4;
      for (var k = 0; k <= nyE; k++) yInfo.ticks.push(rawMin + (k / nyE) * (rawMax - rawMin));
    }

    var xMin = opts.xMin != null ? opts.xMin : 0;
    var xMax = opts.xMax;
    if (xMax == null) {
      if (series[0] && series[0].xs && series[0].xs.length) {
        xMin = series[0].xs[0];
        xMax = series[0].xs[series[0].xs.length - 1];
      } else {
        xMax = Math.max(1, (series[0] && series[0].vals ? series[0].vals.length - 1 : 1));
      }
    }
    var xInfo = opts.exactX
      ? { min: xMin, max: xMax, step: niceStep(xMax - xMin, opts.nx || 5), ticks: [] }
      : niceTicks(xMin, xMax, opts.nx || 5);
    if (opts.exactX) {
      var nxE = opts.nx || 5;
      for (var kx = 0; kx <= nxE; kx++) xInfo.ticks.push(xMin + (kx / nxE) * (xMax - xMin));
    }
    var useXMin = opts.xMin != null ? xMin : xInfo.min;
    var useXMax = opts.xMax != null ? xMax : xInfo.max;
    if (useXMax <= useXMin) useXMax = useXMin + 1;

    var ty = function (v) { return y + h - ((v - yInfo.min) / (yInfo.max - yInfo.min)) * h; };
    var txVal = function (xv) { return x + ((xv - useXMin) / (useXMax - useXMin)) * w; };
    var tx = function (i, sRef) {
      var s = sRef || series[0];
      if (s && s.xs && s.xs[i] != null) return txVal(s.xs[i]);
      var len = Math.max(1, (s && s.vals ? s.vals.length : 2) - 1);
      return txVal(xMin + (i / len) * (xMax - xMin));
    };

    // Card arredondado atrás do gráfico
    if (opts.card !== false) {
      var cl = opts.padL != null ? opts.padL : 46;
      var cr = opts.padR != null ? opts.padR : 14;
      var ct = opts.padT != null ? opts.padT : 24;
      var cb = opts.padB != null ? opts.padB : (opts.xLabel ? 34 : 20);
      ctx.save();
      ctx.fillStyle = T.card;
      ctx.strokeStyle = rgba(T.border, 0.9);
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.roundRect(x - cl, y - ct, w + cl + cr, h + ct + cb, 10);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Grade com ticks arredondados
    ctx.save();
    var yDec = tickDecimals(yInfo.step);
    var xDec = tickDecimals(xInfo.step);
    yInfo.ticks.forEach(function (tv) {
      var gy = ty(tv);
      if (gy < y - 1 || gy > y + h + 1) return;
      ctx.strokeStyle = Math.abs(tv) < yInfo.step * 1e-6 ? rgba(T.axis, 0.55) : T.gridMinor;
      ctx.lineWidth = Math.abs(tv) < yInfo.step * 1e-6 ? 1.3 : 1;
      ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke();
      ctx.fillStyle = T.textSec;
      ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(fmtS(tv, yDec), x - 6, gy);
    });
    if (opts.showXTicks !== false && (opts.xMin != null || opts.xMax != null || (series[0] && series[0].xs))) {
      xInfo.ticks.forEach(function (tv) {
        var gx = txVal(tv);
        if (gx < x - 1 || gx > x + w + 1) return;
        ctx.strokeStyle = T.gridMinor;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke();
        ctx.fillStyle = T.textSec;
        ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(fmtS(tv, xDec) + (opts.xUnit || ''), gx, y + h + 4);
      });
    }
    ctx.restore();

    // Borda / Eixos com setas
    var y0 = Math.max(y, Math.min(y + h, ty(0)));
    ctx.save();
    ctx.strokeStyle = rgba(T.border, 0.7);
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, w, h);
    ctx.strokeStyle = T.axis;
    ctx.fillStyle = T.axis;
    ctx.lineWidth = 1.5;
    // Eixo Y
    ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y - 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y - 6); ctx.lineTo(x - 3, y); ctx.lineTo(x + 3, y); ctx.closePath(); ctx.fill();
    // Eixo X (no zero se dentro da faixa, senão na base)
    ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + w + 4, y0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + w + 6, y0); ctx.lineTo(x + w, y0 - 3); ctx.lineTo(x + w, y0 + 3); ctx.closePath(); ctx.fill();
    ctx.restore();

    // Recorte para curvas e áreas
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y - 1, w + 1, h + 2);
    ctx.clip();

    // Séries
    series.forEach(function (s) {
      var vals = s.vals || [];
      if (!vals.length) return;
      if (s.fill) {
        ctx.fillStyle = s.fill;
        ctx.beginPath();
        ctx.moveTo(tx(0, s), y0);
        for (var i = 0; i < vals.length; i++) ctx.lineTo(tx(i, s), ty(vals[i]));
        ctx.lineTo(tx(vals.length - 1, s), y0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.strokeStyle = s.color || T.primary;
      ctx.lineWidth = s.width || 2.6;
      ctx.lineJoin = 'round';
      if (s.dash) ctx.setLineDash(s.dash);
      ctx.beginPath();
      for (var j = 0; j < vals.length; j++) {
        var px = tx(j, s), py = ty(vals[j]);
        if (j === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    });

    // Linhas de referência horizontais
    if (opts.hLines) {
      opts.hLines.forEach(function (hl) {
        var hy = ty(hl.y);
        if (hy < y - 2 || hy > y + h + 2) return;
        ctx.strokeStyle = hl.color || T.danger;
        ctx.lineWidth = hl.width || 1.8;
        ctx.setLineDash(hl.dash || [6, 4]);
        ctx.beginPath(); ctx.moveTo(x, hy); ctx.lineTo(x + w, hy); ctx.stroke();
        ctx.setLineDash([]);
        if (hl.label) {
          ctx.fillStyle = hl.color || T.danger;
          ctx.font = '800 10px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.textAlign = hl.align || 'right';
          ctx.textBaseline = 'bottom';
          ctx.fillText(hl.label, hl.align === 'left' ? x + 8 : x + w - 6, hy - 3);
        }
      });
    }
    // Linhas de referência verticais
    if (opts.vLines) {
      opts.vLines.forEach(function (vl) {
        var vx = txVal(vl.x);
        if (vx < x - 2 || vx > x + w + 2) return;
        ctx.strokeStyle = vl.color || T.accent;
        ctx.lineWidth = vl.width || 1.5;
        ctx.setLineDash(vl.dash || [5, 4]);
        ctx.beginPath(); ctx.moveTo(vx, y); ctx.lineTo(vx, y + h); ctx.stroke();
        ctx.setLineDash([]);
        if (vl.label) {
          ctx.fillStyle = vl.color || T.accent;
          ctx.font = '800 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.textAlign = vl.align || 'center';
          ctx.textBaseline = 'top';
          ctx.fillText(vl.label, vx, y + 4);
        }
      });
    }
    ctx.restore();

    // Título e legenda
    ctx.save();
    if (opts.title) {
      ctx.fillStyle = opts.titleColor || series[0].color || T.primary;
      ctx.font = '800 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(opts.title, x + 2, y - 9);
    }
    if (opts.rightNote) {
      ctx.fillStyle = T.textSec;
      ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(opts.rightNote, x + w, y - 9);
    }
    if (opts.xLabel) {
      ctx.fillStyle = T.textSec;
      ctx.font = '700 10.2px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(opts.xLabel, x + w / 2, y + h + (opts.showXTicks !== false && (opts.xMin != null || opts.xMax != null || (series[0] && series[0].xs)) ? 17 : 6));
    }
    ctx.restore();

    return {
      tx: function (i, sIdx) { return tx(i, sIdx != null ? series[sIdx] : series[0]); },
      txVal: txVal,
      ty: ty,
      y0: y0,
      min: yInfo.min,
      max: yInfo.max,
      xMin: useXMin,
      xMax: useXMax
    };
  }

  // Cursor de leitura cruzado sobre gráfico
  function drawCursor(ctx, gp, xPx, yVal, yBottom, yTop, color, label, T) {
    var py = gp.ty(yVal);
    ctx.save();
    ctx.strokeStyle = rgba(color, 0.6);
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(xPx, yBottom); ctx.lineTo(xPx, py); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = color;
    ctx.strokeStyle = T.card;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(xPx, py, 5.5, 0, TAU); ctx.fill(); ctx.stroke();
    if (label) {
      drawBadge(ctx, xPx, Math.max(yTop + 12, py - 18), label, color, T.card, 'center', '800 9.5px ui-monospace, monospace');
    }
    ctx.restore();
  }

  function setText(id, txt) {
    var el = document.getElementById(id);
    if (el) el.textContent = txt;
  }

  function setHtml(id, html) {
    var el = document.getElementById(id);
    if (el) {
      el.innerHTML = html;
      if (window.CFIS && typeof window.CFIS.renderizarMath === 'function') window.CFIS.renderizarMath(el);
    }
  }

  /* -----------------------------------------------------------------------
     FAIXA DE EQUAÇÃO KaTeX AO VIVO (L.setEq)
     Injetada automaticamente dentro de .lab-hero-stage, logo abaixo do canvas.
     Usa cache para 60 fps fluidos durante animações!
     ----------------------------------------------------------------------- */
  function setEq(canvasId, latex, opts) {
    var o = opts || {};
    if (!canvasId || !latex) return;
    if (_eqCache[canvasId] === latex) return;
    var cv = document.getElementById(canvasId);
    if (!cv) return;
    var stage = cv.closest('.lab-hero-stage');
    if (!stage) return;
    var box = stage.querySelector('.cdin-lab-eq');
    if (!box) {
      box = document.createElement('div');
      box.className = 'cdin-lab-eq';
      box.setAttribute('aria-live', 'off');
      var wrap = cv.closest('.lab-canvas-interactive');
      if (wrap && wrap.parentNode) {
        wrap.parentNode.insertBefore(box, wrap.nextSibling);
      } else {
        stage.appendChild(box);
      }
    }
    _eqCache[canvasId] = latex;
    if (window.katex && typeof window.katex.render === 'function') {
      try {
        window.katex.render(latex, box, { displayMode: !!o.display, throwOnError: false, strict: false });
        return;
      } catch (e) { /* fallback abaixo */ }
    }
    box.innerHTML = '$' + latex + '$';
    if (window.CFIS && typeof window.CFIS.renderizarMath === 'function') {
      window.CFIS.renderizarMath(box);
    }
  }

  function bindTabs(onSwitch) {
    var btns = document.querySelectorAll('.lab-sel-btn[data-lab-id]');
    var panes = document.querySelectorAll('.lab-hero-stage[data-lab-pane]');
    function ativar(id) {
      btns.forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-lab-id') === id); });
      panes.forEach(function (p) { p.style.display = p.getAttribute('data-lab-pane') === id ? '' : 'none'; });
      if (typeof onSwitch === 'function') onSwitch(id);
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () { ativar(b.getAttribute('data-lab-id')); });
    });
    if (btns.length) ativar(btns[0].getAttribute('data-lab-id'));
    return ativar;
  }

  function bindAnims(metaMap) {
    if (!metaMap) return;
    Object.keys(metaMap).forEach(function (key) {
      var fig = document.querySelector('.conceito-ilustra[data-anim="' + key + '"]');
      if (!fig) return;
      var steps = metaMap[key];
      var cur = 0;

      function aplicar(idx) {
        cur = ((idx % steps.length) + steps.length) % steps.length;
        fig.querySelectorAll('[data-step]').forEach(function (el) {
          var s = parseInt(el.getAttribute('data-step'), 10);
          var on = s <= cur;
          el.classList.toggle('on', on);
          el.classList.toggle('dim', !on);
          el.classList.toggle('atual', s === cur);
        });
        var ltx = document.getElementById('ltx-' + key);
        if (ltx && steps[cur].latex) {
          ltx.innerHTML = steps[cur].latex;
          if (window.CFIS && typeof window.CFIS.renderizarMath === 'function') {
            window.CFIS.renderizarMath(ltx);
          }
        }
        var ind = document.getElementById('ind-' + key);
        if (ind) ind.textContent = (steps[cur].ind || 'Etapa') + ' (' + (cur + 1) + '/' + steps.length + ')';
      }

      var btn = fig.querySelector('[data-anim-step="' + key + '"]');
      if (btn) {
        btn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          aplicar(cur + 1);
        });
      }
      fig.addEventListener('click', function (ev) {
        if (ev.target && ev.target.closest('button')) return;
        aplicar(cur + 1);
      });
      aplicar(0);
    });
  }

  function emDesafioOculto(canvasId) {
    var cv = typeof canvasId === 'string' ? document.getElementById(canvasId) : canvasId;
    if (!cv) return false;
    var pane = cv.closest('.lab-hero-stage');
    return !!(pane && pane.classList.contains('cdin-modo-desafio') && !pane.classList.contains('cdin-desafio-revelado'));
  }

  function observeTheme(fn) {
    new MutationObserver(function () { if (typeof fn === 'function') fn(); })
      .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    document.addEventListener('cdin:modo-desafio', function () {
      // Força atualização da faixa KaTeX ao alternar modo Desafio/Revelar
      Object.keys(_eqCache).forEach(function (k) { delete _eqCache[k]; });
      if (typeof fn === 'function') fn();
    });
    window.addEventListener('resize', function () { if (typeof fn === 'function') fn(); });
  }

  function latexToPlain(latex) {
    var s = String(latex || '');
    var sup = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻','=':'⁼','n':'ⁿ' };
    var sub = { '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','+':'₊','-':'₋','i':'ᵢ','f':'f','n':'ₙ','x':'ₓ','y':'ᵧ','m':'ₘ','t':'ₜ','a':'ₐ','r':'ᵣ','s':'ₛ','e':'ₑ','o':'ₒ' };
    function mapCh(t, m) {
      var o = '';
      for (var i = 0; i < t.length; i++) o += m[t[i]] || t[i];
      return o;
    }
    s = s.replace(/\\text\{([^{}]*)\}/g, '$1')
         .replace(/\\mathrm\{([^{}]*)\}/g, '$1')
         .replace(/\\mathbf\{([^{}]*)\}/g, '$1')
         .replace(/\\boldsymbol\{([^{}]*)\}/g, '$1')
         .replace(/\{,\}/g, ',').replace(/\{\.\}/g, '.')
         .replace(/\\dfrac|\\tfrac|\\frac/g, '\\frac');
    for (var k = 0; k < 3; k++) {
      s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, function (_, a, b) {
        return '(' + a.trim() + ')/(' + b.trim() + ')';
      });
    }
    s = s.replace(/\\sqrt\{([^{}]*)\}/g, '√($1)')
         .replace(/\\vec\{([^{}]*)\}/g, '$1⃗')
         .replace(/\\bar\{([^{}]*)\}/g, '$1̄')
         .replace(/\\Delta\s*/g, 'Δ').replace(/\\theta\b/g, 'θ').replace(/\\omega\b/g, 'ω')
         .replace(/\\alpha\b/g, 'α').replace(/\\tau\b/g, 'τ').replace(/\\mu\b/g, 'μ')
         .replace(/\\pi\b/g, 'π').replace(/\\rho\b/g, 'ρ').replace(/\\eta\b/g, 'η')
         .replace(/\\int\b/g, '∫').replace(/\\sum\b/g, '∑').replace(/\\infty\b/g, '∞')
         .replace(/\\sin\b/g, 'sen').replace(/\\cos\b/g, 'cos').replace(/\\tan\b/g, 'tan')
         .replace(/\\max\b/g, 'max').replace(/\\min\b/g, 'min')
         .replace(/\\Longrightarrow\b|\\Rightarrow\b/g, ' ⇒ ')
         .replace(/\\rightarrow\b|\\to\b/g, ' → ')
         .replace(/\\approx\b/g, '≈').replace(/\\neq\b/g, '≠')
         .replace(/\\ge\b|\\geq\b/g, '≥').replace(/\\le\b|\\leq\b/g, '≤')
         .replace(/\\times\b/g, '×').replace(/\\cdot\b/g, '·').replace(/\\div\b/g, '÷').replace(/\\pm\b/g, '±')
         .replace(/\\left|\\right/g, '').replace(/\\qquad\b/g, '   ').replace(/\\quad\b/g, '  ')
         .replace(/\\[,;:!]/g, ' ').replace(/\^\\circ\b|\\circ\b/g, '°')
         .replace(/\^\{([0-9+\-=n]+)\}/g, function (_, e) { return mapCh(e, sup); })
         .replace(/\^([0-9n])/g, function (_, e) { return mapCh(e, sup); })
         .replace(/_\{([0-9]+)\}/g, function (_, e) { return mapCh(e, sub); })
         .replace(/_([0-9])/g, function (_, e) { return mapCh(e, sub); })
         .replace(/\\%/g, '%').replace(/[{}]/g, '').replace(/\\/g, '');
    return s.replace(/\s{2,}/g, '  ').trim();
  }

  function exportPng(canvasId, filename) {
    var cv = typeof canvasId === 'string' ? document.getElementById(canvasId) : canvasId;
    if (!cv || !cv.width || !cv.height) return;
    var eqRaw = (!emDesafioOculto(cv) && _eqCache[cv.id]) ? _eqCache[cv.id] : '';
    var eqTxt = eqRaw ? latexToPlain(eqRaw) : '';
    if (!eqTxt) {
      if (window.CFIS && typeof window.CFIS.exportarCanvasPNG === 'function') {
        window.CFIS.exportarCanvasPNG(cv, filename);
      }
      return;
    }
    try {
      var escala = 2;
      var pad = 20 * escala;
      var headerH = 34 * escala;
      var eqFontPx = 12.5 * escala;
      var outW = Math.min(2800, cv.width * escala + pad * 2);
      var drawW = outW - pad * 2;
      var drawH = Math.round(drawW * (cv.height / cv.width));

      var tmp = document.createElement('canvas').getContext('2d');
      tmp.font = '700 ' + eqFontPx + 'px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      var words = eqTxt.split(/\s+/);
      var lines = [];
      var cur = '';
      var maxTxtW = drawW - 32 * escala;
      words.forEach(function (w) {
        var cand = cur ? cur + ' ' + w : w;
        if (tmp.measureText(cand).width > maxTxtW && cur) {
          lines.push(cur);
          cur = w;
        } else {
          cur = cand;
        }
      });
      if (cur) lines.push(cur);
      var lineH = Math.round(18 * escala);
      var footerH = Math.max(40 * escala, lines.length * lineH + 20 * escala);
      var outH = pad + headerH + drawH + 14 * escala + footerH + pad;

      var off = document.createElement('canvas');
      off.width = outW;
      off.height = outH;
      var ctx = off.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, outW, outH);

      var cfg = window.CFIS_CONFIG || { sigla: 'CDIN' };
      var tituloLimpo = String(filename || cv.id || cfg.sigla).replace(/\.png$/i, '');
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 ' + (14 * escala) + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(tituloLimpo, pad, pad + headerH / 2 - 4 * escala);

      ctx.fillStyle = '#64748B';
      ctx.font = '600 ' + (11 * escala) + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(cfg.sigla + ' • ' + new Date().toLocaleDateString('pt-BR'), outW - pad, pad + headerH / 2 - 4 * escala);

      var cvY = pad + headerH;
      ctx.drawImage(cv, pad, cvY, drawW, drawH);
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = escala;
      ctx.strokeRect(pad, cvY, drawW, drawH);

      // Rodapé com equação ao vivo (Cobre Engenharia)
      var fy = cvY + drawH + 14 * escala;
      ctx.fillStyle = '#FFF7ED';
      ctx.strokeStyle = '#FED7AA';
      ctx.lineWidth = escala;
      ctx.beginPath();
      ctx.roundRect(pad, fy, drawW, footerH, 8 * escala);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#9A3412';
      ctx.fillRect(pad, fy + 2 * escala, 4 * escala, footerH - 4 * escala);

      ctx.fillStyle = '#7C2D12';
      ctx.font = '700 ' + eqFontPx + 'px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      var startY = fy + footerH / 2 - ((lines.length - 1) * lineH) / 2;
      lines.forEach(function (ln, idx) {
        ctx.fillText(ln, pad + drawW / 2, startY + idx * lineH);
      });

      if (window.CFIS && typeof window.CFIS.desenharMarcaDagua === 'function') {
        window.CFIS.desenharMarcaDagua(ctx, outW, outH);
      }

      var link = document.createElement('a');
      link.download = /\.png$/i.test(filename || '') ? filename : (String(cfg.sigla || 'cdin').toLowerCase() + '-' + cv.id + '.png');
      link.href = off.toDataURL('image/png');
      link.click();
      if (window.CFIS && typeof window.CFIS.mostrarAviso === 'function') {
        window.CFIS.mostrarAviso('Imagem PNG 2× exportada com equação e marca d\'água!');
      }
    } catch (err) {
      if (window.CFIS && typeof window.CFIS.exportarCanvasPNG === 'function') {
        window.CFIS.exportarCanvasPNG(cv, filename);
      }
    }
  }

  window.CDIN_LAB = {
    TAU: TAU,
    fmt: fmt,
    fmtS: fmtS,
    fmtTex: fmtTex,
    rgba: rgba,
    tema: tema,
    setupCanvas: setupCanvas,
    wm: wm,
    drawSky: drawSky,
    drawHeader: drawHeader,
    drawPanel: drawPanel,
    drawBadge: drawBadge,
    drawHatch: drawHatch,
    drawPin: drawPin,
    drawSpring: drawSpring,
    drawDim: drawDim,
    drawAngleArc: drawAngleArc,
    niceStep: niceStep,
    niceTicks: niceTicks,
    drawGrid: drawGrid,
    drawArrow: drawArrow,
    drawCurvedArrow: drawCurvedArrow,
    drawRoad: drawRoad,
    drawCar: drawCar,
    drawBlock: drawBlock,
    drawWheel: drawWheel,
    drawCrossSection: drawCrossSection,
    drawPlot: drawPlot,
    drawCursor: drawCursor,
    setText: setText,
    setHtml: setHtml,
    setEq: setEq,
    bindTabs: bindTabs,
    bindAnims: bindAnims,
    emDesafioOculto: emDesafioOculto,
    observeTheme: observeTheme,
    exportPng: exportPng
  };
})();
