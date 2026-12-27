/* =========================================================================
   CDIN — Catálogo completo das 36 Bancadas Virtuais (M0–M11)
   • guia: modal rico "ⓘ Sobre" via CFIS.abrirGuiaBancada(guia)
   • perfis: 3 presets rápidos na toolbar para demonstração em aula
   • desafio(): gerador dinâmico de problemas numéricos com gabarito exato
   ========================================================================= */
(function () {
  'use strict';

  function rnd(min, max, step) {
    step = step || 1;
    var n = Math.round((min + Math.random() * (max - min)) / step);
    return Number((n * step).toFixed(4));
  }

  function g(titulo, sub, conceitos, passos, dica, interacoes) {
    return {
      titulo: titulo,
      subtitulo: sub,
      conceitos: conceitos,
      passos: passos || [
        'Escolha um dos <strong>Perfis</strong> rápidos na barra superior para observar cenários clássicos.',
        'Ajuste os sliders abaixo do gráfico e acompanhe o efeito em tempo real no canvas e nos KPIs.',
        'Alterne para o modo <strong>Desafio</strong> para testar seu cálculo com validação numérica automática.',
        'Use <strong>Salvar PNG 2×</strong> para exportar a figura pronta para relatórios ou apresentações.'
      ],
      interacoes: interacoes || [
        { nome: 'Modo Explorar / Desafio', desc: 'Alterne entre investigação livre e desafios numéricos com placar.' },
        { nome: 'Perfis Rápidos', desc: 'Carregam combinações clássicas de sala em um clique.' },
        { nome: 'Sliders & KPIs', desc: 'Atualização simultânea do desenho vetorial, gráficos e leituras SI.' }
      ],
      dica: dica
    };
  }

  window.CDIN_BANCADAS_META = {
    /* ==================== M0 ==================== */
    m0: {
      frenagem: {
        guia: g('1. Frenagem com Tempo de Reação', 'M0 • MRU + MRUV aplicado à segurança viária',
          ['Durante o atraso $t_r$, o veículo permanece em MRU: $\\Delta s_r = v_0 t_r$.',
           'Na frenagem ($a < 0$): $\\Delta s_f = \\dfrac{v_0^2}{2|a|}$ e $t_f = \\dfrac{v_0}{|a|}$.',
           'A área total sob $v(t)$ (amarela + cobre) é exatamente $\\Delta s_{\\text{total}}$.'],
          null, 'Sempre converta $\\text{km/h} \\div 3{,}6 \\to \\text{m/s}$ antes de aplicar Torricelli!'),
        perfis: [
          { nome: 'SP1 (96 km/h)', vals: { 'm0-b1-v0': 96, 'm0-b1-a': 2.37, 'm0-b1-tr': 0.8, 'm0-b1-d': 150 } },
          { nome: 'Conforto (−3)', vals: { 'm0-b1-v0': 96, 'm0-b1-a': 3.0, 'm0-b1-tr': 0.8, 'm0-b1-d': 150 } },
          { nome: 'Sem atraso', vals: { 'm0-b1-v0': 96, 'm0-b1-a': 2.37, 'm0-b1-tr': 0.0, 'm0-b1-d': 150 } }
        ],
        desafio: function () {
          var vkmh = rnd(60, 120, 6), tr = rnd(0.4, 1.4, 0.2), a = rnd(2.0, 5.0, 0.5);
          var v0 = vkmh / 3.6, sT = v0 * tr + (v0 * v0) / (2 * a);
          return { vals: { 'm0-b1-v0': vkmh, 'm0-b1-a': a, 'm0-b1-tr': tr, 'm0-b1-d': 150 },
            pergunta: 'Com $v_0=' + vkmh + '\\,\\text{km/h}$, $t_r=' + tr + '\\,\\text{s}$ e $|a|=' + a + '\\,\\text{m/s}^2$, calcule $\\Delta s_{\\text{total}}$.',
            alvo: sT, unidade: 'm', dec: 1, dica: 'Converta $v_0=' + v0.toFixed(2) + '\\,\\text{m/s}$ e some $v_0 t_r + v_0^2/(2|a|)$.' };
        }
      },
      agv: {
        guia: g('2. Encontro de AGVs no Corredor (2500 m)', 'SP2 • Lista de Revisão',
          ['O AGV A acelera por $t_1 = v_{A,\\max}/a_A$ percorrendo $s_1 = \\frac{1}{2}a_A t_1^2$.',
           'Após $t_1$, segue em MRU: $s_A(t) = s_1 + v_{A,\\max}(t-t_1)$.',
           'No encontro: $s_A(t) + v_B t = 2500\\,\\text{m}$.'],
          null, 'Verifique sempre se o encontro ocorre antes ou depois de A atingir $v_{A,\\max}$!'),
        perfis: [
          { nome: 'Padrão (a=2,5)', vals: { 'm0-b2-a': 2.5, 'm0-b2-va': 32, 'm0-b2-vb': 18 } },
          { nome: 'Reagentes (a=1,5)', vals: { 'm0-b2-a': 1.5, 'm0-b2-va': 32, 'm0-b2-vb': 18 } },
          { nome: 'B rápido', vals: { 'm0-b2-a': 2.5, 'm0-b2-va': 28, 'm0-b2-vb': 30 } }
        ],
        desafio: function () {
          var aA = rnd(1.5, 4.0, 0.5), va = rnd(24, 36, 4), vb = rnd(12, 24, 2);
          var t1 = va / aA, s1 = 0.5 * aA * t1 * t1, tE = t1 + (2500 - s1 - vb * t1) / (va + vb);
          return { vals: { 'm0-b2-a': aA, 'm0-b2-va': va, 'm0-b2-vb': vb },
            pergunta: 'Calcule o instante $t_e$ de encontro dos AGVs (corredor de $2500\\,\\text{m}$).',
            alvo: tE, unidade: 's', dec: 1, dica: 'A atinge cruzeiro em $t_1=' + t1.toFixed(1) + '\\,\\text{s}$ ($s_1=' + s1.toFixed(1) + '\\,\\text{m}$).' };
        }
      },
      dcl: {
        guia: g('3. DCL no Plano Inclinado', 'Revisão de Newton e decomposição vetorial',
          ['$P_x = mg\\sin\\theta$ puxa ao longo da rampa; $N = mg\\cos\\theta$.',
           'Se $P_x > \\mu N$, o bloco desliza com $a = (P_x - \\mu N)/m$.',
           'Ângulo limite de iminência: $\\tan\\theta_{\\lim} = \\mu$.'],
          null, 'No plano inclinado, a Normal <strong>não</strong> é igual ao Peso!'),
        perfis: [
          { nome: 'Padrão (30°)', vals: { 'm0-b3-m': 10, 'm0-b3-ang': 30, 'm0-b3-mu': 0.2 } },
          { nome: 'Sem atrito', vals: { 'm0-b3-m': 10, 'm0-b3-ang': 30, 'm0-b3-mu': 0.0 } },
          { nome: 'Travado (μ alto)', vals: { 'm0-b3-m': 15, 'm0-b3-ang': 20, 'm0-b3-mu': 0.5 } }
        ],
        desafio: function () {
          var m = rnd(6, 24, 2), ang = rnd(20, 45, 5), mu = rnd(0.05, 0.25, 0.05);
          var rad = ang * Math.PI / 180, a = Math.max(0, 9.81 * (Math.sin(rad) - mu * Math.cos(rad)));
          return { vals: { 'm0-b3-m': m, 'm0-b3-ang': ang, 'm0-b3-mu': mu },
            pergunta: 'Para $m=' + m + '\\,\\text{kg}$, $\\theta=' + ang + '^\\circ$ e $\\mu=' + mu + '$, ache a aceleração $a$ ($g=9{,}81$).',
            alvo: a, unidade: 'm/s²', dec: 2, dica: 'Use $a = g(\\sin\\theta - \\mu\\cos\\theta)$.' };
        }
      }
    },

    /* ==================== M1 ==================== */
    m1: {
      deriv: {
        guia: g('1. Derivação Polinomial s → v → a', 'M1 • Cálculo aplicado à cinemática',
          ['$v(t) = ds/dt = 3c_3 t^2 + 2c_2 t + c_1$ e $a(t) = dv/dt = 6c_3 t + 2c_2$.',
           'Os pontos vermelhos em $v(t)$ mostram as inversões de sentido ($v=0$).',
           'Distância total soma $|\\Delta s|$ em cada trecho entre raízes de $v(t)$.'],
          null, 'Nunca use $\\Delta s$ no lugar de $d_{\\text{total}}$ quando houver inversão!'),
        perfis: [
          { nome: 'Com inversão', vals: { 'm1-b1-c3': 1, 'm1-b1-c2': -4, 'm1-b1-c1': 3, 'm1-b1-t': 5 } },
          { nome: 'Lista Ex. 9', vals: { 'm1-b1-c3': 1, 'm1-b1-c2': 2, 'm1-b1-c1': 1, 'm1-b1-t': 4 } },
          { nome: 'Parábola', vals: { 'm1-b1-c3': 0, 'm1-b1-c2': -2, 'm1-b1-c1': 8, 'm1-b1-t': 5 } }
        ],
        desafio: function () {
          var c3 = rnd(1, 2, 1), c2 = rnd(-4, 2, 1), c1 = rnd(1, 6, 1), t = rnd(3, 5, 1);
          var vf = 3 * c3 * t * t + 2 * c2 * t + c1;
          return { vals: { 'm1-b1-c3': c3, 'm1-b1-c2': c2, 'm1-b1-c1': c1, 'm1-b1-t': t },
            pergunta: 'Derive $s(t)=' + c3 + 't^3+(' + c2 + ')t^2+' + c1 + 't$ e calcule $v(' + t + ')$.',
            alvo: vf, unidade: 'm/s', dec: 1, dica: '$v(t) = ' + (3*c3) + 't^2 + (' + (2*c2) + ')t + ' + c1 + '$.' };
        }
      },
      integ: {
        guia: g('2. Integração Sucessiva a → v → s', 'SP1 • Atuador de reator químico',
          ['$v(t) = v_0 + \\int_0^t a(t)\\,dt$ e $s(t) = s_0 + \\int_0^t v(t)\\,dt$.',
           'O fator $c$ escala $a(t) = c(t-4)^2$ para limitar $v(4) \\le 20\\,\\text{m/s}$.'],
          null, 'Não esqueça de somar as condições iniciais $v_0$ e $s_0$!'),
        perfis: [
          { nome: 'Original (c=1)', vals: { 'm1-b2-v0': 3, 'm1-b2-s0': 7.5, 'm1-b2-c2': 1 } },
          { nome: 'Calibrado (18 m/s)', vals: { 'm1-b2-v0': 3, 'm1-b2-s0': 7.5, 'm1-b2-c2': 0.7 } },
          { nome: 'Repouso', vals: { 'm1-b2-v0': 0, 'm1-b2-s0': 0, 'm1-b2-c2': 0.9 } }
        ],
        desafio: function () {
          var v0 = rnd(2, 6, 1), c = rnd(0.5, 1.2, 0.1), v4 = v0 + (64 * c) / 3;
          return { vals: { 'm1-b2-v0': v0, 'm1-b2-s0': 7.5, 'm1-b2-c2': c },
            pergunta: 'Para $a(t)=' + c + '(t-4)^2$ e $v_0=' + v0 + '\\,\\text{m/s}$, calcule $v(4)$.',
            alvo: v4, unidade: 'm/s', dec: 2, dica: '$\\int_0^4 (t-4)^2\\,dt = 64/3 \\approx 21{,}33$.' };
        }
      },
      freio: {
        guia: g('3. Freio Magnético a(t) = −k·t', 'SP2 • Frenagem variável e barreira em 100 m',
          ['$v(t) = v_0 - \\frac{1}{2}kt^2 \\implies t_p = \\sqrt{2v_0/k}$.',
           'Distância de parada: $s_p = \\frac{2}{3}v_0 t_p$.'],
          null, 'Para reduzir a distância em frenagem variável, é preciso um $k$ muito maior!'),
        perfis: [
          { nome: 'Lista (k=2)', vals: { 'm1-b3-v0': 70, 'm1-b3-k': 2 } },
          { nome: 'Seguro (k=48)', vals: { 'm1-b3-v0': 70, 'm1-b3-k': 48 } },
          { nome: 'v₀ = 40 m/s', vals: { 'm1-b3-v0': 40, 'm1-b3-k': 10 } }
        ],
        desafio: function () {
          var v0 = rnd(30, 80, 10), k = rnd(4, 20, 2), tp = Math.sqrt(2 * v0 / k);
          return { vals: { 'm1-b3-v0': v0, 'm1-b3-k': k },
            pergunta: 'Com $v_0=' + v0 + '\\,\\text{m/s}$ e $a=-' + k + 't$, calcule o tempo até parar.',
            alvo: tp, unidade: 's', dec: 2, dica: 'Iguale $v_0 - \\frac{1}{2}kt^2 = 0$.' };
        }
      }
    },

    /* ==================== M2 ==================== */
    m2: {
      partes: {
        guia: g('1. Integração Gráfica por 3 Estágios', 'M2 • Método Gráfico piecewise',
          ['Cada patamar em $a\\text{–}t$ gera uma reta em $v\\text{–}t$ com inclinação igual a $a$.',
           'A área sob $v\\text{–}t$ entre dois instantes fornece $\\Delta s$ com sinal.'],
          null, 'Áreas abaixo do eixo do tempo subtraem no deslocamento mas somam na distância total!'),
        perfis: [
          { nome: 'Trapézio clássico', vals: { 'm2-b1-v0': 10, 'm2-b1-a1': 4, 'm2-b1-a2': 0, 'm2-b1-a3': -6 } },
          { nome: 'Com retorno (v<0)', vals: { 'm2-b1-v0': 5, 'm2-b1-a1': 2, 'm2-b1-a2': -5, 'm2-b1-a3': 0 } },
          { nome: 'Foguete 3 est.', vals: { 'm2-b1-v0': 0, 'm2-b1-a1': 8, 'm2-b1-a2': 5, 'm2-b1-a3': 2 } }
        ],
        desafio: function () {
          var v0 = rnd(0, 15, 5), a1 = rnd(2, 6, 1), a2 = rnd(-2, 2, 1), a3 = rnd(-4, 2, 1);
          var v15 = v0 + 5 * (a1 + a2 + a3);
          return { vals: { 'm2-b1-v0': v0, 'm2-b1-a1': a1, 'm2-b1-a2': a2, 'm2-b1-a3': a3 },
            pergunta: 'Some as áreas de $a\\text{–}t$ (5 s cada) e determine $v(15)$.',
            alvo: v15, unidade: 'm/s', dec: 1, dica: '$v(15) = v_0 + 5(a_1+a_2+a_3)$.' };
        }
      },
      aviao: {
        guia: g('2. Pouso de Aeronave em 2 Estágios', 'SP1 • Lista Método Gráfico',
          ['No estágio 1 (0–5 s): $v(5)=v_0+5a_1$ e $s_1 = \\frac{v_0+v(5)}{2}\\cdot 5$.',
           'No estágio 2: $t_2 = (5 - v(5))/a_2$ até a velocidade de taxiamento ($5\\,\\text{m/s}$).'],
          null, 'Use sempre continuidade: a velocidade final do estágio 1 é a inicial do estágio 2!'),
        perfis: [
          { nome: 'SP1 Oficial', vals: { 'm2-b2-v0': 70, 'm2-b2-a1': -10, 'm2-b2-a2': -4 } },
          { nome: 'Pista molhada', vals: { 'm2-b2-v0': 70, 'm2-b2-a1': -6, 'm2-b2-a2': -2 } },
          { nome: 'Frenagem suave', vals: { 'm2-b2-v0': 70, 'm2-b2-a1': -10, 'm2-b2-a2': -1.2 } }
        ],
        desafio: function () {
          var v0 = rnd(60, 80, 5), a1 = rnd(-10, -6, 2), a2 = rnd(-5, -2, 1);
          var v5 = v0 + 5 * a1, t2 = (v5 - 5) / Math.abs(a2);
          return { vals: { 'm2-b2-v0': v0, 'm2-b2-a1': a1, 'm2-b2-a2': a2 },
            pergunta: 'Determine o tempo total $t\'$ até reduzir a velocidade para $5\\,\\text{m/s}$.',
            alvo: 5 + t2, unidade: 's', dec: 2, dica: 'Em $t=5\\,\\text{s}$, $v(5)=' + v5 + '\\,\\text{m/s}$.' };
        }
      },
      concav: {
        guia: g('3. Tangente & Concavidade em s–t', 'Leitura física de $v=ds/dt$ e $a=d^2s/dt^2$',
          ['$s(t) = -t^3 + 12t^2 - 24t + 40$.',
           'A inclinação da tangente fornece $v(t)=-3t^2+24t-24$.',
           'Em $t=4\\,\\text{s}$ ocorre o ponto de inflexão ($a=0$).'],
          null, 'Não confunda pico ($v=0$) com inflexão ($a=0$)!'),
        perfis: [
          { nome: 't = 2 s (∪)', vals: { 'm2-b3-t': 2 } },
          { nome: 'Inflexão (t=4 s)', vals: { 'm2-b3-t': 4 } },
          { nome: 't = 6 s (∩)', vals: { 'm2-b3-t': 6 } }
        ],
        desafio: function () {
          var t = rnd(1, 7, 1), v = -3 * t * t + 24 * t - 24;
          return { vals: { 'm2-b3-t': t },
            pergunta: 'Para $s(t)=-t^3+12t^2-24t+40$, calcule a velocidade $v(' + t + ')$.',
            alvo: v, unidade: 'm/s', dec: 1, dica: 'Derive: $v(t) = -3t^2 + 24t - 24$.' };
        }
      }
    },

    /* ==================== M3 ==================== */
    m3: {
      col1d: {
        guia: g('1. Colisão 1D & Coeficiente de Restituição', 'Awano Cap. 3.4 • Conservação de p',
          ['$m_A v_{A1} + m_B v_{B1} = m_A v_{A2} + m_B v_{B2}$ (sempre conservado).',
           '$e = \\dfrac{v_{B2}-v_{A2}}{v_{A1}-v_{B1}}$ ($e=1$ elástica; $e=0$ grudam).'],
          null, 'Respeite os sinais das velocidades antes e depois da batida!'),
        perfis: [
          { nome: 'Elástica (e=1)', vals: { 'm3-b1-m1': 4, 'm3-b1-v1': 6, 'm3-b1-m2': 2, 'm3-b1-v2': -2, 'm3-b1-e': 1 } },
          { nome: 'Awano (e=0,5)', vals: { 'm3-b1-m1': 4, 'm3-b1-v1': 6, 'm3-b1-m2': 2, 'm3-b1-v2': -2, 'm3-b1-e': 0.5 } },
          { nome: 'Grudam (e=0)', vals: { 'm3-b1-m1': 4, 'm3-b1-v1': 6, 'm3-b1-m2': 2, 'm3-b1-v2': -2, 'm3-b1-e': 0 } }
        ],
        desafio: function () {
          var m1 = rnd(2, 6, 1), m2 = rnd(2, 6, 1), v1 = rnd(4, 10, 1), v2 = rnd(-4, 2, 1), e = rnd(0, 1, 0.5);
          var v1f = (m1 * v1 + m2 * v2 - m2 * e * (v1 - v2)) / (m1 + m2);
          var v2f = v1f + e * (v1 - v2);
          return { vals: { 'm3-b1-m1': m1, 'm3-b1-v1': v1, 'm3-b1-m2': m2, 'm3-b1-v2': v2, 'm3-b1-e': e },
            pergunta: 'Determine a velocidade final $v_{B2}$ do bloco B após o choque ($e=' + e + '$).',
            alvo: v2f, unidade: 'm/s', dec: 2, dica: 'Combine conservação de $p$ com $v_{B2}-v_{A2} = e(v_{A1}-v_{B1})$.' };
        }
      },
      rebote: {
        guia: g('2. Rebotes Sucessivos (hₙ = e²ⁿ·h₀)', 'Medida experimental de restituição',
          ['A cada choque com piso rígido, a velocidade cai pelo fator $e$.',
           'Como $h = v^2/(2g)$, a altura cai pelo fator $e^2$.'],
          null, 'Retenção de energia por quique = $e^2 \\times 100\\%$!'),
        perfis: [
          { nome: 'Basquete (e=0,8)', vals: { 'm3-b2-h0': 4, 'm3-b2-e': 0.8 } },
          { nome: 'Tênis (e=0,7)', vals: { 'm3-b2-h0': 4, 'm3-b2-e': 0.7 } },
          { nome: 'Borracha (e=0,9)', vals: { 'm3-b2-h0': 4, 'm3-b2-e': 0.9 } }
        ],
        desafio: function () {
          var h0 = rnd(2, 8, 1), e = rnd(0.5, 0.9, 0.1);
          return { vals: { 'm3-b2-h0': h0, 'm3-b2-e': e },
            pergunta: 'Solta de $h_0=' + h0 + '\\,\\text{m}$ com $e=' + e + '$, qual a altura $h_1$ após o 1º rebote?',
            alvo: h0 * e * e, unidade: 'm', dec: 2, dica: '$h_1 = e^2 \\cdot h_0$.' };
        }
      },
      engate: {
        guia: g('3. Engate Mecânico Industrial (e = 0)', 'SP1 • Aula #4',
          ['Velocidade comum: $v_f = \\dfrac{m_A v_A}{m_A + m_B}$.',
           'Fração dissipada: $\\dfrac{m_B}{m_A + m_B}$.'],
          null, 'Colisões perfeitamente inelásticas dissipam a fração máxima possível de $K$!'),
        perfis: [
          { nome: 'Aula #4 (420/280)', vals: { 'm3-b3-ma': 420, 'm3-b3-va': 1.8, 'm3-b3-mb': 280 } },
          { nome: 'Massas iguais', vals: { 'm3-b3-ma': 400, 'm3-b3-va': 2.0, 'm3-b3-mb': 400 } },
          { nome: 'Alvo pesado', vals: { 'm3-b3-ma': 200, 'm3-b3-va': 3.0, 'm3-b3-mb': 600 } }
        ],
        desafio: function () {
          var mA = rnd(200, 600, 100), mB = rnd(200, 600, 100), vA = rnd(1.0, 4.0, 0.5);
          return { vals: { 'm3-b3-ma': mA, 'm3-b3-va': vA, 'm3-b3-mb': mB },
            pergunta: 'Calcule a velocidade final comum $v_f$ após o engate.',
            alvo: (mA * vA) / (mA + mB), unidade: 'm/s', dec: 2, dica: '$v_f = m_A v_A / (m_A + m_B)$.' };
        }
      }
    },

    /* ==================== M4 ==================== */
    m4: {
      pulso: {
        guia: g('1. Perfil de Força F(t) & Impulso', 'Área sob F–t = Impulso J = Δp',
          ['$J = \\int F(t)\\,dt = F_m \\Delta t = m(v_f - v_i)$.',
           'Pulso triangular: $F_{\\text{pico}} = 2 F_m$; meio-senoide: $\\frac{\\pi}{2}F_m$.'],
          null, 'Projetar apenas por $F_m$ subestima o pico estrutural real!'),
        perfis: [
          { nome: 'Aula #5 (12 kg)', vals: { 'm4-b1-m': 12, 'm4-b1-vi': 4.5, 'm4-b1-vf': 0, 'm4-b1-dt': 0.18, 'm4-b1-forma': 'tri' } },
          { nome: 'Amortecido (0,36 s)', vals: { 'm4-b1-m': 12, 'm4-b1-vi': 4.5, 'm4-b1-vf': 0, 'm4-b1-dt': 0.36, 'm4-b1-forma': 'tri' } },
          { nome: 'Retangular', vals: { 'm4-b1-m': 12, 'm4-b1-vi': 4.5, 'm4-b1-vf': 0, 'm4-b1-dt': 0.18, 'm4-b1-forma': 'ret' } }
        ],
        desafio: function () {
          var m = rnd(5, 20, 5), vi = rnd(4, 12, 2), dt = rnd(0.1, 0.5, 0.1);
          var Fm = (m * vi) / dt;
          return { vals: { 'm4-b1-m': m, 'm4-b1-vi': vi, 'm4-b1-vf': 0, 'm4-b1-dt': dt, 'm4-b1-forma': 'tri' },
            pergunta: 'Para parar $m=' + m + '\\,\\text{kg}$ de $' + vi + '\\,\\text{m/s}$ em $' + dt + '\\,\\text{s}$ (pulso triangular), calcule $F_{\\text{pico}}$.',
            alvo: 2 * Fm, unidade: 'N', dec: 0, dica: 'Ache $F_m = m v_i / \\Delta t$ e multiplique por $2$!' };
        }
      },
      airbag: {
        guia: g('2. Airbag vs. Contato Rígido', 'Engenharia de Crashworthiness',
          ['O impulso total $J = mv$ é idêntico nos dois casos.',
           'Estender $\\Delta t$ em $6\\times$ derruba a força média (e o pico!) em $6\\times$.'],
          null, 'O airbag não diminui o impulso: ele diminui a <em>força</em>!'),
        perfis: [
          { nome: '54 km/h (padrão)', vals: { 'm4-b2-v': 54, 'm4-b2-dt': 0.12 } },
          { nome: '80 km/h', vals: { 'm4-b2-v': 80, 'm4-b2-dt': 0.12 } },
          { nome: 'Airbag estendido', vals: { 'm4-b2-v': 54, 'm4-b2-dt': 0.20 } }
        ],
        desafio: function () {
          var vkmh = rnd(36, 72, 18), dt = rnd(0.08, 0.20, 0.04), fA = (70 * (vkmh / 3.6)) / dt;
          return { vals: { 'm4-b2-v': vkmh, 'm4-b2-dt': dt },
            pergunta: 'Calcule a força média (em kN) com airbag para $m=70\\,\\text{kg}$, $v=' + vkmh + '\\,\\text{km/h}$ e $\\Delta t=' + dt + '\\,\\text{s}$.',
            alvo: fA / 1000, unidade: 'kN', dec: 1, dica: '$F_m = mv / \\Delta t$, depois divida por $1000$.' };
        }
      },
      parede: {
        guia: g('3. Efeito Vetorial do Rebote', 'Por que inverter o sentido dobra o impulso',
          ['Parada: $|J| = m v_i$.',
           'Rebote: $|J| = m |v_f - v_i| = m(|v_f| + |v_i|)$.'],
          null, 'Esquecer o sinal negativo de $v_f$ é o erro mais comum em provas!'),
        perfis: [
          { nome: 'Rebote parcial', vals: { 'm4-b3-m': 0.5, 'm4-b3-vi': 20, 'm4-b3-vf': -15 } },
          { nome: 'Elástico perfeito', vals: { 'm4-b3-m': 0.5, 'm4-b3-vi': 20, 'm4-b3-vf': -20 } },
          { nome: 'Sem rebote', vals: { 'm4-b3-m': 0.5, 'm4-b3-vi': 20, 'm4-b3-vf': 0 } }
        ],
        desafio: function () {
          var m = rnd(0.5, 1.5, 0.5), vi = rnd(10, 25, 5), vf = -rnd(10, 20, 5);
          return { vals: { 'm4-b3-m': m, 'm4-b3-vi': vi, 'm4-b3-vf': vf },
            pergunta: 'Calcule o módulo do impulso $|J|$ recebido pela parede.',
            alvo: m * Math.abs(vf - vi), unidade: 'N·s', dec: 2, dica: 'Some os módulos: $m(|v_i| + |v_f|)$.' };
        }
      }
    },

    /* ==================== M5 ==================== */
    m5: {
      centrif: {
        guia: g('1. Vetores no Movimento Circular', 'SP • Centrífuga de Laboratório (Aula #6)',
          ['$v = \\omega r$, $a_t = \\alpha r$ e $a_c = \\omega^2 r$.',
           'Resultante: $|\\vec{a}| = \\sqrt{a_t^2 + a_c^2}$.'],
          null, 'Converta sempre RPM para rad/s antes de calcular $v$ e $a_c$!'),
        perfis: [
          { nome: 'Baixa (60 rpm)', vals: { 'm5-b1-r': 0.18, 'm5-b1-rpm': 60, 'm5-b1-a': 2 } },
          { nome: 'Alta (300 rpm)', vals: { 'm5-b1-r': 0.18, 'm5-b1-rpm': 300, 'm5-b1-a': 0 } },
          { nome: 'Partida (α=6)', vals: { 'm5-b1-r': 0.30, 'm5-b1-rpm': 120, 'm5-b1-a': 6 } }
        ],
        desafio: function () {
          var r = rnd(0.2, 0.5, 0.1), rpm = rnd(60, 240, 60), om = 2 * Math.PI * rpm / 60;
          return { vals: { 'm5-b1-r': r, 'm5-b1-rpm': rpm, 'm5-b1-a': 0 },
            pergunta: 'A $' + rpm + '\\,\\text{rpm}$ e $r=' + r + '\\,\\text{m}$, calcule a velocidade linear $v$.',
            alvo: om * r, unidade: 'm/s', dec: 2, dica: '$\\omega = 2\\pi N/60 = ' + om.toFixed(2) + '\\,\\text{rad/s}$.' };
        }
      },
      taco: {
        guia: g('2. Tacômetro Industrial', 'Conversão RPM ↔ Hz ↔ rad/s',
          ['$f = N/60\\;[\\text{Hz}]$, $T = 1/f$ e $\\omega = 2\\pi f$.'],
          null, 'Regra rápida: $\\omega \\approx 0{,}1047 \\times N_{\\text{rpm}}$.'),
        perfis: [
          { nome: '600 rpm', vals: { 'm5-b2-rpm': 600 } },
          { nome: '1800 rpm', vals: { 'm5-b2-rpm': 1800 } },
          { nome: '3600 rpm', vals: { 'm5-b2-rpm': 3600 } }
        ],
        desafio: function () {
          var rpm = rnd(600, 3600, 300);
          return { vals: { 'm5-b2-rpm': rpm },
            pergunta: 'Converta $' + rpm + '\\,\\text{rpm}$ para velocidade angular $\\omega$ (SI).',
            alvo: (2 * Math.PI * rpm) / 60, unidade: 'rad/s', dec: 1, dica: '$\\omega = 2\\pi(' + rpm + ')/60$.' };
        }
      },
      raios: {
        guia: g('3. Perfil Radial v(r) e a_c(r)', 'Por que as pontas das pás sofrem mais',
          ['Com $\\omega$ constante, tanto $v = \\omega r$ quanto $a_c = \\omega^2 r$ crescem linearmente com $r$.'],
          null, 'Dobrando o raio, a velocidade e a aceleração centrípeta dobram!'),
        perfis: [
          { nome: 'Razão 2,5×', vals: { 'm5-b3-w': 40, 'm5-b3-r1': 0.1, 'm5-b3-r2': 0.25 } },
          { nome: 'Razão 4×', vals: { 'm5-b3-w': 30, 'm5-b3-r1': 0.1, 'm5-b3-r2': 0.4 } },
          { nome: 'Alta ω', vals: { 'm5-b3-w': 80, 'm5-b3-r1': 0.15, 'm5-b3-r2': 0.3 } }
        ],
        desafio: function () {
          var w = rnd(20, 60, 10), r2 = rnd(0.2, 0.5, 0.1);
          return { vals: { 'm5-b3-w': w, 'm5-b3-r1': 0.1, 'm5-b3-r2': r2 },
            pergunta: 'Com $\\omega=' + w + '\\,\\text{rad/s}$, calcule $a_c$ no ponto externo $r_2=' + r2 + '\\,\\text{m}$.',
            alvo: w * w * r2, unidade: 'm/s²', dec: 1, dica: '$a_c = \\omega^2 r_2$.' };
        }
      }
    },

    /* ==================== M6 ==================== */
    m6: {
      correia: {
        guia: g('1. Transmissão por Correia / Corrente', 'Awano Cap. 4.1.7.1',
          ['Sem escorregamento: $v_1 = v_2 \\implies \\omega_1 r_1 = \\omega_2 r_2$.',
           'Correia aberta mantém o sentido; cruzada inverte o sentido.'],
          null, 'Polia menor gira sempre mais rápido!'),
        perfis: [
          { nome: 'Redutora 2,5:1', vals: { 'm6-b1-r1': 0.1, 'm6-b1-r2': 0.25, 'm6-b1-w1': 12 } },
          { nome: 'Igual 1:1', vals: { 'm6-b1-r1': 0.15, 'm6-b1-r2': 0.15, 'm6-b1-w1': 12 } },
          { nome: 'Multiplicadora', vals: { 'm6-b1-r1': 0.22, 'm6-b1-r2': 0.11, 'm6-b1-w1': 10 } }
        ],
        desafio: function () {
          var r1 = rnd(0.08, 0.16, 0.04), r2 = rnd(0.16, 0.32, 0.04), w1 = rnd(10, 24, 2);
          return { vals: { 'm6-b1-r1': r1, 'm6-b1-r2': r2, 'm6-b1-w1': w1 },
            pergunta: 'Determine o módulo de $\\omega_2$ para $r_1=' + Math.round(r1*100) + '\\,\\text{cm}$, $r_2=' + Math.round(r2*100) + '\\,\\text{cm}$ e $\\omega_1=' + w1 + '\\,\\text{rad/s}$.',
            alvo: w1 * r1 / r2, unidade: 'rad/s', dec: 2, dica: '$\\omega_2 = \\omega_1 (r_1 / r_2)$.' };
        }
      },
      eng: {
        guia: g('2. Engrenagens Externas', 'Awano Cap. 4.1.7.2 • Sincronismo exato',
          ['$\\dfrac{\\omega_1}{\\omega_2} = -\\dfrac{N_2}{N_1}$ (o sinal negativo indica inversão de giro!).',
           'Idealmente, o torque é multiplicado pela mesma razão $N_2/N_1$.'],
          null, 'Engrenagens externas <strong>sempre</strong> invertem o sentido!'),
        perfis: [
          { nome: 'Redução 3:1', vals: { 'm6-b2-n1': 20, 'm6-b2-n2': 60, 'm6-b2-w1': 12 } },
          { nome: 'Redução 2:1', vals: { 'm6-b2-n1': 24, 'm6-b2-n2': 48, 'm6-b2-w1': 16 } },
          { nome: 'Multiplicadora', vals: { 'm6-b2-n1': 40, 'm6-b2-n2': 20, 'm6-b2-w1': 10 } }
        ],
        desafio: function () {
          var n1 = rnd(16, 24, 4), n2 = rnd(40, 64, 8), w1 = rnd(12, 24, 4);
          return { vals: { 'm6-b2-n1': n1, 'm6-b2-n2': n2, 'm6-b2-w1': w1 },
            pergunta: 'Qual o módulo de $\\omega_2$ na coroa de $' + n2 + '$ dentes acionada por $' + n1 + '$ dentes a $' + w1 + '\\,\\text{rad/s}$?',
            alvo: w1 * n1 / n2, unidade: 'rad/s', dec: 2, dica: '$|\\omega_2| = \\omega_1 (N_1/N_2)$.' };
        }
      },
      redutor: {
        guia: g('3. Redutor Composto de 2 Estágios', 'Eixo coaxial intermediário',
          ['Nos eixos coaxiais: $\\omega_B = \\omega_C$.',
           'Razão total: $i_{\\text{total}} = i_1 \\cdot i_2$.'],
          null, 'Multiplique as razões dos estágios — nunca some!'),
        perfis: [
          { nome: 'SP2 (12:1)', vals: { 'm6-b3-i1': 3, 'm6-b3-i2': 4, 'm6-b3-n': 1800 } },
          { nome: 'Compacto (6:1)', vals: { 'm6-b3-i1': 2, 'm6-b3-i2': 3, 'm6-b3-n': 1800 } },
          { nome: 'Alto torque (20:1)', vals: { 'm6-b3-i1': 4, 'm6-b3-i2': 5, 'm6-b3-n': 1800 } }
        ],
        desafio: function () {
          var i1 = rnd(2, 4, 1), i2 = rnd(2, 5, 1), nIn = rnd(1200, 2400, 600);
          return { vals: { 'm6-b3-i1': i1, 'm6-b3-i2': i2, 'm6-b3-n': nIn },
            pergunta: 'Qual a rotação de saída $N_{\\text{out}}$ para $N_{\\text{in}}=' + nIn + '\\,\\text{rpm}$, $i_1=' + i1 + '$ e $i_2=' + i2 + '$?',
            alvo: nIn / (i1 * i2), unidade: 'rpm', dec: 0, dica: 'Divida $N_{\\text{in}}$ por $(i_1 \\times i_2)$.' };
        }
      }
    },

    /* ==================== M7 ==================== */
    m7: {
      geom: {
        guia: g('1. Comparador de Geometrias', 'Esfera (2/5), Disco (1/2), Casca (2/3) e Anel (1)',
          ['$I = c M R^2$ e raio de giração $k = \\sqrt{c}\\,R$.',
           'Menor $I$ implica maior $\\alpha = \\tau/I$ e menor energia $K = \\frac{1}{2}I\\omega^2$.'],
          null, 'Para economizar energia em partidas frequentes prefira menor $I$!'),
        perfis: [
          { nome: 'Padrão (10 kg)', vals: { 'm7-b1-m': 10, 'm7-b1-r': 0.4, 'm7-b1-tau': 8 } },
          { nome: 'Aula #8 (20 kg)', vals: { 'm7-b1-m': 20, 'm7-b1-r': 0.3, 'm7-b1-tau': 12 } },
          { nome: 'Volante pesado', vals: { 'm7-b1-m': 40, 'm7-b1-r': 0.6, 'm7-b1-tau': 20 } }
        ],
        desafio: function () {
          var M = rnd(10, 30, 5), R = rnd(0.2, 0.6, 0.1);
          return { vals: { 'm7-b1-m': M, 'm7-b1-r': R, 'm7-b1-tau': 10 },
            pergunta: 'Calcule o momento de inércia $I$ de um <strong>disco maciço</strong> ($M=' + M + '\\,\\text{kg}, R=' + R + '\\,\\text{m}$).',
            alvo: 0.5 * M * R * R, unidade: 'kg·m²', dec: 2, dica: '$I_{\\text{disco}} = \\frac{1}{2} M R^2$.' };
        }
      },
      rampa: {
        guia: g('2. Corrida no Plano Inclinado', 'Rolamento puro sem escorregamento',
          ['$a = \\dfrac{g\\sin\\theta}{1 + c}$ — independe da massa $M$ e do raio $R$!',
           'Ordem de chegada: 1º Esfera ($2/5$), 2º Disco ($1/2$), 3º Anel ($1$).'],
          null, 'O corpo que menos desvia energia para girar desce mais rápido!'),
        perfis: [
          { nome: 'Rampa 25°', vals: { 'm7-b2-ang': 25 } },
          { nome: 'Suave 12°', vals: { 'm7-b2-ang': 12 } },
          { nome: 'Íngreme 40°', vals: { 'm7-b2-ang': 40 } }
        ],
        desafio: function () {
          var ang = rnd(15, 45, 5), a = (9.81 * Math.sin(ang * Math.PI / 180)) / 1.5;
          return { vals: { 'm7-b2-ang': ang },
            pergunta: 'Determine a aceleração do <strong>disco</strong> ($c=1/2$) em rampa de $' + ang + '^\\circ$ ($g=9{,}81$).',
            alvo: a, unidade: 'm/s²', dec: 2, dica: '$a = \\frac{2}{3} g \\sin\\theta$.' };
        }
      },
      part: {
        guia: g('3. Sistema de Partículas I = Σ mᵢ rᵢ²', 'Efeito quadrático da distância ao eixo',
          ['$I = m_1 r_1^2 + m_2 r_2^2$ e $k = \\sqrt{I/(m_1+m_2)}$.'],
          null, 'Dobrar a distância $r$ multiplica a contribuição da partícula por $4$!'),
        perfis: [
          { nome: 'Padrão', vals: { 'm7-b3-m1': 2, 'm7-b3-r1': 0.3, 'm7-b3-m2': 4, 'm7-b3-r2': 0.6 } },
          { nome: 'Simétrico', vals: { 'm7-b3-m1': 4, 'm7-b3-r1': 0.5, 'm7-b3-m2': 4, 'm7-b3-r2': 0.5 } },
          { nome: 'Massa na ponta', vals: { 'm7-b3-m1': 6, 'm7-b3-r1': 0.15, 'm7-b3-m2': 2, 'm7-b3-r2': 0.9 } }
        ],
        desafio: function () {
          var m1 = rnd(1, 5, 1), r1 = rnd(0.2, 0.6, 0.2), m2 = rnd(2, 6, 1), r2 = rnd(0.4, 0.8, 0.2);
          return { vals: { 'm7-b3-m1': m1, 'm7-b3-r1': r1, 'm7-b3-m2': m2, 'm7-b3-r2': r2 },
            pergunta: 'Calcule $I_{\\text{total}} = m_1 r_1^2 + m_2 r_2^2$.',
            alvo: m1 * r1 * r1 + m2 * r2 * r2, unidade: 'kg·m²', dec: 2, dica: 'Eleve cada raio ao quadrado antes de multiplicar pela massa!' };
        }
      }
    },

    /* ==================== M8 ==================== */
    m8: {
      placa: {
        guia: g('1. Placa Retangular Excêntrica', 'Aula #9 • Teorema de Steiner',
          ['$I_{\\text{cm}} = \\frac{1}{12}M(a^2+b^2)$ e $I(d) = I_{\\text{cm}} + Md^2$.'],
          null, 'O termo $Md^2$ rapidamente domina sobre $I_{\\text{cm}}$!'),
        perfis: [
          { nome: 'Aula #9 (d=0,5)', vals: { 'm8-b1-m': 8, 'm8-b1-a': 1.2, 'm8-b1-d': 0.5 } },
          { nome: 'No CM (d=0)', vals: { 'm8-b1-m': 8, 'm8-b1-a': 1.2, 'm8-b1-d': 0.0 } },
          { nome: 'Na borda (d=0,6)', vals: { 'm8-b1-m': 8, 'm8-b1-a': 1.2, 'm8-b1-d': 0.6 } }
        ],
        desafio: function () {
          var M = rnd(6, 12, 2), a = 1.2, d = rnd(0.2, 0.8, 0.2), Icm = (M * (a * a + 0.16)) / 12;
          return { vals: { 'm8-b1-m': M, 'm8-b1-a': a, 'm8-b1-d': d },
            pergunta: 'Aplique Steiner ($b=0{,}40\\,\\text{m}$) e determine $I(d)$ total.',
            alvo: Icm + M * d * d, unidade: 'kg·m²', dec: 3, dica: '$I_{\\text{cm}}=' + Icm.toFixed(3) + '\\,\\text{kg}\\cdot\\text{m}^2$. Some $Md^2$!' };
        }
      },
      barra: {
        guia: g('2. Barra Delgada com Eixo Móvel', 'De 1/12 ML² (CM) até 1/3 ML² (ponta)',
          ['Em $d=L/2$: $I = \\frac{1}{12}ML^2 + M(L/2)^2 = \\frac{1}{3}ML^2 = 4\\,I_{\\text{cm}}$.'],
          null, 'Steiner exige que um dos eixos passe exatamente pelo CM!'),
        perfis: [
          { nome: 'Na ponta (4×)', vals: { 'm8-b2-m': 6, 'm8-b2-l': 1.6, 'm8-b2-d': 0.8 } },
          { nome: 'No CM (1×)', vals: { 'm8-b2-m': 6, 'm8-b2-l': 1.6, 'm8-b2-d': 0 } },
          { nome: 'Intermediário', vals: { 'm8-b2-m': 6, 'm8-b2-l': 1.6, 'm8-b2-d': 0.4 } }
        ],
        desafio: function () {
          var M = rnd(3, 12, 3), L = rnd(1.0, 2.0, 0.5);
          return { vals: { 'm8-b2-m': M, 'm8-b2-l': L, 'm8-b2-d': L / 2 },
            pergunta: 'Calcule $I$ da barra ($M=' + M + ', L=' + L + '$) girando pela extremidade.',
            alvo: (M * L * L) / 3, unidade: 'kg·m²', dec: 3, dica: 'Na extremidade, $I = \\frac{1}{3}ML^2$.' };
        }
      },
      furo: {
        guia: g('3. Disco com Furo Excêntrico', 'Superposição algébrica com Steiner',
          ['$I_{\\text{liq}} = I_{\\text{disco}} - (I_{\\text{furo,cm}} + m_{\\text{furo}} d^2)$.'],
          null, 'Não esqueça de subtrair a parcela $m_{\\text{furo}} d^2$!'),
        perfis: [
          { nome: 'Furo excêntrico', vals: { 'm8-b3-r': 0.12, 'm8-b3-d': 0.20 } },
          { nome: 'Furo central', vals: { 'm8-b3-r': 0.12, 'm8-b3-d': 0.00 } },
          { nome: 'Furo grande', vals: { 'm8-b3-r': 0.16, 'm8-b3-d': 0.18 } }
        ],
        desafio: function () {
          var r = rnd(0.08, 0.16, 0.04), d = rnd(0.10, 0.22, 0.04);
          var M1 = 10 * Math.PI * 0.16, M2 = 10 * Math.PI * r * r;
          var Iliq = 0.5 * M1 * 0.16 - (0.5 * M2 * r * r + M2 * d * d);
          return { vals: { 'm8-b3-r': r, 'm8-b3-d': d },
            pergunta: 'Determine $I_{\\text{líquido}}$ resultante ($R=0{,}40\\,\\text{m}, \\sigma=10\\,\\text{kg/m}^2$).',
            alvo: Iliq, unidade: 'kg·m²', dec: 3, dica: 'Subtraia $\\frac{1}{2}m_f r^2 + m_f d^2$ de $I_1 = 0{,}402$.' };
        }
      }
    },

    /* ==================== M9 ==================== */
    m9: {
      polia: {
        guia: g('1. Polia Real com Bloco Suspenso', 'Awano Cap. 5.3 • 2ª Lei para Rotação',
          ['$mg - T = ma$ e $TR = I\\alpha = (\\frac{1}{2}M_p R^2)(a/R)$.',
           'Resulta em $a = \\dfrac{mg}{m + M_p/2}$ e $T = m(g-a)$.'],
          null, 'Para $M_p = 0$ (ideal), recupera-se queda livre $a = g$!'),
        perfis: [
          { nome: 'Padrão (4/8 kg)', vals: { 'm9-b1-m': 4, 'm9-b1-mp': 8, 'm9-b1-r': 0.3 } },
          { nome: 'Polia ideal (0 kg)', vals: { 'm9-b1-m': 4, 'm9-b1-mp': 0, 'm9-b1-r': 0.3 } },
          { nome: 'Polia pesada', vals: { 'm9-b1-m': 4, 'm9-b1-mp': 24, 'm9-b1-r': 0.4 } }
        ],
        desafio: function () {
          var m = rnd(2, 10, 2), Mp = rnd(4, 16, 4);
          return { vals: { 'm9-b1-m': m, 'm9-b1-mp': Mp, 'm9-b1-r': 0.3 },
            pergunta: 'Calcule a aceleração linear $a$ do bloco ($m=' + m + ', M_p=' + Mp + '\\,\\text{kg}$).',
            alvo: (m * 9.81) / (m + 0.5 * Mp), unidade: 'm/s²', dec: 2, dica: '$a = mg / (m + M_p/2)$.' };
        }
      },
      alavanca: {
        guia: g('2. Braço de Alavanca τ = r·F·sen(θ)', 'Apenas a componente perpendicular gira',
          ['$\\tau = r F \\sin\\theta$ (máximo em $90^\\circ$, nulo em $0^\\circ$ ou $180^\\circ$).'],
          null, 'Verifique sempre se o ângulo $\\theta$ é entre os vetores $\\vec{r}$ e $\\vec{F}$!'),
        perfis: [
          { nome: 'Máximo (90°)', vals: { 'm9-b2-r': 0.6, 'm9-b2-f': 80, 'm9-b2-th': 90 } },
          { nome: '30° (metade)', vals: { 'm9-b2-r': 0.6, 'm9-b2-f': 80, 'm9-b2-th': 30 } },
          { nome: 'Inclinado (60°)', vals: { 'm9-b2-r': 0.6, 'm9-b2-f': 80, 'm9-b2-th': 60 } }
        ],
        desafio: function () {
          var r = rnd(0.4, 0.8, 0.2), F = rnd(50, 150, 25), th = [30, 45, 60, 90][Math.floor(Math.random() * 4)];
          return { vals: { 'm9-b2-r': r, 'm9-b2-f': F, 'm9-b2-th': th },
            pergunta: 'Calcule o torque $\\tau$ para $r=' + r + '\\,\\text{m}$, $F=' + F + '\\,\\text{N}$ e $\\theta=' + th + '^\\circ$.',
            alvo: r * F * Math.sin(th * Math.PI / 180), unidade: 'N·m', dec: 2, dica: '$\\tau = r F \\sin\\theta$.' };
        }
      },
      motor: {
        guia: g('3. Curva de Motor Ideal (P = τ·ω)', 'Compromisso torque × velocidade',
          ['$\\tau = P / \\omega$ com $\\omega$ em rad/s e $P$ em Watts.',
           '$1\\,\\text{cv} \\approx 735{,}5\\,\\text{W}$.'],
          null, 'Para potência fixa, reduzir a rotação por engrenagens multiplica o torque!'),
        perfis: [
          { nome: '5 kW / 1800 rpm', vals: { 'm9-b3-p': 5000, 'm9-b3-rpm': 1800 } },
          { nome: 'Alto torque (600 rpm)', vals: { 'm9-b3-p': 5000, 'm9-b3-rpm': 600 } },
          { nome: 'Motor 15 kW', vals: { 'm9-b3-p': 15000, 'm9-b3-rpm': 3000 } }
        ],
        desafio: function () {
          var P = rnd(2000, 10000, 2000), rpm = rnd(600, 2400, 600), om = (2 * Math.PI * rpm) / 60;
          return { vals: { 'm9-b3-p': P, 'm9-b3-rpm': rpm },
            pergunta: 'Calcule o torque $\\tau$ disponível para $P=' + (P/1000) + '\\,\\text{kW}$ a $' + rpm + '\\,\\text{rpm}$.',
            alvo: P / om, unidade: 'N·m', dec: 2, dica: '$\\omega=' + om.toFixed(1) + '\\,\\text{rad/s}$; $\\tau = P/\\omega$.' };
        }
      }
    },

    /* ==================== M10 ==================== */
    m10: {
      volante: {
        guia: g('1. Plataforma / Volante (Iᵢωᵢ = I_fω_f)', 'SP • Aula #11',
          ['Sem torque externo: $L = I_i\\omega_i = I_f\\omega_f$ permanece invariável.',
           'Puxar massas para dentro reduz $I$ e <strong>aumenta</strong> $K_{\\text{rot}} = L^2/(2I)$!'],
          null, 'Conservação de $L$ <strong>não</strong> implica conservação de energia cinética!'),
        perfis: [
          { nome: 'Aberto (r=1,2)', vals: { 'm10-b1-r': 1.2, 'm10-b1-m': 3, 'm10-b1-w0': 2 } },
          { nome: 'Aula #11 (r=0,4)', vals: { 'm10-b1-r': 0.4, 'm10-b1-m': 3, 'm10-b1-w0': 2 } },
          { nome: 'Limite seguro', vals: { 'm10-b1-r': 0.52, 'm10-b1-m': 3, 'm10-b1-w0': 2 } }
        ],
        desafio: function () {
          var m = rnd(2, 5, 1), rf = rnd(0.3, 0.7, 0.2), w0 = rnd(2, 4, 1);
          var I0 = 4 + 2 * m * 1.44, If = 4 + 2 * m * rf * rf;
          return { vals: { 'm10-b1-r': rf, 'm10-b1-m': m, 'm10-b1-w0': w0 },
            pergunta: 'Calcule $\\omega_f$ ao puxar as massas de $1{,}2\\,\\text{m}$ para $' + rf + '\\,\\text{m}$ ($I_p=4$).',
            alvo: (I0 * w0) / If, unidade: 'rad/s', dec: 2, dica: '$I_0=' + I0.toFixed(2) + '$ e $I_f=' + If.toFixed(2) + '$.' };
        }
      },
      embr: {
        guia: g('2. Embreagem: Dois Discos Coaxiais', 'Conservação de L com dissipação térmica',
          ['$\\omega_f = \\dfrac{I_1\\omega_1 + I_2\\omega_2}{I_1 + I_2}$.',
           'O atrito entre os discos é <em>interno</em> (não muda $L$), mas converte parte de $K$ em calor!'],
          null, 'No acoplamento com um disco parado, sempre ocorre perda de energia cinética.'),
        perfis: [
          { nome: 'Awano (2 e 3)', vals: { 'm10-b2-i1': 2, 'm10-b2-w1': 10, 'm10-b2-i2': 3 } },
          { nome: 'Discos iguais', vals: { 'm10-b2-i1': 3, 'm10-b2-w1': 12, 'm10-b2-i2': 3 } },
          { nome: 'Disco 2 pesado', vals: { 'm10-b2-i1': 1, 'm10-b2-w1': 12, 'm10-b2-i2': 3 } }
        ],
        desafio: function () {
          var I1 = rnd(2, 6, 1), w1 = rnd(6, 14, 2), I2 = rnd(2, 6, 1);
          return { vals: { 'm10-b2-i1': I1, 'm10-b2-w1': w1, 'm10-b2-i2': I2 },
            pergunta: 'Determine $\\omega_f$ após acoplar ao disco 2 inicialmente parado.',
            alvo: (I1 * w1) / (I1 + I2), unidade: 'rad/s', dec: 2, dica: '$\\omega_f = I_1\\omega_1 / (I_1+I_2)$.' };
        }
      },
      partl: {
        guia: g('3. Partícula em Linha Reta (L_O = mv·d_⊥)', 'Awano Cap. 6.1',
          ['Mesmo sem girar em círculo, uma partícula tem momento angular em relação a um pivô fora da linha!'],
          null, 'Se a linha da velocidade passar pelo pivô ($d_\\perp = 0$), então $L_O = 0$.'),
        perfis: [
          { nome: 'Padrão', vals: { 'm10-b3-m': 2, 'm10-b3-v': 5, 'm10-b3-d': 3 } },
          { nome: 'Braço curto', vals: { 'm10-b3-m': 4, 'm10-b3-v': 8, 'm10-b3-d': 1 } },
          { nome: 'Alto momento', vals: { 'm10-b3-m': 6, 'm10-b3-v': 10, 'm10-b3-d': 4 } }
        ],
        desafio: function () {
          var m = rnd(2, 6, 1), v = rnd(3, 10, 1), d = rnd(1, 4, 0.5);
          return { vals: { 'm10-b3-m': m, 'm10-b3-v': v, 'm10-b3-d': d },
            pergunta: 'Calcule $L_O = m v d_\\perp$.',
            alvo: m * v * d, unidade: 'kg·m²/s', dec: 1, dica: 'Multiplique $m \\times v \\times d_\\perp$.' };
        }
      }
    },

    /* ==================== M11 ==================== */
    m11: {
      tauvar: {
        guia: g('1. Impulso Angular com Torque Variável', 'SP1 • Lista Impulso na Rotação',
          ['$\\int_0^{t_f} (at^2 + b)\\,dt = \\frac{1}{3}at_f^3 + b t_f = I(\\omega_f - \\omega_0)$.'],
          null, 'Cuidado: integrar $\\tau$ no tempo dá $\\Delta L$, não $\\Delta K$!'),
        perfis: [
          { nome: 'SP1 (t² + 2)', vals: { 'm11-b1-i': 4, 'm11-b1-a': 1, 'm11-b1-b': 2, 'm11-b1-t': 5 } },
          { nome: 'Torque cte', vals: { 'm11-b1-i': 4, 'm11-b1-a': 0, 'm11-b1-b': 8, 'm11-b1-t': 5 } },
          { nome: 'Frenagem (a<0)', vals: { 'm11-b1-i': 4, 'm11-b1-a': -1, 'm11-b1-b': 6, 'm11-b1-t': 4 } }
        ],
        desafio: function () {
          var a = rnd(1, 3, 1), b = rnd(0, 6, 2), t = rnd(2, 4, 1);
          return { vals: { 'm11-b1-i': 4, 'm11-b1-a': a, 'm11-b1-b': b, 'm11-b1-t': t },
            pergunta: 'Calcule o impulso angular $\\int_0^{' + t + '} (' + a + 't^2 + ' + b + ')\\,dt$.',
            alvo: (a * t * t * t) / 3 + b * t, unidade: 'N·m·s', dec: 2, dica: 'Integre termo a termo: $\\frac{a}{3}t^3 + bt$.' };
        }
      },
      frenagem: {
        guia: g('2. Frenagem Controlada M(t)', 'Aula #12 • Disco industrial',
          ['$I = \\frac{1}{2}MR^2 = 5\\,\\text{kg}\\cdot\\text{m}^2$ e $L_0 = I\\omega_0$.',
           'A parada ocorre quando $-M_0 t + 100 t^2 = -L_0$.'],
          null, 'O sinal negativo de $M_0$ reduz continuamente o momento angular!'),
        perfis: [
          { nome: 'Aula #12 (1200)', vals: { 'm11-b2-w0': 18, 'm11-b2-m0': 1200 } },
          { nome: 'Freio suave (600)', vals: { 'm11-b2-w0': 18, 'm11-b2-m0': 600 } },
          { nome: 'Alta rotação', vals: { 'm11-b2-w0': 30, 'm11-b2-m0': 1500 } }
        ],
        desafio: function () {
          var w0 = rnd(12, 24, 4), M0 = rnd(800, 1600, 200), L0 = 5 * w0;
          var tp = (M0 - Math.sqrt(M0 * M0 - 400 * L0)) / 200;
          return { vals: { 'm11-b2-w0': w0, 'm11-b2-m0': M0 },
            pergunta: 'Determine o instante $t$ de parada completa ($I=5\\,\\text{kg}\\cdot\\text{m}^2$).',
            alvo: tp, unidade: 's', dec: 4, dica: 'Resolva $100t^2 - ' + M0 + 't + ' + L0 + ' = 0$.' };
        }
      },
      impacto: {
        guia: g('3. Impacto Excêntrico em Barra com Pino', 'SP2 • Lista Impulso na Rotação',
          ['Conserva-se $L_A$ em torno do pino: $mvd = I_A\\omega + mv\'d$.',
           'Combinando com restituição $e$: $\\omega = \\dfrac{mvd(1+e)}{I_A + md^2}$.',
           'O centro de percussão em barra uniforme fica em $d = \\frac{2}{3}L$.'],
          null, 'A reação do pino impede conservar $p$, mas seu torque em A é zero!'),
        perfis: [
          { nome: 'SP2 (d=0,60 m)', vals: { 'm11-b3-d': 0.60, 'm11-b3-e': 0.7, 'm11-b3-v': 15 } },
          { nome: 'Seguro (d=0,34 m)', vals: { 'm11-b3-d': 0.34, 'm11-b3-e': 0.7, 'm11-b3-v': 15 } },
          { nome: 'Gruda (e=0)', vals: { 'm11-b3-d': 0.60, 'm11-b3-e': 0.0, 'm11-b3-v': 15 } }
        ],
        desafio: function () {
          var d = rnd(0.3, 0.8, 0.1), e = rnd(0, 0.8, 0.2), v = rnd(10, 20, 5);
          var om = (0.5 * v * d * (1 + e)) / (0.81 + 0.5 * d * d);
          return { vals: { 'm11-b3-d': d, 'm11-b3-e': e, 'm11-b3-v': v },
            pergunta: 'Calcule $\\omega$ da barra logo após o choque ($I_A=0{,}81, m=0{,}5\\,\\text{kg}$).',
            alvo: om, unidade: 'rad/s', dec: 2, dica: '$\\omega = mvd(1+e)/(I_A + md^2)$.' };
        }
      }
    }
  };
})();
