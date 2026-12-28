/* =========================================================================
   CDIN — Central de Dinâmica • Extras Padrão CFIS para Laboratórios & Slides
   Injeta em TODAS as 36 bancadas (M0–M11):
     1. Toolbar padrão CFIS: MODO [Explorar | Desafio] + PERFIS + [ⓘ Sobre]
     2. Caixa interativa .lab-challenge-box (placar, tolerância, dica, revelar)
     3. Modal rico via CFIS.abrirGuiaBancada(guia)
     4. Baralhos .exdes-box via CFIS.iniciarExemploDesafio(CDIN_EXDES[mid])
   ========================================================================= */
(function () {
  'use strict';

  function parseNumBr(str) {
    if (typeof str !== 'string') return NaN;
    var s = str.trim().replace(/\s+/g, '').replace(',', '.');
    return Number(s);
  }

  function fmtBr(n, dec) {
    if (!isFinite(n)) return '—';
    return Number(n).toFixed(dec != null ? dec : 2).replace('.', ',');
  }

  function aplicarValores(vals) {
    if (!vals) return;
    Object.keys(vals).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.value = vals[id];
      el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
    });
  }

  function montarBancada(pane, meta) {
    if (!pane || !meta || pane.getAttribute('data-cdin-extras') === '1') return;
    pane.setAttribute('data-cdin-extras', '1');

    // 1. Garante .lab-toolbar no topo do pane
    var tb = pane.querySelector('.lab-toolbar');
    if (!tb) {
      tb = document.createElement('div');
      tb.className = 'lab-toolbar';
      pane.insertBefore(tb, pane.firstChild);
    }
    var origGroups = tb.querySelectorAll('.lab-mode-group');

    // Grupo MODO (Explorar / Desafio)
    var gModo = document.createElement('div');
    gModo.className = 'lab-mode-group';
    gModo.innerHTML =
      '<span class="lab-group-lbl">Modo</span>' +
      '<button type="button" class="lab-chip ativo" data-cdin-modo="explorar">Explorar</button>' +
      '<button type="button" class="lab-chip amber" data-cdin-modo="desafio">Desafio</button>';
    tb.insertBefore(gModo, tb.firstChild);

    // Grupo PERFIS rápidos
    if (meta.perfis && meta.perfis.length) {
      var gPerf = document.createElement('div');
      gPerf.className = 'lab-mode-group';
      var ph = '<span class="lab-group-lbl">Perfis</span>';
      meta.perfis.forEach(function (p, idx) {
        ph += '<button type="button" class="lab-chip' + (idx === 0 ? ' ativo' : '') + '" data-cdin-perfil="' + idx + '">' + p.nome + '</button>';
      });
      gPerf.innerHTML = ph;
      tb.insertBefore(gPerf, origGroups.length ? origGroups[0] : null);
      gPerf.querySelectorAll('[data-cdin-perfil]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var i = parseInt(btn.getAttribute('data-cdin-perfil'), 10);
          gPerf.querySelectorAll('[data-cdin-perfil]').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
          if (meta.perfis[i] && meta.perfis[i].vals) aplicarValores(meta.perfis[i].vals);
        });
      });
    }

    // Botão PNG 2× (exportação em alta resolução com marca d'água)
    var cvEl = pane.querySelector('canvas[id]');
    if (cvEl) {
      var bLabDados = document.createElement('button');
      bLabDados.type = 'button';
      bLabDados.className = 'lab-chip lab-btn-mmq';
      bLabDados.setAttribute('title', 'Enviar série experimental desta bancada para regressão linear no Lab de Dados (MMQ)');
      bLabDados.innerHTML = '↗ Lab de Dados';
      bLabDados.style.marginLeft = 'auto';
      bLabDados.addEventListener('click', function () {
        var pag = (document.body && document.body.getAttribute('data-pagina')) || '';
        var mm = /^modulos\/(m\d+)-/.exec(pag);
        var mid = mm ? mm[1] : 'm0';
        var payload = gerarSerieExperimental(mid, pane);
        try { window.sessionStorage.setItem('cdin_lab_dados_import_v1', JSON.stringify(payload)); } catch (e) {}
        try { window.localStorage.setItem('cdin_lab_dados_import_v1', JSON.stringify(payload)); } catch (e) {}
        var base = (window.CFIS && window.CFIS.getBase) ? window.CFIS.getBase() : '../';
        window.location.href = base + 'lab-dados.html?import=1';
      });
      tb.appendChild(bLabDados);

      var bPng = document.createElement('button');
      bPng.type = 'button';
      bPng.className = 'lab-chip lab-btn-png';
      bPng.setAttribute('title', 'Exportar bancada em imagem PNG 2× com marca d’água');
      bPng.innerHTML = '⬇ PNG 2×';
      bPng.addEventListener('click', function () {
        var pid = pane.getAttribute('data-lab-pane') || cvEl.id;
        if (window.CDIN_LAB && typeof window.CDIN_LAB.exportPng === 'function') {
          window.CDIN_LAB.exportPng(cvEl.id, 'cdin-' + cvEl.id.replace(/^cv-/, '') + '-' + pid + '.png');
        }
      });
      tb.appendChild(bPng);
    }

    // Botão verde ⓘ Sobre (CFIS.abrirGuiaBancada)
    if (meta.guia) {
      var bSobre = document.createElement('button');
      bSobre.type = 'button';
      bSobre.className = 'lab-btn-sobre';
      bSobre.setAttribute('title', 'Como usar esta bancada e revisão dos conceitos');
      bSobre.innerHTML = 'ⓘ Sobre';
      if (!cvEl) bSobre.style.marginLeft = 'auto';
      bSobre.addEventListener('click', function () {
        if (window.CFIS && typeof window.CFIS.abrirGuiaBancada === 'function') {
          var gObj = Object.assign({}, meta.guia);
          if (!gObj.saibaMais && meta._saibaMais) gObj.saibaMais = meta._saibaMais;
          // Auto-extrai anatomia REAL do DOM desta bancada (sliders, selects, KPIs, perfis e ferramentas)
          var controles = [];
          pane.querySelectorAll('.lab-slider-item').forEach(function (item) {
            var lblEl = item.querySelector('.lab-slider-lbl');
            var inp = item.querySelector('input[type="range"], select');
            if (!inp) return;
            var nome = (lblEl ? lblEl.innerHTML : (inp.getAttribute('aria-label') || inp.id)).trim();
            if (inp.tagName === 'SELECT') {
              var opts = Array.prototype.map.call(inp.options, function (o) { return o.textContent.trim(); }).join(' | ');
              controles.push({ nome: nome, faixa: opts, passo: '—', padrao: (inp.options[inp.selectedIndex] ? inp.options[inp.selectedIndex].textContent.trim() : '—') });
            } else {
              var dflt = inp.defaultValue || inp.value;
              controles.push({
                nome: nome,
                faixa: String(inp.min || '0').replace('.', ',') + ' a ' + String(inp.max || '').replace('.', ','),
                passo: String(inp.step || '1').replace('.', ','),
                padrao: String(dflt).replace('.', ',')
              });
            }
          });
          var kpis = [];
          pane.querySelectorAll('.lab-kpi').forEach(function (k) {
            var kl = k.querySelector('.lab-kpi-lbl');
            if (kl) kpis.push(kl.innerHTML.trim());
          });
          var perfis = (meta.perfis || []).map(function (p) { return p.nome; });
          var recursos = [];
          if (pane.querySelector('[data-cdin-modo="desafio"]')) recursos.push('Modo Desafio interativo');
          if (pane.querySelector('.lab-btn-png')) recursos.push('Exportar PNG 2×');
          pane.querySelectorAll('.lab-toolbar button[id]').forEach(function (btn) {
            var t = btn.textContent.trim();
            if (t) recursos.push(t);
          });
          if (controles.length || kpis.length || perfis.length) {
            gObj.anatomia = { controles: controles, kpis: kpis, perfis: perfis, recursos: recursos };
          }
          window.CFIS.abrirGuiaBancada(gObj);
        }
      });
      tb.appendChild(bSobre);
    }

    // 2. Caixa de Desafio (.lab-challenge-box)
    var chalBox = null;
    if (typeof meta.desafio === 'function') {
      chalBox = document.createElement('div');
      chalBox.className = 'lab-challenge-box';
      chalBox.style.display = 'none';
      chalBox.innerHTML =
        '<div class="lab-challenge-topo">' +
          '<div style="flex:1;min-width:220px;">' +
            '<strong style="color:#92400E;font-size:0.95rem;">Desafio Interativo</strong>' +
            '<span class="cdin-chal-enunc" style="color:#78350F;font-size:0.86rem;margin-left:0.5rem;"></span>' +
          '</div>' +
          '<span class="mono cdin-chal-score" style="font-size:0.82rem;font-weight:800;color:#92400E;white-space:nowrap;">Acertos: 0 / 0</span>' +
        '</div>' +
        '<div class="lab-challenge-form" style="margin-top:0.55rem;flex-wrap:wrap;">' +
          '<input type="text" inputmode="decimal" class="lab-challenge-input" placeholder="ex: 12,5" aria-label="Resposta numérica do desafio" />' +
          '<span class="mono cdin-chal-unit" style="font-weight:800;color:#78350F;"></span>' +
          '<button type="button" class="btn btn-amber btn-sm cdin-chal-check">Verificar</button>' +
          '<button type="button" class="btn btn-outline btn-sm cdin-chal-dica">Dica</button>' +
          '<button type="button" class="btn btn-outline btn-sm cdin-chal-rev">Revelar</button>' +
          '<button type="button" class="btn btn-outline btn-sm cdin-chal-new">Novo desafio</button>' +
        '</div>' +
        '<div class="cdin-chal-fb" style="margin-top:0.5rem;font-size:0.85rem;font-weight:700;"></div>';
      pane.appendChild(chalBox);

      var cur = null, acertos = 0, tent = 0;
      var elEnunc = chalBox.querySelector('.cdin-chal-enunc');
      var elScore = chalBox.querySelector('.cdin-chal-score');
      var elInp = chalBox.querySelector('.lab-challenge-input');
      var elUnit = chalBox.querySelector('.cdin-chal-unit');
      var elFb = chalBox.querySelector('.cdin-chal-fb');

      function novoDesafio() {
        cur = meta.desafio();
        if (cur.vals) aplicarValores(cur.vals);
        elEnunc.innerHTML = cur.pergunta;
        elUnit.innerHTML = cur.unidade || '';
        elInp.value = '';
        elFb.innerHTML = '';
        pane.classList.remove('cdin-desafio-revelado');
        document.dispatchEvent(new CustomEvent('cdin:modo-desafio'));
        if (window.CFIS && typeof window.CFIS.renderizarMath === 'function') {
          window.CFIS.renderizarMath(chalBox);
        }
      }

      chalBox.querySelector('.cdin-chal-check').addEventListener('click', function () {
        if (!cur) return;
        var v = parseNumBr(elInp.value);
        if (!isFinite(v)) {
          elFb.style.color = '#B45309';
          elFb.textContent = 'Digite um valor numérico (pode usar vírgula ou ponto).';
          return;
        }
        tent++;
        var tol = Math.max(cur.tolAbs != null ? cur.tolAbs : 0.08, Math.abs(cur.alvo) * (cur.tolRel != null ? cur.tolRel : 0.03));
        var ok = Math.abs(v - cur.alvo) <= tol;
        if (ok) {
          acertos++;
          pane.classList.add('cdin-desafio-revelado');
          document.dispatchEvent(new CustomEvent('cdin:modo-desafio'));
          elFb.style.color = '#15803D';
          elFb.innerHTML = '✔ Excelente! Resposta exata: <strong>' + fmtBr(cur.alvo, cur.dec != null ? cur.dec : 2) + ' ' + (cur.unidade || '') + '</strong>.';
        } else {
          elFb.style.color = '#B91C1C';
          elFb.innerHTML = '✘ Ainda não. Você digitou <strong>' + fmtBr(v, 2) + '</strong>. Use <em>Dica</em> ou ajuste sua leitura!';
        }
        elScore.textContent = 'Acertos: ' + acertos + ' / ' + tent;
        if (window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(elFb);
      });

      elInp.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') { ev.preventDefault(); chalBox.querySelector('.cdin-chal-check').click(); }
      });

      chalBox.querySelector('.cdin-chal-dica').addEventListener('click', function () {
        if (!cur) return;
        elFb.style.color = '#92400E';
        elFb.innerHTML = '💡 <strong>Dica:</strong> ' + (cur.dica || 'Observe os parâmetros nos sliders e aplique a equação do botão ⓘ Sobre.');
        if (window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(elFb);
      });

      chalBox.querySelector('.cdin-chal-rev').addEventListener('click', function () {
        if (!cur) return;
        pane.classList.add('cdin-desafio-revelado');
        document.dispatchEvent(new CustomEvent('cdin:modo-desafio'));
        elFb.style.color = '#9A3412';
        elFb.innerHTML = '📌 <strong>Gabarito:</strong> ' + fmtBr(cur.alvo, cur.dec != null ? cur.dec : 2) + ' ' + (cur.unidade || '') + (cur.explica ? ' — ' + cur.explica : '');
        if (window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(elFb);
      });

      chalBox.querySelector('.cdin-chal-new').addEventListener('click', novoDesafio);
    }

    // Alternância Explorar / Desafio
    gModo.querySelectorAll('[data-cdin-modo]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var modo = btn.getAttribute('data-cdin-modo');
        gModo.querySelectorAll('[data-cdin-modo]').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        pane.classList.toggle('cdin-modo-desafio', modo === 'desafio');
        if (modo !== 'desafio') pane.classList.remove('cdin-desafio-revelado');
        document.dispatchEvent(new CustomEvent('cdin:modo-desafio'));
        if (chalBox) {
          chalBox.style.display = modo === 'desafio' ? '' : 'none';
          if (modo === 'desafio' && !chalBox.querySelector('.cdin-chal-enunc').textContent) {
            chalBox.querySelector('.cdin-chal-new').click();
          }
        }
      });
    });
  }

  function gerarSerieExperimental(mid, pane) {
    // Lê os primeiros sliders da bancada para gerar uma série experimental realista p/ MMQ
    function ru(amp, idx) {
      return amp * Math.sin((idx + 1) * 2.37 + 0.6);
    }
    function pt(x, y, dy) {
      return { x: Number(x.toFixed(3)), y: Number(y.toFixed(3)), dy: Number(dy.toFixed(3)) };
    }
    var sliders = pane ? Array.prototype.slice.call(pane.querySelectorAll('input[type="range"]')) : [];
    var v0 = sliders[0] ? Number(sliders[0].value) : 2;
    var v1 = sliders[1] ? Number(sliders[1].value) : 1;
    var lin = [], tit = '', rx = 'x', ry = 'y', modelo = 'linear', nota = '';

    if (mid === 'm0') {
      var a0 = Math.max(0.5, Math.min(6, Math.abs(v1) || 2.0));
      tit = 'M0 — MRUV (s × t²/2)'; rx = 't²/2 (s²)'; ry = 's (m)';
      for (var i = 1; i <= 7; i++) { var t = i * 0.8; var x = 0.5 * t * t; lin.push(pt(x, a0 * x + ru(0.35, i), 0.4)); }
      nota = 'Série gerada da bancada M0: inclinação esperada ≈ a = ' + fmtBr(a0, 2) + ' m/s².';
    } else if (mid === 'm1') {
      var c = Math.max(0.5, Math.min(5, Math.abs(v0) || 1.5));
      tit = 'M1 — Cinemática (v × t)'; rx = 't (s)'; ry = 'v (m/s)';
      for (var i1 = 0; i1 < 7; i1++) { var t1 = i1 * 1.0; lin.push(pt(t1, c * t1 + 1.2 + ru(0.25, i1), 0.3)); }
      nota = 'Série gerada da bancada M1: inclinação = dv/dt ≈ a média.';
    } else if (mid === 'm2') {
      tit = 'M2 — Reta v × t (Método Gráfico)'; rx = 't (s)'; ry = 'v (m/s)';
      var a2 = Math.max(0.5, Math.min(5, Math.abs(v0) * 0.4 || 2.0));
      for (var i2 = 0; i2 < 7; i2++) { lin.push(pt(i2, a2 * i2 + ru(0.3, i2), 0.35)); }
      nota = 'Inclinação da reta fornece a aceleração constante do trecho.';
    } else if (mid === 'm3') {
      tit = 'M3 — Momento Linear (p × v)'; rx = 'v (m/s)'; ry = 'p (kg·m/s)';
      var m3 = Math.max(0.5, Math.min(10, Math.abs(v0) || 3.0));
      for (var i3 = 1; i3 <= 7; i3++) { lin.push(pt(i3 * 1.5, m3 * i3 * 1.5 + ru(0.5, i3), 0.6)); }
      nota = 'Inclinação esperada = massa efetiva m ≈ ' + fmtBr(m3, 2) + ' kg.';
    } else if (mid === 'm4') {
      tit = 'M4 — Impulso Linear (J × Δt)'; rx = 'Δt (s)'; ry = 'J (N·s)';
      var Fm = Math.max(20, Math.min(500, Math.abs(v0) * 10 || 120));
      for (var i4 = 1; i4 <= 7; i4++) { var dt = i4 * 0.05; lin.push(pt(dt, Fm * dt + ru(0.8, i4), 1.0)); }
      nota = 'Inclinação esperada = força média F_m ≈ ' + fmtBr(Fm, 1) + ' N.';
    } else if (mid === 'm5') {
      tit = 'M5 — Centrífuga (a_c × ω²)'; rx = 'ω² (rad²/s²)'; ry = 'a_c (m/s²)';
      var r5 = Math.max(0.1, Math.min(2.0, Math.abs(v1) > 0 ? Math.abs(v1) / (Math.abs(v1) > 5 ? 10 : 1) : 0.4));
      for (var i5 = 1; i5 <= 7; i5++) { var w2 = i5 * 20; lin.push(pt(w2, r5 * w2 + ru(0.6, i5), 0.8)); }
      nota = 'Inclinação esperada = raio r ≈ ' + fmtBr(r5, 2) + ' m.';
    } else if (mid === 'm6') {
      tit = 'M6 — MCUV (ω × t)'; rx = 't (s)'; ry = 'ω (rad/s)';
      var al6 = Math.max(0.5, Math.min(8, Math.abs(v1) > 0 ? Math.abs(v1) * 0.5 : 2.5));
      for (var i6 = 0; i6 < 7; i6++) { lin.push(pt(i6, al6 * i6 + 2.0 + ru(0.35, i6), 0.4)); }
      nota = 'Inclinação esperada = aceleração angular α ≈ ' + fmtBr(al6, 2) + ' rad/s².';
    } else if (mid === 'm7') {
      tit = 'M7 — Inércia (I × M)'; rx = 'M (kg)'; ry = 'I (kg·m²)';
      var k2 = 0.25;
      for (var i7 = 1; i7 <= 7; i7++) { var M7 = i7 * 2; lin.push(pt(M7, k2 * M7 + ru(0.06, i7), 0.08)); }
      nota = 'Inclinação esperada = k² (quadrado do raio de giração).';
    } else if (mid === 'm8') {
      tit = 'M8 — Steiner Linearizado (I × d²)'; rx = 'd² (m²)'; ry = 'I (kg·m²)';
      var M8 = Math.max(1, Math.min(20, Math.abs(v0) || 4.0));
      var Icm = 0.5 * M8 * 0.16;
      for (var i8 = 0; i8 < 7; i8++) { var d8 = i8 * 0.1; var d2 = d8 * d8; lin.push(pt(d2, Icm + M8 * d2 + ru(0.03, i8), 0.04)); }
      nota = 'Inclinação = M (≈ ' + fmtBr(M8, 1) + ' kg) e intercepto = I_cm (≈ ' + fmtBr(Icm, 2) + ' kg·m²).';
    } else if (mid === 'm9') {
      tit = 'M9 — 2ª Lei na Rotação (τ × α)'; rx = 'α (rad/s²)'; ry = 'τ (N·m)';
      var I9 = Math.max(0.2, Math.min(10, Math.abs(v0) * 0.25 || 1.5));
      for (var i9 = 1; i9 <= 7; i9++) { var a9 = i9 * 2; lin.push(pt(a9, I9 * a9 + ru(0.25, i9), 0.3)); }
      nota = 'Inclinação esperada = momento de inércia I ≈ ' + fmtBr(I9, 2) + ' kg·m².';
    } else if (mid === 'm10') {
      tit = 'M10 — Momento Angular (L × ω)'; rx = 'ω (rad/s)'; ry = 'L (kg·m²/s)';
      var I10 = Math.max(0.5, Math.min(10, Math.abs(v0) * 0.5 || 2.0));
      for (var i10 = 1; i10 <= 7; i10++) { var w10 = i10 * 3; lin.push(pt(w10, I10 * w10 + ru(0.4, i10), 0.5)); }
      nota = 'Inclinação esperada = momento de inércia efetivo I ≈ ' + fmtBr(I10, 2) + ' kg·m².';
    } else {
      tit = 'M11 — Impulso Angular (ΔL × Δt)'; rx = 'Δt (s)'; ry = 'ΔL (N·m·s)';
      var tm = Math.max(2, Math.min(60, Math.abs(v0) * 2 || 15));
      for (var i11 = 1; i11 <= 7; i11++) { var dt11 = i11 * 0.5; lin.push(pt(dt11, tm * dt11 + ru(0.45, i11), 0.5)); }
      nota = 'Inclinação esperada = torque médio τ_m ≈ ' + fmtBr(tm, 1) + ' N·m.';
    }
    return { titulo: tit, rotuloX: rx, rotuloY: ry, modelo: modelo, forcarOrigem: false, nota: nota, linhas: lin };
  }

  function init() {
    var pag = (document.body && document.body.getAttribute('data-pagina')) || '';
    var mm = /^modulos\/(m\d+)-/.exec(pag);
    if (!mm) return;
    var mid = mm[1];

    // 1. Ativa EXDES nos slides
    if (window.CDIN_EXDES && window.CDIN_EXDES[mid] && window.CFIS && typeof window.CFIS.iniciarExemploDesafio === 'function') {
      window.CFIS.iniciarExemploDesafio(window.CDIN_EXDES[mid]);
    }

    // 2. Injeta Sobre, Perfis e Explorar/Desafio em todas as bancadas do módulo
    var metaMod = window.CDIN_BANCADAS_META && window.CDIN_BANCADAS_META[mid];
    var smMod = window.CDIN_BANCADAS_SM && window.CDIN_BANCADAS_SM[mid];
    if (!metaMod) return;
    document.querySelectorAll('.lab-hero-stage[data-lab-pane]').forEach(function (pane) {
      var pid = pane.getAttribute('data-lab-pane');
      if (metaMod[pid]) {
        if (smMod && smMod[pid]) metaMod[pid]._saibaMais = smMod[pid];
        montarBancada(pane, metaMod[pid]);
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
