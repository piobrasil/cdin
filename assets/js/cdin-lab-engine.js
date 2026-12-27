/* =========================================================================
   CDIN — Central de Dinâmica • Motor Visual HiDPI & Animações (Padrão CFIS)
   Usa corretamente CFIS.temaCanvas() ({ bg, gridMinor, gridMajor, axis,
   text, textSec, primary, accent, ok, danger, border, dark }).
   ========================================================================= */
(function () {
  'use strict';

  function fmt(n, c) {
    if (window.CFIS && typeof window.CFIS.fmtBr === 'function') return window.CFIS.fmtBr(n, c != null ? c : 1);
    return Number(n).toFixed(c != null ? c : 1).replace('.', ',');
  }

  function tema() {
    var t = (window.CFIS && typeof window.CFIS.temaCanvas === 'function')
      ? window.CFIS.temaCanvas()
      : null;
    if (t && t.bg) return t;
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return dark ? {
      dark: true,
      bg: '#131E33',
      gridMinor: 'rgba(148,163,184,0.10)',
      gridMajor: 'rgba(148,163,184,0.22)',
      axis: '#CBD5E1',
      text: '#F1F5F9',
      textSec: '#94A3B8',
      primary: '#FB923C',
      accent: '#FBBF24',
      ok: '#4ADE80',
      danger: '#F87171',
      border: '#3B4F70'
    } : {
      dark: false,
      bg: '#FFFFFF',
      gridMinor: 'rgba(148,163,184,0.18)',
      gridMajor: 'rgba(100,116,139,0.28)',
      axis: '#334155',
      text: '#0F172A',
      textSec: '#475569',
      primary: '#9A3412',
      accent: '#D97706',
      ok: '#15803D',
      danger: '#DC2626',
      border: '#CBD5E1'
    };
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
    var ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var T = tema();
    ctx.fillStyle = T.bg;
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
      g.addColorStop(1, '#1E293B');
    } else {
      g.addColorStop(0, '#FFF7ED');
      g.addColorStop(1, '#F8FAFC');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, gy);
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
    ctx.strokeStyle = T.border;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(x, y, w, h);
    ctx.restore();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width, label, opts) {
    var o = opts || {};
    var dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    if (len < 5) return;
    var ang = Math.atan2(dy, dx), head = o.head || 10;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width || 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2 - head * 0.55 * Math.cos(ang), y2 - head * 0.55 * Math.sin(ang));
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    if (label) {
      var T = tema();
      ctx.font = o.font || '800 12px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = o.align || 'center';
      ctx.textBaseline = 'middle';
      var lx = (x1 + x2) / 2 + (o.offX || 0);
      var ly = (y1 + y2) / 2 + (o.offY != null ? o.offY : -14);
      ctx.lineWidth = 4;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = T.dark ? 'rgba(19,30,51,0.92)' : 'rgba(255,255,255,0.92)';
      ctx.strokeText(label, lx, ly);
      ctx.fillStyle = o.labelColor || color;
      ctx.fillText(label, lx, ly);
    }
    ctx.restore();
  }

  function drawCurvedArrow(ctx, cx, cy, r, a1, a2, color, ccw, label) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(cx, cy, r, a1, a2, !!ccw);
    ctx.stroke();
    var tx = cx + r * Math.cos(a2), ty = cy + r * Math.sin(a2);
    var tang = a2 + (ccw ? -Math.PI / 2 : Math.PI / 2);
    var head = 9;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(tx - head * Math.cos(tang - 0.45), ty - head * Math.sin(tang - 0.45));
    ctx.lineTo(tx - head * Math.cos(tang + 0.45), ty - head * Math.sin(tang + 0.45));
    ctx.closePath();
    ctx.fill();
    if (label) {
      var am = (a1 + a2) / 2;
      ctx.font = '800 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, cx + (r + 16) * Math.cos(am), cy + (r + 16) * Math.sin(am) + 4);
    }
    ctx.restore();
  }

  function drawRoad(ctx, x, y, w, h, T) {
    ctx.save();
    ctx.fillStyle = T.dark ? '#1E293B' : '#E2E8F0';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = T.dark ? '#334155' : '#94A3B8';
    ctx.fillRect(x, y, w, 3);
    ctx.fillRect(x, y + h - 3, w, 3);
    ctx.strokeStyle = T.dark ? 'rgba(241,245,249,0.22)' : 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 2;
    ctx.setLineDash([16, 14]);
    ctx.beginPath();
    ctx.moveTo(x + 8, y + h / 2);
    ctx.lineTo(x + w - 8, y + h / 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  function drawCar(ctx, x, y, color, label, dir, T) {
    ctx.save();
    ctx.translate(x, y);
    if (dir < 0) ctx.scale(-1, 1);
    ctx.fillStyle = 'rgba(15,23,42,0.18)';
    ctx.beginPath(); ctx.ellipse(0, 12, 26, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.roundRect(-25, -5, 50, 15, 5); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-15, -16, 30, 13, 5); ctx.fill();
    ctx.fillStyle = T && T.dark ? '#38BDF8' : '#E0F2FE';
    ctx.globalAlpha = 0.85;
    ctx.beginPath(); ctx.roundRect(-11, -13, 10, 7, 2); ctx.fill();
    ctx.beginPath(); ctx.roundRect(2, -13, 9, 7, 2); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#FDE047'; ctx.fillRect(21, 0, 4, 5);
    [-14, 14].forEach(function (wx) {
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(wx, 11, 5.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#CBD5E1'; ctx.beginPath(); ctx.arc(wx, 11, 2.3, 0, Math.PI * 2); ctx.fill();
    });
    if (dir < 0) ctx.scale(-1, 1);
    if (label) {
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label, 0, 6);
    }
    ctx.restore();
  }

  function drawBlock(ctx, x, y, w, h, color, label, T) {
    ctx.save();
    ctx.fillStyle = 'rgba(15,23,42,0.14)';
    ctx.fillRect(x + 3, y + 4, w, h);
    ctx.fillStyle = color;
    ctx.strokeStyle = T.dark ? 'rgba(255,255,255,0.28)' : 'rgba(15,23,42,0.2)';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 6); ctx.fill(); ctx.stroke();
    if (label) {
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x + w / 2, y + h / 2);
    }
    ctx.restore();
  }

  function drawWheel(ctx, cx, cy, R, ang, color, teeth, lbl, T) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    ctx.fillStyle = T.dark ? '#1E293B' : '#FFF7ED';
    ctx.strokeStyle = color;
    ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (teeth) {
      var n = Math.max(10, Math.round(R * 0.42));
      ctx.fillStyle = color;
      for (var i = 0; i < n; i++) {
        ctx.save();
        ctx.rotate((i / n) * Math.PI * 2);
        ctx.fillRect(R - 1, -3.2, 6, 6.4);
        ctx.restore();
      }
    }
    // Raios internos para visualização nítida da rotação
    ctx.strokeStyle = T.dark ? 'rgba(241,245,249,0.25)' : 'rgba(154,52,18,0.24)';
    ctx.lineWidth = 1.8;
    for (var s = 0; s < 4; s++) {
      var sa = (s * Math.PI) / 2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(sa) * (R - 5), Math.sin(sa) * (R - 5)); ctx.stroke();
    }
    ctx.strokeStyle = color; ctx.lineWidth = 3.0;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(R - 4, 0); ctx.stroke();
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(R * 0.62, 0, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = T.axis; ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    if (lbl) {
      ctx.fillStyle = color;
      ctx.font = '800 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(lbl, cx, cy + R + 22);
    }
  }

  function drawHeader(ctx, title, subtitle, T, w) {
    ctx.save();
    ctx.fillStyle = T.primary;
    ctx.font = '800 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(title, 26, 26);
    if (subtitle) {
      ctx.fillStyle = T.textSec;
      ctx.font = '600 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(subtitle, (w || 960) - 24, 26);
    }
    ctx.restore();
  }

  function drawPlot(ctx, x, y, w, h, opts) {
    var T = opts.T || tema();
    var vals = opts.vals || [0];
    var mn = opts.min != null ? opts.min : Math.min.apply(null, vals.concat([0]));
    var mx = opts.max != null ? opts.max : Math.max.apply(null, vals.concat([0]));
    if (Math.abs(mx - mn) < 1e-4) { mx += 1; mn -= 1; }
    var pad = (mx - mn) * 0.12;
    if (opts.min == null) mn -= pad;
    if (opts.max == null) mx += pad;
    drawGrid(ctx, x, y, w, h, opts.nx || 6, opts.ny || 4, T);

    var ty = function (v) { return y + h - ((v - mn) / (mx - mn)) * h; };
    var tx = function (i) { return x + (i / Math.max(1, vals.length - 1)) * w; };
    var y0 = Math.max(y, Math.min(y + h, ty(0)));

    // Eixo zero
    if (mn <= 0 && mx >= 0) {
      ctx.save();
      ctx.strokeStyle = T.axis;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + w, y0); ctx.stroke();
      ctx.restore();
    }

    if (opts.fill) {
      ctx.save();
      ctx.fillStyle = opts.fill;
      ctx.beginPath();
      ctx.moveTo(tx(0), y0);
      for (var i = 0; i < vals.length; i++) ctx.lineTo(tx(i), ty(vals[i]));
      ctx.lineTo(tx(vals.length - 1), y0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.strokeStyle = opts.color || T.primary;
    ctx.lineWidth = opts.lineWidth || 2.8;
    ctx.beginPath();
    for (var j = 0; j < vals.length; j++) {
      if (j === 0) ctx.moveTo(tx(j), ty(vals[j]));
      else ctx.lineTo(tx(j), ty(vals[j]));
    }
    ctx.stroke();
    ctx.restore();

    // Título e limites
    ctx.save();
    ctx.fillStyle = opts.color || T.primary;
    ctx.font = '800 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(opts.title || '', x + 6, y - 7);
    ctx.fillStyle = T.textSec;
    ctx.font = '600 10px ui-monospace, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(fmt(mx, 1), x - 6, y + 9);
    ctx.fillText(fmt(mn, 1), x - 6, y + h);
    if (opts.xLabel) {
      ctx.textAlign = 'center';
      ctx.fillText(opts.xLabel, x + w / 2, y + h + 16);
    }
    ctx.restore();

    return { tx: tx, ty: ty, y0: y0, min: mn, max: mx };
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
      var steps = metaMap[key]; // array of { latex, ind }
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
    document.addEventListener('cdin:modo-desafio', function () { if (typeof fn === 'function') fn(); });
    window.addEventListener('resize', function () { if (typeof fn === 'function') fn(); });
  }

  function exportPng(canvasId, filename) {
    var cv = typeof canvasId === 'string' ? document.getElementById(canvasId) : canvasId;
    if (cv && window.CFIS && typeof window.CFIS.exportarCanvasPNG === 'function') {
      window.CFIS.exportarCanvasPNG(cv, filename);
    }
  }

  window.CDIN_LAB = {
    fmt: fmt,
    tema: tema,
    setupCanvas: setupCanvas,
    wm: wm,
    drawSky: drawSky,
    drawGrid: drawGrid,
    drawArrow: drawArrow,
    drawCurvedArrow: drawCurvedArrow,
    drawRoad: drawRoad,
    drawCar: drawCar,
    drawBlock: drawBlock,
    drawWheel: drawWheel,
    drawHeader: drawHeader,
    drawPlot: drawPlot,
    setText: setText,
    setHtml: setHtml,
    bindTabs: bindTabs,
    bindAnims: bindAnims,
    emDesafioOculto: emDesafioOculto,
    observeTheme: observeTheme,
    exportPng: exportPng
  };
})();
