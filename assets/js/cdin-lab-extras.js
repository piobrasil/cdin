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
      var bPng = document.createElement('button');
      bPng.type = 'button';
      bPng.className = 'lab-chip lab-btn-png';
      bPng.setAttribute('title', 'Exportar bancada em imagem PNG 2× com marca d’água');
      bPng.innerHTML = '⬇ PNG 2×';
      if (!meta.guia) bPng.style.marginLeft = 'auto';
      bPng.addEventListener('click', function () {
        var pid = pane.getAttribute('data-lab-pane') || cvEl.id;
        if (window.CDIN_LAB && typeof window.CDIN_LAB.exportPng === 'function') {
          window.CDIN_LAB.exportPng(cvEl.id, 'cdin-' + cvEl.id.replace(/^cv-/, '') + '-' + pid + '.png');
        }
      });
      bPng.style.marginLeft = 'auto';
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
