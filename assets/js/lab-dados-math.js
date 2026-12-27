/* =========================================================================
   CDIN — Laboratório de Dados • Motor Matemático
   Mínimos quadrados, incertezas, linearização e estatística de medidas repetidas
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function parseNumeroBr(str) {
    if (typeof str === 'number') return isFinite(str) ? str : NaN;
    if (str === null || str === undefined) return NaN;
    var s = String(str).trim().replace(/\s+/g, '');
    if (!s) return NaN;
    // Se tiver vírgula e ponto, assume ponto como milhar e vírgula como decimal (BR)
    if (s.indexOf(',') !== -1 && s.indexOf('.') !== -1) {
      if (s.lastIndexOf(',') > s.lastIndexOf('.')) {
        s = s.replace(/\./g, '').replace(',', '.');
      } else {
        s = s.replace(/,/g, '');
      }
    } else if (s.indexOf(',') !== -1) {
      s = s.replace(',', '.');
    }
    var n = Number(s);
    return isFinite(n) ? n : NaN;
  }

  function transformar(valor, tipo) {
    if (!isFinite(valor)) return { ok: false, valor: NaN, erro: 'Valor inválido.' };
    switch (tipo) {
      case 'x2':
        return { ok: true, valor: valor * valor, erro: '' };
      case 'sqrt':
        if (valor < 0) return { ok: false, valor: NaN, erro: 'Raiz quadrada exige valor ≥ 0.' };
        return { ok: true, valor: Math.sqrt(valor), erro: '' };
      case 'inv':
        if (valor === 0) return { ok: false, valor: NaN, erro: 'Inverso (1/x) exige valor ≠ 0.' };
        return { ok: true, valor: 1 / valor, erro: '' };
      case 'ln':
        if (valor <= 0) return { ok: false, valor: NaN, erro: 'Logaritmo natural (ln) exige valor > 0.' };
        return { ok: true, valor: Math.log(valor), erro: '' };
      case 'orig':
      default:
        return { ok: true, valor: valor, erro: '' };
    }
  }

  function rotuloTransformado(nome, unidade, tipo) {
    var base = (nome || 'v').trim();
    var u = (unidade || '').trim();
    switch (tipo) {
      case 'x2':
        return base + '²' + (u ? ' (' + u + '²)' : '');
      case 'sqrt':
        return '√(' + base + ')' + (u ? ' (' + u + '¹ᐟ²)' : '');
      case 'inv':
        return '1/' + base + (u ? ' (' + u + '⁻¹)' : '');
      case 'ln':
        return 'ln(' + base + ')';
      case 'orig':
      default:
        return base + (u ? ' (' + u + ')' : '');
    }
  }

  function regressaoLinear(pontos, forcarOrigem) {
    if (!Array.isArray(pontos)) {
      return { ok: false, erro: 'Lista de pontos inválida.' };
    }
    var n = pontos.length;
    if (forcarOrigem ? n < 1 : n < 2) {
      return { ok: false, erro: forcarOrigem ? 'Insira pelo menos 1 ponto válido.' : 'Insira pelo menos 2 pontos válidos para ajustar uma reta.' };
    }

    var sx = 0, sy = 0, sxx = 0, sxy = 0;
    for (var i = 0; i < n; i++) {
      var x = pontos[i].tx;
      var y = pontos[i].ty;
      sx += x;
      sy += y;
      sxx += x * x;
      sxy += x * y;
    }

    var a, b, sigmaA = 0, sigmaB = 0, r2 = 0, syRes = 0;
    var meanY = sy / n;

    if (forcarOrigem) {
      if (sxx === 0) return { ok: false, erro: 'Todos os valores de X são nulos; impossível ajustar y = ax.' };
      a = sxy / sxx;
      b = 0;
      var rss0 = 0;
      var tss0 = 0;
      var residuos0 = [];
      for (var j = 0; j < n; j++) {
        var yh0 = a * pontos[j].tx;
        var r0 = pontos[j].ty - yh0;
        rss0 += r0 * r0;
        tss0 += pontos[j].ty * pontos[j].ty;
        residuos0.push(r0);
      }
      r2 = tss0 === 0 ? 1 : Math.max(0, 1 - rss0 / tss0);
      if (n > 1) {
        syRes = Math.sqrt(rss0 / (n - 1));
        sigmaA = syRes / Math.sqrt(sxx);
      }
      return {
        ok: true,
        n: n,
        forcarOrigem: true,
        a: a,
        b: 0,
        sigmaA: sigmaA,
        sigmaB: 0,
        r2: r2,
        syRes: syRes,
        residuos: residuos0,
        qualidade: classificarR2(r2)
      };
    }

    var denom = n * sxx - sx * sx;
    if (Math.abs(denom) < 1e-18) {
      return { ok: false, erro: 'Todos os valores transformados de X são iguais; impossível calcular a inclinação.' };
    }

    a = (n * sxy - sx * sy) / denom;
    b = (sy - a * sx) / n;

    var rss = 0;
    var tss = 0;
    var residuos = [];
    for (var k = 0; k < n; k++) {
      var yh = a * pontos[k].tx + b;
      var rk = pontos[k].ty - yh;
      rss += rk * rk;
      var dy = pontos[k].ty - meanY;
      tss += dy * dy;
      residuos.push(rk);
    }

    r2 = tss === 0 ? 1 : Math.max(0, 1 - rss / tss);
    if (n > 2) {
      syRes = Math.sqrt(rss / (n - 2));
      sigmaA = syRes * Math.sqrt(n / denom);
      sigmaB = syRes * Math.sqrt(sxx / denom);
    }

    return {
      ok: true,
      n: n,
      forcarOrigem: false,
      a: a,
      b: b,
      sigmaA: sigmaA,
      sigmaB: sigmaB,
      r2: r2,
      syRes: syRes,
      residuos: residuos,
      qualidade: classificarR2(r2)
    };
  }

  function classificarR2(r2) {
    if (r2 >= 0.98) {
      return { classe: 'r2-verde', rotulo: 'Excelente ajuste linear (R² ≥ 0,98)' };
    }
    if (r2 >= 0.90) {
      return { classe: 'r2-ambar', rotulo: 'Ajuste moderado (0,90 ≤ R² < 0,98)' };
    }
    return { classe: 'r2-vermelho', rotulo: 'Ajuste fraco — teste uma linearização (R² < 0,90)' };
  }

  function estatisticaRepetidas(valores) {
    var nums = (valores || []).filter(function (v) { return isFinite(v); });
    var n = nums.length;
    if (n === 0) return { ok: false, erro: 'Digite pelo menos um valor numérico válido.' };
    var soma = nums.reduce(function (s, v) { return s + v; }, 0);
    var media = soma / n;
    var s = 0;
    var incMedia = 0;
    if (n > 1) {
      var sq = nums.reduce(function (acc, v) { return acc + (v - media) * (v - media); }, 0);
      s = Math.sqrt(sq / (n - 1));
      incMedia = s / Math.sqrt(n);
    }
    return { ok: true, n: n, media: media, desvioPadrao: s, incertezaMedia: incMedia };
  }

  function formatarNumero(v, casas) {
    if (!isFinite(v)) return '—';
    var abs = Math.abs(v);
    if (abs !== 0 && (abs < 0.001 || abs >= 100000)) {
      return v.toExponential(3).replace('.', ',');
    }
    var c = typeof casas === 'number' ? casas : 4;
    return Number(v).toFixed(c).replace(/\.?0+$/, '').replace('.', ',');
  }

  var PRESETS = {
    mru: {
      id: 'mru',
      titulo: 'MRU — AGV em Corredor Reto',
      nomeX: 't',
      unidadeX: 's',
      nomeY: 's',
      unidadeY: 'm',
      transX: 'orig',
      transY: 'orig',
      forcarOrigem: false,
      nota: 'A inclinação (a) fornece a velocidade constante v (em m/s) e o intercepto (b) fornece a posição inicial s₀.',
      linhas: [
        { x: '0,0', y: '2,0', dy: '0,2' },
        { x: '1,0', y: '6,4', dy: '0,2' },
        { x: '2,0', y: '10,8', dy: '0,2' },
        { x: '3,0', y: '15,5', dy: '0,3' },
        { x: '4,0', y: '19,9', dy: '0,3' },
        { x: '5,0', y: '24,3', dy: '0,3' },
        { x: '6,0', y: '28,9', dy: '0,3' }
      ]
    },
    mruv: {
      id: 'mruv',
      titulo: 'MRUV — Aceleração / Rampa',
      nomeX: 't',
      unidadeX: 's',
      nomeY: 'Δs',
      unidadeY: 'm',
      transX: 'x2',
      transY: 'orig',
      forcarOrigem: true,
      nota: 'Como Δs = (a/2)·t², linearizando X em t² a inclinação da reta vale a / 2 (m/s²).',
      linhas: [
        { x: '0,50', y: '0,31', dy: '0,02' },
        { x: '1,00', y: '1,24', dy: '0,04' },
        { x: '1,50', y: '2,81', dy: '0,06' },
        { x: '2,00', y: '4,98', dy: '0,08' },
        { x: '2,50', y: '7,82', dy: '0,10' },
        { x: '3,00', y: '11,22', dy: '0,12' }
      ]
    },
    hooke: {
      id: 'hooke',
      titulo: 'Steiner — Inércia I × d²',
      nomeX: 'd',
      unidadeX: 'm',
      nomeY: 'I',
      unidadeY: 'kg·m²',
      transX: 'x2',
      transY: 'orig',
      forcarOrigem: false,
      nota: 'Pelo Teorema de Steiner I(d) = I_cm + M·d²: linearizando em d², a inclinação (a) vale a massa M (kg) e o intercepto (b) vale I_cm (kg·m²)!',
      linhas: [
        { x: '0,00', y: '1,07', dy: '0,04' },
        { x: '0,20', y: '1,39', dy: '0,05' },
        { x: '0,30', y: '1,78', dy: '0,05' },
        { x: '0,40', y: '2,36', dy: '0,06' },
        { x: '0,50', y: '3,05', dy: '0,08' },
        { x: '0,60', y: '3,97', dy: '0,09' }
      ]
    },
    queda: {
      id: 'queda',
      titulo: 'Rotação — MCUV (ω × t)',
      nomeX: 't',
      unidadeX: 's',
      nomeY: 'ω',
      unidadeY: 'rad/s',
      transX: 'orig',
      transY: 'orig',
      forcarOrigem: false,
      nota: 'Com ω(t) = ω₀ + α·t, a inclinação (a) fornece a aceleração angular α (rad/s²) e o intercepto (b) fornece ω₀ (rad/s).',
      linhas: [
        { x: '0,0', y: '2,0', dy: '0,2' },
        { x: '1,0', y: '6,8', dy: '0,2' },
        { x: '2,0', y: '11,5', dy: '0,3' },
        { x: '3,0', y: '16,4', dy: '0,3' },
        { x: '4,0', y: '21,1', dy: '0,4' },
        { x: '5,0', y: '25,9', dy: '0,4' }
      ]
    }
  };

  window.LAB_MATH = {
    parseNumeroBr: parseNumeroBr,
    transformar: transformar,
    rotuloTransformado: rotuloTransformado,
    regressaoLinear: regressaoLinear,
    estatisticaRepetidas: estatisticaRepetidas,
    formatarNumero: formatarNumero,
    PRESETS: PRESETS
  };
})();
